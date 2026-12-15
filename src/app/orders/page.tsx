"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StoreProvider, useStore } from "@/components/StoreProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { fetchOrdersByUser, type Order } from "@/lib/orders";
import { formatINR } from "@/lib/utils";

function OrdersInner() {
  const router = useRouter();
  const { user, authReady, signInWithGoogle, showToast } = useStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    if (!user) return;
    setLoading(true);
    setError("");
    try {
      const data = await fetchOrdersByUser(user.uid);
      setOrders(data);
    } catch (e) {
      console.error(e);
      setError("ऑर्डर लोड झाले नाहीत");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authReady && user) load();
  }, [authReady, user]);

  if (!authReady) {
    return (
      <div className="container" style={{ padding: "4rem 1rem", textAlign: "center" }}>
        <p>लोड होत आहे...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container" style={{ padding: "4rem 1rem", maxWidth: 420, margin: "0 auto", textAlign: "center" }}>
        <h1>माझे ऑर्डर</h1>
        <p>ऑर्डर पाहण्यासाठी Google ने साइन इन करा.</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => signInWithGoogle().catch(() => showToast("साइन इन अयशस्वी"))}
        >
          Continue with Google
        </button>
        <div style={{ marginTop: "1rem" }}>
          <button type="button" className="btn btn-outline" onClick={() => router.push("/")}>
            मुख्यपृष्ठावर जा
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "2rem 1rem 4rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "0.75rem" }}>
        <h1 style={{ fontFamily: "\"Rozha One\", serif", color: "#6b1010", margin: 0 }}>माझे ऑर्डर</h1>
        <button className="btn btn-outline" onClick={load} disabled={loading}>
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {orders.length === 0 && !loading && (
        <p>अजून कोणतेही ऑर्डर नाहीत.</p>
      )}

      <div className="admin-orders">
        {orders.map((order) => (
          <div key={order.id} className="admin-order-card">
            <div className="admin-order-head">
              <strong>#{order.id}</strong>
              <span className="admin-order-status">{order.status}</span>
              <span className="admin-order-date">
                {order.createdAtMs ? new Date(order.createdAtMs).toLocaleString("en-IN") : ""}
              </span>
            </div>
            <div className="admin-order-customer">
              <p><strong>{order.customer.fullName}</strong></p>
              <p>📞 {order.customer.phone}</p>
              <p>📍 {order.customer.address}</p>
              {order.locationLink && (
                <p>
                  🗺️ Google Maps:{" "}
                  <a href={order.locationLink} target="_blank" rel="noopener noreferrer">
                    {order.locationLink}
                  </a>
                </p>
              )}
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
    </div>
  );
}

export default function OrdersPage() {
  return (
    <StoreProvider>
      <Header />
      <OrdersInner />
      <Footer />
    </StoreProvider>
  );
}
