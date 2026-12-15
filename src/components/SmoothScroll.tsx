"use client";

import { useEffect } from "react";
import Lenis from "lenis";

type LenisWindow = Window & {
  __lenis?: Lenis;
  __lenisCleanup?: () => void;
};

export default function SmoothScroll() {
  useEffect(() => {
    const win = window as LenisWindow;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const progress = document.getElementById("scroll-progress");

    const updateProgress = (scroll: number, limit: number) => {
      if (!progress) return;
      const ratio = limit > 0 ? Math.min(1, Math.max(0, scroll / limit)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    };

    let lenis: Lenis | null = null;
    let rafId = 0;
    let onNativeScroll: (() => void) | null = null;

    if (!reduceMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        anchors: { offset: -88 },
      });
      win.__lenis = lenis;
      lenis.on("scroll", ({ scroll, limit }: { scroll: number; limit: number }) => {
        updateProgress(scroll, limit);
      });

      // Lenis needs an animation frame loop to apply its smooth scroll.
      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    } else {
      onNativeScroll = () => {
        const doc = document.documentElement;
        updateProgress(
          window.scrollY,
          doc.scrollHeight - window.innerHeight,
        );
      };
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      onNativeScroll();
    }

    // Reveal-on-scroll for every element marked with data-reveal.
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    const observeReveals = () => {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)")
        .forEach((el) => revealObserver.observe(el));
    };
    observeReveals();

    // New elements (filtered products, messages) must be observed too.
    const mutationObserver = new MutationObserver(observeReveals);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    win.__lenisCleanup = () => {
      win.__lenis = undefined;
      window.cancelAnimationFrame(rafId);
      lenis?.destroy();
      if (onNativeScroll) window.removeEventListener("scroll", onNativeScroll);
    };

    return () => {
      win.__lenisCleanup?.();
      revealObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span id="scroll-progress" />
    </div>
  );
}
