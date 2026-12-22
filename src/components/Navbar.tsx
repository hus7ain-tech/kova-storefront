"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Search, ShoppingBag, X } from "lucide-react";
import { useCart, type CategoryFilter } from "@/context/CartContext";
import { PRODUCTS } from "@/data/products";
import { scrollToTarget } from "@/lib/scroll";

interface OverlayLink {
  label: string;
  category?: CategoryFilter;
  href: string;
  panelIndex?: number;
}

const OVERLAY_LINKS: OverlayLink[] = [
  {
    label: "Shop All Hardware",
    category: "All",
    href: "#collection",
    panelIndex: 0,
  },
  {
    label: "Workspace",
    category: "Workspace",
    href: "#collection",
    panelIndex: 0,
  },
  {
    label: "Everyday Carry",
    category: "Carry",
    href: "#collection",
    panelIndex: 1,
  },
  {
    label: "Power & Audio",
    category: "Power & Audio",
    href: "#collection",
    panelIndex: 2,
  },
  { label: "Engineering", href: "#engineering" },
  { label: "Verified Reviews", href: "#reviews" },
  { label: "KOVA Lab Drops", href: "#early-access" },
];

const OVERLAY_PANELS: {
  eyebrow: string;
  title: string;
  description: string;
  category: CategoryFilter;
  imageUrl: string;
}[] = [
  {
    eyebrow: "01 · Workspace Instruments",
    title: "Tactile Precision.",
    description:
      "6061-T6 aluminum keyboards, folding risers, and wool-leather surfaces.",
    category: "Workspace",
    imageUrl: PRODUCTS[0].imageUrl,
  },
  {
    eyebrow: "02 · Everyday Carry",
    title: "Armored Transit.",
    description:
      "1680D ballistic slings, molded cable folios, and Grade-5 titanium pens.",
    category: "Carry",
    imageUrl: PRODUCTS[3].imageUrl,
  },
  {
    eyebrow: "03 · Power & Audio",
    title: "Weighted Acoustics.",
    description:
      "Qi2 magnetic charging pedestals and 40mm beryllium ANC headphones.",
    category: "Power & Audio",
    imageUrl: PRODUCTS[7].imageUrl,
  },
];

