import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { getBlogArticleBySlug, type BlogArticle } from "@/content/blog";
import { AnimatedUnderline } from "@/components/ui/AnimatedUnderline";
import { Button } from "@/components/ui/button";

const secondarySlugs = [
  "pergola-bioclimatique-pool-house-vent-et-neige",
  "metalfab-savoir-faire-usine-la-chatre",
  "volets-roulants-ou-bso-contre-chaleur-estivale",
] as const;

export function FeaturedBlogArticle() {
  const featured = getBlogArticleBySlug(
    "declaration-prealable-ou-permis-de-construire-veranda"
  );
  if (!featured) return null;

  const secondaryArticles: BlogArticle[] = secondarySlugs
    .map((slug) => getBlogArticleBySlug(slug))
    .filter((article): article is BlogArticle => Boolean(article));

  return (
    <section
      aria-labelledby="featured-blog-title"
      className="border-t border-border bg-card"
    >
      <div className="w-full px-4 py-16 sm:px-[30px] sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <h2
              id="featured-blog-title"
              className="font-display text-2xl font-extrabold text-ink sm:text-3xl"
            >
              <AnimatedUnderline variant="zigzag">À la une</AnimatedUnderline>{" "}
              sur le blog
            </h2>
            <p className="text-base text-muted">
              Conseils pratiques, démarches mairie et actualités de nos agences.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/magazine/">
              <span>Voir toutes les actualités &amp; articles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Colonne gauche : Article à la une */}
          <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-xs lg:col-span-6">
            <div className="relative aspect-[16/9] max-h-[360px] w-full overflow-hidden bg-surface-alt">
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                quality={75}
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute left-4 top-4 inline-flex items-center rounded-md bg-ink/85 px-3 py-1 font-display text-[11px] font-extrabold uppercase tracking-wider text-white ring-1 ring-white/15 backdrop-blur-xs">
                À la une
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-7">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center rounded-md bg-brand/10 px-2.5 py-1 text-xs font-bold text-brand">
                    {featured.categorie}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Lecture {featured.tempsLecture}</span>
                  </span>
                </div>

                <h3 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                  <Link
                    href={`/magazine/${featured.slug}/`}
                    className="hover:text-brand hover:underline underline-offset-4"
                  >
                    {featured.titre}
                  </Link>
                </h3>

                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  {featured.chapo}
                </p>
              </div>

              <div className="pt-1">
                <Button asChild>
                  <Link href={`/magazine/${featured.slug}/`}>
                    <span>Lire l&apos;article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </article>

          {/* Colonne droite : 3 petites cards horizontales empilées */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            {secondaryArticles.map((item) => (
              <article
                key={item.slug}
                className="group relative flex flex-1 items-stretch gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-3.5 shadow-xs transition-all duration-200 hover:border-brand/35 hover:shadow-sm sm:p-4"
              >
                <div className="relative aspect-[4/3] w-28 shrink-0 self-center overflow-hidden rounded-xl bg-surface-alt sm:aspect-auto sm:h-full sm:min-h-[112px] sm:w-36 md:w-40">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 160px, 128px"
                    quality={75}
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5 py-0.5">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand">
                        {item.categorie}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        <span>{item.tempsLecture}</span>
                      </span>
                    </div>

                    <h3 className="line-clamp-2 font-display text-base font-extrabold leading-snug text-ink">
                      <Link
                        href={`/magazine/${item.slug}/`}
                        className="after:absolute after:inset-0 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      >
                        {item.titre}
                      </Link>
                    </h3>

                    <p className="line-clamp-2 text-xs leading-relaxed text-muted">
                      {item.chapo}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand"
                  >
                    <span>Lire l&apos;article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
