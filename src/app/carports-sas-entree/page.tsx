import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  FileDown,
  Layers,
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
import { ProductFinitionsEditorial } from "@/components/sections/ProductFinitionsEditorial";
import { CtaBand } from "@/components/sections/CtaBand";
import { MobileStickyCta } from "@/components/sections/MobileStickyCta";
import { DecorsMetalCallout } from "@/components/sections/DecorsMetalCallout";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";

const data = menuiseriesPages["carports-sas-entree"];
const brochure = brochures["carports-sas-entree"];

export const metadata = buildMetadata({
  title: data.metaTitle,
  description: data.metaDescription,
  path: data.slug,
});

const protectionModes = [
  {
    icon: ShieldCheck,
    titre: "Protection 4 saisons sans garage fermé",
    detail:
      "Fini le pare-brise givré l'hiver et l'habitacle surchauffé l'été grâce à une toiture aluminium isolée ou polycarbonate haute résistance.",
  },
  {
    icon: ThermometerSnowflake,
    titre: "Sas d'entrée anti-courants d'air",
    detail:
      "Un sas vitré devant votre porte d'entrée crée un tampon thermique coupe-vent et un espace pratique pour vestes, chaussures et colis.",
  },
  {
    icon: Layers,
    titre: "Structure aluminium durable & évolutive",
    detail:
      "Profilés robustes thermolaqués Qualicoat, brise-vue latéraux, éclairage LED ou coffre de rangement intégrables en option.",
  },
] as const;

const configurationsCarport = [
  {
    badge: "1 ou 2 véhicules",
    image: images.carportDoubleAutoporte,
    alt: "Carport double autoporté en aluminium gris anthracite RAL 7016 à toiture plate abritant deux voitures dans une cour pavée",
    titre: "Carport simple ou double (1 à 2 voitures)",
    accroche:
      "Adossé au pignon ou autoporté sur 4 poteaux, avec grande portée libre pour ouvrir les portières et manœuvrer confortablement.",
    points: [
      "Pose adossée à la façade ou autoportée en îlot sur 4 poteaux",
      "Toiture plate isolée ou polycarbonate avec évacuation intégrée",
      "Prédisposition éclairage LED et prise de recharge véhicule électrique",
    ],
  },
  {
    badge: "Gabarit XXL",
    image: images.carportCampingCarAlu,
    alt: "Carport aluminium gris anthracite grande hauteur sur-mesure à toiture plate abritant un camping-car moderne",
    titre: "Carport grande hauteur camping-car",
    accroche:
      "Hauteur sous toiture et largeur sur-mesure étudiées pour abriter votre véhicule de loisirs, fourgon ou bateau toute l'année.",
    points: [
      "Hauteur libre adaptée aux équipements et lanterneaux de toit",
      "Structure aluminium renforcée contre vent, grêle, gel et UV",
      "Parois brise-vue latérales disponibles en option",
    ],
  },
  {
    badge: "Tampon thermique",
    image: images.sasMarquiseEntreeAlu,
    alt: "Sas d'entrée fermé en aluminium gris anthracite et grands châssis vitrés protégeant le perron d'une maison française",
    titre: "Sas d'entrée & marquise vitrée",
    accroche:
      "Sas fermé par porte aluminium et châssis vitrés pour abriter le perron, couper les courants d'air et réduire les pertes de chaleur.",
    points: [
      "Zone tampon isolante devant la porte principale de l'habitation",
      "Vitrage feuilleté de sécurité et serrure multipoints",
      "Espace abrité lumineux pour manteaux, chaussures et colis",
    ],
  },
] as const;

