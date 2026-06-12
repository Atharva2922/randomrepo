"use client";

import React from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";

const PRODUCTS = [
  {
    id: "1",
    name: "Maroon Silk Zardosi Lehenga",
    price: "₹1,45,000",
    category: "Bridal",
    image: "/images/hero.png",
    isNew: true
  },
  {
    id: "2",
    name: "Antique Gold Handcrafted Saree",
    price: "₹85,000",
    category: "Sarees",
    image: "/images/craft.png"
  },
  {
    id: "3",
    name: "Beige Silk Heritage Sherwani",
    price: "₹95,000",
    category: "Menswear",
    image: "/images/men.png",
    isNew: true
  },
  {
    id: "4",
    name: "Emerald Green Anarkali Suit",
    price: "₹65,000",
    category: "Suits",
    image: "/images/hero.png"
  }
];

export const FeaturedProducts = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#FDFCF8]">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">
              Trending Now
            </span>
            <h2 className="text-4xl md:text-6xl font-display text-primary leading-tight">
              Curated for your <br /> <span className="italic font-light">special moments</span>
            </h2>
          </div>
          <Button variant="outline" className="hidden md:flex">
            View All Collection
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        <div className="mt-12 md:hidden flex justify-center">
          <Button variant="outline" className="w-full">
            View All Collection
          </Button>
        </div>
      </div>
    </section>
  );
};
