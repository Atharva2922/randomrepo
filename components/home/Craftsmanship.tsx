"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const stats = [
  { value: "1987", label: "Founded" },
  { value: "200+", label: "Master Artisans" },
  { value: "40+", label: "Years of Heritage" },
  { value: "100%", label: "Hand-Crafted" },
];

export const Craftsmanship = () => {
  return (
    <section className="relative bg-[#0d0d0d] section-padding overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-5">
        <Image
          src="/luxury_mandala_pattern.png"
          alt=""
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="container-luxury relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1 }}
          >
            <span className="text-[#c9a96e] text-[10px] uppercase tracking-[0.6em] font-bold mb-6 block">
              Heritage &amp; Craftsmanship
            </span>
            <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
              The Art of{" "}
              <span className="italic font-light text-[#c9a96e]">
                The Needle
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <div className="w-16 h-[1px] bg-[#c9a96e]" />
            <p className="text-white/60 text-lg font-light leading-relaxed tracking-wide">
              Every stitch is a testament to generations of dedication. Our
              master artisans from the workshops of Jaipur bring centuries of
              Zardozi, Kaamdani, and Gota Patti embroidery to every garment —
              transforming fabric into legacy.
            </p>
            <p className="text-white/60 text-lg font-light leading-relaxed tracking-wide">
              We believe in preserving the living arts of Rajasthan, ensuring
              that each piece you wear carries the soul of its maker.
            </p>
          </motion.div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-24">
          {/* Large left image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 1 }}
            className="md:col-span-7 aspect-[16/10] relative overflow-hidden group"
          >
            <Image
              src="/images/men-craft.png"
              alt="Master artisan at work"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <span className="text-white/50 text-[10px] uppercase tracking-[0.4em]">
                Zardozi Embroidery
              </span>
            </div>
          </motion.div>

          {/* Right column: two stacked images */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="flex-1 aspect-[4/3] relative overflow-hidden group"
            >
              <Image
                src="/images/sherwani-detail-1.png"
                alt="Sherwani embroidery detail"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="text-white/50 text-[10px] uppercase tracking-[0.4em]">
                  Gota Patti Work
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="flex-1 aspect-[4/3] relative overflow-hidden group"
            >
              <Image
                src="/images/sherwani-detail-2.png"
                alt="Bandhgala detail"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="text-white/50 text-[10px] uppercase tracking-[0.4em]">
                  Kaamdani Weave
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#0d0d0d] px-10 py-12 flex flex-col gap-3 group hover:bg-[#c9a96e]/10 transition-colors duration-500"
            >
              <span className="text-4xl md:text-5xl font-display text-white group-hover:text-[#c9a96e] transition-colors duration-500">
                {stat.value}
              </span>
              <div className="w-8 h-[1px] bg-[#c9a96e]/50 group-hover:w-14 transition-all duration-500" />
              <span className="text-white/40 text-[10px] uppercase tracking-[0.4em] font-bold">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
