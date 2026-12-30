import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CloudRain,
  Droplets,
  Factory,
  FileDown,
  Palette,
  ShieldCheck,
  Sun,
  Wind,
} from "lucide-react";
import { brochures } from "@/content/brochures";
import { faqPergolas } from "@/content/faq";
import { images } from "@/content/produits";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";
import { CtaBand } from "@/components/sections/CtaBand";
import { MobileStickyCta } from "@/components/sections/MobileStickyCta";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { ProductFinitionsEditorial } from "@/components/sections/ProductFinitionsEditorial";

export const metadata = buildMetadata({
  title: "Pergolas bioclimatiques aluminium sur-mesure",
  description:
    "Pergolas bioclimatiques aluminium Wallis & Outdoor® sur-mesure : lames orientables 135°, tenue neige 90 kg/m², +400 teintes garanties jusqu'à 25 ans, pose salariée.",
  path: "/pergolas/",
});

const saisonsModes = [
  {
    icon: Sun,
    titre: "Climatisation naturelle sans effet de serre",
    detail:
      "En été, les lames orientables bloquent le rayonnement direct et évitent la surchauffe grâce à la circulation naturelle de l'air chaud vers le haut.",
  },
  {
    icon: Wind,
    titre: "Lumière & chaleur solaire préservées l'hiver",
    detail:
      "En ouvrant les lames jusqu'à 135°, le soleil bas réchauffe naturellement votre terrasse et laisse entrer un maximum de clarté dans votre pièce de vie.",
  },
  {
    icon: CloudRain,
    titre: "Zéro goutte d'eau, même à la réouverture",
    detail:
      "Fermées, les lames dirigent la pluie dans le chéneau et les poteaux. Leur profil spécifique maintient l'étanchéité à la réouverture après une averse : aucune goutte ne tombe sur la table.",
  },
] as const;

const configurations = [
  {
    badge: "Pose murale",
    image: images.pergolaAdosseeFacade,
    alt: "Pergola bioclimatique aluminium RAL 7016 adossée à une façade contemporaine au-dessus d'une baie vitrée",
    titre: "Pergola adossée à la façade",
    accroche:
      "Une vraie pièce en plus ouverte sur votre séjour, votre balcon ou votre terrasse dès les premiers beaux jours.",
    points: [
      "Grandes portées jusqu'à 7,00 × 3,50 m (ou 4,50 × 4,50 m, hauteur max. 3,00 m) en un seul module",
      "Appui mural sur-mesure et 2 poteaux fins de 105 × 105 mm préservant la vue",
      "Régule naturellement la température de vos baies vitrées attenantes",
    ],
  },
  {
    badge: "Îlot indépendant",
    image: images.pergolaAutoporteeIlot,
    alt: "Pergola bioclimatique autoportée sur 4 poteaux aménagée en îlot Pool House au bord d'une piscine",
    titre: "Pergola autoportée / Pool House",
    accroche:
      "Posée au bord de la piscine ou au cœur du jardin pour vos déjeuners, siestes à l'ombre et soirées d'été.",
    points: [
      "Poteaux robustes de 135 × 135 mm à fixations au sol invisibles (plaque ou encastrement)",
      "Implantation libre pour créer un Pool House ou une cuisine d'été couverte",
      "Fermetures latérales faciles (stores ZIP, vitrages coulissants, claustras)",
    ],
  },
  {
    badge: "Multi-travées",
    image: images.pergolaMultiModules,
    alt: "Grande pergola bioclimatique multi-modules double travée couvrant une vaste terrasse repas et détente",
    titre: "Sur-mesure complexe & pose entre murs",
    accroche:
      "Conception dédiée aux grandes terrasses familiales, patios, cours intérieures ou architectures en angle.",
    points: [
      "Pose entre murs sans aucun poteau pour couvrir élégamment un patio ou une cour",
      "Couplage de modules en largeur ou longueur (jusqu'à 7,00 × 7,00 m en double travée)",
      "Pilotage indépendant des zones de lames ou association avec une partie vitrée",
    ],
  },
] as const;

