"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Grid, LayoutList, ChevronDown } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import { QuickView } from "@/components/ui/QuickView";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { cn } from "@/lib/utils";

const DENIM_FILTERS = ["All", "Slim Fit", "Relaxed Fit", "Distressed", "Raw Denim", "Selvedge"];

const DENIM_PRODUCTS = [
  {
    id: "d1",
    name: "Indigo Selvedge Slim Trouser",
    price: "₹18,500",
    category: "Slim Fit",
    image: "/images/men-hero.png",
    hoverImage: "/images/men-collections.png",
    isNew: true,
    description: "Crafted from Japanese selvedge denim, these slim trousers marry heritage craft with a modern silhouette.",
    details: ["Japanese Selvedge Denim", "Slim Tapered Leg", "Natural Indigo Dye", "Copper Rivets"],
  },
  {
    id: "d2",
    name: "Raw Indigo Relaxed Jean",
    price: "₹14,000",
    category: "Relaxed Fit",
    image: "/images/men-craft.png",
    hoverImage: "/images/men-celebrity.png",
    isBestseller: true,
    description: "A relaxed silhouette in raw unsanforized denim that ages beautifully with every wear.",
    details: ["14oz Raw Denim", "Relaxed Through Hip & Thigh", "Tapered Ankle", "Sanforized Treatment"],
  },
  {
    id: "d3",
    name: "Heritage Distressed Straight",
    price: "₹12,500",
    category: "Distressed",
    image: "/images/men-collections.png",
    hoverImage: "/images/men-hero.png",
    isNew: true,
    description: "Artistically distressed by hand, each pair carries a one-of-a-kind character.",
    details: ["Hand Distressed", "Straight Leg", "Mid Rise", "Organic Cotton Blend"],
  },
  {
    id: "d4",
    name: "Midnight Black Selvedge",
    price: "₹22,000",
    category: "Selvedge",
    image: "/images/men-celebrity.png",
    hoverImage: "/images/men-craft.png",
    description: "Deep jet-black selvedge denim with a subtle sheen, perfect for elevated casual ensembles.",
    details: ["Italian Selvedge Denim", "Slim Straight Fit", "Black Overdye", "Hidden Rivets"],
  },
  {
    id: "d5",
    name: "Ecru Raw Slim",
    price: "₹16,000",
    category: "Raw Denim",
    image: "/images/sherwani-1.png",
    hoverImage: "/images/sherwani-detail-1.png",
    isBestseller: true,
    description: "Pristine ecru raw denim that develops a unique patina of your story over time.",
    details: ["12oz Ecru Raw Denim", "Slim Fit", "Hidden Rivets", "Red ID Selvedge"],
  },
  {
    id: "d6",
    name: "Stone Washed Relaxed",
    price: "₹10,500",
    category: "Relaxed Fit",
    image: "/images/sherwani-detail-2.png",
    hoverImage: "/images/men-hero.png",
    description: "Effortlessly relaxed, stone-washed for a lived-in softness from day one.",
    details: ["Stone Washed", "Relaxed Fit", "Stretch Blend", "Vintage Hardware"],
  },
];

export default function DenimsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const filtered =
    activeFilter === "All"
      ? DENIM_PRODUCTS
      : DENIM_PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <div className="bg-background min-h-screen pt-32">
      {/* Hero Banner */}
      <div className="relative h-[50vh] w-full overflow-hidden mb-0">
        <div className="absolute inset-0 bg-[#1A1A2E]" />
        {/* Denim-texture overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg,#3a5a8c 0,#3a5a8c 1px,transparent 0,transparent 50%)",
            backgroundSize: "8px 8px",
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#D4AF37] text-xs uppercase tracking-[0.6em] font-bold mb-4"
          >
            The Denim Edit
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-display text-white uppercase tracking-widest"
          >
            Denims
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-6 text-white/60 text-sm font-light tracking-widest max-w-md"
          >
            Heritage selvedge & raw denim, elevated for the discerning gentleman.
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-24 h-[1px] bg-[#D4AF37] mt-8"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="border-b border-border bg-background sticky top-[88px] z-30">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <div className="flex items-center gap-0 overflow-x-auto scrollbar-none py-0">
            {DENIM_FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "relative px-6 py-5 text-[10px] uppercase tracking-[0.3em] font-bold whitespace-nowrap transition-colors duration-300 shrink-0",
                  activeFilter === filter
                    ? "text-accent"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {filter}
                {activeFilter === filter && (
                  <motion.div
                    layoutId="denim-tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-border py-8 mb-12 gap-6">
          <div className="flex items-center gap-8">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] font-bold hover:text-accent transition-colors"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
            <div className="hidden md:flex items-center gap-4 text-muted-foreground">
              <button
                onClick={() => setViewMode("grid")}
                className={cn("p-1 hover:text-primary transition-colors", viewMode === "grid" && "text-primary")}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn("p-1 hover:text-primary transition-colors", viewMode === "list" && "text-primary")}
              >
                <LayoutList size={18} />
              </button>
            </div>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
              {filtered.length} {filtered.length === 1 ? "Style" : "Styles"} Found
            </span>
          </div>
          <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold border border-border px-4 py-2 hover:border-accent transition-colors">
            Sort: New Arrivals <ChevronDown size={14} />
          </button>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "grid gap-x-8 gap-y-16",
              viewMode === "grid"
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1"
            )}
          >
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onQuickView={() => {
                  setSelectedProduct(product);
                  setIsQuickViewOpen(true);
                }}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-32">
            <p className="text-muted-foreground text-sm tracking-widest uppercase">No styles found in this filter.</p>
          </div>
        )}
      </div>

      {/* Overlays */}
      <FilterSidebar isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
      <QuickView
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        product={selectedProduct}
      />
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFilterOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[140]"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
