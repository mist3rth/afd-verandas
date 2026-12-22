import Image from "next/image";
import {
  CheckCircle2,
  CloudRain,
  Lightbulb,
  Sun,
  Wind,
} from "lucide-react";
import { images } from "@/content/produits";
import { AnimatedUnderline } from "@/components/ui/AnimatedUnderline";
import { RalFanDeck } from "./RalFanDeck";

const waveDelays = ["0s", "1.6s", "3.2s"] as const;
const heatingHighlights = ["Rayonnement doux", "Confort 4 saisons"] as const;
const solarOptions = ["Stores ZIP", "BSO", "Parois vitrées"] as const;
const bsoSlats = ["0ms", "35ms", "70ms", "105ms", "140ms"] as const;
const domotiqueSlats = [0, 1, 2, 3] as const;

const domotiqueSensors = [
  { id: "pluie", label: "Pluie", icon: CloudRain, activeOnHover: false },
  { id: "vent", label: "Vent", icon: Wind, activeOnHover: false },
  { id: "soleil", label: "Soleil", icon: Sun, activeOnHover: true },
] as const;

const lightTileClass =
  "relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md";

export function CustomizationSection() {
  return (
    <section
      id="personnalisation"
      aria-labelledby="personnalisation-title"
      className="border-y border-border bg-surface-alt"
    >
      <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
        <div className="max-w-2xl space-y-3">
          <h2
            id="personnalisation-title"
            className="font-display text-2xl font-extrabold text-ink sm:text-3xl"
          >
            <AnimatedUnderline variant="arc">Configurez</AnimatedUnderline>{" "}
            votre projet dans les moindres détails
          </h2>
          <p className="text-base leading-relaxed text-muted">
            Éclairage LED, chauffage, stores, coloris RAL et domotique :
            adaptez votre véranda, pergola ou menuiserie à votre mode de vie.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* Tuile 1 : Hero Bento sombre — Éclairage LED intégré */}
          <li className="group relative isolate flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl bg-[#14171c] p-6 text-white shadow-md sm:p-8 md:col-span-2 lg:col-span-7 lg:min-h-[280px]">
            <Image
              src={images.pergolaPoolHouse}
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              quality={75}
              className="object-cover object-center opacity-70 brightness-95 transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:opacity-95 group-hover:brightness-115"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-[#111419]/92 via-[#111419]/70 to-[#111419]/35 transition-opacity duration-500 ease-out group-hover:opacity-65"
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-amber-400/25 group-hover:text-amber-200">
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                Blanc chaud ou RGB · Variateur
              </span>
            </div>

            <div className="relative z-10 mt-10 max-w-lg space-y-2">
              <h3 className="font-display text-xl font-extrabold leading-snug text-white sm:text-2xl">
                Éclairage LED intégré
              </h3>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Bandeaux LED dimmables dans les lames ou spots encastrés dans
                les chevrons pour prolonger vos soirées toute l&apos;année.
              </p>
            </div>
          </li>

          {/* Tuile 2 : Chauffage infrarouge */}
          <li className={`${lightTileClass} infrared-card isolate lg:col-span-5 lg:min-h-[280px]`}>
            <Image
              src={images.chauffageInfrarouge}
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              quality={75}
              className="object-cover object-bottom translate-y-[10px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white from-38% via-white/90 via-60% to-white/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 right-6 z-20 flex h-8 w-8 items-center justify-center sm:top-7 sm:right-7"
            >
              <span className="absolute h-20 w-20 rounded-full bg-brand/15 blur-xl" />
              {waveDelays.map((delay) => (
                <span
                  key={delay}
                  className="infrared-wave absolute h-8 w-8 rounded-full border border-brand/45 bg-brand/10"
                  style={{ animationDelay: delay }}
                />
              ))}
              <span className="infrared-core relative h-7 w-7 rounded-full bg-brand shadow-[0_0_24px_rgba(149,19,27,0.45)]" />
            </div>

            <div className="relative z-10 space-y-3 pr-14">
              <h3 className="font-display text-xl font-extrabold leading-snug text-ink">
                Chauffage infrarouge
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Chauffages rayonnants discrets intégrés à la structure pour
                profiter de votre terrasse dès les premières fraîcheurs.
              </p>
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5 pt-4">
              {heatingHighlights.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-white/92 px-3 py-1 text-xs font-semibold text-ink shadow-2xs backdrop-blur-xs"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </li>

          {/* Tuile 3 : Stores & protections solaires */}
          <li className={`${lightTileClass} group lg:col-span-4`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-5 right-5 flex h-24 w-28 flex-col justify-between overflow-hidden rounded-2xl border border-amber-200/70 bg-gradient-to-br from-amber-100 via-amber-50 to-white p-2 shadow-2xs"
            >
              <span className="absolute -top-3 -right-3 h-14 w-14 rounded-full bg-amber-300/60 blur-md transition-all duration-500 group-hover:scale-90 group-hover:opacity-40" />
              <span className="absolute top-2.5 right-3 h-6 w-6 rounded-full bg-amber-400/70 shadow-[0_0_16px_rgba(251,191,36,0.65)] transition-all duration-500 group-hover:scale-90 group-hover:opacity-40" />
              {bsoSlats.map((delay) => (
                <span
                  key={delay}
                  style={{ transitionDelay: delay }}
                  className="relative z-10 h-2.5 w-full origin-top scale-y-[0.42] rounded-[2px] bg-slate-800/80 opacity-60 transition-all duration-500 ease-out group-hover:scale-y-100 group-hover:opacity-95"
                />
              ))}
            </div>

            <div className="relative space-y-3 pr-32">
              <h3 className="font-display text-lg font-extrabold leading-snug text-ink">
                Stores &amp; protections solaires
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Stores ZIP coupe-vent micro-perforés, brise-soleil orientables
                (BSO) et parois vitrées coulissantes contre le vent et le
                vis-à-vis.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-border/70 pt-4">
              {solarOptions.map((option) => (
                <span
                  key={option}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink/85"
                >
                  {option}
                </span>
              ))}
            </div>
          </li>

          {/* Tuile 4 : Couleurs & finitions RAL */}
          <li className={`${lightTileClass} ral-card group lg:col-span-4`}>
            <div className="space-y-3">
              <h3 className="font-display text-lg font-extrabold leading-snug text-ink">
                Couleurs &amp; finitions RAL
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Thermolaquage aluminium certifié Qualicoat dans toute la palette
                RAL, teintes sablées et bicoloration intérieur / extérieur.
              </p>
            </div>

            <RalFanDeck />
          </li>

          {/* Tuile 5 : Bento sombre tech — Domotique & capteurs météo */}
          <li className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#14171c] p-6 text-white shadow-md sm:p-7 lg:col-span-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -right-12 h-44 w-44 rounded-full bg-brand/25 blur-2xl transition-opacity duration-500 group-hover:opacity-90"
            />

            <div className="relative space-y-5">
              {/* Mini widget scénario météo */}
              <div
                aria-hidden="true"
                className="rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    Scénario météo
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {domotiqueSlats.map((idx) => (
                        <span
                          key={idx}
                          className="h-3 w-1.5 -rotate-[28deg] rounded-full bg-white/45 transition-all duration-500 ease-out group-hover:rotate-0 group-hover:bg-amber-300/90"
                        />
                      ))}
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-200 transition-colors duration-300 group-hover:border-amber-400/40 group-hover:bg-amber-400/15 group-hover:text-amber-200">
                      Auto
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  {domotiqueSensors.map(({ id, label, icon: SensorIcon, activeOnHover }) => (
                    <span
                      key={id}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2 py-1.5 text-xs font-semibold transition-colors duration-300 ${
                        activeOnHover
                          ? "border-white/15 bg-white/10 text-slate-200 group-hover:border-accent/60 group-hover:bg-accent/20 group-hover:text-white"
                          : "border-white/10 bg-white/[0.04] text-slate-300"
                      }`}
                    >
                      <SensorIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{label}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display text-lg font-extrabold leading-snug text-white">
                  Domotique &amp; capteurs météo
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  Pilotage centralisé sur smartphone ou télécommande avec
                  capteurs pluie, vent et soleil pour une gestion automatique.
                </p>
              </div>
            </div>

            <div className="relative mt-6 border-t border-white/15 pt-4">
              <p className="text-xs font-semibold text-slate-300">
                Pilotage smartphone
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
