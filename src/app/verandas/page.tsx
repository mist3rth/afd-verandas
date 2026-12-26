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
  Sun,
  ThermometerSnowflake,
  Volume2,
} from "lucide-react";
import { brochures } from "@/content/brochures";
import { faqVerandas } from "@/content/faq";
import { images } from "@/content/produits";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";
import { CtaBand } from "@/components/sections/CtaBand";
import { MobileStickyCta } from "@/components/sections/MobileStickyCta";
import { DecorsMetalCallout } from "@/components/sections/DecorsMetalCallout";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { VerandasFinitionsEditorial } from "@/components/sections/VerandasFinitionsEditorial";

export const metadata = buildMetadata({
  title: "Vérandas aluminium sur-mesure 4 saisons",
  description:
    "Gagnez +20 à +40 m² avec une véranda aluminium à rupture thermique RE2020 fabriquée à La Châtre (36) et posée par nos équipes salariées.",
  path: "/verandas/",
});

const confortModes = [
  {
    icon: ThermometerSnowflake,
    titre: "Isolation thermique hiver conforme RE2020",
    detail:
      "Profilés aluminium à rupture totale de pont thermique, seuils isolés et double ou triple vitrage basse émissivité pour conserver la chaleur.",
  },
  {
    icon: Sun,
    titre: "Protection solaire d'été sans effet de serre",
    detail:
      "Vitrages à contrôle solaire limitant l'apport thermique estival et toiture haute performance pour maintenir une fraîcheur naturelle.",
  },
  {
    icon: Volume2,
    titre: "Confort acoustique & lumière panoramique",
    detail:
      "Vitrages feuilletés phoniques atténuant le bruit de la pluie et profilés fins maximisant le clair de vitrage toute l'année.",
  },
] as const;

const architectures = [
  {
    badge: "Esprit contemporain",
    image: images.verandaToiturePlate,
    alt: "Véranda contemporaine à toiture plate aluminium gris anthracite avec puits de lumière vitré AFD",
    titre: "Véranda toiture plate",
    accroche:
      "Ligne contemporaine avec puits de lumière vitré pour agrandir votre salon ou cuisine sans alourdir la façade.",
    points: [
      "Aspect véritable extension architecturale avec spots encastrés",
      "Puits de lumière central vitré pour illuminer le cœur de maison",
      "Isolation renforcée sous toiture à forte inertie thermique",
    ],
  },
  {
    badge: "Style verrière",
    image: images.fenetresBaies,
    alt: "Véranda verrière atelier aux profilés fins aluminium noir et gris anthracite ouverte sur le jardin",
    titre: "Véranda verrière atelier",
    accroche:
      "Charpente fine à l'esprit verrière d'artiste pour un apport maximal de lumière naturelle toute l'année.",
    points: [
      "Finesse des masses aluminium pour un style atelier lumineux",
      "Toiture vitrée ou mixte adaptée aux façades anciennes ou récentes",
      "Harmonie avec vos menuiseries intérieures et extérieures",
    ],
  },
  {
    badge: "Neuf & rénovation",
    image: images.verandaInterieur,
    alt: "Véranda extension d'angle 4 saisons aménagée en salon lumineux ouverte sur un jardin",
    titre: "Extension d'angle, classique ou remplacement",
    accroche:
      "Adaptation sur-mesure aux maisons de pays comme aux pavillons récents, ou dépose-remplacement d'une ancienne véranda.",
    points: [
      "Intégration en angle, en façade ou entre murs existants",
      "Remplacement d'ancienne structure sur dalle et murets conservés",
      "Surface habitable de +20 à +40 m² sans déménager",
    ],
  },
] as const;

const conceptionPiliers = [
  {
    icon: ShieldCheck,
    titre: "Rupture thermique & RE2020",
    detail:
      "Barrettes polyamide haute performance sur les dormants, ouvrants et toiture pour garantir une véritable pièce à vivre été comme hiver.",
  },
  {
    icon: Layers,
    titre: "Toiture haute performance",
    detail:
      "Panneaux opaques isolants acoustiques, vitrages de toiture à contrôle solaire ou toiture plate avec dôme lumineux.",
  },
  {
    icon: Lock,
    titre: "Coulissants à levage & sécurité",
    detail:
      "Baies grand format maniables sans effort, vitrages retardateurs d'effraction et serrures multipoints haute sécurité.",
  },
  {
    icon: Palette,
    titre: "Qualicoat & bi-coloration",
    detail:
      "Thermolaquage durable certifié Qualicoat avec possibilité de teinte différente côté façade et blanc lumineux côté intérieur.",
  },
] as const;

