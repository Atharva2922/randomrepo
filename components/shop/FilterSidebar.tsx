"use client";

import React from "react";
import { X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FILTER_SECTIONS = [
  {
    id: "category",
    label: "Category",
    options: ["Sherwanis", "Bandhgalas", "Kurtas", "Nehru Jackets", "Accessories", "Bottoms"]
  },
  {
    id: "color",
    label: "Color",
    options: ["Ivory", "Midnight Blue", "Emerald Green", "Royal Black", "Maroon", "Gold", "Beige"]
  },
  {
    id: "size",
    label: "Size",
    options: ["36", "38", "40", "42", "44", "46"]
  },
  {
    id: "fabric",
    label: "Fabric",
    options: ["Raw Silk", "Velvet", "Handwoven Silk", "Linen", "Brocade"]
  },
  {
    id: "embroidery",
    label: "Embroidery Style",
    options: ["Zardosi", "Aari Work", "Thread Work", "Bead Work", "Mirror Work"]
  },
  {
    id: "occasion",
    label: "Occasion",
    options: ["Wedding", "Reception", "Sangeet", "Mehendi", "Cocktail"]
  }
];

export const FilterSidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <div className={cn(
      "fixed inset-y-0 left-0 w-80 bg-background z-[150] shadow-2xl transform transition-transform duration-500 ease-in-out overflow-y-auto",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="p-8">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-xl font-display uppercase tracking-widest text-primary">Filters</h2>
          <button onClick={onClose} className="p-2 hover:bg-muted transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col gap-8">
          {FILTER_SECTIONS.map((section) => (
            <div key={section.id} className="border-b border-border pb-6">
              <div className="flex justify-between items-center mb-4 cursor-pointer group">
                <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-primary group-hover:text-accent transition-colors">
                  {section.label}
                </h3>
                <ChevronDown size={14} className="text-muted-foreground" />
              </div>
              <div className="flex flex-wrap gap-2">
                {section.options.map((option) => (
                  <button
                    key={option}
                    className="px-3 py-1.5 border border-border text-[10px] uppercase tracking-widest hover:border-accent hover:text-accent transition-all"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="py-6">
            <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-primary mb-6">Price Range</h3>
            <div className="flex flex-col gap-4">
              <input type="range" className="w-full accent-accent" min="5000" max="500000" />
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>₹5,000</span>
                <span>₹5,00,000</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4">
          <button className="w-full bg-primary text-background py-4 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-primary/90 transition-colors">
            Apply Filters
          </button>
          <button className="w-full bg-transparent text-muted-foreground py-2 text-[9px] uppercase tracking-[0.2em] font-bold hover:text-primary transition-colors">
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
};
