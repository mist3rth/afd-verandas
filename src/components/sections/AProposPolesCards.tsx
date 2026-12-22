import Image from "next/image";
import { images } from "@/content/produits";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";

const polesCards = [
  {
    id: "habitat",
    title: "AFD Habitat (Particuliers)",
    description:
      "Vérandas 4 saisons, pergolas bioclimatiques, fenêtres, portes d'entrée, volets/BSO, portails, portes de garage et carports conçus pour valoriser votre maison.",
    image: images.heroVerandaPergola,
    imageAlt:
      "Véranda et pergola bioclimatique aluminium AFD Habitat sur maison individuelle",
    imageClassName: "object-center",
    cardBg: "bg-brand",
    textColor: "text-white/90",
  },
  {
    id: "pro",
    title: "AFD Pro & Métallerie",
    description:
      "Murs-rideaux, verrières monumentales, terrasses CHR conformes ERP et métallerie lourde pour architectes, bailleurs et collectivités (pôle historique à Grenoble et La Châtre).",
    image: images.afdProMetallerie,
    imageAlt:
      "Verrière monumentale, murs-rideaux aluminium, garde-corps métalliques et terrasse CHR réalisés par AFD Pro & Métallerie",
    imageClassName: "object-[50%_65%]",
    cardBg: "bg-ink",
    textColor: "text-slate-200",
  },
] as const;

export function AProposPolesCards() {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-2">
      {polesCards.map(
        (
          {
            id,
            title,
            description,
            image,
            imageAlt,
            imageClassName,
            cardBg,
            textColor,
          },
          index
        ) => (
          <article
            key={id}
            className={`group relative isolate grid min-h-[260px] overflow-hidden rounded-3xl ${cardBg} text-white shadow-sm sm:grid-cols-12`}
          >
            <HouseWatermarkMotion delay={index * 0.12} />

            <div className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-ink/20 sm:col-span-5 sm:aspect-auto sm:h-full">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(min-width: 768px) 22vw, 100vw"
                quality={75}
                className={`object-cover ${imageClassName} transition-transform duration-500 ease-out group-hover:scale-105`}
              />
            </div>

            <div className="relative z-10 flex flex-col justify-center p-7 sm:col-span-7 sm:p-8">
              <h3 className="font-display text-[22px] leading-snug font-extrabold text-white sm:text-2xl sm:leading-8">
                {title}
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed sm:text-base ${textColor}`}
              >
                {description}
              </p>
            </div>
          </article>
        )
      )}
    </div>
  );
}
