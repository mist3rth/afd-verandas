import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Blinds,
  CheckCircle2,
  FileDown,
  Lock,
  Palette,
  ShieldCheck,
  Sun,
  ThermometerSnowflake,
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
import { PageBanner } from "@/components/sections/PageBanner";
import { ProductFinitionsEditorial } from "@/components/sections/ProductFinitionsEditorial";

const data = menuiseriesPages["volets-bso"];
const brochure = brochures["volets-bso"];

export const metadata = buildMetadata({
  title: data.metaTitle,
  description: data.metaDescription,
  path: data.slug,
});

const confortEteModes = [
  {
    icon: Sun,
    titre: "Jusqu'à -5 °C à l'intérieur lors des pics de chaleur",
    detail:
      "Posés à l'extérieur devant le vitrage, nos volets roulants, BSO et volets à lames orientables stoppent le rayonnement solaire avant qu'il ne réchauffe vos baies vitrées.",
  },
  {
    icon: ThermometerSnowflake,
    titre: "Matelas d'air & option rupture thermique l'hiver",
    detail:
      "Fermés le soir, les tabliers double paroi et nos volets aluminium Taos® (option lames à rupture de pont thermique ou mousse isolante) forment une barrière thermique devant vos fenêtres.",
  },
  {
    icon: Lock,
    titre: "Occultation totale & dissuasion renforcée",
    detail:
      "Verrous automatiques anti-soulèvement, coulisses rigides, ferrures coordonnées et simulation de présence programmable pour partir l'esprit tranquille.",
  },
] as const;

const configurationsFermetures = [
  {
    badge: "Lumière maîtrisée",
    image: images.voletsBso,
    alt: "Brise-soleil orientables (BSO) aluminium gris anthracite sur grandes baies vitrées d'une façade contemporaine",
    titre: "Brise-soleil orientables (BSO)",
    accroche:
      "Lames inclinables en aluminium posées en façade, sur grande baie vitrée, en toiture de véranda ou sur pergola, avec forme personnalisable selon la structure.",
    points: [
      "Ouverture et fermeture automatisées selon la météo (capteurs soleil et vent)",
      "Maintient une température agréable dans votre salon, véranda ou pergola",
      "Guidage silencieux par coulisses aluminium rigides et haute résistance aux intempéries",
    ],
  },
  {
    badge: "Solaire & sécurité",
    image: images.voletRoulantAlu,
    alt: "Volet roulant aluminium gris anthracite RAL 7016 à mi-course avec coffre compact discret en façade",
    titre: "Volets roulants aluminium (rénovation ou coffre tunnel)",
    accroche:
      "Coffre discret en façade, demi-linteau ou coffre tunnel invisible, avec lames isolées double paroi.",
    points: [
      "Occultation nocturne complète pour les chambres et pièces de nuit",
      "Version solaire autonome sans aucun branchement électrique intérieur",
      "Verrous de sécurité automatiques anti-relevage sur tablier fermé",
    ],
  },
  {
    badge: "Battant & coulissant",
    image: images.voletBattantAlu,
    alt: "Maison traditionnelle française équipée de volets battants aluminium isolés gris ardoise à barres et écharpe",
    titre: "Volets aluminium isolés gamme Taos®",
    accroche:
      "Disponibles en version battante ou coulissante pour s'intégrer aux architectures contemporaines ou traditionnelles, sans jamais nécessiter de peinture.",
    points: [
      "Pleins classiques ou barres & écharpes, persiennés fixes, ajourés ou à lames orientables",
      "Formes cintrées en arc de cercle et traverses intermédiaires modulables",
      "Option lames à rupture de pont thermique / mousse isolante et motorisation solaire ou filaire",
    ],
  },
  {
    badge: "Terrasse & déco",
    image: images.storeExterieurBanneAlu,
    alt: "Store banne motorisé à coffre aluminium gris anthracite déployé au-dessus d'une terrasse bois contemporaine",
    titre: "Stores extérieurs & intérieurs sur-mesure",
    accroche:
      "Habillez vos baies à l'intérieur et protégez votre terrasse ou balcon à l'extérieur dans une harmonie parfaite avec votre façade.",
    points: [
      "Extérieur : store banne à coffre, projection à l'italienne et store vertical",
      "Intérieur : vénitien, bateau, plissé, enrouleur, bandes verticales et panneaux japonais",
      "Large choix de toiles techniques, textures, coloris et pilotage motorisé",
    ],
  },
] as const;

