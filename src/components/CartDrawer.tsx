"use client";

import React, { useEffect } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    freeShippingThreshold,
    amountToFreeShipping,
    freeShippingProgress,
    formatPrice,
    isCartOpen,
    closeCart,
    openCheckout,
    updateQuantity,
    removeItem,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const unlockedFreeShipping = subtotal >= freeShippingThreshold;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag Drawer"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-[4px]"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-[460px] bg-[#FFFFFF] h-full flex flex-col border-l border-[rgba(195,195,198,0.70)]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[rgba(0,0,0,0.12)] flex items-center justify-between">
          <div>
            <span className="kova-micro-label text-[#615E5E] block">
              KOVA Hardware Bag
            </span>
            <h2 className="font-editorial text-[28px] leading-[1.1] text-[#000000]">
              Your Selection ({totalItems})
            </h2>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="w-10 h-10 rounded-full bg-[#ECECEC] hover:bg-[#000000] text-[#000000] hover:text-[#FFFFFF] inline-flex items-center justify-center transition-colors duration-300 cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free Express Shipping Progress Bar ($150 threshold) */}
        <div className="px-6 py-4 bg-[#F4F4F5] border-b border-[rgba(195,195,198,0.70)]">
          <div className="flex items-center justify-between gap-3 text-[13px] mb-2">
            <span className="inline-flex items-center gap-2 font-medium text-[#000000]">
              <Truck className="w-4 h-4 text-[#CB9D76]" strokeWidth={1.6} />
              {unlockedFreeShipping ? (
                <span>Complimentary Express Shipping Unlocked</span>
              ) : (
                <span>
                  Add{" "}
                  <strong className="font-semibold">
                    {formatPrice(amountToFreeShipping)}
                  </strong>{" "}
                  for Free Express Shipping
                </span>
              )}
            </span>
            <span className="kova-micro-label text-[#615E5E]">
              {Math.round(freeShippingProgress)}%
            </span>
          </div>

          <div className="w-full h-1.5 bg-[#E4E4E4] overflow-hidden">
            <div
              className="h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${freeShippingProgress}%`,
                background:
                  "linear-gradient(to right, #CB9D76 0%, #CEA04C 100%)",
              }}
            />
          </div>
        </div>

        {/* Items List */}
        <div
          className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-[rgba(0,0,0,0.12)]"
          data-lenis-prevent=""
        >
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-16 h-16 rounded-full bg-[#ECECEC] inline-flex items-center justify-center mb-5">
                <ShoppingBag
                  className="w-6 h-6 text-[#615E5E]"
                  strokeWidth={1.4}
                />
              </div>
              <p className="font-editorial text-[28px] text-[#000000]">
                Your bag is empty.
              </p>
              <p className="mt-2 text-[14px] text-[#615E5E] max-w-[260px]">
                Add precision workspace or carry instruments to inspect your
                build total.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-6 kova-pill kova-pill--dark kova-pill--compact"
              >
                <span>Explore Catalog</span>
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.finish.name}`}
                className="py-5 first:pt-1 flex gap-4"
              >
                <div className="w-22 h-22 bg-[#F4F4F5] shrink-0 overflow-hidden border border-[rgba(195,195,198,0.5)]">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-[15px] font-medium leading-[1.3] text-[#000000]">
                        {item.product.name}
                      </h3>
                      <div className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] text-[#615E5E]">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: item.finish.hex }}
                        />
                        <span>{item.finish.name}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeItem(item.product.id, item.finish.name)
                      }
                      aria-label={`Remove ${item.product.name}`}
                      className="text-[#615E5E] hover:text-[#000000] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    {/* Quantity Stepper */}
                    <div className="inline-flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.finish.name,
                            item.quantity - 1
                          )
                        }
                        aria-label={`Decrease quantity of ${item.product.name}`}
                        className="w-8 h-8 rounded-full shadow-[inset_0_0_0_1px_#C3C4C7] hover:bg-[#000000] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </button>
                      <span className="text-[14px] font-medium w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.finish.name,
                            item.quantity + 1
                          )
                        }
                        aria-label={`Increase quantity of ${item.product.name}`}
                        className="w-8 h-8 rounded-full shadow-[inset_0_0_0_1px_#C3C4C7] hover:bg-[#000000] hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={1.6} />
                      </button>
                    </div>

                    <span className="text-[15px] font-semibold text-[#000000]">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Sticky Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[rgba(0,0,0,0.15)] bg-[#FFFFFF] flex flex-col gap-4">
            <div className="space-y-2 text-[14px]">
              <div className="flex items-center justify-between text-[#615E5E]">
                <span>Express Courier Shipping</span>
                <span className="text-[#000000] font-medium">
                  {unlockedFreeShipping ? "Free" : formatPrice(18)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[rgba(0,0,0,0.1)]">
                <span className="text-[15px] font-medium text-[#000000]">
                  Subtotal
                </span>
                <span className="font-editorial text-[28px] leading-none text-[#000000]">
                  {formatPrice(subtotal)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={openCheckout}
              className="w-full kova-pill kova-pill--dark justify-between"
            >
              <span>Proceed to Checkout</span>
              <span className="kova-pill__ic">
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
