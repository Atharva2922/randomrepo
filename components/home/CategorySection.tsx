"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const CATEGORIES = [
  {
    title: "The Bridal Edit",
    subtitle: "Timeless Silhouettes",
    image: "/images/hero.png", // Using hero for now as bridal
    link: "/bridal",
    span: "md:col-span-2"
  },
  {
    title: "The Craft",
    subtitle: "Artisanal Embroidery",
    image: "/images/craft.png",
    link: "/handcrafted",
    span: "md:col-span-1"
  },
  {
    title: "Menswear",
    subtitle: "Royal Heritage",
    image: "/images/men.png",
    link: "/men",
    span: "md:col-span-1"
  },
  {
    title: "Ready to Wear",
    subtitle: "Modern Indian",
    image: "/images/craft.png", // Reusing craft
    link: "/ready-to-wear",
    span: "md:col-span-2"
  }
];

export const CategorySection = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-background">
      <div className="max-w-[1800px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">
            Discover
          </span>
          <h2 className="text-4xl md:text-6xl font-display text-primary">Explore Collections</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cat.span}
            >
              <Link href={cat.link} className="group block relative aspect-[16/9] overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-6">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-medium mb-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {cat.subtitle}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-display tracking-wide mb-6">
                    {cat.title}
                  </h3>
                  <div className="w-12 h-[1px] bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
