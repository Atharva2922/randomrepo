"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export const Testimonials = () => {
  return (
    <section className="bg-muted/20 section-padding">
      <div className="container-luxury max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-12 block">Voices of Elegance</span>
          <p className="text-2xl md:text-4xl font-serif italic text-primary leading-relaxed mb-12">
            "The fit was impeccable, and the craftsmanship on the bandhgala was unlike anything I've seen before. It truly made my wedding day special."
          </p>
          <div className="w-12 h-[1px] bg-accent mx-auto mb-6" />
          <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-primary">Arjun Khanna</h4>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-2">Groom, Udaipur 2023</p>
        </motion.div>
      </div>
    </section>
  );
};

export const InstagramGallery = () => {
  return (
    <section className="bg-background section-padding">
      <div className="container-luxury">
        <div className="flex justify-between items-end mb-16">
           <h2 className="text-3xl font-display uppercase tracking-widest text-primary">#MangeshMahadevMen</h2>
           <button className="text-xs uppercase tracking-[0.2em] font-bold border-b border-primary pb-1">Follow Us</button>
        </div>
        
        <div className="columns-2 md:columns-4 gap-4 space-y-4">
           {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
             <motion.div 
               key={i}
               whileHover={{ y: -10 }}
               className="relative overflow-hidden group bg-muted break-inside-avoid"
             >
                <Image 
                  src={i % 2 === 0 ? "/images/men-hero.png" : "/images/men-celebrity.png"} 
                  alt="Social feed" 
                  width={500} 
                  height={i % 3 === 0 ? 700 : 500} 
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <span className="text-white text-xs uppercase tracking-[0.2em]">View Post</span>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};
