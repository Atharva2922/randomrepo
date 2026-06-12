"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Trash2, 
  ShoppingBag, 
  Heart, 
  ArrowRight, 
  Plus, 
  X,
  ChevronRight,
  Search
} from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist, moveToCart } = useWishlist();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-40 pb-24 font-sans text-primary">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Editorial Header */}
        <div className="flex flex-col items-center text-center mb-24">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
           >
              <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-6 block">Your Personal Curation</span>
              <h1 className="text-5xl md:text-7xl font-display text-primary uppercase tracking-[0.1em] mb-8">Wishlist</h1>
              <div className="w-12 h-[1px] bg-accent mx-auto" />
           </motion.div>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
             <AnimatePresence mode="popLayout">
                {wishlistItems.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="group"
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    {/* Product Image Container */}
                    <div className="relative aspect-[3/4] bg-muted overflow-hidden mb-8 shadow-sm group-hover:shadow-xl transition-all duration-700">
                       <Link href={`/product/${item.id}`}>
                          <Image 
                            src={item.image} 
                            alt={item.name} 
                            fill 
                            className="object-cover transition-transform duration-1000 group-hover:scale-110" 
                          />
                       </Link>
                       
                       {/* Quick Actions Overlay */}
                       <div className={cn(
                         "absolute inset-0 bg-black/5 transition-opacity duration-500 flex items-center justify-center gap-4",
                         hoveredId === item.id ? "opacity-100" : "opacity-0"
                       )}>
                          <button 
                            onClick={() => removeFromWishlist(item.id)}
                            className="w-12 h-12 rounded-full bg-white text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
                            title="Remove"
                          >
                             <X size={18} />
                          </button>
                       </div>

                       {/* Category Tag */}
                       <div className="absolute top-6 left-6">
                          <span className="text-[8px] uppercase tracking-[0.3em] font-bold bg-white/90 backdrop-blur-sm px-3 py-1.5 text-primary">
                             {item.category || "Heritage"}
                          </span>
                       </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col gap-3">
                       <div className="flex justify-between items-start">
                          <div>
                             <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-primary mb-1">{item.name}</h3>
                             <p className="text-[11px] text-muted-foreground font-light uppercase tracking-widest">{item.priceString}</p>
                          </div>
                       </div>
                       
                       <div className="h-[1px] w-full bg-border/50 my-2" />
                       
                       {/* Add to Bag with Size Selection Simulation */}
                       <div className="flex items-center gap-4">
                          <button 
                            onClick={() => moveToCart(item, "M")}
                            className="flex-1 h-12 bg-primary text-background text-[9px] uppercase tracking-[0.3em] font-bold hover:bg-accent transition-all duration-500 flex items-center justify-center gap-2 group/btn"
                          >
                             Move to Bag
                             <ShoppingBag size={12} className="group-hover/btn:-translate-y-0.5 transition-transform" />
                          </button>
                       </div>
                    </div>
                  </motion.div>
                ))}
             </AnimatePresence>
          </div>
        ) : (
          /* Empty State */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
             <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center text-muted-foreground mb-12 relative">
                <Heart size={48} strokeWidth={0.5} className="text-accent/30" />
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute"
                >
                   <Heart size={24} strokeWidth={1} className="text-accent" />
                </motion.div>
             </div>
             <h2 className="text-3xl font-display uppercase tracking-widest text-primary mb-4">Your Wishlist is Empty</h2>
             <p className="text-sm text-muted-foreground font-light tracking-wide max-w-xs mx-auto mb-12 leading-relaxed">
                Curate your own heritage collection. Explore our latest menswear designs and save your favorites here.
             </p>
             <Link href="/shop">
                <Button className="px-12 h-16 uppercase tracking-[0.4em] text-[10px]">
                   Explore Collections
                   <ArrowRight size={14} className="ml-2" />
                </Button>
             </Link>
          </motion.div>
        )}

        {/* Suggestion Section (Optional but looks luxury) */}
        {wishlistItems.length > 0 && (
          <div className="mt-40 pt-24 border-t border-border">
             <div className="flex justify-between items-end mb-16">
                <div>
                   <span className="text-accent text-[9px] uppercase tracking-[0.4em] font-bold mb-2 block">Curated for You</span>
                   <h2 className="text-3xl font-display uppercase tracking-widest text-primary">Discover More</h2>
                </div>
                <Link href="/shop" className="text-[9px] uppercase tracking-[0.3em] font-bold text-primary border-b border-primary/20 hover:border-primary transition-all pb-1">
                   View All
                </Link>
             </div>
             {/* Simple grid for suggestions */}
             <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex flex-col gap-4 group cursor-pointer">
                     <div className="aspect-[3/4] bg-muted overflow-hidden relative">
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500" />
                     </div>
                     <p className="text-[10px] uppercase tracking-widest font-bold text-center">New Season Arrival</p>
                  </div>
                ))}
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
