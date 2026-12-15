"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MenuIcon, CloseIcon } from "@/components/Icons";
import { useRouter } from "next/navigation";
import { fetchOrders, type Order } from "@/lib/orders";
import OrderCard from "@/components/OrderCard";

export default function AdminPage() {
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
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

  const handleLogout = () => {
    try {
      sessionStorage.removeItem("sss-admin-auth");
    } catch {}
    router.push("/");
  };

  if (!authed) {
    return (
      <div className="admin-login-wrap">
        <div className="admin-login-card">
          <div className="admin-login-brand">
            <Image
              src="/images/logo-cow.png"
              alt="श्री स्वामी समर्थ गौशाळा"
              width={72}
              height={54}
              className="admin-login-logo"
            />
            <div>
              <h1 className="admin-login-title">Admin Panel</h1>
              <p className="admin-login-sub">श्री स्वामी समर्थ गौशाळा</p>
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
              src="/images/logo-cow.png"
              alt="श्री स्वामी समर्थ गौशाळा"
              width={44}
              height={33}
              className="admin-topbar-logo"
            />
            <div>
              <span className="admin-topbar-title">Admin Panel</span>
              <span className="admin-topbar-sub">श्री स्वामी समर्थ गौशाळा</span>
            </div>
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
          <button type="button" className="admin-sidebar-item is-active" onClick={() => setSidebarOpen(false)}>
            📦 ऑर्डर
          </button>
          <div className="admin-sidebar-stats">
            <span className="admin-sidebar-stat-label">एकूण ऑर्डर</span>
            <span className="admin-sidebar-stat-value">{orders.length}</span>
          </div>
        </aside>
        <main className="admin-main">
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

          <div className="admin-orders">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} admin />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}