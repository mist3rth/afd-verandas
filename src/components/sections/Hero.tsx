import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Star } from "lucide-react";
import { images } from "@/content/produits";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";

const highlights = [
  "+ de lumière & d'espace habitable",
  "Performance thermique 4 saisons",
  "Pose par nos salariés",
  "Fabrication 100% française",
] as const;

const heroAlt =
  "Pergola bioclimatique aluminium à lames orientables avec brise-soleil latéraux, baies vitrées et éclairage LED AFD au crépuscule";

export function Hero() {
  const commonImg = {
    alt: heroAlt,
    fill: true,
    priority: true,
    sizes: "100vw",
    quality: 75,
  } as const;

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...commonImg, src: images.heroHomeDesktop });

  const { props: mobileProps } = getImageProps({
    ...commonImg,
    src: images.heroHomeMobile,
  });

  return (
    <section
      id="home-hero"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      <picture className="pointer-events-none absolute inset-0 h-full w-full">
        <source media="(min-width: 640px)" srcSet={desktopSrcSet} sizes="100vw" />
        <img
          {...mobileProps}
          alt={heroAlt}
          className="h-full w-full object-cover object-center"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/20 sm:from-ink/88 sm:via-ink/45 sm:via-55% sm:to-transparent"
      />

      <div className="relative w-full px-4 py-[30px] sm:px-[30px] sm:py-24 lg:py-28">
        <div className="max-w-3xl space-y-6">
          <div className="hero-reveal" style={{ animationDelay: "0ms" }}>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold text-white">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>{site.eldo.rating.toFixed(1).replace(".", ",")}/{site.eldo.best} avis clients Eldo</span>
            </span>
          </div>

          <h1
            id="hero-title"
            className="hero-reveal font-display text-[23px] leading-tight font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            style={{ animationDelay: "90ms" }}
          >
            Agrandissez votre maison,
            <br />
            vivez dehors toute l&apos;année.
          </h1>

          <p
            className="hero-reveal text-[14px] leading-[20px] text-white/90 sm:text-lg sm:leading-relaxed"
            style={{ animationDelay: "180ms" }}
          >
            Pergolas bioclimatiques, vérandas contemporaines lumineuses et
            menuiseries aluminium. Conçues sur-mesure dans notre usine de La
            Châtre (36) pour apporter lumière, espace et confort à votre maison.
          </p>

          <ul
            className="hero-reveal grid gap-x-6 gap-y-2.5 text-sm text-white/90 sm:grid-cols-2"
            style={{ animationDelay: "260ms" }}
          >
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-2.5 pt-2">
            <div
              className="hero-reveal flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "340ms" }}
            >
              <Button asChild size="lg" className="text-[14px] sm:text-base">
                <Link href="/demande-de-devis/">
                  <span>Demander mon devis</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Link
                href="/showrooms/"
                className="group inline-flex min-h-11 items-center justify-center gap-2 px-2 py-2 text-[15px] font-semibold text-white/95 transition-colors hover:text-white focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:justify-start sm:px-3 sm:text-base"
              >
                <MapPin
                  className="h-4 w-4 shrink-0 text-accent transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span className="underline-offset-4 group-hover:underline">
                  Découvrir nos 4 showrooms
                </span>
              </Link>
            </div>
            <p
              className="hero-reveal text-center text-xs font-medium text-white/75 sm:text-left"
              style={{ animationDelay: "380ms" }}
            >
              Devis gratuit et sans engagement · Étude 3D offerte
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
