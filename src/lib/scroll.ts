import type Lenis from "lenis";

declare global {
  interface Window {
    __kovaLenis?: Lenis;
  }
}

export function scrollToTarget(selector: string) {
  if (typeof window === "undefined") return;
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;

  const lenis = window.__kovaLenis;
  if (lenis) {
    const scrollMarginTop =
      parseFloat(window.getComputedStyle(el).scrollMarginTop) || 0;
    lenis.scrollTo(el, {
      duration: 1.35,
      offset: -scrollMarginTop,
    });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