const demarchesVeranda = [
  {
    badge: "Maçonnerie & réseaux",
    seuil: "Dalle & seuils",
    sousSeuil: "Plans d'exécution fournis",
    detail:
      "Plan coté de maçonnerie, seuils encastrés et réservations électriques remis à votre artisan avant la mise en fabrication.",
    featured: false,
  },
  {
    badge: "Déclaration préalable",
    seuil: "≤ 20 m²",
    sousSeuil: "Jusqu'à 40 m² en zone urbaine (PLU)",
    detail:
      "Le cas le plus fréquent : dossier mairie préparé par AFD avec plans cotés, coupes et insertion 3D sur photo de votre façade.",
    featured: true,
  },
  {
    badge: "Permis de construire",
    seuil: "> 20 m²",
    sousSeuil: "Ou > 40 m² en zone U (> 150 m² total)",
    detail:
      "Constitution complète des pièces graphiques du permis (plans de masse, façades, coupes et insertion paysagère 3D).",
    featured: false,
  },
] as const;

const projetEtapes = [
  {
    step: "1",
    titre: "Visite technique & prise de cotes",
    detail:
      "Un conseiller AFD se déplace chez vous pour étudier l'exposition, la façade et les contraintes de maçonnerie ou de dalle.",
  },
  {
    step: "2",
    titre: "Étude 3D sur photo & dossier mairie",
    detail:
      "Visualisez votre extension intégrée à votre maison et bénéficiez de notre appui complet pour la déclaration préalable ou le permis.",
  },
  {
    step: "3",
    titre: "Usinage sur-mesure à La Châtre (36)",
    detail:
      "Découpe numérique, assemblage des châssis à rupture thermique et contrôle qualité en atelier dans le Berry.",
  },
  {
    step: "4",
    titre: "Pose salariée AFD en 3 à 5 jours",
    detail:
      "Montage étanche sans sous-traitance par nos poseurs salariés, réglages des baies et réception signée avec garantie décennale.",
  },
] as const;

