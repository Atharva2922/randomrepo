"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  MapPin, 
  Plus, 
  Tag, 
  AlertCircle,
  Clock,
  ArrowRight,
  ChevronDown,
  ShoppingBag
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

const STEPS = ["Shipping", "Delivery", "Payment", "Review"];

const SAVED_ADDRESSES = [
  {
    id: "1",
    label: "Home",
    name: "Vikram Malhotra",
    address: "A-402, Lodha Altamount, Altamount Road",
    city: "Mumbai",
    state: "Maharashtra",
    zipCode: "400026",
    phone: "+91 98200 12345",
    email: "v.malhotra@luxury.in"
  },
  {
    id: "2",
    label: "Office",
    name: "Vikram Malhotra",
    address: "One BKC, G Block, Bandra Kurla Complex",
    city: "Mumbai",
    state: "Maharashtra",
    zipCode: "400051",
    phone: "+91 98200 12345",
    email: "v.malhotra@work.in"
  }
];

const VALID_COUPONS: Record<string, number> = {
  "HERITAGE10": 0.10,
  "WELCOME15": 0.15,
  "ROYALTY": 2500
};

export default function CheckoutPage() {
  const { cartItems, subtotal, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState(0);
  const [isValidating, setIsValidating] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showMobileSummary, setShowMobileSummary] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    phone: "",
    deliveryMethod: "standard",
    paymentMethod: "card",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{code: string, discount: number} | null>(null);
  const [couponError, setCouponError] = useState("");

  const shippingPrice = formData.deliveryMethod === "standard" ? 0 : (formData.deliveryMethod === "express" ? 2500 : 5000);
  const tax = subtotal * 0.12;
  
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discount < 1) {
      discountAmount = subtotal * appliedCoupon.discount;
    } else {
      discountAmount = appliedCoupon.discount;
    }
  }

  const total = subtotal + shippingPrice + tax - discountAmount;

  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 0) {
      if (!formData.email) newErrors.email = "Email is required";
      if (!formData.firstName) newErrors.firstName = "First name is required";
      if (!formData.lastName) newErrors.lastName = "Last name is required";
      if (!formData.address) newErrors.address = "Address is required";
      if (!formData.city) newErrors.city = "City is required";
      if (!formData.zipCode) newErrors.zipCode = "Zip code is required";
    }

    if (currentStep === 2 && formData.paymentMethod === "card") {
      const pureCardNumber = formData.cardNumber.replace(/\s/g, '');
      if (!pureCardNumber || pureCardNumber.length < 16) newErrors.cardNumber = "Invalid card number";
      if (!formData.expiryDate) newErrors.expiryDate = "Expiry date required";
      if (!formData.cvv) newErrors.cvv = "CVV required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    setIsValidating(true);
    if (validateStep()) {
      if (currentStep < STEPS.length - 1) {
        setCurrentStep(prev => prev + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleApplyCoupon = () => {
    const upperCoupon = couponCode.toUpperCase();
    if (VALID_COUPONS[upperCoupon]) {
      setAppliedCoupon({
        code: upperCoupon,
        discount: VALID_COUPONS[upperCoupon]
      });
      setCouponError("");
      toast.success("Promotional code applied successfully");
    } else {
      setCouponError("Invalid promotional code");
      setAppliedCoupon(null);
      toast.error("Invalid promotional code");
    }
  };

  const autofillAddress = (address: typeof SAVED_ADDRESSES[0]) => {
    const [firstName, ...lastNames] = address.name.split(" ");
    setFormData({
      ...formData,
      email: address.email,
      firstName: firstName,
      lastName: lastNames.join(" "),
      address: address.address,
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      phone: address.phone
    });
    toast.success(`${address.label} address populated`);
  };

  const handlePlaceOrder = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment gateway processing
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    toast.success("Payment authorized. Finalizing order...");
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    clearCart();
    window.location.href = "/checkout/success";
  };

  // Card formatting
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').substring(0, 16);
    const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    setFormData({...formData, cardNumber: formatted});
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-32 pb-24 font-sans text-primary">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Mobile Header & Collapsible Summary */}
        <div className="lg:hidden mb-8 border border-border bg-white shadow-sm overflow-hidden">
            <div className="p-4 flex justify-between items-center bg-muted/20">
                <Link href="/">
                   <h1 className="text-lg font-display tracking-[0.2em] uppercase">Mangesh Mahadev</h1>
                </Link>
                <button 
                  onClick={() => setShowMobileSummary(!showMobileSummary)}
                  className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-accent"
                >
                  Summary <ChevronDown size={14} className={cn("transition-transform", showMobileSummary && "rotate-180")} />
                </button>
            </div>
            
            <AnimatePresence>
              {showMobileSummary && (
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  className="border-t border-border p-6 bg-white"
                >
                  <div className="flex flex-col gap-4">
                     {cartItems.map((item) => (
                       <div key={item.id} className="flex justify-between items-center">
                          <span className="text-[10px] text-muted-foreground uppercase">{item.name} x {item.quantity}</span>
                          <span className="text-[10px] font-bold">?{item.price.toLocaleString()}</span>
                       </div>
                     ))}
                     <div className="h-[1px] bg-border my-2" />
                     <div className="flex justify-between items-center text-xs font-bold text-primary">
                        <span>Total Payable</span>
                        <span>?{total.toLocaleString()}</span>
                     </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main Checkout Area */}
          <div className="flex-1">
            {/* Desktop Brand Header */}
            <div className="hidden lg:block mb-12">
               <Link href="/">
                  <h1 className="text-3xl font-display tracking-[0.3em] uppercase text-primary mb-12">Mangesh Mahadev</h1>
               </Link>
               
               {/* Elegant Progress Indicator */}
               <div className="relative flex items-center justify-between max-w-2xl">
                  {/* Progress Line Background */}
                  <div className="absolute top-4 left-0 w-full h-[1px] bg-border -z-10" />
                  {/* Active Progress Line */}
                  <motion.div 
                    className="absolute top-4 left-0 h-[1px] bg-primary -z-10"
                    initial={{ width: "0%" }}
                    animate={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />

                  {STEPS.map((step, idx) => (
                    <button 
                      key={step} 
                      onClick={() => idx < currentStep && setCurrentStep(idx)}
                      disabled={idx > currentStep}
                      className="flex flex-col items-center gap-3 group disabled:cursor-not-allowed"
                    >
                      <div className={cn(
                        "w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-medium transition-all duration-500 border",
                        currentStep === idx ? "bg-primary text-background border-primary scale-110 shadow-lg" : 
                        currentStep > idx ? "bg-white text-primary border-primary" : "bg-white text-muted-foreground border-border"
                      )}>
                        {currentStep > idx ? <Check size={16} /> : idx + 1}
                      </div>
                      <span className={cn(
                        "text-[10px] uppercase tracking-[0.2em] font-medium transition-colors duration-500",
                        currentStep === idx ? "text-primary font-bold" : "text-muted-foreground"
                      )}>{step}</span>
                    </button>
                  ))}
               </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="mt-8 lg:mt-0"
              >
                {/* Step 1: Shipping */}
                {currentStep === 0 && (
                  <div className="flex flex-col gap-10">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
                      <div>
                        <h2 className="text-3xl font-display uppercase tracking-widest text-primary mb-2">Shipping Information</h2>
                        <p className="text-xs text-muted-foreground font-light tracking-wide">Enter your delivery details below</p>
                      </div>
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                        Have an account? <Link href="/login" className="text-primary border-b border-primary/30 hover:border-primary font-bold transition-all">Log in for faster checkout</Link>
                      </p>
                    </div>

                    {/* Saved Addresses Section */}
                    <div className="flex flex-col gap-4">
                       <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-2">
                         <MapPin size={12} className="text-accent" />
                         Saved Addresses
                       </h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {SAVED_ADDRESSES.map((addr) => (
                            <button
                              key={addr.id}
                              onClick={() => autofillAddress(addr)}
                              className="text-left p-5 border border-border bg-white hover:border-primary transition-all duration-300 group relative"
                            >
                              <div className="flex justify-between items-start mb-2">
                                <span className="text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 bg-muted rounded-full">{addr.label}</span>
                                <Plus size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                              </div>
                              <p className="text-[11px] font-bold mb-1 uppercase tracking-wider">{addr.name}</p>
                              <p className="text-[10px] text-muted-foreground font-light leading-relaxed line-clamp-1">{addr.address}</p>
                              <p className="text-[10px] text-muted-foreground font-light uppercase tracking-tighter">{addr.city}, {addr.zipCode}</p>
                            </button>
                          ))}
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Contact Email</label>
                        <input 
                          type="email" 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className={cn(
                            "bg-transparent border-b py-3 text-sm focus:outline-none transition-colors",
                            errors.email ? "border-red-400 focus:border-red-500" : "border-border focus:border-primary"
                          )}
                          placeholder="v.malhotra@luxury.in"
                        />
                        {errors.email && <span className="text-[9px] text-red-500 font-bold uppercase tracking-widest flex items-center gap-1"><AlertCircle size={10} /> {errors.email}</span>}
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">First Name</label>
                        <input 
                          type="text" 
                          value={formData.firstName}
                          onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                          className={cn(
                            "bg-transparent border-b py-3 text-sm focus:outline-none transition-colors",
                            errors.firstName ? "border-red-400 focus:border-red-500" : "border-border focus:border-primary"
                          )}
                        />
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Last Name</label>
                        <input 
                          type="text" 
                          value={formData.lastName}
                          onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                          className={cn(
                            "bg-transparent border-b py-3 text-sm focus:outline-none transition-colors",
                            errors.lastName ? "border-red-400 focus:border-red-500" : "border-border focus:border-primary"
                          )}
                        />
                      </div>

                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Shipping Address</label>
                        <input 
                          type="text" 
                          value={formData.address}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                          className={cn(
                            "bg-transparent border-b py-3 text-sm focus:outline-none transition-colors",
                            errors.address ? "border-red-400 focus:border-red-500" : "border-border focus:border-primary"
                          )}
                          placeholder="Street name, landmark, apartment"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">City</label>
                        <input 
                          type="text" 
                          value={formData.city}
                          onChange={(e) => setFormData({...formData, city: e.target.value})}
                          className={cn(
                            "bg-transparent border-b py-3 text-sm focus:outline-none transition-colors",
                            errors.city ? "border-red-400 focus:border-red-500" : "border-border focus:border-primary"
                          )}
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Zip / Postal Code</label>
                        <input 
                          type="text" 
                          value={formData.zipCode}
                          onChange={(e) => setFormData({...formData, zipCode: e.target.value})}
                          className={cn(
                            "bg-transparent border-b py-3 text-sm focus:outline-none transition-colors",
                            errors.zipCode ? "border-red-400 focus:border-red-500" : "border-border focus:border-primary"
                          )}
                        />
                      </div>

                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Phone Number (International format)</label>
                        <input 
                          type="tel" 
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="bg-transparent border-b border-border py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                          placeholder="+91"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-8">
                       <Button onClick={handleNext} className="w-full md:w-80 h-16 uppercase tracking-[0.4em] text-[11px] group">
                         Proceed to Delivery 
                         <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                       </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Delivery */}
                {currentStep === 1 && (
                  <div className="flex flex-col gap-10">
                    <div>
                      <h2 className="text-3xl font-display uppercase tracking-widest text-primary mb-2">Delivery Experience</h2>
                      <p className="text-xs text-muted-foreground font-light tracking-wide">Select how you would like to receive your heritage pieces</p>
                    </div>

                    <div className="flex flex-col gap-5">
                      {[
                        { id: "standard", name: "Heritage Shipping", time: "7-12 Business Days", price: "Complimentary", icon: <Truck size={20} /> },
                        { id: "express", name: "Premium Express", time: "3-5 Business Days", price: "?2,500", icon: <Clock size={20} /> },
                        { id: "priority", name: "White Glove Delivery", time: "Within 48 Hours", price: "?5,000", icon: <ShieldCheck size={20} /> }
                      ].map(method => (
                        <div 
                          key={method.id}
                          onClick={() => setFormData({...formData, deliveryMethod: method.id})}
                          className={cn(
                            "p-8 border cursor-pointer transition-all duration-500 flex items-center justify-between relative overflow-hidden group",
                            formData.deliveryMethod === method.id ? "border-primary bg-white shadow-xl" : "border-border bg-white/50 hover:border-primary/40"
                          )}
                        >
                          {formData.deliveryMethod === method.id && (
                            <motion.div 
                              layoutId="delivery-active" 
                              className="absolute left-0 top-0 w-1 h-full bg-primary" 
                            />
                          )}
                          <div className="flex items-center gap-6">
                            <div className={cn(
                              "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                              formData.deliveryMethod === method.id ? "bg-primary text-background" : "bg-muted text-muted-foreground"
                            )}>
                              {method.icon}
                            </div>
                            <div>
                              <p className="text-sm uppercase tracking-[0.2em] font-bold text-primary mb-1">{method.name}</p>
                              <p className="text-[10px] text-muted-foreground tracking-[0.1em] font-light">{method.time}</p>
                            </div>
                          </div>
                          <div className="text-right">
                             <span className="text-xs font-bold text-primary block">{method.price}</span>
                             {method.id === 'priority' && <span className="text-[8px] uppercase tracking-widest text-accent font-bold">Recommended for Mumbai</span>}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-border">
                       <button onClick={handleBack} className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground hover:text-primary transition-all group">
                          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                          Back to Shipping
                       </button>
                       <Button onClick={handleNext} className="w-full md:w-80 h-16 uppercase tracking-[0.4em] text-[11px] group">
                         Payment Methods
                         <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                       </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Payment */}
                {currentStep === 2 && (
                  <div className="flex flex-col gap-10">
                    <div>
                      <h2 className="text-3xl font-display uppercase tracking-widest text-primary mb-2">Secure Payment</h2>
                      <p className="text-xs text-muted-foreground font-light tracking-wide">All transactions are encrypted and secure</p>
                    </div>
                    
                    <div className="bg-white border border-border shadow-sm overflow-hidden">
                       <div className="flex border-b border-border">
                          {[
                            { id: "card", label: "Credit / Debit Card", icon: <CreditCard size={18} /> },
                            { id: "upi", label: "UPI / Digital", icon: <div className="text-xs font-black italic">UPI</div> },
                            { id: "bank", label: "Net Banking", icon: <ShieldCheck size={18} /> }
                          ].map(pm => (
                            <button 
                              key={pm.id}
                              onClick={() => setFormData({...formData, paymentMethod: pm.id})}
                              className={cn(
                                "flex-1 flex flex-col items-center gap-3 py-6 px-4 transition-all duration-300 border-r last:border-r-0",
                                formData.paymentMethod === pm.id ? "bg-muted/30 border-b-2 border-b-primary" : "text-muted-foreground hover:text-primary"
                              )}
                            >
                               {pm.icon}
                               <span className="text-[9px] uppercase tracking-widest font-bold">{pm.label}</span>
                            </button>
                          ))}
                       </div>

                       <div className="p-10">
                          <AnimatePresence mode="wait">
                            {formData.paymentMethod === "card" && (
                              <motion.div 
                                key="card-form"
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="flex flex-col gap-8 max-w-lg mx-auto"
                              >
                                <div className="flex flex-col gap-3">
                                  <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Card Number</label>
                                  <div className="relative">
                                    <input 
                                      type="text" 
                                      value={formData.cardNumber}
                                      onChange={handleCardNumberChange}
                                      className={cn(
                                        "w-full bg-muted/20 border-b border-border p-4 text-sm font-medium tracking-[0.2em] focus:outline-none focus:border-primary transition-all",
                                        errors.cardNumber && "border-red-400"
                                      )}
                                      placeholder="0000 0000 0000 0000"
                                    />
                                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/50" size={18} />
                                  </div>
                                  {errors.cardNumber && <span className="text-[9px] text-red-500 font-bold uppercase tracking-widest">{errors.cardNumber}</span>}
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                  <div className="flex flex-col gap-3">
                                    <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">Expiry Date</label>
                                    <input 
                                      type="text" 
                                      value={formData.expiryDate}
                                      onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                                      className={cn(
                                        "w-full bg-muted/20 border-b border-border p-4 text-sm focus:outline-none focus:border-primary transition-all",
                                        errors.expiryDate && "border-red-400"
                                      )}
                                      placeholder="MM/YY"
                                    />
                                  </div>
                                  <div className="flex flex-col gap-3">
                                    <label className="text-[9px] uppercase tracking-widest font-bold text-muted-foreground">CVV</label>
                                    <div className="relative">
                                      <input 
                                        type="password" 
                                        value={formData.cvv}
                                        onChange={(e) => setFormData({...formData, cvv: e.target.value})}
                                        className={cn(
                                          "w-full bg-muted/20 border-b border-border p-4 text-sm focus:outline-none focus:border-primary transition-all",
                                          errors.cvv && "border-red-400"
                                        )}
                                        placeholder="***"
                                        maxLength={3}
                                      />
                                      <ShieldCheck className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/50" size={18} />
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-3 p-4 bg-[#FAF9F6] border border-border">
                                   <ShieldCheck size={16} className="text-accent" />
                                   <p className="text-[9px] uppercase tracking-widest text-muted-foreground leading-relaxed">
                                     Your card details are protected by 256-bit SSL encryption.
                                   </p>
                                </div>
                              </motion.div>
                            )}

                            {formData.paymentMethod === "upi" && (
                              <motion.div 
                                key="upi-form"
                                initial={{ opacity: 0, x: 10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="flex flex-col items-center gap-8 py-4 text-center"
                              >
                                 <div className="w-48 h-48 p-4 bg-white border border-border shadow-inner flex flex-col items-center justify-center gap-4 relative">
                                    <div className="absolute inset-0 border-2 border-primary/10 m-2 pointer-events-none" />
                                    <div className="w-full h-full bg-muted/20 flex items-center justify-center relative">
                                       <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary/20">
                                          <path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h6v6h-6zM10 3h4M10 6h4M10 9h4M3 10v4M6 10v4M9 10v4M10 10h4v4h-4zM15 10h6M15 13h6M10 15v6M13 15v6M18 10v2M21 10v2M18 13v2M21 13v2" />
                                       </svg>
                                       <span className="absolute text-[8px] uppercase tracking-widest font-bold text-primary/40">Secure QR Code</span>
                                    </div>
                                 </div>
                                 <div className="max-w-xs">
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] mb-2">Scan to Pay</p>
                                    <p className="text-[10px] text-muted-foreground leading-relaxed">
                                       Open your UPI app (GPay, PhonePe, Paytm) and scan the code above to authorize the payment of <span className="text-primary font-bold">?{total.toLocaleString()}</span>.
                                    </p>
                                 </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                       </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-border">
                       <button onClick={handleBack} className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground hover:text-primary transition-all group">
                          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                          Delivery Options
                       </button>
                       <Button onClick={handleNext} className="w-full md:w-80 h-16 uppercase tracking-[0.4em] text-[11px] group">
                         Review My Order
                         <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                       </Button>
                    </div>
                  </div>
                )}

                {/* Step 4: Review */}
                {currentStep === 3 && (
                  <div className="flex flex-col gap-10">
                    <div>
                      <h2 className="text-3xl font-display uppercase tracking-widest text-primary mb-2">Final Review</h2>
                      <p className="text-xs text-muted-foreground font-light tracking-wide">Please confirm your order details before completion</p>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-6">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="bg-white p-8 border border-border shadow-sm flex flex-col gap-6 group hover:border-primary transition-colors">
                             <div className="flex justify-between items-center border-b border-border pb-4">
                                <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-2">
                                   <MapPin size={12} className="text-accent" />
                                   Shipping Address
                                </h3>
                                <button onClick={() => setCurrentStep(0)} className="text-[9px] uppercase tracking-widest text-primary font-bold border-b border-primary/20 hover:border-primary transition-all">Edit</button>
                             </div>
                             <div className="text-[11px] font-light text-muted-foreground leading-relaxed">
                                <p className="font-bold text-primary text-xs uppercase tracking-wider mb-2">{formData.firstName} {formData.lastName}</p>
                                <p className="mb-1">{formData.address}</p>
                                <p className="mb-1">{formData.city}, {formData.state} {formData.zipCode}</p>
                                <p className="mb-1">India</p>
                                <p className="mt-4 font-medium text-primary/80">{formData.phone}</p>
                             </div>
                          </div>

                          <div className="bg-white p-8 border border-border shadow-sm flex flex-col gap-6 group hover:border-primary transition-colors">
                             <div className="flex justify-between items-center border-b border-border pb-4">
                                <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-2">
                                   <CreditCard size={12} className="text-accent" />
                                   Payment Details
                                </h3>
                                <button onClick={() => setCurrentStep(2)} className="text-[9px] uppercase tracking-widest text-primary font-bold border-b border-primary/20 hover:border-primary transition-all">Edit</button>
                             </div>
                             <div className="flex items-center gap-5">
                                <div className="w-12 h-8 bg-muted rounded flex items-center justify-center">
                                   <CreditCard size={18} className="text-muted-foreground" />
                                </div>
                                <div>
                                   <p className="text-[11px] font-bold text-primary uppercase tracking-widest mb-1">
                                      {formData.paymentMethod === 'card' ? 'Visa  4242' : 'UPI Payment'}
                                   </p>
                                   <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-light">
                                      Billing same as shipping
                                   </p>
                                </div>
                             </div>
                          </div>
                       </div>

                       <div className="bg-white p-8 border border-border shadow-sm flex flex-col gap-6 group hover:border-primary transition-colors">
                          <div className="flex justify-between items-center border-b border-border pb-4">
                             <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-2">
                                <Truck size={12} className="text-accent" />
                                Delivery Strategy
                             </h3>
                             <button onClick={() => setCurrentStep(1)} className="text-[9px] uppercase tracking-widest text-primary font-bold border-b border-primary/20 hover:border-primary transition-all">Edit</button>
                          </div>
                          <div className="flex items-center gap-5">
                             <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                                <Truck size={20} className="text-muted-foreground" />
                             </div>
                             <div>
                                <p className="text-[11px] font-bold text-primary uppercase tracking-widest mb-1">
                                   {formData.deliveryMethod === 'standard' ? 'Heritage Shipping' : 
                                    formData.deliveryMethod === 'express' ? 'Premium Express' : 'White Glove Delivery'}
                                </p>
                                <p className="text-[10px] text-muted-foreground tracking-widest uppercase font-light">
                                   Estimated Arrival: {formData.deliveryMethod === 'standard' ? '7-12 Days' : '3-5 Days'}
                                </p>
                             </div>
                          </div>
                       </div>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-border">
                       <button onClick={handleBack} className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground hover:text-primary transition-all group">
                          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                          Payment Details
                       </button>
                       <Button 
                         onClick={handlePlaceOrder}
                         disabled={isProcessing}
                         className="w-full md:w-80 h-20 uppercase tracking-[0.5em] text-[12px] shadow-2xl relative overflow-hidden group"
                       >
                          {isProcessing ? (
                            <div className="flex items-center gap-3">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              <span>Processing...</span>
                            </div>
                          ) : (
                            <>
                              <span className="relative z-10">Place My Order</span>
                              <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 opacity-20" />
                            </>
                          )}
                       </Button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sidebar: Order Summary */}
          <div className="w-full lg:w-[420px] flex flex-col gap-8">
             <div className="bg-white p-10 border border-border h-fit sticky top-40 shadow-sm">
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-xs font-display uppercase tracking-[0.3em] text-primary">Your Selection</h3>
                  <span className="text-[10px] text-muted-foreground font-light">{cartItems.length} Pieces</span>
                </div>
                
                <div className="flex flex-col gap-8 max-h-[400px] overflow-y-auto mb-10 pr-2 custom-scrollbar">
                   {cartItems.map((item) => (
                     <div key={`${item.id}-${item.size}`} className="flex gap-6 group">
                        <div className="relative w-20 h-24 bg-muted flex-shrink-0 overflow-hidden">
                           <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                           <h4 className="text-[10px] uppercase tracking-[0.15em] font-bold text-primary mb-2 leading-relaxed">{item.name}</h4>
                           <p className="text-[9px] text-muted-foreground uppercase tracking-widest mb-2 font-light">Qty: {item.quantity}  {item.size}</p>
                           <p className="text-[11px] font-medium tracking-wide">?{item.price.toLocaleString()}</p>
                        </div>
                     </div>
                   ))}
                </div>

                {/* Coupon Application */}
                <div className="mb-10 pt-8 border-t border-border">
                   <p className="text-[9px] uppercase tracking-[0.2em] font-bold mb-4 text-muted-foreground">Promotional Code</p>
                   <div className="flex gap-3">
                      <div className="relative flex-1">
                        <input 
                          type="text" 
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="ENTER CODE"
                          className={cn(
                            "w-full bg-muted/10 border border-border p-3 text-[10px] tracking-widest focus:outline-none focus:border-primary transition-all",
                            couponError && "border-red-300"
                          )}
                        />
                        {appliedCoupon && <Check size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600" />}
                      </div>
                      <button 
                        onClick={handleApplyCoupon}
                        className="px-6 py-3 bg-primary text-background text-[9px] uppercase tracking-[0.2em] font-bold hover:bg-primary/90 transition-all"
                      >
                         Apply
                      </button>
                   </div>
                   {couponError && <p className="text-[8px] text-red-500 font-bold uppercase tracking-widest mt-2">{couponError}</p>}
                   {appliedCoupon && <p className="text-[8px] text-green-600 font-bold uppercase tracking-widest mt-2">Coupon Applied: {appliedCoupon.code}</p>}
                </div>

                <div className="flex flex-col gap-4 py-8 border-t border-border">
                   <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-light">
                      <span>Subtotal</span>
                      <span className="text-primary font-medium">?{subtotal.toLocaleString()}</span>
                   </div>
                   
                   {discountAmount > 0 && (
                     <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-green-600 font-bold">
                        <span>Heritage Discount</span>
                        <span>-?{discountAmount.toLocaleString()}</span>
                     </div>
                   )}

                   <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-light">
                      <span>Shipping</span>
                      <span className="text-primary font-medium">{shippingPrice === 0 ? "Complimentary" : `?${shippingPrice.toLocaleString()}`}</span>
                   </div>
                   <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-light">
                      <span>Estimated Tax (12%)</span>
                      <span className="text-primary font-medium">?{tax.toLocaleString()}</span>
                   </div>
                </div>

                <div className="flex justify-between items-center pt-8 mb-8 border-t border-primary/10">
                   <span className="text-[11px] uppercase tracking-[0.4em] font-bold text-primary">Total Payable</span>
                   <span className="text-2xl font-display text-primary">?{total.toLocaleString()}</span>
                </div>

                <div className="flex flex-col gap-4">
                   <div className="flex items-center gap-3 p-4 bg-[#FAF9F6] border border-border border-dashed">
                      <ShieldCheck size={16} className="text-accent" />
                      <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-muted-foreground">Trusted Heritage Payments</span>
                   </div>
                </div>
             </div>

             <div className="px-6 text-center flex flex-col gap-3">
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest leading-relaxed">
                   Need assistance with your purchase?
                </p>
                <Link href="tel:+9102268004000" className="text-[11px] font-bold text-primary tracking-[0.2em] hover:text-accent transition-colors">
                   +91 22 6800 4000
                </Link>
                <div className="h-[1px] w-8 bg-border mx-auto" />
                <p className="text-[10px] text-muted-foreground font-light uppercase tracking-widest">
                   concierge@mangeshmahadev.com
                </p>
             </div>
          </div>
        </div>
      </div>
      
      {/* Footer Minimal */}
      <div className="mt-24 border-t border-border pt-12">
         <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex gap-8 text-[9px] uppercase tracking-widest text-muted-foreground font-medium">
               <button className="hover:text-primary transition-colors">Privacy Policy</button>
               <button className="hover:text-primary transition-colors">Terms of Service</button>
               <button className="hover:text-primary transition-colors">Shipping & Returns</button>
            </div>
            <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-light italic">
               Heritage Craftsmanship Since 1995
            </p>
         </div>
      </div>
    </div>
  );
}
