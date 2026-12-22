import Image from "next/image";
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

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      <Image
        src={images.heroVerandaPergola}
        alt="Véranda aluminium et pergola bioclimatique AFD installées sur une maison en pierre au coucher du soleil"
        fill
        priority
        sizes="100vw"
        quality={75}
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/75 to-ink/35"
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

          <div
            className="hero-reveal flex flex-col gap-3 pt-2 sm:flex-row sm:items-center"
            style={{ animationDelay: "340ms" }}
          >
            <Button asChild size="lg" className="text-[14px] sm:text-base">
              <Link href="/demande-de-devis/">
                <span>Demander mon étude 3D gratuite</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/10 text-[15px] text-white hover:bg-white/20 sm:text-base"
            >
              <Link href="/showrooms/">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Découvrir nos 4 showrooms</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
