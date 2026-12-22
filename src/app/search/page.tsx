"use client";

import { useEffect } from "react";
import { StoreProvider, useStore } from "@/components/StoreProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Products from "@/components/Products";
import CartDrawer from "@/components/CartDrawer";
import FlyToCart from "@/components/FlyToCart";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Toast from "@/components/Toast";

function SearchInner() {
  const { showAll, setQuery, t } = useStore();
  useEffect(() => {
    showAll(false);
    const q = new URLSearchParams(window.location.search).get("q");
    if (q && q.trim()) setQuery(q.trim());
  }, [showAll, setQuery]);
  return (
    <main id="main" style={{ paddingTop: "1rem" }}>
      <Products title={t.products.allLabel} simple />
    </main>
  );
}

export default function SearchPage() {
  return (
    <StoreProvider initialView="all">
      <Header />
      <SearchInner />
      <Footer />
      <CartDrawer />
      <FlyToCart />
      <FloatingWhatsApp />
      <Toast />
    </StoreProvider>
  );
}
