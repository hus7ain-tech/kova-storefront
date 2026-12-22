"use client";

import React from "react";
import { ArrowDown, ArrowRight, Star } from "lucide-react";
import { HERO_IMAGE_URL } from "@/data/products";
import { scrollToTarget } from "@/lib/scroll";

export function Hero() {
  return (
    <section
      id="top"
      className="relative bg-[#000000] min-h-[780px] h-[100svh] max-h-[960px] flex items-end pb-14 md:pb-20 lg:pb-24 pt-32 overflow-hidden"
    >
      {/* Background Cover Image + Zoom Entrance + Dual Photographic Scrims */}
      <img
        src={HERO_IMAGE_URL}
        alt="KOVA precision machined aluminum keyboard and minimalist dark workspace"
        className="kova-hero-img absolute inset-0 w-full h-full object-cover object-center opacity-85"
      />
      <div className="kova-hero-scrim absolute inset-0" aria-hidden="true" />

      {/* Lower-Left Editorial Stack with Staggered Entrance */}
      <div className="kova-wrap relative z-10">
        <div className="max-w-[1160px] flex flex-col gap-6">
          {/* Eyebrow + Hairline */}
          <div className="kova-hero-in flex items-center gap-3.5">
            <span className="w-8 h-[1px] bg-[#CB9D76]" />
            <span className="kova-eyebrow text-[rgba(255,255,255,0.85)]">
              Precision Workspace &amp; Everyday Carry Hardware
            </span>
          </div>

          {/* 112px Display Serif Headline */}
          <h1 className="kova-hero-in kova-d1 font-editorial text-[52px] sm:text-[74px] md:text-[92px] lg:text-[112px] leading-[0.95] tracking-[-0.02em] text-[#FFFFFF]">
            Precision Gear for Work and Transit.
          </h1>

          {/* 20px Lead Subheadline */}
          <p className="kova-hero-in kova-d2 text-[17px] md:text-[20px] leading-[1.55] text-[rgba(255,255,255,0.85)] max-w-[650px]">
            CNC-machined workspace hardware and weatherproof carry essentials
            built to outlast trends.
          </p>

          {/* CTA Cluster + 5-Star Emerald Rating Strip */}
          <div className="kova-hero-in kova-d3 pt-2 flex flex-wrap items-center gap-4 md:gap-7">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToTarget("#collection")}
                className="kova-pill kova-pill--light"
              >
                <span>Shop Collection</span>
                <span className="kova-pill__ic">
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToTarget("#engineering")}
                className="kova-pill kova-pill--outline-dark"
              >
                <span>Explore Materials</span>
                <span className="kova-pill__ic">
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </span>
              </button>
            </div>

            {/* Emerald 5-Star Strip */}
            <div className="inline-flex items-center gap-3 pt-1 sm:pt-0">
              <div
                className="flex items-center gap-1"
                aria-label="4.9 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-[#00B67A] text-[#00B67A]"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <span className="text-[13px] md:text-[14px] text-[rgba(255,255,255,0.85)]">
                <strong className="font-semibold text-white">4.9 / 5</strong>{" "}
                Rated by 3,420+ Owners
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-Right Scroll Cue */}
      <button
        type="button"
        onClick={() => scrollToTarget("#collection")}
        aria-label="Scroll down to KOVA collection"
        className="kova-hero-in kova-d3 hidden lg:inline-flex items-center gap-2.5 absolute bottom-16 right-16 z-10 text-[12px] uppercase tracking-[0.08em] text-[rgba(255,255,255,0.70)] hover:text-white transition-colors duration-300 cursor-pointer"
      >
        <span>Scroll to Explore</span>
        <ArrowDown className="w-4 h-4 text-[#CB9D76]" strokeWidth={1.5} />
      </button>
    </section>
  );
}
