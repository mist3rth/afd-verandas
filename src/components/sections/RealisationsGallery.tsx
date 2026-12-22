"use client";

import { useState } from "react";
import {
  REALISATION_CATEGORIES,
  realisations,
} from "@/content/realisations";
import { cn } from "@/lib/utils";
import { RealisationCard } from "@/components/sections/RealisationCard";

type FilterValue = (typeof REALISATION_CATEGORIES)[number];

export function RealisationsGallery() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("Toutes");

  const filtered =
    activeFilter === "Toutes"
      ? realisations
      : realisations.filter((item) => item.categorie === activeFilter);

  return (
    <section
      aria-labelledby="galerie-title"
      className="w-full px-4 py-14 sm:px-[30px]"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div>
          <h2
            id="galerie-title"
            className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8"
          >
            Filtrer par type d&apos;ouvrage
          </h2>
          <p className="mt-1 text-sm text-muted">
            {filtered.length} réalisation{filtered.length > 1 ? "s" : ""}{" "}
            affichée{filtered.length > 1 ? "s" : ""}, pose 100 % assurée par nos
            équipes salariées.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtrer les réalisations par catégorie"
          className="flex flex-wrap gap-2"
        >
          {REALISATION_CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(category)}
                className={cn(
                  "rounded-lg border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer",
                  isActive
                    ? "border-brand bg-brand text-white"
                    : "border-border bg-card text-ink hover:bg-surface-alt"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => (
          <RealisationCard key={item.id} item={item} showProductLink />
        ))}
      </div>
    </section>
  );
}
