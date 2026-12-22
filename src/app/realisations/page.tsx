import { buildMetadata } from "@/lib/seo";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageBanner } from "@/components/sections/PageBanner";
import { RealisationsGallery } from "@/components/sections/RealisationsGallery";
import { TrustBar } from "@/components/sections/TrustBar";

export const metadata = buildMetadata({
  title: "Nos réalisations — Vérandas, Pergolas & Menuiseries AFD",
  description:
    "Découvrez nos réalisations sur-mesure (vérandas 4 saisons, pergolas bioclimatiques, baies vitrées, portails et carports) posées par nos équipes salariées dans 14 départements.",
  path: "/realisations/",
});

export default function RealisationsPage() {
  return (
    <>
      <PageBanner
        title="Nos réalisations sur-mesure"
        description="Aperçu de chantiers fabriqués dans notre usine de La Châtre (36) et installés par nos propres poseurs salariés autour de nos 4 agences."
        breadcrumbLabel="Réalisations"
        path="/realisations/"
      />
      <TrustBar />
      <RealisationsGallery />
      <CtaBand
        title="Vous avez un projet similaire pour votre maison ?"
        ctaLabel="Demander mon devis gratuit"
      />
    </>
  );
}
