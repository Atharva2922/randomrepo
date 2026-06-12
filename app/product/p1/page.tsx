"use client";

import React, { useState, use } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Share2, Plus, Minus, ChevronRight, Star, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { toast } from "react-hot-toast";

const PRODUCT_DATA = {
  id: "p1",
  name: "Classic Ivory Silk Sherwani",
  price: "₹1,45,000",
  category: "Sherwanis",
  images: [
    "/images/sherwani-1.png",
    "/images/sherwani-1-hover.png",
    "/images/sherwani-detail-1.png",
    "/images/sherwani-detail-2.png"
  ],
  description: "A testament to the royal heritage of India, this Ivory Sherwani is a masterpiece of artisanal craftsmanship. Handcrafted from premium handwoven raw silk, it features intricate zardosi embroidery that tells a story of ancient techniques reimagined for the modern groom.",
  fabricDetails: "100% Premium Handwoven Raw Silk sourced from the looms of Varanasi. The fabric possesses a natural sheen and a structured drape that epitomizes luxury.",
  craftDetails: "Featuring 'Zardosi' embroidery — a centuries-old technique involving gold and silver threads. Every motif is hand-stitched by our master artisans over 300 hours.",
  sizes: ["36", "38", "40", "42", "44", "46"],
  highlights: [
    "Antique Gold Zardosi Work",
    "Bespoke Tailored Fit",
    "Hand-stitched buttons",
    "Premium Silk Lining"
  ],
  stylingTips: "Pair with our ivory silk churidar and a contrasting maroon pocket square for a classic royal look. Complete the ensemble with handcrafted mojris."
};