const conceptionPiliers = [
  {
    icon: Factory,
    titre: "Aluminium 6060 & axes inox Ø 12 mm",
    detail:
      "Structure Wallis & Outdoor® (Profils Systèmes, gammiste français depuis 1987) en aluminium 100 % recyclable usiné à La Châtre, mécanisme inox Ø 12 mm et visserie invisible.",
  },
  {
    icon: ShieldCheck,
    titre: "Tenue neige jusqu'à 90 kg/m²",
    detail:
      "Dimensionnement robuste supportant jusqu'à 90 kg/m² de charge de neige, adapté à votre zone climatique (plaine, couloirs ventés, Isère et Savoie).",
  },
  {
    icon: Droplets,
    titre: "Évacuation d'eau 100 % invisible",
    detail:
      "Chéneau périphérique à grand débit, descente intégrée dans le poteau (angle au choix) et réouverture des lames sans écoulement résiduel après la pluie.",
  },
  {
    icon: Palette,
    titre: "+400 teintes garanties 10 à 25 ans",
    detail:
      "Laquage écologique par poudre sans COV ni déchets, certifié Qualicoat et SEASIDE : gammes sablées Terra Cigala®, effets bois Maohé® et Éclats Métalliques®.",
  },
] as const;

const demarchesSeuils = [
  {
    badge: "Aucune formalité",
    seuil: "< 5 m²",
    sousSeuil: "Emprise au sol",
    detail:
      "Pose libre sans dossier d'urbanisme en mairie, hors secteur sauvegardé ou périmètre des Bâtiments de France (ABF).",
    featured: false,
  },
  {
    badge: "Déclaration préalable",
    seuil: "5 à 20 m²",
    sousSeuil: "Jusqu'à 40 m² adossée en zone U (PLU)",
    detail:
      "Sans permis de construire dans la majorité des projets particuliers : une simple déclaration préalable en mairie suffit (dans le respect du PLU local), préparée avec nos plans et insertions 3D.",
    featured: true,
  },
  {
    badge: "Permis de construire",
    seuil: "> 20 m²",
    sousSeuil: "Ou > 40 m² adossée en zone U",
    detail:
      "Constitution d'un dossier complet incluant plans de masse, coupes architecturales et insertion paysagère 3D.",
    featured: false,
  },
] as const;

const projetEtapes = [
  {
    step: "1",
    titre: "Visite technique & relevé sur site",
    detail:
      "Un conseiller AFD mesure la terrasse, analyse l'exposition solaire et vérifie les appuis de façade ou de dalle.",
  },
  {
    step: "2",
    titre: "Étude 3D sur photo de votre maison",
    detail:
      "Visualisez votre future pergola avec les teintes RAL, les lames et les accessoires retenus avant de valider.",
  },
  {
    step: "3",
    titre: "Usinage sur-mesure à La Châtre",
    detail:
      "Découpe numérique, préparation des câblages LED/ZIP et contrôle qualité complet en atelier dans le Berry.",
  },
  {
    step: "4",
    titre: "Pose 100 % salariée & mise en service",
    detail:
      "Installation soignée en 1 à 3 jours par nos poseurs salariés, réglages domotiques et réception de chantier signée.",
  },
] as const;

