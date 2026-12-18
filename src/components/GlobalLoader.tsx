"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Thin top loading bar for the whole site.
 * Shows on page load, route changes, link clicks and button presses.
 */
export default function GlobalLoader() {
  const pathname = usePathname();
  const [active, setActive] = useState(true);
  const [runId, setRunId] = useState(0);
  const timerRef = useRef<number | null>(null);

  const start = useCallback((duration = 500) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setActive(true);
    setRunId((n) => n + 1);
    timerRef.current = window.setTimeout(() => {
      setActive(false);
      timerRef.current = null;
    }, duration);
  }, []);

  // First load and every route change.
  useEffect(() => {
    start(700);
  }, [pathname, start]);

  // Catch router.push / router.replace navigation.
  useEffect(() => {
    const originalPush = window.history.pushState;
    const originalReplace = window.history.replaceState;
    const wrappedPush = function (
      this: History,
      ...args: Parameters<History["pushState"]>
    ) {
      originalPush.apply(this, args);
      start(800);
    };
    const wrappedReplace = function (
      this: History,
      ...args: Parameters<History["replaceState"]>
    ) {
      originalReplace.apply(this, args);
      start(800);
    };
    window.history.pushState = wrappedPush;
    window.history.replaceState = wrappedReplace;
    return () => {
      window.history.pushState = originalPush;
      window.history.replaceState = originalReplace;
    };
  }, [start]);

  // Button presses, link clicks and form submits.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const el = target.closest<HTMLElement>(
        "button, a[href], [role='button'], input[type='submit']",
      );
      if (!el) return;
      if (el.closest("[data-no-loader]")) return;
      if (
        (el as HTMLButtonElement).disabled ||
        el.getAttribute("aria-disabled") === "true"
      ) {
        return;
      }
      start(el.matches("a[href]") ? 800 : 450);
    };
    const onSubmit = (event: SubmitEvent) => {
      const form = event.target;
      if (form instanceof Element && form.closest("[data-no-loader]")) return;
      start(700);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, [start]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  return (
    <div
      className={`global-loader${active ? " is-active" : ""}`}
      role="progressbar"
      aria-hidden={!active}
      aria-label="Loading"
    >
      {active && <span key={runId} className="global-loader-bar" />}
    </div>
  );
}
