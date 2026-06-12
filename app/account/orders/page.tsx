"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingBag, 
  ChevronRight, 
  Download, 
  Package, 
  RefreshCcw, 
  Search, 
  ArrowLeft,
  CheckCircle2,
  Clock,
  Truck,
  Box
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const ORDERS = [
  {
    id: "SM-84920",
    date: "May 07, 2024",
    status: "Processing",
    total: "₹1,45,000",
    paymentMethod: "Visa ending in 4242",
    items: [
      {
        id: "p1",
        name: "Classic Ivory Silk Sherwani",
        price: "₹1,45,000",
        size: "42",
        qty: 1,
        image: "/images/sherwani-1.png"
      }
    ],
    timeline: [
      { step: "Order Placed", date: "May 07, 02:30 PM", completed: true },
      { step: "In Production", date: "May 07, 04:00 PM", completed: true },
      { step: "Quality Check", date: "Pending", completed: false },
      { step: "Shipped", date: "Estimated May 10", completed: false }
    ]
  },
  {
    id: "SM-72105",
    date: "April 12, 2024",
    status: "Delivered",
    total: "₹42,000",
    paymentMethod: "Net Banking",
    items: [
      {
        id: "p3",
        name: "Handcrafted Zardosi Nehru Jacket",
        price: "₹32,000",
        size: "M",
        qty: 1,
        image: "/images/men-craft.png"
      },
      {
        id: "p4",
        name: "Silk Pocket Square",
        price: "₹10,000",
        size: "OS",
        qty: 1,
        image: "/images/men-celebrity.png"
      }
    ],
    timeline: [
      { step: "Order Placed", date: "April 12", completed: true },
      { step: "Shipped", date: "April 14", completed: true },
      { step: "Out for Delivery", date: "April 16", completed: true },
      { step: "Delivered", date: "April 16", completed: true }
    ]
  }
];

