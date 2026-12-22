"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Plus, Star } from "lucide-react";
import type { Product } from "@/types/store";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const { addItem, openQuickView, formatPrice } = useCart();
  const [selectedFinish, setSelectedFinish] = useState(product.finishes[0]);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, selectedFinish, 1);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={index % 4 > 0 ? String(index % 4) : undefined}
      className="bg-[#FFFFFF] p-6 lg:p-7 flex flex-col justify-between group border border-[rgba(195,195,198,0.45)] transition-colors duration-300 hover:border-[#000000]"
    >
      <div>
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="kova-micro-label text-[#615E5E]">
            0{index + 1} · {product.category}
          </span>
          {product.badge ? (
            <span
              className={`kova-micro-label px-2.5 py-1 ${
                product.badge === "Limited"
                  ? "bg-[#000000] text-[#E9E1D6]"
                  : product.badge === "New"
                  ? "bg-[#F7EFE9] text-[#000000] border border-[#CB9D76]"
                  : "bg-[#ECECEC] text-[#000000]"
              }`}
            >
              {product.badge}
            </span>
          ) : (
            <span className="kova-micro-label text-[#615E5E]">Precision Series</span>
          )}
        </div>

        {/* Image Surface (0px architectural radius, subtle scale zoom on hover) */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F4F5] mb-6">
          <img
            src={product.imageUrl}
            alt={`${product.name} in ${selectedFinish.name}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />

          {/* Quick View Floating Pill Trigger */}
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="absolute bottom-3 right-3 h-9 px-3.5 rounded-full bg-white/95 backdrop-blur-sm text-[#000000] border border-[rgba(0,0,0,0.12)] inline-flex items-center gap-1.5 text-[12px] font-medium tracking-[0.04em] uppercase opacity-100 lg:opacity-0 lg:translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 transition-all duration-300 hover:bg-[#000000] hover:text-white cursor-pointer"
          >
            <span>Quick View</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Finish Swatches & Rating */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div
            className="flex items-center gap-2"
            role="radiogroup"
            aria-label={`Select finish for ${product.name}`}
          >
            {product.finishes.map((finish) => {
              const isSelected = finish.name === selectedFinish.name;
              return (
                <button
                  key={finish.name}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={finish.name}
                  title={finish.name}
                  onClick={() => setSelectedFinish(finish)}
                  className={`w-4 h-4 rounded-full transition-transform duration-200 cursor-pointer ${
                    isSelected
                      ? "ring-1 ring-[#000000] ring-offset-2 scale-110"
                      : "ring-1 ring-black/15 hover:scale-110"
                  }`}
                  style={{ backgroundColor: finish.hex }}
                />
              );
            })}
            <span className="text-[12px] text-[#615E5E] ml-1 truncate max-w-[110px]">
              {selectedFinish.name}
            </span>
          </div>

          <div className="inline-flex items-center gap-1 shrink-0">
            <Star
              className="w-3.5 h-3.5 fill-[#CEA04C] text-[#CEA04C]"
              strokeWidth={1.5}
            />
            <span className="text-[13px] font-medium text-[#000000]">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[12px] text-[#615E5E]">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="font-editorial text-[26px] leading-[1.12] tracking-[-0.02em] text-[#000000]">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="text-left hover:text-[#615E5E] transition-colors duration-200 cursor-pointer"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-2.5 text-[14px] leading-[1.55] text-[rgba(0,0,0,0.75)] line-clamp-2">
          {product.shortDescription}
        </p>
      </div>

      {/* Price & Actions Footer */}
      <div className="mt-6 pt-5 border-t border-[rgba(0,0,0,0.12)] flex items-center justify-between gap-3">
        <div>
          <span className="kova-micro-label text-[#615E5E] block">Unit Price</span>
          <span className="text-[19px] font-semibold tracking-[-0.01em] text-[#000000]">
            {formatPrice(product.price)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="h-10 px-3.5 rounded-full border border-[#C3C4C7] text-[13px] font-medium text-[#000000] hover:border-[#000000] transition-colors duration-200 cursor-pointer sm:hidden lg:inline-flex items-center"
          >
            Specs
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className={`h-10 pl-4 pr-1.5 rounded-full inline-flex items-center gap-2.5 text-[13px] font-medium transition-all duration-300 cursor-pointer ${
              justAdded
                ? "bg-[#CB9D76] text-[#000000]"
                : "bg-[#000000] text-[#FFFFFF] hover:bg-[#1A1A1A]"
            }`}
          >
            <span>{justAdded ? "Added!" : "Add to Bag"}</span>
            <span
              className={`w-7 h-7 rounded-full inline-flex items-center justify-center transition-colors duration-300 ${
                justAdded ? "bg-[#000000] text-white" : "bg-white text-black"
              }`}
            >
              {justAdded ? (
                <Check className="w-3.5 h-3.5" strokeWidth={2} />
              ) : (
                <Plus className="w-3.5 h-3.5" strokeWidth={1.8} />
              )}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
