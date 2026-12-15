"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchOrders, type Order } from "@/lib/orders";
import { formatINR } from "@/lib/utils";

export default function AdminPage() {
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
  const [code, setCode] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("sss-admin-auth") === "1") setAuthed(true);
    } catch {}
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchOrders();
      setOrders(data);
    } catch (e) {
      console.error(e);
      setError("ऑर्डर लोड झाले नाहीत");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authed) loadOrders();
  }, [authed]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === "123") {
      try {
        sessionStorage.setItem("sss-admin-auth", "1");
      } catch {}
      setAuthed(true);
    } else {
      setError("चुकीचा कोड");
    }
  };

  if (!authed) {
    return (
      <div className="container" style={{ padding: "4rem 1rem", maxWidth: 420, margin: "0 auto" }}>
        <h1>Admin Login</h1>
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "1.5rem" }}>
          <input
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Access code"
            autoFocus
          />
          {error && <p style={{ color: "crimson" }}>{error}</p>}
          <button type="submit" className="btn btn-primary">Proceed</button>
          <button type="button" className="btn btn-outline" onClick={() => router.push("/")}>
            Back to site
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">Admin Panel</div>
        <button type="button" className="admin-sidebar-item is-active">Orders</button>
        <button
          type="button"
          className="admin-sidebar-item"
          onClick={() => {
            try {
              sessionStorage.removeItem("sss-admin-auth");
            } catch {}
            router.push("/");
          }}
        >
          Logout
        </button>
      </aside>
      <main className="admin-main">
        <div className="admin-main-head">
          <h1>Orders</h1>
          <button className="btn btn-outline" onClick={loadOrders} disabled={loading}>
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {error && <p style={{ color: "crimson" }}>{error}</p>}

        {orders.length === 0 && !loading && (
          <p>कोणतेही ऑर्डर नाहीत.</p>
        )}

        <div className="admin-orders">
          {orders.map((order) => (
            <div key={order.id} className="admin-order-card">
              <div className="admin-order-head">
                <strong>#{order.id}</strong>
                <span className="admin-order-status">{order.status}</span>
                <span className="admin-order-date">
                  {order.createdAtMs
                    ? new Date(order.createdAtMs).toLocaleString("en-IN")
                    : ""}
                </span>
              </div>
              <div className="admin-order-customer">
                <p><strong>{order.customer.fullName}</strong></p>
                <p>📞 {order.customer.phone}</p>
                <p>📍 {order.customer.address}</p>
                {order.locationLink && (
                  <p>
                    🗺️ Google Maps: <a href={order.locationLink} target="_blank" rel="noopener noreferrer">{order.locationLink}</a>
                  </p>
                )}
                {order.userEmail && <p>✉️ {order.userEmail}</p>}
                <p>Payment: {order.paymentMethod === "cod" ? "Cash on Delivery" : "Online"}</p>
              </div>
              <ul className="admin-order-items">
                {order.items.map((it, i) => (
                  <li key={i}>
                    {it.name} – {it.variantLabel} × {it.qty} = ₹{formatINR(it.lineTotal)}
                  </li>
                ))}
              </ul>
              <div className="admin-order-total">
                एकूण: <strong>₹{formatINR(order.total)}</strong>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}