import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  KeyRound,
  Layers,
  Palette,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { brochures, fascicules } from "@/content/brochures";
import { menuiseriesPages } from "@/content/menuiseries-pages";
import { images } from "@/content/produits";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";
import { CtaBand } from "@/components/sections/CtaBand";
import { MobileStickyCta } from "@/components/sections/MobileStickyCta";
import { DecorsMetalCallout } from "@/components/sections/DecorsMetalCallout";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { PortailsCloturesFinitionsEditorial } from "@/components/sections/PortailsCloturesFinitionsEditorial";

const data = menuiseriesPages["portails-clotures"];
const brochure = brochures["portails-clotures"];

export const metadata = buildMetadata({
  title: data.metaTitle,
  description: data.metaDescription,
  path: data.slug,
});

const delimitationModes = [
  {
    icon: Palette,
    titre: "Aluminium SHAR-PEI®, bois ou acier",
    detail:
      "Nos conseillers vous guident vers la matière adaptée à votre climat : aluminium laqué SHAR-PEI® (Profils Systèmes®, y compris aspect bois Maohé® sans entretien), bois ou acier.",
  },
  {
    icon: Layers,
    titre: "Intimité totale, clarté ou style mixte",
    detail:
      "Choisissez votre degré d'occultation : panneaux pleins (lames droites ou inclinées), barreaudage ajouré, mixte avec traverse ou inserts contemporains en tôles perforées.",
  },
  {
    icon: KeyRound,
    titre: "Coulissant grandes largeurs ou battant motorisé",
    detail:
      "Ouvrez sans descendre de voiture : coulissant jusqu'aux très grandes dimensions ou battant 2 vantaux (motorisation avec serrure ou autobloquante) et interphone coordonné.",
  },
] as const;

const configurationsPortails = [
  {
    badge: "Grandes dimensions",
    image: images.portailCardCoulissant,
    alt: "Portail coulissant plein aluminium bleu lavande à lames verticales avec portillon assorti entre piliers enduits",
    titre: "Portail coulissant sur rail ou autoportant",
    accroche:
      "Privilégié pour les terrains à faible profondeur disposant d'un dégagement latéral, réalisable jusqu'aux très grandes largeurs.",
    points: [
      "Réalisable jusqu'en très grandes dimensions sans empiéter sur l'allée",
      "Déclinable en plein (lames droites/inclinées), barreaudé, mixte ou tôles perforées",
      "Motorisation intégrée fluide, serrure encastrée et feu clignotant",
    ],
  },
  {
    badge: "2 vantaux sur-mesure",
    image: images.portailCardBattant,
    alt: "Portail battant deux vantaux aluminium blanc mixte à soubassement plein en lames inclinées et barreaudage incurvé",
    titre: "Portail battant 2 vantaux (égaux ou inégaux)",
    accroche:
      "Recommandé avec une zone de dégagement intérieure profonde, ou ouvrant vers l'extérieur si votre propriété ne donne pas sur la voie publique.",
    points: [
      "Traverse haute droite, bombée, incurvée (chapeau de gendarme ou creuse) ou en biais",
      "2 options de motorisation : avec serrure ou moteur autobloquant",
      "Gonds réglables laqués et crapaudine réglable sur 3 plans à la pose",
    ],
  },
  {
    badge: "Accès piéton assorti",
    image: images.portailCardPortillon,
    alt: "Portillon piéton aluminium vert sombre à lames inclinées avec interphone sur pilier et portail chapeau de gendarme assorti",
    titre: "Portillon piéton coordonné",
    accroche:
      "Facilitez vos entrées quotidiennes à pied ou à vélo sans manœuvrer le portail principal, dans une harmonie esthétique totale.",
    points: [
      "Design, remplissage, forme et teinte identiques à votre portail",
      "Serrure encastrée, poignée aluminium laquée et gonds réglables",
      "Option gâche électrique pilotée depuis votre interphone ou visiophone",
    ],
  },
  {
    badge: "Intimité & délimitation",
    image: images.clotureBriseVueAlu,
    alt: "Clôture aluminium sur muret et panneau brise-vue assortis délimitant un jardin contemporain",
    titre: "Clôtures & brise-vue sur-mesure",
    accroche:
      "Délimitez durablement votre terrain et protégez votre jardin ou votre terrasse du vis-à-vis comme du vent avec élégance.",
    points: [
      "Travées pleines (lames droites ou inclinées), ajourées ou mixtes",
      "Brise-vue décoratifs en tôles perforées ou découpe laser sur métal AFD",
      "Pose sur muret existant ou scellement au sol dans toutes les teintes RAL & Maohé®",
    ],
  },
] as const;

