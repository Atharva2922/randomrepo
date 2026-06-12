"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, User, CheckCircle, ChevronDown, Send, Lock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const SERVICES = [
  {
    id: "wedding",
    title: "Wedding Styling",
    subtitle: "The Complete Groom's Journey",
    description:
      "From your sangeet to your reception, we craft a complete bridal wardrobe narrative. Our senior stylists work exclusively with you across multiple consultations to curate a cohesive look that honours tradition while reflecting your personal story.",
    image: "/images/sherwani-1.png",
    duration: "35 Sessions",
    price: "Starting ?25,000",
    color: "#3D0012",
    accent: "#D4AF37",
    features: [
      "Full ceremony wardrobe planning (Sangeet, Haldi, Pheras, Reception)",
      "Personalised fabric & colour consultation",
      "Coordination with bridal party attire",
      "On-site styling on the wedding day",
      "Complimentary alterations",
    ],
    badge: "Most Popular",
  },
  {
    id: "wardrobe",
    title: "Wardrobe Consultation",
    subtitle: "A Curated Life, Dressed Impeccably",
    description:
      "A comprehensive audit and overhaul of your wardrobe. We identify gaps, remove the redundant, and build a capsule that works harder for your lifestyle  from boardroom to black tie.",
    image: "/images/men-collections.png",
    duration: "12 Sessions",
    price: "Starting ?12,000",
    color: "#1A2A3A",
    accent: "#D4AF37",
    features: [
      "In-home or atelier wardrobe audit",
      "Capsule wardrobe planning",
      "Shopping list & brand curation",
      "Seasonal style guide",
      "6-month follow-up check-in",
    ],
    badge: "New",
  },
  {
    id: "personal",
    title: "Personal Styling",
    subtitle: "Your Style, Evolved",
    description:
      "Ongoing personal styling retainer for the man who values his time. A dedicated stylist available on-call for event dressing, travel packing, and everyday decisions  so you are always impeccably dressed, effortlessly.",
    image: "/images/men-hero.png",
    duration: "Monthly Retainer",
    price: "Starting ?8,000 / month",
    color: "#1A1A0A",
    accent: "#D4AF37",
    features: [
      "Dedicated personal stylist",
      "Event & occasion dressing",
      "Travel wardrobe planning",
      "Priority access to new arrivals",
      "WhatsApp styling concierge",
    ],
    badge: "Retainer",
  },
];

const TIME_SLOTS = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"];

