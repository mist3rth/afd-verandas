import { buildMetadata } from "@/lib/seo";
import { CtaBand } from "@/components/sections/CtaBand";
import { MagazineTabs } from "@/components/sections/MagazineTabs";
import { PageBanner } from "@/components/sections/PageBanner";

export const metadata = buildMetadata({
  title: "Actualités & Blog AFD — Conseils Vérandas, Pergolas & Menuiseries",
  description:
    "Actualités AFD (AFDays, MÉTALFAB, avis clients) et articles conseils par thème : démarches mairie, confort thermique, vérandas, pergolas et rénovation.",
  path: "/magazine/",
});

export default function MagazinePage() {
  return (
    <>
      <PageBanner
        title="Actualités & Blog AFD"
        description="Retrouvez l'actualité de nos 4 agences et nos dossiers pratiques sur les démarches, l'isolation, les vérandas, pergolas et menuiseries sur-mesure."
        breadcrumbLabel="Actualités & Blog"
        path="/magazine/"
      />
      <MagazineTabs />
      <CtaBand
        title="Une question technique sur votre projet ?"
        ctaLabel="Demander mon devis gratuit"
      />
    </>
  );
}
