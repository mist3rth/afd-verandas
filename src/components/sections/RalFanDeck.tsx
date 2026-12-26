"use client";

import { useState, type CSSProperties } from "react";

type RalSwatch = {
  code: string;
  name: string;
  hex: string;
  restDeg: number;
  openDeg: number;
  light?: boolean;
};

type BladeStyle = CSSProperties & {
  "--fan-rest": string;
  "--fan-open": string;
};

const ralSwatches = [
  {
    code: "RAL 7016",
    name: "Gris Anthracite Sablé",
    hex: "#2f353b",
    restDeg: -6,
    openDeg: -14,
    light: false,
  },
  {
    code: "RAL 2100",
    name: "Noir Sablé Futura",
    hex: "#1a1d21",
    restDeg: -1,
    openDeg: -3,
    light: false,
  },
  {
    code: "RAL 7035",
    name: "Gris Clair Texturé",
    hex: "#9aa0a6",
    restDeg: 4,
    openDeg: 8,
    light: false,
  },
  {
    code: "RAL 9016",
    name: "Blanc Pur Satiné",
    hex: "#f8fafc",
    restDeg: 9,
    openDeg: 19,
    light: true,
  },
  {
    code: "RAL 1247",
    name: "Bronze Cuivré",
    hex: "#5c4938",
    restDeg: 14,
    openDeg: 30,
    light: false,
  },
] as const satisfies readonly RalSwatch[];

export function RalFanDeck() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const active = ralSwatches[activeIndex] ?? ralSwatches[0];

  return (
    <div className="mt-6 flex flex-row items-end justify-between gap-3 border-t border-border/70 pt-5 sm:gap-4">
      <div
        role="group"
        aria-label="Nuancier de teintes RAL phares"
        className="relative h-20 w-24 shrink-0 pl-1 sm:w-28 sm:pl-2"
      >
        {ralSwatches.map((swatch, idx) => {
          const isActive = idx === activeIndex;
          const style: BladeStyle = {
            "--fan-rest": `${swatch.restDeg}deg`,
            "--fan-open": `${swatch.openDeg}deg`,
            zIndex: isActive ? 20 : ralSwatches.length - idx,
          };

          return (
            <button
              key={swatch.code}
              type="button"
              aria-pressed={isActive}
              aria-label={`${swatch.code} — ${swatch.name}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              style={style}
              className={`ral-blade group/blade absolute bottom-1 left-4 h-16 w-8 origin-[25%_88%] cursor-pointer overflow-hidden rounded-lg transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                swatch.light
                  ? "border border-slate-300 shadow-xs"
                  : "border border-black/15 shadow-sm"
              } ${isActive ? "ring-2 ring-brand ring-offset-2 ring-offset-card" : ""}`}
            >
              <span
                aria-hidden="true"
                className="block h-full w-full"
                style={{ backgroundColor: swatch.hex }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-300 group-hover/blade:opacity-100"
              />
              <span
                aria-hidden="true"
                className={`absolute bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full ${
                  swatch.light ? "bg-slate-400" : "bg-white/60"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="min-w-0 flex-1 space-y-1 text-right">
        <div className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`h-3 w-3 shrink-0 rounded-full ${
              active.light ? "border border-slate-300" : ""
            }`}
            style={{ backgroundColor: active.hex }}
          />
          <span className="font-display text-xs font-extrabold tracking-tight text-ink">
            {active.code}
          </span>
        </div>
        <p className="truncate text-xs font-medium text-muted">{active.name}</p>
        <p className="text-[11px] font-semibold text-ink/75">
          +100 teintes · Qualicoat · Bicoloration
        </p>
      </div>
    </div>
  );
}
