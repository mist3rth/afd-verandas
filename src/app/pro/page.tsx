import Link from "next/link";
import { ArrowLeft, Building2, Mail, Phone } from "lucide-react";
import { siege } from "@/content/agences";
import { buildMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";

export const metadata = buildMetadata({
  title: "AFD Pro & Métallerie — Espace en préparation",
  description:
    "L'espace dédié aux architectes, collectivités, bailleurs et professionnels CHR arrive prochainement.",
  path: "/pro/",
  noIndex: true,
});

export default function ProWaitPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-[30px] sm:py-24">
      <Card className="border-ink/20 bg-ink text-white">
        <CardHeader className="space-y-3">
          <Badge variant="dark" className="w-fit border-white/25 bg-white/10 text-white">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>AFD Pro &amp; Métallerie</span>
          </Badge>
          <MaskedTextReveal
            as="h1"
            mode="words"
            text="L'espace Professionnels & Collectivités arrive bientôt"
            delay={0.04}
            className="font-display text-3xl font-extrabold sm:text-4xl"
          />
        </CardHeader>
        <CardContent className="space-y-6 text-white/85">
          <MaskedTextReveal
            as="p"
            mode="block"
            text="Murs-rideaux, verrières monumentales, terrasses CHR conformes ERP, édicules et métallerie sur-mesure : notre portail dédié avec dépôt de CCTP/plans est en cours de déploiement."
            delay={0.22}
            className="text-base leading-relaxed"
          />

          <div className="rounded-xl border border-white/15 bg-white/5 p-5">
            <CardTitle className="text-base text-white">
              Contacter directement notre Bureau d&apos;Études (La Châtre)
            </CardTitle>
            <div className="mt-3 flex flex-wrap gap-4 text-sm">
              <a
                href={`tel:${siege.telephoneE164}`}
                className="inline-flex items-center gap-2 font-semibold text-white hover:underline underline-offset-4"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{siege.telephone}</span>
              </a>
              <a
                href={`mailto:${siege.email}`}
                className="inline-flex items-center gap-2 text-white/90 hover:underline underline-offset-4"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{siege.email}</span>
              </a>
            </div>
          </div>

          <Button
            asChild
            variant="outline"
            className="border-white/30 bg-white text-ink hover:bg-surface"
          >
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Revenir à l&apos;espace Particuliers (AFD Habitat)</span>
            </Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
