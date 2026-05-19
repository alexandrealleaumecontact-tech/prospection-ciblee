"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";
import { type Variants } from "framer-motion";

const CountUp = dynamic(() => import("react-countup"), { ssr: false });

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const stats = [
  { end: 300, suffix: "+", label: "RDV qualifiés posés ce mois", prefix: "" },
  { end: 3, suffix: "j", label: "Pour être opérationnel", prefix: "" },
  { end: 0, suffix: "€", label: "De recrutement ou formation", prefix: "" },
];

const testimonials = [
  {
    quote: "En deux semaines, mon agenda était plein. J'ai pu me concentrer uniquement sur la vente. +40% de CA en 3 mois.",
    name: "Thomas D.",
    role: "VRP indépendant · Secteur IT",
    initial: "T",
  },
  {
    quote: "On a essayé plusieurs agences. Richard Prospection est la seule qui adapte vraiment son rythme au nôtre. Zéro rigidité.",
    name: "Sarah M.",
    role: "Directrice commerciale · SaaS RH",
    initial: "S",
  },
  {
    quote: "La qualité des RDV est incomparable. Nos commerciaux n'arrivent plus face à des prospects non qualifiés.",
    name: "Jean-Pierre L.",
    role: "CEO · PME Industrie",
    initial: "J",
  },
  {
    quote: "Flexibilité totale. On pause, on reprend, on double le volume — ils suivent sans aucune friction contractuelle.",
    name: "Marie C.",
    role: "DG · Cabinet de conseil",
    initial: "M",
  },
  {
    quote: "Notre pipeline était vide. En 10 jours, on avait 8 RDV qualifiés dans l'agenda. Bluffant.",
    name: "Alexis R.",
    role: "Fondateur · Startup SaaS",
    initial: "A",
  },
  {
    quote: "Opérateurs vraiment francophones, scripts parfaits, reporting clair. On recommande à tous nos partenaires.",
    name: "Claire B.",
    role: "COO · Agence B2B",
    initial: "C",
  },
];

function TestimonialCard({ quote, name, role, initial }: (typeof testimonials)[number]) {
  return (
    <div className="w-80 shrink-0 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-4 mx-3">
      <div className="flex gap-0.5 mb-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-[#F5A000] text-[#F5A000]" />
        ))}
      </div>
      <p className="text-gray-700 text-sm leading-relaxed flex-1 italic">"{quote}"</p>
      <div className="flex items-center gap-3 pt-2 border-t border-gray-50">
        <div className="w-9 h-9 rounded-full brand-gradient flex items-center justify-center text-white font-bold text-xs shrink-0">
          {initial}
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">{name}</p>
          <p className="text-xs text-gray-400">{role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Results() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 bg-[#F7F3F2] overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.p custom={0} variants={fadeUp} className="text-sm font-semibold uppercase tracking-widest text-[#C41818] mb-3">
            Nos résultats
          </motion.p>
          <motion.h2 custom={1} variants={fadeUp} className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.0] tracking-tight">
            Des chiffres
            <br />
            <span className="brand-gradient-text">qui parlent.</span>
          </motion.h2>
        </motion.div>

        {/* CountUp stats */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-20"
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              custom={i + 2}
              variants={fadeUp}
              className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm"
            >
              <div className="text-5xl font-black brand-gradient-text mb-1 tabular-nums">
                {s.prefix}
                {inView ? (
                  <CountUp
                    end={s.end}
                    duration={2}
                    suffix={s.suffix}
                    enableScrollSpy
                    scrollSpyOnce
                  />
                ) : (
                  <span>0{s.suffix}</span>
                )}
              </div>
              <p className="text-gray-500 text-sm mt-2 leading-snug">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Full-width marquee testimonials */}
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#F5F5F5] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#F5F5F5] to-transparent z-10" />

        <Marquee pauseOnHover repeat={3} className="[--duration:45s] py-2">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
