import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  DraftingCompass,
  Factory,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { images } from "@/content/produits";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { AProposPolesCards } from "@/components/sections/AProposPolesCards";
import { AProposStatsRibbon } from "@/components/sections/AProposStatsRibbon";
import { CtaBand } from "@/components/sections/CtaBand";
import { LabelsGarantiesSection } from "@/components/sections/LabelsGarantiesSection";
import { MissionVisionSection } from "@/components/sections/MissionVisionSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { ShowroomsList } from "@/components/sections/ShowroomsList";
import { TrustBar } from "@/components/sections/TrustBar";

export const metadata = buildMetadata({
  title: "À propos d'AFD — Fabricant français depuis 1993",
  description:
    "Découvrez AFD (Aluminium Fabrication Diffusion) : usine de fabrication à La Châtre (36), 4 agences en France, équipes salariées sans sous-traitance et pôle Pro & Métallerie.",
  path: "/a-propos/",
});







const atelierPiliers = [
  {
    title: "Bureau d'études & 3D intégré",
    description:
      "Dimensionnement technique, note de calcul neige/vent et intégration 3D sur photo de votre maison avant lancement en production.",
    icon: DraftingCompass,
  },
  {
    title: "Usinage sur-mesure à La Châtre",
    description:
      "Découpe, perçage, sertissage d'angles et assemblage contrôlés en atelier dans le Berry sans standardisation forcée.",
    icon: Factory,
  },
  {
    title: "Thermolaquage Qualicoat & RE2020",
    description:
      "Profilés à rupture de pont thermique totale, vitrages performants et large palette de teintes RAL garanties longue durée.",
    icon: ShieldCheck,
  },
  {
    title: "Pose 100 % salariée & SAV direct",
    description:
      "Chantiers posés exclusivement par nos équipes salariées internes, avec réception signée et service après-vente rattaché à chaque agence.",
    icon: Wrench,
  },
] as const;

export default function AProposPage() {
  return (
    <>
      <PageBanner
        title="À propos d'AFD — Fabricant français depuis 1993"
        description="Aluminium Fabrication Diffusion conçoit, fabrique dans le Berry et installe vos vérandas, pergolas, menuiseries et ouvrages de métallerie en circuit court."
        breadcrumbLabel="À propos"
        path="/a-propos/"
      />

      <TrustBar />

      {/* Présentation générale & chiffres clés */}
      <section className="w-full px-4 pt-[30px] pb-14 sm:px-[30px] sm:py-14">
        <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full min-w-0 overflow-hidden rounded-2xl border border-border lg:col-span-6">
            <Image
              src={images.usineSiegeAfd}
              alt="Façade de l'usine et du siège AFD à La Châtre (36) — Menuisier Certifié Profils Systèmes"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={75}
              className="object-cover"
            />
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-6">
            <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-3xl sm:leading-9">
              Une PME industrielle française à taille humaine, sans intermédiaire
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Fondée en {site.foundingYear} à La Châtre (Indre) et présidée par
              Franck Luquet, <strong>{site.legalName}</strong> maîtrise
              l&apos;ensemble de la chaîne : bureau d&apos;études interne, usinage
              à commande numérique et installation chez nos clients.
            </p>
            <ul className="space-y-2.5 text-sm text-ink">
              {[
                "Fabrication sur-mesure à La Châtre (36) : zéro marge de revendeur ou franchisé",
                "Pose 100 % assurée par nos propres équipes salariées (zéro sous-traitance)",
                "SAV réactif piloté en proximité par nos 4 agences régionales",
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
            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg">
                <Link href="/demande-de-devis/">
                  <span>Démarrer mon projet</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/recrutement/">Rejoindre nos équipes</Link>
              </Button>
            </div>
          </div>
        </div>

        <AProposStatsRibbon />
      </section>

      {/* Mission & Vision */}
      <MissionVisionSection />

      {/* Au cœur de notre outil industriel */}
      <section
        aria-labelledby="outil-industriel-title"
        className="border-b border-border bg-card"
      >
        <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface-alt lg:col-span-6">
              <Image
                src={images.atelierSoudureAfd}
                alt="Technicien soudeur AFD assemblant une structure métallique sur-mesure dans l'usine de La Châtre (36)"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                quality={75}
                className="object-cover"
              />
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-brand">
                  Outil industriel &amp; savoir-faire
                </p>
                <h2
                  id="outil-industriel-title"
                  className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-3xl sm:leading-9"
                >
                  De la découpe numérique à la pose salariée
                </h2>
                <p className="text-base leading-relaxed text-muted">
                  Chaque ouvrage sort de nos lignes avec une traçabilité
                  complète des profilés, des quincailleries et des vitrages.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {atelierPiliers.map(({ title, description, icon: Icon }) => (
                  <div
                    key={title}
                    className="rounded-xl border border-border bg-card p-4 shadow-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-white"
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-sm font-extrabold text-ink">
                        {title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <AProposPolesCards />
        </div>
      </section>

      <LabelsGarantiesSection />
      <ShowroomsList />
      <CtaBand />
    </>
  );
}
