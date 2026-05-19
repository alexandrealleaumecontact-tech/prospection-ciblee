"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ShinyButton } from "@/components/ui/shiny-button";
import { AuroraBackground } from "@/components/ui/aurora-background";

const CALENDLY_URL = "https://calendly.com/richard-prospection";

function LineReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ delay, type: "spring", stiffness: 52, damping: 16 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

const stats = [
  { value: "100%", label: "Francophone" },
  { value: "3j", label: "Pour démarrer" },
  { value: "0€", label: "Recrutement" },
  { value: "∞", label: "À l'infini" },
];

export default function Hero() {
  return (
    <AuroraBackground className="min-h-screen justify-center">
      <div className="relative max-w-7xl mx-auto px-6 pt-36 pb-28 w-full">

        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.5 }}
          className="mb-10"
        >
          <span className="inline-flex items-center gap-2 bg-white/8 text-white/65 text-xs font-medium px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C41818] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C41818]" />
            </span>
            Centre d'appel B2B · 100% francophone
          </span>
        </motion.div>

        {/* ── Headline — two lines ── */}
        <h1 className="font-black tracking-tight leading-[0.92] mb-8">
          <LineReveal delay={0.12} className="text-[clamp(3.5rem,9vw,8rem)] text-white">
            Prospectez moins,
          </LineReveal>

          <LineReveal delay={0.26} className="text-[clamp(4.5rem,12vw,11rem)]">
            <span className="brand-gradient-text">vendez plus.</span>
          </LineReveal>
        </h1>

        {/* Sub-copy */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 70, damping: 18 }}
          className="text-white/40 text-lg md:text-xl leading-relaxed max-w-lg mb-10"
        >
          Vous nous donnez votre cible. On remplit votre agenda de
          rendez-vous qualifiés avec les bons décideurs, à votre rythme.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, type: "spring", stiffness: 80, damping: 20 }}
          className="flex flex-col sm:flex-row items-start gap-4 mb-20"
        >
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <ShinyButton variant="white" className="text-base h-13 px-8 rounded-full shadow-2xl font-semibold">
                Réserver un appel découverte
                <ArrowRight className="h-5 w-5" />
              </ShinyButton>
            </motion.div>
          </a>
          <a href="#roi">
            <button className="h-13 px-8 rounded-full border border-white/12 text-white/50 hover:text-white hover:border-white/30 transition-all duration-300 text-base font-medium">
              Calculer mon ROI →
            </button>
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="flex flex-wrap gap-10 pt-10 border-t border-white/8"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95 + i * 0.08, type: "spring", stiffness: 120, damping: 18 }}
              className="flex flex-col"
            >
              <span className={`text-white font-black leading-none tracking-tight ${s.value === "∞" ? "text-6xl" : "text-4xl"}`}>
                {s.value}
              </span>
              <span className="text-white/28 text-xs mt-2 uppercase tracking-widest">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom blend to white */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </AuroraBackground>
  );
}
