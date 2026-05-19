"use client";

import { useState, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Info } from "lucide-react";

const CountUp = dynamic(() => import("react-countup"), { ssr: false });

const CALENDLY_URL = "https://calendly.com/richard-prospection";

/* ── Constants ── */
const RDV_PAR_MOIS = 20;        // avg delivered
const QUALIFICATION_RATE = 0.40; // 40% of RDV become opportunities
const INVESTMENT_EUROS = 1490;   // monthly investment placeholder

/* ── Format helpers ── */
function fmtEuros(n: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(n);
}
function fmtNum(n: number, decimals = 1) {
  return n.toLocaleString("fr-FR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/* ── Animated metric row ── */
function MetricRow({
  label,
  value,
  large = false,
  highlight = false,
  suffix = "",
  decimals = 0,
  separator = true,
}: {
  label: string;
  value: number;
  large?: boolean;
  highlight?: boolean;
  suffix?: string;
  decimals?: number;
  separator?: boolean;
}) {
  return (
    <div className={`flex items-baseline justify-between ${separator ? "border-b border-white/6 pb-4 mb-4" : ""}`}>
      <span className={`${large ? "text-sm font-semibold text-white/60 uppercase tracking-wider" : "text-sm text-white/50"}`}>
        {label}
      </span>
      <span
        className={`font-black tabular-nums ${
          highlight
            ? "brand-gradient-text text-5xl"
            : large
            ? "text-white text-lg"
            : "text-white text-base font-semibold"
        }`}
      >
        <CountUp
          end={value}
          duration={0.7}
          preserveValue
          decimals={decimals}
          decimal=","
          suffix={suffix}
          separator=" "
        />
      </span>
    </div>
  );
}

/* ── Slider with label ── */
function Slider({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
  hint?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-white/40 flex items-center gap-1.5">
          {label}
          {hint && (
            <span className="group relative cursor-help">
              <Info className="h-3.5 w-3.5 text-white/25" />
              <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 rounded-lg bg-[#1A1A1A] border border-white/10 px-3 py-2 text-[11px] text-white/60 opacity-0 group-hover:opacity-100 transition-opacity z-20 leading-snug">
                {hint}
              </span>
            </span>
          )}
        </span>
        <span className="brand-gradient-text text-2xl font-black tabular-nums">
          {format(value)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="brand-slider w-full"
        style={{ "--val": `${pct}%` } as React.CSSProperties}
      />
      <div className="flex justify-between mt-1.5">
        <span className="text-white/20 text-[11px]">{format(min)}</span>
        <span className="text-white/20 text-[11px]">{format(max)}</span>
      </div>
    </div>
  );
}

export default function ROICalculator() {
  const [contractValue, setContractValue] = useState(15000);
  const [closingRate, setClosingRate] = useState(20);

  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  const calc = useMemo(() => {
    const opportunites = Math.round(RDV_PAR_MOIS * QUALIFICATION_RATE);
    const newClients = opportunites * (closingRate / 100);
    const ca = newClients * contractValue;
    const roi = ca / INVESTMENT_EUROS;
    return { rdv: RDV_PAR_MOIS, opportunites, newClients, ca, roi };
  }, [contractValue, closingRate]);

  return (
    <section id="roi" className="py-28 bg-[#0C0707] overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
          className="mb-14"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#C41818] mb-4">
            Calculateur ROI
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.0] tracking-tight">
            Calculez votre retour
            <br />
            <span className="brand-gradient-text">sur investissement.</span>
          </h2>
        </motion.div>

        {/* Calculator grid */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, type: "spring", stiffness: 70, damping: 18 }}
          className="grid lg:grid-cols-2 gap-6"
        >
          {/* ── Left: Sliders ── */}
          <div className="bg-[#160C0C] border border-white/6 rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <Slider
                label="Valeur d'un contrat signé"
                value={contractValue}
                min={1000}
                max={100000}
                step={1000}
                format={(v) => fmtEuros(v)}
                onChange={setContractValue}
                hint="Chiffre d'affaires moyen généré par un nouveau client signé."
              />

              <Slider
                label="Taux de closing"
                value={closingRate}
                min={5}
                max={100}
                step={5}
                format={(v) => `${v} %`}
                onChange={setClosingRate}
                hint="Pourcentage de vos rendez-vous qualifiés que vous transformez en clients."
              />
            </div>

            {/* Info block */}
            <div className="mt-4 p-5 rounded-xl bg-white/4 border border-white/6">
              <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3">
                Ce que nous livrons
              </p>
              <div className="flex items-center justify-between">
                <span className="text-white/55 text-sm">RDV qualifiés / mois</span>
                <span className="text-white font-bold text-lg">{RDV_PAR_MOIS}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-white/55 text-sm">Taux de qualification</span>
                <span className="text-white font-bold text-lg">{QUALIFICATION_RATE * 100}%</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-white/55 text-sm">Opérationnel en</span>
                <span className="brand-gradient-text font-bold text-lg">3 jours</span>
              </div>
            </div>
          </div>

          {/* ── Right: Results panel ── */}
          <div className="bg-[#160C0C] border border-white/6 rounded-2xl p-8 flex flex-col">
            {/* Metric rows */}
            <div className="flex-1">
              <MetricRow label="RDV générés / mois" value={calc.rdv} />
              <MetricRow
                label={`Opportunités qualifiées (×${QUALIFICATION_RATE * 100}%)`}
                value={calc.opportunites}
              />
              <MetricRow
                label="Nouveaux clients estimés"
                value={calc.newClients}
                decimals={1}
              />
              <MetricRow
                label="CA généré estimé"
                value={calc.ca}
                suffix=" €"
              />
              <MetricRow
                label="Investissement mensuel"
                value={INVESTMENT_EUROS}
                suffix=" €"
                separator={false}
              />
            </div>

            {/* Divider */}
            <div className="my-6 h-px bg-white/8" />

            {/* ROI big display */}
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-white/35 mb-2">
                ROI estimé
              </p>
              <AnimatePresence mode="wait">
                <div className="flex items-baseline gap-2">
                  <span className="text-7xl font-black brand-gradient-text tabular-nums leading-none">
                    <CountUp
                      end={calc.roi}
                      duration={0.6}
                      preserveValue
                      decimals={1}
                      decimal=","
                      suffix="x"
                    />
                  </span>
                </div>
              </AnimatePresence>
              <p className="text-white/25 text-xs mt-3 italic leading-relaxed">
                Estimation basée sur nos performances moyennes observées.
                Résultats non garantis.
              </p>
            </div>

            {/* CTA */}
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-full brand-gradient text-white font-semibold text-base h-13 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                Réserver un appel
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </a>

            <p className="text-center text-white/25 text-xs mt-3">
              Sans engagement · Appel découverte 20 min
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
