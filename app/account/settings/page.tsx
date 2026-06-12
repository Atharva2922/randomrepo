"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  User, 
  Lock, 
  Mail, 
  Bell, 
  Globe, 
  ShieldCheck, 
  ArrowLeft,
  ChevronRight,
  Camera,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CustomDropdown } from "@/components/ui/CustomDropdown";
import { cn } from "@/lib/utils";

export default function ProfileSettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [currency, setCurrency] = useState("INR");
  const [language, setLanguage] = useState("EN");

  const sections = [
    { id: "profile", label: "Personal Details", icon: <User size={18} /> },
    { id: "security", label: "Password & Security", icon: <Lock size={18} /> },
    { id: "notifications", label: "Notification Preferences", icon: <Bell size={18} /> },
    { id: "preferences", label: "Account Preferences", icon: <Globe size={18} /> },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-40 pb-24 font-sans text-primary">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-16">
           <Link href="/account" className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-accent hover:gap-3 transition-all">
              <ArrowLeft size={14} />
              Back to Dashboard
           </Link>
           <h1 className="text-4xl md:text-5xl font-display uppercase tracking-widest">Account <span className="italic font-light">Settings</span></h1>
           <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-light">Manage your heritage profile and preferences</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
           {/* Section Navigation */}
           <div className="w-full lg:w-72 flex flex-col gap-4">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={cn(
                    "flex items-center justify-between p-6 border transition-all duration-300",
                    activeSection === section.id 
                      ? "bg-white border-accent text-primary shadow-sm" 
                      : "bg-transparent border-border text-muted-foreground hover:border-primary"
                  )}
                >
                   <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold">
                      {section.icon}
                      {section.label}
                   </div>
                   <ChevronRight size={14} className={cn("transition-transform", activeSection === section.id ? "rotate-90 text-accent" : "")} />
                </button>
              ))}
           </div>

           {/* Content Area */}
           <div className="flex-1 bg-white border border-border p-10 md:p-16 shadow-sm">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                 {activeSection === "profile" && (
                   <div className="flex flex-col gap-12">
                      <div className="flex flex-col md:flex-row items-center gap-8 border-b border-border pb-12">
                         <div className="relative group">
                            <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-primary font-display text-4xl uppercase overflow-hidden border-2 border-accent p-1">
                               VM
                            </div>
                            <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-background rounded-full flex items-center justify-center shadow-lg hover:bg-accent transition-colors">
                               <Camera size={14} />
                            </button>
                         </div>
                         <div className="text-center md:text-left">
                            <h3 className="text-xl font-display uppercase tracking-widest mb-1">Vikram Malhotra</h3>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-light">Last updated: May 02, 2024</p>
                         </div>
                      </div>

                      <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                         <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Full Name</label>
                            <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" defaultValue="Vikram Malhotra" />
                         </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Email Address</label>
                            <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" defaultValue="v.malhotra@luxury.in" />
                         </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Phone Number</label>
                            <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" defaultValue="+91 98200 12345" />
                         </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Birth Date</label>
                            <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" defaultValue="1992-10-12" type="date" />
                         </div>
                         <div className="md:col-span-2 pt-8">
                            <Button className="h-16 px-12 text-[10px] uppercase tracking-[0.3em] font-bold shadow-xl">Save Changes</Button>
                         </div>
                      </form>
                   </div>
                 )}

                 {activeSection === "security" && (
                   <div className="flex flex-col gap-12">
                      <div className="flex flex-col gap-2">
                         <h3 className="text-xl font-display uppercase tracking-widest">Update <span className="italic font-light">Security</span></h3>
                         <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-light">Ensure your heritage account remains protected</p>
                      </div>

                      <form className="flex flex-col gap-8 max-w-md">
                         <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Current Password</label>
                            <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" type="password" placeholder="••••••••" />
                         </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">New Password</label>
                            <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" type="password" placeholder="••••••••" />
                         </div>
                         <div className="flex flex-col gap-2">
                            <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Confirm New Password</label>
                            <input className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors" type="password" placeholder="••••••••" />
                         </div>
                         <div className="pt-8 flex flex-col gap-6">
                            <Button className="h-16 text-[10px] uppercase tracking-[0.3em] font-bold shadow-xl">Update Password</Button>
                            <div className="flex items-center gap-3 p-4 bg-muted/20 border border-border">
                               <ShieldCheck size={16} className="text-accent" />
                               <p className="text-[9px] uppercase tracking-widest text-muted-foreground">Two-factor authentication is currently <span className="text-primary font-bold">Enabled</span></p>
                            </div>
                         </div>
                      </form>
                   </div>
                 )}

                 {activeSection === "notifications" && (
                   <div className="flex flex-col gap-12">
                      <div className="flex flex-col gap-2">
                         <h3 className="text-xl font-display uppercase tracking-widest">Communication <span className="italic font-light">Preferences</span></h3>
                         <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-light">Choose how you wish to receive updates</p>
                      </div>

                      <div className="flex flex-col gap-8">
                         {[
                           { label: "Order & Delivery Updates", desc: "Receive real-time tracking for your heritage selections", enabled: true },
                           { label: "Exclusive Pre-Access", desc: "Be the first to explore our limited-edition collections", enabled: true },
                           { label: "Personalized Recommendations", desc: "Receive styling suggestions tailored to your taste", enabled: false },
                           { label: "Heritage Newsletters", desc: "Monthly stories from our master artisans and craft history", enabled: true }
                         ].map((item, i) => (
                           <div key={i} className="flex items-center justify-between py-4 border-b border-border last:border-0">
                              <div className="flex flex-col gap-1">
                                 <p className="text-[11px] uppercase tracking-widest font-bold">{item.label}</p>
                                 <p className="text-[10px] text-muted-foreground font-light">{item.desc}</p>
                              </div>
                              <button className={cn(
                                "w-12 h-6 rounded-full relative transition-colors duration-300",
                                item.enabled ? "bg-accent" : "bg-muted"
                              )}>
                                 <motion.div 
                                   animate={{ x: item.enabled ? 24 : 4 }}
                                   className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-sm" 
                                 />
                              </button>
                           </div>
                         ))}
                      </div>
                   </div>
                 )}

                 {activeSection === "preferences" && (
                   <div className="flex flex-col gap-12">
                      <div className="flex flex-col gap-2">
                         <h3 className="text-xl font-display uppercase tracking-widest">Account <span className="italic font-light">Environment</span></h3>
                         <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-light">Customize your regional and visual experience</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                         <CustomDropdown
                           label="Preferred Currency"
                           value={currency}
                           onChange={setCurrency}
                           options={[
                             { value: "INR", label: "INR - Indian Rupee" },
                             { value: "USD", label: "USD - US Dollar" },
                             { value: "GBP", label: "GBP - British Pound" },
                           ]}
                         />
                         <CustomDropdown
                           label="Display Language"
                           value={language}
                           onChange={setLanguage}
                           options={[
                             { value: "EN", label: "English (International)" },
                             { value: "HI", label: "Hindi (Standard)" },
                           ]}
                         />
                      </div>
                      
                      <div className="mt-8 p-8 border border-border bg-muted/10 flex flex-col gap-4">
                         <h4 className="text-[10px] uppercase tracking-widest font-bold text-red-500">Danger Zone</h4>
                         <p className="text-[10px] text-muted-foreground leading-relaxed">Permanently delete your account and all associated heritage data. This action is irreversible.</p>
                         <button className="text-[9px] uppercase tracking-widest font-bold text-red-500 border border-red-500/20 py-3 px-6 hover:bg-red-500 hover:text-white transition-all w-fit">Delete My Account</button>
                      </div>
                   </div>
                 )}
              </motion.div>
           </div>
        </div>
      </div>
    </div>
  );
}
