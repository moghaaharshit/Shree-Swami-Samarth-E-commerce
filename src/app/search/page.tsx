"use client";

import { useEffect } from "react";
import { StoreProvider, useStore } from "@/components/StoreProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Products from "@/components/Products";
import SmoothScroll from "@/components/SmoothScroll";

function SearchInner() {
  const { showAll } = useStore();
  useEffect(() => {
    showAll(false);
  }, [showAll]);
  return (
    <main id="main" style={{ paddingTop: "1rem" }}>
      <Products title="सर्व उत्पादने" simple />
    </main>
  );
}

export default function SearchPage() {
  return (
    <StoreProvider initialView="all">
      <SmoothScroll />
      <Header />
      <SearchInner />
      <Footer />
    </StoreProvider>
  );
}