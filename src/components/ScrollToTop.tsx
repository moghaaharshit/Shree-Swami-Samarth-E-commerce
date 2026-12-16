"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type LenisLike = {
  scrollTo: (target: number, options?: { immediate?: boolean }) => void;
};

/**
 * Every page opens at the top. Runs on the first load and on each route change.
 * Same-page hash/anchor scrolling is not affected.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
    } catch {}

    const jump = () => {
      const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
      if (lenis) lenis.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    jump();
    const raf = window.requestAnimationFrame(jump);
    const timer = window.setTimeout(jump, 60);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