const techniquePiliers = [
  {
    icon: ShieldCheck,
    titre: "Calcul neige & vent par zone",
    detail:
      "Section des poteaux et poutres aluminium calculée selon votre exposition géographique, notamment pour nos secteurs alpins (Isère, Savoie).",
  },
  {
    icon: Droplets,
    titre: "Toiture étanche & chéneau intégré",
    detail:
      "Panneaux sandwich isolants acoustiques, polycarbonate haute résistance ou vitrage feuilleté, avec descente d'eau pluviale invisible dans les poteaux.",
  },
  {
    icon: ThermometerSnowflake,
    titre: "Sas vitré à rupture thermique",
    detail:
      "Menuiseries aluminium isolées et double vitrage limitant efficacement les déperditions thermiques à chaque entrée ou sortie de la maison.",
  },
  {
    icon: Palette,
    titre: "Thermolaquage Qualicoat durable",
    detail:
      "Finition thermolaquée haute tenue aux UV et aux intempéries, sans entretien, dans un large choix de teintes RAL coordonnées à votre façade.",
  },
] as const;

const demarchesCarport = [
  {
    badge: "Maçonnerie & réseaux",
    seuil: "Plots ou dalle",
    sousSeuil: "Plans d'exécution fournis",
    detail:
      "Plan coté des massifs béton ou de la dalle, platines d'ancrage et réservations électriques remis à votre artisan avant fabrication.",
    featured: false,
  },
  {
    badge: "Déclaration préalable",
    seuil: "≤ 20 m²",
    sousSeuil: "Jusqu'à 40 m² adossé en zone U (PLU)",
    detail:
      "Suffisante pour la plupart des carports 1 voiture et des sas d'entrée : AFD prépare avec vous plans cotés, coupes et insertion sur photo.",
    featured: true,
  },
  {
    badge: "Permis de construire",
    seuil: "> 20 m²",
    sousSeuil: "Carport double ou camping-car",
    detail:
      "Au-delà de 20 m² en autoporté (ou > 40 m² adossé en zone urbaine), nous constituons les pièces graphiques complètes de votre dossier.",
    featured: false,
  },
] as const;

const projetEtapes = [
  {
    step: "1",
    titre: "Visite technique & prise de cotes",
    detail:
      "Un conseiller AFD se déplace chez vous pour mesurer l'emprise, vérifier le dégagement des portières ou du perron et analyser l'exposition.",
  },
  {
    step: "2",
    titre: "Étude 3D sur photo & dossier mairie",
    detail:
      "Visualisez votre carport ou votre sas intégré à votre maison et bénéficiez de notre appui complet pour la déclaration préalable ou le permis.",
  },
  {
    step: "3",
    titre: "Fabrication sur-mesure à La Châtre (36)",
    detail:
      "Usinage numérique des profilés aluminium, contrôle qualité et préparation complète des fixations dans notre atelier du Berry.",
  },
  {
    step: "4",
    titre: "Pose salariée AFD & garantie décennale",
    detail:
      "Installation sans sous-traitance par nos équipes salariées, raccordement des options LED et réception signée avec garantie décennale.",
  },
] as const;

