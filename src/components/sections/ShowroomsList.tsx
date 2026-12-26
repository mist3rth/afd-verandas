import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { agences, showroomMedia } from "@/content/agences";
import { AnimatedUnderline } from "@/components/ui/AnimatedUnderline";
import { MobileCarousel } from "@/components/ui/MobileCarousel";

export function ShowroomsList({ showHeading = true }: { showHeading?: boolean }) {
  const cards = agences.map((agence) => {
    const media = showroomMedia[agence.id];
    return (
      <article
        key={agence.id}
        id={agence.id}
        className="group relative grid cursor-pointer grid-cols-1 overflow-hidden rounded-3xl border border-border/80 bg-card p-3 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md focus-within:ring-2 focus-within:ring-brand/40 focus-within:ring-offset-2 sm:grid-cols-[1.15fr_1fr] sm:items-stretch sm:gap-4 sm:p-4"
      >
        <div className="flex flex-col justify-between gap-4 p-3 sm:p-2">
          <div>
            <h3 className="font-display text-xl font-extrabold leading-snug text-ink transition-colors group-hover:text-brand">
              {agence.nom}
            </h3>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
              {agence.description}
            </p>
          </div>

          <Link
            href={`/showrooms/agence/${agence.id}/`}
            className="mt-auto inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-hover focus-visible:outline-none after:absolute after:inset-0 after:z-10"
          >
            <span>Découvrir le showroom</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="order-first relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface-alt sm:order-none sm:aspect-auto sm:min-h-[195px]">
          <Image
            src={media.image}
            alt={media.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 85vw"
            quality={75}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </article>
    );
  });

  return (
    <section
      aria-labelledby={showHeading ? "showrooms-title" : undefined}
      aria-label={!showHeading ? "Nos 4 agences et showrooms" : undefined}
      className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
    >
      {showHeading ? (
        <div className="max-w-2xl space-y-3">
          <h2
            id="showrooms-title"
            className="font-display text-2xl font-extrabold text-ink sm:text-3xl"
          >
            <AnimatedUnderline variant="arc">4 showrooms</AnimatedUnderline>{" "}
            pour voir et manipuler nos profilés
          </h2>
          <p className="text-base text-muted leading-relaxed">
            Nos agences interviennent dans 14 départements en direct, avec nos
            propres équipes de poseurs salariés.
          </p>
        </div>
      ) : null}

      {showHeading ? (
        <MobileCarousel
          ariaLabel="Nos 4 showrooms AFD"
          desktopGridClassName="sm:grid-cols-1 lg:grid-cols-2"
          className="mt-10"
        >
          {cards}
        </MobileCarousel>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">{cards}</div>
      )}
    </section>
  );
}
