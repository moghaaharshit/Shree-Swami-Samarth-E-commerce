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
  const { showAll, t } = useStore();
  useEffect(() => {
    showAll(false);
  }, [showAll]);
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
