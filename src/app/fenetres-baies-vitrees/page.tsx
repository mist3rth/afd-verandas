import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileDown,
  Lock,
  Palette,
  Sun,
  ThermometerSnowflake,
  Volume2,
  Wind,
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
import { FenetresFinitionsEditorial } from "@/components/sections/FenetresFinitionsEditorial";
import { PageBanner } from "@/components/sections/PageBanner";

const data = menuiseriesPages["fenetres-baies-vitrees"];
const brochure = brochures["fenetres-baies-vitrees"];

export const metadata = buildMetadata({
  title: data.metaTitle,
  description: data.metaDescription,
  path: data.slug,
});

const performanceModes = [
  {
    icon: ThermometerSnowflake,
    titre: "Isolation thermique Uw jusqu'à 1,0 W/m²K",
    detail:
      "Barrettes polyamides isolantes serties de 20 mm supprimant ponts thermiques et condensation, associées à de hauts facteurs solaires (Sw) et lumineux (Tlw).",
  },
  {
    icon: Sun,
    titre: "Profilés fins & clair de vitrage maximal",
    detail:
      "Ouvrant caché aluminium sur les fenêtres et chicane centrale affinée sur les baies coulissantes pour faire entrer un maximum de lumière naturelle.",
  },
  {
    icon: Volume2,
    titre: "Silence, étanchéité AEV & sécurité",
    detail:
      "Joints périphériques haute étanchéité à l'air et à l'eau, vitrages acoustiques côté rue et verrouillage multipoints retardateur d'effraction.",
  },
] as const;

const ouverturesConfigs = [
  {
    badge: "Ouverture panoramique",
    image: images.baieCoulissanteGalandage,
    alt: "Baie vitrée coulissante à galandage aluminium gris anthracite RAL 7016 avec seuil extra-plat encastré PMR",
    titre: "Baies coulissantes & galandage",
    accroche:
      "Jusqu'à 8 vantaux sur rails multiples ou galandage disparaissant dans la cloison pour effacer la limite dedans/dehors.",
    points: [
      "Dimensions XXL jusqu'à 3 000 mm de hauteur et 250 kg par vantail (gamme Satin Road®)",
      "Ouverture à galandage libérant jusqu'à 100 % du passage vers la terrasse",
      "Rail inox discret et seuil extra-plat encastrable accessible PMR",
    ],
  },
  {
    badge: "+15 % de lumière",
    image: images.fenetreFrappeOscillo,
    alt: "Fenêtre aluminium gris anthracite RAL 7016 à ouvrant caché entrouverte en position oscillo-battante",
    titre: "Fenêtres à frappe & oscillo-battantes",
    accroche:
      "Ouvrant caché aluminium, charme du bois, performance du PVC ou finesse de l'acier sur-mesure.",
    points: [
      "Ouverture à la française, oscillo-battante sécurisée ou châssis à soufflet",
      "Ouvrant caché aluminium offrant jusqu'à +15 % de surface vitrée en rénovation",
      "Adaptation aux contraintes architecturales ou secteurs protégés (ABF)",
    ],
  },
  {
    badge: "Signature architecturale",
    image: images.chassisFixesVerriere,
    alt: "Ensemble composé de châssis fixes panoramiques et verrière d'atelier aluminium gris anthracite ouvrant sur le jardin",
    titre: "Châssis fixes, ensembles composés & verrières",
    accroche:
      "Fenêtres panoramiques, imposte vitrée et ensembles menuisés pour structurer vos façades contemporaines.",
    points: [
      "Grandes dimensions d'un seul tenant sans montant intermédiaire",
      "Association châssis fixe + ouvrant ou porte-fenêtre coordonnée",
      "Lignes épurées esprit verrière d'atelier pour séjour, cuisine ou escalier",
    ],
  },
] as const;

const techniquePiliers = [
  {
    icon: Award,
    titre: "Rupture 20 mm & alu recyclable à 99 %",
    detail:
      "Barrettes polyamides de 20 mm (Uw jusqu'à 1,0 W/m²K), certifications NF / RGE / Qualibat et aluminium noble, sain, inerte et recyclable à 99 %.",
  },
  {
    icon: Wind,
    titre: "Étanchéité AEV & triple vitrage",
    detail:
      "Classement élevé Air-Eau-Vent adapté aux façades exposées et compatibilité double ou triple vitrage phonique pour un calme optimal.",
  },
  {
    icon: Lock,
    titre: "Sécurité & poignée alarme Sirena",
    detail:
      "Fermetures 1 à 3 points sur cylindre européen, vitrage feuilleté et option poignée alarme autonome Sirena détectant l'effraction avant intrusion.",
  },
  {
    icon: Palette,
    titre: "Textures exclusives & Qualimarine",
    detail:
      "Bicoloration int./ext., 31 teintes sablées, 16 tons satinés, effets bois (chêne, teck, noyer) ou métaux patinés, labels Qualicoat et Qualimarine.",
  },
] as const;