export function Navbar() {
  const {
    totalItems,
    openCart,
    currency,
    toggleCurrency,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    isSearchOpen,
    setIsSearchOpen,
  } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const [activePanel, setActivePanel] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const openMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMenuClosing(false);
    setMenuOpen(true);
  };

  const closeMenu = useCallback(() => {
    if (!menuOpen || menuClosing) return;
    setMenuClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
      closeTimerRef.current = null;
    }, 480);
  }, [menuOpen, menuClosing]);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [closeMenu, setIsSearchOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleOverlayNavigate = (
    href: string,
    category?: CategoryFilter
  ) => {
    if (category) {
      setActiveCategory(category);
    }
    closeMenu();
    window.setTimeout(() => {
      scrollToTarget(href);
    }, 260);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToTarget("#collection");
  };

  return (
    <>
      <header className="kova-hdr fixed top-0 left-0 right-0 z-40">
        <div className="kova-wrap kova-hdr__inner flex items-center justify-between gap-2 sm:gap-4">
          {/* KOVA Architectural Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#top");
            }}
            className="inline-flex items-center gap-2 sm:gap-3 text-white group shrink-0"
            aria-label="KOVA Home"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5 sm:w-6 sm:h-6 text-white transition-colors duration-300 group-hover:text-[#CB9D76]"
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
            <span className="text-[15px] sm:text-[17px] md:text-[19px] font-semibold tracking-[0.18em] sm:tracking-[0.26em] uppercase">
              KOVA
            </span>
          </a>

          {/* Right Utility Cluster (No Desktop Navlinks — Unified Animated Hamburger Menu) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-4 shrink-0">
            {/* Search Toggle */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Toggle hardware search"
              aria-expanded={isSearchOpen}
              className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full inline-flex items-center justify-center text-white/85 hover:text-white bg-[rgba(0,0,0,0.48)] hover:bg-[rgba(0,0,0,0.72)] backdrop-blur-[10px] border border-white/15 transition-colors duration-300 cursor-pointer shrink-0"
            >
              {isSearchOpen ? (
                <X className="w-4 h-4 md:w-[18px] md:h-[18px]" strokeWidth={1.5} />
              ) : (
                <Search className="w-4 h-4 md:w-[18px] md:h-[18px]" strokeWidth={1.5} />
              )}
            </button>

            {/* Currency Switcher (USD / AED) */}
            <button
              type="button"
              onClick={toggleCurrency}
              aria-label={`Switch currency, currently ${currency}`}
              className="h-9 sm:h-10 md:h-12 px-2.5 sm:px-4 rounded-full inline-flex items-center gap-1.5 text-[11px] sm:text-[12px] font-medium tracking-[0.06em] sm:tracking-[0.08em] uppercase text-white bg-[rgba(0,0,0,0.48)] hover:bg-[rgba(0,0,0,0.72)] backdrop-blur-[10px] border border-white/20 transition-colors duration-300 cursor-pointer shrink-0"
            >
              <span className="sm:hidden text-[#CB9D76]">{currency}</span>
              <span
                className={`hidden sm:inline ${
                  currency === "USD" ? "text-[#CB9D76]" : "text-white/55"
                }`}
              >
                USD
              </span>
              <span className="hidden sm:inline text-white/30">/</span>
              <span
                className={`hidden sm:inline ${
                  currency === "AED" ? "text-[#CB9D76]" : "text-white/55"
                }`}
              >
                AED
              </span>
            </button>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag with ${totalItems} items`}
              className="h-9 sm:h-10 md:h-12 pl-1.5 pr-1.5 sm:pl-3.5 sm:pr-1.5 md:pl-4 md:pr-2 rounded-[10px] inline-flex items-center gap-2 sm:gap-2.5 md:gap-3 bg-[rgba(0,0,0,0.5)] hover:bg-[rgba(0,0,0,0.72)] backdrop-blur-[10px] border border-white/15 text-white transition-colors duration-300 cursor-pointer group shrink-0"
            >
              <span className="hidden sm:inline text-[13px] md:text-[16px] font-medium">
                Bag
              </span>
              <span className="h-6 px-2 sm:w-7 sm:h-7 sm:px-0 md:w-8 md:h-8 rounded-[7px] bg-white text-black inline-flex items-center justify-center gap-1 text-[12px] font-semibold transition-colors duration-300 group-hover:bg-[#CB9D76]">
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
                <span>{totalItems}</span>
              </span>
            </button>

            {/* Animated Hamburger Menu Button (Desktop + Mobile, matching reference .mb.mb-open) */}
            <button
              type="button"
              onClick={openMenu}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="mb mb-open shrink-0"
            >
              <span>Menu</span>
              <span className="mb-ic" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Live Search Drawer Bar */}
        {isSearchOpen && (
          <div className="bg-[rgba(10,10,10,0.92)] backdrop-blur-[20px] border-t border-b border-white/15">
            <form
              onSubmit={handleSearchSubmit}
              className="kova-wrap py-4 flex items-center gap-4"
            >
              <Search
                className="w-4 h-4 text-[#CB9D76] shrink-0"
                strokeWidth={1.5}
              />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mechanical keyboards, titanium pens, Qi2 docks, slings..."
                className="w-full bg-transparent text-white placeholder:text-white/45 text-[15px] focus:outline-none"
                aria-label="Search KOVA hardware catalog"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-[12px] uppercase tracking-[0.08em] text-white/60 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                className="kova-pill kova-pill--light kova-pill--compact shrink-0"
              >
                <span>View Results</span>
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Full-Screen Animated Split Menu Overlay (.ovl) */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="KOVA Site Navigation"
          className={`ovl fixed inset-0 z-50 flex bg-[#000000] ${
            menuClosing ? "is-closing" : ""
          }`}
        >
          {/* Fixed Top-Right Animated Close Button (.mb-close) */}
          <div className="fixed top-0 right-0 z-[55] h-[80px] md:h-[120px] px-6 md:px-10 lg:px-16 flex items-center">
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="mb mb-close"
            >
              <span className="mb-chip">Close</span>
              <span className="mb-ic" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>

          {/* Left Column: Warm Light Surface (#F4F2EE) + Staggered Serif Links */}
          <div
            className="ovl-left w-full lg:w-1/2 bg-[#F4F2EE] text-[#000000] flex flex-col justify-between overflow-y-auto"
            data-lenis-prevent=""
          >
            {/* Overlay Header Mark */}
            <div className="h-[80px] md:h-[120px] px-6 md:px-12 xl:px-20 flex items-center shrink-0">
              <span className="inline-flex items-center gap-3 text-[#000000]">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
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
                <span className="text-[17px] font-semibold tracking-[0.26em] uppercase">
                  KOVA
                </span>
              </span>
            </div>

            {/* Staggered Primary Menu List */}
            <nav
              aria-label="Overlay Menu Navigation"
              className="flex-1 flex flex-col justify-center px-6 md:px-12 xl:px-20 py-6"
            >
              <ul className="space-y-1">
                {OVERLAY_LINKS.map((item, idx) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onMouseEnter={() => {
                        if (item.panelIndex !== undefined) {
                          setActivePanel(item.panelIndex);
                        }
                      }}
                      onFocus={() => {
                        if (item.panelIndex !== undefined) {
                          setActivePanel(item.panelIndex);
                        }
                      }}
                      onClick={() =>
                        handleOverlayNavigate(item.href, item.category)
                      }
                      className="group w-full text-left py-1.5 flex items-baseline gap-4 text-[rgba(0,0,0,0.75)] hover:text-[#000000] transition-colors duration-300 cursor-pointer"
                    >
                      <span className="font-sans text-[12px] tracking-[0.08em] text-[#615E5E] group-hover:text-[#CB9D76] transition-colors">
                        0{idx + 1}
                      </span>
                      <span className="font-editorial text-[36px] sm:text-[46px] md:text-[52px] xl:text-[60px] leading-[1.08] tracking-[-0.02em] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
                        {item.label}
                      </span>
                      <ArrowUpRight
                        className="w-5 h-5 text-[#CB9D76] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0"
                        strokeWidth={1.6}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Overlay Footer Strip */}
            <div className="ovl-foot px-6 md:px-12 xl:px-20 py-7 border-t border-black/10 flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#615E5E]">
              <span>Precision Workspace &amp; Everyday Carry</span>
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={toggleCurrency}
                  className="uppercase tracking-[0.08em] font-medium text-[#000000] hover:text-[#CB9D76] transition-colors cursor-pointer"
                >
                  Currency: {currency}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    window.setTimeout(openCart, 260);
                  }}
                  className="uppercase tracking-[0.08em] font-medium text-[#000000] hover:text-[#CB9D76] transition-colors cursor-pointer"
                >
                  Bag ({totalItems})
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Expanding 3-Panel Hardware Preview */}
          <div className="ovl-panels hidden lg:flex relative w-1/2 flex-col gap-px bg-[#000000]">
            {OVERLAY_PANELS.map((panel, idx) => {
              const isExpanded = activePanel === idx;
              return (
                <button
                  key={panel.title}
                  type="button"
                  onMouseEnter={() => setActivePanel(idx)}
                  onFocus={() => setActivePanel(idx)}
                  onClick={() =>
                    handleOverlayNavigate("#collection", panel.category)
                  }
                  className={`group/p relative block w-full min-h-0 overflow-hidden text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                    isExpanded ? "flex-[1.7_1_0%]" : "flex-[1_1_0%]"
                  }`}
                >
                  <img
                    src={panel.imageUrl}
                    alt={panel.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out ${
                      isExpanded ? "scale-[1.04]" : "scale-100"
                    }`}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-[#000000]/80 via-[#000000]/45 to-[#000000]/15"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 h-full p-10 xl:p-12 flex flex-col justify-end">
                    <span className="kova-micro-label text-[#CB9D76] mb-2">
                      {panel.eyebrow}
                    </span>
                    <div className="font-editorial text-[34px] xl:text-[42px] leading-[1.05] text-[#FFFFFF]">
                      {panel.title}
                    </div>
                    <div
                      className={`grid transition-all duration-500 ease-out ${
                        isExpanded
                          ? "grid-rows-[1fr] opacity-100 mt-2.5"
                          : "grid-rows-[0fr] opacity-0 mt-0"
                      }`}
                    >
                      <p className="overflow-hidden text-[14px] leading-[1.5] text-white/80 max-w-[380px]">
                        {panel.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