const SIMILAR_PRODUCTS = [
  {
    id: "p2",
    name: "Midnight Emerald Bandhgala",
    price: "₹85,000",
    category: "Bandhgalas",
    image: "/images/men-hero.png",
    isBestseller: true
  },
  {
    id: "p3",
    name: "Golden Sands Kurta Set",
    price: "₹28,000",
    category: "Kurtas",
    image: "/images/men-collections.png"
  },
  {
    id: "p4",
    name: "Royal Black Jodhpuri Suit",
    price: "₹95,000",
    category: "Bandhgalas",
    image: "/images/men-celebrity.png"
  }
];

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>("details");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const toggleAccordion = (id: string) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % PRODUCT_DATA.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + PRODUCT_DATA.images.length) % PRODUCT_DATA.images.length);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("PLEASE SELECT A SIZE");
      return;
    }
    
    addToCart({
      id: PRODUCT_DATA.id,
      name: PRODUCT_DATA.name,
      price: 145000,
      priceString: PRODUCT_DATA.price,
      image: PRODUCT_DATA.images[0],
      quantity,
      size: selectedSize
    });
    
    toast.success("ADDED TO SELECTION");
  };

  const isFavorited = isInWishlist(PRODUCT_DATA.id);

  const handleWishlistToggle = () => {
    if (isFavorited) {
      removeFromWishlist(PRODUCT_DATA.id);
    } else {
      addToWishlist({
        id: PRODUCT_DATA.id,
        name: PRODUCT_DATA.name,
        price: parseInt(PRODUCT_DATA.price.replace(/[^0-9]/g, "")),
        priceString: PRODUCT_DATA.price,
        image: PRODUCT_DATA.images[0],
        category: PRODUCT_DATA.category
      });
    }
  };

  return (
    <div className="bg-background min-h-screen pt-32">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left: Interactive Image Gallery */}
          <div className="w-full lg:w-[60%] flex flex-row gap-4">

            {/* Thumbnail Strip — vertical, left side */}
            <div className="flex flex-col gap-3 w-[80px] shrink-0">
              {PRODUCT_DATA.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={cn(
                    "relative aspect-[3/4] w-full overflow-hidden border transition-all duration-300",
                    currentImageIndex === idx
                      ? "border-accent scale-[0.97]"
                      : "border-transparent opacity-55 hover:opacity-100 hover:border-border"
                  )}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="relative flex-1 h-[calc(100vh-200px)] md:h-[calc(100vh-160px)] min-h-[500px] overflow-hidden bg-muted group rounded-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={PRODUCT_DATA.images[currentImageIndex]}
                    alt={`${PRODUCT_DATA.name} view ${currentImageIndex + 1}`}
                    fill
                    className="object-contain md:object-cover md:object-top"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <button 
                  onClick={prevImage}
                  className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all pointer-events-auto"
                >
                  <motion.div whileHover={{ x: -2 }}><ChevronRight className="rotate-180" size={24} /></motion.div>
                </button>
                <button 
                  onClick={nextImage}
                  className="w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all pointer-events-auto"
                >
                  <motion.div whileHover={{ x: 2 }}><ChevronRight size={24} /></motion.div>
                </button>
              </div>

              {/* Counter */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-[10px] tracking-[0.2em] font-bold">
                {currentImageIndex + 1} / {PRODUCT_DATA.images.length}
              </div>
            </div>

          </div>

          {/* Right: Sticky Product Info */}
          <div className="w-full lg:w-[40%] lg:sticky lg:top-32 h-fit flex flex-col gap-8">
            <div className="flex flex-col gap-4">
               <div className="flex justify-between items-start">
                  <span className="text-accent text-xs uppercase tracking-[0.4em] font-bold">
                    {PRODUCT_DATA.category}
                  </span>
                  <button className="p-2 hover:bg-muted transition-colors">
                    <Share2 size={20} strokeWidth={1.5} />
                  </button>
               </div>
               <h1 className="text-4xl md:text-5xl font-display text-primary uppercase tracking-widest leading-tight">
                 {PRODUCT_DATA.name}
               </h1>
               <div className="flex items-center gap-4">
                  <p className="text-2xl font-light tracking-widest text-primary">{PRODUCT_DATA.price}</p>
                  <div className="flex items-center gap-1 text-accent">
                    {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest ml-2">(12 Reviews)</span>
                  </div>
               </div>
            </div>

            <p className="text-muted-foreground text-sm font-light leading-relaxed tracking-wide">
              {PRODUCT_DATA.description}
            </p>

            {/* Size Selector */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Select Size</span>
                <button className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent border-b border-accent">Size Guide</button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {PRODUCT_DATA.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "aspect-square flex items-center justify-center text-xs border transition-all duration-300",
                      selectedSize === size 
                        ? "bg-primary text-background border-primary" 
                        : "border-border hover:border-accent"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Cart */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center border border-border h-14">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-14 flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Minus size={16} />
                </button>
                <div className="flex-1 text-center font-light tracking-widest text-sm">
                  {quantity}
                </div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-14 flex items-center justify-center hover:bg-muted transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              
              <div className="flex gap-4">
                <Button 
                  onClick={handleAddToCart}
                  variant="primary" 
                  className="flex-1 h-16 text-xs tracking-[0.3em] font-bold gap-3 uppercase"
                >
                  <ShoppingBag size={20} />
                  Add to Cart
                </Button>
                <button 
                  onClick={handleWishlistToggle}
                  className={cn(
                    "w-16 h-16 border transition-all duration-300 flex items-center justify-center",
                    isFavorited ? "bg-accent border-accent text-background shadow-lg" : "border-border hover:bg-muted"
                  )}
                >
                  <Heart size={24} strokeWidth={1.5} fill={isFavorited ? "currentColor" : "none"} />
                </button>
              </div>
              
              <Button variant="accent" className="w-full h-16 text-xs tracking-[0.3em] font-bold uppercase shadow-xl">
                Buy Now
              </Button>
            </div>

            {/* Shipping Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-y border-border">
              <div className="flex flex-col items-center gap-2 text-center">
                 <Truck size={20} className="text-accent" />
                 <span className="text-[9px] uppercase tracking-widest font-bold">Free Express Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-center border-x border-border">
                 <ShieldCheck size={20} className="text-accent" />
                 <span className="text-[9px] uppercase tracking-widest font-bold">100% Authentic</span>
              </div>
              <div className="flex flex-col items-center gap-2 text-center">
                 <RefreshCw size={20} className="text-accent" />
                 <span className="text-[9px] uppercase tracking-widest font-bold">Easy Returns</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="flex flex-col">
              {[
                { id: "details", label: "Product Details", content: PRODUCT_DATA.highlights },
                { id: "care", label: "Care Instructions", content: ["Dry Clean Only", "Store in a breathable garment bag", "Keep away from moisture"] },
                { id: "shipping", label: "Shipping & Returns", content: ["Standard delivery: 7-10 business days", "Express delivery: 3-5 business days", "Returns within 14 days of receipt"] }
              ].map((item) => (
                <div key={item.id} className="border-b border-border">
                  <button 
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full flex justify-between items-center py-6 group"
                  >
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold group-hover:text-accent transition-colors">
                      {item.label}
                    </span>
                    <ChevronRight size={16} className={cn("transition-transform", activeAccordion === item.id && "rotate-90")} />
                  </button>
                  <AnimatePresence>
                    {activeAccordion === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <ul className="pb-8 flex flex-col gap-3">
                          {item.content.map((li, i) => (
                            <li key={i} className="text-xs text-muted-foreground font-light tracking-wide flex items-center gap-3">
                              <div className="w-1 h-1 bg-accent rounded-full" />
                              {li}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Brand Story / Craftsmanship Section */}
        <section className="py-32 border-t border-border mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
             <div className="relative aspect-[16/9] overflow-hidden">
                <Image src="/images/men-craft.png" alt="Craftsmanship" fill className="object-cover" />
             </div>
             <div className="flex flex-col gap-8">
                <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold">The Art of Creation</span>
                <h2 className="text-5xl font-display text-primary leading-tight">Heritage <br /> <span className="italic font-light">Craftsmanship</span></h2>
                <div className="flex flex-col gap-6">
                   <div>
                      <h4 className="text-xs uppercase tracking-widest font-bold mb-2">The Fabric</h4>
                      <p className="text-muted-foreground text-sm font-light leading-relaxed">{PRODUCT_DATA.fabricDetails}</p>
                   </div>
                   <div>
                      <h4 className="text-xs uppercase tracking-widest font-bold mb-2">The Embroidery</h4>
                      <p className="text-muted-foreground text-sm font-light leading-relaxed">{PRODUCT_DATA.craftDetails}</p>
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* Styling Recommendations */}
        <section className="py-32 bg-[#FDFCF8] border-y border-border">
          <div className="text-center mb-16">
             <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">Editorial Edit</span>
             <h2 className="text-4xl md:text-6xl font-display text-primary">Complete the Look</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
             <div className="flex flex-col items-center text-center gap-6">
                <div className="relative w-full aspect-[3/4] bg-muted">
                   <Image src="/images/men-collections.png" alt="Styling Item" fill className="object-cover" />
                </div>
                <h4 className="text-sm uppercase tracking-widest font-bold">Ivory Silk Churidar</h4>
                <p className="text-xs font-light tracking-widest text-primary">₹8,500</p>
                <Button variant="outline" size="sm">Add to Look</Button>
             </div>
             <div className="flex flex-col items-center text-center gap-6">
                <div className="relative w-full aspect-[3/4] bg-muted">
                   <Image src="/images/men-craft.png" alt="Styling Item" fill className="object-cover" />
                </div>
                <h4 className="text-sm uppercase tracking-widest font-bold">Handcrafted Mojris</h4>
                <p className="text-xs font-light tracking-widest text-primary">₹12,500</p>
                <Button variant="outline" size="sm">Add to Look</Button>
             </div>
             <div className="flex flex-col items-center text-center gap-6">
                <div className="relative w-full aspect-[3/4] bg-muted">
                   <Image src="/images/men-celebrity.png" alt="Styling Item" fill className="object-cover" />
                </div>
                <h4 className="text-sm uppercase tracking-widest font-bold">Maroon Silk Pocket Square</h4>
                <p className="text-xs font-light tracking-widest text-primary">₹4,500</p>
                <Button variant="outline" size="sm">Add to Look</Button>
             </div>
          </div>
        </section>

        {/* Similar Products */}
        <section className="py-32">
          <div className="flex justify-between items-end mb-16">
             <h2 className="text-3xl md:text-5xl font-display text-primary uppercase tracking-widest">You May Also Like</h2>
             <Link href="/shop" className="text-xs uppercase tracking-[0.3em] font-bold border-b border-primary pb-1">View Collection</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {SIMILAR_PRODUCTS.map(p => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
