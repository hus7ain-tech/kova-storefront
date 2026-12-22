"use client";

import React from "react";
import { ArrowRight, Globe, Instagram, Linkedin, Youtube } from "lucide-react";
import { useCart, type CategoryFilter } from "@/context/CartContext";
import { scrollToTarget } from "@/lib/scroll";

export function Footer() {
  const { setActiveCategory, openCart } = useCart();

  const jumpToCategory = (category: CategoryFilter) => {
    setActiveCategory(category);
    scrollToTarget("#collection");
  };

  const jumpTo = (selector: string) => {
    scrollToTarget(selector);
  };

  return (
    <footer className="kova-footer-grid text-[#FFFFFF] pt-24 pb-14 lg:pt-32 lg:pb-20 overflow-hidden">
      <div className="kova-wrap relative z-10 flex flex-col gap-16 lg:gap-20">
        {/* Upper 12-Col Footer Grid (design-system.md §3 Sec 10) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left 6-Column Brand Summary & CTA */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            <div className="inline-flex items-center gap-3">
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
              <span className="text-[16px] font-semibold tracking-[0.26em] uppercase">
                KOVA
              </span>
            </div>

            <h2 className="font-editorial text-[46px] sm:text-[64px] lg:text-[84px] leading-[0.98] tracking-[-0.02em] text-[#FFFFFF]">
              Built Beyond Obsolescence.
            </h2>

            <p className="text-[16px] lg:text-[18px] leading-[1.6] text-[rgba(255,255,255,0.70)] max-w-[500px]">
              Independent industrial design studio crafting serialized CNC
              workspace hardware and ballistic carry instruments engineered for
              decades of daily transit.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => jumpToCategory("All")}
                className="kova-pill kova-pill--light"
              >
                <span>Shop All Hardware</span>
                <span className="kova-pill__ic">
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </span>
              </button>

              <button
                type="button"
                onClick={openCart}
                className="kova-pill kova-pill--outline-dark"
              >
                <span>Review Bag</span>
                <span className="kova-pill__ic">
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </span>
              </button>
            </div>
          </div>

          {/* Right 6-Column Directory (Shop / Support / Company) */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-10">
            <div>
              <h3 className="text-[12px] font-medium tracking-[0.08em] uppercase text-[rgba(255,255,255,0.50)] mb-5">
                Shop
              </h3>
              <ul className="space-y-3 text-[15px]">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory("All")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Shop All
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory("Workspace")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Workspace
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory("Carry")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Everyday Carry
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpToCategory("Power & Audio")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Power &amp; Audio
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium tracking-[0.08em] uppercase text-[rgba(255,255,255,0.50)] mb-5">
                Support
              </h3>
              <ul className="space-y-3 text-[15px]">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo("#top")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    2-Year Warranty
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo("#collection")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    30-Day Desk Trial
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openCart}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Shipping &amp; Dispatch
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo("#early-access")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Firmware &amp; Guides
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-medium tracking-[0.08em] uppercase text-[rgba(255,255,255,0.50)] mb-5">
                Company
              </h3>
              <ul className="space-y-3 text-[15px]">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo("#engineering")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Engineering
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo("#reviews")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Field Reviews
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo("#early-access")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    KOVA Lab Drops
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo("#top")}
                    className="text-[#C1C0C1] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Press &amp; Spec Kit
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Lower 3-Column Utility & Social Bar */}
        <div className="pt-8 border-t border-[rgba(255,255,255,0.15)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="text-[13px] text-[rgba(255,255,255,0.60)] space-y-1">
            <p>© 2026 KOVA Hardware Labs Inc. All rights reserved.</p>
            <p>Precision Workspace &amp; Carry Instruments · Zurich · San Francisco · Dubai</p>
          </div>

          {/* Circular Outline 44x44px Social Buttons (design-system.md §3 Sec 10) */}
          <div className="flex items-center gap-2">
            {[
              { label: "Instagram", icon: Instagram },
              { label: "YouTube", icon: Youtube },
              { label: "LinkedIn", icon: Linkedin },
              { label: "Journal", icon: Globe },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href="#top"
                  aria-label={`KOVA on ${social.label}`}
                  className="w-11 h-11 rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.45)] hover:bg-[#FFFFFF] hover:text-[#000000] text-white inline-flex items-center justify-center transition-colors duration-300"
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
                </a>
              );
            })}
          </div>

          {/* Live Status Pill */}
          <div className="h-11 px-5 rounded-full bg-[rgba(255,255,255,0.10)] inline-flex items-center gap-3 text-[13px] text-white/80">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00B67A]" />
            <span>Batch #08 Dispatching</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
