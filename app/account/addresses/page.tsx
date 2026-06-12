"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  Plus, 
  MoreVertical, 
  Trash2, 
  Edit2, 
  Check, 
  ArrowLeft,
  X,
  ShieldCheck,
  Home,
  Briefcase,
  Navigation
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const SAVED_ADDRESSES = [
  {
    id: "1",
    label: "Home",
    isDefault: true,
    name: "Vikram Malhotra",
    address: "A-402, Lodha Altamount, Altamount Road",
    city: "Mumbai",
    state: "Maharashtra",
    zipCode: "400026",
    phone: "+91 98200 12345",
    icon: <Home size={16} />
  },
  {
    id: "2",
    label: "Office",
    isDefault: false,
    name: "Vikram Malhotra",
    address: "One BKC, G Block, Bandra Kurla Complex",
    city: "Mumbai",
    state: "Maharashtra",
    zipCode: "400051",
    phone: "+91 98200 12345",
    icon: <Briefcase size={16} />
  }
];

export default function AddressManagementPage() {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-40 pb-24 font-sans text-primary">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
           <div className="flex flex-col gap-4">
              <Link href="/account" className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-accent hover:gap-3 transition-all">
                 <ArrowLeft size={14} />
                 Back to Dashboard
              </Link>
              <h1 className="text-4xl md:text-5xl font-display uppercase tracking-widest">Saved <span className="italic font-light">Addresses</span></h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-light">Manage your delivery destinations</p>
           </div>
           
           <Button 
             onClick={() => setIsAdding(true)}
             className="h-14 px-8 text-[10px] uppercase tracking-[0.3em] font-bold flex items-center gap-3 shadow-xl"
           >
              <Plus size={16} />
              Add New Destination
           </Button>
        </div>

        {/* Addresses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {SAVED_ADDRESSES.map((addr) => (
             <motion.div 
               key={addr.id}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className={cn(
                 "bg-white p-10 border transition-all duration-500 relative group flex flex-col gap-8",
                 addr.isDefault ? "border-accent shadow-lg" : "border-border hover:border-primary shadow-sm"
               )}
             >
                {addr.isDefault && (
                  <div className="absolute top-0 right-10 bg-accent text-background px-4 py-1 text-[8px] uppercase tracking-[0.2em] font-bold">
                    Primary Address
                  </div>
                )}

                <div className="flex justify-between items-start">
                   <div className="flex items-center gap-3 text-accent bg-muted/30 px-3 py-1 rounded-full">
                      {addr.icon}
                      <span className="text-[9px] uppercase tracking-widest font-bold">{addr.label}</span>
                   </div>
                   <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="text-muted-foreground hover:text-primary transition-colors">
                        <Edit2 size={14} />
                      </button>
                      <button className="text-muted-foreground hover:text-red-400 transition-colors">
                        <Trash2 size={14} />
                      </button>
                   </div>
                </div>

                <div className="flex flex-col gap-2">
                   <h3 className="text-sm font-bold uppercase tracking-widest">{addr.name}</h3>
                   <div className="text-[11px] text-muted-foreground font-light uppercase tracking-widest leading-relaxed">
                      <p>{addr.address}</p>
                      <p>{addr.city}, {addr.state} {addr.zipCode}</p>
                      <p className="mt-4 flex items-center gap-2">
                        <Navigation size={10} className="text-accent" />
                        India
                      </p>
                   </div>
                </div>

                <div className="pt-6 border-t border-border flex justify-between items-center">
                   <p className="text-[10px] font-medium tracking-widest">{addr.phone}</p>
                   {!addr.isDefault && (
                     <button className="text-[9px] uppercase tracking-widest font-bold text-accent border-b border-accent/20 hover:border-accent transition-all">
                       Set as Default
                     </button>
                   )}
                </div>
             </motion.div>
           ))}
        </div>

        {/* Add/Edit Modal Overlay */}
        <AnimatePresence>
           {isAdding && (
             <div className="fixed inset-0 z-[100] flex items-center justify-end">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsAdding(false)}
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                />
                <motion.div 
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                  className="relative w-full max-w-xl h-full bg-background shadow-2xl flex flex-col"
                >
                   <div className="p-10 flex justify-between items-center border-b border-border">
                      <h2 className="text-xl font-display uppercase tracking-widest">New <span className="italic font-light">Destination</span></h2>
                      <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-muted transition-colors">
                         <X size={24} />
                      </button>
                   </div>

                   <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                      <form className="flex flex-col gap-8">
                         <div className="grid grid-cols-2 gap-8">
                            <div className="flex flex-col gap-2">
                               <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">First Name</label>
                               <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" />
                            </div>
                            <div className="flex flex-col gap-2">
                               <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Last Name</label>
                               <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" />
                            </div>
                         </div>
                         
                         <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Full Address</label>
                            <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" placeholder="Street, Building, Apartment" />
                         </div>

                         <div className="grid grid-cols-2 gap-8">
                            <div className="flex flex-col gap-2">
                               <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">City</label>
                               <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" />
                            </div>
                            <div className="flex flex-col gap-2">
                               <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">State</label>
                               <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" />
                            </div>
                         </div>

                         <div className="grid grid-cols-2 gap-8">
                            <div className="flex flex-col gap-2">
                               <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Zip Code</label>
                               <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" />
                            </div>
                            <div className="flex flex-col gap-2">
                               <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Phone Number</label>
                               <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" placeholder="+91" />
                            </div>
                         </div>

                         <div className="flex flex-col gap-4 pt-4">
                            <p className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Address Label</p>
                            <div className="flex gap-4">
                               {[
                                 { id: "home", label: "Home", icon: <Home size={14} /> },
                                 { id: "work", label: "Office", icon: <Briefcase size={14} /> }
                               ].map(type => (
                                 <button 
                                   key={type.id}
                                   type="button"
                                   className="flex-1 h-14 border border-border flex items-center justify-center gap-3 text-[10px] uppercase tracking-widest font-bold hover:border-primary transition-all"
                                 >
                                    {type.icon}
                                    {type.label}
                                 </button>
                               ))}
                            </div>
                         </div>

                         <div className="mt-4">
                            <label className="flex items-center gap-3 cursor-pointer">
                               <div className="w-4 h-4 border border-border flex items-center justify-center relative">
                                  <input type="checkbox" className="peer hidden" />
                                  <div className="absolute inset-0.5 bg-accent opacity-0 peer-checked:opacity-100 transition-opacity" />
                               </div>
                               <span className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground">Set as Primary Address</span>
                            </label>
                         </div>
                      </form>
                   </div>

                   <div className="p-10 border-t border-border bg-[#FDFCF8]">
                      <div className="flex gap-4">
                         <Button variant="outline" className="flex-1 h-16 text-[10px] uppercase tracking-widest" onClick={() => setIsAdding(false)}>Cancel</Button>
                         <Button className="flex-1 h-16 text-[10px] uppercase tracking-widest shadow-xl">Save Destination</Button>
                      </div>
                      <div className="flex items-center justify-center gap-2 mt-6">
                         <ShieldCheck size={14} className="text-accent" />
                         <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-accent">Verified Delivery Network</span>
                      </div>
                   </div>
                </motion.div>
             </div>
           )}
        </AnimatePresence>
      </div>
    </div>
  );
}
