"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export const CampaignBanner = () => {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      <Image
        src="/images/men-hero.png"
        alt="Mangesh Mahadev Seasonal Campaign"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/30" />
      
      <div className="absolute inset-0 flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="max-w-5xl"
        >
          <span className="text-white/80 text-xs uppercase tracking-[0.6em] mb-8 block">Winter Festive 2024</span>
          <h2 className="text-6xl md:text-9xl font-display text-white mb-12 drop-shadow-2xl">
            Shadows of <br /> <span className="italic font-light">Heritage</span>
          </h2>
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
            Explore the Campaign
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export const InspirationGrid = () => {
  return (
    <section className="bg-background section-padding">
      <div className="container-luxury">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
             <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">Celebrity Style</span>
             <h2 className="text-4xl md:text-7xl font-display text-primary leading-tight">Groomed to <br /> <span className="italic font-light">Perfection</span></h2>
          </div>
           <p className="text-muted-foreground text-lg font-light max-w-sm">Discover how icons of style wear Mangesh Mahadev for their most memorable moments.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
           <div className="md:col-span-2 aspect-[4/5] relative overflow-hidden group">
              <Image src="/images/men-celebrity.png" alt="Inspiration" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
           </div>
           <div className="md:col-span-1 aspect-[4/5] relative overflow-hidden group translate-y-12">
              <Image src="/images/men-hero.png" alt="Inspiration" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
           </div>
           <div className="md:col-span-1 aspect-[4/5] relative overflow-hidden group">
              <Image src="/images/men-craft.png" alt="Inspiration" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
           </div>
           <div className="md:col-span-1 aspect-[4/5] relative overflow-hidden group -translate-y-12 md:translate-y-0">
              <Image src="/images/men-collections.png" alt="Inspiration" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
           </div>
        </div>
      </div>
    </section>
  );
};
