"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { ShinyButton } from "@/components/ui/shiny-button";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { type Variants } from "framer-motion";

const CALENDLY_URL = "https://calendly.com/richard-prospection";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      type: "spring",
      stiffness: 90,
      damping: 18,
    },
  }),
};

export default function CTASection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <AuroraBackground
      showRadialGradient={false}
      className="py-28 justify-center"
    >
      {/* Centred radial glow instead of grid */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] rounded-full bg-[#C41818] opacity-18 blur-3xl" />
      </div>
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#F5A000] opacity-10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-[#D85020] opacity-12 blur-2xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center" ref={ref}>
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center gap-6"
        >
          <motion.div custom={0} variants={fadeUp}>
            <span className="inline-flex items-center gap-2 bg-white/8 text-white/70 text-sm font-medium px-4 py-1.5 rounded-full border border-white/12 backdrop-blur-sm">
              <CalendarCheck className="h-4 w-4 text-[#F5A000]" />
              Appel découverte gratuit · 20 minutes
            </span>
          </motion.div>

          <motion.h2
            custom={1}
            variants={fadeUp}
            className="text-5xl md:text-8xl font-black text-white leading-[1.0] tracking-tight"
          >
            Combien de RDV
            <br />
            <span className="brand-gradient-text">par semaine ?</span>
          </motion.h2>

          <motion.p
            custom={2}
            variants={fadeUp}
            className="text-white/50 text-xl max-w-2xl leading-relaxed"
          >
            Parlez-nous de votre cible. En 20 minutes, on vous dit exactement
            ce qu'on peut faire pour vous — sans engagement.
          </motion.p>

          <motion.div custom={3} variants={fadeUp}>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <ShinyButton variant="white" className="text-base h-14 px-10 rounded-full shadow-2xl">
                  Réserver mon appel découverte
                  <ArrowRight className="h-5 w-5" />
                </ShinyButton>
              </motion.div>
            </a>
          </motion.div>

          <motion.p
            custom={4}
            variants={fadeUp}
            className="text-white/30 text-sm"
          >
            Sans engagement · Résultats sous 7 jours · 100% francophone
          </motion.p>
        </motion.div>
      </div>
    </AuroraBackground>
  );
}
