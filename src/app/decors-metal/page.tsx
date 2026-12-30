import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  Layers,
  Maximize2,
  Palette,
  Scissors,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { brochures, fascicules } from "@/content/brochures";
import { menuiseriesPages } from "@/content/menuiseries-pages";
import { images } from "@/content/produits";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";
import { CtaBand } from "@/components/sections/CtaBand";
import { MobileStickyCta } from "@/components/sections/MobileStickyCta";
import { ProductFinitionsEditorial } from "@/components/sections/ProductFinitionsEditorial";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";

const data = menuiseriesPages["decors-metal"];
const brochure = brochures["decors-metal"];

export const metadata = buildMetadata({
  title: data.metaTitle,
  description: data.metaDescription,
  path: data.slug,
});

const signatureModes = [
  {
    icon: Layers,
    titre: "Plus de 45 modèles au catalogue AFD",
    detail:
      "Motifs organiques, géométriques ou épurés (Uthred, Nooa, Oleg, Mikkel…) disponibles pour signer votre façade et votre jardin.",
  },
  {
    icon: ShieldCheck,
    titre: "Tôle aluminium ou acier jusqu'à 4 mm",
    detail:
      "Rigidité mécanique irréprochable et découpe nette haute précision jusqu'à 1500 × 3000 mm d'un seul tenant.",
  },
  {
    icon: Sun,
    titre: "Intimité sans assombrir votre terrasse",
    detail:
      "Les ajours laissent passer la lumière naturelle et l'air tout en filtrant efficacement le vis-à-vis et les coups de vent.",
  },
] as const;

const applicationsDecors = [
  {
    badge: "Portails & clôtures",
    image: images.decorCardPortail,
    alt: "Portail battant et portillon assortis gris anthracite personnalisés avec motifs floraux découpés au laser sur métal",
    titre: "Créez votre propre portail",
    accroche:
      "Intégrez un panneau découpé au laser dans votre portail battant, coulissant ou portillon piéton pour affirmer le caractère de votre entrée.",
    points: [
      "Insertion pleine hauteur, en frise horizontale ou sur vantail mixte",
      "Harmonisation directe avec les travées de clôture attenantes",
      "Compatible motorisation intégrée et finitions nuancier AFD",
    ],
  },
  {
    badge: "Garde-corps & escaliers",
    image: images.decorCardGardeCorps,
    alt: "Garde-corps métallique gris anthracite avec panneaux découpés au laser à motifs végétaux projetant des ombres au sol",
    titre: "Personnalisez votre garde-corps",
    accroche:
      "Associez sécurité anti-chute conforme aux normes et esthétique architecturale sur vos balcons, terrasses, escaliers ou mezzanines.",
    points: [
      "Tôle ajourée répondant aux exigences de sécurité et de rigidité",
      "Filtre la vue directe tout en laissant entrer lumière et ventilation",
      "Coordonné au style et à la teinte de votre façade",
    ],
  },
  {
    badge: "Brise-vue & claustras",
    image: images.decorCardBriseVue,
    alt: "Panneaux brise-vue et claustra métalliques gris anthracite découpés au laser installés sous une pergola",
    titre: "Composez votre brise-vue ou claustra",
    accroche:
      "Délimitez une terrasse, abritez une pergola bioclimatique ou fermez un côté de carport avec des panneaux décoratifs sans assombrir votre espace.",
    points: [
      "Grand format jusqu'à 1500 × 3000 mm pour brise-vue d'un seul tenant",
      "Pose sur muret, poteaux de jardin ou entre montants de pergola/carport",
      "Tôle aluminium ou acier jusqu'à 4 mm résistante aux vents et UV",
    ],
  },
  {
    badge: "Façades & habillages",
    image: images.decorCardFacade,
    alt: "Panneaux décoratifs en métal gris anthracite découpés au laser à motif bambou encadrant une fenêtre sur une façade contemporaine",
    titre: "Habillez vos façades & encadrements",
    accroche:
      "Sublimez un mur extérieur, un encadrement de fenêtre ou une paroi intérieure avec des panneaux décoratifs sur-mesure en aluminium ou acier.",
    points: [
      "Encadrement de fenêtres, tableaux architecturaux et habillages muraux",
      "Jeux de contraste saisissants avec la couleur de votre enduit ou bardage",
      "Fixation soignée en applique et thermolaquage durable résistant aux UV",
    ],
  },
] as const;

