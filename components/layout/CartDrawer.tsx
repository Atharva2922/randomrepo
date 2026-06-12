"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";

export const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, subtotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[450px] bg-background z-[201] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-8 border-b border-border flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-accent" />
                <h2 className="text-xl font-display uppercase tracking-widest text-primary">Your Cart</h2>
                <span className="text-xs text-muted-foreground">({cartItems.length})</span>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-muted transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-8">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-6 group">
                    <div className="relative w-24 aspect-[3/4] bg-muted overflow-hidden">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="text-[11px] uppercase tracking-widest font-bold text-primary">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-accent transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-2">Size: {item.size || "Standard"}</p>
                        <p className="text-xs font-medium text-primary">{item.priceString}</p>
                      </div>
                      
                      <div className="flex items-center border border-border w-fit">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center text-xs font-light">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                    <ShoppingBag size={32} />
                  </div>
                  <p className="text-sm font-light uppercase tracking-widest text-muted-foreground">Your cart is currently empty.</p>
                  <Button variant="outline" onClick={() => setIsCartOpen(false)}>Start Shopping</Button>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-8 border-t border-border bg-muted/20">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs uppercase tracking-[0.2em] font-medium text-muted-foreground">Subtotal</span>
                  <span className="text-lg font-display text-primary">₹{subtotal.toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest text-center mb-6">
                  Shipping and taxes calculated at checkout
                </p>
                <div className="flex flex-col gap-4">
                  <Link href="/cart" className="w-full">
                    <Button variant="outline" className="w-full">View Cart</Button>
                  </Link>
                  <Link href="/checkout" className="w-full">
                    <Button variant="primary" className="w-full h-14">Checkout</Button>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
