"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MenuIcon, CloseIcon } from "@/components/Icons";
import { useRouter } from "next/navigation";
import {
  deleteOrder,
  fetchOrders,
  normalizeOrderStatus,
  updateOrderStatus,
  type Order,
  type OrderStatus,
} from "@/lib/orders";
import { DEFAULT_SETTINGS, fetchSiteSettings } from "@/lib/settings";
import OrderCard from "@/components/OrderCard";
import AdminProducts from "@/components/AdminProducts";
import AdminCategories from "@/components/AdminCategories";
import AdminGeneral from "@/components/AdminGeneral";
import AdminBanners from "@/components/AdminBanners";
import AdminWhatsApp from "@/components/AdminWhatsApp";

type AdminView =
  | "orders"
  | "products"
  | "categories"
  | "banners"
  | "general"
  | "whatsapp";

const ORDER_FILTERS: { key: "all" | OrderStatus; label: string }[] = [
  { key: "all", label: "सर्व" },
  { key: "pending", label: "Pending" },
  { key: "shipped", label: "Shipped" },
  { key: "completed", label: "Completed" },
  { key: "rejected", label: "Rejected" },
];

export default function AdminPage() {
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
  const [view, setView] = useState<AdminView>("orders");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [code, setCode] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [siteName, setSiteName] = useState(DEFAULT_SETTINGS.name);
  const [siteLogo, setSiteLogo] = useState(DEFAULT_SETTINGS.logoUrl);
  const [updatingId, setUpdatingId] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [orderFilter, setOrderFilter] = useState<"all" | OrderStatus>("all");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("sss-admin-auth") === "1") setAuthed(true);
    } catch {}
  }, []);

  useEffect(() => {
    let active = true;
    fetchSiteSettings()
      .then((s) => {
        if (active) {
          setSiteName(s.name);
          setSiteLogo(s.logoUrl || DEFAULT_SETTINGS.logoUrl);
        }
      })
      .catch((err) => console.error(err));
    return () => {
      active = false;
    };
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

  // Re-run the 24-hour auto cleanup while the admin panel stays open,
  // and refresh orders when the admin comes back to this tab.
  useEffect(() => {
    if (!authed) return;
    const refresh = () => {
      fetchOrders()
        .then((data) => setOrders(data))
        .catch((err) => console.error(err));
    };
    const timer = window.setInterval(refresh, 10 * 60 * 1000);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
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

  const handleLogout = () => {
    try {
      sessionStorage.removeItem("sss-admin-auth");
    } catch {}
    router.push("/");
  };

  const handleStatusChange = async (order: Order, status: OrderStatus) => {
    if (!order.id) return;
    setError("");
    setUpdatingId(order.id);
    try {
      await updateOrderStatus(order.id, status);
      setOrders((prev) =>
        prev.map((o) =>
          o.id === order.id
            ? { ...o, status, statusUpdatedAtMs: Date.now() }
            : o,
        ),
      );
    } catch (err) {
      console.error(err);
      setError("ऑर्डर स्टेटस अपडेट झाला नाही");
    } finally {
      setUpdatingId("");
    }
  };

  const handleDeleteOrder = async (order: Order) => {
    if (!order.id) return;
    if (!window.confirm(`Delete order #${order.id} from the database permanently?`)) return;
    setError("");
    setDeletingId(order.id);
    try {
      await deleteOrder(order.id);
      setOrders((prev) => prev.filter((o) => o.id !== order.id));
    } catch (err) {
      console.error(err);
      setError("ऑर्डर काढला गेला नाही");
    } finally {
      setDeletingId("");
    }
  };

  const filteredOrders = orders.filter(
    (order) =>
      orderFilter === "all" || normalizeOrderStatus(order.status) === orderFilter,
  );

  if (!authed) {
    return (
      <div className="admin-login-wrap">
        <div className="admin-login-card">
          <div className="admin-login-brand">
            <Image
              src={siteLogo || DEFAULT_SETTINGS.logoUrl}
              alt={siteName}
              width={72}
              height={54}
              className="admin-login-logo"
            />
            <div>
              <h1 className="admin-login-title">Admin Panel</h1>
              <p className="admin-login-sub">{siteName}</p>
            </div>
          </div>
          <form onSubmit={handleLogin} className="admin-login-form">
            <label htmlFor="admin-code" className="admin-login-label">
              Access code
            </label>
            <input
              id="admin-code"
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="कोड टाका"
              autoFocus
            />
            {error && <p className="admin-login-error">{error}</p>}
            <div className="admin-login-actions">
              <button type="submit" className="btn btn-primary">
                Proceed
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => router.push("/")}
              >
                मुख्यपृष्ठ
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar-left">
          <button
            type="button"
            className="admin-hamburger"
            aria-label="मेनू"
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((o) => !o)}
          >
            {sidebarOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
          <div className="admin-topbar-brand">
            <Image
              src={siteLogo || DEFAULT_SETTINGS.logoUrl}
              alt={siteName}
              width={112}
              height={84}
              className="admin-topbar-logo"
            />
            <span className="admin-topbar-title">{siteName}</span>
          </div>
        </div>
        <button type="button" className="btn btn-outline admin-logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      {sidebarOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="admin-layout">
        <aside className={`admin-sidebar${sidebarOpen ? " is-open" : ""}`}>
          <div className="admin-sidebar-brand">पॅनेल</div>
          <button
            type="button"
            className={`admin-sidebar-item${view === "orders" ? " is-active" : ""}`}
            onClick={() => {
              setView("orders");
              setSidebarOpen(false);
            }}
          >
            📦 ऑर्डर
          </button>
          <button
            type="button"
            className={`admin-sidebar-item${view === "products" ? " is-active" : ""}`}
            onClick={() => {
              setView("products");
              setSidebarOpen(false);
            }}
          >
            🛍️ उत्पादने
          </button>
          <button
            type="button"
            className={`admin-sidebar-item${view === "categories" ? " is-active" : ""}`}
            onClick={() => {
              setView("categories");
              setSidebarOpen(false);
            }}
          >
            🗂️ श्रेणी
          </button>
          <button
            type="button"
            className={`admin-sidebar-item${view === "banners" ? " is-active" : ""}`}
            onClick={() => {
              setView("banners");
              setSidebarOpen(false);
            }}
          >
            🖼️ बॅनर
          </button>
          <button
            type="button"
            className={`admin-sidebar-item${view === "general" ? " is-active" : ""}`}
            onClick={() => {
              setView("general");
              setSidebarOpen(false);
            }}
          >
            ⚙️ General
          </button>
          <button
            type="button"
            className={`admin-sidebar-item${view === "whatsapp" ? " is-active" : ""}`}
            onClick={() => {
              setView("whatsapp");
              setSidebarOpen(false);
            }}
          >
            💬 WhatsApp
          </button>
          <div className="admin-sidebar-stats">
            <span className="admin-sidebar-stat-label">एकूण ऑर्डर</span>
            <span className="admin-sidebar-stat-value">{orders.length}</span>
          </div>
        </aside>
        <main className="admin-main">
          {view === "whatsapp" ? (
            <AdminWhatsApp />
          ) : view === "products" ? (
            <AdminProducts />
          ) : view === "categories" ? (
            <AdminCategories />
          ) : view === "banners" ? (
            <AdminBanners />
          ) : view === "general" ? (
            <AdminGeneral
              onSaved={(s) => {
                setSiteName(s.name);
                setSiteLogo(s.logoUrl || DEFAULT_SETTINGS.logoUrl);
              }}
            />
          ) : (
            <>
              <div className="admin-main-head">
                <div>
                  <h1 className="admin-main-title">ऑर्डर</h1>
                  <p className="admin-main-sub">
                    वेबसाइटवरून आलेले सर्व ऑर्डर
                  </p>
                </div>
                <button className="btn btn-outline" onClick={loadOrders} disabled={loading}>
                  {loading ? "Loading..." : "🔄 Refresh"}
                </button>
              </div>

              {error && <p className="admin-error">{error}</p>}

              {orders.length === 0 && !loading && (
                <div className="admin-empty">
                  <span className="admin-empty-icon">📭</span>
                  <p>अजून कोणतेही ऑर्डर नाहीत.</p>
                </div>
              )}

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
                      className={`filter-chip${orderFilter === f.key ? " is-active" : ""}`}
                      aria-pressed={orderFilter === f.key}
                      onClick={() => setOrderFilter(f.key)}
                    >
                      {f.label}
                      <span className="filter-chip-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              {filteredOrders.length === 0 && !loading && orders.length > 0 && (
                <div className="admin-empty">
                  <span className="admin-empty-icon">📭</span>
                  <p>या status मध्ये कोणतेही ऑर्डर नाहीत.</p>
                </div>
              )}

              <div className="admin-orders">
                {filteredOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    admin
                    onStatusChange={handleStatusChange}
                    onDelete={handleDeleteOrder}
                    updating={updatingId === order.id}
                    deleting={deletingId === order.id}
                  />
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
