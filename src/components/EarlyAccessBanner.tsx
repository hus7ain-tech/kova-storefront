"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BANNER_IMAGE_URL } from "@/data/products";

export function EarlyAccessBanner() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmittedEmail(trimmed);
    setEmail("");
  };

  return (
    <section
      id="early-access"
      className="bg-[#FFFFFF] py-20 lg:py-28 scroll-mt-[72px]"
    >
      <div className="kova-wrap">
        {/* Full-Bleed-Style High-Contrast Dark Banner Block with Scroll Parallax (overflow-clip) */}
        <div className="relative overflow-clip bg-[#000000] min-h-[500px] lg:min-h-[580px] flex items-center">
          <img
            src={BANNER_IMAGE_URL}
            alt="KOVA studio hardware anodized prototype lineup"
            loading="lazy"
            className="kova-par absolute inset-0 w-full h-full object-cover opacity-70"
          />
          <div className="kova-banner-scrim absolute inset-0" aria-hidden="true" />

          <div className="relative z-10 w-full max-w-[820px] p-8 sm:p-12 lg:p-20 flex flex-col gap-6">
            <div data-aos="fade-right" className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#CB9D76]" />
              <span className="kova-eyebrow text-[#CB9D76]">
                05 · KOVA Lab Drop List
              </span>
            </div>

            <h2
              data-aos="fade-up"
              className="font-editorial text-[42px] sm:text-[56px] lg:text-[72px] leading-[1.02] tracking-[-0.02em] text-[#FFFFFF]"
            >
              Early Access to Small-Batch Runs.
            </h2>

            <p
              data-aos="fade-up"
              data-aos-delay="1"
              className="text-[16px] md:text-[18px] leading-[1.6] text-[rgba(255,255,255,0.72)] max-w-[600px]"
            >
              Join the KOVA Lab Drop List for serialized titanium editions,
              machined desk prototypes, and private pre-allocation windows 48
              hours ahead of public release.
            </p>

            {submittedEmail ? (
              <div className="mt-2 bg-[rgba(255,255,255,0.08)] backdrop-blur-md border border-[#CB9D76] p-6 flex items-start gap-4 max-w-[560px]">
                <CheckCircle2
                  className="w-6 h-6 text-[#00B67A] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                />
                <div>
                  <p className="text-[16px] font-medium text-[#FFFFFF]">
                    Priority Allocation Confirmed
                  </p>
                  <p className="mt-1 text-[14px] text-[rgba(255,255,255,0.75)]">
                    <span className="text-[#E9E1D6] font-medium">
                      {submittedEmail}
                    </span>{" "}
                    is registered for KOVA Lab Drop #09. Look for your dispatch
                    key prior to launch.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-2 max-w-[580px]"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="you@studio.com"
                    aria-label="Email address for KOVA Lab Drop List"
                    className="flex-1 h-[54px] md:h-[60px] px-5 bg-[rgba(255,255,255,0.1)] backdrop-blur-md border border-white/30 text-[#FFFFFF] placeholder:text-white/50 text-[15px] focus:border-[#CB9D76] focus:outline-none rounded-none"
                  />
                  <button
                    type="submit"
                    className="kova-pill kova-pill--light shrink-0"
                  >
                    <span>Join Drop List</span>
                    <span className="kova-pill__ic">
                      <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                    </span>
                  </button>
                </div>
                {error && (
                  <p className="mt-2.5 text-[13px] text-[#CB9D76]" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
