import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Mail,
  MapPin,
  Phone,
  Wrench,
} from "lucide-react";
import { agences, siege } from "@/content/agences";
import { images } from "@/content/produits";
import { buildMetadata } from "@/lib/seo";
import { SavForm } from "@/components/forms/SavForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { Badge } from "@/components/ui/badge";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";
import { MobileCarousel } from "@/components/ui/MobileCarousel";

export const metadata = buildMetadata({
  title: "Service Après-Vente (SAV) & Entretien",
  description:
    "Espace SAV AFD Habitat : déclarez une intervention, contactez votre agence locale (La Châtre, Montluçon, Courtry, Grenoble), consultez nos garanties et conseils d'entretien.",
  path: "/sav/",
});

const savAtouts = [
  {
    id: "interne",
    label: "Pose & SAV 100 % salariés",
    value: "Aucune sous-traitance sur vos interventions",
    icon: Wrench,
  },
  {
    id: "usine",
    label: "Pièces d'origine usine",
    value: "Approvisionnement direct depuis La Châtre (36)",
    icon: Factory,
  },
  {
    id: "siege",
    label: "Coordination Siège",
    value: `${siege.telephone} · ${siege.email}`,
    icon: Phone,
  },
] as const;

const parcoursSav = [
  {
    step: "1",
    titre: "Déclaration & diagnostic sur photos",
    detail:
      "Décrivez l'ouvrage et joignez 2 à 3 photos : notre référent technique identifie immédiatement le réglage ou la pièce nécessaire.",
  },
  {
    step: "2",
    titre: "Vérification dossier & pièces d'origine",
    detail:
      "Nous retrouvons les plans de fabrication dans nos archives usine à La Châtre (36) pour préparer le composant exact.",
  },
  {
    step: "3",
    titre: "Planification avec nos équipes salariées",
    detail:
      "Votre agence de proximité fixe un rendez-vous d'intervention adapté à vos disponibilités dans l'un de nos 14 départements.",
  },
  {
    step: "4",
    titre: "Intervention soignée & contrôle complet",
    detail:
      "Nos techniciens réalisent le réglage, le remplacement et le test d'étanchéité ou de motorisation avant réception.",
  },
] as const;

const garantiesPoints = [
  "Garantie décennale sur la structure, le gros œuvre et l'étanchéité",
  "Thermolaquage aluminium certifié Qualicoat garanti 10 à 25 ans selon gamme",
  "Suivi fabricant des motorisations, capteurs et quincailleries (Somfy, etc.)",
  "Traçabilité complète des cotes et profilés dans nos ateliers depuis 1993",
] as const;

const entretienPoints = [
  "Nettoyez les profilés aluminium 1 à 2 fois par an à l'eau tiède et savon doux",
  "Dépoussiérez les rails de coulissants, goulottes et évacuations d'eau pluviale",
  "Lubrifiez légèrement les serrures, paumelles et points de fermeture chaque année",
  "Contrôlez visuellement les joints et évitez tout produit abrasif ou solvant",
] as const;

const faqSav = [
  {
    question: "Qui intervient lors d'une demande de SAV chez AFD ?",
    reponse:
      "Chez AFD, toutes les interventions SAV sont réalisées en direct par nos propres techniciens poseurs salariés, rattachés à votre agence de proximité (La Châtre, Montluçon, Courtry ou Grenoble), sans sous-traitance.",
  },
  {
    question: "Quels éléments fournir pour accélérer la prise en charge ?",
    reponse:
      "Indiquez votre nom, commune, l'ouvrage concerné et si possible l'année de pose ou la référence de votre facture. Joindre 2 à 3 photos nettes (vue d'ensemble et gros plan de la pièce ou du réglage) permet de préparer le matériel dès la première visite.",
  },
  {
    question: "Intervenez-vous aussi sur des ouvrages anciens fabriqués par AFD ?",
    reponse:
      "Oui. Nous conservons les dossiers techniques de fabrication dans notre usine de La Châtre (36) et disposons de pièces compatibles (joints, roulettes, serrures, motorisations) pour entretenir et rénover vos menuiseries et vérandas.",
  },
  {
    question: "Ma motorisation ou télécommande ne répond plus, que faire ?",
    reponse:
      "Vérifiez d'abord les piles de l'émetteur et l'alimentation électrique au tableau. Si le défaut persiste, précisez le type de moteur ou de télécommande dans le formulaire SAV ci-dessus afin que notre technicien planifie un diagnostic.",
  },
  {
    question: "Quelle est la couverture de garantie sur mes menuiseries et vérandas ?",
    reponse:
      "Nos ouvrages bénéficient de la garantie décennale sur l'installation et l'étanchéité, du laquage certifié Qualicoat (10 à 25 ans selon les profilés) et de la garantie constructeur sur les motorisations et vitrages.",
  },
] as const;