const techniquePiliers = [
  {
    icon: ShieldCheck,
    titre: "Verrous anti-soulèvement & rigidité",
    detail:
      "Liaisons rigides verrouillant automatiquement le tablier dès sa fermeture complète et profilés aluminium indéformables dans le temps.",
  },
  {
    icon: Wind,
    titre: "Coulisses rigides & tenue vent",
    detail:
      "Profilés de guidage épais avec joints brosses anti-bruit et remontée automatique des BSO et stores en cas de rafales via anémomètre.",
  },
  {
    icon: Sun,
    titre: "Autonomie solaire haute durée",
    detail:
      "Panneau photovoltaïque compact captant même la lumière diffuse d'hiver avec plusieurs semaines de réserve batterie, sans câble intérieur.",
  },
  {
    icon: Palette,
    titre: "Laquage garanti 10 ans Qualicoat",
    detail:
      "Enroulement compact, thermolaquage garanti 10 ans certifié Qualicoat (et QualiMarine® sur demande), assorti à vos menuiseries.",
  },
] as const;

const renovationVoletsSeuils = [
  {
    badge: "Zéro dégradation",
    seuil: "100 % solaire",
    sousSeuil: "Aucune saignée ni raccordement 230 V",
    detail:
      "Passez d'anciens volets manuels à une fermeture motorisée centralisée sans tirer de câble ni abîmer vos tapisseries et peintures intérieures.",
    featured: false,
  },
  {
    badge: "Sur-mesure intégral",
    seuil: "Tous bâtis",
    sousSeuil: "Coffre façade, tunnel, gonds ou cintre",
    detail:
      "En construction neuve comme en rénovation, nous adaptons coffres compacts, volets battants ou coulissants Taos® et formes cintrées au millimètre.",
    featured: true,
  },
  {
    badge: "Tenue certifiée",
    seuil: "Garantie 10 ans",
    sousSeuil: "Laquage Qualicoat & QualiMarine®",
    detail:
      "Aluminium sans corvée de peinture périodique, laquage garanti 10 ans et quincaillerie coordonnée pour conserver le cachet de votre façade.",
    featured: false,
  },
] as const;

const projetEtapes = [
  {
    step: "1",
    titre: "Diagnostic d'exposition & relevé sur place",
    detail:
      "Un conseiller évalue l'ensoleillement de chaque façade et relève les cotes exactes d'enroulement, de tableau ou de cintrage.",
  },
  {
    step: "2",
    titre: "Choix volet, BSO, store & motorisation",
    detail:
      "Sélectionnez occultation totale, lames orientables, gamme Taos®, alimentation solaire sans travaux ou domotique centralisée.",
  },
  {
    step: "3",
    titre: "Fabrication sur-mesure & laquage RAL",
    detail:
      "Chaque coffre, tablier, volet Taos® ou brise-soleil est assemblé aux cotes de vos ouvertures dans les teintes de votre façade.",
  },
  {
    step: "4",
    titre: "Pose salariée propre & réglage fin",
    detail:
      "Installation rapide sans dégrader vos murs par nos poseurs salariés, programmation des télécommandes et SAV local.",
  },
] as const;

