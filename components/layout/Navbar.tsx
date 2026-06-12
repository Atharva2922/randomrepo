"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Heart, Menu, X, ChevronDown, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

// ---------------------------------------------------------------------------
// Navigation data
// ---------------------------------------------------------------------------
type NavItem =
  | { name: string; href: string; children?: never }
  | { name: string; href?: string; children: { name: string; href: string }[] };

const NAV_ITEMS: NavItem[] = [
  {
    name: "Wedding Wear",
    children: [
      { name: "Sherwanis",     href: "/shop/sherwanis" },
      { name: "Kurtas",        href: "/shop/kurtas" },
      { name: "Bandhgalas",    href: "/shop/bandhgalas" },
      { name: "Nehru Jackets", href: "/shop/nehru-jackets" },
      { name: "Bottoms",       href: "/shop/bottoms" },
      { name: "Jackets",       href: "/shop/jackets" },
    ],
  },
  {
    name: "Western Wear",
    children: [
      { name: "Shirts",       href: "/shop/shirts" },
      { name: "Trousers",     href: "/shop/trousers" },
      { name: "Jackets",      href: "/shop/western-jackets" },
      { name: "Vests",        href: "/shop/vests" },
      { name: "Coats",        href: "/shop/coats" },
      { name: "Shackets",     href: "/shop/shackets" },
      { name: "Party Suits",  href: "/shop/party-suits" },
      { name: "Blazers",      href: "/shop/blazers" },
      { name: "Denims",       href: "/shop/denims" },
    ],
  },
  { name: "Casual Wear",        href: "/shop/casual" },
  { name: "New Arrivals",       href: "/shop/new-arrivals" },
  { name: "Accessories",        href: "/shop/accessories" },
  { name: "Runway",             href: "/shop/runway" },
  { name: "Celebrity Closet",   href: "/celebrity-closet" },
  { name: "Styling Services",   href: "/styling-services" },
  {
    name: "Discover",
    children: [
      { name: "About Mangesh",   href: "/about/mangesh" },
      { name: "About the Brand", href: "/about/brand" },
      { name: "In the Press",    href: "/press" },
      { name: "Blogs",           href: "/blogs" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Desktop dropdown item
// ---------------------------------------------------------------------------
function DesktopNavItem({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const hasChildren = Boolean(item.children?.length);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (!hasChildren) {
    return (
      <Link
        href={(item as { name: string; href: string }).href}
        className="text-[10px] xl:text-[11px] uppercase tracking-[0.25em] font-bold hover:text-accent transition-colors relative group whitespace-nowrap"
      >
        {item.name}
        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
      </Link>
    );
  }

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center gap-1 text-[10px] xl:text-[11px] uppercase tracking-[0.25em] font-bold hover:text-accent transition-colors whitespace-nowrap group"
        aria-expanded={open}
      >
        {item.name}
        <ChevronDown
          size={12}
          className={cn("transition-transform duration-300", open && "rotate-180")}
        />
        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-3 min-w-[180px] bg-nav-bg border border-accent/20 shadow-2xl z-50 py-3"
          >
            {/* small caret */}
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-nav-bg border-l border-t border-accent/20" />

            {item.children!.map((child) => (
              <Link
                key={child.name}
                href={child.href}
                onClick={() => setOpen(false)}
                className="block px-6 py-2.5 text-[10px] uppercase tracking-[0.2em] font-bold text-nav-text hover:text-accent hover:bg-accent/5 transition-all duration-200 whitespace-nowrap"
              >
                {child.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Mobile accordion item
// ---------------------------------------------------------------------------
function MobileNavItem({
  item,
  index,
  onClose,
}: {
  item: NavItem;
  index: number;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = Boolean(item.children?.length);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.07 }}
      className="border-b border-white/10"
    >
      {hasChildren ? (
        <>
          <button
            onClick={() => setExpanded((v) => !v)}
            className="w-full flex justify-between items-center py-5 text-2xl font-serif tracking-wide text-nav-text hover:text-accent transition-colors"
          >
            {item.name}
            <ChevronDown
              size={20}
              className={cn("transition-transform duration-300 opacity-60", expanded && "rotate-180")}
            />
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="flex flex-col gap-1 pb-4 pl-4">
                  {item.children!.map((child) => (
                    <Link
                      key={child.name}
                      href={child.href}
                      onClick={onClose}
                      className="text-sm uppercase tracking-[0.2em] font-bold text-nav-text/70 hover:text-accent transition-colors py-2"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : (
        <Link
          href={(item as { name: string; href: string }).href}
          onClick={onClose}
          className="block py-5 text-2xl font-serif tracking-wide text-nav-text hover:text-accent transition-colors"
        >
          {item.name}
        </Link>
      )}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Main Navbar
// ---------------------------------------------------------------------------
export const Navbar = () => {
  const { setIsCartOpen, cartItems } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isSimpleNavbarPage =
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/register");

  useEffect(() => {
    const checkLogin = () => setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    checkLogin();
    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navbarClasses = cn(
    "fixed top-0 left-0 w-full z-50 transition-all duration-700 px-6 md:px-12",
    isHomePage
      ? isScrolled
        ? "bg-nav-bg/98 backdrop-blur-xl text-nav-text shadow-2xl py-3 border-b border-accent/20"
        : "bg-nav-bg/90 backdrop-blur-md text-nav-text py-5 md:py-6 border-b border-accent/10"
      : "bg-nav-bg text-nav-text shadow-lg py-4 border-b border-accent/20"
  );

  return (
    <>
      <nav className={navbarClasses}>
        <div className="max-w-[1800px] mx-auto flex flex-col gap-4">
          {/* -- Top Row -- */}
          <div className="grid grid-cols-3 items-center h-12 md:h-16">
            {/* Left: search (desktop) / hamburger (mobile) */}
            <div className="flex items-center">
              <button
                className="lg:hidden p-2 -ml-2"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={24} />
              </button>

              {!isSimpleNavbarPage && (
                <div className="hidden lg:flex items-center gap-6">
                  <button className="p-2 hover:text-accent transition-colors flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold">
                    <Search size={18} strokeWidth={1.5} />
                    <span>Search</span>
                  </button>
                </div>
              )}
            </div>

            {/* Center: Logo */}
            <div className="flex justify-center">
              <Link href="/" className="flex items-center justify-center">
                <h1 className="text-xl md:text-3xl lg:text-4xl font-display tracking-[0.2em] uppercase whitespace-nowrap text-nav-text transition-colors duration-500">
                  Mangesh Mahadev
                </h1>
              </Link>
            </div>

            {/* Right: Icons */}
            <div className="flex items-center justify-end gap-2 md:gap-4 lg:gap-6">
              <Link
                href={isLoggedIn ? "/account" : "/login"}
                className="p-2 hover:text-accent transition-colors hidden md:block"
                title={isLoggedIn ? "My Account" : "Login / Register"}
              >
                <User size={18} strokeWidth={1.5} />
              </Link>
              <Link href="/wishlist" className="p-2 hover:text-accent transition-colors hidden md:block">
                <Heart size={18} strokeWidth={1.5} />
              </Link>
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 hover:text-accent transition-colors relative"
                aria-label="Open cart"
              >
                <ShoppingBag size={18} strokeWidth={1.5} />
                {cartItems.length > 0 && (
                  <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-accent text-[8px] text-background rounded-full flex items-center justify-center font-bold">
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* -- Bottom Row: Desktop Nav (shown on homepage or always-show pages) -- */}
          {!isSimpleNavbarPage && (
            <div
              className={cn(
                "hidden lg:flex items-center justify-center gap-8 xl:gap-10 pb-2 transition-opacity duration-300 h-10",
                isHomePage && isScrolled ? "opacity-100" : "opacity-100"
              )}
            >
              {NAV_ITEMS.map((item) => (
                <DesktopNavItem key={item.name} item={item} />
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* -- Mobile Menu Overlay -- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[60] bg-nav-bg p-8 flex flex-col overflow-y-auto"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-display uppercase tracking-widest text-nav-text">
                Mangesh Mahadev
              </h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 hover:bg-white/10 text-nav-text transition-colors rounded-full"
                aria-label="Close menu"
              >
                <X size={28} />
              </button>
            </div>

            {/* Nav items */}
            <div className="flex flex-col">
              {NAV_ITEMS.map((item, i) => (
                <MobileNavItem
                  key={item.name}
                  item={item}
                  index={i}
                  onClose={() => setIsMobileMenuOpen(false)}
                />
              ))}
            </div>

            {/* Footer links */}
            <div className="mt-auto border-t border-white/10 pt-8 flex flex-col gap-6">
              <div className="flex justify-between items-center text-xs uppercase tracking-widest font-bold text-nav-text/70">
                <Link href="/account" onClick={() => setIsMobileMenuOpen(false)}>
                  My Account
                </Link>
                <Link href="/wishlist" onClick={() => setIsMobileMenuOpen(false)}>
                  Wishlist
                </Link>
              </div>
              <Link
                href="/stores"
                className="uppercase text-[10px] tracking-[0.3em] font-bold text-accent text-center bg-accent/10 py-4 border border-accent/30"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Find Our Stores
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
