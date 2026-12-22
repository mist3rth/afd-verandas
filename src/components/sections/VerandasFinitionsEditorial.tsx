"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Flame, Lightbulb, Palette } from "lucide-react";

const finitionsTuiles = [
  {
    icon: Lightbulb,
    titre: "Éclairage & domotique intégrés",
    texte:
      "Spots LED encastrés dans les chevrons ou le faux plafond de toiture plate, associés au pilotage centralisé de vos volets roulants et BSO par télécommande ou smartphone.",
  },
  {
    icon: Flame,
    titre: "Chauffage & confort acoustique",
    texte:
      "Conception thermique compatible chauffage central, pompe à chaleur air/air ou radiateur basse consommation, complétée par des vitrages à isolation phonique renforcée sous la pluie.",
  },
  {
    icon: Palette,
    titre: "Finitions & bi-coloration RAL",
    texte:
      "Large nuancier certifié Qualicoat permettant d'associer extérieur gris anthracite RAL 7016 et intérieur blanc lumineux, avec poignées coordonnées et seuils encastrés PMR.",
  },
] as const;

export function VerandasFinitionsEditorial() {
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
        Éclairage, confort intérieur et finitions sur-mesure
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
