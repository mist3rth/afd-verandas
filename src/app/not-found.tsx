import Link from "next/link";
import { ArrowRight, Building2, Home, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-[30px] sm:py-24">
      <div className="space-y-4 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand">
          Erreur 404
        </p>
        <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Cette page est introuvable
        </h1>
        <p className="mx-auto max-w-xl text-base text-muted">
          Le lien suivi est peut-être obsolète. Retrouvez directement nos gammes,
          nos 4 showrooms ou demandez votre étude gratuite.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        <Link href="/verandas/" className="group">
          <Card className="h-full transition-colors group-hover:border-brand">
            <CardHeader>
              <Home className="h-6 w-6 text-brand" aria-hidden="true" />
              <CardTitle className="mt-2">Vérandas &amp; Pergolas</CardTitle>
              <CardDescription>
                Découvrir nos solutions fabriquées en France à La Châtre.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/showrooms/" className="group">
          <Card className="h-full transition-colors group-hover:border-brand">
            <CardHeader>
              <MapPin className="h-6 w-6 text-brand" aria-hidden="true" />
              <CardTitle className="mt-2">Nos 4 showrooms</CardTitle>
              <CardDescription>
                La Châtre (36), Montluçon (03), Courtry (77), Grenoble (38).
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/pro/" className="group">
          <Card className="h-full transition-colors group-hover:border-brand">
            <CardHeader>
              <Building2 className="h-6 w-6 text-brand" aria-hidden="true" />
              <CardTitle className="mt-2">Espace Professionnels</CardTitle>
              <CardDescription>
                Contacter notre Bureau d&apos;Études pour vos projets B2B / CHR.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>

      <div className="mt-10 flex justify-center gap-4">
        <Button asChild size="lg">
          <Link href="/demande-de-devis/">
            <span>Demander un devis gratuit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">Retour à l&apos;accueil</Link>
        </Button>
      </div>
    </section>
  );
}
