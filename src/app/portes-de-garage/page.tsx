import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Car,
  CheckCircle2,
  FileDown,
  Lock,
  Palette,
  ShieldCheck,
  ThermometerSnowflake,
} from "lucide-react";
import { brochures } from "@/content/brochures";
import { menuiseriesPages } from "@/content/menuiseries-pages";
import { images } from "@/content/produits";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";
import { CtaBand } from "@/components/sections/CtaBand";
import { MobileStickyCta } from "@/components/sections/MobileStickyCta";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { ProductFinitionsEditorial } from "@/components/sections/ProductFinitionsEditorial";

const data = menuiseriesPages["portes-de-garage"];
const brochure = brochures["portes-de-garage"];

export const metadata = buildMetadata({
  title: data.metaTitle,
  description: data.metaDescription,
  path: data.slug,
});

const confortGarageModes = [
  {
    icon: ShieldCheck,
    titre: "Protection de vos véhicules et sécurisation de l'habitation",
    detail:
      "Protégez voitures, motos, vélos et équipements tout en renforçant la sécurité de l'accès garage grâce au verrouillage anti-relevage.",
  },
  {
    icon: ThermometerSnowflake,
    titre: "Barrière thermique 40 mm & joints périphériques",
    detail:
      "Les panneaux double paroi isolés et joints sur 4 côtés limitent efficacement les déperditions vers les pièces attenantes.",
  },
  {
    icon: Palette,
    titre: "Confort motorisé & personnalisation infinie AFD",
    detail:
      "Conçue à votre image : hublots inox, chatière, ventilation, portillon piéton, panneaux bicolores, motifs ou logo sur simple demande.",
  },
] as const;

const modelesGarage = [
  {
    badge: "Plafond ou latérale",
    image: images.porteGarage,
    alt: "Porte de garage sectionnelle motorisée gris anthracite posée en façade d'une maison contemporaine",
    titre: "Sectionnelle (plafond ou latérale / coulissante)",
    accroche:
      "Plusieurs panneaux articulés circulant sur rails au plafond ou le long du mur latéral pour une isolation thermique idéale.",
    points: [
      "Aucune emprise extérieure : recommandée pour les garages donnant sur la voie publique",
      "Optimisation maximale de l'espace intérieur et portillon piéton possible en option",
      "Ouverture partielle rapide en version coulissante latérale sans tout ouvrir",
    ],
  },
  {
    badge: "Plafond 100 % libre",
    image: images.porteGarageEnroulable,
    alt: "Fermeture de garage enroulable aluminium compacte préservant la liberté totale du plafond",
    titre: "Enroulable aluminium",
    accroche:
      "Composée de lames aluminium isolées qui s'enroulent proprement dans un coffre placé au-dessus de l'ouverture.",
    points: [
      "Aucun encombrement ni au mur ni au plafond pour vos rangements ou éclairages",
      "Adaptée aux garages disposant d'une retombée de linteau suffisante pour le coffre",
      "Ouverture verticale sans aucun débordement sur le trottoir ou l'allée",
    ],
  },
  {
    badge: "Alu, PVC ou Bois",
    image: images.porteGarageBattanteAlu,
    alt: "Porte de garage battante deux vantaux en aluminium gris anthracite intégrée à une maison en pierre et enduit clair",
    titre: "Battante (Alu, PVC ou Bois)",
    accroche:
      "Fonctionne comme un portail à battants avec un ou deux vantaux ouvrant sur l'extérieur ou l'intérieur, selon votre choix de matériau.",
    points: [
      "Disponible en aluminium, PVC ou bois selon le style de votre habitation",
      "Libère intégralement le volume intérieur du garage (murs et plafond 100 % libres)",
      "Accès piéton immédiat en n'ouvrant qu'un seul vantail au quotidien",
    ],
  },
  {
    badge: "Robuste & simple",
    image: images.porteGarageBasculante,
    alt: "Porte de garage basculante contemporaine gris anthracite à panneau unique sur garage pavillonnaire moderne",
    titre: "Basculante",
    accroche:
      "La structure la plus simple à mettre en place : un panneau rigide unique qui bascule vers le haut parallèlement au plafond.",
    points: [
      "Mécanique éprouvée, robuste et accessible pour garages standards ou collectifs",
      "Existe en version débordante ou non-débordante avec portillon piéton possible",
      "Motorisation fiable et personnalisation de teinte RAL ou finitions sur demande",
    ],
  },
] as const;

