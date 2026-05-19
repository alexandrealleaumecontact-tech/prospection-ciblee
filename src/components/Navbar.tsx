"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ShinyButton } from "@/components/ui/shiny-button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Résultats", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
  { label: "FAQ", href: "/faq" },
];

const CALENDLY_URL = "https://calendly.com/richard-prospection";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100/80"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <motion.span
            className={cn(
              "font-bold text-xl tracking-tight transition-colors duration-300",
              scrolled ? "text-gray-900" : "text-white"
            )}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            Prospection
            <span className="brand-gradient-text ml-1">Ciblée</span>
          </motion.span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "text-sm font-medium transition-colors duration-200 relative group",
                scrolled ? "text-gray-600 hover:text-gray-900" : "text-white/70 hover:text-white"
              )}
            >
              {l.label}
              {/* Animated underline */}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-current transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <ShinyButton variant="brand" className="text-sm h-9 px-5 rounded-full">
                <Phone className="h-3.5 w-3.5" />
                Prendre un RDV
              </ShinyButton>
            </motion.div>
          </a>
        </div>

        {/* Mobile toggle */}
        <motion.button
          className={cn("md:hidden p-1", scrolled ? "text-gray-900" : "text-white")}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          whileTap={{ scale: 0.92 }}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 25 }}
              >
                <X className="h-6 w-6" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 25 }}
              >
                <Menu className="h-6 w-6" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile drawer — AnimatePresence spring slide */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 30 }}
            className="md:hidden overflow-hidden bg-white/98 backdrop-blur-md border-t border-gray-100"
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              {navLinks.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: i * 0.06,
                    type: "spring",
                    stiffness: 260,
                    damping: 25,
                  }}
                >
                  <Link
                    href={l.href}
                    className="block py-3 text-sm font-medium text-gray-700 hover:text-gray-900 border-b border-gray-50 last:border-0"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22, type: "spring", stiffness: 200, damping: 25 }}
                className="pt-3"
              >
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  <ShinyButton variant="brand" className="w-full justify-center text-sm h-11 rounded-full">
                    Prendre un RDV
                  </ShinyButton>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
