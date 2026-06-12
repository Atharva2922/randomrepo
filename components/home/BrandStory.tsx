"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export const BrandStory = () => {
  return (
    <section className="bg-transparent section-padding overflow-hidden">
      <div className="container-luxury relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Image Side */}
          <motion.div 
            initial={{ opacity: 0.1, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] relative overflow-hidden">
              <Image
                src="/images/men-craft.png"
                alt="Handcrafted Embroidery"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-2/3 aspect-square bg-muted p-4 hidden md:block">
              <div className="relative w-full h-full">
                <Image
                  src="/images/men-hero.png"
                  alt="Men's Luxury Sherwani"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Content Side */}
          <motion.div
            initial={{ opacity: 0.1, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <span className="text-accent text-xs uppercase tracking-[0.5em] font-bold">
              Purpose & Provenance
            </span>
            <h2 className="text-5xl md:text-7xl font-display text-primary leading-tight">
              A Legacy of <br /> 
              <span className="italic font-light text-accent">Jaipur Heritage</span>
            </h2>
            <div className="w-20 h-[1px] bg-accent" />
            <p className="text-muted-foreground text-lg font-light leading-relaxed tracking-wide max-w-xl">
              Inspired by the architecture and artisanal traditions of Rajasthan, Mangesh Mahadev Menswear brings together centuries-old techniques with modern precision. Each piece is a conversation with history.
            </p>
            <p className="text-muted-foreground text-lg font-light leading-relaxed tracking-wide max-w-xl">
              Our commitment to ethical luxury and sustainable craftsmanship ensures that every selection you make supports the local artisans of the Aravalli hills.
            </p>
            <div className="mt-8">
              <button className="group flex items-center gap-4 text-primary uppercase text-xs tracking-[0.3em] font-bold">
                Learn About Our Heritage
                <span className="w-8 h-[1px] bg-primary group-hover:w-16 transition-all duration-300" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
