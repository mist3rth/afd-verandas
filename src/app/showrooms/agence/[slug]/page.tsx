import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { agences, getAgenceBySlug, showroomMedia } from "@/content/agences";
import { getDepartementsByAgence } from "@/content/departements";
import { images } from "@/content/produits";
import { buildMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MobileCarousel } from "@/components/ui/MobileCarousel";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageBanner } from "@/components/sections/PageBanner";

const showroomServices = [
  "Présentation grandeur nature des vérandas, pergolas et menuiseries aluminium",
  "Étude technique gratuite et intégration 3D sur photo de votre façade",
  "Pose réalisée par nos propres équipes salariées, sans sous-traitance",
  "Accompagnement complet des démarches mairie et suivi SAV direct",
] as const;

export function generateStaticParams() {
  return agences.map((agence) => ({ slug: agence.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const agence = getAgenceBySlug(slug);
  if (!agence) return {};

  return buildMetadata({
    title: `${agence.nom} | ${agence.role}`,
    description: `${agence.description} Adresse : ${agence.rue}, ${agence.codePostal} ${agence.ville}. Tél. : ${agence.telephone}.`,
    path: `/showrooms/agence/${agence.id}/`,
  });
}

export default async function ShowroomAgencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agence = getAgenceBySlug(slug);
  if (!agence) notFound();

  const media = showroomMedia[agence.id];
  const departements = getDepartementsByAgence(agence.id);
  const autresShowrooms = agences.filter((a) => a.id !== agence.id);

  return (
    <>
      <PageBanner
        title={agence.nom}
        description={agence.description}
        breadcrumbLabel={agence.nom}
        path={`/showrooms/agence/${agence.id}/`}
        parentCrumb={{ label: "Nos 4 Showrooms", path: "/showrooms/" }}
      />

      {/* Présentation du showroom & coordonnées */}
      <section className="w-full px-4 pt-[30px] pb-14 sm:px-[30px] sm:py-14">
        <div className="grid w-full grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface-alt">
              <Image
                src={media.image}
                alt={media.alt}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                quality={75}
                className="object-cover"
              />
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
                Votre espace conseil AFD en {agence.region}
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Venez manipuler nos profilés aluminium à rupture de pont
                thermique, comparer nos coloris thermolaqués Qualicoat et
                échanger sur votre projet autour de{" "}
                {agence.villesCles.join(", ")}.
              </p>

              <ul className="grid gap-3 pt-1 sm:grid-cols-2">
                {showroomServices.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-2.5 text-sm text-ink/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Card className="lg:col-span-5">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-xl">Coordonnées de l&apos;agence</CardTitle>
                <Badge variant="neutral">{agence.role}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-start gap-3 text-ink">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{agence.nom}</p>
                  <p className="text-muted">
                    {agence.rue}
                    <br />
                    {agence.codePostal} {agence.ville}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <a
                  href={`tel:${agence.telephoneE164}`}
                  className="font-semibold text-ink hover:text-brand hover:underline underline-offset-4"
                >
                  {agence.telephone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <a
                  href={`mailto:${agence.email}`}
                  className="text-muted hover:text-brand hover:underline underline-offset-4"
                >
                  {agence.email}
                </a>
              </div>

              <div className="flex items-center gap-3 text-muted">
                <Clock className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>Horaires : {agence.horaires ?? "Sur rendez-vous"}</span>
              </div>

              <div className="flex flex-col gap-2.5 pt-3">
                <Button asChild size="lg" className="w-full">
                  <Link href="/demande-de-devis/">
                    <span>Demander mon devis</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full">
                  <a href={`tel:${agence.telephoneE164}`}>
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Appeler le {agence.telephone}</span>
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pages locales des départements couverts */}
      <section className="border-t border-border bg-surface-alt/50">
        <div className="w-full px-4 py-14 sm:px-[30px]">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-3xl sm:leading-9">
              Pages locales &amp; départements couverts par {agence.nom}
            </h2>
            <p className="text-base text-muted">
              Consultez les réalisations locales, contraintes climatiques et
              communes d&apos;intervention directe pour chaque département :
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {departements.map((dept) => (
              <Card
                key={dept.slug}
                className="group relative isolate flex cursor-pointer flex-col justify-between overflow-hidden border-white/10 bg-[#0d1118] text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-lg focus-within:ring-2 focus-within:ring-brand/60 focus-within:ring-offset-2"
              >
                <Image
                  src={images.departementCardBg}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                  quality={75}
                  className="object-cover object-center opacity-70 transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0d1118]/90 via-[#0d1118]/72 to-[#0d1118]/50"
                />
                <CardHeader className="relative z-10 space-y-1.5">
                  <Badge
                    variant="neutral"
                    className="w-fit border-white/15 bg-white/10 text-white backdrop-blur-xs"
                  >
                    Département {dept.code}
                  </Badge>
                  <CardTitle className="text-lg text-white">
                    {dept.nom}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10 flex flex-1 flex-col justify-between gap-4 text-sm">
                  <p className="text-slate-200">
                    Secteurs : {dept.villesCles.join(", ")}.
                  </p>
                  <Link
                    href={`/showrooms/${dept.slug}/`}
                    className="inline-flex w-fit items-center gap-1.5 font-semibold text-red-500 transition-colors group-hover:text-red-400 group-hover:underline underline-offset-4 focus-visible:outline-none after:absolute after:inset-0 after:z-10"
                  >
                    <span>Voir la page locale</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Liens vers les 3 autres showrooms */}
      <section className="w-full px-4 py-14 sm:px-[30px]">
        <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
          Découvrir nos autres showrooms
        </h2>

        <MobileCarousel
          ariaLabel="Nos autres showrooms AFD"
          desktopGridClassName="sm:grid-cols-1 md:grid-cols-3"
          className="mt-6"
        >
          {autresShowrooms.map((autre) => {
            const autreMedia = showroomMedia[autre.id];
            return (
              <Link
                key={autre.id}
                href={`/showrooms/agence/${autre.id}/`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
                  <Image
                    src={autreMedia.image}
                    alt={autreMedia.alt}
                    fill
                    sizes="(min-width: 768px) 31vw, 100vw"
                    quality={75}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      {autre.role}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-ink transition-colors group-hover:text-brand">
                      {autre.nom}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted">
                      {autre.codePostal} {autre.ville}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    <span>Voir l&apos;agence</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </MobileCarousel>
      </section>

      <CtaBand
        title={`Un projet autour de ${agence.ville} ?`}
        subtitle="Nos techniciens-conseils se déplacent à domicile pour la prise de cotes et votre intégration 3D gratuite."
      />
    </>
  );
}