const techniquePiliers = [
  {
    icon: ThermometerSnowflake,
    titre: "Isolation renforcée & étanchéité",
    detail:
      "Panneaux isolés haute densité et joints souples en bas et en périphérie pour stopper courants d'air, poussière et humidité.",
  },
  {
    icon: Lock,
    titre: "Anti-relevage & détection d'obstacle",
    detail:
      "Verrouillage automatique sur rail moteur, profils anti-pince-doigts entre panneaux et arrêt instantané sur obstacle.",
  },
  {
    icon: Car,
    titre: "Adaptation à votre espace box",
    detail:
      "Étude précise de la retombée de linteau, des écoinçons latéraux et de la profondeur sous plafond avant fabrication.",
  },
  {
    icon: Palette,
    titre: "Décor & teintes RAL sur-mesure",
    detail:
      "Panneaux bicolores, hublots avec ou sans contour inox, motifs ou logos personnalisés coordonnés à votre façade.",
  },
] as const;

const renovationGarageSeuils = [
  {
    badge: "Bordure de voirie",
    seuil: "Zéro débordement",
    sousSeuil: "Conforme en limite de voie publique",
    detail:
      "En version sectionnelle (plafond ou latérale) ou enroulable, l'ouverture s'effectue sans aucun empiètement sur le trottoir ni sur votre allée.",
    featured: false,
  },
  {
    badge: "Contraintes bâti",
    seuil: "Tous garages",
    sousSeuil: "Plafond encombré ou linteau réduit",
    detail:
      "Tuyaux au plafond, faible retombée de linteau ou écoinçons étroits : nos techniciens sélectionnent la cinématique adaptée lors de la visite gratuite.",
    featured: true,
  },
  {
    badge: "Harmonie façade",
    seuil: "Pose salariée",
    sousSeuil: "Dépose, teintes RAL & SAV local",
    detail:
      "Coordination esthétique avec votre portail et votre porte d'entrée de même teinte RAL, dépose de l'ancienne porte et pose complète par nos salariés.",
    featured: false,
  },
] as const;

const projetEtapes = [
  {
    step: "1",
    titre: "Prise de cotes & étude d'encombrement",
    detail:
      "Un conseiller vérifie le linteau, les retombées, les dégagements latéraux et le débouché vers l'allée ou la voie publique.",
  },
  {
    step: "2",
    titre: "Choix du modèle & personnalisation",
    detail:
      "Sélectionnez cinématique, teinte RAL, hublots inox, portillon piéton, chatière, ventilation ou motorisation connectée.",
  },
  {
    step: "3",
    titre: "Fabrication aux dimensions exactes",
    detail:
      "Usinage sur-mesure de votre porte et préparation complète de la quincaillerie, des rails et des décors personnalisés.",
  },
  {
    step: "4",
    titre: "Pose salariée AFD & mise en service",
    detail:
      "Dépose de l'ancienne porte, pose soignée sans sous-traitance, réglage moteur/sécurités et SAV direct par votre agence.",
  },
] as const;

