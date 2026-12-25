import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { images } from "@/content/produits";
import { Button } from "@/components/ui/button";

export function DecorsMetalCallout() {
  return (
    <section
      aria-labelledby="decors-metal-callout-title"
      className="w-full px-4 py-12 sm:px-[30px] sm:py-16"
    >
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-ink text-white shadow-sm">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt lg:col-span-5 lg:aspect-auto lg:min-h-[300px]">
            <Image
              src={images.decorsMetalCallout}
              alt="Motif végétal découpé au laser sur panneau métallique thermolaqué AFD"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              quality={75}
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-6 p-7 sm:p-10 lg:col-span-7">
            <div className="space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#f25c66]">
                Personnalisation laser AFD
              </p>
              <h2
                id="decors-metal-callout-title"
                className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-white sm:text-3xl sm:leading-9"
              >
                Des décors dans votre vie avec nos motifs sur métal
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Personnalisez votre portail, votre garde-corps ou votre
                brise-vue avec plus de 45 motifs découpés au laser sur tôle
                aluminium ou acier (jusqu&apos;à 4 mm d&apos;épaisseur et
                1500 × 3000 mm), dans un large choix de coloris suivant le
                nuancier AFD.
              </p>
            </div>

            <div>
              <Button asChild size="lg">
                <Link href="/decors-metal/">
                  <span>Découvrir nos décors sur métal</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
