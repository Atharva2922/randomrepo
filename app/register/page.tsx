"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowRight, Globe, Apple, Sparkles, Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false
  });

  const passwordRequirements = [
    { label: "At least 8 characters", met: formData.password.length >= 8 },
    { label: "Contains a number", met: /\d/.test(formData.password) },
    { label: "Contains a special character", met: /[!@#$%^&*]/.test(formData.password) }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("isLoggedIn", "true");
    toast.success("WELCOME TO THE Mangesh Mahadev FAMILY");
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
            src="/images/men-collections.png" 
            alt="Heritage Collection" 
            fill 
            className="object-cover object-[center_30%]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
          
          <div className="absolute bottom-12 left-12 z-20">
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.8, duration: 0.8 }}
             >
                <span className="text-white/80 text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">Join the Legacy</span>
                <h2 className="text-white text-5xl font-display uppercase tracking-widest leading-tight">
                  Modern <br /> <span className="italic font-light text-white/95">Heritage</span>
                </h2>
             </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Right Side: Registration Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-12 xl:p-24 relative overflow-y-auto">
        <div className="absolute top-0 right-0 w-64 h-64 opacity-[0.03] pointer-events-none">
           <div className="w-full h-full bg-[url('/motifs/floral-1.png')] bg-contain bg-no-repeat" />
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md flex flex-col gap-10 py-12"
        >
          {/* Header */}
          <div className="flex flex-col gap-4 text-center lg:text-left">
             <Link href="/">
                <h1 className="text-2xl font-display tracking-[0.3em] uppercase text-accent mb-8">Mangesh Mahadev</h1>
             </Link>
             <div className="flex items-center gap-3 justify-center lg:justify-start">
                <span className="w-8 h-[1px] bg-accent" />
                <span className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold">New Member</span>
             </div>
             <h2 className="text-4xl font-display uppercase tracking-widest text-primary">Create Account</h2>
             <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-light">
               Experience the pinnacle of Indian ethnic luxury
             </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-muted-foreground">Full Name</label>
              <input 
                type="text" 
                required
                className="bg-transparent border-b border-border py-4 text-sm focus:outline-none focus:border-primary transition-colors tracking-wide"
                placeholder="Vikram Malhotra"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
            </div>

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
              
              {/* Password Validation Feedback */}
              {formData.password && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-2 mt-4 p-4 bg-muted/30 border border-border"
                >
                   <p className="text-[8px] uppercase tracking-widest font-bold text-muted-foreground mb-1">Security Requirements</p>
                   {passwordRequirements.map((req, i) => (
                     <div key={i} className="flex items-center gap-2">
                        {req.met ? <Check size={10} className="text-green-600" /> : <X size={10} className="text-red-400" />}
                        <span className={cn("text-[9px] uppercase tracking-widest", req.met ? "text-primary" : "text-muted-foreground")}>
                           {req.label}
                        </span>
                     </div>
                   ))}
                </motion.div>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[9px] uppercase tracking-[0.3em] font-bold text-muted-foreground">Confirm Password</label>
              <input 
                type="password" 
                required
                className={cn(
                  "bg-transparent border-b py-4 text-sm focus:outline-none transition-colors tracking-widest",
                  formData.confirmPassword && formData.password !== formData.confirmPassword ? "border-red-400" : "border-border focus:border-primary"
                )}
                placeholder=""
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              />
            </div>

            <div className="mt-4">
               <label className="flex items-start gap-3 cursor-pointer group">
                  <div className="relative w-4 h-4 border border-border group-hover:border-accent transition-colors mt-0.5 flex-shrink-0">
                     <input 
                       type="checkbox" 
                       className="peer hidden" 
                       checked={formData.agreeTerms}
                       onChange={(e) => setFormData({...formData, agreeTerms: e.target.checked})}
                     />
                     <div className="absolute inset-0.5 bg-accent opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-[9px] uppercase tracking-widest font-light text-muted-foreground leading-relaxed">
                    I agree to receive communications and accept the <button type="button" className="text-primary font-bold">Terms of Service</button> and <button type="button" className="text-primary font-bold">Privacy Policy</button>.
                  </span>
               </label>
            </div>

            <Button className="w-full h-14 md:h-16 uppercase tracking-[0.4em] text-[10px] md:text-[11px] mt-6 shadow-xl group">
               Create Account
               <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          {/* Social Signups */}
          <div className="flex flex-col gap-6">
            <div className="relative flex items-center justify-center">
               <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
               </div>
               <div className="relative px-4 bg-[#FAF9F6] text-[9px] uppercase tracking-[0.4em] font-bold text-muted-foreground">
                  Or Join With
               </div>
            </div>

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
          </div>

          {/* Footer Link */}
          <div className="text-center mt-4">
             <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
               Already have an account? <Link href="/login" className="text-primary font-bold border-b border-primary/20 hover:border-primary transition-all">Log In</Link>
             </p>
          </div>

          <div className="flex items-center justify-center gap-2 mt-4">
             <Sparkles size={14} className="text-accent" />
             <p className="text-[9px] uppercase tracking-[0.5em] font-bold text-accent">Exclusive Member Benefits</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
