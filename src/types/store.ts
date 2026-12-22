export type ProductCategory = "Workspace" | "Carry" | "Power & Audio";

export type CurrencyCode = "USD" | "AED";

export interface ProductFinish {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number; // Base price in USD
  rating: number;
  reviewCount: number;
  badge?: "Best Seller" | "New" | "Limited";
  finishes: ProductFinish[];
  shortDescription: string;
  specs: [string, string, string];
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  finish: ProductFinish;
  quantity: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  initials: string;
  role: string;
  productTag: string;
  rating: number;
  quote: string;
}

export interface EngineeringPillar {
  index: string;
  title: string;
  eyebrow: string;
  description: string;
  highlights: [string, string, string, string];
  steps: [string, string, string];
  imageUrl: string;
  imageAlt: string;
}
