"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import {
  BLOG_CATEGORIES,
  blogArticles,
  type BlogCategory,
} from "@/content/blog";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type FilterValue = "Tous" | BlogCategory;

export function MagazineTabs() {
  const [selected, setSelected] = useState<FilterValue>("Tous");

  const items =
    selected === "Tous"
      ? blogArticles
      : blogArticles.filter((a) => a.categorie === selected);

  return (
    <section
      aria-labelledby="magazine-tabs-title"
      className="w-full px-4 py-14 sm:px-[30px]"
    >
      <div className="flex flex-col justify-between gap-6">
        <div>
          <h2
            id="magazine-tabs-title"
            className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-3xl sm:leading-9"
          >
            {selected === "Tous"
              ? "Toutes nos actualités et guides conseils"
              : selected}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {items.length} article{items.length > 1 ? "s" : ""} — actualités de
            nos 4 agences et réponses concrètes à vos questions de projet.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtrer les articles par rubrique"
          className="flex flex-wrap gap-2"
        >
          {BLOG_CATEGORIES.map((category) => {
            const isActive = selected === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelected(category)}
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

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((article) => (
          <Card key={article.slug} className="group flex flex-col overflow-hidden">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-alt">
              <Image
                src={article.image}
                alt={article.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                quality={75}
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <Badge
                  variant={
                    article.categorie === "Actualités AFD"
                      ? "default"
                      : "neutral"
                  }
                >
                  {article.categorie}
                </Badge>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{article.tempsLecture}</span>
                </span>
              </div>
              <CardTitle className="mt-2 text-lg leading-snug">
                <Link
                  href={`/magazine/${article.slug}/`}
                  className="hover:text-brand hover:underline underline-offset-4"
                >
                  {article.titre}
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 pb-4">
              <CardDescription className="text-sm">{article.chapo}</CardDescription>
            </CardContent>
            <CardFooter>
              <Link
                href={`/magazine/${article.slug}/`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline underline-offset-4"
              >
                <span>Lire l&apos;article</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