export default function OrderHistoryPage() {
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const toggleOrder = (id: string) => {
    setExpandedOrder(expandedOrder === id ? null : id);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-40 pb-24 font-sans text-primary">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
           <div className="flex flex-col gap-4">
              <Link href="/account" className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-accent hover:gap-3 transition-all">
                 <ArrowLeft size={14} />
                 Back to Dashboard
              </Link>
              <h1 className="text-4xl md:text-5xl font-display uppercase tracking-widest">Order <span className="italic font-light">History</span></h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-light">Track and manage your heritage selections</p>
           </div>
           
           <div className="relative w-full md:w-80">
              <input 
                type="text" 
                placeholder="SEARCH ORDERS"
                className="w-full bg-white border border-border px-6 py-4 text-[10px] tracking-widest focus:outline-none focus:border-primary transition-all"
              />
              <Search size={16} className="absolute right-6 top-1/2 -translate-y-1/2 text-muted-foreground" />
           </div>
        </div>

        {/* Orders List */}
        <div className="flex flex-col gap-8">
           {ORDERS.map((order) => (
             <div key={order.id} className="bg-white border border-border shadow-sm overflow-hidden group">
                {/* Order Header Summary */}
                <div 
                  onClick={() => toggleOrder(order.id)}
                  className="p-8 cursor-pointer flex flex-col md:flex-row justify-between items-center gap-8 group-hover:bg-muted/10 transition-colors"
                >
                   <div className="flex items-center gap-8 w-full md:w-auto">
                      <div className="flex -space-x-4">
                         {order.items.slice(0, 3).map((item, i) => (
                           <div key={i} className="relative w-16 h-20 bg-muted border-2 border-white shadow-lg overflow-hidden">
                              <Image src={item.image} alt={item.name} fill className="object-cover" />
                           </div>
                         ))}
                         {order.items.length > 3 && (
                           <div className="w-16 h-20 bg-accent flex items-center justify-center text-background text-xs font-bold relative z-10">
                              +{order.items.length - 3}
                           </div>
                         )}
                      </div>
                      <div className="flex flex-col gap-1">
                         <p className="text-xs font-bold uppercase tracking-widest text-primary">{order.id}</p>
                         <p className="text-[10px] text-muted-foreground font-light tracking-widest uppercase">{order.date}</p>
                      </div>
                   </div>

                   <div className="flex items-center gap-12 w-full md:w-auto justify-between md:justify-end">
                      <div>
                         <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Status</p>
                         <div className="flex items-center gap-2">
                            <div className={cn(
                              "w-1.5 h-1.5 rounded-full",
                              order.status === "Processing" ? "bg-accent animate-pulse" : "bg-green-600"
                            )} />
                            <span className="text-[10px] uppercase tracking-widest font-bold">{order.status}</span>
                         </div>
                      </div>
                      <div>
                         <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Amount</p>
                         <p className="text-[11px] font-bold text-primary">{order.total}</p>
                      </div>
                      <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-accent">
                         Details
                         <ChevronRight size={14} className={cn("transition-transform", expandedOrder === order.id && "rotate-90")} />
                      </button>
                   </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                   {expandedOrder === order.id && (
                     <motion.div
                       initial={{ height: 0, opacity: 0 }}
                       animate={{ height: "auto", opacity: 1 }}
                       exit={{ height: 0, opacity: 0 }}
                       className="overflow-hidden border-t border-border bg-[#FDFCF8]"
                     >
                        <div className="p-10 flex flex-col gap-12">
                           
                           {/* Delivery Timeline */}
                           <div className="flex flex-col gap-8">
                              <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary flex items-center gap-3">
                                 <Truck size={14} className="text-accent" />
                                 Journey Tracking
                              </h4>
                              <div className="relative flex justify-between">
                                 {/* Progress Line */}
                                 <div className="absolute top-5 left-0 w-full h-[1px] bg-border -z-0" />
                                 <div 
                                   className="absolute top-5 left-0 h-[1px] bg-accent -z-0 transition-all duration-1000" 
                                   style={{ width: `${(order.timeline.filter(t => t.completed).length - 1) / (order.timeline.length - 1) * 100}%` }}
                                 />

                                 {order.timeline.map((step, idx) => (
                                   <div key={idx} className="relative flex flex-col items-center gap-3 z-10">
                                      <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center border-2 bg-white transition-all duration-500",
                                        step.completed ? "border-accent text-accent shadow-md" : "border-border text-muted-foreground"
                                      )}>
                                         {step.completed ? <CheckCircle2 size={16} /> : <Clock size={16} />}
                                      </div>
                                      <div className="text-center">
                                         <p className={cn("text-[9px] uppercase tracking-widest font-bold", step.completed ? "text-primary" : "text-muted-foreground")}>{step.step}</p>
                                         <p className="text-[8px] text-muted-foreground font-light mt-1">{step.date}</p>
                                      </div>
                                   </div>
                                 ))}
                              </div>
                           </div>

                           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                              {/* Item List */}
                              <div className="flex flex-col gap-6">
                                 <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary flex items-center gap-3">
                                    <Box size={14} className="text-accent" />
                                    Order Items
                                 </h4>
                                 <div className="flex flex-col gap-6">
                                    {order.items.map((item, idx) => (
                                      <div key={idx} className="flex gap-6 items-center">
                                         <div className="relative w-20 h-24 bg-muted overflow-hidden border border-border">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                         </div>
                                         <div className="flex-1">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{item.name}</p>
                                            <p className="text-[9px] text-muted-foreground uppercase tracking-widest font-light">Size: {item.size} • Qty: {item.qty}</p>
                                            <p className="text-[11px] font-medium mt-2">{item.price}</p>
                                         </div>
                                         <button className="text-[10px] uppercase tracking-widest font-bold text-accent border-b border-accent/20 hover:border-accent">Rate Product</button>
                                      </div>
                                    ))}
                                 </div>
                              </div>

                              {/* Order Info & Actions */}
                              <div className="flex flex-col gap-10">
                                 <div className="grid grid-cols-2 gap-8">
                                    <div>
                                       <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground mb-3">Shipping Strategy</p>
                                       <p className="text-[10px] font-medium uppercase tracking-widest">Heritage Express</p>
                                    </div>
                                    <div>
                                       <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground mb-3">Payment</p>
                                       <p className="text-[10px] font-medium uppercase tracking-widest">{order.paymentMethod}</p>
                                    </div>
                                 </div>
                                 
                                 <div className="flex flex-col gap-4 mt-4">
                                    <div className="flex gap-4">
                                       <Button variant="primary" className="flex-1 h-14 text-[9px] uppercase tracking-[0.3em] font-bold flex items-center justify-center gap-3">
                                          <RefreshCcw size={14} />
                                          Reorder Selection
                                       </Button>
                                       <button className="flex-1 h-14 border border-border bg-white text-[9px] uppercase tracking-[0.3em] font-bold flex items-center justify-center gap-3 hover:bg-muted transition-all">
                                          <Download size={14} />
                                          Download Invoice
                                       </button>
                                    </div>
                                    <button className="text-[10px] uppercase tracking-[0.4em] font-bold text-muted-foreground hover:text-primary transition-all text-center mt-4">
                                       Need help with this order? Contact Concierge
                                    </button>
                                 </div>
                              </div>
                           </div>

                        </div>
                     </motion.div>
                   )}
                </AnimatePresence>
             </div>
           ))}
        </div>

        {/* Empty State Mockup */}
        {ORDERS.length === 0 && (
           <div className="py-40 flex flex-col items-center justify-center gap-8 text-center">
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                 <ShoppingBag size={40} strokeWidth={1} />
              </div>
              <div className="flex flex-col gap-4">
                 <h2 className="text-3xl font-display uppercase tracking-widest">No Heritage Found</h2>
                 <p className="text-sm text-muted-foreground font-light max-w-xs mx-auto">You haven't started your heritage collection yet.</p>
              </div>
              <Link href="/shop">
                 <Button className="h-16 px-12 text-[10px] uppercase tracking-[0.3em]">Explore Shop</Button>
              </Link>
           </div>
        )}
      </div>
    </div>
  );
}
