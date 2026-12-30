import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  Layers,
  Lock,
  Palette,
  ShieldCheck,
  ThermometerSnowflake,
  Volume2,
} from "lucide-react";
import { brochures, fascicules } from "@/content/brochures";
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

const data = menuiseriesPages["portes-entree"];
const brochure = brochures["portes-entree"];

export const metadata = buildMetadata({
  title: data.metaTitle,
  description: data.metaDescription,
  path: data.slug,
});

const securiteModes = [
  {
    icon: Lock,
    titre: "Serrure 3 points, clé A2P & Mode Tranquillité",
    detail:
      "Cylindre certifié A2P et serrure 3 points : mise en sécurité en un seul claquement de porte, ou Mode « Tranquillité » pour sortir sans vos clés.",
  },
  {
    icon: ThermometerSnowflake,
    titre: "Profilé 70 mm & panneau isolant 80 mm",
    detail:
      "Âme en mousse polyuréthane haute densité (80 mm sur Solabloc) entre deux tôles aluminium de 2 mm, double vitrage Argon Warm Edge et seuil alu anodisé.",
  },
  {
    icon: Volume2,
    titre: "Fabrication à La Châtre (8 600 m²) & labels",
    detail:
      "30 ans de savoir-faire dans le Berry : Menuisier Certifié Profils, vitrages CEKAL et laquage garanti Qualicoat et QualiMarine® haute résistance.",
  },
] as const;

const stylesPortes = [
  {
    badge: "Ouvrant caché · 7 modèles",
    image: images.porteCardSolabloc,
    alt: "Porte d'entrée aluminium anthracite moulurée avec numéro 55 en laiton sur façade en pierre de taille",
    titre: "Gamme Solabloc — Ouvrant caché",
    accroche:
      "Ligne contemporaine et épurée dotée de paumelles invisibles, conçue pour conjuguer esthétique affleurante et isolation maximale.",
    points: [
      "Panneau 80 mm mousse PU haute densité entre 2 tôles alu de 2 mm",
      "Paumelles invisibles, seuil aluminium anodisé et serrure 3 points A2P",
      "Dimensions d'ouvrant : L. 700 à 1 050 mm × H. 2 000 à 2 200 mm",
    ],
  },
  {
    badge: "Parclosée · 10 modèles",
    image: images.porteCardClassique,
    alt: "Porte d'entrée aluminium gris anthracite avec bandeau vitré opalisé, inserts décoratifs, numéro 21 et bâton de maréchal",
    titre: "Gamme Classique — Lumière & décors",
    accroche:
      "Conçue pour laisser entrer la lumière naturelle dans votre hall grâce à ses vitrages opalisés et ses inserts décoratifs.",
    points: [
      "Double vitrage feuilleté sécurité jusqu'à 35 mm gaz Argon & Warm Edge",
      "Poignée encastrée ou bâton de maréchal extérieur disponible en 4 coloris",
      "Dimensions d'ouvrant : L. 700 à 1 000 mm × H. 2 000 à 2 200 mm",
    ],
  },
  {
    badge: "Sur-mesure modulable",
    image: images.porteCardFixesImposte,
    alt: "Ensemble porte d'entrée aluminium anthracite à décor courbe champagne, poignée encastrée et partie fixe latérale vitrée",
    titre: "Ensembles composés : fixes & imposte",
    accroche:
      "Selon la largeur de votre entrée, associez votre porte Solabloc ou Classique à une ou deux parties fixes latérales et/ou une imposte.",
    points: [
      "Pose seule, avec 1 ou 2 parties fixes vitrées et/ou imposte haute",
      "Passage généreux (dimension de passage 900 mm pour > 1 092 mm hors tout)",
      "9 coloris standards extérieurs + teintes hors standard ou secteur ABF",
    ],
  },
  {
    badge: "Intérieur & technique",
    image: images.porteInterieurSurMesure,
    alt: "Porte d'intérieur contemporaine sur-mesure en bois clair avec encadrement aluminium noir et poignée design",
    titre: "Portes d'intérieur & portes techniques sur-mesure",
    accroche:
      "Conçues selon votre mode d'ouverture en plusieurs couleurs et dans toutes les dimensions, nos portes d'intérieur et portes techniques s'adaptent à chaque pièce et usage du bâtiment.",
    points: [
      "Ouverture battante, coulissante, pivotante ou pliante au choix",
      "Matériaux disponibles : bois, aluminium, acier ou PVC",
    ],
  },
] as const;

