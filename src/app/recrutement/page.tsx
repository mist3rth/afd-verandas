import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { siege } from "@/content/agences";
import { images } from "@/content/produits";
import {
  buildCandidatureMailto,
  offresEmploi,
  recrutementEtapes,
  recrutementFaq,
} from "@/content/recrutement";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { RecrutementParallaxHero } from "@/components/sections/RecrutementParallaxHero";

export const metadata = buildMetadata({
  title: "Recrutement : rejoignez nos équipes salariées AFD",
  description:
    "CDI menuisier-poseur, serrurier-métallier, technicien chiffreur Bureau d'Études et Direction Marketing Product AI-Driven : rejoignez AFD (La Châtre 36, Montluçon 03, Courtry 77, Grenoble 38).",
  path: "/recrutement/",
});

export default function RecrutementPage() {
  return (
    <>
      <PageBanner
        title="Recrutement : rejoignez nos équipes salariées"
        description="Depuis 1993, nous misons sur des équipes internes stables et qualifiées. Aucune sous-traitance : votre savoir-faire fait la réputation d'AFD."
        breadcrumbLabel="Recrutement"
        path="/recrutement/"
      />

      {/* Niveau 1 : Marque Employeur & présentation */}
      <section className="w-full px-4 pt-[30px] pb-14 sm:px-[30px] sm:py-16">
        <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full min-w-0 overflow-hidden rounded-2xl border border-border bg-surface-alt lg:col-span-6">
            <Image
              src={images.atelierFabricationAfd}
              alt="Collaborateur AFD assemblant une menuiserie aluminium sur-mesure dans l'atelier de La Châtre (36)"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={75}
              className="object-cover"
            />
            <span className="absolute left-4 top-4 inline-flex items-center rounded-md bg-ink/85 px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-white ring-1 ring-white/15 backdrop-blur-xs">
              165 salariés · 4 sites en France
            </span>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Carrières &amp; savoir-faire
            </p>
            <h2 className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-3xl sm:leading-9">
              Donnez de l&apos;élan à votre métier chez un fabricant français en
              circuit court
            </h2>
            <p className="text-base leading-relaxed text-muted">
              De notre usine de La Châtre (36) à nos showrooms de Montluçon
              (03), Courtry (77) et Grenoble (38), nous maîtrisons l&apos;ensemble
              de la chaîne : conception 3D au Bureau d&apos;Études, usinage
              numérique, métallerie, conseil client et pose 100 % salariée.
            </p>
            <ul className="space-y-2.5 text-sm text-ink">
              {[
                "Embauches directes en CDI ou alternance au sein d'équipes à taille humaine",
                "Chantiers régionaux autour de votre agence de rattachement",
                "Candidature simple par e-mail avec CV et lettre de motivation, réponse directe",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild size="lg">
                <a href="#offres-emploi">
                  <span>Découvrir nos postes ouverts</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={buildCandidatureMailto(siege.email)}>
                  <Mail className="h-4 w-4 text-brand" aria-hidden="true" />
                  <span>Candidature spontanée (CV + LM)</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 2 : Image parallaxe + 3 piliers employeur */}
      <RecrutementParallaxHero />

      {/* Niveau 3 : Grille des postes ouverts (cartes 100 % cliquables) */}
      <section
        id="offres-emploi"
        aria-labelledby="offres-emploi-title"
        className="w-full scroll-mt-24 px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Postes ouverts
            </p>
            <h2
              id="offres-emploi-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Nos opportunités sur nos 4 bassins d&apos;emploi
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Cliquez sur une offre pour consulter le détail complet des
              missions, les avantages du poste et envoyer votre CV accompagné
              de votre lettre de motivation.
            </p>
          </div>
          <p className="text-sm font-semibold text-ink">
            {offresEmploi.length} postes ouverts en ce moment
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offresEmploi.map((offre) => (
            <article
              key={offre.slug}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:border-brand/35 hover:shadow-md has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                <Image
                  src={offre.image}
                  alt={offre.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center rounded-md bg-ink/85 px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-white ring-1 ring-white/15 backdrop-blur-xs">
                  {offre.pole}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-brand/10 px-2 py-0.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-brand">
                      {offre.contrat}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-muted">
                      {offre.reference}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-ink">
                    <Link
                      href={`/recrutement/${offre.slug}/`}
                      aria-label={`${offre.titre}, voir le détail de l'offre et postuler`}
                      className="transition-colors after:absolute after:inset-0 after:z-10 focus:outline-none group-hover:text-brand"
                    >
                      {offre.titre}
                    </Link>
                  </h3>
                  <div className="mt-2.5 flex items-start gap-2 text-xs font-semibold text-ink/85">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white"
                    >
                      <MapPin className="h-3 w-3" />
                    </span>
                    <span className="leading-snug">{offre.lieux}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {offre.accroche}
                  </p>
                </div>

                <div className="mt-5 space-y-4 border-t border-border pt-4">
                  <ul className="space-y-1.5 text-xs leading-relaxed text-ink">
                    {offre.pointsCles.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand underline-offset-4 group-hover:underline"
                  >
                    <span>Voir l&apos;offre &amp; postuler</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Niveau 4 : La vie chez AFD (2 cartes split rouge & bleu nuit) */}
      <section
        aria-labelledby="environnement-afd-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Environnement de travail
            </p>
            <h2
              id="environnement-afd-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              L&apos;usine du Berry et nos 4 agences régionales : un collectif
              soudé
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Rejoindre AFD, c&apos;est intégrer une entreprise industrielle
              indépendante où l&apos;on connaît ses collègues par leur prénom et
              où chaque chantier compte.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.recrutementUsineLaChatre}
                  alt="Vue aérienne de l'usine de fabrication, des ateliers métallerie, du siège et du hall d'exposition AFD à La Châtre dans l'Indre (36)"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Usine, métallerie &amp; Bureau d&apos;Études à La Châtre
                    (36)
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Notre site historique regroupe la production aluminium et
                    acier, les centres d&apos;usinage numérique, le pôle
                    chiffreur/3D et la direction générale.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "Ateliers équipés pour le travail propre de l'aluminium et de l'acier",
                    "Compagnonnage et transmission directe entre seniors et alternants",
                    "Circuit court de décision sans lourdeur administrative",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-ink text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0.12} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-black/25 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.recrutementAgencesProximite}
                  alt="Agence et showroom régional AFD à Seyssinet-Pariset près de Grenoble (38)"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    4 agences de proximité &amp; chantiers valorisants
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    La Châtre (36), Montluçon (03), Courtry (77) et Grenoble
                    (38) : des équipes locales soudées qui posent des ouvrages
                    durables chez nos clients.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "Interventions sur les départements de votre bassin sans grands déplacements",
                    "Échanges fluides entre poseurs, responsables techniques et conseillers",
                    "Note moyenne de 4,6/5 sur Eldo reflétant la fierté du travail bien fait",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#f25c66]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Niveau 5 : Parcours candidat en 4 étapes */}
      <section
        aria-labelledby="parcours-candidat-title"
        className="border-b border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Comment postuler
            </p>
            <h2
              id="parcours-candidat-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Un recrutement direct en 4 étapes, sans cabinet intermédiaire
            </h2>
            <p className="text-base leading-relaxed text-muted">
              De l&apos;envoi de votre CV et lettre de motivation jusqu&apos;à
              votre intégration en équipe, tout est géré directement par AFD.
            </p>
          </div>

          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {recrutementEtapes.map(({ step, titre, detail }) => (
              <li key={step} className="flex items-stretch gap-4">
                <div aria-hidden="true" className="flex flex-col items-center">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] bg-brand font-display text-base font-extrabold text-white">
                    {step}
                  </span>
                  <span className="w-[2px] flex-1 bg-brand/75" />
                </div>

                <div className="pb-2">
                  <h3 className="font-display text-lg font-extrabold leading-snug text-ink">
                    {titre}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Niveau 6 : Encadré Candidature spontanée */}
      <section
        aria-labelledby="candidature-spontanee-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="relative isolate overflow-hidden rounded-3xl bg-ink p-8 text-white shadow-sm sm:p-12">
          <HouseWatermarkMotion delay={0} />
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#ff8a92]">
                Candidature par e-mail
              </p>
              <h2
                id="candidature-spontanee-title"
                className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-white sm:text-3xl sm:leading-9"
              >
                Candidature spontanée ou réponse directe à une offre
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-slate-200">
                Transmettez votre <strong className="text-white">CV (PDF)</strong>{" "}
                et votre{" "}
                <strong className="text-white">lettre de motivation</strong>{" "}
                directement à notre direction à La Châtre en précisant le poste
                visé et votre secteur géographique (36, 03, 77 ou 38).
              </p>
              <ul className="space-y-2 text-sm text-slate-100">
                {[
                  `${site.legalName} : Siège & usine de La Châtre (36)`,
                  "Étude confidentielle et réponse directe sans cabinet intermédiaire",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#f25c66]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href={buildCandidatureMailto(siege.email)}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Envoyer mon CV &amp; ma lettre de motivation
                  </span>
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white/30 bg-white/10 text-white hover:bg-white/20 sm:w-auto"
              >
                <a href={`tel:${siege.telephoneE164}`}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Appeler le siège ({siege.telephone})</span>
                </a>
              </Button>
              <p className="text-xs text-slate-300">
                Adresse directe :{" "}
                <a
                  href={buildCandidatureMailto(siege.email)}
                  className="font-semibold text-white underline underline-offset-4 hover:text-[#ff8a92]"
                >
                  {siege.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 7 : FAQ Candidats */}
      <FaqSection
        title="Questions fréquentes des candidats"
        items={recrutementFaq}
      />
    </>
  );
}
