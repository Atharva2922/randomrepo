"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen w-full overflow-hidden flex flex-col justify-center">
      {/* Background Image with Parallax Effect */}
      <motion.div 
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/men-hero.png"
          alt="Mangesh Mahadev Menswear Collection"
          fill
          priority
          className="object-cover object-top md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60 z-[1]" />
        
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center text-center px-6 pt-24 md:pt-44">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="max-w-6xl"
        >
          <span className="text-white text-xs md:text-sm uppercase tracking-[0.6em] font-bold mb-6 md:mb-8 block drop-shadow-2xl">
            Heritage Menswear 2024
          </span>
          <h1 className="text-white text-4xl sm:text-5xl md:text-9xl xl:text-[11rem] font-display leading-[1.1] md:leading-[0.85] mb-8 md:mb-12 drop-shadow-2xl uppercase">
            The Modern <br /> 
            <span className="italic font-light text-white/95">Groom</span>
          </h1>
          <p className="text-white/90 text-[11px] md:text-2xl font-light tracking-[0.1em] max-w-3xl mx-auto mb-10 md:mb-16 leading-relaxed drop-shadow-xl">
            Modern heritage reimagined for the contemporary gentleman. <br className="hidden md:block" /> Discover meticulously crafted sherwanis from the heart of Jaipur.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Button variant="accent" size="lg" className="w-full md:min-w-[220px] h-14 md:h-16 text-[10px] md:text-sm">
              Shop Sherwanis
            </Button>
            <Button variant="outline" size="lg" className="w-full md:min-w-[220px] h-14 md:h-16 text-[10px] md:text-sm border-white text-white hover:bg-white hover:text-primary">
              The Bandhgala Edit
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-white/60 text-[9px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-12 bg-white/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
};
