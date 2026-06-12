"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Heart, Share2, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

interface QuickViewProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    name: string;
    price: string;
    category: string;
    image: string;
    description: string;
    details: string[];
  } | null;
}

export const QuickView = ({ isOpen, onClose, product }: QuickViewProps) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  if (!product) return null;

  const isFavorited = isInWishlist(product.name); // Using name as ID if ID is missing in prop
  
  const handleAddToCart = () => {
    addToCart({
      id: product.name, // Mock ID
      name: product.name,
      price: parseInt(product.price.replace(/[^0-9]/g, "")),
      priceString: product.price,
      image: product.image,
      quantity: 1,
      size: "M"
    });
    toast.success("Added to selection");
    onClose();
  };

  const handleWishlistToggle = () => {
    if (isFavorited) {
      removeFromWishlist(product.name);
    } else {
      addToWishlist({
        id: product.name,
        name: product.name,
        price: parseInt(product.price.replace(/[^0-9]/g, "")),
        priceString: product.price,
        image: product.image,
        category: product.category
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[1000px] md:h-[600px] bg-background z-[101] overflow-hidden flex flex-col md:flex-row shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-background/80 rounded-full hover:bg-background z-10"
            >
              <X size={20} />
            </button>

            {/* Left: Image */}
            <div className="w-full md:w-1/2 h-[300px] md:h-full relative bg-muted">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Right: Content */}
            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
              <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">
                {product.category}
              </span>
              <h2 className="text-3xl font-display text-primary mb-2 uppercase tracking-widest">{product.name}</h2>
              <p className="text-xl font-light tracking-widest mb-8">{product.price}</p>
              
              <div className="w-full h-[1px] bg-border mb-8" />
              
              <p className="text-muted-foreground text-sm leading-relaxed mb-8 font-light tracking-wide">
                {product.description}
              </p>

              <div className="mb-8">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4">Details</h4>
                <ul className="grid grid-cols-2 gap-2">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground font-light flex items-center gap-2">
                      <div className="w-1 h-1 bg-accent rounded-full" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex gap-4">
                  <Button variant="primary" className="flex-1 gap-2" onClick={handleAddToCart}>
                    <ShoppingBag size={18} />
                    Add to Cart
                  </Button>
                  <button 
                    onClick={handleWishlistToggle}
                    className={cn(
                      "p-4 border border-border transition-all duration-300",
                      isFavorited ? "bg-accent border-accent text-background" : "hover:bg-muted"
                    )}
                  >
                    <Heart size={20} fill={isFavorited ? "currentColor" : "none"} />
                  </button>
                </div>
                <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-primary transition-colors">
                  <Share2 size={14} />
                  Share this product
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
