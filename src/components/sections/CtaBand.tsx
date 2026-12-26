import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { images } from "@/content/produits";
import { siege } from "@/content/agences";

const wavyLines = [
  "M0 24 C 120 4, 220 44, 340 24 S 500 4, 620 24",
  "M0 54 C 120 34, 220 74, 340 54 S 500 34, 620 54",
  "M0 84 C 120 64, 220 104, 340 84 S 500 64, 620 84",
  "M0 114 C 120 94, 220 134, 340 114 S 500 94, 620 114",
  "M0 144 C 120 124, 220 164, 340 144 S 500 124, 620 144",
  "M0 174 C 120 154, 220 194, 340 174 S 500 154, 620 174",
  "M0 204 C 120 184, 220 224, 340 204 S 500 184, 620 204",
  "M0 234 C 120 214, 220 254, 340 234 S 500 214, 620 234",
  "M0 264 C 120 244, 220 284, 340 264 S 500 244, 620 264",
  "M0 294 C 120 274, 220 314, 340 294 S 500 274, 620 294",
] as const;

const secondaryBtnClass =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-[12px] font-semibold text-ink shadow-sm transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white sm:h-12 sm:px-6 sm:py-0 sm:text-base";

export function CtaBand({
  title = "Parlons de votre projet sur-mesure",
  subtitle = "Visite technique à domicile, prise de cotes et intégration 3D sur photo offertes, sans engagement.",
  ctaLabel = "Demander mon devis gratuit",
  secondaryCtaLabel = `Appeler le ${siege.telephone}`,
  secondaryCtaHref = `tel:${siege.telephoneE164}`,
}: {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}) {
  const isInternalSecondary = secondaryCtaHref.startsWith("/");

  return (
    <section
      data-cta-band="true"
      aria-label="Demande de devis"
      className="bg-surface px-4 py-12 sm:px-[30px] sm:py-16"
    >
      <div className="relative isolate overflow-hidden rounded-[24px] bg-[#14171c] text-white shadow-xl sm:rounded-[28px]">
        <Image
          src={images.ctaBandBg}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 100vw, calc(100vw - 60px)"
          quality={75}
          className="object-cover object-center opacity-45 grayscale-[35%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#111419]/46 via-[#111419]/39 to-[#111419]/32"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 320"
          fill="none"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-[65%] text-white opacity-[0.14] sm:w-[48%]"
        >
          {wavyLines.map((d) => (
            <path key={d} d={d} stroke="currentColor" strokeWidth="1" />
          ))}
          <ellipse cx="485" cy="300" rx="145" ry="72" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="485" cy="300" rx="102" ry="50" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="485" cy="300" rx="60" ry="28" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-6 py-12 sm:px-12 sm:py-16 lg:px-14 lg:py-[72px] xl:flex-row xl:items-center xl:gap-12">
          <div className="max-w-xl space-y-4">
            <h2 className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-white sm:text-4xl sm:leading-[1.12] lg:text-[2.6rem]">
              {title}
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-slate-300 sm:text-[1.05rem]">
              {subtitle}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3.5">
            <Link
              href="/demande-de-devis/"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white sm:h-12 sm:px-6 sm:py-0 sm:text-base"
            >
              {ctaLabel}
            </Link>

            {isInternalSecondary ? (
              <Link href={secondaryCtaHref} className={secondaryBtnClass}>
                <Phone className="h-4 w-4 shrink-0 text-ink/80" aria-hidden="true" />
                <span>{secondaryCtaLabel}</span>
              </Link>
            ) : (
              <a href={secondaryCtaHref} className={secondaryBtnClass}>
                <Phone className="h-4 w-4 shrink-0 text-ink/80" aria-hidden="true" />
                <span>{secondaryCtaLabel}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
