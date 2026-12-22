import Image from "next/image";
import { images } from "@/content/produits";
import { HouseWatermarkMotion } from "@/components/ui/HouseWatermarkMotion";

const missionVisionCards = [
  {
    id: "mission",
    title: "Notre mission",
    description:
      "Concevoir, fabriquer en France et installer des vérandas, pergolas et menuiseries sur-mesure en circuit court, avec un devis clair, une étude 3D réaliste et un accompagnement de proximité.",
    image: images.etude3dBureau,
    imageAlt:
      "Étude 3D réaliste et conception sur-mesure au bureau d'études AFD",
    cardBg: "bg-brand",
    textColor: "text-white/90",
  },
  {
    id: "vision",
    title: "Notre vision",
    description:
      "Rester la référence industrielle de proximité pour les particuliers et les professionnels, en conjuguant performance thermique aluminium, maîtrise de nos ateliers du Berry et transmission des métiers.",
    image: images.atelierFabricationAfd,
    imageAlt:
      "Technicien AFD assemblant une menuiserie aluminium dans l'usine de La Châtre",
    cardBg: "bg-ink",
    textColor: "text-slate-200",
  },
] as const;

export function MissionVisionSection() {
  return (
    <section
      aria-labelledby="mission-vision-title"
      className="border-y border-border bg-surface-alt/70"
    >
      <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
            Mission &amp; Vision
          </p>
          <h2
            id="mission-vision-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl sm:leading-[2.5rem]"
          >
            Ce qui guide notre savoir-faire
          </h2>
          <p className="text-base text-muted">
            L&apos;exigence qui anime nos équipes, de la première esquisse
            jusqu&apos;à la réception.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {missionVisionCards.map(
            (
              { id, title, description, image, imageAlt, cardBg, textColor },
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
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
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
      </div>
    </section>
  );
}
