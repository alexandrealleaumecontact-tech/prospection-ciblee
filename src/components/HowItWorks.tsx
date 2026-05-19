"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { type Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 18 },
  },
};

const steps = [
  {
    number: "01",
    title: "Onboarding express",
    description:
      "En 48h, nous apprenons votre cible, votre offre et vos disponibilités. Nous construisons le script parfait pour votre secteur.",
    detail: "Jour 1–2",
  },
  {
    number: "02",
    title: "Lancement de la prospection",
    description:
      "Nos opérateurs francophones contactent vos prospects ciblés. Chaque appel est qualifié selon vos critères précis.",
    detail: "Jour 3",
  },
  {
    number: "03",
    title: "RDV dans votre agenda",
    description:
      "Les rendez-vous sont posés directement dans votre calendrier, aux horaires qui vous conviennent, sans friction.",
    detail: "En continu",
  },
  {
    number: "04",
    title: "Pilotage & ajustement",
    description:
      "Vous suivez vos résultats en temps réel. Montez, pausez ou ajustez le volume à la demande, sans préavis.",
    detail: "À votre rythme",
  },
];

export default function HowItWorks() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section className="py-24 bg-[#F7F3F2]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#C41818] mb-3">
            La méthode
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.0] tracking-tight">
            Opérationnel en{" "}
            <span className="brand-gradient-text">3 jours.</span>
          </h2>
          <p className="text-gray-500 text-lg mt-4">Résultats dès la première semaine.</p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              variants={card}
              whileHover={{
                scale: 1.02,
                y: -4,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
              className="relative bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md cursor-default"
            >
              {/* Animated number */}
              <motion.div
                className="text-8xl font-black brand-gradient-text mb-4 leading-none tabular-nums"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  delay: 0.1 + i * 0.12,
                  type: "spring",
                  stiffness: 180,
                  damping: 16,
                }}
              >
                {step.number}
              </motion.div>

              <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-orange-50 text-[#D85020] px-2.5 py-1 rounded-full mb-4">
                {step.detail}
              </span>

              <h3 className="text-base font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>

              {/* Connector line */}
              {i < steps.length - 1 && (
                <motion.div
                  className="hidden lg:block absolute top-10 -right-3 h-px bg-gradient-to-r from-gray-200 to-transparent w-7 z-10"
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.4, ease: "easeOut" }}
                  style={{ transformOrigin: "left" }}
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
