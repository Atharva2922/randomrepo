"use client";

import { Hero } from "@/components/home/Hero";
import { BrandStory } from "@/components/home/BrandStory";
import { MensCollections } from "@/components/home/MensCollections";
import { NewArrivals } from "@/components/home/NewArrivals";
import { Craftsmanship } from "@/components/home/Craftsmanship";
import { CampaignBanner, InspirationGrid } from "@/components/home/EditorialSections";
import { Testimonials, InstagramGallery } from "@/components/home/SocialSections";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-transparent selection:bg-accent selection:text-white">
      {/* Scroll Progress Indicator */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-accent z-[100] origin-left" style={{ scaleX }} />

      {/* 1. Cinematic Hero Section */}
      <Hero />

      {/* 2. Brand Story Section */}
      <BrandStory />

      {/* 3. Featured Collections (Asymmetrical Grid) */}
      <MensCollections />

      {/* 4. New Arrivals (Product Carousel/Grid) */}
      <NewArrivals />

      {/* 5. Heritage Craftsmanship Section (Dark Theme) */}
      <Craftsmanship />

      {/* 6. Seasonal Campaign Banner (Immersive) */}
      <CampaignBanner />

      {/* 7. Celebrity / Bridal Inspiration Section */}
      <InspirationGrid />

      {/* 8. Testimonials (Elegant Typography) */}
      <Testimonials />

      {/* 9. Instagram Inspired Gallery (Masonry) */}
      <InstagramGallery />
    </div>
  );
}

