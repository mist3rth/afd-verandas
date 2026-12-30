import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  FileDown,
  Lock,
  Ruler,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { brochures } from "@/content/brochures";
import { menuiseriesPages } from "@/content/menuiseries-pages";
import { images } from "@/content/produits";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";
import { CtaBand } from "@/components/sections/CtaBand";
import { MobileStickyCta } from "@/components/sections/MobileStickyCta";
import { DecorsMetalCallout } from "@/components/sections/DecorsMetalCallout";
import { FaqSection } from "@/components/sections/FaqSection";
import { ProductFinitionsEditorial } from "@/components/sections/ProductFinitionsEditorial";
import { PageBanner } from "@/components/sections/PageBanner";

const data = menuiseriesPages["garde-corps-escaliers"];
const brochure = brochures["garde-corps-escaliers"];

export const metadata = buildMetadata({
  title: data.metaTitle,
  description: data.metaDescription,
  path: data.slug,
});

const securiteModes = [
  {
    icon: Ruler,
    titre: "Fabrication d'escaliers intérieurs & extérieurs sur-mesure",
    detail:
      "Étude de trémie, hauteur sol à sol et giron calculés au millimètre : escaliers droits, quart ou double quart tournant à limon acier ou aluminium et marches bois ou métal.",
  },
  {
    icon: ShieldCheck,
    titre: "Prévention des chutes & protection des enfants",
    detail:
      "Garde-corps d'escalier, de palier, de terrasse ou de fenêtre conformes aux normes : hauteur réglementaire, main courante continue et soubassement anti-escalade.",
  },
  {
    icon: Eye,
    titre: "Tout vitré sans armature apparente ou finitions coordonnées",
    detail:
      "Préservez une vue dégagée grâce au verre feuilleté sans poteau, ou mariez inox, aluminium thermolaqué, fer, câble et bois aux menuiseries de votre maison.",
  },
] as const;

const espacesGardeCorps = [
  {
    badge: "Fabrication escalier",
    image: images.escalierGardeCorpsDesign,
    alt: "Escalier contemporain à marches bois et structure métallique équipé d'un garde-corps design",
    titre: "Escaliers intérieurs & extérieurs sur-mesure",
    accroche:
      "Conception et fabrication complète de votre escalier, adapté à votre trémie intérieure comme à un accès extérieur vers une terrasse ou un jardin.",
    points: [
      "Volées droites, quart tournant ou double quart tournant sur-mesure",
      "Limon central ou latéral en acier ou alu, marches bois massif ou tôle antidérapante",
      "Rampe d'escalier et garde-corps d'étage fabriqués en parfaite continuité",
    ],
  },
  {
    badge: "Terrasse & balcon",
    image: images.gardeCorpsInoxCables,
    alt: "Garde-corps extérieur en inox et câbles tendus délimitant une terrasse en hauteur face à la nature",
    titre: "Pour terrasse & balcon en hauteur",
    accroche:
      "Selon la hauteur de votre terrasse ou balcon, la loi impose la pose d'un équipement de protection conçu pour délimiter l'espace de façon esthétique et sûre.",
    points: [
      "Pose à l'anglaise (en nez de dalle) ou à la française (sur dalle)",
      "Tenue durable en extérieur : verre, inox brossé, aluminium ou câble",
      "Vue préservée vers votre jardin tout en respectant les normes de hauteur",
    ],
  },
  {
    badge: "Lumière & transparence",
    image: images.gardeCorpsMezzanineVerre,
    alt: "Garde-corps en verre feuilleté et poteaux noirs sécurisant une mezzanine lumineuse",
    titre: "Pour mezzanine & vide sur séjour",
    accroche:
      "Indispensable pour éviter les accidents à l'étage sans cloisonner ni assombrir votre pièce de vie sous plafond.",
    points: [
      "Transparence maximale en version verre feuilleté ou tout vitré",
      "Laisse circuler la lumière naturelle entre rez-de-chaussée et étage",
      "Fixation discrète et rigide sur plancher bois, béton ou trémie acier",
    ],
  },
  {
    badge: "Protection fenêtre",
    image: images.fenetresBaiesHero,
    alt: "Façade contemporaine avec fenêtres d'étage équipées d'allèges vitrées de protection conformes aux normes",
    titre: "Pour fenêtre à l'étage ou rez-de-chaussée dénivelé",
    accroche:
      "Évite les chutes et risques de défenestration tout en permettant de profiter d'une ouverture complète et d'une vue dégagée sans danger.",
    points: [
      "Obligatoire pour les fenêtres d'étage et de rez-de-jardin en hauteur",
      "Indispensable également pour un rez-de-chaussée surélevé ou dénivelé",
      "Intégration affleurante au tableau de la fenêtre dans le RAL de vos châssis",
    ],
  },
] as const;

