"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Plus, Minus } from "lucide-react";

const benefits = [
  {
    index: "01",
    title: "Flexibilité totale",
    summary: "Vous décidez du volume, des horaires et du rythme.",
    detail:
      "Vous définissez combien de rendez-vous vous voulez, quand vous les voulez, et aux horaires qui facilitent vos déplacements terrain. Pausez, doublez le volume, reprenez à la carte, sans préavis, sans pénalité. Si pendant deux mois vous en voulez deux fois plus, on vous en donne deux fois plus.",
  },
  {
    index: "02",
    title: "Réactivité",
    summary: "Opérationnel en 3 jours. Ajustements sans délai.",
    detail:
      "Dès la signature, notre équipe construit votre script, qualifie votre cible et lance les appels. Les changements de cible ou de volume s'appliquent en 24h. Aucun process lourd, aucun délai contractuel.",
  },
  {
    index: "03",
    title: "Qualité des RDV",
    summary: "Uniquement des décideurs qui correspondent à vos critères.",
    detail:
      "Chaque rendez-vous est qualifié selon vos propres critères : secteur, taille d'entreprise, niveau de décision, maturité du projet. Vos commerciaux n'arrivent plus face à des prospects non qualifiés. Le pipeline est propre.",
  },
  {
    index: "04",
    title: "Service humain & dédié",
    summary: "Un opérateur qui connaît votre offre par cœur.",
    detail:
      "Pas de centre d'appel anonyme. Un opérateur dédié travaille exclusivement sur votre compte. Vous pouvez être mis en relation directe avec lui pour affiner le discours en temps réel. C'est un partenariat, pas une prestation.",
  },
  {
    index: "05",
    title: "100% Francophone",
    summary: "Votre image professionnelle préservée à chaque appel.",
    detail:
      "Tous nos opérateurs sont francophones natifs. Accent, vocabulaire, nuances culturelles : votre entreprise est représentée avec la même exigence que si vous faisiez l'appel vous-même.",
  },
];

export default function Benefits() {
  const [open, setOpen] = useState<string | null>("01");
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.06 });

  return (
    <section className="py-28 bg-[#100909]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
          className="mb-16 grid md:grid-cols-2 gap-6 items-end"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C1212]/80 mb-4">
              Pourquoi nous choisir
            </p>
            <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.0] tracking-tight">
              On s'adapte
              <br />
              <span className="text-white/25">à vous.</span>
            </h2>
          </div>
          <p className="text-white/40 text-lg leading-relaxed md:text-right">
            Pas de rigidité contractuelle. Pas de modèle standard.
            <br />
            Votre fonctionnement, vos règles.
          </p>
        </motion.div>

        {/* Editorial accordion list */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="divide-y divide-white/6"
        >
          {benefits.map((b, i) => {
            const isOpen = open === b.index;
            return (
              <motion.div
                key={b.index}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.07, type: "spring", stiffness: 80, damping: 18 }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : b.index)}
                  className="w-full text-left py-7 flex items-start gap-6 group"
                >
                  {/* Index */}
                  <span className="text-xs font-mono text-white/20 pt-1 w-8 shrink-0 group-hover:text-[#8C1212] transition-colors">
                    {b.index}
                  </span>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-4">
                      <h3
                        className={`text-2xl md:text-3xl font-black tracking-tight transition-colors duration-200 ${
                          isOpen ? "text-white" : "text-white/60 group-hover:text-white/90"
                        }`}
                      >
                        {b.title}
                      </h3>

                      <span
                        className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "border-[#8C1212] bg-[#8C1212]/20 text-white"
                            : "border-white/10 text-white/30 group-hover:border-white/25"
                        }`}
                      >
                        {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </div>

                    {/* Summary always visible when closed */}
                    {!isOpen && (
                      <p className="text-white/30 text-sm mt-1.5 leading-relaxed">
                        {b.summary}
                      </p>
                    )}

                    {/* Full detail with AnimatePresence */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ type: "spring", stiffness: 200, damping: 30 }}
                          className="overflow-hidden"
                        >
                          <p className="text-white/55 text-base leading-relaxed mt-4 max-w-2xl">
                            {b.detail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