export default function VerandasPage() {
  return (
    <>
      <PageBanner
        title="Vérandas aluminium sur-mesure 4 saisons"
        description="Agrandissez votre maison avec une véritable pièce à vivre isolée, fabriquée dans notre usine de La Châtre (36) et posée en direct par nos équipes."
        breadcrumbLabel="Vérandas"
        path="/verandas/"
      />

      {/* Niveau 1 : Vue d'ensemble */}
      <section className="w-full px-4 pt-[30px] pb-14 sm:px-[30px] sm:py-14">
        <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full min-w-0 overflow-hidden rounded-2xl border border-border lg:col-span-7">
            <Image
              src={images.verandaVueEnsemble}
              alt="Salon lumineux dans une véranda aluminium toiture plate AFD ouverte sur un jardin"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              quality={75}
              className="object-cover"
            />
          </div>
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
              Le confort d&apos;une vraie extension maçonnée, la lumière en plus
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Oubliez l&apos;effet de serre en été et le froid en hiver. Nos
              vérandas 4 saisons associent profilés aluminium à rupture de pont
              thermique, toiture haute performance et coulissants à levage.
            </p>
            <ul className="space-y-2.5 text-sm text-ink">
              {[
                "Étude technique et intégration 3D sur photo de votre maison",
                "Choix de teintes RAL thermolaquées Qualicoat",
                "Financement possible sous 48 h et garantie décennale",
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
                  href="/demande-de-devis/?projet=veranda"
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
                  href={brochures.verandas.href}
                  download={brochures.verandas.filename}
                >
                  <FileDown
                    className="hidden h-4 w-4 text-brand sm:block"
                    aria-hidden="true"
                  />
                  <span className="text-center">{brochures.verandas.label}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 2 : Comprendre le confort 4 saisons */}
      <section
        aria-labelledby="confort-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Colonne gauche : carte en-tête + 3 piliers de confort */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-3xl border border-border bg-card p-7 shadow-xs sm:p-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
                  Confort 4 saisons
                </p>
                <h2
                  id="confort-title"
                  className="mt-2 font-display text-[20px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
                >
                  Une vraie pièce à vivre, été comme hiver
                </h2>
                <p className="mt-3 text-[14px] leading-[20px] text-muted sm:text-base sm:leading-relaxed">
                  Salon, cuisine ouverte sur le jardin, salle à manger ou
                  bureau : nos vérandas sont conçues pour être habitées 365
                  jours par an sans surchauffe ni condensation.
                </p>
              </div>

              <div className="divide-y divide-border rounded-3xl border border-border bg-card px-6 shadow-xs sm:px-8">
                {confortModes.map(({ icon: Icon, titre, detail }, index) => (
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

            {/* Colonne droite : photo plein cadre + encart sombre flottant +20 → +40 m² */}
            <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:col-span-6 lg:min-h-full">
              <Image
                src={images.verandaConfort4Saisons}
                alt="Intérieur lumineux d'une véranda 4 saisons salon et salle à manger aluminium gris anthracite AFD"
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
                <p className="font-display text-[30px] leading-tight font-extrabold tracking-tight tabular-nums text-white min-[400px]:text-4xl min-[400px]:leading-[2.5rem] sm:text-5xl sm:leading-none">
                  <span className="text-[30px] min-[400px]:text-4xl sm:text-5xl">+20</span>{" "}
                  <span
                    aria-hidden="true"
                    className="text-[24px] text-[#f25c66] min-[400px]:text-4xl sm:text-5xl"
                  >
                    →
                  </span>{" "}
                  <span className="text-[30px] min-[400px]:text-4xl sm:text-5xl">+40 m²</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Agrandissez votre maison sans déménager : nous concevons des
                  extensions sur-mesure à rupture thermique RE2020 posées en 3 à
                  5 jours par nos équipes salariées.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Niveau 3 : Diverses architectures adaptées à votre maison (Option 1) */}
      <section
        aria-labelledby="architectures-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Architectures &amp; styles
          </p>
          <h2
            id="architectures-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            Diverses architectures adaptées à votre maison
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Chaque façade et chaque usage appellent une ligne architecturale
            dessinée sur-mesure dans notre bureau d&apos;études.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {architectures.map(({ badge, image, alt, titre, accroche, points }) => (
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

      {/* Niveau 4 : Ingénierie thermique & fabrication française (3 colonnes sombres) */}
      <section
        aria-labelledby="technique-veranda-title"
        className="border-y border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Ingénierie &amp; isolation RE2020
            </p>
            <h2
              id="technique-veranda-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Une conception thermique digne d&apos;une extension maçonnée
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Usinées dans notre atelier de La Châtre (36), nos vérandas
              associent étanchéité parfaite à l&apos;air et à l&apos;eau,
              performance isolante et finesse des profilés.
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
                alt="Assemblage et usinage de précision sur profilé aluminium à rupture de pont thermique dans l'atelier AFD"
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

      {/* Niveau 5 : Équipements, ouvertures & finitions (avec animation maison au scroll) */}
      <section
        aria-labelledby="equipements-veranda-title"
        className="border-b border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Équipements &amp; options
            </p>
            <h2
              id="equipements-veranda-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Équipez votre véranda selon votre rythme de vie
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Volets roulants intégrés, BSO, baies coulissantes à levage et
              domotique : personnalisez chaque détail dès la conception.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.voletRoulantVeranda}
                  alt="Véranda aluminium équipée de volets roulants motorisés à coffres intégrés dans les chéneaux"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Occultation &amp; protection solaire
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    Maîtrisez l&apos;éblouissement, préservez votre intimité le
                    soir venu et bloquez la chaleur avant qu&apos;elle ne
                    pénètre.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {[
                    "Volets roulants motorisés à coffres intégrés dans les chéneaux",
                    "Brise-soleil orientables (BSO) et stores ZIP anti-UV en façade",
                    "Stores de toiture intérieurs ou extérieurs sur coulisses aluminium",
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
                  src={images.baieCoulissanteGalandage}
                  alt="Baie coulissante aluminium à ouverture panoramique sur terrasse avec rail encastré"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Ouvertures, ventilation &amp; sécurité
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Ouvrez largement votre extension sur la terrasse dès les
                    beaux jours tout en garantissant la sécurité de votre
                    habitation.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {[
                    "Coulissants 2, 3 ou 4 vantaux sur 2 à 3 rails et galandage",
                    "Châssis oscillo-battants et aérateurs autoréglables intégrés",
                    "Vitrage feuilleté retardateur d'effraction et verrouillage 3 points",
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

          <VerandasFinitionsEditorial />
        </div>
      </section>

      {/* Niveau 6a : Démarches mairie & maçonnerie */}
      <section
        aria-labelledby="demarches-veranda-title"
        className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Démarches &amp; maçonnerie
            </p>
            <h2
              id="demarches-veranda-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Dossier mairie, coordination dalle et financement 48 h
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Votre conseiller AFD prépare les plans, coupes et insertions 3D
              pour la mairie et vous remet les cotes de maçonnerie précises
              avant la mise en fabrication.
            </p>
          </div>

          <div className="shrink-0">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/demande-de-devis/?projet=veranda">
                <span>Étudier mon projet véranda</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {demarchesVeranda.map(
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
        aria-labelledby="parcours-veranda-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Parcours AFD
            </p>
            <h2
              id="parcours-veranda-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              De l&apos;esquisse 3D à la réception de votre extension
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Un interlocuteur unique pilote votre projet véranda, du relevé sur
              place jusqu&apos;à l&apos;installation par nos équipes salariées.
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
      <FaqSection
        title="Questions fréquentes sur les vérandas 4 saisons"
        items={faqVerandas}
      />
      <CtaBand
        title="Estimez votre projet véranda avec un technicien-conseil"
        ctaLabel="Demander mon devis gratuit"
      />
      <MobileStickyCta
        triggerSelector='[data-sticky-cta-trigger="true"]'
        href="/demande-de-devis/?projet=veranda"
      />
    </>
  );
}
