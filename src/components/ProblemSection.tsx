"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { XCircle, CheckCircle2 } from "lucide-react";
import { type Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 18 },
  },
};

const problems = [
  "Vos commerciaux détestent prospecter",
  "Votre pipeline crie famine",
  "Vos commerciaux s'usent sur des leads non qualifiés",
  "Recruter un SDR coûte cher et prend des mois",
  "Votre agenda manque de rendez-vous chaque semaine",
];

const solutions = [
  "Des RDV qualifiés directement dans votre calendrier",
  "Un pipeline rempli en continu, sans effort de votre part",
  "Uniquement des décideurs ciblés dans votre secteur",
  "Opérationnel en 3 jours, sans recrutement",
  "Vous choisissez le volume et le rythme",
];

export default function ProblemSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.12 });

  return (
    <section className="py-28 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#C41818] mb-3">
            Le problème
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.0] tracking-tight">
            La prospection
            <br />
            <span className="text-gray-300">ralentit vos</span>
            <br />
            meilleurs vendeurs.
          </h2>
        </motion.div>

        {/* Two-column comparison */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.1 }}
            className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">
              Sans Richard Prospection
            </h3>
            <motion.ul
              variants={container}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="space-y-4"
            >
              {problems.map((p, i) => (
                <motion.li key={i} variants={fadeUp} className="flex items-start gap-3">
                  <XCircle className="h-5 w-5 text-red-300 shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">{p}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Solutions — dark card with radial glow, no static gradient */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.18 }}
            className="relative rounded-2xl p-8 overflow-hidden bg-[#100909]"
          >
            {/* Radial glow — top-right */}
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#8C1212] opacity-20 blur-3xl pointer-events-none" />
            {/* Radial glow — bottom-left */}
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#F5A000] opacity-12 blur-2xl pointer-events-none" />

            <div className="relative">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-6">
                Avec Richard Prospection
              </h3>
              <motion.ul
                variants={container}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="space-y-4"
              >
                {solutions.map((s, i) => (
                  <motion.li key={i} variants={fadeUp} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#F5A000] shrink-0 mt-0.5" />
                    <span className="text-white/85 text-sm font-medium">{s}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>
        </div>

        {/* Bottom tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 80, damping: 18, delay: 0.5 }}
          className="text-center text-3xl md:text-5xl font-black text-gray-900 mt-20 max-w-3xl mx-auto leading-tight"
        >
          Vous nous donnez votre cible.{" "}
          <span className="brand-gradient-text">On remplit votre agenda.</span>
        </motion.p>
      </div>
    </section>
  );
}
