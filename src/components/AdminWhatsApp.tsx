"use client";

import { useCallback, useEffect, useState } from "react";

type WaStatus = {
  status: "disconnected" | "connecting" | "qr" | "connected";
  qrDataUrl: string | null;
  phone: string | null;
  error: string | null;
};

export default function AdminWhatsApp() {
  const [state, setState] = useState<WaStatus>({
    status: "disconnected",
    qrDataUrl: null,
    phone: null,
    error: null,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/whatsapp/status", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as WaStatus;
      setState(data);
    } catch {}
  }, []);

  useEffect(() => {
    refresh();
    const timer = window.setInterval(refresh, 2500);
    return () => window.clearInterval(timer);
  }, [refresh]);

  const handleConnect = async () => {
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/whatsapp/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restart: true }),
      });
      const data = (await res.json()) as WaStatus & { error?: string };
      if (!res.ok) throw new Error(data.error || "Connect failed");
      setState(data);
    } catch (err) {
      console.error(err);
      setError("WhatsApp सुरू झाले नाही. पुन्हा प्रयत्न करा.");
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    if (!window.confirm("Disconnect this WhatsApp number?")) return;
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/whatsapp/logout", { method: "POST" });
      const data = (await res.json()) as WaStatus & { error?: string };
      if (!res.ok) throw new Error(data.error || "Logout failed");
      setState(data);
    } catch (err) {
      console.error(err);
      setError("WhatsApp डिस्कनेक्ट झाले नाही. पुन्हा प्रयत्न करा.");
    } finally {
      setBusy(false);
    }
  };

  const connected = state.status === "connected";

  return (
    <>
      <div className="admin-main-head">
        <div>
          <h1 className="admin-main-title">WhatsApp</h1>
          <p className="admin-main-sub">
            नवीन ऑर्डर आल्यावर जोडलेल्या WhatsApp नंबरवर मेसेज जाईल
          </p>
        </div>
        {connected ? (
          <button
            type="button"
            className="btn btn-outline"
            onClick={handleLogout}
            disabled={busy}
          >
            {busy ? "Loading..." : "Disconnect"}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleConnect}
            disabled={busy || state.status === "connecting"}
          >
            {busy || state.status === "connecting"
              ? "Connecting..."
              : "Connect WhatsApp"}
          </button>
        )}
      </div>

      {error && <p className="admin-error">{error}</p>}

      <div className="wa-card">
        {connected ? (
          <div className="wa-connected">
            <span className="wa-dot is-on" />
            <div>
              <p className="wa-status-title">WhatsApp Connected</p>
              <p className="wa-status-sub">
                Number: <strong>+{state.phone ?? ""}</strong>
              </p>
              <p className="wa-status-sub">
                नवीन ऑर्डर आल्यावर याच नंबरवर &quot;New Order Received&quot;
                मेसेज जाईल.
              </p>
            </div>
          </div>
        ) : state.status === "qr" && state.qrDataUrl ? (
          <div className="wa-qr-wrap">
            <p className="wa-status-title">WhatsApp QR स्कॅन करा</p>
            <p className="wa-status-sub">
              WhatsApp मध्ये Settings &gt; Linked Devices &gt; Link a Device
              उघडा आणि खालील QR स्कॅन करा.
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={state.qrDataUrl}
              alt="WhatsApp QR code"
              className="wa-qr-img"
            />
            <p className="wa-status-sub wa-qr-hint">
              QR काही सेकंदात बदलतो. नवीन QR आपोआप दिसेल.
            </p>
          </div>
        ) : state.status === "connecting" ? (
          <div className="wa-wait">
            <span className="wa-dot" />
            <div>
              <p className="wa-status-title">Connecting...</p>
              <p className="wa-status-sub">
                QR तयार होत आहे, थोड्या वेळाने दिसेल.
              </p>
            </div>
          </div>
        ) : (
          <div className="wa-off">
            <p className="wa-status-title">WhatsApp not connected</p>
            <p className="wa-status-sub">
              Connect WhatsApp वर क्लिक करा आणि QR स्कॅन करा. त्यानंतर नवीन
              ऑर्डरचा मेसेज आपोआप येईल.
            </p>
            {state.error && <p className="wa-status-sub">{state.error}</p>}
          </div>
        )}
      </div>
    </>
  );
}