const techniquePiliers = [
  {
    icon: ShieldCheck,
    titre: "Assemblages renforcés & serrure encastrée",
    detail:
      "Structure rigide conçue pour durer face aux vents et sollicitations quotidiennes, équipée d'une serrure encastrée sécurisée.",
  },
  {
    icon: Palette,
    titre: "Poignée & bouchons laqués à la teinte",
    detail:
      "Finition homogène : poignée en aluminium et bouchons des montants laqués dans la teinte exacte du portail, thermolaquage Qualicoat et bicoloration.",
  },
  {
    icon: Wrench,
    titre: "Gonds & crapaudine réglables 3 plans",
    detail:
      "Gonds réglables laqués et crapaudine réglable sur 3 plans permettant un ajustement millimétré des vantaux lors de l'installation.",
  },
  {
    icon: Users,
    titre: "Pose complète par nos salariés",
    detail:
      "Coordination maçonnerie, scellement, motorisation calibrée, photocellules, interphone et mise en service réalisés sans sous-traitance.",
  },
] as const;

const implantationSeuils = [
  {
    badge: "Allée profonde",
    seuil: "Portail battant",
    sousSeuil: "Intérieur ou extérieur hors voirie",
    detail:
      "Recommandé avec une zone de dégagement intérieure profonde, ou ouvrant vers l'extérieur si la propriété ne donne pas sur la voie publique.",
    featured: false,
  },
  {
    badge: "Refoulement latéral",
    seuil: "Portail coulissant",
    sousSeuil: "Jusqu'aux très grandes largeurs",
    detail:
      "Idéal pour optimiser la cour et garer vos véhicules au plus près : le vantail coulisse latéralement le long de la clôture ou du muret.",
    featured: true,
  },
  {
    badge: "Règles locales",
    seuil: "PLU & mairie",
    sousSeuil: "Déclaration préalable accompagnée",
    detail:
      "Vérification des règles du Plan Local d'Urbanisme (hauteurs, matériaux, teintes, ajourage) et aide au dossier de déclaration préalable.",
    featured: false,
  },
] as const;

const projetEtapes = [
  {
    step: "1",
    titre: "Visite terrain & relevé des dégagements",
    detail:
      "Un conseiller mesure votre passage, évalue la profondeur d'allée ou le refoulement latéral et vérifie les règles locales (PLU).",
  },
  {
    step: "2",
    titre: "Choix matériau, occultation & motorisation",
    detail:
      "Composez votre portail SHAR-PEI®, bois ou acier : niveau d'occultation, forme de traverse, palettes Profils Systèmes®, motorisation et interphone.",
  },
  {
    step: "3",
    titre: "Fabrication sur-mesure en neuf ou rénovation",
    detail:
      "Votre portail, votre portillon et vos travées de clôture sont fabriqués au millimètre selon les cotes exactes de votre propriété.",
  },
  {
    step: "4",
    titre: "Installation, réglage 3 plans & SAV local",
    detail:
      "Nos poseurs salariés posent et règlent l'ensemble (gonds, crapaudine 3 plans, télécommandes et interphone) avec suivi local.",
  },
] as const;

