"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Send, X, ChevronRight, Star, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import toast from "react-hot-toast";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const CELEBRITY_PIECES = [
  {
    id: "cc1",
    name: "The Maharaja Sherwani",
    celebrity: "As seen on Ranveer Singh",
    occasion: "Royal Wedding Reception",
    image: "/images/sherwani-1.png",
    hoverImage: "/images/sherwani-1-hover.png",
    price: "Price on enquiry",
    details: [
      "Hand-woven Kinkhab silk",
      "400+ hours of embroidery",
      "14-carat gold thread work",
      "One-of-one design",
    ],
    badge: "Iconic Piece",
  },
  {
    id: "cc2",
    name: "The Emerald Bandhgala",
    celebrity: "As seen on Shahid Kapoor",
    occasion: "Bollywood Awards Night",
    image: "/images/men-hero.png",
    hoverImage: "/images/men-collections.png",
    price: "Price on enquiry",
    details: [
      "Italian Velvet",
      "Hand-embroidered lapels",
      "Custom slim fit",
      "Limited archive piece",
    ],
    badge: "Archive",
  },
  {
    id: "cc3",
    name: "Heritage Gold Achkan",
    celebrity: "As seen on Virat Kohli",
    occasion: "Brand Campaign 2024",
    image: "/images/men-celebrity.png",
    hoverImage: "/images/men-craft.png",
    price: "Price on enquiry",
    details: [
      "Pure Zari brocade",
      "Heritage Mughal motifs",
      "Hand-finished seams",
      "Bespoke commission only",
    ],
    badge: "Bespoke",
  },
  {
    id: "cc4",
    name: "The Ivory Draped Kurta",
    celebrity: "As seen on Kartik Aaryan",
    occasion: "Magazine Editorial",
    image: "/images/sherwani-detail-1.png",
    hoverImage: "/images/sherwani-detail-2.png",
    price: "Price on enquiry",
    details: [
      "Handspun Chanderi silk",
      "Delicate chikankari",
      "Asymmetric silhouette",
      "Dry clean only",
    ],
    badge: "Editorial",
  },
];

type FormData = {
  name: string;
  email: string;
  phone: string;
  occasion: string;
  message: string;
  pieceId: string;
  pieceName: string;
};

const EMPTY_FORM: FormData = {
  name: "",
  email: "",
  phone: "",
  occasion: "",
  message: "",
  pieceId: "",
  pieceName: "",
};