const renovationPaliers = [
  {
    badge: "Chantier sans dégâts",
    seuil: "Sur dormant",
    sousSeuil: "Zéro reprise de plâtre ou peinture",
    detail:
      "Pose rapide et propre directement sur l'ancien cadre sain conservé, avec habillages intérieurs et extérieurs sur-mesure.",
    featured: false,
    tag: undefined,
  },
  {
    badge: "Performance optimale",
    seuil: "Dépose totale",
    sousSeuil: "+15 % de clair de vitrage & isolation",
    detail:
      "Retrait complet de l'ancien bâti pour maximiser la lumière naturelle et reprendre l'étanchéité périphérique au nu de la maçonnerie.",
    featured: true,
    tag: "Gain maximal",
  },
  {
    badge: "RGE & Qualibat",
    seuil: "TVA 5,5 % & Éco-PTZ",
    sousSeuil: "Aides rénovation & conformité RE2020",
    detail:
      "Menuiseries certifiées RGE / Qualibat éligibles à la TVA réduite, à l'Éco-prêt à taux zéro (Éco-PTZ) et aux aides en vigueur, ou conformes RE2020 en neuf.",
    featured: false,
    tag: undefined,
  },
] as const;

const projetEtapes = [
  {
    step: "1",
    titre: "Relevé technique pièce par pièce",
    detail:
      "Un conseiller AFD mesure chaque baie et fenêtre chez vous, vérifie l'état des dormants et analyse l'exposition de chaque façade.",
  },
  {
    step: "2",
    titre: "Devis détaillé multi-matériaux",
    detail:
      "Comparez clairement les solutions Aluminium, Bois, PVC ou Acier, les performances Uw/Sw et les vitrages adaptés à vos besoins.",
  },
  {
    step: "3",
    titre: "Fabrication sur-mesure & contrôle",
    detail:
      "Chaque menuiserie est fabriquée aux cotes exactes de votre habitation avec contrôle d'équerrage, de quincaillerie et de vitrage.",
  },
  {
    step: "4",
    titre: "Pose salariée propre & SAV local",
    detail:
      "Installation soignée pièce par pièce sans sous-traitance, évacuation des anciennes menuiseries et garantie décennale suivie en local.",
  },
] as const;