const techniquePiliers = [
  {
    icon: Ruler,
    titre: "Conception d'escalier & confort de foulée",
    detail:
      "Calcul précis de la hauteur de marche, du giron et de l'échappée sous plafond, avec limons acier ou aluminium rigides conçus pour durer sans grincement.",
  },
  {
    icon: ShieldCheck,
    titre: "Normes françaises NF P01-012 & NF P01-013",
    detail:
      "Dimensionnement rigoureux des rampes et garde-corps pour résister aux poussées horizontales et empêcher toute prise d'escalade.",
  },
  {
    icon: Lock,
    titre: "Verre feuilleté trempé & marches sécurisées",
    detail:
      "Vitrage feuilleté restant en place en cas d'impact pour le tout vitré, et marches antidérapantes résistantes aux intempéries pour les escaliers extérieurs.",
  },
  {
    icon: Wrench,
    titre: "Thermolaquage Qualicoat & pose salariée",
    detail:
      "Finitions anticorrosion durables et fixation mécanique ou chimique adaptée au support (béton, bois, trémie acier) par nos propres équipes salariées.",
  },
] as const;

const reglementationSeuils = [
  {
    badge: "Art. R.134-59 CCH",
    seuil: "< 0,90 m",
    sousSeuil: "Fenêtres d'étage & RDC dénivelé",
    detail:
      "Obligatoire pour toute fenêtre d'étage dont la partie basse ouvrante se situe à moins de 0,90 m du plancher, ainsi que pour les fenêtres de rez-de-jardin en hauteur et les rez-de-chaussée dénivelés.",
    featured: false,
  },
  {
    badge: "Norme NF P01-012",
    seuil: "Anti-escalade",
    sousSeuil: "Balcons, terrasses, escaliers & mezzanines",
    detail:
      "Hauteur réglementaire, espacements maîtrisés et zone de sécurité en partie basse dimensionnés pour empêcher toute escalade par un jeune enfant et prévenir les chutes.",
    featured: true,
  },
  {
    badge: "Norme NF P01-013",
    seuil: "Tenue aux chocs",
    sousSeuil: "Verre feuilleté & ancrage certifié",
    detail:
      "Résistance mécanique éprouvée aux poussées horizontales, vitrage feuilleté trempé haute sécurité et scellements adaptés au support (béton, bois, acier) posés par nos salariés.",
    featured: false,
  },
] as const;

const projetEtapes = [
  {
    step: "1",
    titre: "Diagnostic sécurité & relevé sur place",
    detail:
      "Un conseiller vérifie hauteurs de chute, nature des supports et contraintes réglementaires pour vos fenêtres, escaliers, terrasses ou mezzanines.",
  },
  {
    step: "2",
    titre: "Choix matériau, pose & finition",
    detail:
      "Sélectionnez tout vitré sans armature apparente, inox, aluminium, fer, câble, bois ou tôle découpée au laser dans votre teinte RAL.",
  },
  {
    step: "3",
    titre: "Fabrication sur-mesure aux normes",
    detail:
      "Chaque poteau, rail, panneau vitré ou limon d'escalier est usiné sur-mesure en respectant les cotes exactes de votre habitation.",
  },
  {
    step: "4",
    titre: "Installation salariée & contrôle final",
    detail:
      "Pose propre sans sous-traitance par nos poseurs salariés, contrôle de rigidité des fixations et suivi direct depuis votre agence AFD.",
  },
] as const;

