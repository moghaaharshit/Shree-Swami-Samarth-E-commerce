import path from "node:path";
import os from "node:os";
import fs from "node:fs";
import makeWASocket, {
  DisconnectReason,
  fetchLatestBaileysVersion,
  jidNormalizedUser,
  useMultiFileAuthState,
  type WASocket,
} from "@whiskeysockets/baileys";
import QRCode from "qrcode";

export type WhatsAppStatus = "disconnected" | "connecting" | "qr" | "connected";

export type WhatsAppState = {
  status: WhatsAppStatus;
  qrDataUrl: string | null;
  phone: string | null;
  error: string | null;
};

export type WhatsAppOrderPayload = {
  orderId: string;
  customer: { fullName: string; phone: string; address: string };
  items: { name: string; variantLabel: string; qty: number; lineTotal: number }[];
  total: number;
  paymentMethod: "cod" | "online";
  locationLink?: string;
};

type GlobalWithWa = typeof globalThis & {
  __sssWhatsApp?: {
    sock: WASocket | null;
    status: WhatsAppStatus;
    qrDataUrl: string | null;
    phone: string | null;
    error: string | null;
    starting: boolean;
    reconnectTimer: NodeJS.Timeout | null;
    manualStop: boolean;
  };
};

/**
 * Pick a writable folder for Baileys auth files.
 * Vercel's project folder is read-only, so use the temp folder there.
 */
function resolveAuthDir(): string {
  const candidates = [
    process.env.VERCEL ? path.join(os.tmpdir(), "sss-whatsapp-auth") : null,
    path.join(process.cwd(), ".whatsapp-auth"),
    path.join(os.tmpdir(), "sss-whatsapp-auth"),
  ].filter((dir): dir is string => Boolean(dir));

  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch {}
  }
  return path.join(os.tmpdir(), "sss-whatsapp-auth");
}

const AUTH_DIR = resolveAuthDir();

function getStore() {
  const g = globalThis as GlobalWithWa;
  if (!g.__sssWhatsApp) {
    g.__sssWhatsApp = {
      sock: null,
      status: "disconnected",
      qrDataUrl: null,
      phone: null,
      error: null,
      starting: false,
      reconnectTimer: null,
      manualStop: false,
    };
  }
  return g.__sssWhatsApp;
}

function silentLogger() {
  const noop = () => {};
  const logger: {
    level: string;
    child: () => typeof logger;
    trace: typeof noop;
    debug: typeof noop;
    info: typeof noop;
    warn: typeof noop;
    error: typeof noop;
  } = {
    level: "silent",
    child: () => logger,
    trace: noop,
    debug: noop,
    info: noop,
    warn: noop,
    error: noop,
  };
  return logger;
}

function hasSavedAuth(): boolean {
  try {
    return fs.existsSync(path.join(AUTH_DIR, "creds.json"));
  } catch {
    return false;
  }
}

function removeAuthDir() {
  try {
    fs.rmSync(AUTH_DIR, { recursive: true, force: true });
  } catch (err) {
    console.error("WhatsApp auth cleanup failed", err);
  }
}

function clearReconnect(store: ReturnType<typeof getStore>) {
  if (store.reconnectTimer) {
    clearTimeout(store.reconnectTimer);
    store.reconnectTimer = null;
  }
}

export function getWhatsAppState(): WhatsAppState {
  const store = getStore();
  return {
    status: store.status,
    qrDataUrl: store.qrDataUrl,
    phone: store.phone,
    error: store.error,
  };
}

/**
 * Start the WhatsApp socket. It shows a QR in the admin panel when not linked.
 * If `onlyIfLinked` is true, it starts only when saved credentials exist.
 */
