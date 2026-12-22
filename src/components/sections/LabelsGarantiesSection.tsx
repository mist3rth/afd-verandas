import Image from "next/image";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { images } from "@/content/produits";
import { AnimatedUnderline } from "@/components/ui/AnimatedUnderline";

const profilsCertifies = [
  { id: "menuisier", title: "Menuisier Certifié" },
  { id: "fabricant", title: "Fabricant Certifié" },
] as const;

const engagements = [
  "La qualité de l'accueil",
  "Le conseil",
  "La qualité des produits",
  "Les garanties professionnelles",
  "Le devis clair et détaillé",
  "La qualité de fabrication",
  "La qualité de la pose",
  "Le service après-vente",
  "Le respect de l'environnement",
  "La sécurité du personnel",
] as const;

export function LabelsGarantiesSection() {
  return (
    <section
      id="labels-garanties"
      aria-labelledby="labels-garanties-title"
      className="border-b border-border bg-card"
    >
      <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12">
          {/* Colonne gauche : Labels et garanties */}
          <div>
            <h2
              id="labels-garanties-title"
              className="font-display text-2xl font-extrabold text-ink sm:text-3xl"
            >
              <AnimatedUnderline variant="zigzag">
                Labels et garanties
              </AnimatedUnderline>
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
              Des qualifications reconnues qui attestent de la conformité de
              nos profilés aluminium, de notre fabrication française et du
              savoir-faire de nos poseurs salariés.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {profilsCertifies.map((badge) => (
                <div
                  key={badge.id}
                  className="flex min-h-[124px] flex-col items-center justify-between rounded-xl bg-[#0d0f12] p-3.5 text-center text-white shadow-xs"
                >
                  <span className="font-display text-xs font-extrabold uppercase leading-tight tracking-wide">
                    {badge.title}
                  </span>
                  <span className="my-1.5 flex w-full items-center gap-1.5 text-[9px] italic text-white/75">
                    <span className="h-px flex-1 bg-white/30" aria-hidden="true" />
                    <span>L&apos;alu naturellement</span>
                    <span className="h-px flex-1 bg-white/30" aria-hidden="true" />
                  </span>
                  <div className="leading-none">
                    <span className="block font-display text-base font-extrabold tracking-tight">
                      Profils
                    </span>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.22em] text-white/80">
                      Systèmes
                    </span>
                  </div>
                </div>
              ))}

              {/* Badge QUALIBAT */}
              <div className="flex min-h-[124px] flex-col items-center justify-between rounded-xl border border-border bg-white p-3 text-center shadow-xs">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 80 46"
                  className="h-10 w-16 text-[#0088ce]"
                  fill="none"
                >
                  <polygon points="40,3 76,43 4,43" fill="currentColor" opacity="0.14" />
                  <path
                    d="M40 5 L72 41 M40 12 L65 41 M40 19 L58 41 M40 26 L51 41 M40 5 L8 41 M40 12 L15 41 M40 19 L22 41 M40 26 L29 41"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="w-full space-y-1">
                  <span className="block rounded-sm bg-[#0088ce] px-2 py-0.5 font-display text-xs font-extrabold tracking-wide text-white">
                    QUALIBAT
                  </span>
                  <span className="block text-[9px] font-semibold uppercase tracking-tight text-slate-600">
                    La compétence pour référence
                  </span>
                </div>
              </div>

              {/* Badge RGE */}
              <div className="flex min-h-[124px] flex-col items-center justify-center gap-2 rounded-xl border border-border bg-white p-3.5 text-center shadow-xs">
                <span className="font-display text-3xl font-black tracking-tight text-[#4d438a]">
                  RGE
                </span>
                <span className="text-[10px] font-semibold leading-tight text-slate-600">
                  Reconnu Garant de l&apos;Environnement
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2 font-semibold text-ink">
                <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />
                <span>Certification NF</span>
              </span>
              <span aria-hidden="true" className="text-border">
                •
              </span>
              <span>Thermolaquage Qualicoat</span>
              <span aria-hidden="true" className="text-border">
                •
              </span>
              <span>Garantie décennale</span>
              <span aria-hidden="true" className="text-border">
                •
              </span>
              <span>PROFILS SYSTÈMES®</span>
            </div>
          </div>

          {/* Colonne droite : Image d'atelier sous la card + card blanche légèrement transparente par-dessus */}
          <div className="relative flex min-h-[380px] items-center overflow-hidden rounded-3xl border border-border bg-surface-alt p-5 shadow-sm sm:min-h-[420px] sm:p-8">
            <Image
              src={images.pergolaUsinageAluminium}
              alt="Assemblage de précision d'un profilé aluminium certifié dans l'atelier AFD"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              quality={75}
              className="object-cover object-center"
            />

            <div className="relative z-10 w-full rounded-2xl border border-white/80 bg-white/85 p-6 shadow-lg backdrop-blur-[3px] sm:p-7">
              <h3 className="font-display text-lg font-extrabold text-ink">
                Les 10 engagements du menuisier certifié
              </h3>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-flow-col sm:grid-rows-5">
                {engagements.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-ink"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