// ---------------------------------------------------------------------------
// Enquiry Modal
// ---------------------------------------------------------------------------
function EnquiryModal({
  piece,
  onClose,
}: {
  piece: (typeof CELEBRITY_PIECES)[0] | null;
  onClose: () => void;
}) {
  const [form, setForm] = useState<FormData>({
    ...EMPTY_FORM,
    pieceId: piece?.id ?? "",
    pieceName: piece?.name ?? "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      toast.error("Please fill all required fields.");
      return;
    }
    setSubmitted(true);
    toast.success("Enquiry submitted. Our team will reach you shortly.");
  };

  if (!piece) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="bg-background w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-border shadow-2xl"
      >
        {/* Header */}
        <div className="relative h-48 bg-[#1a0a00] overflow-hidden shrink-0">
          <Image src={piece.image} alt={piece.name} fill className="object-cover opacity-40" />
          <div className="absolute inset-0 flex flex-col justify-end p-8">
            <span className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-1">
              Enquire About
            </span>
            <h2 className="text-2xl font-display text-white uppercase tracking-widest">{piece.name}</h2>
            <p className="text-white/60 text-xs mt-1 tracking-widest">{piece.celebrity}</p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 transition-colors rounded-full text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-8">
          {!submitted ? (
            <>
              <p className="text-muted-foreground text-xs tracking-wide font-light leading-relaxed mb-8">
                Our dedicated style consultants will personally reach out within 24 hours to discuss
                availability, sizing, customisation, and pricing for this exclusive piece.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold">
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="border border-border bg-transparent px-4 py-3 text-sm font-light focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold">
                      Email <span className="text-accent">*</span>
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="border border-border bg-transparent px-4 py-3 text-sm font-light focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold">
                      Phone <span className="text-accent">*</span>
                    </label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="border border-border bg-transparent px-4 py-3 text-sm font-light focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  {/* Occasion */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold">
                      Occasion
                    </label>
                    <select
                      name="occasion"
                      value={form.occasion}
                      onChange={handleChange}
                      className="border border-border bg-background px-4 py-3 text-sm font-light focus:outline-none focus:border-accent transition-colors appearance-none"
                    >
                      <option value="">Select occasion</option>
                      <option>Wedding</option>
                      <option>Reception</option>
                      <option>Sangeet / Mehendi</option>
                      <option>Film / Editorial</option>
                      <option>Personal Collection</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-[0.3em] font-bold">
                    Additional Notes
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Share any customisation preferences, measurements, or specific requirements..."
                    className="border border-border bg-transparent px-4 py-3 text-sm font-light focus:outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-background h-14 text-[10px] uppercase tracking-[0.4em] font-bold flex items-center justify-center gap-3 hover:bg-primary/90 transition-colors mt-2"
                >
                  <Send size={16} />
                  Submit Enquiry
                </button>

                <p className="text-[9px] text-muted-foreground text-center tracking-widest flex items-center justify-center gap-2">
                  <Lock size={10} /> Your information is kept strictly confidential
                </p>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center text-center gap-6 py-8"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                <Send size={28} className="text-accent" />
              </div>
              <div>
                <h3 className="text-2xl font-display uppercase tracking-widest mb-3">
                  Enquiry Received
                </h3>
                <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-sm">
                  Thank you, <strong>{form.name}</strong>. Our style consultant will personally
                  contact you at <strong>{form.email}</strong> within 24 hours.
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-[10px] uppercase tracking-[0.3em] font-bold border border-border px-8 py-3 hover:border-accent transition-colors"
              >
                Continue Browsing
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Celebrity Piece Card
// ---------------------------------------------------------------------------
function CelebrityCard({
  piece,
  onEnquire,
}: {
  piece: (typeof CELEBRITY_PIECES)[0];
  onEnquire: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const isFav = isInWishlist(piece.id);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFav) {
      removeFromWishlist(piece.id);
    } else {
      addToWishlist({
        id: piece.id,
        name: piece.name,
        price: 0,
        priceString: piece.price,
        image: piece.image,
        category: "Celebrity Closet",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <Image
          src={piece.image}
          alt={piece.name}
          fill
          className={cn("object-cover transition-opacity duration-700", isHovered ? "opacity-0" : "opacity-100")}
        />
        <Image
          src={piece.hoverImage}
          alt={piece.name}
          fill
          className={cn("object-cover transition-all duration-700", isHovered ? "opacity-100 scale-105" : "opacity-0")}
        />

        {/* Badge */}
        <div className="absolute top-4 left-4 bg-[#3D0012] text-[#D4AF37] px-3 py-1 text-[9px] uppercase tracking-widest font-bold border border-[#D4AF37]/40">
          {piece.badge}
        </div>

        {/* Wishlist */}
        <button
          onClick={toggleWishlist}
          className={cn(
            "absolute top-4 right-4 p-2 rounded-full transition-all duration-300",
            isFav
              ? "bg-accent text-background"
              : "bg-background/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 hover:bg-background"
          )}
        >
          <Heart size={18} strokeWidth={1.5} fill={isFav ? "currentColor" : "none"} />
        </button>

        {/* CTA hover panel */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-background/85 backdrop-blur-md">
          <button
            onClick={onEnquire}
            className="w-full bg-primary text-background py-3 text-[9px] uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
          >
            <Send size={14} />
            Request to Enquire
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="mt-6 flex flex-col gap-1 text-center px-2">
        <p className="text-[9px] uppercase tracking-[0.35em] text-accent font-bold">{piece.celebrity}</p>
        <h3 className="text-sm font-display tracking-widest group-hover:text-accent transition-colors uppercase">
          {piece.name}
        </h3>
        <p className="text-xs font-light tracking-widest mt-1 text-muted-foreground italic">{piece.occasion}</p>
        <p className="text-sm font-light tracking-widest mt-1 text-primary">{piece.price}</p>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function CelebrityClosetPage() {
  const [enquirePiece, setEnquirePiece] = useState<(typeof CELEBRITY_PIECES)[0] | null>(null);

  return (
    <div className="bg-background min-h-screen pt-32">
      {/* Hero */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-[#0D0005]" />
        <Image
          src="/images/men-celebrity.png"
          alt="Celebrity Closet"
          fill
          className="object-cover opacity-30"
        />
        {/* gold vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0D0005]" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-6"
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={12} className="text-[#D4AF37]" fill="currentColor" />
            ))}
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#D4AF37] text-xs uppercase tracking-[0.6em] font-bold mb-4"
          >
            Exclusively Yours
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-display text-white uppercase tracking-widest"
          >
            Celebrity Closet
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-6 text-white/60 text-sm font-light tracking-widest max-w-lg"
          >
            Acquire or commission pieces worn by India's most celebrated icons. Each enquiry is
            handled with complete discretion by our personal stylists.
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-24 h-[1px] bg-[#D4AF37] mt-8"
          />
        </div>
      </div>

      {/* Enquiry notice banner */}
      <div className="bg-primary/5 border-y border-border py-5">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-xs text-muted-foreground font-light tracking-wide max-w-2xl">
            <span className="text-primary font-bold uppercase tracking-widest">Enquiry Only: </span>
            Pieces in the Celebrity Closet are exclusive commissions and archive pieces. Prices,
            availability, and bespoke customisation are discussed privately with each client.
          </p>
          <div className="flex items-center gap-2 text-accent text-[10px] uppercase tracking-widest font-bold shrink-0">
            <Lock size={12} />
            Private Access
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-20">
          {CELEBRITY_PIECES.map((piece) => (
            <CelebrityCard
              key={piece.id}
              piece={piece}
              onEnquire={() => setEnquirePiece(piece)}
            />
          ))}
        </div>
      </div>

      {/* Process strip */}
      <section className="bg-[#0D0005] py-20 border-t border-[#D4AF37]/20">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12">
          <h2 className="text-center text-3xl font-display text-white uppercase tracking-widest mb-16">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {[
              { step: "01", title: "Submit Enquiry", body: "Fill our private form with your details, occasion, and preferences." },
              { step: "02", title: "Consultant Call", body: "Your dedicated style consultant reaches out within 24 hours." },
              { step: "03", title: "Bespoke Discussion", body: "We discuss pricing, sizing, customisation, and delivery timelines." },
              { step: "04", title: "Exclusive Delivery", body: "Your piece arrives in our signature atelier packaging." },
            ].map(({ step, title, body }) => (
              <div key={step} className="flex flex-col gap-4 text-center items-center">
                <span className="text-4xl font-display text-[#D4AF37]/30 font-bold">{step}</span>
                <h3 className="text-sm uppercase tracking-widest font-bold text-white">{title}</h3>
                <p className="text-white/40 text-xs font-light leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <AnimatePresence>
        {enquirePiece && (
          <EnquiryModal piece={enquirePiece} onClose={() => setEnquirePiece(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
