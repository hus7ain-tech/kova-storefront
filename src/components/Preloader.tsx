"use client";

import React, { useEffect, useRef, useState } from "react";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [isOut, setIsOut] = useState(false);
  const [progress, setProgress] = useState(0);
  const [readyLabel, setReadyLabel] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Handle back/forward cache restore cleanly
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        root.classList.add("kova-hero-go");
        setVisible(false);
      }
    };
    window.addEventListener("pageshow", onPageShow);

    if (reducedMotion) {
      setProgress(100);
      setReadyLabel(true);
      root.classList.add("kova-hero-go");
      setIsOut(true);
      const t = window.setTimeout(() => setVisible(false), 260);
      return () => {
        window.clearTimeout(t);
        window.removeEventListener("pageshow", onPageShow);
      };
    }

    const start = performance.now();
    let current = 0;
    let finished = false;
    let t1 = 0;
    let t2 = 0;

    const tick = (now: number) => {
      const elapsed = now - start;

      // Measure eager images + fonts readiness
      const imgs = Array.from(document.images).filter(
        (img) => img.loading !== "lazy" && img.getAttribute("src")
      );
      const loadedImgs = imgs.filter(
        (img) => img.complete && img.naturalWidth > 0
      ).length;
      const imgRatio = imgs.length ? loadedImgs / imgs.length : 1;
      const fontsReady = document.fonts?.status === "loaded" ? 1 : 0;
      const realProgress = imgRatio * 0.85 + fontsReady * 0.15;

      // Smooth minimum editorial ramp (~950ms) paired with real asset readiness
      const floorRamp = Math.min(1, elapsed / 920);
      const target = Math.min(99, Math.max(realProgress * floorRamp * 100, floorRamp * 94));
      const gap = Math.max(0, target - current);
      current = Math.min(99, current + Math.min(gap, Math.max(0.8, gap * 0.18)));

      setProgress(Math.round(current));

      if ((realProgress >= 0.99 || elapsed > 2800) && elapsed >= 880 && !finished) {
        finished = true;
        setProgress(100);
        setReadyLabel(true);

        t1 = window.setTimeout(() => {
          root.classList.add("kova-hero-go");
          setIsOut(true);
        }, 150);

        t2 = window.setTimeout(() => {
          setVisible(false);
        }, 1100);
        return;
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`kova-ldr ${isOut ? "is-out" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading KOVA Storefront"
    >
      <div className="inline-flex items-center gap-3 opacity-85">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="text-white"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M8.5 7V17M8.5 12L15.5 7M10.5 10.6L15.5 17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>
        <span className="text-[15px] font-semibold tracking-[0.26em] uppercase">
          KOVA
        </span>
      </div>

      <p className="kova-ldr__n" aria-hidden="true">
        {progress}%
      </p>

      <div className="kova-ldr__bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${(progress / 100).toFixed(3)})` }} />
      </div>

      <p className="kova-ldr__t">
        {readyLabel ? "Ready" : "Calibrating Hardware ..."}
      </p>
    </div>
  );
}
