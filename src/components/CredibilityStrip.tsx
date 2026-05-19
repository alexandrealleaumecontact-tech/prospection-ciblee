"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, type: "spring", stiffness: 80, damping: 18 },
  }),
};

const figures = [
  { value: "7", unit: "ans", label: "d'expérience" },
  { value: "1 000+", unit: "", label: "rendez-vous posés" },
  { value: "100%", unit: "", label: "équipes formées en continu" },
];


export default function CredibilityStrip() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section
      className="py-20 bg-[#100909]"
      ref={ref}
      style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left — statement */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            custom={0}
            variants={fadeUp}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8C1212]/80 mb-4">
              Notre engagement
            </p>
            <p className="text-3xl md:text-4xl font-black text-white leading-snug">
              7 ans d'expérience,
              <br />
              <span className="text-white/35">plus de mille rendez-vous,</span>
              <br />
              des équipes formées en continu.
            </p>
          </motion.div>

          {/* Right — big stats */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-3 gap-6"
          >
            {figures.map((f, i) => (
              <motion.div
                key={f.label}
                custom={i + 1}
                variants={fadeUp}
                className="flex flex-col border-l border-white/8 pl-6 first:border-0 first:pl-0"
              >
                <span className="text-3xl md:text-5xl font-black text-white leading-none whitespace-nowrap">
                  {f.value}
                  {f.unit && (
                    <span className="text-xl md:text-2xl ml-1 text-[#8C1212]">{f.unit}</span>
                  )}
                </span>
                <span className="text-white/35 text-xs mt-2 leading-snug">{f.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
