"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Check, Minus, Plus, Star, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { ProductFinish } from "@/types/store";

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addItem,
    openCart,
    formatPrice,
  } = useCart();

  const [selectedFinish, setSelectedFinish] = useState<ProductFinish | null>(
    null
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedFinish(quickViewProduct.finishes[0]);
      setQuantity(1);
      setJustAdded(false);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeQuickView();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct || !selectedFinish) return null;

  const handleAddToCart = () => {
    addItem(quickViewProduct, selectedFinish, quantity);
    setJustAdded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-[6px]"
        onClick={closeQuickView}
        aria-hidden="true"
      />

      {/* Sharp Rectangular Architectural Modal */}
      <div
        className="relative z-10 w-full max-w-[960px] bg-[#FFFFFF] border border-[rgba(195,195,198,0.70)] grid grid-cols-1 md:grid-cols-12 max-h-[92vh] overflow-y-auto"
        data-lenis-prevent=""
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-20 w-11 h-11 rounded-full bg-[#000000] text-white hover:bg-[#CB9D76] hover:text-[#000000] inline-flex items-center justify-center transition-colors duration-300 cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>

        {/* Left Image Column */}
        <div className="md:col-span-6 bg-[#ECECEC] relative min-h-[280px] md:min-h-[480px]">
          <img
            src={quickViewProduct.imageUrl}
            alt={`${quickViewProduct.name} in ${selectedFinish.name}`}
            className="w-full h-full object-cover"
          />
          {quickViewProduct.badge && (
            <span className="absolute top-4 left-4 kova-micro-label px-3 py-1.5 bg-[#000000] text-[#E9E1D6]">
              {quickViewProduct.badge}
            </span>
          )}
        </div>

        {/* Right Specs & Configuration Column */}
        <div className="md:col-span-6 p-7 md:p-10 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between gap-4 pr-10">
              <span className="kova-eyebrow text-[#615E5E]">
                {quickViewProduct.category}
              </span>
              <div className="inline-flex items-center gap-1.5">
                <Star
                  className="w-4 h-4 fill-[#CEA04C] text-[#CEA04C]"
                  strokeWidth={1.5}
                />
                <span className="text-[14px] font-medium text-[#000000]">
                  {quickViewProduct.rating.toFixed(1)}
                </span>
                <span className="text-[13px] text-[#615E5E]">
                  ({quickViewProduct.reviewCount} reviews)
                </span>
              </div>
            </div>

            <h2
              id="quick-view-title"
              className="mt-3 font-editorial text-[34px] md:text-[40px] leading-[1.06] tracking-[-0.02em] text-[#000000]"
            >
              {quickViewProduct.name}
            </h2>

            <div className="mt-3 text-[24px] font-semibold text-[#000000]">
              {formatPrice(quickViewProduct.price)}
            </div>

            <p className="mt-4 text-[15px] leading-[1.6] text-[#615E5E]">
              {quickViewProduct.shortDescription}
            </p>

            {/* Technical Specs List (design-system.md hairline rows) */}
            <div className="mt-6 border-t border-[rgba(0,0,0,0.15)]">
              <span className="kova-micro-label text-[#615E5E] block pt-4 pb-2">
                Technical Specifications
              </span>
              <ul className="divide-y divide-[rgba(0,0,0,0.12)]">
                {quickViewProduct.specs.map((spec, idx) => (
                  <li
                    key={spec}
                    className="py-2.5 flex items-baseline gap-3 text-[14px] text-[#000000]"
                  >
                    <span className="kova-micro-label text-[#CB9D76] shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Color Finish Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <span className="kova-micro-label text-[#615E5E]">
                  Finish Selection
                </span>
                <span className="text-[13px] font-medium text-[#000000]">
                  {selectedFinish.name}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {quickViewProduct.finishes.map((finish) => {
                  const active = finish.name === selectedFinish.name;
                  return (
                    <button
                      key={finish.name}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      className={`h-10 px-4 rounded-full inline-flex items-center gap-2.5 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                        active
                          ? "bg-[#000000] text-[#FFFFFF]"
                          : "bg-[#ECECEC] text-[#000000] hover:bg-[#E4E4E4]"
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/40"
                        style={{ backgroundColor: finish.hex }}
                      />
                      <span>{finish.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quantity Stepper + Primary CTA */}
          <div className="pt-5 border-t border-[rgba(0,0,0,0.15)] flex flex-col gap-3">
            <div className="flex items-center gap-4">
              {/* Circular Quantity Steppers (design-system.md §4.3) */}
              <div className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 rounded-full shadow-[inset_0_0_0_1px_#C3C4C7] hover:bg-[#000000] hover:text-[#FFFFFF] hover:shadow-[inset_0_0_0_1px_#000000] inline-flex items-center justify-center transition-colors duration-300 cursor-pointer"
                >
                  <Minus className="w-4 h-4" strokeWidth={1.6} />
                </button>
                <span className="font-editorial text-[26px] w-7 text-center text-[#000000]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-10 rounded-full shadow-[inset_0_0_0_1px_#C3C4C7] hover:bg-[#000000] hover:text-[#FFFFFF] hover:shadow-[inset_0_0_0_1px_#000000] inline-flex items-center justify-center transition-colors duration-300 cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 kova-pill kova-pill--dark justify-between"
              >
                <span>
                  {justAdded
                    ? "Added to Bag"
                    : `Add to Bag · ${formatPrice(
                        quickViewProduct.price * quantity
                      )}`}
                </span>
                <span className="kova-pill__ic">
                  {justAdded ? (
                    <Check className="w-4 h-4" strokeWidth={1.8} />
                  ) : (
                    <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                  )}
                </span>
              </button>
            </div>

            {justAdded && (
              <div className="flex items-center justify-between bg-[#F7EFE9] border border-[#CB9D76] px-4 py-2.5 text-[13px]">
                <span className="text-[#000000] font-medium">
                  Added {quantity} × {quickViewProduct.name} ({selectedFinish.name})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    closeQuickView();
                    openCart();
                  }}
                  className="font-semibold underline underline-offset-4 text-[#000000] cursor-pointer"
                >
                  Open Bag
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
