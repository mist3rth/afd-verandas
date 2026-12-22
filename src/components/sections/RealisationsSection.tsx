import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { realisations } from "@/content/realisations";
import { Button } from "@/components/ui/button";
import { AnimatedUnderline } from "@/components/ui/AnimatedUnderline";
import { MobileCarousel } from "@/components/ui/MobileCarousel";
import { RealisationCard } from "@/components/sections/RealisationCard";

export function RealisationsSection() {
  const apercu = realisations.slice(0, 4);

  return (
    <section
      id="realisations"
      aria-labelledby="realisations-title"
      className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl space-y-3">
          <h2
            id="realisations-title"
            className="font-display text-2xl font-extrabold text-ink sm:text-3xl"
          >
            Des chantiers posés dans nos 4 bassins par{" "}
            <AnimatedUnderline variant="zigzag">
              nos équipes salariées
            </AnimatedUnderline>
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Aperçu de configurations sur-mesure installées autour de La Châtre,
            Montluçon, Courtry et Grenoble.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/realisations/">
            <span>Voir toutes nos réalisations</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>

      <MobileCarousel
        ariaLabel="Aperçu de nos chantiers réalisés"
        desktopGridClassName="sm:grid-cols-2 lg:grid-cols-4"
        className="mt-10"
      >
        {apercu.map((item) => (
          <RealisationCard key={item.id} item={item} />
        ))}
      </MobileCarousel>
    </section>
  );
}
