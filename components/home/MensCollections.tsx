"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const COLLECTIONS = [
  {
    title: "Rewild'26 Couture",
    subtitle: "Nature-Inspired Luxury",
    image: "/images/men-hero.png",
    link: "/shop/couture",
    size: "large"
  },
  {
    title: "The Pichhwai Edit",
    subtitle: "Hand-Painted Heritage",
    image: "/images/men-collections.png",
    link: "/shop/pichhwai",
    size: "medium"
  },
  {
    title: "Modern Heritage",
    subtitle: "Contemporary Classics",
    image: "/images/men-craft.png",
    link: "/shop/sherwanis",
    size: "medium"
  },
  {
    title: "Grassroot",
    subtitle: "Sustainable Craft",
    image: "/images/men-celebrity.png",
    link: "/shop/kurtas",
    size: "small"
  },
  {
    title: "Accessories",
    subtitle: "Quintessential Detail",
    image: "/images/men-hero.png",
    link: "/shop/accessories",
    size: "small"
  }
];

export const MensCollections = () => {
  return (
    <section className="bg-transparent section-padding overflow-hidden">
      <div className="container-luxury">
        <div className="text-center mb-20">
          <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">
            The Edit
          </span>
          <h2 className="text-5xl md:text-8xl font-display text-primary">Masterful Silhouettes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 min-h-[1000px] md:h-[1200px]">
          {/* Main Large Item */}
          <motion.div 
            whileHover={{ scale: 0.99 }}
            className="md:col-span-2 md:row-span-2 relative group overflow-hidden bg-muted"
          >
            <Image src={COLLECTIONS[0].image} alt={COLLECTIONS[0].title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute inset-0 flex flex-col justify-end p-12 text-white">
              <span className="text-xs uppercase tracking-[0.3em] mb-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-500">{COLLECTIONS[0].subtitle}</span>
              <h3 className="text-5xl font-display mb-8">{COLLECTIONS[0].title}</h3>
              <Link href={COLLECTIONS[0].link} className="text-xs uppercase tracking-[0.3em] font-bold border-b border-white w-fit pb-1">Explore Collection</Link>
            </div>
          </motion.div>

          {/* Medium Item 1 */}
          <motion.div 
            whileHover={{ scale: 0.99 }}
            className="md:col-span-2 md:row-span-1 relative group overflow-hidden bg-muted"
          >
            <Image src={COLLECTIONS[1].image} alt={COLLECTIONS[1].title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute inset-0 flex flex-col justify-end p-10 text-white">
              <h3 className="text-3xl font-display mb-4">{COLLECTIONS[1].title}</h3>
              <Link href={COLLECTIONS[1].link} className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-white w-fit">Discover</Link>
            </div>
          </motion.div>

          {/* Small Items */}
          <motion.div 
            whileHover={{ scale: 0.99 }}
            className="md:col-span-1 md:row-span-1 relative group overflow-hidden bg-muted"
          >
            <Image src={COLLECTIONS[2].image} alt={COLLECTIONS[2].title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
              <h3 className="text-xl font-display mb-4">{COLLECTIONS[2].title}</h3>
              <Link href={COLLECTIONS[2].link} className="text-[9px] uppercase tracking-[0.3em] font-bold border-b border-white w-fit">Shop Now</Link>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 0.99 }}
            className="md:col-span-1 md:row-span-1 relative group overflow-hidden bg-muted"
          >
            <Image src={COLLECTIONS[3].image} alt={COLLECTIONS[3].title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
              <h3 className="text-xl font-display mb-4">{COLLECTIONS[3].title}</h3>
              <Link href={COLLECTIONS[3].link} className="text-[9px] uppercase tracking-[0.3em] font-bold border-b border-white w-fit">Discover</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
