"use client";

import React from "react";
import { Award, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function TrustBar() {
  const { formatPrice, freeShippingThreshold } = useCart();

  const updateShinePosition = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--shine-x", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--shine-y", `${y.toFixed(1)}%`);
  };

  const metrics = [
    {
      value: "4.9/5",
      label: "Verified Hardware Rating",
      detail: "Across 3,420+ desk & carry setups worldwide",
      icon: Award,
    },
    {
      value: "2-Year",
      label: "Hardware Warranty",
      detail: "Full CNC machining, switch & electronics cover",
      icon: ShieldCheck,
    },
    {
      value: "Free Express",
      label: `Shipping Over ${formatPrice(freeShippingThreshold)}`,
      detail: "Tracked priority dispatch within 24 business hours",
      icon: Truck,
    },
    {
      value: "30-Day",
      label: "Desk Trial Guarantee",
      detail: "Test in your daily workflow with zero-fee returns",
      icon: RotateCcw,
    },
  ];

  return (
    <section
      id="standards"
      aria-label="KOVA Quality Standards"
      className="bg-[#FFFFFF] py-16 lg:py-24 scroll-mt-[72px]"
    >
      <div className="kova-wrap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[rgba(195,195,198,0.70)]">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                data-aos="zoom-in"
                data-aos-delay={idx > 0 ? String(idx) : undefined}
                className={`relative hover:z-10 ${
                  idx < metrics.length - 1
                    ? "border-b sm:border-b-0 lg:border-r border-[rgba(195,195,198,0.70)]"
                    : ""
                } ${
                  idx === 0 || idx === 1
                    ? "sm:border-b lg:border-b-0 border-[rgba(195,195,198,0.70)]"
                    : ""
                } ${
                  idx % 2 === 0
                    ? "sm:border-r border-[rgba(195,195,198,0.70)]"
                    : ""
                }`}
              >
                <div
                  onPointerEnter={updateShinePosition}
                  onPointerMove={updateShinePosition}
                  className="kova-tile p-8 h-full flex flex-col justify-between min-h-[210px] lg:min-h-[236px]"
                >
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <span className="kova-micro-label text-[#615E5E]">
                      0{idx + 1} / Standard
                    </span>
                    <Icon
                      className="w-8 h-8 text-[#615E5E] shrink-0"
                      strokeWidth={1.1}
                    />
                  </div>

                  <div className="relative z-10 mt-8">
                    <div className="font-editorial text-[42px] lg:text-[52px] leading-[0.95] tracking-[-0.02em] text-[#000000]">
                      {metric.value}
                    </div>
                    <p className="mt-3 text-[15px] font-medium text-[#000000]">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-[14px] leading-[1.45] text-[#615E5E]">
                      {metric.detail}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