export default function PortailsCloturesPage() {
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

      {/* Niveau 2 : Comprendre la fermeture de propriété (2 colonnes + encart 100 % sur-mesure) */}
      <section
        aria-labelledby="delimitation-terrain-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Colonne gauche : carte en-tête + 3 piliers */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  Fermeture de jardin &amp; propriété
                </p>
                <h2
                  id="delimitation-terrain-title"
                  className="mt-2 font-display text-[20px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
                >
                  Délimitez votre terrain avec style et praticité
                </h2>
                <p className="mt-3 text-[14px] leading-[20px] text-muted sm:text-base sm:leading-relaxed">
                  Délimiter son terrain passe par deux actions complémentaires :
                  la pose d&apos;une clôture et celle d&apos;un portail. En
                  neuf comme en rénovation, AFD conçoit la fermeture idéale pour
                  votre jardin.
                </p>
              </div>

              <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 shadow-xs sm:px-8">
                {delimitationModes.map(({ icon: Icon, titre, detail }, index) => (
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

            {/* Colonne droite : photo plein cadre + encart sombre flottant 100 % sur-mesure */}
            <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:col-span-6 lg:min-h-full">
              <Image
                src={images.portailFermeturePropriete}
                alt="Portail battant sur-mesure noir à forme chapeau de gendarme, pointes décoratives et rosace dorée ouvrant sur une cour pavée"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                quality={75}
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent"
              />

              <div className="relative z-10 m-4 rounded-2xl bg-ink/95 p-6 text-white shadow-xl ring-1 ring-white/10 backdrop-blur-xs sm:m-6 sm:p-7">
                <p className="font-display text-[24px] leading-tight font-extrabold tracking-tight tabular-nums text-white min-[440px]:text-4xl min-[440px]:leading-[2.5rem] sm:text-5xl sm:leading-none">
                  <span>100 %</span>{" "}
                  <span className="text-[#f25c66]">sur-mesure</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Des milliers de combinaisons possibles en construction neuve
                  comme en rénovation : gamme aluminium SHAR-PEI®, bois ou
                  acier, 4 degrés d&apos;occultation et motorisation intégrée.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 3 : Configurations par type d'ouverture (4 cartes photo bord à bord + badges marketing) */}
      <section
        aria-labelledby="configurations-portails-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Ouvertures &amp; ensembles
          </p>
          <h2
            id="configurations-portails-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            {data.configurationsTitle}
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Système d&apos;ouverture, encombrement latéral ou profondeur de
            dégagement : chaque installation est optimisée selon l&apos;usage et
            la configuration de votre terrain.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {configurationsPortails.map(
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

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-5 shadow-2xs sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <FileDown
              className="mt-0.5 h-5 w-5 shrink-0 text-brand"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-ink">
              <strong className="font-bold">
                Tous nos modèles aluminium SHAR-PEI®, portillons et clôtures
                dans notre fascicule
              </strong>{" "}
              (degrés d&apos;occultation, formes de traverses, nuanciers Terra
              Cigala® &amp; tons bois Maohé®, motorisations).
            </p>
          </div>
          <Button asChild variant="outline" size="sm" className="shrink-0">
            <a
              href={fascicules["portails-clotures"].href}
              download={fascicules["portails-clotures"].filename}
            >
              <FileDown className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>Consulter le fascicule Portails &amp; Clôtures (PDF)</span>
            </a>
          </Button>
        </div>
      </section>

      {/* Niveau 4 : Ingénierie & fiabilité (3 colonnes sombres) */}
      <section
        aria-labelledby="technique-portails-title"
        className="border-y border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Fabrication sur-mesure &amp; motorisation
            </p>
            <h2
              id="technique-portails-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Robustesse mécanique et finitions durables
            </h2>
            <p className="text-base text-muted leading-relaxed">
              De la précision des assemblages renforcés jusqu&apos;aux réglages
              sur 3 plans et à la motorisation calibrée, chaque détail garantit
              une manœuvre fluide année après année.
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
                alt="Usinage et assemblage de précision des profilés aluminium AFD pour portails et clôtures sur-mesure"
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

      {/* Niveau 5 : Personnalisation, occultations & motorisation (2 cards horizontales + 3 Ghost cards) */}
      <section
        aria-labelledby="personnalisation-portails-title"
        className="border-b border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Des milliers de combinaisons possibles
            </p>
            <h2
              id="personnalisation-portails-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Matériaux, formes sur-mesure &amp; motorisation intégrée
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Le choix du matériau, du degré d&apos;occultation et de la forme
              ne doit rien au hasard. Composez un portail unique adapté à votre
              région et à votre confort quotidien.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.portailOptionFinitions}
                  alt="Ensemble portail et portillon assortis en aluminium noir mixte barreaudé avec soubassement plein à rosaces décoratives entre piliers blancs"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Occultation, formes &amp; finitions exclusives
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    En ouverture coulissante comme battante, nos fabrications
                    sur-mesure s&apos;adaptent à tous les styles architecturaux.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "Plein (lames droites/inclinées), barreaudé, mixte à traverse ou tôles perforées",
                    "Formes droite, bombée, incurvée (chapeau de gendarme ou creuse) ou en biais",
                    "Teintes Terra Cigala®, Profils Colors®, Éclats Métalliques®, bois Maohé® & bicoloration",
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
                  src={images.portailOptionMotorisation}
                  alt="Portail battant deux vantaux aluminium noir mixte à soubassement plein et barreaudage à pointes entre piliers en pierre"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Motorisation sur-mesure &amp; contrôle d&apos;accès
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Plus qu&apos;une option, la motorisation apporte sécurité et
                    confort immédiat sans jamais sortir du véhicule.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "Battant 2 vantaux : motorisation avec serrure ou moteur autobloquant au choix",
                    "Coulissant motorisé dimensionné au poids, y compris très grandes largeurs",
                    "Interphone ou visiophone, détection d'obstacle, photocellules et déverrouillage secours",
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

          <PortailsCloturesFinitionsEditorial />
        </div>
      </section>

      {/* Niveau 6a : Implantation, PLU & choix d'ouverture (3 cards harmonisées) */}
      <section
        aria-labelledby="implantation-portail-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Implantation &amp; urbanisme
            </p>
            <h2
              id="implantation-portail-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Un système d&apos;ouverture dicté par votre terrain et le PLU
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Lors de la visite technique gratuite, votre conseiller étudie les
              contraintes de dégagement, l&apos;accès depuis la voirie et les
              règles d&apos;urbanisme de votre commune.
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
          {implantationSeuils.map(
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
                        Gain de place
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
        aria-labelledby="parcours-portail-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Parcours AFD
            </p>
            <h2
              id="parcours-portail-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              De l&apos;étude d&apos;implantation à la mise en service
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Un interlocuteur unique orchestre relevé sur site, personnalisation
              sur-mesure et pose complète par nos équipes salariées.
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

      {/* Niveau 7 : Décors sur métal, Réassurance & conversion */}
      <DecorsMetalCallout />
      <FaqSection title={data.faqTitle} items={data.faq} />
      <CtaBand title={data.ctaTitle} ctaLabel={data.ctaLabel} />
      <MobileStickyCta
        triggerSelector='[data-sticky-cta-trigger="true"]'
        href={`/demande-de-devis/?projet=${data.projectParam}`}
      />
    </>
  );
}
