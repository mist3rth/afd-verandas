"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Palette, ShieldCheck, Wrench } from "lucide-react";

const finitionsTuiles = [
  {
    icon: Wrench,
    titre: "Poignée encastrée, bâton & numéro incrusté",
    texte:
      "Poignée encastrée contemporaine ou bâton de maréchal extérieur (4 coloris sur gamme Classique), complétés en option par votre numéro de porte incrusté en façade.",
  },
  {
    icon: Palette,
    titre: "4 finitions : Champagne, Inox, Cuivre, Noir",
    texte:
      "Personnalisez décors et accessoires en Champagne, Inox brossé, Cuivre ou Noir brillant, avec thermolaquage garanti Qualicoat et QualiMarine®.",
  },
  {
    icon: ShieldCheck,
    titre: "Usine 8 600 m² & pose salariée en 1 jour",
    texte:
      "Fabrication dans le Berry à La Châtre (30 ans d'expérience) et pose soignée en rénovation ou dépose totale en une journée par nos équipes salariées.",
  },
] as const;

export function PortesEntreeFinitionsEditorial() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.45, margin: "0px 0px -110px 0px" }}
      className="mt-10 border-t border-border/80 pt-8"
    >
      <motion.h3
        variants={{
          hidden: { opacity: 0, y: 12 },
          visible: {
            opacity: 1,
            y: 0,
            transition: prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] },
          },
        }}
        className="font-display text-lg font-extrabold tracking-tight text-ink sm:text-xl"
      >
        Accessoires, finitions exclusives et fabrication à La Châtre
      </motion.h3>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {finitionsTuiles.map(({ icon: Icon, titre, texte }, index) => (
          <motion.article
            key={titre}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.55,
                      delay: 0.14 + index * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    },
              },
            }}
            className="rounded-2xl border border-border/80 bg-card/65 p-5 backdrop-blur-[2px] transition-colors duration-200 hover:border-border hover:bg-card/95"
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink text-white"
              >
                <Icon className="h-4 w-4" />
              </span>
              <h4 className="font-display text-[14px] leading-[18px] font-extrabold text-ink sm:text-base sm:leading-6">
                {titre}
              </h4>
            </div>
            <p className="mt-2.5 text-[14px] leading-[20px] text-muted sm:text-sm sm:leading-relaxed">
              {texte}
            </p>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
