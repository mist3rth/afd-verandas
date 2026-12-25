import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { produits } from "@/content/produits";
import { AnimatedUnderline } from "@/components/ui/AnimatedUnderline";
import { MobileCarousel } from "@/components/ui/MobileCarousel";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ProductGrid() {
  const locomotives = produits.filter((p) => p.locomotive);
  const autres = produits.filter((p) => !p.locomotive);
  const orderedProduits = [...locomotives, ...autres];

  return (
    <section
      id="gammes"
      aria-labelledby="gammes-title"
      className="w-full px-4 py-16 sm:px-[30px] sm:py-20"
    >
      <div className="max-w-2xl space-y-3">
        <h2
          id="gammes-title"
          className="font-display text-2xl font-extrabold text-ink sm:text-3xl"
        >
          Des solutions conçues pour votre confort{" "}
          <AnimatedUnderline variant="zigzag">4 saisons</AnimatedUnderline>
        </h2>
        <p className="text-base text-muted leading-relaxed">
          Chaque ouvrage est fabriqué sur-mesure en aluminium, bois, PVC ou
          acier selon l&apos;architecture de votre maison.
        </p>
      </div>

      <MobileCarousel
        ariaLabel="Nos gammes sur-mesure"
        desktopGridClassName="sm:grid-cols-2 lg:grid-cols-4"
        itemClassNames={orderedProduits.map((item) =>
          item.locomotive ? "lg:col-span-2" : undefined
        )}
        className="mt-10"
      >
        {orderedProduits.map((item) =>
          item.locomotive ? (
            <Card
              key={item.id}
              className="group relative flex cursor-pointer flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md focus-within:ring-2 focus-within:ring-brand/40 focus-within:ring-offset-2"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-surface-alt sm:aspect-[16/10]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 85vw"
                  quality={75}
                  className={`object-cover ${item.imageClassName ?? ""} transition-transform duration-300 group-hover:scale-[1.02]`}
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg transition-colors group-hover:text-brand sm:text-xl">
                  {item.titre}
                </CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  {item.accroche}
                </CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand underline-offset-4 group-hover:underline focus-visible:outline-none after:absolute after:inset-0 after:z-10"
                >
                  <span>Découvrir cette gamme</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </CardFooter>
            </Card>
          ) : (
            <Card
              key={item.id}
              className="group relative flex cursor-pointer flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-md focus-within:ring-2 focus-within:ring-brand/40 focus-within:ring-offset-2"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-surface-alt">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 85vw"
                  quality={75}
                  className={`object-cover ${item.imageClassName ?? ""} transition-transform duration-300 group-hover:scale-[1.02]`}
                />
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="transition-colors group-hover:text-brand">
                  {item.titre}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 pb-4">
                <CardDescription>{item.accroche}</CardDescription>
              </CardContent>
              <CardFooter>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand underline-offset-4 group-hover:underline focus-visible:outline-none after:absolute after:inset-0 after:z-10"
                >
                  <span>Découvrir cette gamme</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </CardFooter>
            </Card>
          )
        )}
      </MobileCarousel>
    </section>
  );
}
