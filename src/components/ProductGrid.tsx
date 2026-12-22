"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpDown, Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useCart, type CategoryFilter } from "@/context/CartContext";
import { ProductCard } from "./ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Workspace",
  "Carry",
  "Power & Audio",
];

export function ProductGrid() {
  const { activeCategory, setActiveCategory, searchQuery, setSearchQuery } =
    useCart();
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.specs.some((spec) => spec.toLowerCase().includes(query))
      );
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <section id="collection" className="bg-[#ECECEC] py-24 lg:py-32 scroll-mt-[72px]">
      <div className="kova-wrap">
        {/* 12-Col Architectural Split Header (design-system.md §3 Sec 01) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-7">
            <div data-aos="fade-right" className="flex items-center gap-3 mb-5">
              <span className="w-8 h-[1px] bg-[#000000]" />
              <span className="kova-eyebrow text-[#615E5E]">
                01 · Flagship Hardware Catalog
              </span>
            </div>
            <h2
              data-aos="fade-up"
              className="font-editorial text-[44px] md:text-[62px] lg:text-[76px] leading-[1.00] tracking-[-0.02em] text-[#000000]"
            >
              Engineered Systems.
            </h2>
          </div>

          <div data-aos="fade-up" data-aos-delay="1" className="lg:col-span-5 lg:pb-1">
            <p className="text-[18px] lg:text-[20px] leading-[1.55] text-[#615E5E]">
              Eight modular instruments machined from solid aluminum, Grade-5
              titanium, and weather-sealed ballistic weave—calibrated for desk
              and transit.
            </p>
          </div>
        </div>

        {/* Sticky-Inspired Control & Filter Bar */}
        <div className="border-y border-[rgba(195,195,198,0.70)] py-5 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Filter Pills (design-system.md §4.3 Anchor Pills) */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0"
            role="tablist"
            aria-label="Filter products by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`h-10 px-[18px] rounded-full text-[14px] font-medium whitespace-nowrap transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#000000] text-[#FFFFFF] shadow-[inset_0_0_0_1px_#000000]"
                      : "bg-transparent text-[#000000] shadow-[inset_0_0_0_1px_#C3C4C7] hover:bg-[#000000] hover:text-[#FFFFFF] hover:shadow-[inset_0_0_0_1px_#000000]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Keyword Search Input + Sort Dropdown */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#615E5E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.5}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by keyword or spec..."
                aria-label="Filter products by keyword"
                className="w-full h-10 pl-10 pr-9 bg-[#FFFFFF] border border-[#C3C4C7] text-[14px] text-[#000000] placeholder:text-[#615E5E] focus:border-[#000000] focus:outline-none rounded-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#615E5E] hover:text-[#000000] cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              )}
            </div>

            <div className="relative flex items-center">
              <ArrowUpDown
                className="w-3.5 h-3.5 text-[#615E5E] absolute left-3.5 pointer-events-none"
                strokeWidth={1.5}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="h-10 pl-9 pr-8 bg-[#FFFFFF] border border-[#C3C4C7] text-[14px] font-medium text-[#000000] focus:border-[#000000] focus:outline-none rounded-none cursor-pointer appearance-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Sort: Top Rated</option>
              </select>
              <span className="pointer-events-none absolute right-3 text-[10px] text-[#615E5E]">
                ▼
              </span>
            </div>
          </div>
        </div>

        {/* Active Results Count */}
        <div className="flex items-center justify-between mb-6 text-[13px] text-[#615E5E]">
          <span>
            Showing{" "}
            <strong className="font-semibold text-[#000000]">
              {filteredProducts.length}
            </strong>{" "}
            of {PRODUCTS.length} instruments
            {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
          </span>
          {(activeCategory !== "All" || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="underline underline-offset-4 text-[#000000] hover:text-[#615E5E] cursor-pointer"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[6px]">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFFFFF] border border-[rgba(195,195,198,0.70)] p-16 text-center">
            <p className="font-editorial text-[32px] text-[#000000]">
              No matching instruments found.
            </p>
            <p className="mt-2 text-[15px] text-[#615E5E]">
              Try clearing your keyword query or switching back to all hardware
              categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-6 kova-pill kova-pill--dark kova-pill--compact"
            >
              <span>Reset Catalog</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
