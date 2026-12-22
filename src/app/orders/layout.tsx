import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "माझ्या ऑर्डर्स",
  robots: { index: false, follow: true },
};

export default function OrdersLayout({ children }: { children: ReactNode }) {
  return children;
}