export async function startWhatsApp(
  options: { onlyIfLinked?: boolean; restart?: boolean; waitForQrMs?: number } = {},
): Promise<WhatsAppState> {
  const store = getStore();
  if (store.status === "connected" && store.sock) return getWhatsAppState();
  if (store.starting && !options.restart) return getWhatsAppState();
  if (options.onlyIfLinked && !hasSavedAuth()) return getWhatsAppState();

  if (options.restart) {
    clearReconnect(store);
    store.manualStop = true;
    try {
      if (store.sock) await store.sock.end(undefined);
    } catch {}
    store.sock = null;
    store.starting = false;
  }

  store.starting = true;
  store.manualStop = false;
  store.error = null;
  store.qrDataUrl = null;
  store.status = "connecting";
  clearReconnect(store);

  try {
    fs.mkdirSync(AUTH_DIR, { recursive: true });
    const { state, saveCreds } = await useMultiFileAuthState(AUTH_DIR);
    let version: [number, number, number] | undefined;
    try {
      const latest = await fetchLatestBaileysVersion();
      version = latest.version;
    } catch {}

    const sock = makeWASocket({
      auth: state,
      version,
      logger: silentLogger(),
      printQRInTerminal: false,
    });
    store.sock = sock;

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", async (update) => {
      const { connection, lastDisconnect, qr } = update;

      if (qr) {
        try {
          store.qrDataUrl = await QRCode.toDataURL(qr, {
            width: 280,
            margin: 1,
            color: { dark: "#3a1a10", light: "#ffffff" },
          });
          store.status = "qr";
        } catch (err) {
          console.error("WhatsApp QR render failed", err);
        }
      }

      if (connection === "open") {
        const id = sock.user?.id ?? null;
        store.phone = id ? jidNormalizedUser(id).split("@")[0] : null;
        store.status = "connected";
        store.qrDataUrl = null;
        store.error = null;
      }

      if (connection === "close") {
        const err = lastDisconnect?.error as
          | { output?: { statusCode?: number } }
          | undefined;
        const statusCode = err?.output?.statusCode;
        const loggedOut = statusCode === DisconnectReason.loggedOut;

        store.sock = null;
        store.qrDataUrl = null;
        store.phone = null;

        if (loggedOut || store.manualStop) {
          store.status = "disconnected";
          if (loggedOut) {
            removeAuthDir();
            store.error = "WhatsApp logged out. Scan the QR again.";
          }
          return;
        }

        store.status = "connecting";
        store.error = "Connection lost. Reconnecting...";
        clearReconnect(store);
        store.reconnectTimer = setTimeout(() => {
          store.reconnectTimer = null;
          if (!store.manualStop) {
            void startWhatsApp({ onlyIfLinked: true });
          }
        }, 3000);
      }
    });
  } catch (err) {
    console.error("WhatsApp start failed", err);
    store.status = "disconnected";
    store.error = "Could not start WhatsApp. Try again.";
  } finally {
    store.starting = false;
  }

  // On serverless hosts (Vercel) the function can freeze after the response,
  // so wait briefly here until the QR code is ready and return it in the reply.
  if (options.waitForQrMs && store.status === "connecting") {
    const deadline = Date.now() + options.waitForQrMs;
    while (store.status === "connecting" && Date.now() < deadline) {
      await new Promise((r) => setTimeout(r, 300));
    }
  }

  return getWhatsAppState();
}

/** Disconnect and forget the linked WhatsApp number. */
export async function logoutWhatsApp(): Promise<WhatsAppState> {
  const store = getStore();
  store.manualStop = true;
  clearReconnect(store);
  const sock = store.sock;
  store.sock = null;
  try {
    if (sock) await sock.logout();
  } catch {}
  try {
    if (sock) await sock.end(undefined);
  } catch {}
  removeAuthDir();
  store.status = "disconnected";
  store.qrDataUrl = null;
  store.phone = null;
  store.error = null;
  return getWhatsAppState();
}

export function buildOrderMessage(order: WhatsAppOrderPayload): string {
  const lines: string[] = [];
  lines.push("*New Order Received* - Shree Swami Samarth GauShala");
  lines.push(`Order ID: ${order.orderId}`);
  lines.push(`Name: ${order.customer.fullName}`);
  lines.push(`Phone: ${order.customer.phone}`);
  lines.push(`Address: ${order.customer.address}`);
  if (order.locationLink) lines.push(`Location: ${order.locationLink}`);
  lines.push("");
  lines.push("*Items:*");
  for (const item of order.items) {
    lines.push(
      `- ${item.name} (${item.variantLabel}) x ${item.qty} = Rs.${item.lineTotal}`,
    );
  }
  lines.push("");
  lines.push(`Total: Rs.${order.total}`);
  lines.push(
    `Payment: ${order.paymentMethod === "online" ? "Online (Paid)" : "Cash on Delivery"}`,
  );
  return lines.join("\n");
}

/**
 * Send an order alert to the linked WhatsApp number (Message Yourself chat).
 * Starts the socket from saved credentials when needed.
 */
export async function sendOrderNotification(
  order: WhatsAppOrderPayload,
): Promise<{ sent: boolean; reason?: string }> {
  const store = getStore();
  if (store.status !== "connected" || !store.sock) {
    if (!hasSavedAuth()) return { sent: false, reason: "WhatsApp not connected" };
    await startWhatsApp({ onlyIfLinked: true });
    // Wait a little for the saved session to come back online.
    for (let i = 0; i < 15; i++) {
      if (store.status === "connected" && store.sock) break;
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  const sock = store.sock;
  if (store.status !== "connected" || !sock?.user?.id) {
    return { sent: false, reason: "WhatsApp not connected" };
  }
  try {
    const target = jidNormalizedUser(sock.user.id);
    await sock.sendMessage(target, { text: buildOrderMessage(order) });
    return { sent: true };
  } catch (err) {
    console.error("WhatsApp order message failed", err);
    return { sent: false, reason: "Message send failed" };
  }
}
