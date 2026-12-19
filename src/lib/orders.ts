import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { PRODUCTS } from "@/data/site";

export type OrderPaymentMethod = "cod" | "online";

export type OrderStatus = "pending" | "shipped" | "completed" | "rejected";

export type LegacyOrderStatus =
  | "placed"
  | "confirmed"
  | "delivered"
  | "cancelled";

export type OrderItem = {
  slug: string;
  name: string;
  variantId: string;
  variantLabel: string;
  price: number;
  qty: number;
  lineTotal: number;
};

export type OrderCustomer = {
  fullName: string;
  phone: string;
  address: string;
};

export type Order = {
  id?: string;
  customer: OrderCustomer;
  paymentMethod: OrderPaymentMethod;
  items: OrderItem[];
  total: number;
  status: OrderStatus | LegacyOrderStatus;
  createdAt?: Timestamp | null;
  createdAtMs?: number;
  statusUpdatedAtMs?: number;
  locationLink?: string;
  userId?: string;
  userEmail?: string;
  paymentId?: string;
  razorpayOrderId?: string;
  paymentStatus?: "paid" | "pending" | "cod";
};

const ORDERS_COLLECTION = "orders";
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const FINAL_DELETE_AFTER_MS = 24 * HOUR_MS;
const USER_HISTORY_MS = 7 * DAY_MS;

const FINAL_STATUSES: Order["status"][] = ["completed", "rejected"];

/** Map older status values to the current four statuses. */
export function normalizeOrderStatus(status: Order["status"]): OrderStatus {
  if (status === "placed" || status === "confirmed") return "pending";
  if (status === "delivered") return "completed";
  if (status === "cancelled") return "rejected";
  return status;
}

export function variantLabelFor(
  product: (typeof PRODUCTS)[number],
  variant: (typeof product.variants)[number],
): string {
  if (variant.label && variant.label.trim()) return variant.label.trim();
  if (variant.weightGrams) return `${variant.weightGrams} ग्रॅम`;
  return `${variant.pieces ?? 1} पीस`;
}

export async function placeOrder(
  order: Omit<Order, "id" | "createdAt" | "createdAtMs" | "status">,
): Promise<string> {
  const now = Date.now();
  // Firestore rejects `undefined` field values, so drop them before saving.
  const payload: Record<string, unknown> = {
    status: "pending",
    createdAt: serverTimestamp(),
    createdAtMs: now,
    statusUpdatedAtMs: now,
  };
  for (const [key, value] of Object.entries(order)) {
    if (value !== undefined) payload[key] = value;
  }
  const docRef = await addDoc(collection(db, ORDERS_COLLECTION), payload);
  return docRef.id;
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
): Promise<void> {
  await updateDoc(doc(db, ORDERS_COLLECTION, id), {
    status,
    statusUpdatedAtMs: Date.now(),
  });
}

/** Delete one order from the database. */
export async function deleteOrder(id: string): Promise<void> {
  await deleteDoc(doc(db, ORDERS_COLLECTION, id));
}

/**
 * Delete orders that are older than 7 days, or completed/rejected orders that
 * have passed the 24 hour hold time. Returns the orders that remain.
 */
async function cleanupOrders(list: Order[]): Promise<Order[]> {
  const now = Date.now();
  const keep: Order[] = [];
  const toDelete: Order[] = [];

  for (const order of list) {
    const created = order.createdAtMs ?? 0;
    const statusChanged = order.statusUpdatedAtMs ?? created;
    const isOld = created > 0 && now - created > USER_HISTORY_MS;
    const isFinished =
      FINAL_STATUSES.includes(order.status) &&
      statusChanged > 0 &&
      now - statusChanged > FINAL_DELETE_AFTER_MS;
    if ((isOld || isFinished) && order.id) {
      toDelete.push(order);
    } else {
      keep.push(order);
    }
  }

  await Promise.all(
    toDelete.map((order) =>
      deleteDoc(doc(db, ORDERS_COLLECTION, order.id as string)).catch((err) =>
        console.error("Order cleanup failed", err),
      ),
    ),
  );

  return keep;
}

export async function fetchOrders(): Promise<Order[]> {
  const q = query(
    collection(db, ORDERS_COLLECTION),
    orderBy("createdAtMs", "desc"),
  );
  const snap = await getDocs(q);
  const list = snap.docs.map((d) => {
    const data = d.data() as Omit<Order, "id">;
    return { id: d.id, ...data };
  });
  return cleanupOrders(list);
}

export async function fetchOrdersByUser(userId: string): Promise<Order[]> {
  if (!userId) return [];
  const q = query(
    collection(db, ORDERS_COLLECTION),
    where("userId", "==", userId),
  );
  const snap = await getDocs(q);
  const now = Date.now();
  const list = snap.docs
    .map((d) => {
      const data = d.data() as Omit<Order, "id">;
      return { id: d.id, ...data };
    })
    .filter(
      (order) =>
        !order.createdAtMs || now - order.createdAtMs <= USER_HISTORY_MS,
    )
    .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
  return cleanupOrders(list);
}
