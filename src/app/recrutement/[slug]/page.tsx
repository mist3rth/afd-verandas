import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { getAgence, siege } from "@/content/agences";
import {
  buildCandidatureMailto,
  getOffreBySlug,
  offresEmploi,
} from "@/content/recrutement";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/button";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";
import { MobileCarousel } from "@/components/ui/MobileCarousel";
import { PageBanner } from "@/components/sections/PageBanner";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return offresEmploi.map((offre) => ({ slug: offre.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const offre = getOffreBySlug(slug);
  if (!offre) return {};

  return buildMetadata({
    title: `${offre.titre} (${offre.contrat})`,
    description: offre.accroche,
    path: `/recrutement/${offre.slug}/`,
  });
}

export default async function OffreEmploiDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const offre = getOffreBySlug(slug);
  if (!offre) notFound();

  const autresOffres = offresEmploi.filter((item) => item.slug !== offre.slug);
  const candidatureHref = buildCandidatureMailto(siege.email, offre);

  const jobPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: offre.titre,
    description: [...offre.presentation, ...offre.missions].join(" "),
    identifier: {
      "@type": "PropertyValue",
      name: site.legalName,
      value: offre.reference,
    },
    datePosted: offre.datePublicationIso,
    employmentType: "FULL_TIME",
    directApply: true,
    hiringOrganization: {
      "@id": `${site.url}/#organization`,
      "@type": "Organization",
      name: site.legalName,
      sameAs: site.url,
    },
    jobLocation: offre.agencesIds.map((agenceId) => {
      const agence = getAgence(agenceId);
      return {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          streetAddress: agence.rue,
          addressLocality: agence.ville,
          postalCode: agence.codePostal,
          addressCountry: "FR",
        },
      };
    }),
  };

  return (
    <>
      <JsonLd data={jobPostingJsonLd} />
      <PageBanner
        title={offre.titre}
        description={offre.accroche}
        breadcrumbLabel={offre.titre}
        path={`/recrutement/${offre.slug}/`}
        parentCrumb={{ label: "Recrutement", path: "/recrutement/" }}
      />

      <section className="w-full px-4 py-14 sm:px-[30px] sm:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Colonne gauche : détail complet du poste */}
          <div className="space-y-10 lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border bg-surface-alt shadow-xs">
              <Image
                src={offre.image}
                alt={offre.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 66vw, 100vw"
                quality={75}
                className="object-cover"
              />
              <span className="absolute left-4 top-4 inline-flex items-center rounded-md bg-ink/85 px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-white ring-1 ring-white/15 backdrop-blur-xs">
                {offre.pole}
              </span>
              <span className="absolute right-4 top-4 inline-flex items-center rounded-md bg-brand px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-white shadow-xs">
                {offre.contrat}
              </span>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                Présentation du poste
              </p>
              <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-3xl sm:leading-9">
                Votre rôle au sein des équipes AFD
              </h2>
              {offre.presentation.map((paragraphe) => (
                <p
                  key={paragraphe}
                  className="text-base leading-relaxed text-muted sm:text-[17px]"
                >
                  {paragraphe}
                </p>
              ))}
            </div>

            <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
              <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                Vos missions au quotidien
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-ink sm:text-base">
                {offre.missions.map((mission) => (
                  <li key={mission} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{mission}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
              <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                Votre profil &amp; savoir-faire
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-ink sm:text-base">
                {offre.profil.map((critere) => (
                  <li key={critere} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{critere}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                Vos conditions &amp; avantages chez AFD
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {offre.avantagesPoste.map(({ titre, detail }) => (
                  <article
                    key={titre}
                    className="rounded-2xl border border-border bg-surface-alt/60 p-5"
                  >
                    <h3 className="font-display text-base font-extrabold text-ink">
                      {titre}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Colonne droite sticky : candidature par e-mail (CV + lettre de motivation) */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
            <div className="relative isolate overflow-hidden rounded-3xl bg-ink p-7 text-white shadow-lg">
              <HouseWatermarkMotion delay={0} />
              <div className="relative z-10 space-y-6">
                <div>
                  <span className="inline-flex items-center rounded-md bg-brand px-3 py-1 font-mono text-xs font-extrabold uppercase tracking-wider text-white">
                    Réf. {offre.reference}
                  </span>
                  <h2 className="mt-4 font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Postuler à cette offre
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    Candidature directe sans intermédiaire auprès de notre
                    direction à La Châtre.
                  </p>
                </div>

                <dl className="space-y-3 border-y border-white/15 py-5 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Briefcase
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8a92]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-slate-300">Contrat</dt>
                      <dd className="font-semibold text-white">
                        {offre.contrat}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8a92]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-slate-300">Rythme</dt>
                      <dd className="font-semibold text-white">
                        {offre.tempsTravail}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8a92]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-slate-300">
                        Secteurs ouverts
                      </dt>
                      <dd className="font-semibold text-white">
                        {offre.lieux}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CalendarClock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8a92]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-slate-300">
                        Expérience &amp; démarrage
                      </dt>
                      <dd className="font-semibold text-white">
                        {offre.experience} · {offre.priseDePoste}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#ff8a92]">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Pièces à joindre à votre e-mail</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-100">
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#f25c66]"
                        aria-hidden="true"
                      />
                      <span>Votre CV à jour (format PDF conseillé)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#f25c66]"
                        aria-hidden="true"
                      />
                      <span>
                        Votre lettre de motivation précisant le secteur souhaité
                        (36, 03, 77 ou 38)
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <Button asChild size="lg" className="w-full">
                    <a href={candidatureHref}>
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Postuler par e-mail (CV + LM)</span>
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full border-white/30 bg-white/10 text-white hover:bg-white/20"
                  >
                    <a href={`tel:${siege.telephoneE164}`}>
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Échanger au {siege.telephone}</span>
                    </a>
                  </Button>
                  <p className="text-center text-xs leading-relaxed text-slate-300">
                    Ou envoyez directement votre dossier à{" "}
                    <a
                      href={candidatureHref}
                      className="font-semibold text-white underline underline-offset-4 hover:text-[#ff8a92]"
                    >
                      {siege.email}
                    </a>{" "}
                    avec la réf. {offre.reference}.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Autres offres ouvertes */}
      <section
        aria-labelledby="autres-offres-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-14 sm:px-[30px] sm:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                Carrières AFD
              </p>
              <h2
                id="autres-offres-title"
                className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-3xl sm:leading-9"
              >
                Autres postes ouverts chez AFD
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/recrutement/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Toutes les offres de recrutement</span>
              </Link>
            </Button>
          </div>

          <MobileCarousel
            ariaLabel="Autres postes ouverts chez AFD"
            desktopGridClassName="sm:grid-cols-1 lg:grid-cols-3"
            className="mt-8"
          >
            {autresOffres.map((item) => (
              <article
                key={item.slug}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:border-brand/35 hover:shadow-md has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    quality={75}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center rounded-md bg-ink/85 px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-white ring-1 ring-white/15 backdrop-blur-xs">
                    {item.contrat}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-ink">
                      <Link
                        href={`/recrutement/${item.slug}/`}
                        aria-label={`${item.titre}, voir le détail de l'offre`}
                        className="transition-colors after:absolute after:inset-0 after:z-10 focus:outline-none group-hover:text-brand"
                      >
                        {item.titre}
                      </Link>
                    </h3>
                    <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-ink/80">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{item.lieux}</span>
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="mt-5 inline-flex items-center gap-1.5 border-t border-border pt-4 text-sm font-bold text-brand underline-offset-4 group-hover:underline"
                  >
                    <span>Consulter l&apos;offre</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            ))}
          </MobileCarousel>
        </div>
      </section>
    </>
  );
}
