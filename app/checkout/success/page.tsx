"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
   CheckCircle2,
   ArrowRight,
   Package,
   Calendar,
   Mail,
   MapPin,
   CreditCard,
   ChevronDown,
   ShoppingBag,
   Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";

const RECOMMENDATIONS = [
   {
      id: "p2",
      name: "Midnight Emerald Bandhgala",
      price: "₹85,000",
      category: "Bandhgalas",
      image: "/images/men-hero.png"
   },
   {
      id: "p3",
      name: "Handcrafted Zardosi Nehru Jacket",
      price: "₹42,000",
      category: "Nehru Jackets",
      image: "/images/men-craft.png"
   }
];

export default function CheckoutSuccessPage() {
   const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
         opacity: 1,
         transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3
         }
      }
   };

   const itemVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: { y: 0, opacity: 1 }
   };

   return (
      <div className="bg-[#FAF9F6] min-h-screen pt-32 pb-24 font-sans text-primary relative overflow-hidden">
         {/* Decorative Heritage Pattern Overlays */}
         <div className="absolute top-0 right-0 w-96 h-96 opacity-[0.03] pointer-events-none">
            <div className="w-full h-full bg-[url('/motifs/floral-1.png')] bg-contain bg-no-repeat" />
         </div>
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] opacity-[0.03] pointer-events-none">
            <div className="w-full h-full bg-[url('/motifs/heritage-pattern.png')] bg-contain bg-no-repeat rotate-180" />
         </div>

         <div className="max-w-5xl mx-auto px-6">
            <motion.div
               variants={containerVariants}
               initial="hidden"
               animate="visible"
               className="flex flex-col items-center gap-12"
            >
               {/* Hero Success Section */}
               <div className="flex flex-col items-center text-center gap-8">
                  <motion.div
                     initial={{ scale: 0, rotate: -180 }}
                     animate={{ scale: 1, rotate: 0 }}
                     transition={{ type: "spring", damping: 15, stiffness: 100, duration: 1 }}
                     className="relative"
                  >
                     <div className="w-28 h-28 rounded-full bg-accent flex items-center justify-center text-background shadow-[0_20px_50px_rgba(212,175,55,0.3)] relative z-10">
                        <CheckCircle2 size={56} strokeWidth={1} />
                     </div>
                     {/* Bloom Effect */}
                     <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 1 }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
                        className="absolute inset-0 bg-accent/20 rounded-full -z-0"
                     />
                  </motion.div>

                  <motion.div variants={itemVariants} className="flex flex-col gap-4">
                     <div className="flex items-center justify-center gap-3 mb-2">
                        <span className="w-8 h-[1px] bg-accent" />
                        <span className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold">Selection Confirmed</span>
                        <span className="w-8 h-[1px] bg-accent" />
                     </div>
                     <h1 className="text-5xl md:text-7xl font-display text-primary uppercase tracking-[0.1em] leading-tight">
                        Thank you for <br /> Your Trust
                     </h1>
                     <p className="text-sm text-muted-foreground font-light tracking-wide max-w-lg mx-auto leading-relaxed mt-4">
                        Your order <span className="font-bold text-primary tracking-widest">#SM-84920</span> has been received. Our master artisans are preparing your handcrafted masterpiece for its journey to you.
                     </p>
                  </motion.div>
               </div>

               {/* Quick Info Grid */}
               <motion.div
                  variants={itemVariants}
                  className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full py-12 border-y border-border"
               >
                  <div className="flex flex-col items-center gap-4 text-center">
                     <div className="w-12 h-12 bg-muted flex items-center justify-center text-accent mb-2">
                        <Mail size={24} strokeWidth={1} />
                     </div>
                     <div>
                        <p className="text-[10px] uppercase tracking-widest font-bold mb-1">Confirmation Email</p>
                        <p className="text-[9px] text-muted-foreground font-light uppercase tracking-widest">Sent to v.malhotra@luxury.in</p>
                     </div>
                  </div>
                  <div className="flex flex-col items-center gap-4 text-center border-x border-border">
                     <div className="w-12 h-12 bg-muted flex items-center justify-center text-accent mb-2">
                        <Package size={24} strokeWidth={1} />
                     </div>
                     <div>
                        <p className="text-[10px] uppercase tracking-widest font-bold mb-1">In Production</p>
                        <p className="text-[9px] text-muted-foreground font-light uppercase tracking-widest">300+ Hours of Handwork</p>
                     </div>
                  </div>
                  <div className="flex flex-col items-center gap-4 text-center">
                     <div className="w-12 h-12 bg-muted flex items-center justify-center text-accent mb-2">
                        <Calendar size={24} strokeWidth={1} />
                     </div>
                     <div>
                        <p className="text-[10px] uppercase tracking-widest font-bold mb-1">Estimated Arrival</p>
                        <p className="text-[9px] text-muted-foreground font-light uppercase tracking-widest">15 May - 18 May</p>
                     </div>
                  </div>
               </motion.div>

               {/* Order Summary & Details */}
               <motion.div variants={itemVariants} className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
                  <div className="bg-white p-10 border border-border flex flex-col gap-8">
                     <h3 className="text-xs font-bold uppercase tracking-[0.3em] flex items-center gap-3">
                        <ShoppingBag size={14} />
                        Order Summary
                     </h3>
                     <div className="flex flex-col gap-6">
                        <div className="flex gap-4">
                           <div className="relative w-16 h-20 bg-muted flex-shrink-0">
                              <Image src="/images/sherwani-1.png" alt="Item" fill className="object-cover" />
                           </div>
                           <div className="flex-1 flex flex-col justify-center">
                              <p className="text-[10px] uppercase tracking-widest font-bold">Classic Ivory Silk Sherwani</p>
                              <p className="text-[9px] text-muted-foreground uppercase tracking-widest mt-1">Size: 42 • Qty: 1</p>
                           </div>
                           <div className="flex items-center">
                              <p className="text-xs font-bold">₹1,45,000</p>
                           </div>
                        </div>
                     </div>
                     <div className="pt-6 border-t border-border flex flex-col gap-3">
                        <div className="flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground font-light">
                           <span>Subtotal</span>
                           <span>₹1,45,000</span>
                        </div>
                        <div className="flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground font-light">
                           <span>Shipping</span>
                           <span>Complimentary</span>
                        </div>
                        <div className="flex justify-between text-xs font-bold uppercase tracking-[0.2em] pt-2">
                           <span>Total Paid</span>
                           <span className="text-primary font-display text-lg">₹1,45,000</span>
                        </div>
                     </div>
                  </div>

                  <div className="flex flex-col gap-8">
                     <div className="bg-white p-10 border border-border flex flex-col gap-6 group hover:border-accent transition-colors duration-500">
                        <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold flex items-center gap-3">
                           <MapPin size={14} className="text-accent" />
                           Delivery Address
                        </h3>
                        <div className="text-[11px] text-muted-foreground font-light leading-relaxed uppercase tracking-widest">
                           <p className="font-bold text-primary mb-2">Vikram Malhotra</p>
                           <p>A-402, Lodha Altamount, Altamount Road</p>
                           <p>Mumbai, Maharashtra 400026</p>
                           <p>India</p>
                        </div>
                     </div>
                     <div className="bg-white p-10 border border-border flex flex-col gap-6 group hover:border-accent transition-colors duration-500">
                        <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold flex items-center gap-3">
                           <CreditCard size={14} className="text-accent" />
                           Payment Method
                        </h3>
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-6 bg-muted rounded flex items-center justify-center">
                              <CreditCard size={14} />
                           </div>
                           <p className="text-[11px] text-primary uppercase tracking-widest font-bold">Visa Ending In 4242</p>
                        </div>
                     </div>
                  </div>
               </motion.div>

               {/* CTAs */}
               <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl mt-8">
                  <Link href="/shop" className="flex-1">
                     <Button variant="outline" className="w-full h-16 text-[10px] tracking-[0.4em] uppercase shadow-sm">Explore More Collections</Button>
                  </Link>
                  <Link href="/account/orders" className="flex-1">
                     <Button variant="primary" className="w-full h-16 text-[10px] tracking-[0.4em] uppercase flex items-center justify-center gap-3 shadow-xl">
                        Track Your Order
                        <ArrowRight size={16} />
                     </Button>
                  </Link>
               </motion.div>

               {/* Recommendations */}
               <motion.div variants={itemVariants} className="w-full mt-32 pt-24 border-t border-border">
                  <div className="flex justify-between items-end mb-16">
                     <div>
                        <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-3 block">For Your Future Heritage</span>
                        <h2 className="text-4xl font-display text-primary uppercase tracking-widest">You May Also Like</h2>
                     </div>
                     <Link href="/shop" className="text-[10px] uppercase tracking-[0.4em] font-bold border-b border-primary pb-1">Discover All</Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                     {RECOMMENDATIONS.map(item => (
                        <ProductCard key={item.id} {...item} />
                     ))}
                  </div>
               </motion.div>

               <motion.div variants={itemVariants} className="mt-24 text-center">
                  <div className="flex items-center justify-center gap-2 mb-6">
                     <Sparkles size={16} className="text-accent" />
                     <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-accent">A Legacy of Handcrafted Luxury</p>
                     <Sparkles size={16} className="text-accent" />
                  </div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest leading-relaxed">
                     Need assistance with your selection? <br />
                     Our <button className="text-primary font-bold border-b border-primary/20 hover:border-primary transition-all">Heritage Concierge</button> is at your service 24/7.
                  </p>
               </motion.div>
            </motion.div>
         </div>
      </div>
   );
}
