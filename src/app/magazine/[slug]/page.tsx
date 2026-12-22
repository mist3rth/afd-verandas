import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { blogArticles, getBlogArticleBySlug } from "@/content/blog";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageBanner } from "@/components/sections/PageBanner";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) return {};

  return buildMetadata({
    title: article.titre,
    description: article.chapo,
    path: `/magazine/${article.slug}/`,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.titre,
    description: article.chapo,
    datePublished: article.dateIso,
    author: {
      "@type": "Organization",
      name: site.legalName,
    },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: `${site.url}/magazine/${article.slug}/`,
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <PageBanner
        title={article.titre}
        description={article.chapo}
        breadcrumbLabel={article.titre}
        path={`/magazine/${article.slug}/`}
        parentCrumb={{ label: "Actualités & Blog", path: "/magazine/" }}
      />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-[30px] sm:py-16">
        <div className="mb-6 flex flex-wrap items-center gap-3 text-xs text-muted">
          <Badge
            variant={
              article.categorie === "Actualités AFD" ? "default" : "neutral"
            }
          >
            {article.categorie}
          </Badge>
          <span>{article.date}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lecture {article.tempsLecture}</span>
          </span>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-surface-alt">
          <Image
            src={article.image}
            alt={article.alt}
            fill
            priority
            sizes="(min-width: 896px) 896px, 100vw"
            quality={75}
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-10">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-base leading-relaxed text-muted sm:text-[17px]"
                >
                  {p}
                </p>
              ))}
              {sec.bullets ? (
                <ul className="space-y-2 rounded-xl border border-border bg-card p-5 text-sm text-ink">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
          <Button asChild variant="outline">
            <Link href="/magazine/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Retour aux Actualités &amp; Blog</span>
            </Link>
          </Button>
          <Button asChild>
            <Link href={article.produitHref}>
              <span>{article.produitLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
