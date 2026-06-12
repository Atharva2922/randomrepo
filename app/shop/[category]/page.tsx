"use client";

import React, { useState, use } from "react";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { ProductCard } from "@/components/ui/ProductCard";
import { QuickView } from "@/components/ui/QuickView";
import { SlidersHorizontal, ChevronDown, Grid, LayoutList } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const MOCK_PRODUCTS = [
  {
    id: "p1",
    name: "Classic Ivory Silk Sherwani",
    price: "₹1,45,000",
    category: "Sherwanis",
    image: "/images/sherwani-1.png",
    hoverImage: "/images/sherwani-1-hover.png",
    isNew: true,
    isBridalExclusive: true,
    description: "A timeless masterpiece crafted from the finest handwoven raw silk. This ivory sherwani features intricate antique gold zardosi work on the collar, cuffs, and front placket.",
    details: ["100% Raw Silk", "Antique Gold Zardosi", "Custom Tailored Fit", "Hand-stitched buttons"]
  },
  {
    id: "p2",
    name: "Midnight Emerald Bandhgala",
    price: "₹85,000",
    category: "Bandhgalas",
    image: "/images/men-hero.png",
    hoverImage: "/images/men-collections.png",
    isBestseller: true,
    description: "Make a statement in this deep emerald green bandhgala. The structured silhouette is complemented by subtle tonal embroidery, perfect for evening receptions.",
    details: ["Velvet Silk Blend", "Tonal Embroidery", "Structured Shoulders", "Metallic Buttons"]
  },
  {
    id: "p3",
    name: "Handcrafted Zardosi Nehru Jacket",
    price: "₹42,000",
    category: "Nehru Jackets",
    image: "/images/men-craft.png",
    hoverImage: "/images/men-celebrity.png",
    isNew: true,
    description: "Versatile and elegant, this Nehru jacket is a must-have for the festive season. Featuring heritage floral motifs in gold thread.",
    details: ["Silk Brocade", "Floral Motifs", "Contrast Lining", "Functional Pockets"]
  },
  {
    id: "p4",
    name: "Royal Black Jodhpuri Suit",
    price: "₹95,000",
    category: "Bandhgalas",
    image: "/images/men-celebrity.png",
    hoverImage: "/images/men-hero.png",
    description: "A sophisticated take on the traditional Jodhpuri suit. Tailored to perfection for a sharp, modern silhouette.",
    details: ["Premium Wool Blend", "Satin Accents", "Bespoke Fit", "Heritage Buttons"]
  },
  {
    id: "p5",
    name: "Golden Sands Kurta Set",
    price: "₹28,000",
    category: "Kurtas",
    image: "/images/men-collections.png",
    hoverImage: "/images/men-craft.png",
    isBestseller: true,
    description: "Elegant beige kurta set with subtle thread work. Ideal for mehendi and sangeet ceremonies.",
    details: ["Cotton Silk", "Thread Work", "Tapered Pajamas", "Breathable Fabric"]
  },
  {
    id: "p6",
    name: "Antique Gold Heritage Sherwani",
    price: "₹2,10,000",
    category: "Sherwanis",
    image: "/images/men-hero.png",
    hoverImage: "/images/men-celebrity.png",
    isBridalExclusive: true,
    description: "The epitome of royal menswear. This sherwani is fully embroidered with heritage patterns using gold and silver threads.",
    details: ["Heavy Silk", "Full Embroidery", "Royal Silhouette", "Bespoke Detailing"]
  }
];

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = use(params);
  const categorySlug = resolvedParams.category;
  
  // Convert slug to Display Name (e.g., "nehru-jackets" to "Nehru Jackets")
  const categoryName = categorySlug
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    p.category.toLowerCase() === categoryName.toLowerCase()
  );

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const openQuickView = (product: any) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  return (
    <div className="bg-background min-h-screen pt-32"> {/* Increased padding to ensure no overlap */}
      {/* Category Header */}
      <div className="relative h-[30vh] w-full mb-12">
        <div className="absolute inset-0 bg-[#F3F0E6]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold mb-4"
          >
            The Heritage Edit
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display text-primary uppercase tracking-widest"
          >
            {categoryName}
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="w-16 h-[1px] bg-accent mt-6"
          />
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-border pb-8 mb-12 gap-6">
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
              {filteredProducts.length} Products Found
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Sort By:</span>
            <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold border border-border px-4 py-2 hover:border-accent transition-colors">
              Featured
              <ChevronDown size={14} />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className={cn(
            "grid gap-x-8 gap-y-16",
            viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3" : "grid-cols-1"
          )}>
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                {...product} 
                onQuickView={() => openQuickView(product)}
              />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center">
            <p className="text-muted-foreground uppercase tracking-widest text-sm font-light">No products found in this category.</p>
            <button className="mt-8 text-accent uppercase tracking-widest text-xs font-bold border-b border-accent pb-1">View All Collection</button>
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
