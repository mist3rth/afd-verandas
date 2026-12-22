"use client";

import { motion, useReducedMotion } from "framer-motion";

interface StatItem {
  readonly index: string;
  readonly category: string;
  readonly prefix?: string;
  readonly value: string;
  readonly unit?: string;
  readonly label: string;
}

const statsItems: readonly StatItem[] = [
  {
    index: "01",
    category: "Ancrage",
    value: "1993",
    label: "Année de création à La Châtre (36)",
  },
  {
    index: "02",
    category: "Solidité",
    prefix: "~",
    value: "29,5",
    unit: " M€",
    label: "Chiffre d'affaires industriel (2025)",
  },
  {
    index: "03",
    category: "Équipes",
    value: "165",
    unit: " salariés",
    label: "Collaborateurs internes AFD",
  },
  {
    index: "04",
    category: "Proximité",
    value: "14",
    unit: " dép.",
    label: "Couverture directe autour de 4 agences",
  },
];

export function AProposStatsRibbon() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-label="Chiffres clés AFD"
      className="mt-14 overflow-hidden rounded-3xl bg-ink text-white shadow-sm ring-1 ring-white/10"
    >
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-brand via-[#d93843] to-brand/30"
      />

      <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {statsItems.map((item, idx) => (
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
              <p className="font-display text-4xl font-extrabold tracking-tight tabular-nums text-white sm:text-[2.6rem]">
                {item.prefix ? (
                  <span className="text-[#f25c66]">{item.prefix}</span>
                ) : null}
                <span>{item.value}</span>
                {item.unit ? (
                  <span
                    className={
                      item.unit.length > 6
                        ? "text-2xl sm:text-3xl text-[#f25c66]"
                        : "text-[#f25c66]"
                    }
                  >
                    {item.unit}
                  </span>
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
