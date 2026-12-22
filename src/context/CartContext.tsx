"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  CartItem,
  CurrencyCode,
  Product,
  ProductCategory,
  ProductFinish,
} from "@/types/store";

const CART_STORAGE_KEY = "kova_cart_items_v1";
const CURRENCY_STORAGE_KEY = "kova_currency_v1";
const AED_CONVERSION_RATE = 3.6725;
export const FREE_SHIPPING_THRESHOLD_USD = 150;

export type CategoryFilter = "All" | ProductCategory;

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  freeShippingThreshold: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  toggleCurrency: () => void;
  formatPrice: (usdAmount: number) => string;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  activeCategory: CategoryFilter;
  setActiveCategory: (category: CategoryFilter) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  addItem: (product: Product, finish: ProductFinish, quantity?: number) => void;
  removeItem: (productId: string, finishName: string) => void;
  updateQuantity: (productId: string, finishName: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [hasHydrated, setHasHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
      const savedCurrency = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (savedCurrency === "USD" || savedCurrency === "AED") {
        setCurrencyState(savedCurrency);
      }
    } catch {
      // Ignore storage access or malformed JSON errors
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items, hasHydrated]);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore quota errors
    }
  }, [currency, hasHydrated]);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
  }, []);

  const toggleCurrency = useCallback(() => {
    setCurrencyState((prev) => (prev === "USD" ? "AED" : "USD"));
  }, []);

  const formatPrice = useCallback(
    (usdAmount: number) => {
      if (currency === "AED") {
        const converted = Math.round(usdAmount * AED_CONVERSION_RATE);
        return `AED ${converted.toLocaleString("en-US")}`;
      }
      return `$${usdAmount.toLocaleString("en-US")}`;
    },
    [currency]
  );

  const addItem = useCallback(
    (product: Product, finish: ProductFinish, quantity = 1) => {
      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.product.id === product.id && item.finish.name === finish.name
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [...prev, { product, finish, quantity }];
      });
    },
    []
  );

  const removeItem = useCallback((productId: string, finishName: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.finish.name === finishName)
      )
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, finishName: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId, finishName);
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId && item.finish.name === finishName
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_USD - subtotal);
  const freeShippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD_USD) * 100
  );

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const openCheckout = useCallback(() => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  }, []);
  const closeCheckout = useCallback(() => setIsCheckoutOpen(false), []);

  const openQuickView = useCallback((product: Product) => {
    setQuickViewProduct(product);
  }, []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      subtotal,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD_USD,
      amountToFreeShipping,
      freeShippingProgress,
      currency,
      setCurrency,
      toggleCurrency,
      formatPrice,
      isCartOpen,
      openCart,
      closeCart,
      toggleCart,
      isCheckoutOpen,
      openCheckout,
      closeCheckout,
      quickViewProduct,
      openQuickView,
      closeQuickView,
      activeCategory,
      setActiveCategory,
      searchQuery,
      setSearchQuery,
      isSearchOpen,
      setIsSearchOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      totalItems,
      subtotal,
      amountToFreeShipping,
      freeShippingProgress,
      currency,
      setCurrency,
      toggleCurrency,
      formatPrice,
      isCartOpen,
      openCart,
      closeCart,
      toggleCart,
      isCheckoutOpen,
      openCheckout,
      closeCheckout,
      quickViewProduct,
      openQuickView,
      closeQuickView,
      activeCategory,
      searchQuery,
      isSearchOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
