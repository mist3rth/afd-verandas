import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  Star,
  Users,
} from "lucide-react";
import {
  avisClients,
  eldoSynthesis,
  type PointFortIcon,
} from "@/content/avis";
import { site } from "@/content/site";
import { AnimatedUnderline } from "@/components/ui/AnimatedUnderline";

function PointFortBadgeIcon({ icon }: { icon: PointFortIcon }) {
  const cls = "h-4 w-4";
  switch (icon) {
    case "award":
      return <Award className={cls} aria-hidden="true" />;
    case "file-check":
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "clock":
      return <Clock className={cls} aria-hidden="true" />;
  }
}

function EldoLogo() {
  return (
    <svg
      viewBox="0 0 117 40"
      className="h-auto w-[84px] shrink-0 min-[400px]:h-9 min-[400px]:w-auto"
      fill="none"
      role="img"
      aria-label="Eldo"
    >
      {/* Bulle verte Eldo (pointe en bas à droite) */}
      <path
        d="M20 0.5C9.23 0.5 0.5 9 0.5 19.5C0.5 30 9.23 38.5 20 38.5C23 38.5 25.85 37.82 28.4 36.62L37.4 39.4C38.15 39.63 38.85 38.94 38.6 38.18L35.75 30.8C38.12 27.68 39.5 23.76 39.5 19.5C39.5 9 30.77 0.5 20 0.5Z"
        fill="#4ECF89"
      />
      {/* Maison blanche au centre de la bulle */}
      <path
        d="M19.55 8.85L11.55 14.05C11.2 14.28 11 14.67 11 15.08V27.1C11 27.6 11.4 28 11.9 28H28.1C28.6 28 29 27.6 29 27.1V15.08C29 14.67 28.8 14.28 28.45 14.05L20.45 8.85C20.18 8.67 19.82 8.67 19.55 8.85Z"
        fill="#FFFFFF"
      />
      {/* Wordmark "Eldo" en blanc */}
      {/* E */}
      <path
        d="M50 7H65C65.55 7 66 7.45 66 8V11C66 11.55 65.55 12 65 12H55V18H63.8C64.35 18 64.8 18.45 64.8 19V21.5C64.8 22.05 64.35 22.5 63.8 22.5H55V29.5H65C65.55 29.5 66 29.95 66 30.5V33.5C66 34.05 65.55 34.5 65 34.5H50C49.45 34.5 49 34.05 49 33.5V8C49 7.45 49.45 7 50 7Z"
        fill="#FFFFFF"
      />
      {/* l */}
      <path
        d="M69.5 5.5H73.5C74.05 5.5 74.5 5.95 74.5 6.5V28.3C74.5 29.3 75.2 29.9 76.3 29.9H77C77.55 29.9 78 30.35 78 30.9V33.4C78 33.95 77.55 34.4 77 34.4H75.2C71.1 34.4 68.5 32.1 68.5 28.1V6.5C68.5 5.95 68.95 5.5 69.5 5.5Z"
        fill="#FFFFFF"
      />
      {/* d */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M91.5 5.5H95.5C96.05 5.5 96.5 5.95 96.5 6.5V33.5C96.5 34.05 96.05 34.5 95.5 34.5H91.8C91.25 34.5 90.8 34.05 90.8 33.5V31.9C89.5 33.6 87.4 34.7 84.8 34.7C80.5 34.7 77.6 31.1 77.6 24.3C77.6 17.5 80.5 13.9 84.8 13.9C87.4 13.9 89.4 14.9 90.5 16.5V6.5C90.5 5.95 90.95 5.5 91.5 5.5ZM87.1 29.8C89.2 29.8 90.6 28 90.6 24.3C90.6 20.6 89.2 18.8 87.1 18.8C84.8 18.8 83.4 20.6 83.4 24.3C83.4 28 84.8 29.8 87.1 29.8Z"
        fill="#FFFFFF"
      />
      {/* o */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M107.75 13.9C113.1 13.9 116.8 18 116.8 24.3C116.8 30.6 113.1 34.7 107.75 34.7C102.4 34.7 98.7 30.6 98.7 24.3C98.7 18 102.4 13.9 107.75 13.9ZM107.75 18.7C105.6 18.7 104.3 20.7 104.3 24.3C104.3 27.9 105.6 29.9 107.75 29.9C109.9 29.9 111.2 27.9 111.2 24.3C111.2 20.7 109.9 18.7 107.75 18.7Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function EldoSynthesisSection() {
  const ratingFormatted = site.eldo.rating.toFixed(1).replace(".", ",");
  const fullStars = Math.round(site.eldo.rating);

  return (
    <section
      id="avis-clients"
      aria-labelledby="avis-clients-title"
      className="border-b border-border bg-surface-alt/60"
    >
      <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Colonne gauche : Carte identitaire Eldo */}
          <aside className="flex flex-col justify-between gap-6 rounded-3xl bg-[#101828] p-7 text-white shadow-sm sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <EldoLogo />
                <span className="inline-flex items-center gap-1.5 rounded-md border border-[#4ECF89]/30 bg-[#4ECF89]/15 px-3 py-1 text-xs font-bold text-[#4ECF89]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Avis contrôlés</span>
                </span>
              </div>

              <div className="border-t border-white/10 pt-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl font-black tracking-tight tabular-nums text-white">
                    {ratingFormatted}
                  </span>
                  <span className="font-display text-2xl font-bold text-slate-400">
                    / {site.eldo.best}
                  </span>
                </div>

                <div
                  role="img"
                  aria-label={`Note moyenne de ${ratingFormatted} sur ${site.eldo.best} sur Eldo`}
                  className="mt-3 flex items-center gap-1"
                >
                  {Array.from({ length: site.eldo.best }).map((_, index) => (
                    <Star
                      key={index}
                      className={`h-5 w-5 ${
                        index < fullStars
                          ? "fill-amber-400 text-amber-400"
                          : "fill-white/15 text-white/25"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Note moyenne issue des avis vérifiés collectés après
                  réception de chantier auprès de nos clients particuliers.
                </p>

                <figure className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm font-extrabold text-white">
                        {eldoSynthesis.avisMisEnAvant.auteur}
                      </span>
                      <span
                        role="img"
                        aria-label={`Note ${eldoSynthesis.avisMisEnAvant.note} sur ${site.eldo.best}`}
                        className="inline-flex items-center gap-0.5"
                      >
                        {Array.from({
                          length: eldoSynthesis.avisMisEnAvant.note,
                        }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                            aria-hidden="true"
                          />
                        ))}
                      </span>
                    </div>
                    <time className="text-xs text-slate-400">
                      le {eldoSynthesis.avisMisEnAvant.date}
                    </time>
                  </div>

                  <blockquote className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    &ldquo;{eldoSynthesis.avisMisEnAvant.commentaire}&rdquo;
                  </blockquote>

                  <figcaption className="mt-2.5 text-xs text-slate-400">
                    <span className="font-semibold text-white">
                      {eldoSynthesis.avisMisEnAvant.signataires}
                    </span>{" "}
                    · {eldoSynthesis.avisMisEnAvant.projet}
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5">
              <Link
                href="/magazine/satisfaction-clients-note-4-6-sur-5-eldo/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-white transition-colors hover:text-[#4ECF89] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Notre engagement satisfaction</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          {/* Colonne droite : Synthèse "Ce que les clients apprécient" + 4 points forts */}
          <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-9 lg:col-span-7">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                {eldoSynthesis.surtitre}
              </p>
              <h2
                id="avis-clients-title"
                className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl"
              >
                Ce que les clients{" "}
                <AnimatedUnderline variant="arc">apprécient</AnimatedUnderline>
              </h2>

              <p className="mt-5 border-l-4 border-brand pl-4 text-[14px] leading-[18px] text-muted sm:text-base sm:leading-relaxed">
                {eldoSynthesis.resume}
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {eldoSynthesis.pointsForts.map(({ icon, titre, detail }) => (
                <article
                  key={titre}
                  className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface p-4"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-white"
                  >
                    <PointFortBadgeIcon icon={icon} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-extrabold text-ink">
                      {titre}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Cartes d'avis clients vérifiés (affichées automatiquement dès ajout dans src/content/avis.ts) */}
        {avisClients.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {avisClients.map((avis) => (
              <article
                key={avis.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-base font-extrabold text-ink">
                      {avis.auteur}
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-bold text-brand">
                      {avis.note.toFixed(1).replace(".", ",")} ★
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-muted">
                    {avis.projet} · {avis.localisation}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink">
                    &ldquo;{avis.commentaire}&rdquo;
                  </p>
                </div>
                <p className="mt-4 border-t border-border pt-3 text-xs text-muted">
                  {avis.agence} · {avis.date}
                </p>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
