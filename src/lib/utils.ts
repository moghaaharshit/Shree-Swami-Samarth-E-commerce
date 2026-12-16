export function formatINR(value: number): string {
  const decimals = !Number.isInteger(value) || value < 10 ? 2 : 0;
  return value.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: 2,
  });
}

type LenisLike = {
  scrollTo: (
    target: HTMLElement | number,
    options?: { offset?: number; duration?: number; immediate?: boolean },
  ) => void;
};

export function scrollToId(id: string, offset?: number): void {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  const nav = document.querySelector<HTMLElement>(".main-nav");
  const finalOffset = offset ?? -((nav?.offsetHeight ?? 52) + 10);
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) {
    lenis.scrollTo(el, { offset: finalOffset, duration: 1.25 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function variantText(variant: {
  label?: string;
  weightGrams?: number;
  pieces?: number;
}): string {
  if (variant.label && variant.label.trim()) return variant.label.trim();
  if (variant.weightGrams) return `${variant.weightGrams} ग्रॅम`;
  return `${variant.pieces ?? 1} पीस`;
}

export function scrollToTop(): void {
  if (typeof window === "undefined") return;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) lenis.scrollTo(0, { duration: 1.1 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}
