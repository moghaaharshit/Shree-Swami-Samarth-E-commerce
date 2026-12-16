"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StoreProvider, useStore } from "@/components/StoreProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { fetchOrdersByUser, type Order } from "@/lib/orders";
import OrderCard from "@/components/OrderCard";
import CartDrawer from "@/components/CartDrawer";
import FlyToCart from "@/components/FlyToCart";
import Toast from "@/components/Toast";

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

      <div className="admin-orders">
        {orders.map((order) => (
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