type MotifCatalogueItem = {
  nom: string;
  ref: string;
  image: (typeof images)[keyof typeof images];
  alt: string;
  matiere: string;
  specs: readonly string[];
};

const galerieMotifs: readonly MotifCatalogueItem[] = [
  {
    nom: "UTHRED",
    ref: "Réf. DL.0056",
    matiere: "Tôle aluminium / acier",
    specs: [
      "Épaisseur : jusqu’à 4 mm",
      "Format maximum : 1500 × 3000",
      "Coloris : au choix suivant nuancier AFD",
    ],
    image: images.decorMetalUthred,
    alt: "Panneau décor métal UTHRED référence DL.0056 en tôle aluminium ou acier gris anthracite découpé au laser",
  },
  {
    nom: "NOOA",
    ref: "Réf. DL.0008 V",
    matiere: "Tôle aluminium / acier",
    specs: [
      "Épaisseur : jusqu’à 4 mm",
      "Format maximum : 1500 × 3000",
      "Coloris : au choix suivant nuancier AFD",
    ],
    image: images.decorMetalNooa,
    alt: "Panneau décor métal NOOA référence DL.0008 V à motif galets organiques découpé au laser sur tôle aluminium ou acier",
  },
  {
    nom: "OLEG",
    ref: "Réf. DL.0032",
    matiere: "Tôle aluminium / acier",
    specs: [
      "Épaisseur : jusqu’à 4 mm",
      "Format maximum : 1500 × 3000",
      "Coloris : au choix suivant nuancier AFD",
    ],
    image: images.decorMetalOleg,
    alt: "Panneau décor métal OLEG référence DL.0032 à motif géométrique hexagonal découpé au laser sur tôle aluminium ou acier",
  },
  {
    nom: "MIKKEL",
    ref: "Réf. DL.0042",
    matiere: "Tôle aluminium / acier",
    specs: [
      "Épaisseur : jusqu’à 4 mm",
      "Format maximum : 1500 × 3000",
      "Coloris : au choix suivant nuancier AFD",
    ],
    image: images.decorMetalMikkel,
    alt: "Panneau décor métal MIKKEL référence DL.0042 à motif géométrique chevrons entrelacés découpé au laser sur tôle aluminium ou acier",
  },
];

const techniquePiliers = [
  {
    icon: Scissors,
    titre: "Découpe numérique nette & ébavurée",
    detail:
      "Finesse d'exécution sur les motifs floraux comme géométriques, avec arêtes propres et adoucies pour une manipulation et un usage quotidien sûrs.",
  },
  {
    icon: ShieldCheck,
    titre: "Aluminium ou acier jusqu'à 4 mm",
    detail:
      "Choix du métal et de l'épaisseur adapté à chaque contrainte : légèreté anticorrosion sur ouvrant motorisé ou forte rigidité en claustra plein vent.",
  },
  {
    icon: Maximize2,
    titre: "Panneaux monoblocs 1500 × 3000 mm",
    detail:
      "Format généreux jusqu'à 1,50 m par 3,00 m permettant de couvrir un vantail complet ou une haute paroi de pergola sans raccord intermédiaire.",
  },
  {
    icon: Palette,
    titre: "Thermolaquage haute résistance",
    detail:
      "Application d'une poudre thermodurcissable suivant le nuancier AFD, résistante aux rayons UV, aux intempéries et à la corrosion sans entretien lourd.",
  },
] as const;

const integrationDimensions = [
  {
    badge: "Rigidité calibrée",
    seuil: "Jusqu'à 4 mm",
    sousSeuil: "Tôle aluminium ou acier",
    detail:
      "Épaisseur sélectionnée selon l'usage : panneau léger sur portail motorisé, remplissage rigide de garde-corps ou claustra extérieur.",
    featured: false,
  },
  {
    badge: "Grand format",
    seuil: "1500 × 3000 mm",
    sousSeuil: "Dimensions maximales sans raccord",
    detail:
      "Permet de composer des brise-vue toute hauteur pour terrasse, pergola ou carport ainsi que des vantaux de portails panoramiques.",
    featured: true,
  },
  {
    badge: "Choix accompagné",
    seuil: "+45 motifs",
    sousSeuil: "Échantillons réels & nuancier AFD",
    detail:
      "Consultation des planches motifs et des échantillons de teintes en showroom ou à domicile pour valider l'harmonie avec votre façade.",
    featured: false,
  },
] as const;

