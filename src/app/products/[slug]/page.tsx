import type { Metadata } from "next";
import { getProduct, PRODUCTS } from "@/data/site";
import { SITE_URL } from "@/lib/constants";
import ProductDetail from "@/components/ProductDetail";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";
import FlyToCart from "@/components/FlyToCart";
import CartDrawer from "@/components/CartDrawer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Toast from "@/components/Toast";
import { StoreProvider } from "@/components/StoreProvider";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name.mr}${product.line2 ? ` ${product.line2.mr}` : ""}`,
    description: product.description.mr,
    alternates: { canonical: `${SITE_URL}/products/${slug}` },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Static products and admin-added products (loaded on the client) both use this page.
  return (
    <StoreProvider initialView="all">
      <SmoothScroll />
      <Header />
      <ProductDetail />
      <Footer />
      <CartDrawer />
      <FlyToCart />
      <FloatingWhatsApp />
      <Toast />
    </StoreProvider>
  );
}