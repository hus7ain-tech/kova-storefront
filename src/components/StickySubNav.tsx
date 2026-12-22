"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useCart, type CategoryFilter } from "@/context/CartContext";
import { scrollToTarget } from "@/lib/scroll";

const SUBNAV_ITEMS: {
  label: string;
  target: string;
  category?: CategoryFilter;
}[] = [
  { label: "Standards", target: "#standards" },
  { label: "All Hardware", target: "#collection", category: "All" },
  { label: "Workspace", target: "#collection", category: "Workspace" },
  { label: "Carry", target: "#collection", category: "Carry" },
  { label: "Power & Audio", target: "#collection", category: "Power & Audio" },
  { label: "Engineering", target: "#engineering" },
  { label: "Reviews", target: "#reviews" },
];

export function StickySubNav() {
  const { activeCategory, setActiveCategory, openCart, totalItems } = useCart();

  const handleClick = (item: (typeof SUBNAV_ITEMS)[number]) => {
    if (item.category) {
      setActiveCategory(item.category);
    }
    scrollToTarget(item.target);
  };

  return (
    <nav
      aria-label="On this page"
      className="sticky z-30 kova-subnav bg-[rgba(255,255,255,0.90)] backdrop-blur-[8px] border-b border-[rgba(195,195,198,0.70)]"
    >
      <div className="kova-wrap h-[68px] md:h-[72px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {SUBNAV_ITEMS.map((item) => {
            const isSelected =
              item.category !== undefined && activeCategory === item.category;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleClick(item)}
                className={`h-10 px-[18px] rounded-full text-[14px] font-medium whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-[#000000] text-[#FFFFFF] shadow-[inset_0_0_0_1px_#000000]"
                    : "bg-transparent text-[#000000] shadow-[inset_0_0_0_1px_#C3C4C7] hover:bg-[#000000] hover:text-[#FFFFFF] hover:shadow-[inset_0_0_0_1px_#000000]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={openCart}
          className="hidden md:inline-flex kova-pill kova-pill--dark kova-pill--compact shrink-0"
        >
          <span>Bag ({totalItems})</span>
          <span className="kova-pill__ic">
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </span>
        </button>
      </div>
    </nav>
  );
}
