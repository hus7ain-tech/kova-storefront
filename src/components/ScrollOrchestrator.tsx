"use client";

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import { ArrowUp } from "lucide-react";

export function ScrollOrchestrator() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // 1. Fixed Header Scroll State (html.kova-scrolled) & Floating Top Button
    const updateScrollState = () => {
      const y = window.scrollY;
      root.classList.toggle("kova-scrolled", y > 24);
      setShowTop(y > 640);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    // 2. Lenis Weighted Smooth Scrolling
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!reducedMotion && root.scrollHeight > window.innerHeight + 80) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        prevent: (node) =>
          Boolean(
            node &&
              typeof node.closest === "function" &&
              node.closest('[role="dialog"]')
          ),
      });
      window.__kovaLenis = lenis;

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    }

    // 3. IntersectionObserver Scroll-Reveal System ([data-aos] -> .kova-aos-in)
    let io: IntersectionObserver | null = null;
    let mut: MutationObserver | null = null;

    if (!reducedMotion && "IntersectionObserver" in window) {
      root.classList.add("kova-aos");
      const margin =
        window.innerWidth < 768 ? "0px 0px -4% 0px" : "0px 0px -8% 0px";

      const reveal = (el: Element) => {
        el.classList.add("kova-aos-in");
        io?.unobserve(el);
      };

      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
              reveal(entry.target);
            }
          }
        },
        { rootMargin: margin, threshold: 0.01 }
      );

      const scan = () => {
        const nodes = document.querySelectorAll(
          "[data-aos]:not(.kova-aos-in)"
        );
        nodes.forEach((node) => {
          const rect = node.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
            reveal(node);
          } else {
            io?.observe(node);
          }
        });
      };

      scan();

      // Watch DOM for dynamic category filtering + dialog locks for Lenis
      let scanScheduled = false;
      mut = new MutationObserver(() => {
        if (lenis) {
          const hasDialog = Boolean(document.querySelector('[role="dialog"]'));
          if (hasDialog) {
            lenis.stop();
          } else {
            lenis.start();
          }
        }
        if (!scanScheduled) {
          scanScheduled = true;
          window.requestAnimationFrame(() => {
            scanScheduled = false;
            scan();
          });
        }
      });

      mut.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (lenis) {
        lenis.destroy();
        delete window.__kovaLenis;
      }
      io?.disconnect();
      mut?.disconnect();
      root.classList.remove("kova-aos", "kova-scrolled");
    };
  }, []);

  const handleScrollTop = () => {
    if (window.__kovaLenis) {
      window.__kovaLenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Scroll to top"
      className={`mb mb-top ${showTop ? "is-on" : ""}`}
    >
      <span className="hidden md:inline">Scroll to top</span>
      <span className="mb-ic" aria-hidden="true">
        <ArrowUp className="w-4 h-4" strokeWidth={1.6} />
      </span>
    </button>
  );
}