// ---------------------------------------------------------------------------
// Booking Form Modal
// ---------------------------------------------------------------------------
function BookingModal({
  service,
  onClose,
}: {
  service: (typeof SERVICES)[0] | null;
  onClose: () => void;
}) {
  const [step, setStep] = useState(1);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.date || !selectedSlot) {
      toast.error("Please complete all required fields.");
      return;
    }
    setStep(3);
    toast.success("Consultation booked successfully!");
  };

  if (!service) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 24 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="bg-background w-full max-w-xl max-h-[90vh] overflow-y-auto border border-border shadow-2xl"
      >
        {/* Modal header strip */}
        <div
          className="relative px-8 py-7 flex items-center justify-between"
          style={{ background: service.color }}
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] font-bold mb-1" style={{ color: service.accent }}>
              Book a Consultation
            </p>
            <h2 className="text-xl font-display text-white uppercase tracking-widest">{service.title}</h2>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white transition-colors text-2xl leading-none">
            ?
          </button>
        </div>

        {/* Step indicator */}
        {step < 3 && (
          <div className="flex border-b border-border">
            {["Details", "Schedule"].map((label, i) => (
              <div
                key={label}
                className={cn(
                  "flex-1 py-4 text-center text-[9px] uppercase tracking-[0.3em] font-bold transition-colors",
                  step === i + 1 ? "text-accent border-b-2 border-accent" : "text-muted-foreground"
                )}
              >
                {i + 1}. {label}
              </div>
            ))}
          </div>
        )}

        <div className="p-8">
          <AnimatePresence mode="wait">
            {/* Step 1: Personal details */}
            {step === 1 && (
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                </div>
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
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-[0.3em] font-bold">Additional Notes</label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Share your styling goals, upcoming events, or any specific requests..."
                    className="border border-border bg-transparent px-4 py-3 text-sm font-light focus:outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!form.name || !form.email || !form.phone) {
                      toast.error("Please fill all required fields.");
                      return;
                    }
                    setStep(2);
                  }}
                  className="w-full h-14 bg-primary text-background text-[10px] uppercase tracking-[0.4em] font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  Continue to Schedule <ArrowRight size={16} />
                </button>
              </motion.form>
            )}

            {/* Step 2: Schedule */}
            {step === 2 && (
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-[0.3em] font-bold flex items-center gap-2">
                    <Calendar size={14} /> Preferred Date <span className="text-accent">*</span>
                  </label>
                  <input
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    className="border border-border bg-transparent px-4 py-3 text-sm font-light focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-[10px] uppercase tracking-[0.3em] font-bold flex items-center gap-2">
                    <Clock size={14} /> Preferred Time <span className="text-accent">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={cn(
                          "py-3 text-[10px] uppercase tracking-widest font-bold border transition-all duration-300",
                          selectedSlot === slot
                            ? "bg-primary text-background border-primary"
                            : "border-border hover:border-accent"
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Summary card */}
                <div className="bg-muted border border-border p-5 flex flex-col gap-3">
                  <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-muted-foreground">Booking Summary</p>
                  <div className="flex flex-col gap-1.5 text-xs font-light">
                    <div className="flex justify-between"><span className="text-muted-foreground">Service</span><span className="font-bold uppercase tracking-widest">{service.title}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Duration</span><span>{service.duration}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Starting From</span><span className="text-accent font-bold">{service.price}</span></div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 h-14 border border-border text-[10px] uppercase tracking-[0.3em] font-bold hover:border-accent transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] h-14 bg-primary text-background text-[10px] uppercase tracking-[0.4em] font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                  >
                    <Send size={16} /> Confirm Booking
                  </button>
                </div>
                <p className="text-[9px] text-muted-foreground text-center tracking-widest flex items-center justify-center gap-2">
                  <Lock size={10} /> Confidential & secure
                </p>
              </motion.form>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center gap-6 py-8"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <CheckCircle size={32} className="text-accent" />
                </div>
                <div>
                  <h3 className="text-2xl font-display uppercase tracking-widest mb-3">Consultation Booked</h3>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-sm">
                    Thank you, <strong>{form.name}</strong>. Your{" "}
                    <strong>{service.title}</strong> consultation is confirmed for{" "}
                    <strong>{form.date}</strong> at <strong>{selectedSlot}</strong>. A confirmation
                    has been sent to <strong>{form.email}</strong>.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="text-[10px] uppercase tracking-[0.3em] font-bold border border-border px-8 py-3 hover:border-accent transition-colors"
                >
                  Done
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Service Card
// ---------------------------------------------------------------------------
function ServiceCard({
  service,
  index,
  onBook,
}: {
  service: (typeof SERVICES)[0];
  index: number;
  onBook: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={cn(
        "grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border overflow-hidden",
        !isEven && "lg:[direction:rtl]"
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[520px] overflow-hidden [direction:ltr]">
        <Image src={service.image} alt={service.title} fill className="object-cover transition-transform duration-700 hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Badge */}
        {service.badge && (
          <div className="absolute top-6 left-6 bg-accent text-background px-4 py-1.5 text-[9px] uppercase tracking-widest font-bold">
            {service.badge}
          </div>
        )}

        {/* Price overlay at bottom */}
        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
          <div>
            <p className="text-white/60 text-[9px] uppercase tracking-widest mb-1">{service.duration}</p>
            <p className="text-white text-lg font-light tracking-widest">{service.price}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="[direction:ltr] flex flex-col justify-center p-10 lg:p-16 gap-8 bg-background">
        <div>
          <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-3 block">
            {service.subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-display text-primary uppercase tracking-widest leading-tight mb-6">
            {service.title}
          </h2>
          <p className="text-muted-foreground text-sm font-light leading-relaxed tracking-wide">
            {service.description}
          </p>
        </div>

        {/* Features accordion */}
        <div className="border-t border-border pt-6">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="flex items-center justify-between w-full text-[10px] uppercase tracking-[0.3em] font-bold hover:text-accent transition-colors mb-0"
          >
            What&apos;s Included
            <ChevronDown
              size={16}
              className={cn("transition-transform duration-300", expanded && "rotate-180")}
            />
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mt-5 flex flex-col gap-3"
              >
                {service.features.map((f, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3 text-sm text-muted-foreground font-light"
                  >
                    <CheckCircle size={14} className="text-accent mt-0.5 shrink-0" />
                    {f}
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <button
          onClick={onBook}
          className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-bold hover:text-accent transition-colors w-fit"
        >
          Book This Consultation
          <span className="w-10 h-[1px] bg-current transition-all duration-300 group-hover:w-16" />
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function StylingServicesPage() {
  const [activeService, setActiveService] = useState<(typeof SERVICES)[0] | null>(null);

  return (
    <div className="bg-background min-h-screen pt-32">
      {/* Hero */}
      <div className="relative h-[55vh] w-full overflow-hidden">
        <Image src="/images/men-craft.png" alt="Styling Services" fill className="object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#D4AF37] text-xs uppercase tracking-[0.6em] font-bold mb-4"
          >
            Personalised Expertise
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-display text-white uppercase tracking-widest"
          >
            Styling Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-6 text-white/60 text-sm font-light tracking-widest max-w-lg"
          >
            Dedicated consultations designed to transform how you dress  for the most
            important moments and every day in between.
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="w-24 h-[1px] bg-[#D4AF37] mt-8"
          />
        </div>
      </div>

      {/* Quick navigation */}
      <div className="bg-primary/5 border-b border-border">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex items-center justify-center gap-0 overflow-x-auto">
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-8 py-5 text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground hover:text-accent transition-colors whitespace-nowrap"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      {/* Services */}
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-20 flex flex-col gap-20">
        {SERVICES.map((service, i) => (
          <div id={service.id} key={service.id} className="scroll-mt-32">
            <ServiceCard
              service={service}
              index={i}
              onBook={() => setActiveService(service)}
            />
          </div>
        ))}
      </div>

      {/* Why choose us */}
      <section className="bg-[#F3F0E6] border-y border-border py-24">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 text-center">
          <span className="text-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">
            The Mangesh Mahadev Difference
          </span>
          <h2 className="text-4xl md:text-6xl font-display text-primary uppercase tracking-widest mb-16">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <User size={28} />, title: "Dedicated Stylist", body: "Every client is assigned a senior stylist who becomes a trusted partner in building your aesthetic identity." },
              { icon: <Clock size={28} />, title: "Flexible Scheduling", body: "In-atelier, in-home, or virtual consultations available six days a week, on your schedule." },
              { icon: <CheckCircle size={28} />, title: "Lasting Results", body: "Our clients don't just look great once  they develop a lasting personal style framework they own forever." },
            ].map(({ icon, title, body }) => (
              <div key={title} className="flex flex-col items-center gap-5 text-center">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  {icon}
                </div>
                <h3 className="text-sm uppercase tracking-widest font-bold">{title}</h3>
                <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-xs">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-4xl font-display text-primary uppercase tracking-widest mb-6">
            Not Sure Which Service?
          </h2>
          <p className="text-muted-foreground text-sm font-light leading-relaxed mb-10">
            Book a complimentary 15-minute discovery call and our team will recommend the perfect
            consultation for your needs.
          </p>
          <button
            onClick={() => setActiveService(SERVICES[2])}
            className="bg-primary text-background h-16 px-12 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-primary/90 transition-colors inline-flex items-center gap-3"
          >
            <Calendar size={16} /> Book a Discovery Call
          </button>
        </div>
      </section>

      {/* Booking Modal */}
      <AnimatePresence>
        {activeService && (
          <BookingModal service={activeService} onClose={() => setActiveService(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
