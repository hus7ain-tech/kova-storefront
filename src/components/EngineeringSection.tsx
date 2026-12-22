"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { ENGINEERING_PILLARS } from "@/data/products";
import { scrollToTarget } from "@/lib/scroll";

export function EngineeringSection() {
  return (
    <div id="engineering" className="scroll-mt-[72px]">
      {ENGINEERING_PILLARS.map((pillar, idx) => {
        const isMirrored = idx === 1;
        const bgClass = isMirrored ? "bg-[#ECECEC]" : "bg-[#FFFFFF]";

        return (
          <section key={pillar.index} className={`${bgClass} py-24 lg:py-32`}>
            <div className="kova-wrap">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
                {/* Media Column with Clip-Path Wipe & Subtle View-Timeline Parallax */}
                <div
                  className={`lg:col-span-5 ${
                    isMirrored ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div
                    data-aos="clip"
                    className="relative aspect-[4/5] w-full overflow-clip bg-[#1A1A1A]"
                  >
                    <img
                      src={pillar.imageUrl}
                      alt={pillar.imageAlt}
                      loading="lazy"
                      className="kova-par w-full h-full object-cover"
                    />
                    <div className="absolute bottom-5 left-5 bg-[#000000]/85 backdrop-blur-md px-4 py-2 border border-white/15">
                      <span className="kova-micro-label text-[#CB9D76]">
                        Material Spec {pillar.index}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Spec Column */}
                <div
                  className={`lg:col-span-7 flex flex-col gap-10 lg:gap-12 ${
                    isMirrored ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    <div
                      data-aos="fade-right"
                      className="flex items-center gap-3 mb-5"
                    >
                      <span className="w-8 h-[1px] bg-[#000000]" />
                      <span className="kova-eyebrow text-[#615E5E]">
                        {pillar.index} · {pillar.eyebrow}
                      </span>
                    </div>

                    <h2
                      data-aos="fade-up"
                      className="font-editorial text-[42px] md:text-[58px] lg:text-[72px] leading-[1.00] tracking-[-0.02em] text-[#000000]"
                    >
                      {pillar.title}
                    </h2>

                    <p
                      data-aos="fade-up"
                      data-aos-delay="1"
                      className="mt-6 text-[18px] lg:text-[20px] leading-[1.55] text-[#615E5E] max-w-[660px]"
                    >
                      {pillar.description}
                    </p>
                  </div>

                  {/* 2x2 Numbered Spec Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
                    {pillar.highlights.map((item, itemIdx) => {
                      const [head, body] = item.split(" — ");
                      return (
                        <div
                          key={item}
                          data-aos="fade-up"
                          data-aos-delay={itemIdx > 0 ? String(itemIdx) : undefined}
                          className="pt-6 border-t border-[rgba(0,0,0,0.15)]"
                        >
                          <span className="kova-micro-label text-[#CB9D76] block mb-2">
                            0{itemIdx + 1}
                          </span>
                          <h3 className="text-[20px] lg:text-[22px] font-medium leading-[1.35] tracking-[-0.01em] text-[#000000]">
                            {head}
                          </h3>
                          {body && (
                            <p className="mt-1.5 text-[15px] leading-[1.55] text-[#615E5E]">
                              {body}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Embedded 3-Cell Summary Strip on Middle Neutral Band */}
                  {isMirrored && (
                    <div
                      data-aos="fade-up"
                      className="grid grid-cols-1 sm:grid-cols-3 bg-[#FFFFFF] border border-[rgba(195,195,198,0.70)]"
                    >
                      <div className="p-6 border-b sm:border-b-0 sm:border-r border-[rgba(195,195,198,0.70)]">
                        <span className="kova-micro-label text-[#615E5E] block">
                          Abrasion Rating
                        </span>
                        <span className="font-editorial text-[30px] text-[#000000] block mt-1">
                          1680D
                        </span>
                      </div>
                      <div className="p-6 border-b sm:border-b-0 sm:border-r border-[rgba(195,195,198,0.70)]">
                        <span className="kova-micro-label text-[#615E5E] block">
                          Hydrostatic Head
                        </span>
                        <span className="font-editorial text-[30px] text-[#000000] block mt-1">
                          2,000mm
                        </span>
                      </div>
                      <div className="p-6">
                        <span className="kova-micro-label text-[#615E5E] block">
                          Zipper Sealing
                        </span>
                        <span className="font-editorial text-[30px] text-[#000000] block mt-1">
                          YKK AquaGuard
                        </span>
                      </div>
                    </div>
                  )}

                  {/* 3-Column Process Row with Solid #000000 Top Rules */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    {pillar.steps.map((step, stepIdx) => (
                      <div
                        key={step}
                        data-aos="fade-up"
                        data-aos-delay={stepIdx > 0 ? String(stepIdx) : undefined}
                        className="pt-4 border-t border-[#000000]"
                      >
                        <span className="kova-micro-label text-[#615E5E] block mb-2">
                          Stage 0{stepIdx + 1}
                        </span>
                        <div className="font-editorial text-[26px] lg:text-[30px] leading-[1.1] tracking-[-0.02em] text-[#000000]">
                          {step}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div data-aos="fade-up">
                    <button
                      type="button"
                      onClick={() => scrollToTarget("#collection")}
                      className="kova-pill kova-pill--outline-light"
                    >
                      <span>Shop {pillar.eyebrow}</span>
                      <span className="kova-pill__ic">
                        <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
