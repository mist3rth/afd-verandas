"use client";

import { motion, useReducedMotion } from "framer-motion";

interface PergolaStatItem {
  readonly index: string;
  readonly category: string;
  readonly value: string;
  readonly accent?: string;
  readonly prefixAccent?: string;
  readonly label: string;
}

const pergolaStats: readonly PergolaStatItem[] = [
  {
    index: "01",
    category: "Orientation",
    value: "135",
    accent: "°",
    label: "Lames motorisées orientables et silencieuses",
  },
  {
    index: "02",
    category: "Structure",
    value: "100 %",
    accent: " Alu",
    label: "Aluminium extrudé thermolaqué Qualicoat",
  },
  {
    index: "03",
    category: "Météo",
    value: "4",
    accent: " saisons",
    label: "Étanchéité pluie, tenue vent et neige",
  },
  {
    index: "04",
    category: "Pose",
    value: "0",
    accent: " sous-traitance",
    label: "Fabrication La Châtre et pose salariée",
  },
];

export function PergolasStatsRibbon() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-label="Repères clés des pergolas bioclimatiques AFD"
      className="mt-14 overflow-hidden rounded-3xl bg-ink text-white shadow-sm ring-1 ring-white/10"
    >
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-brand via-[#d93843] to-brand/30"
      />

      <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {pergolaStats.map((item, idx) => (
          <motion.div
            key={item.index}
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="flex flex-col justify-between bg-ink p-7 sm:p-8"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">
                {item.category}
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-xs font-semibold tabular-nums text-[#f25c66]"
              >
                {item.index}
              </span>
            </div>

            <div className="mt-6">
              <p className="font-display text-4xl font-extrabold tracking-tight tabular-nums text-white sm:text-[2.45rem]">
                {item.prefixAccent ? (
                  <span className="text-[#f25c66]">{item.prefixAccent}</span>
                ) : null}
                <span>{item.value}</span>
                {item.accent ? (
                  <span className="text-[#f25c66]">{item.accent}</span>
                ) : null}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {item.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