type DoorConfigType = "simple" | "tierce-droite" | "double-tierce";

function DoorConfigSchema({ type }: { type: DoorConfigType }) {
  if (type === "simple") {
    return (
      <svg
        viewBox="0 0 36 46"
        className="h-11 w-9 text-ink/70"
        fill="none"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="32" height="42" stroke="currentColor" strokeWidth="2.2" />
        <path d="M7 7 L28 23 L7 39" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }
  if (type === "tierce-droite") {
    return (
      <svg
        viewBox="0 0 46 46"
        className="h-11 w-11 text-ink/70"
        fill="none"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="42" height="42" stroke="currentColor" strokeWidth="2.2" />
        <line x1="33" y1="2" x2="33" y2="44" stroke="currentColor" strokeWidth="2" />
        <path d="M7 7 L29 23 L7 39" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 56 46"
      className="h-11 w-14 text-ink/70"
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="52" height="42" stroke="currentColor" strokeWidth="2.2" />
      <line x1="13" y1="2" x2="13" y2="44" stroke="currentColor" strokeWidth="2" />
      <line x1="43" y1="2" x2="43" y2="44" stroke="currentColor" strokeWidth="2" />
      <path d="M17 7 L39 23 L17 39" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function DoorConfigurationsDiagram({
  configs,
}: {
  configs: readonly DoorConfigType[];
}) {
  return (
    <div
      role="img"
      aria-label="Configurations disponibles : porte 1 vantail, avec 1 partie fixe latérale ou avec 2 parties fixes latérales"
      className="mt-5 flex items-center gap-2.5 border-t border-border/70 pt-4"
    >
      {configs.map((config) => (
        <DoorConfigSchema key={config} type={config} />
      ))}
    </div>
  );
}

const cataloguePortes = [
  {
    nom: "CELTIA",
    specs: [
      "Porte aluminium parclosée",
      "Vitrage opalisé",
      "Poignée extérieure inox brossé",
      "2 décors inox brossé",
      "1 décor finition champagne",
    ],
    ref: "réf. P0407",
    configs: ["simple", "tierce-droite", "double-tierce"] as readonly DoorConfigType[],
    image: images.porteCatalogueCeltia,
    fit: "contain" as const,
    alt: "Porte d'entrée aluminium parclosée CELTIA réf. P0407 gris anthracite avec trois vitrages opalisés, décors inox brossé et champagne et poignée inox",
  },
  {
    nom: "ANAYA",
    specs: [
      "Porte aluminium Solabloc",
      "Poignée encastrée",
      "6 décors inox brossé",
      "Numéro de porte inox brossé",
    ],
    ref: "réf. P0713",
    configs: ["simple", "tierce-droite", "double-tierce"] as readonly DoorConfigType[],
    image: images.porteCatalogueAnaya,
    fit: "contain" as const,
    alt: "Porte d'entrée aluminium Solabloc ANAYA réf. P0713 gris anthracite avec six décors inox brossé et numéro de porte inox brossé",
  },
  {
    nom: "LAIA",
    specs: [
      "Porte aluminium Solabloc",
      "Poignée encastrée",
      "Décor Estompe finition champagne",
    ],
    ref: "réf. P1020",
    configs: ["simple", "tierce-droite", "double-tierce"] as readonly DoorConfigType[],
    image: images.porteCatalogueLaia,
    fit: "contain" as const,
    alt: "Porte d'entrée aluminium Solabloc LAIA réf. P1020 gris anthracite avec poignée encastrée et décor Estompe finition champagne",
  },
  {
    nom: "IDA",
    specs: [
      "Porte aluminium Solabloc",
      "Poignée encastrée",
      "2 décors inox brossé / champagne",
      "Numéro de porte noir brillant",
    ],
    ref: "réf. P0980",
    configs: ["simple", "tierce-droite", "double-tierce"] as readonly DoorConfigType[],
    image: images.porteCatalogueIda,
    fit: "contain" as const,
    alt: "Porte d'entrée aluminium Solabloc IDA réf. P0980 gris anthracite avec deux décors inox brossé et champagne, numéro de porte 38 noir brillant et deux parties fixes vitrées",
  },
] as const;

const techniquePiliers = [
  {
    icon: ShieldCheck,
    titre: "Panneau 80 mm & tôles alu 2 mm",
    detail:
      "Âme en mousse polyuréthane haute densité prise entre deux plaques d'aluminium de 2 mm d'épaisseur, serrure 3 points et cylindre A2P.",
  },
  {
    icon: ThermometerSnowflake,
    titre: "Profilé 70 mm & seuil anodisé",
    detail:
      "Profilé aluminium haute isolation de 70 mm commun aux deux gammes et seuil de porte en aluminium anodisé durable.",
  },
  {
    icon: Layers,
    titre: "Vitrage feuilleté CEKAL Argon",
    detail:
      "Double vitrage feuilleté de sécurité (28 mm sur Solabloc, jusqu'à 35 mm avec intercalaire Warm Edge sur Classique) rempli au gaz argon.",
  },
  {
    icon: Palette,
    titre: "Qualicoat & QualiMarine®",
    detail:
      "Fabrication à La Châtre (site de 8 600 m²) : Menuisier Certifié Profils et laquage certifié Qualicoat et QualiMarine® anti-corrosion.",
  },
] as const;

const renovationPortesPaliers = [
  {
    badge: "Sérénité immédiate",
    seuil: "Pose en 1 jour",
    sousSeuil: "Porte verrouillée dès le soir même",
    detail:
      "Dépose soignée de l'ancienne porte, mise en œuvre étanche par nos poseurs salariés et réglage complet de la serrure 3 points à cylindre A2P dans la journée.",
    featured: false,
    tag: undefined,
  },
  {
    badge: "Diagnostic bâti",
    seuil: "Rénovation ou dépose",
    sousSeuil: "Zéro dégradation de vos murs intérieurs",
    detail:
      "Adaptation sur dormant sain conservé sans reprise de maçonnerie, ou dépose totale du bâti pour maximiser la largeur de passage PMR.",
    featured: true,
    tag: "Sur-mesure intégral",
  },
  {
    badge: "RGE & Qualibat",
    seuil: "TVA 5,5 % & garanties",
    sousSeuil: "Garantie décennale & SAV local",
    detail:
      "Portes à haute performance thermique Ud éligibles à la TVA réduite en rénovation (logement de + de 2 ans) ou conformes RE2020 en neuf.",
    featured: false,
    tag: undefined,
  },
] as const;

const projetEtapes = [
  {
    step: "1",
    titre: "Prise de cotes précise à domicile",
    detail:
      "Un technicien-conseil relève vos dimensions exactes, contrôle l'aplomb du bâti existant et évalue le sens d'ouverture idéal.",
  },
  {
    step: "2",
    titre: "Choix du modèle, teinte & quincaillerie",
    detail:
      "Configurez panneau, vitrage, bâton de maréchal, finition déco ou numéro incrusté et visualisez le rendu sur votre façade.",
  },
  {
    step: "3",
    titre: "Fabrication sur-mesure & contrôle",
    detail:
      "Usinage aux cotes exactes de votre bâti avec réglage en atelier des paumelles invisibles, joints et serrure 3 points A2P.",
  },
  {
    step: "4",
    titre: "Pose en 1 journée & SAV local",
    detail:
      "Installation soignée par nos équipes salariées, réglage complet du verrouillage et suivi direct depuis votre agence AFD.",
  },
] as const;

export default function PortesEntreePage() {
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
            <div className="flex flex-wrap gap-3 pt-1">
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

      {/* Niveau 2 : Sécurité & confort thermique (2 colonnes + encart 5 points) */}
      <section
        aria-labelledby="securite-isolation-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Colonne gauche */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  Sécurité &amp; confort thermique
                </p>
                <h2
                  id="securite-isolation-title"
                  className="mt-2 font-display text-[20px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
                >
                  La signature de votre façade, verrouillée contre le froid
                </h2>
                <p className="mt-3 text-[14px] leading-[20px] text-muted sm:text-base sm:leading-relaxed">
                  En France,{" "}
                  <strong className="font-semibold text-ink">
                    80 % des cambrioleurs passent par l&apos;entrée principale
                  </strong>{" "}
                  pour commettre leur méfait. Équipées d&apos;un vitrage
                  feuilleté CEKAL résistant aux coups et à la déformation et
                  d&apos;une serrure 3 points à cylindre A2P verrouillée en un
                  claquement, nos portes découragent les intrusions tout en
                  offrant une meilleure isolation thermique et acoustique.
                </p>
              </div>

              <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 shadow-xs sm:px-8">
                {securiteModes.map(({ icon: Icon, titre, detail }, index) => (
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

            {/* Colonne droite : photo porte pleine design + encart 5 points */}
            <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:col-span-6 lg:min-h-full">
              <Image
                src={images.porteEntreeSecuriteIsolation}
                alt="Porte d'entrée contemporaine en aluminium gris anthracite avec quatre vitrages carrés dépolis, inserts inox horizontaux et bâton de maréchal sous porche moderne"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                quality={75}
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent"
              />

              <div className="relative z-10 m-4 rounded-2xl bg-ink/95 p-6 text-white shadow-xl ring-1 ring-white/10 backdrop-blur-xs sm:m-6 sm:p-7">
                <p className="font-display text-4xl font-extrabold tracking-tight tabular-nums text-white sm:text-5xl">
                  <span>80</span>{" "}
                  <span className="text-[#f25c66]">mm</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Panneau haute isolation Solabloc entre deux parements
                  aluminium de 2 mm, profilé 70 mm et serrure 3 points à clé
                  A2P posés en 1 journée.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 3 : Diversité de portes (Option 1 : 4 cartes photo bord à bord) */}
      <section
        aria-labelledby="styles-portes-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Collections &amp; styles
          </p>
          <h2
            id="styles-portes-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            {data.configurationsTitle}
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Gamme Solabloc à ouvrant caché (7 modèles), gamme Classique
            parclosée (10 modèles), ensembles avec fixes/imposte ou portes
            d&apos;intérieur : composez l&apos;ouverture adaptée à votre maison.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stylesPortes.map(({ badge, image, alt, titre, accroche, points }) => (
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
          ))}
        </div>
      </section>

      {/* Niveau 3b : Aperçu du catalogue portes (4 modèles + lien fascicule technique) */}
      <section
        aria-labelledby="catalogue-portes-title"
        className="border-t border-border bg-surface-alt/40"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                Aperçu du catalogue portes
              </p>
              <h2
                id="catalogue-portes-title"
                className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
              >
                Exemples de portes des gammes Solabloc &amp; Classique
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Découvrez quatre modèles représentatifs de nos collections
                aluminium fabriquées à La Châtre : 7 modèles Solabloc à ouvrant
                caché et 10 modèles Classique parclosés.
              </p>
            </div>

            <a
              href={fascicules["portes-entree"].href}
              download={fascicules["portes-entree"].filename}
              className="inline-flex items-center gap-2 text-sm font-bold text-brand underline-offset-4 hover:underline"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Télécharger le fascicule technique (PDF)</span>
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cataloguePortes.map(
              ({ nom, specs, ref, configs, image, fit, alt }) => (
                <article
                  key={nom}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-shadow duration-300 hover:shadow-md"
                >
                  <div
                    className={`relative aspect-[4/5] w-full overflow-hidden border-b border-border ${
                      fit === "contain" ? "bg-white p-3" : "bg-surface-alt"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                      quality={80}
                      className={
                        fit === "contain"
                          ? "object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          : "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      }
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-brand">
                        {nom}
                      </h3>
                      <ul className="mt-3 space-y-1 text-sm leading-snug text-muted">
                        {specs.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                      <p className="mt-2 text-sm font-medium text-ink/80">
                        {ref}
                      </p>
                    </div>

                    <DoorConfigurationsDiagram configs={configs} />
                  </div>
                </article>
              )
            )}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-5 shadow-2xs sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <FileDown
                className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-ink">
                <strong className="font-bold">
                  17 modèles aluminium et toutes les cotes techniques dans notre
                  fascicule
                </strong>{" "}
                (dimensions de passage, coupes des profilés 70 / 80 mm, nuancier
                9 teintes standards et finitions de décors).
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="shrink-0">
              <a
                href={fascicules["portes-entree"].href}
                download={fascicules["portes-entree"].filename}
              >
                <FileDown className="h-4 w-4 text-brand" aria-hidden="true" />
                <span>Consulter le fascicule Portes (PDF)</span>
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Niveau 4 : Ingénierie & sécurité (3 colonnes sombres) */}
      <section
        aria-labelledby="technique-portes-title"
        className="border-y border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Conception aluminium &amp; sécurité
            </p>
            <h2
              id="technique-portes-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Rigidité monobloc et isolation pérenne
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Chaque porte d&apos;entrée AFD associe profilés aluminium de forte
              épaisseur, quincaillerie de sûreté et contrôle d&apos;étanchéité
              strict avant livraison.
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
                alt="Contrôle et assemblage de précision sur châssis aluminium haute rigidité dans l'atelier AFD"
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

      {/* Niveau 5 : Options, vitrages & finitions (avec animation maison au scroll) */}
      <section
        aria-labelledby="options-portes-title"
        className="border-b border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Options &amp; personnalisation
            </p>
            <h2
              id="options-portes-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Confort au quotidien, couleurs et finitions exclusives
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Fermeture en un claquement, Mode « Tranquillité », 9 coloris
              structurels et 4 finitions de décors : personnalisez votre porte
              à l&apos;intérieur comme à l&apos;extérieur.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.porteOptionFermeture}
                  alt="Porte d'entrée aluminium gris anthracite équipée d'une barre de tirage horizontale inox, serrure 3 points A2P et tierce vitrée sur maison en pierre"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Fermeture au claquement &amp; Mode « Tranquillité »
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Mettez votre maison en sécurité d&apos;un simple geste en
                    partant, ou profitez de votre jardin sans risquer de vous
                    enfermer dehors.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "Mise en sécurité en un seul claquement (poignée encastrée ou bâton de maréchal)",
                    "Mode « Tranquillité » : sortez sans clés et ne verrouillez que lorsque nécessaire",
                    "Cylindre à clé A2P, serrure 3 points et option numéro de porte incrusté en façade",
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
                  src={images.porteOptionColorisDecors}
                  alt="Porte d'entrée aluminium Noir Basalt avec quatre hublots carrés à encadrements inox brossé, bâton de maréchal et vitrages opalisés CEKAL"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    9 coloris extérieurs, Noir Basalt &amp; décors
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Harmonisez la face extérieure avec votre façade et accordez
                    le panneau intérieur à la décoration de votre pièce de vie.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "9 teintes standards (Noir Structural, Gris Anthracite, Terra Sable, Vert Mousse, Bleu Saphir, Rouge Pourpre…) + hors standard",
                    "Intérieur standard ou avec inserts (inox ou blanc brillant), option Blanc ou Noir Basalt",
                    "Vitrages opalisés intimistes certifiés CEKAL laissant entrer la lumière sans vis-à-vis",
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

          <ProductFinitionsEditorial gamme="portes-entree" />
        </div>
      </section>

      {/* Niveau 6a : Remplacement, rénovation & TVA réduite */}
      <section
        aria-labelledby="renovation-portes-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Rénovation &amp; neuf
            </p>
            <h2
              id="renovation-portes-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Remplacement sur-mesure posé en une journée
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Votre logement a plus de 2 ans ? Profitez de nos certifications
              RGE et Qualibat, d&apos;une installation propre sans abîmer vos
              murs intérieurs et d&apos;une porte sécurisée dès le soir même.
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
          {renovationPortesPaliers.map(
            ({ badge, seuil, sousSeuil, detail, featured, tag }) => (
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
                    {tag && (
                      <span className="text-[11px] font-semibold text-slate-300">
                        {tag}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-6 font-display text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl ${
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
        aria-labelledby="parcours-portes-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Parcours AFD
            </p>
            <h2
              id="parcours-portes-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Du relevé sur place à la pose sans sous-traitance
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Un interlocuteur unique coordonne la configuration et la pose de
              votre porte d&apos;entrée avec nos équipes salariées.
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
