"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, ArrowRight, Github, Globe, Apple, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("isLoggedIn", "true");
    toast.success("WELCOME BACK TO Mangesh Mahadev");
    router.push("/account");
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col lg:flex-row font-sans text-primary pt-20 lg:pt-32">
      
      {/* Left Side: Editorial Image */}
      <div className="block lg:w-1/2 relative min-h-[40vh] lg:h-[calc(100vh-128px)] p-6 md:p-10">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative h-full w-full overflow-hidden shadow-2xl rounded-sm"
        >
          <Image 
            src="/images/men-hero.png" 
            alt="Luxury Menswear" 
            fill 
            className="object-cover object-[center_20%]"
            priority
          />
          {/* Overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
          
          {/* Brand Overlay on Image */}
          <div className="absolute bottom-12 left-12 z-20">
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.8, duration: 0.8 }}
             >
                <span className="text-white/80 text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">A Legacy of Elegance</span>
                <h2 className="text-white text-5xl font-display uppercase tracking-widest leading-tight">
                  Timeless <br /> <span className="italic font-light text-white/95">Heritage</span>
                </h2>
             </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12 xl:p-24 relative">
        {/* Floating Motifs Background */}
        <div className="absolute top-0 right-0 w-64 h-64 opacity-[0.03] pointer-events-none">
           <div className="w-full h-full bg-[url('/motifs/floral-1.png')] bg-contain bg-no-repeat" />
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md flex flex-col gap-10"
        >
          {/* Header */}
          <div className="flex flex-col gap-4 text-center lg:text-left">
              <Link href="/">
                <h1 className="text-2xl font-display tracking-[0.3em] uppercase text-accent mb-12">Mangesh Mahadev</h1>
              </Link>
             <div className="flex items-center gap-3 justify-center lg:justify-start">
                <span className="w-8 h-[1px] bg-accent" />
                <span className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold">Welcome Back</span>
             </div>
             <h2 className="text-4xl font-display uppercase tracking-widest text-primary">Log In</h2>
             <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-light">
               Sign in to your account to manage your heritage collection
             </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-muted-foreground">Email Address</label>
              <input 
                type="email" 
                required
                className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors tracking-wide"
                placeholder="v.malhotra@luxury.in"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-muted-foreground">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  className="w-full bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors tracking-widest"
                  placeholder=""
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between mt-2">
               <label className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative w-4 h-4 border border-border group-hover:border-accent transition-colors">
                     <input 
                       type="checkbox" 
                       className="peer hidden" 
                       checked={formData.rememberMe}
                       onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
                     />
                     <div className="absolute inset-0.5 bg-accent opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-medium text-muted-foreground">Remember Me</span>
               </label>
               <Link href="/forgot-password" size="sm" className="text-[10px] uppercase tracking-widest font-bold text-accent border-b border-accent/20 hover:border-accent transition-all">
                  Forgot Password?
               </Link>
            </div>

            <Button className="w-full h-14 md:h-16 uppercase tracking-[0.4em] text-[10px] md:text-[11px] mt-4 shadow-xl group">
               Sign In
               <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center justify-center py-4">
             <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
             </div>
             <div className="relative px-4 bg-[#FAF9F6] text-[9px] uppercase tracking-[0.4em] font-bold text-muted-foreground">
                Or Continue With
             </div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-4">
             <button className="flex items-center justify-center gap-3 h-14 border border-border hover:border-primary transition-all group bg-white shadow-sm">
                <Globe size={18} className="text-muted-foreground group-hover:text-primary" />
                <span className="text-[9px] uppercase tracking-widest font-bold">Google</span>
             </button>
             <button className="flex items-center justify-center gap-3 h-14 border border-border hover:border-primary transition-all group bg-white shadow-sm">
                <Apple size={18} className="text-muted-foreground group-hover:text-primary" />
                <span className="text-[9px] uppercase tracking-widest font-bold">Apple</span>
             </button>
          </div>

          {/* Footer Link */}
          <div className="text-center mt-4">
             <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
               Don't have an account? <Link href="/register" className="text-primary font-bold border-b border-primary/20 hover:border-primary transition-all">Create Account</Link>
             </p>
          </div>

          {/* Luxury Badge */}
          <div className="flex items-center justify-center gap-2 mt-8">
             <Sparkles size={14} className="text-accent" />
             <p className="text-[9px] uppercase tracking-[0.5em] font-bold text-accent">Private & Secure Checkout</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
