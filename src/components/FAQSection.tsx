"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const faqs = [
  {
    q: "Combien de temps pour démarrer ?",
    a: "En général 2 à 3 jours ouvrés. Après notre appel de découverte, nous collectons vos informations, construisons le script, et lançons la prospection. Pas de délai d'un mois, pas de procédure complexe.",
  },
  {
    q: "Puis-je choisir le nombre de RDV par semaine ?",
    a: "Oui, totalement. Vous définissez le volume cible et nous nous y tenons. Vous pouvez augmenter, réduire ou mettre en pause à tout moment, sans préavis ni pénalité.",
  },
  {
    q: "Qui prend les appels, des robots ou des humains ?",
    a: "Uniquement des opérateurs humains francophones. Pas de script robotique, pas d'IA vocale. Vos prospects parlent à de vraies personnes qui maîtrisent votre offre.",
  },
  {
    q: "Comment les RDV arrivent dans mon agenda ?",
    a: "Directement via Calendly ou votre outil de calendrier. Nous nous adaptons à votre système existant. Les RDV sont posés aux créneaux que vous avez définis, optimisés pour vos déplacements terrain si besoin.",
  },
  {
    q: "Que se passe-t-il si un RDV est annulé ou non présenté ?",
    a: "Nous avons un processus de confirmation avant chaque rendez-vous pour minimiser les no-shows. En cas de problème, nous reprospectons pour compenser sans frais supplémentaires.",
  },
  {
    q: "Vous travaillez avec quels secteurs ?",
    a: "Principalement des VRP, PME et éditeurs SaaS en B2B. Nous avons de l'expérience dans l'IT, le conseil, les services professionnels, l'industrie et le logiciel. Contactez-nous pour valider votre secteur.",
  },
  {
    q: "Y a-t-il un engagement minimum ?",
    a: "Non. Pas de contrat longue durée imposé. Nous préférons que vous restiez parce que vous êtes satisfait, pas parce que vous y êtes obligé.",
  },
];

export default function FAQSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-14"
        >
          <motion.p custom={0} variants={fadeUp} className="text-sm font-semibold uppercase tracking-widest text-[#C41818] mb-3">
            FAQ
          </motion.p>
          <motion.h2 custom={1} variants={fadeUp} className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.0] tracking-tight">
            Vos questions,
            <br />
            <span className="text-gray-300">nos réponses.</span>
          </motion.h2>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <Accordion multiple={false} className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} custom={i + 2} variants={fadeUp}>
                <AccordionItem
                  value={i}
                  className="bg-gray-50 rounded-xl border border-gray-100 px-6 data-[open]:border-orange-100 data-[open]:bg-orange-50/30 transition-colors"
                >
                  <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
