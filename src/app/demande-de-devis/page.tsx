import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { agences } from "@/content/agences";
import { images } from "@/content/produits";
import { buildMetadata } from "@/lib/seo";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { PageBanner } from "@/components/sections/PageBanner";

export const metadata = buildMetadata({
  title: "Demande de devis gratuit & étude 3D",
  description:
    "Demandez votre devis gratuit et votre étude 3D sur photo pour votre véranda, pergola ou menuiserie aluminium avec l'agence AFD la plus proche.",
  path: "/demande-de-devis/",
});

const siege = agences.find((a) => a.id === "la-chatre");

const contactCards = [
  {
    id: "phone",
    label: "Téléphone",
    value: siege?.telephone ?? "02 54 48 41 80",
    icon: Phone,
  },
  {
    id: "email",
    label: "E-mail",
    value: siege?.email ?? "lachatre@afd-verandas.com",
    icon: Mail,
  },
  {
    id: "address",
    label: "Siège, Usine & Showroom",
    value: siege
      ? `${siege.rue}, ${siege.codePostal} ${siege.ville}`
      : "Z.A. Belle Place – Route de Guéret, 36400 La Châtre",
    icon: MapPin,
  },
] as const;

const garantiesIncluses = [
  "Visite technique d'un conseiller à domicile",
  "Intégration 3D sur photo de votre maison",
  "Chiffrage détaillé direct fabricant",
  "Appui sur le dossier mairie & financement 48 h",
] as const;

export default function DemandeDeDevisPage() {
  return (
    <>
      <PageBanner
        title="Demande de devis gratuit"
        description="Visite technique à domicile, prise de cotes et intégration 3D sur photo offertes, sans engagement."
        breadcrumbLabel="Demande de devis"
        path="/demande-de-devis/"
      />

      <section className="w-full px-4 py-12 sm:px-[30px] sm:py-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Colonne gauche : photo showroom plein cadre + 3 cartes blanches superposées */}
          <aside
            aria-label="Coordonnées directes AFD"
            className="order-2 relative flex min-h-[520px] min-w-0 flex-col justify-end overflow-hidden rounded-3xl border border-border bg-ink shadow-sm lg:order-1 lg:col-span-5 lg:min-h-full"
          >
            <Image
              src={images.accueilDossierShowroom}
              alt="Accueil et accompagnement projet au showroom AFD"
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              quality={75}
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent"
            />

            <div className="relative z-10 flex flex-col gap-3 p-4 sm:p-6">
              {contactCards.map(({ id, label, value, icon: Icon }) => (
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

          {/* Colonne droite : formulaire de devis */}
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-border bg-card p-8 text-sm text-muted">
                  Chargement du formulaire...
                </div>
              }
            >
              <QuoteForm />
            </Suspense>
          </div>
        </div>

        {/* Bande compacte 2 volets sous le bloc principal */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-7 lg:col-span-5">
            <h2 className="font-display text-lg font-extrabold text-ink">
              Ce qui est inclus gratuitement
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink">
              {garantiesIncluses.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative min-w-0 overflow-hidden rounded-3xl border border-border bg-ink p-6 shadow-xs sm:p-7 lg:col-span-7">
            <Image
              src={images.agencesDirectBg}
              alt=""
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              quality={75}
              className="object-cover object-center"
              aria-hidden="true"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-ink/70"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-extrabold text-white">
                  Nos 4 agences en direct
                </h2>
                <Link
                  href="/showrooms/"
                  className="inline-flex items-center gap-1 text-xs font-bold text-white/90 hover:text-white hover:underline underline-offset-4"
                >
                  <span>Voir les showrooms</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {agences.map((agence) => (
                  <div
                    key={agence.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/20 bg-white/95 px-4 py-3 text-sm shadow-sm backdrop-blur-xs"
                  >
                    <p className="font-semibold text-ink">{agence.ville}</p>
                    <a
                      href={`tel:${agence.telephoneE164}`}
                      className="mt-1 inline-flex items-center gap-1.5 font-bold text-brand hover:underline underline-offset-4"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{agence.telephone}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
