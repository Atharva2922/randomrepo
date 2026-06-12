"use client";

import React from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import { motion } from "framer-motion";

const MENS_PRODUCTS = [
  {
    id: "m1",
    name: "Midnight Emerald Sherwani",
    price: "₹1,85,000",
    category: "Sherwanis",
    image: "/images/men-hero.png",
    isNew: true
  },
  {
    id: "m2",
    name: "Ivory Silk Bandhgala",
    price: "₹1,25,000",
    category: "Bandhgalas",
    image: "/images/men-collections.png",
    isNew: true
  },
  {
    id: "m3",
    name: "Antique Gold Nehru Jacket",
    price: "₹45,000",
    category: "Nehru Jackets",
    image: "/images/men-craft.png"
  },
  {
    id: "m4",
    name: "Classic Silk Kurta Set",
    price: "₹35,000",
    category: "Kurtas",
    image: "/images/men-celebrity.png"
  }
];

export const NewArrivals = () => {
  return (
    <section className="bg-transparent section-padding overflow-hidden">
      <div className="container-luxury">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
             <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">Just In</span>
             <h2 className="text-4xl md:text-7xl font-display text-primary leading-tight">New <br /> <span className="italic font-light">Heritage</span></h2>
          </div>
          <button className="text-xs uppercase tracking-[0.3em] font-bold border-b border-primary pb-1">View All New Arrivals</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENS_PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
