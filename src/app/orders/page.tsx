"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StoreProvider, useStore } from "@/components/StoreProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  fetchOrdersByUser,
  normalizeOrderStatus,
  type Order,
  type OrderStatus,
} from "@/lib/orders";
import OrderCard from "@/components/OrderCard";
import CartDrawer from "@/components/CartDrawer";
import FlyToCart from "@/components/FlyToCart";
import Toast from "@/components/Toast";

const ORDER_FILTERS: { key: "all" | OrderStatus; label: string }[] = [
  { key: "all", label: "सर्व" },
  { key: "pending", label: "Pending" },
  { key: "shipped", label: "Shipped" },
  { key: "completed", label: "Completed" },
  { key: "rejected", label: "Rejected" },
];

function OrdersInner() {
  const router = useRouter();
  const { user, authReady, signInWithGoogle, showToast } = useStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");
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

  const filteredOrders = orders.filter(
    (order) => filter === "all" || normalizeOrderStatus(order.status) === filter,
  );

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
      <div className="admin-main-head" style={{ marginBottom: "1.5rem" }}>
        <div>
          <h1 className="admin-main-title">माझे ऑर्डर</h1>
          <p className="admin-main-sub">
            गेल्या ७ दिवसांतील ऑर्डरचा तपशील (जुन्या ऑर्डर आपोआप काढल्या जातात)
          </p>
        </div>
        <button className="btn btn-outline" onClick={load} disabled={loading}>
          {loading ? "Loading..." : "🔄 Refresh"}
        </button>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {orders.length === 0 && !loading && (
        <p>अजून कोणतेही ऑर्डर नाहीत.</p>
      )}

      {orders.length > 0 && (
        <div className="filter-chips order-filter-chips" role="group" aria-label="ऑर्डर फिल्टर करा">
          {ORDER_FILTERS.map((f) => {
            const count =
              f.key === "all"
                ? orders.length
                : orders.filter((o) => normalizeOrderStatus(o.status) === f.key).length;
            return (
              <button
                key={f.key}
                type="button"
                className={`filter-chip${filter === f.key ? " is-active" : ""}`}
                aria-pressed={filter === f.key}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
                <span className="filter-chip-count">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      {orders.length > 0 && filteredOrders.length === 0 && (
        <p>या status मध्ये कोणतेही ऑर्डर नाहीत.</p>
      )}

      <div className="admin-orders">
        {filteredOrders.map((order) => (
          <OrderCard key={order.id} order={order} />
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
      <CartDrawer />
      <FlyToCart />
      <Toast />
    </StoreProvider>
  );
}