const projetEtapes = [
  {
    step: "1",
    titre: "Sélection du motif sur échantillons",
    detail:
      "Choisissez parmi plus de 45 motifs du catalogue AFD avec votre conseiller à domicile ou dans l'un de nos 4 showrooms.",
  },
  {
    step: "2",
    titre: "Choix du support, format & coloris",
    detail:
      "Définissez tôle aluminium ou acier (jusqu'à 4 mm), dimensions sur-mesure (jusqu'à 1500 × 3000 mm) et teinte du nuancier AFD.",
  },
  {
    step: "3",
    titre: "Découpe laser & thermolaquage",
    detail:
      "Votre panneau est découpé avec précision et thermolaqué selon la teinte retenue pour s'intégrer à votre portail, garde-corps ou brise-vue.",
  },
  {
    step: "4",
    titre: "Pose sur-mesure par nos équipes",
    detail:
      "Installation soignée par nos poseurs salariés en harmonie parfaite avec l'ensemble de vos menuiseries extérieures AFD.",
  },
] as const;

export default function DecorsMetalPage() {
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
              src={images.decorsMetalVueEnsemble}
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

      {/* Niveau 2 : Comprendre la découpe laser sur-mesure (2 colonnes + encart +45 motifs) */}
      <section
        aria-labelledby="signature-decors-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Colonne gauche : carte en-tête + 3 piliers */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  Découpe laser sur-mesure
                </p>
                <h2
                  id="signature-decors-title"
                  className="mt-2 font-display text-[20px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
                >
                  Signez votre extérieur entre intimité, lumière et design
                </h2>
                <p className="mt-3 text-[14px] leading-[20px] text-muted sm:text-base sm:leading-relaxed">
                  Plus qu&apos;un simple panneau d&apos;occultation, la tôle
                  découpée au laser filtre les regards indiscrets tout en
                  projetant des jeux d&apos;ombres graphiques sur votre
                  terrasse, votre entrée ou votre balcon.
                </p>
              </div>

              <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 shadow-xs sm:px-8">
                {signatureModes.map(({ icon: Icon, titre, detail }, index) => (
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

            {/* Colonne droite : photo plein cadre + encart sombre flottant +45 motifs */}
            <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:col-span-6 lg:min-h-full">
              <Image
                src={images.decorsMetalDecoupeLaser}
                alt="Clôture et panneau brise-vue aluminium thermolaqué AFD délimitant un jardin contemporain"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                quality={75}
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent"
              />

              <div className="relative z-10 m-4 rounded-2xl bg-ink/95 p-6 text-white shadow-xl ring-1 ring-white/10 backdrop-blur-xs sm:m-6 sm:p-7">
                <p className="font-display text-[26px] leading-tight font-extrabold tracking-tight tabular-nums text-white min-[400px]:text-4xl min-[400px]:leading-[2.5rem] sm:text-5xl sm:leading-none">
                  <span>+45</span>{" "}
                  <span className="text-[#f25c66]">motifs laser</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Découpés sur tôle aluminium ou acier jusqu&apos;à 4 mm
                  d&apos;épaisseur et 1500 × 3000 mm d&apos;un seul tenant,
                  thermolaqués dans les coloris du nuancier AFD.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 3 : Applications (Portail, Garde-corps, Brise-vue) */}
      <section
        aria-labelledby="applications-decors-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Personnalisation extérieure &amp; intérieure
          </p>
          <h2
            id="applications-decors-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            {data.configurationsTitle}
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Créez un équipement unique qui signe votre propriété en associant
            motif découpé sur métal et teinte du nuancier AFD.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {applicationsDecors.map(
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

      {/* Niveau 3b : Aperçu du catalogue motifs (4 modèles + +45 motifs) */}
      <section
        aria-labelledby="galerie-motifs-title"
        className="border-t border-border bg-surface-alt/40"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                Aperçu du catalogue motifs
              </p>
              <h2
                id="galerie-motifs-title"
                className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
              >
                Exemples de décors découpés sur métal
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Découvrez quatre références emblématiques issues de notre
                collection de plus de 45 motifs végétaux, géométriques,
                organiques ou thématiques.
              </p>
            </div>

            <a
              href={fascicules["decors-metal"].href}
              download={fascicules["decors-metal"].filename}
              className="inline-flex items-center gap-2 text-sm font-bold text-brand underline-offset-4 hover:underline"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Télécharger le fascicule technique (PDF)</span>
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {galerieMotifs.map(({ nom, ref, matiere, specs, image, alt }) => (
              <article
                key={ref}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-shadow duration-300 hover:shadow-md"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-border bg-white p-3">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                    quality={80}
                    className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-extrabold tracking-tight text-ink">
                        {nom}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-brand">
                        {ref}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm font-semibold text-ink">
                      {matiere}
                    </p>

                    <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-muted">
                      {specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-1.5">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-5 shadow-2xs sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <FileDown
                className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-ink">
                <strong className="font-bold">
                  Plus de 45 motifs disponibles au catalogue AFD
                </strong>{" "}
                (motifs floraux, géométriques, abstraits ou sur-thème) à
                découvrir sur échantillons réels avec votre conseiller.
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="shrink-0">
              <a
                href={fascicules["decors-metal"].href}
                download={fascicules["decors-metal"].filename}
              >
                <FileDown className="h-4 w-4 text-brand" aria-hidden="true" />
                <span>Consulter le fascicule Décors métal (PDF)</span>
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Niveau 4 : Ingénierie métallerie & découpe laser (3 colonnes sombres) */}
      <section
        aria-labelledby="technique-decors-title"
        className="border-y border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Savoir-faire métallerie AFD
            </p>
            <h2
              id="technique-decors-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Précision de découpe laser et tenue extérieure durable
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Usinés aux cotes exactes de votre ouvrage métallique, nos panneaux
              décoratifs associent finesse du trait, rigidité mécanique et
              protection anticorrosion.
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
                src={images.atelierSoudureAfd}
                alt="Travail de précision en métallerie dans l'atelier AFD pour la fabrication de panneaux et structures sur-mesure"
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

      {/* Niveau 5 : Caractéristiques & finitions (2 cards horizontales + 3 Ghost cards) */}
      <section
        aria-labelledby="caracteristiques-decors-title"
        className="border-b border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Caractéristiques &amp; finitions
            </p>
            <h2
              id="caracteristiques-decors-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Tôles aluminium / acier &amp; nuancier AFD
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Une conception industrielle de précision adaptée aux dimensions de
              votre portail, garde-corps ou brise-vue.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.decorOptionToleLaser}
                  alt="Gros plan sur l'épaisseur de 4 mm et les bords nets ébavurés d'un panneau métallique découpé au laser AFD"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Tôle aluminium ou acier jusqu&apos;à 4 mm
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Des panneaux robustes découpés sur-mesure en grand format
                    pour s&apos;adapter à chaque projet architectural.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "Tôle aluminium / acier épaisseur jusqu'à 4 mm selon l'usage",
                    "Format maximum d'un seul tenant : 1500 × 3000 mm",
                    "Bords nets ébavurés assurant sécurité et rendu soigné de près",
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
                  src={images.decorOptionNuancierRal}
                  alt="Échantillons de tôles métalliques découpées au laser thermolaquées dans plusieurs teintes sablées et mates du nuancier AFD"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Large choix de coloris suivant nuancier AFD
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Accordez vos panneaux découpés à vos fenêtres, portes
                    d&apos;entrée, portails, vérandas ou pergolas AFD.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "Coloris au choix suivant le nuancier thermolaqué AFD",
                    "Haute tenue extérieure face aux UV, à la pluie et à la corrosion",
                    "Bicoloration possible entre cadre de l'ouvrage et panneau décoratif",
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

          <ProductFinitionsEditorial gamme="decors-metal" />
        </div>
      </section>

      {/* Niveau 6a : Dimensions & intégration (3 cards harmonisées) */}
      <section
        aria-labelledby="integration-decors-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Dimensions &amp; intégration
            </p>
            <h2
              id="integration-decors-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Des panneaux dimensionnés au millimètre pour chaque support
            </h2>
            <p className="text-base leading-relaxed text-muted">
              En création neuve comme en personnalisation d&apos;un aménagement
              extérieur, votre technicien-conseil définit l&apos;épaisseur, le
              mode de fixation et le degré d&apos;ajourage idéal.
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
          {integrationDimensions.map(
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
                        D&apos;un seul tenant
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
        aria-labelledby="parcours-decors-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Parcours AFD
            </p>
            <h2
              id="parcours-decors-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Du choix du motif à la pose de votre ouvrage
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Complétez directement votre portail, votre garde-corps ou votre
              brise-vue avec l&apos;aide de nos équipes salariées.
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
