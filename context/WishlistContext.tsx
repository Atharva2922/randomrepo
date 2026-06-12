"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useCart } from "./CartContext";
import toast from "react-hot-toast";

interface WishlistItem {
  id: string;
  name: string;
  price: number;
  priceString: string;
  image: string;
  category?: string;
}

interface WishlistContextType {
  wishlistItems: WishlistItem[];
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  moveToCart: (item: WishlistItem, size: string) => void;
  isInWishlist: (id: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: React.ReactNode }) => {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const { addToCart } = useCart();

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem("wishlist");
    if (saved) {
      try {
        setWishlistItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load wishlist", e);
      }
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToWishlist = (item: WishlistItem) => {
    if (wishlistItems.find((i) => i.id === item.id)) {
      toast.error("Item already in wishlist");
      return;
    }
    setWishlistItems((prev) => [...prev, item]);
    toast.success("Added to your wishlist");
  };

  const removeFromWishlist = (id: string, silent = false) => {
    setWishlistItems((prev) => prev.filter((i) => i.id !== id));
    if (!silent) {
      toast.success("Removed from wishlist");
    }
  };

  const moveToCart = (item: WishlistItem, size: string) => {
    addToCart({
      ...item,
      quantity: 1,
      size: size
    });
    removeFromWishlist(item.id, true); // Silent remove
    toast.success("Moved to shopping bag");
  };

  const isInWishlist = (id: string) => {
    return wishlistItems.some((i) => i.id === id);
  };

  return (
    <WishlistContext.Provider value={{ 
      wishlistItems, 
      addToWishlist, 
      removeFromWishlist, 
      moveToCart,
      isInWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within a WishlistProvider");
  return context;
};