export default function PortesGaragePage() {
  return (
    <>
      <PageBanner
        title={data.title}
        description={data.bannerDescription}
        breadcrumbLabel={data.breadcrumbLabel}
        path={data.slug}
      />

      {/* Niveau 1 : Vue d'ensemble */}
      <section className="w-full px-4 pt-[30px] pb-14 sm:px-[30px] sm:py-14">
        <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full min-w-0 overflow-hidden rounded-2xl border border-border lg:col-span-7">
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              quality={75}
              className="object-cover"
            />
          </div>
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
              {data.introTitle}
            </h2>
            <p className="text-base text-muted leading-relaxed">
              {data.introText}
            </p>
            <ul className="space-y-2.5 text-sm text-ink">
              {data.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col items-start gap-3 pt-1">
              <Button asChild size="lg">
                <Link
                  href={`/demande-de-devis/?projet=${data.projectParam}`}
                  data-sticky-cta-trigger="true"
                >
                  <span>{data.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="justify-center text-center"
              >
                <a href={brochure.href} download={brochure.filename}>
                  <FileDown
                    className="hidden h-4 w-4 text-brand sm:block"
                    aria-hidden="true"
                  />
                  <span className="text-center">{brochure.label}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 2 : Protection & confort (2 colonnes + encart 40 mm) */}
      <section
        aria-labelledby="confort-garage-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  Protection &amp; confort
                </p>
                <h2
                  id="confort-garage-title"
                  className="mt-2 font-display text-[20px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
                >
                  Sécurisez votre garage et gagnez en confort au quotidien
                </h2>
                <p className="mt-3 text-[14px] leading-[20px] text-muted sm:text-base sm:leading-relaxed">
                  Chez Aluminium Fabrication Diffusion, nous concevons des
                  fermetures de garage robustes qui protègent votre foyer tout
                  en reflétant votre style jusque dans les moindres détails.
                </p>
              </div>

              <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 shadow-xs sm:px-8">
                {confortGarageModes.map(({ icon: Icon, titre, detail }, index) => (
                  <article key={titre} className="flex items-start gap-4 py-6">
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white ${
                        index % 2 === 0 ? "bg-brand" : "bg-ink"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[16px] leading-[20px] font-extrabold text-ink sm:text-lg sm:leading-7">
                        {titre}
                      </h3>
                      <p className="mt-2 text-[13px] leading-[17px] text-muted sm:text-sm sm:leading-relaxed">
                        {detail}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:col-span-6 lg:min-h-full">
              <Image
                src={images.porteGarageConfortIsolation}
                alt="Porte de garage sectionnelle isolée gris anthracite à panneaux rainurés larges parfaitement ajustée à une maison moderne"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                quality={75}
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent"
              />

              <div className="relative z-10 m-4 rounded-2xl bg-ink/95 p-6 text-white shadow-xl ring-1 ring-white/10 backdrop-blur-xs sm:m-6 sm:p-7">
                <p className="font-display text-4xl font-extrabold tracking-tight tabular-nums text-white sm:text-5xl">
                  <span>40</span>{" "}
                  <span className="text-[#f25c66]">mm</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Panneaux double paroi isolés haute densité, joints
                  périphériques 4 côtés et ouverture motorisée silencieuse sans
                  débordement sur la rue pour nos modèles sectionnels.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 3 : Les 4 modèles AFD (Grille 4 colonnes + badges marketing) */}
      <section
        aria-labelledby="modeles-garage-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Qualité et originalité AFD
          </p>
          <h2
            id="modeles-garage-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            {data.configurationsTitle}
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Le système d&apos;ouverture dépend de votre utilisation au quotidien
            et de l&apos;espace intérieur disponible : nous proposons tous les
            modèles sur-mesure.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {modelesGarage.map(
            ({ badge, image, alt, titre, accroche, points }) => (
              <article
                key={titre}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-shadow duration-300 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 1280px) 23vw, (min-width: 768px) 46vw, 100vw"
                    quality={75}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center rounded-md bg-ink/85 px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-white ring-1 ring-white/15 backdrop-blur-xs">
                    {badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-ink">
                      {titre}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {accroche}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-border pt-5 text-sm text-ink">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          )}
        </div>
      </section>

      {/* Niveau 4 : Ingénierie & fiabilité (3 colonnes sombres) */}
      <section
        aria-labelledby="technique-garage-title"
        className="border-y border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Conception &amp; sécurité
            </p>
            <h2
              id="technique-garage-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Robustesse mécanique et finitions durables
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Quincaillerie de guidage renforcée, verrouillage sécurisé et
              assemblage soigné pour supporter des milliers de cycles
              d&apos;ouverture sans faiblir.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-6 lg:grid-cols-3">
            <div className="flex flex-col gap-6">
              {techniquePiliers.slice(0, 2).map(({ icon: Icon, titre, detail }) => (
                <article
                  key={titre}
                  className="rounded-2xl border border-white/10 bg-ink p-7 text-white shadow-sm"
                >
                  <div className="flex items-center gap-3.5 min-[400px]:block">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-white"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-[16px] leading-snug font-extrabold text-white min-[400px]:mt-6 min-[400px]:text-lg min-[400px]:leading-7">
                      {titre}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 min-[400px]:mt-2.5">
                    {detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-border bg-surface-alt shadow-sm lg:min-h-[460px]">
              <Image
                src={images.pergolaUsinageAluminium}
                alt="Contrôle d'assemblage et de quincaillerie de précision dans l'atelier AFD"
                fill
                sizes="(min-width: 1024px) 32vw, 100vw"
                quality={75}
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-6">
              {techniquePiliers.slice(2, 4).map(({ icon: Icon, titre, detail }) => (
                <article
                  key={titre}
                  className="rounded-2xl border border-white/10 bg-ink p-7 text-white shadow-sm"
                >
                  <div className="flex items-center gap-3.5 min-[400px]:block">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-white"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-[16px] leading-snug font-extrabold text-white min-[400px]:mt-6 min-[400px]:text-lg min-[400px]:leading-7">
                      {titre}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 min-[400px]:mt-2.5">
                    {detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 5 : Options, décoration & portillon (2 cartes split + 3 Ghost cards) */}
      <section
        aria-labelledby="options-garage-title"
        className="border-b border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Options &amp; personnalisation infinie
            </p>
            <h2
              id="options-garage-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Équipements pratiques et décors sur simple demande
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Selon le modèle choisi, nos conseillers vous proposent un ensemble
              complet de motorisations, accès piétons et personnalisations
              esthétiques.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.porteGarageOptionPortillon}
                  alt="Porte de garage sectionnelle gris anthracite intégrant un portillon piéton discret à seuil bas"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Motorisation &amp; portillon piéton intégré
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Facilitez chacun de vos déplacements : ouvrez votre garage
                    à distance depuis votre véhicule ou entrez à pied en un
                    geste.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "Portillon piéton intégré avec seuil bas pour un passage direct à pied ou à vélo",
                    "Motorisation silencieuse à télécommande, digicode ou smartphone",
                    "Débrayage de secours intérieur/extérieur et détection automatique d'obstacle",
                  ].map((opt) => (
                    <li key={opt} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-ink text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0.12} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-black/25 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.porteGarageOptionHublots}
                  alt="Porte de garage sectionnelle gris anthracite équipée de hublots vitrés carrés à contour inox brossé"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Décoration &amp; équipements sur demande
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Nous laissons libre cours à vos envies pour concevoir une
                    fermeture unique adaptée à votre maison ou à votre activité.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "Hublots vitrés ronds, carrés ou panoramiques avec ou sans contour inox",
                    "Chatière intégrée et grilles de ventilation haute ou basse",
                    "Panneaux bicolores, stickers, motifs décoratifs ou logo sur demande",
                  ].map((opt) => (
                    <li key={opt} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#f25c66]"
                        aria-hidden="true"
                      />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

          <ProductFinitionsEditorial gamme="portes-de-garage" />
        </div>
      </section>

      {/* Niveau 6a : Rénovation & contraintes techniques (3 cartes harmonisées) */}
      <section
        aria-labelledby="renovation-garage-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Rénovation &amp; neuf
            </p>
            <h2
              id="renovation-garage-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Une solution adaptée à chaque garage, même sans dégagement
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Plafond encombré par des tuyaux, linteau bas ou sortie directe sur
              la rue : nos techniciens sélectionnent la cinématique la plus
              adaptée lors de la visite gratuite.
            </p>
          </div>

          <div className="shrink-0">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href={`/demande-de-devis/?projet=${data.projectParam}`}>
                <span>{data.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {renovationGarageSeuils.map(
            ({ badge, seuil, sousSeuil, detail, featured }) => (
              <article
                key={seuil}
                className={`flex flex-col justify-between rounded-3xl p-7 sm:p-8 ${
                  featured
                    ? "border border-ink bg-ink text-white shadow-md"
                    : "border border-border bg-card text-ink shadow-xs"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-md px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-wider ${
                        featured
                          ? "bg-brand text-white"
                          : "border border-border bg-surface-alt text-ink"
                      }`}
                    >
                      {badge}
                    </span>
                    {featured && (
                      <span className="text-[11px] font-semibold text-slate-300">
                        Sur-mesure intégral
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-6 font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
                      featured ? "text-white" : "text-ink"
                    }`}
                  >
                    {seuil}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs font-bold uppercase tracking-wider ${
                      featured ? "text-[#ff8a92]" : "text-brand"
                    }`}
                  >
                    {sousSeuil}
                  </p>
                </div>

                <p
                  className={`mt-6 border-t pt-5 text-sm leading-relaxed ${
                    featured
                      ? "border-white/15 text-slate-200"
                      : "border-border text-muted"
                  }`}
                >
                  {detail}
                </p>
              </article>
            )
          )}
        </div>
      </section>

      {/* Niveau 6b : Parcours AFD pleine largeur */}
      <section
        aria-labelledby="parcours-garage-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Parcours AFD
            </p>
            <h2
              id="parcours-garage-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              De la prise de cotes à la mise en service
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Un interlocuteur unique coordonne l&apos;étude, la
              personnalisation et l&apos;installation de votre porte de garage
              sans sous-traitance.
            </p>
          </div>

          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {projetEtapes.map(({ step, titre, detail }) => (
              <li key={step} className="flex items-stretch gap-4">
                <div
                  aria-hidden="true"
                  className="flex flex-col items-center"
                >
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

      {/* Niveau 7 : Réassurance & conversion */}
      <FaqSection title={data.faqTitle} items={data.faq} />
      <CtaBand title={data.ctaTitle} ctaLabel={data.ctaLabel} />
      <MobileStickyCta
        triggerSelector='[data-sticky-cta-trigger="true"]'
        href={`/demande-de-devis/?projet=${data.projectParam}`}
      />
    </>
  );
}