export default function SavPage() {
  return (
    <>
      <PageBanner
        title="Service Après-Vente (SAV)"
        description="Un suivi durable et direct assuré par nos propres techniciens salariés depuis nos 4 agences régionales, sans sous-traitance."
        breadcrumbLabel="Espace SAV"
        path="/sav/"
      />

      {/* Niveau 1 : Formulaire SAV & Engagements directs */}
      <section className="w-full px-4 py-12 sm:px-[30px] sm:py-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <aside
            aria-label="Engagements SAV AFD"
            className="order-2 relative flex min-h-[460px] min-w-0 flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:order-1 lg:col-span-5 lg:min-h-full"
          >
            <Image
              src={images.poseEquipeSalariee}
              alt="Technicien poseur salarié AFD intervenant avec précision sur une structure aluminium"
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              quality={75}
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent"
            />

            <div className="relative z-10 flex flex-col gap-3 p-4 sm:p-6">
              {savAtouts.map(({ id, label, value, icon: Icon }) => (
                <div
                  key={id}
                  className="flex cursor-default items-center gap-3.5 rounded-2xl bg-white p-3.5 text-left shadow-lg"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-muted">{label}</p>
                    <p className="mt-0.5 break-words text-sm font-bold leading-snug text-ink">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
            <SavForm />
          </div>
        </div>
      </section>

      {/* Niveau 2 : Vos 4 agences SAV de proximité */}
      <section
        aria-labelledby="agences-sav-title"
        className="border-y border-border bg-surface-alt/70"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Contacts directs par bassin
            </p>
            <h2
              id="agences-sav-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Vos 4 pôles SAV de proximité
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Chaque agence dispose de sa propre équipe de pose et assure le
              suivi après-vente sur ses départements d&apos;ancrage.
            </p>
          </div>

          <MobileCarousel
            ariaLabel="Vos 4 pôles SAV de proximité"
            desktopGridClassName="sm:grid-cols-2 xl:grid-cols-4"
            className="mt-10"
          >
            {agences.map((agence) => (
              <article
                key={agence.id}
                className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="neutral">{agence.role}</Badge>
                    <span className="text-xs font-semibold text-muted">
                      {agence.departements.map((d) => d.code).join(" · ")}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-extrabold text-ink">
                      {agence.ville}
                    </h3>
                    <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-muted">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>
                        {agence.rue}, {agence.codePostal} {agence.ville}
                      </span>
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-border pt-4 text-sm">
                    <a
                      href={`tel:${agence.telephoneE164}`}
                      className="flex items-center gap-2 font-bold text-ink transition-colors hover:text-brand"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span>{agence.telephone}</span>
                    </a>
                    <a
                      href={`mailto:${agence.email}?subject=${encodeURIComponent(
                        `[SAV AFD] Demande d'intervention — ${agence.ville}`
                      )}`}
                      className="flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-brand"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span className="truncate">{agence.email}</span>
                    </a>
                  </div>
                </div>

                <Link
                  href={`/showrooms/agence/${agence.id}/`}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 border-t border-border pt-4 text-sm font-bold text-brand underline-offset-4 hover:underline"
                >
                  <span>Voir la fiche agence</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </MobileCarousel>
        </div>
      </section>

      {/* Niveau 3 : Parcours d'une intervention SAV */}
      <section aria-labelledby="parcours-sav-title" className="bg-surface">
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Prise en charge structurée
            </p>
            <h2
              id="parcours-sav-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Comment se déroule votre suivi SAV
            </h2>
            <p className="text-base leading-relaxed text-muted">
              De la réception de votre signalement jusqu&apos;au contrôle final,
              un processus clair adossé à notre usine du Berry.
            </p>
          </div>

          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {parcoursSav.map(({ step, titre, detail }) => (
              <li key={step} className="flex items-stretch gap-4">
                <div aria-hidden="true" className="flex flex-col items-center">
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

      {/* Niveau 4 : Garanties & Entretien (2 cartes contrastées rouge & bleu nuit) */}
      <section
        aria-labelledby="garanties-entretien-title"
        className="border-t border-border bg-surface-alt/50"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Durabilité &amp; sérénité
            </p>
            <h2
              id="garanties-entretien-title"
              className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
            >
              Vos garanties &amp; bons réflexes d&apos;entretien
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-brand text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.atelierFabricationAfd}
                  alt="Atelier de fabrication AFD à La Châtre : assemblage et contrôle qualité d'un châssis aluminium sur-mesure"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Vos garanties fabricant &amp; poseur
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                    En tant que concepteur, fabricant et installateur, AFD
                    assume l&apos;entière responsabilité de ses ouvrages.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/20 pt-5 text-sm text-white/95">
                  {garantiesPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="group relative isolate grid min-h-[280px] overflow-hidden rounded-3xl bg-ink text-white shadow-sm sm:grid-cols-12">
              <HouseWatermarkMotion delay={0.12} />

              <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-black/25 sm:col-span-5 sm:aspect-auto sm:h-full">
                <Image
                  src={images.savEntretienOuvrages}
                  alt="Véranda aluminium lumineuse aux profilés thermolaqués entretenus avec soin"
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  quality={75}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="relative z-10 flex flex-col justify-between p-7 sm:col-span-7 sm:p-8">
                <div>
                  <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                    Conseils d&apos;entretien de vos ouvrages
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                    Quelques gestes simples chaque année préservent l&apos;éclat
                    du thermolaquage et la fluidité de vos coulissants.
                  </p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-slate-100">
                  {entretienPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#f25c66]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      <FaqSection items={faqSav} />

      <CtaBand
        title="Un nouveau projet d'extension ou de menuiserie ?"
        subtitle="Nos techniciens-conseils vous accompagnent également pour faire évoluer votre habitat : véranda, pergola, fermeture ou motorisation."
      />
    </>
  );
}
