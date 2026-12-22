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
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 36 36"
        className="h-9 w-9 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M18 3C9.716 3 3 9.268 3 17c0 3.748 1.57 7.152 4.13 9.665L5.4 32.6a.9.9 0 0 0 1.186 1.074l5.86-2.164A15.86 15.86 0 0 0 18 32c8.284 0 15-6.268 15-14S26.284 3 18 3Z"
          fill="#4ECF89"
        />
        <path
          d="M12.5 17.5 16.2 21.2 23.8 13.6"
          stroke="#101828"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-2xl font-black lowercase tracking-tight text-white">
        eldo
      </span>
    </span>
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