export default function GardeCorpsEscaliersPage() {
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
              src={images.gardeCorpsVueEnsemble}
              alt="Garde-corps extérieur sur-mesure en aluminium thermolaqué gris anthracite délimitant une terrasse contemporaine"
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

      {/* Niveau 2 : Fabrication sur-mesure & sécurité (2 colonnes + encart 6 matériaux) */}
      <section
        aria-labelledby="securite-garde-corps-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  Fabrication sur-mesure &amp; sécurité
                </p>
                <h2
                  id="securite-garde-corps-title"
                  className="mt-2 font-display text-[20px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
                >
                  Des escaliers façonnés au millimètre et des garde-corps qui
                  subliment vos espaces
                </h2>
                <p className="mt-3 text-[14px] leading-[20px] text-muted sm:text-base sm:leading-relaxed">
                  Qu&apos;il s&apos;agisse de fabriquer un escalier confortable
                  adapté à votre trémie ou de sécuriser une terrasse, une
                  mezzanine et des fenêtres d&apos;étage, AFD réalise des
                  ouvrages robustes parfaitement intégrés à votre logement.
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

            <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:col-span-6 lg:min-h-full">
              <Image
                src={images.gardeCorpsToutVitreTerrasse}
                alt="Garde-corps extérieur tout vitré sans armature apparente posé sur sabot aluminium en rive de terrasse"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                quality={75}
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent"
              />

              <div className="relative z-10 m-4 rounded-2xl bg-ink/95 p-6 text-white shadow-xl ring-1 ring-white/10 backdrop-blur-xs sm:m-6 sm:p-7">
                <p className="font-display text-4xl font-extrabold tracking-tight tabular-nums text-white sm:text-5xl">
                  <span>6</span>{" "}
                  <span className="text-[#f25c66]">matériaux</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Inox, aluminium, fer, câble, bois ou verre tout vitré sans
                  armature apparente : chaque escalier et chaque garde-corps
                  est fabriqué sur-mesure selon vos goûts et l&apos;espace à
                  équiper.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 3 : 4 espaces d'installation (Grille 4 colonnes + badges marketing) */}
      <section
        aria-labelledby="espaces-garde-corps-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Applications intérieures &amp; extérieures
          </p>
          <h2
            id="espaces-garde-corps-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            {data.configurationsTitle}
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Escalier neuf ou en rénovation, terrasse en hauteur, mezzanine et
            fenêtre d&apos;étage : découvrez nos fabrications pensées pour
            chaque configuration.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {espacesGardeCorps.map(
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

      {/* Niveau 4 : Atelier métallerie & normes (3 colonnes sombres) */}
      <section
        aria-labelledby="technique-garde-corps-title"
        className="border-y border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Atelier métallerie &amp; normes
            </p>
            <h2
              id="technique-garde-corps-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Usinage précis des limons, soudures soignées et sécurité
              certifiée
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Du calcul du confort de montée de votre escalier jusqu&apos;à la
              résistance mécanique des vitrages feuilletés et ancrages, chaque
              ouvrage suit un cahier des charges strict.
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
                alt="Assemblage et soudure de précision de structures métalliques sur-mesure dans l'atelier AFD"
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

      {/* Niveau 5 : Matériaux, structures & transparence (2 cartes split + 3 Ghost cards) */}
      <section
        aria-labelledby="materiaux-garde-corps-title"
        className="border-b border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Matériaux, structures &amp; transparence
            </p>
            <h2
              id="materiaux-garde-corps-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Garde-corps tout vitré ou ensembles escaliers &amp; rampes
              multi-matériaux
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Choisissez la discrétion absolue d&apos;un verre feuilleté sans
              armature apparente ou l&apos;allure architecturale de l&apos;inox,
              de l&apos;aluminium, du fer, du câble ou du bois.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.gardeCorpsOptionToutVitre}
                  alt="Terrasse en pierre d'une maison de caractère sécurisée par un garde-corps tout vitré sans armature apparente sur sabot aluminium avec vue dégagée sur la campagne"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Garde-corps tout vitré sans armature apparente
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Très demandé par les particuliers soucieux de préserver
                    l&apos;allure générale de leur habitation tout en profitant
                    d&apos;une vue totalement dégagée.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "Aucune armature apparente pour ne pas dégrader l'esthétique extérieure",
                    "Verre feuilleté de sécurité transparent, teinté ou opale pour l'intimité",
                    "Fixation au sol par sabot aluminium discret ou pinces minimalistes",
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
                  src={images.gardeCorpsOptionMultiMateriaux}
                  alt="Escalier contemporain sur-mesure à limons acier gris anthracite, marches en bois massif et garde-corps à câbles inox tendus"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Escaliers &amp; garde-corps acier, alu, bois, inox ou câble
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Associez la finesse d&apos;une structure métallique
                    thermolaquée à la chaleur du bois ou à la modernité de
                    l&apos;inox et des câbles tendus.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "Limons acier ou aluminium associés à des marches bois massif ou métal extérieur",
                    "Rampes et garde-corps : barreaudage, lisses, câbles inox ou tôle découpée au laser",
                    "Teintes RAL thermolaquées assorties à vos menuiseries, portails et vérandas AFD",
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

          <ProductFinitionsEditorial gamme="garde-corps-escaliers" />
        </div>
      </section>

      {/* Niveau 6a : Réglementation en vigueur (3 cartes harmonisées) */}
      <section
        aria-labelledby="reglementation-garde-corps-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Réglementation en vigueur
            </p>
            <h2
              id="reglementation-garde-corps-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              La loi relative aux garde-corps et la prévention des chutes
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Le{" "}
              <strong className="font-semibold text-ink">
                Code de la construction et de l&apos;habitation (article
                R.134-59, ex-article R.111-15)
              </strong>{" "}
              ainsi que les normes françaises et européennes{" "}
              <strong className="font-semibold text-ink">
                NF P01-012 et NF P01-013
              </strong>{" "}
              encadrent strictement la protection des ouvertures et zones en
              hauteur face aux risques de chute et de défenestration.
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
          {reglementationSeuils.map(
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
                        Sécurité enfants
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
        aria-labelledby="parcours-garde-corps-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Parcours AFD
            </p>
            <h2
              id="parcours-garde-corps-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              De l&apos;étude réglementaire à l&apos;installation finale
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Un conseiller AFD vous accompagne du diagnostic sécurité à la pose
              certifiée par nos propres équipes salariées.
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

      {/* Niveau 7 : Décors métal, Réassurance & conversion */}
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
