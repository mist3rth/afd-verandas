import { siege } from "@/content/agences";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/sections/PageBanner";

export const metadata = buildMetadata({
  title: "Politique de confidentialité & RGPD",
  description:
    "Traitement des données personnelles issues des demandes de devis AFD Habitat.",
  path: "/confidentialite/",
});

export default function ConfidentialitePage() {
  return (
    <>
      <PageBanner
        title="Politique de confidentialité"
        description="Comment nous recueillons et protégeons vos données lorsque vous demandez un devis."
        breadcrumbLabel="Confidentialité"
        path="/confidentialite/"
      />
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-12 text-sm text-ink sm:px-[30px] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold">1. Finalité du traitement</h2>
          <p>
            Les informations saisies dans le formulaire de demande de devis
            (identité, coordonnées, code postal et description du projet) sont
            utilisées exclusivement par <strong>{site.legalName}</strong> pour
            étudier la faisabilité géographique de votre projet et vous mettre en
            relation avec l&apos;agence AFD la plus proche.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold">2. Cookies &amp; traceurs</h2>
          <p>
            Ce site n&apos;utilise aucun cookie publicitaire ou outil de suivi tiers.
            Les paramètres de provenance de visite (UTM / page d&apos;arrivée) sont
            conservés uniquement le temps de votre session navigateur via{" "}
            <code>sessionStorage</code> afin de mesurer l&apos;efficacité de nos pages.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold">3. Vos droits</h2>
          <p>
            Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de
            rectification et de suppression de vos données en écrivant à{" "}
            <a
              href={`mailto:${siege.email}`}
              className="font-semibold text-brand underline underline-offset-4"
            >
              {siege.email}
            </a>
            .
          </p>
        </section>
      </div>
    </>
  );
}
