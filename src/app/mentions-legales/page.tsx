import { siege } from "@/content/agences";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/sections/PageBanner";

export const metadata = buildMetadata({
  title: "Mentions légales",
  description: "Mentions légales du site AFD Habitat — Aluminium Fabrication Diffusion.",
  path: "/mentions-legales/",
});

export default function MentionsLegalesPage() {
  return (
    <>
      <PageBanner
        title="Mentions légales"
        description="Informations réglementaires relatives à l'éditeur et à l'hébergement du site."
        breadcrumbLabel="Mentions légales"
        path="/mentions-legales/"
      />
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-12 text-sm text-ink sm:px-[30px] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold">1. Éditeur du site</h2>
          <p>
            <strong>{site.legalName}</strong>
            <br />
            Siège social : {siege.rue}, {siege.codePostal} {siege.ville}
            <br />
            Téléphone : {siege.telephone} · E-mail : {siege.email}
            <br />
            Dirigeant / Directeur de publication : Franck Luquet (Président)
            <br />
            SIRET / RCS : [À compléter avant mise en production publique]
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold">2. Hébergement</h2>
          <p>
            Version de pré-production locale. L&apos;hébergement cible est prévu sur
            Vercel Pro (région UE) avec noms de domaine gérés chez OVHcloud.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl font-bold">3. Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble des textes, visuels, logos et éléments graphiques présents
            sur ce site sont la propriété d&apos;AFD ou font l&apos;objet d&apos;une autorisation
            d&apos;utilisation. Toute reproduction sans accord préalable est interdite.
          </p>
        </section>
      </div>
    </>
  );
}
