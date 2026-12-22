import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { getAgence } from "@/content/agences";
import {
  departementsSeo,
  getDepartementBySlug,
} from "@/content/departements";
import { produits } from "@/content/produits";
import { buildMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { Steps } from "@/components/sections/Steps";
import { TrustBar } from "@/components/sections/TrustBar";

export const dynamicParams = false;

export function generateStaticParams(): { departement: string }[] {
  return departementsSeo.map((d) => ({ departement: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ departement: string }>;
}) {
  const { departement } = await params;
  const dept = getDepartementBySlug(departement);
  if (!dept) return {};

  const agence = getAgence(dept.agenceId);
  return buildMetadata({
    title: `Fabricant véranda, pergola & menuiserie ${dept.preposition} (${dept.code})`,
    description: `AFD intervient ${dept.preposition} (${dept.villesCles.slice(0, 4).join(", ")}) depuis notre agence ${agence.nom}. Vérandas, pergolas et menuiseries posées par nos salariés.`,
    path: `/showrooms/${dept.slug}/`,
  });
}

export default async function DepartementPage({
  params,
}: {
  params: Promise<{ departement: string }>;
}) {
  const { departement } = await params;
  const dept = getDepartementBySlug(departement);
  if (!dept) notFound();

  const agence = getAgence(dept.agenceId);

  return (
    <>
      <PageBanner
        title={`Fabricant de véranda, pergola & menuiserie ${dept.preposition} (${dept.code})`}
        description={`${dept.distanceNote} Villes principales desservies : ${dept.villesCles.join(", ")}.`}
        breadcrumbLabel={`${dept.nom} (${dept.code})`}
        path={`/showrooms/${dept.slug}/`}
        parentCrumb={{ label: "Nos 4 showrooms", path: "/showrooms/" }}
      />

      <TrustBar />

      <section className="w-full px-4 py-14 sm:px-[30px]">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Spécificités locales + 8 gammes */}
          <div className="space-y-6 lg:col-span-7">
            <Badge>
              Intervention directe · Département {dept.code}
            </Badge>
            <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-3xl sm:leading-9">
              {dept.specificitesTitre}
            </h2>
            <p className="text-base text-muted leading-relaxed">
              {dept.specificitesTexte}
            </p>

            <ul className="space-y-2.5 text-sm text-ink">
              {[
                "Fabrication sur-mesure dans notre usine de La Châtre (36)",
                "Pose 100 % assurée par nos propres équipes salariées (zéro sous-traitance)",
                "Visite technique, prise de cotes et intégration 3D sur photo offertes",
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

            <div className="pt-2">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted">
                Nos 8 gammes disponibles {dept.preposition}
              </p>
              <div className="flex flex-wrap gap-2">
                {produits.map((p) => (
                  <Link
                    key={p.id}
                    href={p.href}
                    className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
                  >
                    {p.titre}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Agence de rattachement */}
          <Card className="lg:col-span-5">
            <CardHeader>
              <Badge variant="neutral" className="w-fit">
                Votre agence de rattachement
              </Badge>
              <CardTitle className="mt-2 text-xl">{agence.nom}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <p className="flex items-start gap-2.5 text-ink">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>
                  {agence.rue}
                  <br />
                  {agence.codePostal} {agence.ville}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <a
                  href={`tel:${agence.telephoneE164}`}
                  className="font-bold text-ink hover:text-brand hover:underline underline-offset-4"
                >
                  {agence.telephone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <a
                  href={`mailto:${agence.email}`}
                  className="text-muted hover:text-brand hover:underline underline-offset-4"
                >
                  {agence.email}
                </a>
              </p>
              <div className="rounded-lg bg-surface-alt p-3.5 text-xs text-muted">
                <strong className="text-ink">Communes couvertes :</strong>{" "}
                {dept.villesCles.join(" · ")} et l&apos;ensemble du département (
                {dept.code}).
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Button asChild size="sm">
                  <Link href="/demande-de-devis/">
                    <span>Demander une étude 3D</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/showrooms/#${agence.id}`}>
                    Voir la fiche showroom
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chantiers locaux */}
        <div className="mt-14">
          <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
            Exemples de réalisations {dept.preposition} ({dept.code})
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {dept.chantiers.map((c) => (
              <Card key={c.titre} className="overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-surface-alt">
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    quality={75}
                    className="object-cover"
                  />
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{c.titre}</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-2 text-xs font-medium text-muted">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{c.commune}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Steps />
      <FaqSection
        title={`Questions fréquentes — ${dept.nom} (${dept.code})`}
        items={dept.faqLocale}
      />
      <CtaBand
        title={`Votre projet sur-mesure ${dept.preposition} (${dept.code})`}
        ctaLabel="Demander mon devis gratuit"
      />
    </>
  );
}
