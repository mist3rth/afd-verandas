import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";

export function PageBanner({
  title,
  description,
  breadcrumbLabel,
  path,
  parentCrumb,
}: {
  title: string;
  description: string;
  breadcrumbLabel: string;
  path: string;
  parentCrumb?: { label: string; path: string };
}) {
  const crumbs = parentCrumb
    ? [
        { name: "Accueil", path: "/" },
        { name: parentCrumb.label, path: parentCrumb.path },
        { name: breadcrumbLabel, path },
      ]
    : [
        { name: "Accueil", path: "/" },
        { name: breadcrumbLabel, path },
      ];

  return (
    <section className="border-b border-border bg-surface-alt/70">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <div className="w-full px-4 py-[30px] sm:px-[30px] sm:py-16">
        <nav
          aria-label="Fil d'Ariane"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted"
        >
          <Link
            href="/"
            className="hover:text-brand hover:underline underline-offset-4"
          >
            Accueil
          </Link>
          {parentCrumb ? (
            <>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link
                href={parentCrumb.path}
                className="hover:text-brand hover:underline underline-offset-4"
              >
                {parentCrumb.label}
              </Link>
            </>
          ) : null}
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-ink">
            {breadcrumbLabel}
          </span>
        </nav>
        <MaskedTextReveal
          as="h1"
          mode="words"
          text={title}
          delay={0.04}
          className="font-display text-[24px] leading-tight font-extrabold tracking-tight text-ink sm:text-4xl"
        />
        <MaskedTextReveal
          as="p"
          mode="block"
          text={description}
          delay={0.22}
          className="mt-3 max-w-2xl text-[14px] leading-[22px] text-muted sm:text-lg sm:leading-relaxed"
        />
      </div>
    </section>
  );
}
