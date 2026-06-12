"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import toast from "react-hot-toast";

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  category: string;
  image: string;
  hoverImage?: string;
  isNew?: boolean;
  isBestseller?: boolean;
  isBridalExclusive?: boolean;
  onQuickView?: () => void;
}

export const ProductCard = ({ 
  id,
  name, 
  price, 
  category, 
  image, 
  hoverImage, 
  isNew, 
  isBestseller, 
  isBridalExclusive,
  onQuickView 
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const isFavorited = isInWishlist(id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    addToCart({
      id,
      name,
      price: parseInt(price.replace(/[^0-9]/g, "")),
      priceString: price,
      image,
      quantity: 1,
      size: "40" // Default size for quick add
    });
    
    toast.success("ADDED TO SELECTION");
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isFavorited) {
      removeFromWishlist(id);
    } else {
      addToWishlist({
        id,
        name,
        price: parseInt(price.replace(/[^0-9]/g, "")),
        priceString: price,
        image,
        category
      });
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      <Link href="/product/p1" className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          {/* Main Image */}
          <Image
            src={image}
            alt={name}
            fill
            className={cn(
              "object-cover transition-opacity duration-700",
              hoverImage && isHovered ? "opacity-0" : "opacity-100"
            )}
          />
          
          {/* Hover Image Swap */}
          {hoverImage && (
            <Image
              src={hoverImage}
              alt={`${name} detail`}
              fill
              className={cn(
                "object-cover transition-opacity duration-700",
                isHovered ? "opacity-100 scale-105" : "opacity-0"
              )}
            />
          )}
          
          {/* Labels */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            {isNew && (
              <div className="bg-accent text-background px-3 py-1 text-[9px] uppercase tracking-widest font-bold">
                New Arrival
              </div>
            )}
            {isBestseller && (
              <div className="bg-primary text-background px-3 py-1 text-[9px] uppercase tracking-widest font-bold">
                Bestseller
              </div>
            )}
            {isBridalExclusive && (
              <div className="bg-secondary text-background px-3 py-1 text-[9px] uppercase tracking-widest font-bold border border-accent">
                Bridal Exclusive
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <button 
            onClick={handleWishlistToggle}
            className={cn(
              "absolute top-4 right-4 p-2 rounded-full transition-all duration-300 z-10",
              isFavorited ? "bg-accent text-background opacity-100" : "bg-background/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 hover:bg-background"
            )}
          >
            <Heart size={18} strokeWidth={1.5} fill={isFavorited ? "currentColor" : "none"} />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-background/80 backdrop-blur-md z-10">
            <div className="flex gap-2">
              <button 
                onClick={handleQuickAdd}
                className="flex-1 bg-primary text-background py-3 text-[9px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
              >
                <ShoppingBag size={14} />
                Quick Add
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onQuickView?.();
                }}
                className="p-3 bg-background text-primary border border-primary hover:bg-primary hover:text-background transition-colors"
              >
                <Eye size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1 text-center px-2">
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium">{category}</p>
          <h3 className="text-sm font-display tracking-widest group-hover:text-accent transition-colors uppercase">{name}</h3>
          <p className="text-sm font-light tracking-widest mt-1 text-primary">{price}</p>
        </div>
      </Link>
    </motion.div>
  );
};
