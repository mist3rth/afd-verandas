import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { RealisationItem } from "@/content/realisations";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function LocationPinBadge() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white"
    >
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M10 2a6 6 0 0 0-6 6c0 4.08 4.42 8.46 5.47 9.45a.78.78 0 0 0 1.06 0C11.58 16.46 16 12.08 16 8a6 6 0 0 0-6-6Zm0 8.25a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5Z"
        />
      </svg>
    </span>
  );
}

type RealisationCardProps = {
  item: RealisationItem;
  showProductLink?: boolean;
};

/** Card chantier partagée entre l'aperçu Home et la galerie /realisations/. */
export function RealisationCard({
  item,
  showProductLink = false,
}: RealisationCardProps) {
  return (
    <Card
      className={cn(
        "group flex flex-col overflow-hidden",
        showProductLink &&
          "relative cursor-pointer transition-all duration-200 hover:border-brand/35 hover:shadow-md has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring"
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          quality={75}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute left-3 top-3 inline-flex items-center rounded-md bg-ink/85 px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-white ring-1 ring-white/15 backdrop-blur-xs">
          {item.badge}
        </span>
      </div>

      <CardHeader className="p-5 pb-3">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
          <Calendar
            className="h-3 w-3 shrink-0 text-brand"
            aria-hidden="true"
          />
          <time dateTime={item.dateIso}>{item.date}</time>
        </div>
        <CardTitle className="mt-1.5 text-base">
          {showProductLink ? (
            <Link
              href={item.href}
              aria-label={`${item.titre}, découvrir la gamme`}
              className="transition-colors after:absolute after:inset-0 after:z-10 focus:outline-none group-hover:text-brand"
            >
              {item.titre}
            </Link>
          ) : (
            item.titre
          )}
        </CardTitle>
        <div className="mt-1.5 flex min-w-0 items-center gap-2 text-xs font-semibold text-ink/85">
          <LocationPinBadge />
          <span className="min-w-0 truncate whitespace-nowrap">
            {item.lieu}
          </span>
        </div>
      </CardHeader>

      <CardContent className={cn("px-5 pt-0", showProductLink ? "pb-4" : "pb-5")}>
        <CardDescription className="border-t border-border/70 pt-3 text-sm">
          {item.description}
        </CardDescription>
      </CardContent>

      {showProductLink ? (
        <CardFooter className="mt-auto px-5 pb-5 pt-0">
          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand underline-offset-4 group-hover:underline"
          >
            <span>Découvrir la gamme</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </CardFooter>
      ) : null}
    </Card>
  );
}