export default function FenetresBaiesPage() {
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
              src={images.fenetresBaiesVueEnsemble}
              alt="Maison contemporaine équipée d'une grande baie vitrée coulissante et de fenêtres aluminium gris anthracite AFD"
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

      {/* Niveau 2 : Performance & luminosité (2 colonnes avec photo + encart 4 matériaux) */}
      <section
        aria-labelledby="performance-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Colonne gauche : carte en-tête + liste verticale à filets */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  Performance &amp; luminosité
                </p>
                <h2
                  id="performance-title"
                  className="mt-2 font-display text-[20px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
                >
                  Plus de lumière, moins de déperditions
                </h2>
                <p className="mt-3 text-[14px] leading-[20px] text-muted sm:text-base sm:leading-relaxed">
                  Que vous remplaciez vos anciennes fenêtres ou créiez une large
                  ouverture vers le jardin, nos menuiseries conjuguent isolation
                  certifiée et finesse architecturale.
                </p>
              </div>

              <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 shadow-xs sm:px-8">
                {performanceModes.map(({ icon: Icon, titre, detail }, index) => (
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

            {/* Colonne droite : photo plein cadre + encart sombre flottant 4 matériaux */}
            <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:col-span-6 lg:min-h-full">
              <Image
                src={images.fenetresPerformanceLumiere}
                alt="Salon contemporain baigné de lumière naturelle grâce aux grandes baies vitrées et fenêtres fines aluminium AFD"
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
                <p className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  <span>4</span>{" "}
                  <span className="text-[#f25c66]">matériaux</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Aluminium, Bois, PVC ou Acier : choisissez la finition
                  adaptée à chaque pièce, à votre façade et aux exigences
                  architecturales de votre commune, posée sans sous-traitance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 3 : Spécificité des 2 produits (Fenêtres vs Baies vitrées) + éditorial */}
      <section
        aria-labelledby="univers-fenetres-baies"
        className="border-b border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Deux univers complémentaires
            </p>
            <h2
              id="univers-fenetres-baies"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Fenêtres sur-mesure &amp; baies vitrées panoramiques
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Chaque type d&apos;ouverture répond à un usage précis :
              isolation et aération modulable côté fenêtres, passage fluide et
              lumière grand format côté baies vitrées.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.fenetreUniversSurMesure}
                  alt="Fenêtre coulissante sur-mesure en aluminium gris anthracite posée au-dessus d'un évier de cuisine avec vue sur le jardin"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Fenêtres sur-mesure
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Conçues pour optimiser l&apos;isolation thermique et
                    acoustique de chaque pièce tout en affinant les montants.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "Ouvrant caché aluminium : jusqu'à +15 % de clair de vitrage en rénovation",
                    "Ouvertures à frappe, oscillo-battantes ou à soufflet sécurisées",
                    "Multi-matériaux (Alu, Bois, PVC, Acier) avec pose sur dormant ou dépose totale",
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
                  src={images.baieUniversPanoramique}
                  alt="Villa contemporaine à toiture plate équipée de grandes baies vitrées panoramiques d'angle en aluminium noir donnant sur une terrasse bois"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Baies vitrées coulissantes &amp; galandage
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Transformez un mur plein en large ouverture sur la terrasse
                    avec notre gamme coulissante primée Satin Road®, à chicane
                    centrale ultrafine.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "Jusqu'à 8 vantaux, 3 000 mm de hauteur et 250 kg par vantail (rails ou galandage)",
                    "Manœuvre fluide sans effort et poignées coquilles ergonomiques sécurisées",
                    "Rails inox durables et seuils plats encastrables accessibles PMR",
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

          <FenetresFinitionsEditorial />
        </div>
      </section>

      {/* Niveau 4 : Ouvertures & configurations (Option 1 : 3 cartes photo bord à bord) */}
      <section
        aria-labelledby="ouvertures-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Configurations &amp; typologies
          </p>
          <h2
            id="ouvertures-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            {data.configurationsTitle}
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Du remplacement d&apos;une fenêtre d&apos;étage à la création
            d&apos;une baie vitrée panoramique en rez-de-jardin, chaque châssis
            est fabriqué aux cotes exactes de vos tableaux.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ouverturesConfigs.map(({ badge, image, alt, titre, accroche, points }) => (
            <article
              key={titre}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-shadow duration-300 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 1024px) 31vw, 100vw"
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

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-5 shadow-2xs sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <FileDown
              className="mt-0.5 h-5 w-5 shrink-0 text-brand"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-ink">
              <strong className="font-bold">
                Toutes nos gammes de fenêtres et baies coulissantes Satin Road®
                dans notre fascicule
              </strong>{" "}
              (performances Uw jusqu&apos;à 1,0 W/m²K, dimensions jusqu&apos;à
              3 000 mm, nuanciers sablés, effets bois et bicoloration).
            </p>
          </div>
          <Button asChild variant="outline" size="sm" className="shrink-0">
            <a
              href={fascicules["fenetres-baies-vitrees"].href}
              download={fascicules["fenetres-baies-vitrees"].filename}
            >
              <FileDown className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>Consulter le fascicule Fenêtres &amp; Baies (PDF)</span>
            </a>
          </Button>
        </div>
      </section>

      {/* Niveau 5 : Ingénierie & pose certifiée RGE (3 colonnes sombres) */}
      <section
        aria-labelledby="technique-menuiseries-title"
        className="border-y border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Ingénierie &amp; pose certifiée RGE
            </p>
            <h2
              id="technique-menuiseries-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Précision d&apos;atelier et étanchéité garantie
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Une menuiserie performante ne vaut que par la qualité de sa pose :
              nos poseurs salariés assurent le calfeutrement, les réglages et
              le contrôle d&apos;étanchéité sur chaque chantier.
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
                alt="Assemblage et contrôle de précision sur un profilé aluminium AFD avant pose"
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

      {/* Niveau 6a : Rénovation, dépose & aides RGE */}
      <section
        aria-labelledby="renovation-aides-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Rénovation, neuf &amp; aides RGE
            </p>
            <h2
              id="renovation-aides-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Rénovation propre sur dormant ou dépose totale
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Votre logement a plus de 2 ans ? Profitez de nos certifications
              RGE et Qualibat, d&apos;une TVA réduite selon réglementation et
              d&apos;un chantier propre géré de A à Z.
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
          {renovationPaliers.map(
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
        aria-labelledby="parcours-menuiseries-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Parcours AFD
            </p>
            <h2
              id="parcours-menuiseries-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Du relevé de cotes à la pose sans sous-traitance
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Un interlocuteur unique coordonne le remplacement de vos fenêtres
              et baies vitrées, du diagnostic initial jusqu&apos;à la réception
              finale.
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