export default function PergolasPage() {
  return (
    <>
      <PageBanner
        title="Pergolas bioclimatiques aluminium sur-mesure"
        description="Agrandissez votre espace de vie sur la terrasse, le patio ou au bord de la piscine avec une pergola Wallis & Outdoor® fabriquée en France, étanche et garantie jusqu'à 25 ans sur le laquage."
        breadcrumbLabel="Pergolas"
        path="/pergolas/"
      />

      {/* Niveau 1 : Vue d'ensemble & repères clés */}
      <section className="w-full px-4 pt-[30px] pb-14 sm:px-[30px] sm:py-14">
        <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full min-w-0 overflow-hidden rounded-2xl border border-border lg:col-span-7">
            <Image
              src={images.pergolaVueEnsemble}
              alt="Pergola bioclimatique aluminium avec lames orientables, éclairage LED et store ZIP au bord d'une piscine"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              quality={75}
              className="object-cover"
            />
          </div>
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
              Une vraie pièce extérieure pour vivre votre terrasse en toute saison
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Du petit-déjeuner au soleil levant jusqu&apos;au brunch, à la
              sieste à l&apos;ombre ou aux soirées autour de la piscine, la
              pergola bioclimatique Wallis &amp; Outdoor® (conception française
              Profils Systèmes) s&apos;intègre avec une visserie invisible aux
              maisons contemporaines comme aux demeures classiques.
            </p>
            <ul className="space-y-2.5 text-sm text-ink">
              {[
                "Lames motorisées jusqu'à 135°, étanchéité maintenue à la réouverture après l'averse",
                "Structure aluminium 100 % recyclable, tenue à la neige jusqu'à 90 kg/m²",
                "Plus de 400 teintes sans COV (garantie laquage 10 à 25 ans), pose 100 % salariée",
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
                <Link
                  href="/demande-de-devis/?projet=pergola"
                  data-sticky-cta-trigger="true"
                >
                  <span>Demander mon devis gratuit</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="justify-center text-center"
              >
                <a
                  href={brochures.pergolas.href}
                  download={brochures.pergolas.filename}
                >
                  <FileDown
                    className="hidden h-4 w-4 text-brand sm:block"
                    aria-hidden="true"
                  />
                  <span className="text-center">{brochures.pergolas.label}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>

      </section>

      {/* Niveau 2 : Comprendre le principe bioclimatique */}
      <section
        aria-labelledby="bioclimatique-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Colonne gauche : carte en-tête épurée + liste des 3 modes saisonniers */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  Principe bioclimatique
                </p>
                <h2
                  id="bioclimatique-title"
                  className="mt-2 font-display text-[20px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
                >
                  Comment fonctionne une pergola au fil des saisons ?
                </h2>
                <p className="mt-3 text-[14px] leading-[20px] text-muted sm:text-base sm:leading-relaxed">
                  Grâce à des lames orientables motorisées jusqu&apos;à 135°, vous
                  modulez instantanément l&apos;ombre, la ventilation naturelle et
                  la protection contre la pluie.
                </p>
              </div>

              <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 shadow-xs sm:px-8">
                {saisonsModes.map(({ icon: Icon, titre, detail }, index) => (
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

            {/* Colonne droite : photo plein cadre + encart sombre flottant 0° → 135° */}
            <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:col-span-6 lg:min-h-full">
              <Image
                src={images.pergolaLamesBioclimatiques}
                alt="Lames orientables en aluminium gris anthracite d'une pergola bioclimatique AFD laissant filtrer la lumière naturelle"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                quality={75}
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent"
              />

              <div className="relative z-10 m-4 rounded-2xl bg-ink/95 p-6 text-white shadow-xl ring-1 ring-white/10 backdrop-blur-xs sm:m-6 sm:p-7">
                <p className="font-display text-4xl font-extrabold tracking-tight tabular-nums text-white sm:text-5xl">
                  <span>0°</span>{" "}
                  <span aria-hidden="true" className="text-[#f25c66]">
                    →
                  </span>{" "}
                  <span>135°</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Orientation motorisée et silencieuse sur axes inox Ø 12 mm :
                  modulez l&apos;ensoleillement au degré près, ventilez
                  naturellement l&apos;été et gardez votre mobilier au sec sous
                  l&apos;averse comme à la réouverture des lames.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 3 : Choisir l'implantation */}
      <section
        aria-labelledby="configurations-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Configurations
          </p>
          <h2
            id="configurations-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            Choisir l&apos;implantation adaptée à votre maison
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Chaque terrain et chaque façade appellent une pose sur-mesure,
            dimensionnée au millimètre près dans notre bureau d&apos;études.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {configurations.map(({ badge, image, alt, titre, accroche, points }) => (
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
      </section>

      {/* Niveau 4 : Spécificités techniques & fabrication française */}
      <section
        aria-labelledby="technique-title"
        className="border-y border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Ingénierie &amp; fabrication française
            </p>
            <h2
              id="technique-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Conçue pour durer face au vent, à la pluie et à la neige
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Conçues en France avec les profilés architecturaux Wallis &amp;
              Outdoor® (Profils Systèmes depuis 1987) et usinées sur-mesure à
              La Châtre, nos pergolas allient finesse des lignes, visserie
              invisible et mécanique inox durable.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-6 lg:grid-cols-3">
            <div className="flex flex-col gap-6">
              {conceptionPiliers.slice(0, 2).map(({ icon: Icon, titre, detail }) => (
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
                alt="Gros plan sur l'usinage et l'assemblage d'un profilé aluminium gris anthracite pour pergola bioclimatique dans l'atelier AFD"
                fill
                sizes="(min-width: 1024px) 32vw, 100vw"
                quality={75}
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-6">
              {conceptionPiliers.slice(2, 4).map(({ icon: Icon, titre, detail }) => (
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

      {/* Niveau 5 : Accessoires & personnalisation (entonnoir sur les options) */}
      <section
        aria-labelledby="accessoires-title"
        className="border-b border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Accessoires &amp; options
            </p>
            <h2
              id="accessoires-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Composez votre pergola sur-mesure
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Ajoutez dès l&apos;origine ou à mesure de vos envies les équipements
              qui transforment votre terrasse en véritable pièce extérieure.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.bsoLamesOrientables}
                  alt="Pergola bioclimatique aluminium équipée de stores ZIP motorisés, BSO et de parois vitrées coulissantes"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Fermetures latérales &amp; Pool House
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Protégez les côtés exposés au vent rasant, au soleil couchant ou
                    au vis-à-vis tout en gardant la vue sur votre jardin.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "Stores ZIP motorisés à toile micro-perforée anti-vent et anti-UV",
                    "Parois vitrées coulissantes panoramiques sans montant vertical",
                    "Brise-soleil orientables (BSO) et claustras aluminium décoratifs",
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
                  src={images.chauffageInfrarouge}
                  alt="Pergola bioclimatique motorisée avec équipements domotiques et capteurs météo intégrés à la structure aluminium"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Gestion climatique &amp; domotique
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Motorisation intégrée et module météo intelligent ajustant
                    automatiquement les lames selon le soleil, le vent, la
                    pluie ou la neige, même en votre absence.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "Capteurs soleil & pluie : régulation d'ombre et fermeture automatique dès la première averse",
                    "Anémomètre vent : mise en sécurité des lames et relevage automatique des stores ZIP",
                    "Mode hors-gel / neige automatique et pilotage par télécommande ou smartphone",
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

          <ProductFinitionsEditorial gamme="pergolas" />
        </div>
      </section>

      {/* Niveau 6a : Démarches mairie & réglementation */}
      <section
        aria-labelledby="demarches-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Démarches &amp; réglementation
            </p>
            <h2
              id="demarches-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Un accompagnement complet pour votre dossier mairie
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Bonne nouvelle : jusqu&apos;à 20 m² (et jusqu&apos;à 40 m² adossée
              en zone urbaine PLU), votre pergola s&apos;installe sans permis de
              construire. Notre bureau d&apos;études vérifie le PLU de votre
              commune et prépare vos plans cotés et insertions 3D.
            </p>
          </div>

          <div className="shrink-0">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/demande-de-devis/?projet=pergola">
                <span>Étudier mon projet pergola</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {demarchesSeuils.map(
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
                        80 % des projets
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
        aria-labelledby="parcours-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Parcours AFD
            </p>
            <h2
              id="parcours-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              De l&apos;esquisse 3D à la réception de chantier
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Un interlocuteur unique pilote votre dossier, de la prise de cotes
              jusqu&apos;à la mise en service par nos poseurs salariés.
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
      <FaqSection
        title="Questions fréquentes sur les pergolas bioclimatiques"
        items={faqPergolas}
      />
      <CtaBand
        title="Configurez votre pergola ou Pool House avec un conseiller"
        ctaLabel="Demander mon devis gratuit"
      />
      <MobileStickyCta
        triggerSelector='[data-sticky-cta-trigger="true"]'
        href="/demande-de-devis/?projet=pergola"
      />
    </>
  );
}
