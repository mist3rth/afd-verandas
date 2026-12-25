"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { images } from "@/content/produits";
import { AnimatedUnderline } from "@/components/ui/AnimatedUnderline";

const steps = [
  {
    id: "visite-3d",
    titre: "Visite technique & 3D gratuites",
    description:
      "Un technicien-conseil se déplace chez vous, prend les cotes et réalise une intégration 3D sur photo de votre façade.",
    image: images.etude3dBureau,
    alt: "Bureau d'études AFD avec écran d'ordinateur affichant les plans 3D d'une véranda sur-mesure",
  },
  {
    id: "dossier-mairie",
    titre: "Dossier mairie & financement",
    description:
      "Nous vous accompagnons pour la déclaration préalable ou le permis de construire, avec réponse financement possible sous 48 h.",
    image: images.accueilDossierShowroom,
    alt: "Conseiller AFD accompagnant des clients avec leur dossier vers le hall d'exposition",
  },
  {
    id: "fabrication-usine",
    titre: "Fabrication à La Châtre (36)",
    description:
      "Votre ouvrage est usiné sur-mesure dans nos ateliers du Berry avec contrôle qualité et thermolaquage certifié Qualicoat.",
    image: images.atelierFabricationAfd,
    alt: "Atelier de fabrication AFD à La Châtre (36) : assemblage sur-mesure d'un châssis aluminium par un technicien AFD",
  },
  {
    id: "pose-salariee",
    titre: "Pose par nos équipes salariées",
    description:
      "Installation soignée en quelques jours sans sous-traitance, suivie d'un SAV direct depuis votre agence de proximité.",
    image: images.poseEquipeSalariee,
    alt: "Technicien poseur salarié AFD réglant la structure aluminium gris anthracite d'une véranda sur chantier",
  },
] as const;

export function Steps() {
  const [revealed, setRevealed] = useState(false);
  const firstCardRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const el = firstCardRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="steps-title"
      className="overflow-x-clip border-y border-border bg-surface-alt/60"
    >
      <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
        <div className="max-w-2xl space-y-3">
          <h2
            id="steps-title"
            className="font-display text-2xl font-extrabold text-ink sm:text-3xl"
          >
            <AnimatedUnderline variant="arc">
              Un interlocuteur unique
            </AnimatedUnderline>
            {" "}de l&apos;esquisse à la réception
          </h2>
        </div>

        <ol
          data-deck={revealed ? "revealed" : "stacked"}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map(({ id, titre, description, image, alt }, idx) => {
            const cardStyle = {
              zIndex: steps.length - idx,
              "--stack-index": idx,
              "--stack-delay": `${idx === 0 ? 0 : idx * 130 - 40}ms`,
            } as CSSProperties;

            return (
              <li
                key={id}
                ref={idx === 0 ? firstCardRef : undefined}
                data-stacked={idx > 0 ? "true" : "false"}
                style={cardStyle}
                className="step-deck-card relative flex flex-col rounded-3xl border border-border/70 bg-card p-3.5 shadow-sm hover:shadow-md"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-surface-alt">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    quality={75}
                    className="object-cover"
                  />
                </div>

                <div className="mt-5 px-2 pb-3">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {titre}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
