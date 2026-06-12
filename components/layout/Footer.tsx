"use client";

import React from "react";
import Link from "next/link";
import { Camera, Globe, Video, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-secondary text-background pt-32 pb-16 relative overflow-hidden">
      {/* Mandala Background Texture */}
      <div className="absolute inset-0 mandala-texture opacity-[0.03] mix-blend-overlay" />
      <div className="container-luxury">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-display uppercase tracking-widest text-accent">Mangesh Mahadev</h2>
            <p className="text-muted/70 text-sm leading-relaxed max-w-xs font-light">
              Mangesh Mahadev Menswear is a tribute to the craftsmanship of India. From handcrafted sherwanis to contemporary bandhgalas, we celebrate heritage in every stitch.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-accent transition-colors"><Camera size={20} strokeWidth={1.5} /></a>
              <a href="#" className="hover:text-accent transition-colors"><Globe size={20} strokeWidth={1.5} /></a>
              <a href="#" className="hover:text-accent transition-colors"><Video size={20} strokeWidth={1.5} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h3 className="text-sm uppercase tracking-[0.2em] font-medium text-accent">Customer Care</h3>
            <div className="flex flex-col gap-3">
              {["Track Your Order", "Returns & Exchanges", "Shipping Policy", "Size Guide", "FAQs", "Contact Us"].map((link) => (
                <Link key={link} href="#" className="text-xs uppercase tracking-widest text-muted/60 hover:text-accent transition-colors">
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-6">
            <h3 className="text-sm uppercase tracking-[0.2em] font-medium text-accent">Shop</h3>
            <div className="flex flex-col gap-3">
              {["New Arrivals", "Sherwanis", "Bandhgalas", "Kurtas", "Nehru Jackets", "Accessories"].map((link) => (
                <Link key={link} href="#" className="text-xs uppercase tracking-widest text-muted/60 hover:text-accent transition-colors">
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h3 className="text-sm uppercase tracking-[0.2em] font-medium text-accent">Newsletter</h3>
            <p className="text-xs text-muted/60 tracking-wider">Join our inner circle for exclusive previews and updates.</p>
            <form className="flex flex-col gap-4">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="EMAIL ADDRESS" 
                  className="w-full bg-transparent border-b border-muted/30 py-3 text-xs tracking-widest focus:outline-none focus:border-accent transition-colors uppercase"
                />
                <button type="submit" className="absolute right-0 bottom-3 text-accent hover:text-white transition-colors">
                  JOIN
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="border-t border-muted/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted/40 font-light">
            © 2024 Mangesh Mahadev. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-muted/40 font-light">
            <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
