import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileDown } from "lucide-react";
import type { BrochureInfo } from "@/content/brochures";
import { Button } from "@/components/ui/button";

type ProductOverviewSectionProps = {
  image: StaticImageData;
  imageAlt: string;
  title: string;
  description: string;
  highlights: readonly string[];
  ctaHref: string;
  ctaLabel: string;
  brochure?: BrochureInfo;
};

/**
 * Niveau 1 (Vue d'ensemble) mutualisé des pages de gammes produits.
 */
export function ProductOverviewSection({
  image,
  imageAlt,
  title,
  description,
  highlights,
  ctaHref,
  ctaLabel,
  brochure,
}: ProductOverviewSectionProps) {
  return (
    <section className="w-full px-4 pt-[30px] pb-14 sm:px-[30px] sm:py-14">
      <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
        <div className="relative aspect-[16/10] w-full min-w-0 overflow-hidden rounded-2xl border border-border lg:col-span-7">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            quality={75}
            className="object-cover"
          />
        </div>
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
            {title}
          </h2>
          <p className="text-base text-muted leading-relaxed">{description}</p>
          <ul className="space-y-2.5 text-sm text-ink">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild size="lg">
              <Link href={ctaHref} data-sticky-cta-trigger="true">
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            {brochure ? (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="justify-center text-center"
              >
                <a href={brochure.href} download={brochure.filename}>
                  <FileDown
                    className="hidden h-4 w-4 text-brand sm:block"
                    aria-hidden="true"
                  />
                  <span className="text-center">{brochure.label}</span>
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
