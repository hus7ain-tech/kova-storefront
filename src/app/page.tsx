import React from "react";
import { Preloader } from "@/components/Preloader";
import { ScrollOrchestrator } from "@/components/ScrollOrchestrator";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StickySubNav } from "@/components/StickySubNav";
import { TrustBar } from "@/components/TrustBar";
import { ProductGrid } from "@/components/ProductGrid";
import { EngineeringSection } from "@/components/EngineeringSection";
import { Testimonials } from "@/components/Testimonials";
import { EarlyAccessBanner } from "@/components/EarlyAccessBanner";
import { Footer } from "@/components/Footer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { CartDrawer } from "@/components/CartDrawer";
import { CheckoutModal } from "@/components/CheckoutModal";

export default function HomePage() {
  return (
    <>
      <Preloader />

      <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
        <Navbar />

        <main className="flex-1">
          <Hero />
          <StickySubNav />
          <TrustBar />
          <ProductGrid />
          <EngineeringSection />
          <Testimonials />
          <EarlyAccessBanner />
        </main>

        <Footer />

        {/* Interactive Overlays & Floating Controls */}
        <QuickViewModal />
        <CartDrawer />
        <CheckoutModal />
        <ScrollOrchestrator />
      </div>
    </>
  );
}
