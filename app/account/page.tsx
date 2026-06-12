"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  User, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  Settings, 
  LogOut, 
  ChevronRight, 
  Package, 
  Clock, 
  CheckCircle2,
  Bell,
  CreditCard
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { toast } from "react-hot-toast";

const RECENT_ORDERS = [
  {
    id: "SM-84920",
    date: "May 07, 2024",
    status: "Processing",
    total: "₹1,45,000",
    items: 1,
    image: "/images/sherwani-1.png"
  },
  {
    id: "SM-72105",
    date: "April 12, 2024",
    status: "Delivered",
    total: "₹42,000",
    items: 2,
    image: "/images/men-craft.png"
  }
];

export default function AccountDashboard() {
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();
  const [activeTab, setActiveTab] = useState("overview");

  const sidebarLinks = [
    { id: "overview", label: "Dashboard", icon: <User size={18} />, href: "/account" },
    { id: "orders", label: "My Orders", icon: <ShoppingBag size={18} />, href: "/account/orders" },
    { id: "wishlist", label: "Wishlist", icon: <Heart size={18} />, href: "/wishlist" },
    { id: "addresses", label: "Addresses", icon: <MapPin size={18} />, href: "/account/addresses" },
    { id: "payments", label: "Payments", icon: <CreditCard size={18} />, href: "/account/payments" },
    { id: "settings", label: "Account Settings", icon: <Settings size={18} />, href: "/account/settings" },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-40 pb-24 font-sans text-primary">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16">
        
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-72 flex flex-col gap-10">
           <div className="flex flex-col gap-2">
              <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold">Account</span>
              <h1 className="text-3xl font-display uppercase tracking-widest">My Heritage</h1>
           </div>
           
           <nav className="flex flex-col border-l border-border">
              {sidebarLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-4 py-4 px-6 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 relative group",
                    activeTab === link.id ? "text-primary font-bold" : "text-muted-foreground hover:text-primary"
                  )}
                >
                   {activeTab === link.id && (
                     <motion.div layoutId="active-nav" className="absolute left-0 w-[2px] h-full bg-accent" />
                   )}
                   <span className={cn("transition-transform group-hover:scale-110", activeTab === link.id ? "text-accent" : "")}>
                     {link.icon}
                   </span>
                   {link.label}
                </Link>
              ))}
              <button 
                onClick={() => {
                  localStorage.removeItem("isLoggedIn");
                  window.dispatchEvent(new Event("storage"));
                  toast.success("SIGNED OUT SUCCESSFULLY");
                  window.location.href = "/";
                }}
                className="flex items-center gap-4 py-8 px-6 text-[11px] uppercase tracking-[0.2em] text-red-400 hover:text-red-600 transition-colors mt-4"
              >
                 <LogOut size={18} />
                 Sign Out
              </button>
           </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col gap-12">
           
           {/* Welcome Section */}
           <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
              <div>
                 <h2 className="text-4xl md:text-5xl font-display text-primary uppercase tracking-widest mb-4">Welcome back, <br /> <span className="italic font-light">Vikram Malhotra</span></h2>
                 <p className="text-xs text-muted-foreground font-light tracking-widest uppercase">Member since 2021 • Platinum Tier</p>
              </div>
              <div className="flex items-center gap-4">
                 <button className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-primary hover:bg-white transition-all relative">
                    <Bell size={18} strokeWidth={1.5} />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full border-2 border-[#FAF9F6]" />
                 </button>
                 <Link href="/shop">
                    <Button variant="primary" className="h-12 px-8 text-[10px] uppercase tracking-widest">Shop New Arrivals</Button>
                 </Link>
              </div>
           </section>

           {/* Quick Stats */}
           <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Active Orders", value: "01", icon: <Package size={14} /> },
                { label: "Wishlist Items", value: wishlistItems.length.toString().padStart(2, '0'), icon: <Heart size={14} /> },
                { label: "Loyalty Points", value: "2,450", icon: <CheckCircle2 size={14} /> },
                { label: "Saved Addresses", value: "02", icon: <MapPin size={14} /> }
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 border border-border flex flex-col gap-3 shadow-sm hover:shadow-md transition-all group">
                   <div className="flex justify-between items-center">
                      <div className="text-accent group-hover:scale-110 transition-transform">{stat.icon}</div>
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">{stat.label}</span>
                   </div>
                   <p className="text-2xl font-display text-primary">{stat.value}</p>
                </div>
              ))}
           </section>

           {/* Recent Orders Section */}
           <section className="flex flex-col gap-8">
              <div className="flex justify-between items-end border-b border-border pb-6">
                 <h3 className="text-[11px] uppercase tracking-[0.3em] font-bold text-primary">Recent Orders</h3>
                 <Link href="/account/orders" className="text-[10px] uppercase tracking-widest font-bold text-accent border-b border-accent/20 hover:border-accent transition-all">View All Orders</Link>
              </div>
              
              <div className="flex flex-col gap-4">
                 {RECENT_ORDERS.map((order) => (
                   <div key={order.id} className="bg-white p-6 border border-border flex flex-col md:flex-row items-center justify-between gap-8 group hover:border-primary transition-all duration-500">
                      <div className="flex items-center gap-6 w-full md:w-auto">
                         <div className="relative w-16 h-20 bg-muted overflow-hidden">
                            <Image src={order.image} alt={order.id} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                         </div>
                         <div>
                            <p className="text-[11px] font-bold uppercase tracking-widest text-primary mb-1">{order.id}</p>
                            <p className="text-[10px] text-muted-foreground font-light">{order.date}</p>
                         </div>
                      </div>
                      
                      <div className="flex items-center gap-12 w-full md:w-auto justify-between md:justify-end">
                         <div className="text-center md:text-left">
                            <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Status</p>
                            <div className="flex items-center gap-2">
                               <div className={cn("w-1.5 h-1.5 rounded-full", order.status === "Processing" ? "bg-accent animate-pulse" : "bg-green-600")} />
                            <span className="text-[10px] uppercase tracking-widest font-bold">{order.status}</span>
                         </div>
                      </div>
                      <div className="text-center md:text-left">
                         <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Total</p>
                         <span className="text-[10px] font-bold">{order.total}</span>
                      </div>
                      <Link href="/account/orders" className="p-3 border border-border group-hover:bg-primary group-hover:text-background transition-all">
                         <ChevronRight size={14} />
                      </Link>
                   </div>
                   </div>
                 ))}
              </div>
           </section>

           {/* Wishlist Preview & Saved Addresses */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Wishlist Preview */}
              <section className="flex flex-col gap-8">
                 <div className="flex justify-between items-end border-b border-border pb-6">
                    <h3 className="text-[11px] uppercase tracking-[0.3em] font-bold text-primary">Wishlist Preview</h3>
                    <Link href="/wishlist" className="text-[10px] uppercase tracking-widest font-bold text-accent border-b border-accent/20 hover:border-accent transition-all">View Wishlist</Link>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-6">
                    {wishlistItems.length > 0 ? (
                      wishlistItems.slice(0, 2).map((item) => (
                        <div key={item.id} className="flex flex-col gap-4 group cursor-pointer">
                           <div className="aspect-[3/4] relative overflow-hidden bg-muted">
                              <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                           </div>
                           <p className="text-[9px] uppercase tracking-widest font-bold text-center line-clamp-1">{item.name}</p>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-2 py-12 flex flex-col items-center justify-center border border-dashed border-border bg-muted/20 text-center gap-4">
                         <Heart size={24} strokeWidth={1} className="text-muted-foreground" />
                         <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-light">No items in your wishlist yet.</p>
                      </div>
                    )}
                 </div>
              </section>

              {/* Saved Addresses */}
              <section className="flex flex-col gap-8">
                 <div className="flex justify-between items-end border-b border-border pb-6">
                    <h3 className="text-[11px] uppercase tracking-[0.3em] font-bold text-primary">Saved Addresses</h3>
                    <button className="text-[10px] uppercase tracking-widest font-bold text-accent border-b border-accent/20 hover:border-accent transition-all">Manage All</button>
                 </div>
                 
                 <div className="flex flex-col gap-4">
                    <div className="p-6 border border-border bg-white flex flex-col gap-4 group hover:border-primary transition-all">
                       <div className="flex justify-between items-start">
                          <span className="text-[9px] uppercase tracking-widest font-bold bg-muted px-2 py-0.5">Primary • Home</span>
                          <button className="text-[9px] uppercase tracking-widest font-bold text-accent">Edit</button>
                       </div>
                       <div className="text-[11px] text-muted-foreground font-light uppercase tracking-widest leading-relaxed">
                          <p className="font-bold text-primary mb-1">Vikram Malhotra</p>
                          <p>A-402, Lodha Altamount, Altamount Road</p>
                          <p>Mumbai, Maharashtra 400026</p>
                       </div>
                    </div>
                 </div>
              </section>
           </div>

           {/* Profile Summary Card */}
           <section className="mt-12 p-10 bg-white border border-border shadow-sm flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                 <User size={120} strokeWidth={0.5} />
              </div>
              <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-accent p-1">
                 <div className="w-full h-full bg-muted flex items-center justify-center text-primary font-display text-4xl uppercase">
                   VM
                 </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                 <h3 className="text-2xl font-display uppercase tracking-widest text-primary mb-2">Personal Details</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 mt-6">
                    <div>
                       <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Email</p>
                       <p className="text-xs tracking-wide">v.malhotra@luxury.in</p>
                    </div>
                    <div>
                       <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Phone</p>
                       <p className="text-xs tracking-wide">+91 98200 12345</p>
                    </div>
                    <div>
                       <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Gender</p>
                       <p className="text-xs tracking-wide uppercase">Male</p>
                    </div>
                    <div>
                       <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Birth Date</p>
                       <p className="text-xs tracking-wide">12th Oct 1992</p>
                    </div>
                 </div>
              </div>
              <div className="w-full md:w-auto">
                 <Link href="/account/settings">
                    <Button variant="outline" className="w-full md:w-auto h-12 px-10 text-[10px] uppercase tracking-widest">Edit Profile</Button>
                 </Link>
              </div>
           </section>

        </main>
      </div>
    </div>
  );
}
