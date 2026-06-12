"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, Heart, ArrowRight, ShieldCheck, Truck, RefreshCw, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, subtotal } = useCart();
  const shipping = subtotal > 100000 ? 0 : 2500;
  const tax = subtotal * 0.12; // 12% GST
  const total = subtotal + shipping + tax;

  return (
    <div className="bg-background min-h-screen pt-40 pb-24">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-12">
          <div className="text-center">
             <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">Shopping Bag</span>
             <h1 className="text-4xl md:text-6xl font-display text-primary uppercase tracking-widest">Review Your Selection</h1>
          </div>

          {cartItems.length > 0 ? (
            <div className="flex flex-col lg:flex-row gap-16">
              {/* Left: Cart Items */}
              <div className="flex-1 flex flex-col gap-12">
                {cartItems.map((item) => (
                  <motion.div 
                    key={`${item.id}-${item.size}`}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row gap-8 pb-12 border-b border-border group"
                  >
                    <div className="relative w-full md:w-48 aspect-[3/4] bg-muted overflow-hidden">
                      <Image src={item.image} alt={item.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-2">
                      <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-start">
                          <div>
                             <span className="text-accent text-[10px] uppercase tracking-widest font-bold mb-1 block">Menswear Collection</span>
                             <h3 className="text-xl font-display uppercase tracking-widest text-primary">{item.name}</h3>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-accent transition-colors">
                            <Trash2 size={20} strokeWidth={1.5} />
                          </button>
                        </div>
                        <div className="flex gap-8 text-xs uppercase tracking-widest text-muted-foreground font-medium">
                           <span>Size: <span className="text-primary">{item.size || "Standard"}</span></span>
                           <span>Price: <span className="text-primary">{item.priceString}</span></span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between mt-8 gap-6">
                        <div className="flex items-center gap-6">
                           <div className="flex items-center border border-border">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-12 h-12 flex items-center justify-center hover:bg-muted transition-colors"
                              >
                                <Minus size={14} />
                              </button>
                              <span className="w-12 text-center text-sm font-light">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-12 h-12 flex items-center justify-center hover:bg-muted transition-colors"
                              >
                                <Plus size={14} />
                              </button>
                           </div>
                           <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-accent transition-colors">
                              <Heart size={14} />
                              Save to Wishlist
                           </button>
                        </div>
                        <p className="text-lg font-display text-primary">₹{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}

                <div className="flex flex-col md:flex-row justify-between items-center py-12 gap-8">
                   <Link href="/shop" className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent hover:text-primary transition-colors flex items-center gap-2">
                      <ArrowRight size={14} className="rotate-180" />
                      Continue Shopping
                   </Link>
                   <div className="flex gap-12">
                      <div className="flex items-center gap-2">
                         <Truck size={18} className="text-accent" />
                         <span className="text-[9px] uppercase tracking-widest font-medium">Global Express Delivery</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <ShieldCheck size={18} className="text-accent" />
                         <span className="text-[9px] uppercase tracking-widest font-medium">Secure Checkout</span>
                      </div>
                   </div>
                </div>
              </div>

              {/* Right: Summary */}
              <div className="w-full lg:w-96 flex flex-col gap-8 h-fit lg:sticky lg:top-40">
                <div className="bg-muted/30 p-8 border border-border">
                  <h2 className="text-xl font-display uppercase tracking-widest mb-8 text-primary">Order Summary</h2>
                  
                  <div className="flex flex-col gap-6 mb-8 border-b border-border pb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-light tracking-wide">Subtotal</span>
                      <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-light tracking-wide">Estimated Shipping</span>
                      <span className="font-medium">{shipping === 0 ? "Complimentary" : `₹${shipping.toLocaleString()}`}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-light tracking-wide">Estimated GST (12%)</span>
                      <span className="font-medium">₹{tax.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex justify-between text-xl font-display mb-10 text-primary">
                    <span className="uppercase tracking-widest">Total</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>

                  <div className="flex flex-col gap-4">
                     <div className="relative">
                        <input 
                          type="text" 
                          placeholder="PROMO CODE" 
                          className="w-full bg-background border border-border p-4 text-[10px] uppercase tracking-widest focus:outline-none focus:border-accent"
                        />
                        <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-widest font-bold text-accent">Apply</button>
                     </div>
                     <Link href="/checkout" className="w-full">
                        <Button variant="primary" className="w-full h-16 text-xs tracking-[0.4em] font-bold uppercase shadow-2xl group">
                           Proceed to Checkout
                           <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                        </Button>
                     </Link>
                  </div>
                </div>

                <div className="flex flex-col gap-6 px-4">
                   <div className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground group-hover:text-accent group-hover:border-accent transition-colors">
                         <RefreshCw size={16} />
                      </div>
                      <div>
                         <p className="text-[10px] uppercase tracking-widest font-bold">14 Day Return Policy</p>
                         <p className="text-[9px] text-muted-foreground tracking-wide font-light">Easy returns on all unworn items</p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-32 flex flex-col items-center justify-center text-center gap-8">
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                <ShoppingBag size={40} />
              </div>
              <p className="text-xl font-display uppercase tracking-widest text-muted-foreground">Your selection is empty.</p>
              <Link href="/shop">
                <Button variant="primary" className="px-12 h-14 uppercase tracking-[0.3em]">Discover Collections</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
