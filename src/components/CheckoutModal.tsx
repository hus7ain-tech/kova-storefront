"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Lock, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface ConfirmedOrder {
  orderId: string;
  name: string;
  email: string;
  address: string;
  totalFormatted: string;
  itemCount: number;
}

export function CheckoutModal() {
  const {
    items,
    totalItems,
    subtotal,
    freeShippingThreshold,
    formatPrice,
    isCheckoutOpen,
    closeCheckout,
    clearCart,
  } = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );

  const handleClose = useCallback(() => {
    setConfirmedOrder(null);
    setError("");
    closeCheckout();
  }, [closeCheckout]);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCheckoutOpen, handleClose]);

  if (!isCheckoutOpen) return null;

  const shippingFee = subtotal >= freeShippingThreshold ? 0 : 18;
  const grandTotal = subtotal + shippingFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !address.trim()) {
      setError("Please complete all shipping fields before confirming.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid confirmation email address.");
      return;
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const orderId = `KOVA-2026-${randomDigits}`;

    setConfirmedOrder({
      orderId,
      name: name.trim(),
      email: email.trim(),
      address: address.trim(),
      totalFormatted: formatPrice(grandTotal),
      itemCount: totalItems,
    });

    clearCart();
    setName("");
    setEmail("");
    setAddress("");
    setError("");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="KOVA Checkout"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-[6px]"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div
        className="relative z-10 w-full max-w-[640px] bg-[#FFFFFF] border border-[rgba(195,195,198,0.70)] p-7 md:p-10 max-h-[92vh] overflow-y-auto"
        data-lenis-prevent=""
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close checkout"
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#ECECEC] hover:bg-[#000000] text-[#000000] hover:text-[#FFFFFF] inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>

        {confirmedOrder ? (
          <div className="py-4">
            <div className="w-14 h-14 rounded-full bg-[#000000] text-[#00B67A] inline-flex items-center justify-center mb-6">
              <CheckCircle2 className="w-7 h-7" strokeWidth={1.6} />
            </div>

            <span className="kova-eyebrow text-[#CB9D76] block mb-2">
              Order Confirmed
            </span>
            <h2 className="font-editorial text-[38px] md:text-[46px] leading-[1.05] tracking-[-0.02em] text-[#000000]">
              Precision Dispatch Scheduled.
            </h2>

            <p className="mt-4 text-[15px] leading-[1.6] text-[#615E5E]">
              Thank you,{" "}
              <strong className="text-[#000000]">{confirmedOrder.name}</strong>.
              Your simulated hardware receipt has been generated and dispatched
              to{" "}
              <span className="text-[#000000] font-medium">
                {confirmedOrder.email}
              </span>
              .
            </p>

            {/* Receipt Grid */}
            <div className="mt-8 bg-[#ECECEC] border border-[rgba(195,195,198,0.70)] p-6 divide-y divide-[rgba(0,0,0,0.12)]">
              <div className="pb-3 flex items-center justify-between text-[14px]">
                <span className="kova-micro-label text-[#615E5E]">
                  Order Reference
                </span>
                <span className="font-mono font-semibold text-[#000000]">
                  {confirmedOrder.orderId}
                </span>
              </div>
              <div className="py-3 flex items-center justify-between text-[14px]">
                <span className="kova-micro-label text-[#615E5E]">
                  Items Reserved
                </span>
                <span className="font-medium text-[#000000]">
                  {confirmedOrder.itemCount} unit(s)
                </span>
              </div>
              <div className="py-3 flex items-start justify-between gap-4 text-[14px]">
                <span className="kova-micro-label text-[#615E5E] shrink-0">
                  Destination
                </span>
                <span className="text-right text-[#000000]">
                  {confirmedOrder.address}
                </span>
              </div>
              <div className="pt-3 flex items-center justify-between">
                <span className="kova-micro-label text-[#615E5E]">
                  Total Paid (Demo)
                </span>
                <span className="font-editorial text-[28px] text-[#000000]">
                  {confirmedOrder.totalFormatted}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="mt-8 w-full kova-pill kova-pill--dark justify-between"
            >
              <span>Return to Storefront</span>
              <span className="kova-pill__ic">
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </span>
            </button>
          </div>
        ) : (
          <div>
            <div className="pr-10 mb-7">
              <span className="kova-eyebrow text-[#615E5E] flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-[#CB9D76]" strokeWidth={1.6} />
                Express Demo Checkout
              </span>
              <h2 className="mt-2 font-editorial text-[36px] md:text-[42px] leading-[1.06] tracking-[-0.02em] text-[#000000]">
                Shipping &amp; Confirmation
              </h2>
            </div>

            {/* Compact Order Summary */}
            <div className="mb-7 bg-[#ECECEC] p-5 border border-[rgba(195,195,198,0.70)]">
              <div className="flex items-center justify-between mb-3">
                <span className="kova-micro-label text-[#615E5E]">
                  Order Summary ({totalItems} items)
                </span>
                <span className="font-semibold text-[16px] text-[#000000]">
                  {formatPrice(grandTotal)}
                </span>
              </div>
              <div className="space-y-1.5 text-[13px] text-[#615E5E] max-h-28 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.finish.name}`}
                    className="flex justify-between gap-2"
                  >
                    <span className="truncate">
                      {item.quantity} × {item.product.name} ({item.finish.name})
                    </span>
                    <span className="text-[#000000] shrink-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-2.5 border-t border-[rgba(0,0,0,0.12)] flex justify-between text-[13px]">
                <span className="text-[#615E5E]">Express Shipping</span>
                <span className="font-medium text-[#000000]">
                  {shippingFee === 0 ? "Free" : formatPrice(shippingFee)}
                </span>
              </div>
            </div>

            {/* 1-Step Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="kova-micro-label text-[#615E5E] block mb-2"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full h-12 px-4 bg-[#FFFFFF] border border-[#C3C4C7] text-[15px] text-[#000000] focus:border-[#000000] focus:outline-none rounded-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="kova-micro-label text-[#615E5E] block mb-2"
                >
                  Email Address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@studio.io"
                  className="w-full h-12 px-4 bg-[#FFFFFF] border border-[#C3C4C7] text-[15px] text-[#000000] focus:border-[#000000] focus:outline-none rounded-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="kova-micro-label text-[#615E5E] block mb-2"
                >
                  Shipping Address
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="740 Mercer Street, Suite 4B, San Francisco, CA 94107"
                  className="w-full p-4 bg-[#FFFFFF] border border-[#C3C4C7] text-[15px] text-[#000000] focus:border-[#000000] focus:outline-none rounded-none resize-none"
                />
              </div>

              {error && (
                <p className="text-[13px] text-red-700 font-medium" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full kova-pill kova-pill--dark justify-between mt-2"
              >
                <span>Confirm Order · {formatPrice(grandTotal)}</span>
                <span className="kova-pill__ic">
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