export default function VoletsBsoPage() {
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

      {/* Niveau 2 : Confort d'été & protection (2 colonnes + encart -5 °C) */}
      <section
        aria-labelledby="confort-ete-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  Confort d&apos;été &amp; protection
                </p>
                <h2
                  id="confort-ete-title"
                  className="mt-2 font-display text-[20px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
                >
                  Gardez la fraîcheur dedans et la maîtrise du jour
                </h2>
                <p className="mt-3 text-[14px] leading-[20px] text-muted sm:text-base sm:leading-relaxed">
                  Que vous recherchiez l&apos;obscurité complète pour vos nuits
                  ou une ombre modulable en plein après-midi sur le salon, nos
                  fermetures aluminium sans entretien protègent durablement vos
                  vitrages.
                </p>
              </div>

              <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 shadow-xs sm:px-8">
                {confortEteModes.map(({ icon: Icon, titre, detail }, index) => (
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
                src={images.bsoConfortEte}
                alt="Brise-soleil orientables aluminium gris anthracite RAL 7016 à lames inclinées filtrant la chaleur devant une grande baie vitrée"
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
                  <span>-5</span>{" "}
                  <span className="text-[#f25c66]">°C</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Moins de chaleur intérieure lors des journées caniculaires
                  grâce à la protection solaire extérieure avant vitrage et au
                  pilotage automatisé selon l&apos;ensoleillement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 3 : Gammes & pose (4 cartes photo bord à bord + badges marketing) */}
      <section
        aria-labelledby="configurations-volets-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Gammes &amp; pose
          </p>
          <h2
            id="configurations-volets-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            {data.configurationsTitle}
          </h2>
          <p className="text-base text-muted leading-relaxed">
            En neuf, en rénovation sur menuiseries existantes ou en équipement de
            véranda, chaque fermeture est fabriquée au millimètre.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {configurationsFermetures.map(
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
                Tous nos modèles de volets aluminium Taos®, nuanciers et
                accessoires dans notre fascicule
              </strong>{" "}
              (configurations battantes et coulissantes, lames orientables,
              palettes Terra Cigala®, tons bois Maohé® et ferrures coordonnées).
            </p>
          </div>
          <Button asChild variant="outline" size="sm" className="shrink-0">
            <a
              href={fascicules["volets-bso"].href}
              download={fascicules["volets-bso"].filename}
            >
              <FileDown className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>Consulter le fascicule Volets &amp; BSO (PDF)</span>
            </a>
          </Button>
        </div>
      </section>

      {/* Niveau 3b : Solutions dédiées pour votre véranda */}
      <section
        aria-labelledby="solutions-veranda-title"
        className="border-t border-border bg-surface-alt/40"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                Spécial véranda
              </p>
              <h2
                id="solutions-veranda-title"
                className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
              >
                Des solutions intégrées pour votre véranda
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Alliez protection thermique, sécurité lors de vos absences et
                esthétique intérieure personnalisée au sein de votre extension
                vitrée.
              </p>
            </div>
            <Link
              href="/verandas/"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand underline-offset-4 hover:underline"
            >
              <span>Découvrir nos vérandas sur-mesure</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 xl:grid-cols-2">
            <article className="group grid overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-shadow duration-300 hover:shadow-md sm:grid-cols-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt sm:col-span-5 sm:aspect-auto sm:h-full sm:min-h-[280px]">
                <Image
                  src={images.voletRoulantVeranda}
                  alt="Volet roulant motorisé intégré discrètement dans la structure aluminium gris anthracite d'une véranda AFD"
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 40vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white"
                    >
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-[16px] leading-snug font-extrabold text-ink min-[400px]:text-xl sm:text-2xl">
                      Volet roulant intégré dans votre véranda
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    Le volet roulant intégré s&apos;adapte parfaitement à
                    l&apos;architecture de votre véranda en toute discrétion
                    pour doser l&apos;ensoleillement souhaité et sécuriser votre
                    espace lorsque vous êtes absent.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-border pt-5 text-sm text-ink">
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>
                      Intégration discrète dans la structure de la véranda
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>
                      Sécurisation renforcée des baies durant vos absences
                    </span>
                  </li>
                </ul>
              </div>
            </article>

            <article className="group grid overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-shadow duration-300 hover:shadow-md sm:grid-cols-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt sm:col-span-5 sm:aspect-auto sm:h-full sm:min-h-[280px]">
                <Image
                  src={images.storesInterieursVeranda}
                  alt="Stores intérieurs bateaux sur-mesure installés dans une véranda pour gérer l'ensoleillement et l'intimité"
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 40vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink text-white"
                    >
                      <Blinds className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-[16px] leading-snug font-extrabold text-ink min-[400px]:text-xl sm:text-2xl">
                      Stores intérieurs sur-mesure pour véranda
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                    Régulez l&apos;ensoleillement et gagnez en intimité à
                    l&apos;intérieur de votre véranda grâce à un store conçu au
                    millimètre selon la taille, la texture, la couleur et les
                    motifs souhaités.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-border pt-5 text-sm text-ink">
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>
                      Une centaine de combinaisons possibles (textures, coloris,
                      motifs)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>
                      Compatible toiture vitrée ou puits de lumière avec BSO
                      complémentaire
                    </span>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Niveau 4 : Fiabilité mécanique & solaire (3 colonnes sombres) */}
      <section
        aria-labelledby="technique-volets-title"
        className="border-y border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Fiabilité mécanique &amp; solaire
            </p>
            <h2
              id="technique-volets-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Des fermetures silencieuses conçues pour durer
            </h2>
            <p className="text-base text-muted leading-relaxed">
              De la rigidité des coulisses au dimensionnement des moteurs,
              batteries solaires et ferrures Taos®, chaque composant est pensé
              pour un usage quotidien sans accroc.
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
                alt="Usinage et assemblage de précision des profilés aluminium AFD pour menuiseries et fermetures"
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

      {/* Niveau 5 : Personnalisation, nuanciers & motorisation (2 cartes split + 3 Ghost cards) */}
      <section
        aria-labelledby="personnalisation-volets-title"
        className="border-b border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Stores, volets &amp; BSO
            </p>
            <h2
              id="personnalisation-volets-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Nuanciers exclusifs, effet bois Maohé® &amp; motorisation solaire
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Accordez vos volets roulants, battants ou coulissants Taos®, BSO
              et stores à toutes les façades, avec le charme du bois sans aucune
              remise en peinture périodique.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.voletTaosFinitionsBois}
                  alt="Volets battants aluminium finition aspect bois chêne doré avec pentures et espagnolette noires coordonnées"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Palettes exclusives, effet bois Maohé® &amp; laquage 10 ans
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Un catalogue complet de teintes et de textures sur aluminium
                    pour harmoniser chaque ouverture avec votre façade.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "30 teintes sablées Terra Cigala® et 16 tons satinés Profils Colors®",
                    "Tons bois Maohé® (chêne, teck, noyer) et Éclats Métalliques® patinés",
                    "Laquage garanti 10 ans certifié Qualicoat et QualiMarine® sur demande",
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
                  src={images.voletSolaireDomotiqueAfd}
                  alt="Volet roulant aluminium gris anthracite à coffre rénovation compact et capteur photovoltaïque solaire intégré"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Motorisation solaire, capteurs météo &amp; domotique
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Pilotez volets, BSO et stores sans effort au quotidien tout
                    en préservant l&apos;intégrité de vos murs intérieurs.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "Motorisation solaire autonome sans saignée ni tirage électrique intérieur",
                    "Pilotage automatique des BSO et stores selon capteurs soleil et vent",
                    "Centralisation radio ou smartphone et simulation de présence",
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

          <ProductFinitionsEditorial gamme="volets-bso" />
        </div>
      </section>

      {/* Niveau 6a : Rénovation sans travaux lourds & solaire (3 cartes harmonisées) */}
      <section
        aria-labelledby="renovation-volets-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Rénovation &amp; neuf
            </p>
            <h2
              id="renovation-volets-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Pose propre en rénovation, zéro saignée en version solaire
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Passez d&apos;anciens volets manuels ou dégradés à une fermeture
              aluminium durable et motorisée tout en conservant intactes vos
              peintures et tapisseries intérieures.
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
          {renovationVoletsSeuils.map(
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
                        Neuf &amp; rénovation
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
        aria-labelledby="parcours-volets-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Parcours AFD
            </p>
            <h2
              id="parcours-volets-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Du relevé d&apos;ensoleillement à la programmation finale
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Un conseiller dédié vous accompagne de l&apos;étude technique
              jusqu&apos;à la mise en service par nos équipes salariées.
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