export default function CarportsSasPage() {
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

      {/* Niveau 2 : Comprendre la protection 4 saisons & le sas thermique */}
      <section
        aria-labelledby="protection-carport-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Colonne gauche : carte en-tête + 3 piliers */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  Protection véhicules &amp; entrée
                </p>
                <h2
                  id="protection-carport-title"
                  className="mt-2 font-display text-[20px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
                >
                  Un abri 4 saisons côté cour, un tampon thermique côté entrée
                </h2>
                <p className="mt-3 text-[14px] leading-[20px] text-muted sm:text-base sm:leading-relaxed">
                  Protégez vos véhicules sans la lourdeur d&apos;un garage fermé
                  et supprimez les déperditions devant votre porte d&apos;entrée
                  grâce à nos structures aluminium fabriquées sur-mesure.
                </p>
              </div>

              <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 shadow-xs sm:px-8">
                {protectionModes.map(
                  ({ icon: Icon, titre, detail }, index) => (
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
                  )
                )}
              </div>
            </div>

            {/* Colonne droite : photo plein cadre + encart sombre flottant 100 % sur-mesure */}
            <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:col-span-6 lg:min-h-full">
              <Image
                src={images.sasEntreeVitreAlu}
                alt="Sas d'entrée vitré contemporain en aluminium gris anthracite RAL 7016 à toiture plate devant une maison française moderne"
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
                <p className="font-display text-[24px] leading-tight font-extrabold tracking-tight tabular-nums text-white min-[440px]:text-4xl min-[440px]:leading-[2.5rem] sm:text-5xl sm:leading-none">
                  <span>100 %</span>{" "}
                  <span className="text-[#f25c66]">sur-mesure</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Carport 1 ou 2 voitures, grande hauteur camping-car et sas
                  d&apos;entrée vitré : chaque structure est fabriquée à La
                  Châtre (36) et posée par nos équipes salariées.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 3 : Trois solutions sur-mesure (3 cartes photo bord à bord) */}
      <section
        aria-labelledby="configurations-carport-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Configurations &amp; implantations
          </p>
          <h2
            id="configurations-carport-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            {data.configurationsTitle}
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Adossé au pignon, autoporté dans la cour ou vitré devant votre
            perron : chaque ouvrage est dimensionné selon vos accès et la
            hauteur de vos véhicules.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {configurationsCarport.map(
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
            )
          )}
        </div>
      </section>

      {/* Niveau 4 : Conception aluminium & résistance climatique (3 colonnes sombres) */}
      <section
        aria-labelledby="technique-carport-title"
        className="border-y border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Ingénierie &amp; fabrication française
            </p>
            <h2
              id="technique-carport-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Une charpente aluminium dimensionnée pour votre région
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Usinés dans notre atelier de La Châtre (36), nos carports et sas
              d&apos;entrée associent résistance aux intempéries, étanchéité
              parfaite et finitions soignées sans entretien.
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
                alt="Assemblage et usinage de précision sur profilés aluminium AFD pour carports et sas d'entrée sur-mesure"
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

      {/* Niveau 5 : Équipements, options & finitions (avec animation maison au scroll) */}
      <section
        aria-labelledby="equipements-carport-title"
        className="border-b border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Équipements &amp; options
            </p>
            <h2
              id="equipements-carport-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Personnalisez votre abri ou votre sas dans les moindres détails
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Parois brise-vue, cellier intégré, éclairage LED à détection et
              prédisposition borne électrique : adaptez votre installation à vos
              usages quotidiens.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.carportFermetureBriseVue}
                  alt="Carport aluminium gris anthracite équipé d'une paroi latérale brise-vue à lames horizontales et d'un cellier fermé intégré"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Parois latérales &amp; cellier intégré
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Protégez le côté exposé aux vents dominants et intégrez un
                    espace de rangement fermé directement sous la toiture du
                    carport.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "Paroi brise-vue à lames aluminium fixes ou ajourées",
                    "Panneaux vitrés, store ZIP ou décor métal découpé au laser AFD",
                    "Coffre ou cellier aluminium verrouillable pour vélos et outillage",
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
                  src={images.carportLedRechargeVe}
                  alt="Intérieur d'un carport aluminium gris anthracite en soirée avec éclairage LED intégré et borne de recharge pour véhicule électrique"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Confort quotidien, LED &amp; sécurité du sas
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Rentrez chez vous dans un espace éclairé, fonctionnel et
                    sécurisé, pensé pour la mobilité d&apos;aujourd&apos;hui comme
                    pour le confort de l&apos;entrée.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "Éclairage LED à détecteur de mouvement sans câble apparent",
                    "Intégration discrète d'une prise ou borne véhicule électrique",
                    "Porte de sas vitrée sécurisée avec seuil plat accessible PMR",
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

          <ProductFinitionsEditorial gamme="carports-sas-entree" />
        </div>
      </section>

      {/* Niveau 6a : Démarches mairie & maçonnerie */}
      <section
        aria-labelledby="demarches-carport-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Démarches &amp; maçonnerie
            </p>
            <h2
              id="demarches-carport-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Dossier mairie, massifs béton et accompagnement clé en main
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Votre conseiller AFD prépare les plans, coupes et insertions 3D
              pour la mairie et vous remet les cotes d&apos;implantation
              précises avant la mise en fabrication.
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
          {demarchesCarport.map(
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
                        Cas le plus fréquent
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
        aria-labelledby="parcours-carport-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Parcours AFD
            </p>
            <h2
              id="parcours-carport-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              De l&apos;étude d&apos;implantation à la pose sur votre terrain
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Un interlocuteur unique orchestre relevé sur site, fabrication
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
