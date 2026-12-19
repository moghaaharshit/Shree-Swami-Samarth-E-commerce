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

function OrdersInner() {
  const router = useRouter();
  const { user, authReady, signInWithGoogle, showToast, t } = useStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  const ORDER_FILTERS: { key: "all" | OrderStatus; label: string }[] = [
    { key: "all", label: t.orders.filterAll },
    { key: "pending", label: t.orders.statusPending },
    { key: "shipped", label: t.orders.statusShipped },
    { key: "completed", label: t.orders.statusCompleted },
    { key: "rejected", label: t.orders.statusRejected },
  ];

  const load = async () => {
    if (!user) return;
    setLoading(true);
    setError("");
    try {
      const data = await fetchOrdersByUser(user.uid);
      setOrders(data);
    } catch (e) {
      console.error(e);
      setError(t.orders.error);
    } finally {
      setLoading(false);
      setLoaded(true);
    }
  };

  useEffect(() => {
    if (authReady && user) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, user]);

  const filteredOrders = orders.filter(
    (order) => filter === "all" || normalizeOrderStatus(order.status) === filter,
  );

  if (!authReady || (user && !loaded)) {
    return (
      <div className="container orders-loading" role="status" aria-live="polite">
        <span className="orders-spinner" aria-hidden="true" />
        <p>{t.common.loading}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container" style={{ padding: "4rem 1rem", maxWidth: 420, margin: "0 auto", textAlign: "center" }}>
        <h1>{t.orders.title}</h1>
        <p>{t.common.signInRequired}</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => signInWithGoogle().catch(() => showToast(t.common.signInFail))}
        >
          {t.common.continueGoogle}
        </button>
        <div style={{ marginTop: "1rem" }}>
          <button type="button" className="btn btn-outline" onClick={() => router.push("/")}>
            {t.order.homeBtn}
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container orders-loading" role="status" aria-live="polite">
        <span className="orders-spinner" aria-hidden="true" />
        <p>{t.common.loading}</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "2rem 1rem 4rem" }}>
      <div className="admin-main-head" style={{ marginBottom: "1.5rem" }}>
        <div>
          <h1 className="admin-main-title">{t.orders.title}</h1>
          <p className="admin-main-sub">{t.orders.subtitle}</p>
        </div>
        <button className="btn btn-outline" onClick={load} disabled={loading}>
          {loading ? t.orders.refreshing : t.orders.refresh}
        </button>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {orders.length === 0 && !loading && (
        <p>{t.orders.empty}</p>
      )}

      {orders.length > 0 && (
        <div className="filter-chips order-filter-chips" role="group" aria-label={t.products.filterAria}>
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
        <p>{t.orders.emptyFiltered}</p>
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
