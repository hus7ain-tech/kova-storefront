"use client";

import React from "react";
import { ShieldCheck, Star } from "lucide-react";
import { REVIEWS } from "@/data/products";

export function Testimonials() {
  return (
    <section
      id="reviews"
      className="bg-[#ECECEC] py-24 lg:py-32 scroll-mt-[72px]"
    >
      <div className="kova-wrap">
        {/* 12-Column Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <div data-aos="fade-right" className="flex items-center gap-3 mb-5">
              <span className="w-8 h-[1px] bg-[#000000]" />
              <span className="kova-eyebrow text-[#615E5E]">
                04 · Verified Field Reviews
              </span>
            </div>
            <h2
              data-aos="fade-up"
              className="font-editorial text-[44px] md:text-[62px] lg:text-[76px] leading-[1.00] tracking-[-0.02em] text-[#000000]"
            >
              Trusted on Real Desks.
            </h2>
          </div>

          <div
            data-aos="fade-left"
            className="lg:col-span-5 flex flex-col sm:flex-row sm:items-center lg:justify-end gap-4"
          >
            <div className="bg-[#000000] text-[#E9E1D6] px-6 py-4 inline-flex items-center gap-5">
              <span className="font-editorial text-[42px] leading-none">
                4.9
              </span>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#CEA04C] text-[#CEA04C]"
                    />
                  ))}
                </div>
                <span className="kova-micro-label text-white/75 block">
                  3,420+ Verified Buyers
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Testimonial Bento Grid (design-system.md §3 Sec 07 & §4.2) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[6px]">
          {REVIEWS.map((review, idx) => (
            <article
              key={review.id}
              data-aos="fade-up"
              data-aos-delay={idx > 0 ? String(idx) : undefined}
              className="kova-quote-card bg-[#FFFFFF] p-8 lg:p-10 flex flex-col justify-between gap-10"
            >
              <div>
                {/* Stars + Verified Buyer Badge */}
                <div className="flex items-center justify-between gap-3 mb-7">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#CEA04C] text-[#CEA04C]"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 kova-micro-label text-[#000000] bg-[#ECECEC] px-2.5 py-1">
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-[#00B67A]"
                      strokeWidth={1.8}
                    />
                    Verified Buyer
                  </span>
                </div>

                {/* Quote Text */}
                <blockquote className="text-[20px] lg:text-[22px] font-medium leading-[1.38] tracking-[-0.01em] text-[#000000]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              {/* Product Tag + Author Attribution */}
              <div className="pt-6 border-t border-[rgba(0,0,0,0.12)] flex flex-col gap-5">
                <div>
                  <span className="kova-micro-label text-[#615E5E] block mb-1.5">
                    Hardware Reviewed
                  </span>
                  <span className="inline-block bg-[#F4F4F5] border border-[rgba(195,195,198,0.70)] px-3 py-1 text-[12px] font-medium text-[#000000]">
                    {review.productTag}
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-[#000000] text-[#FFFFFF] inline-flex items-center justify-center text-[13px] font-medium shrink-0">
                    {review.initials}
                  </div>
                  <div>
                    <div className="text-[15px] font-medium text-[#000000]">
                      {review.author}
                    </div>
                    <div className="kova-micro-label text-[#615E5E] mt-0.5">
                      {review.role}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
