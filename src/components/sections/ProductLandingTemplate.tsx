import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  Lock,
  ShieldCheck,
  Sparkles,
  SunMedium,
  ThermometerSnowflake,
  Wrench,
} from "lucide-react";
import { getBrochureBySlug } from "@/content/brochures";
import type {
  MenuiserieBenefice,
  MenuiseriePageData,
} from "@/content/menuiseries-pages";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageBanner } from "@/components/sections/PageBanner";
import { Steps } from "@/components/sections/Steps";

function BeneficeIcon({ icon }: { icon: MenuiserieBenefice["icon"] }) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "thermometer":
      return <ThermometerSnowflake className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={cls} aria-hidden="true" />;
    case "sun":
      return <SunMedium className={cls} aria-hidden="true" />;
    case "lock":
      return <Lock className={cls} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export function ProductLandingTemplate({
  data,
  beforeFaq,
}: {
  data: MenuiseriePageData;
  beforeFaq?: ReactNode;
}) {
  const brochure = getBrochureBySlug(data.slug);

  return (
    <>
      <PageBanner
        title={data.title}
        description={data.bannerDescription}
        breadcrumbLabel={data.breadcrumbLabel}
        path={data.slug}
      />

      <section className="w-full px-4 pt-[30px] pb-14 sm:px-[30px] sm:py-14">
        <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full min-w-0 overflow-hidden rounded-2xl border border-border lg:col-span-7">
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              quality={75}
              className="object-cover"
            />
          </div>
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
              {data.introTitle}
            </h2>
            <p className="text-base text-muted leading-relaxed">
              {data.introText}
            </p>
            <ul className="space-y-2.5 text-sm text-ink">
              {data.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild size="lg">
                <Link href={`/demande-de-devis/?projet=${data.projectParam}`}>
                  <span>{data.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              {brochure ? (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="justify-center text-center"
                >
                  <a href={brochure.href} download={brochure.filename}>
                    <FileDown
                      className="hidden h-4 w-4 text-brand sm:block"
                      aria-hidden="true"
                    />
                    <span className="text-center">{brochure.label}</span>
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {data.benefices.map((b) => (
            <Card key={b.titre}>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <BeneficeIcon icon={b.icon} />
                </div>
                <CardTitle>{b.titre}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted leading-relaxed">{b.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
            {data.configurationsTitle}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {data.configurations.map((c) => (
              <Card key={c.titre}>
                <CardHeader>
                  <CardTitle>{c.titre}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted leading-relaxed">{c.detail}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Steps />
      {beforeFaq}
      <FaqSection title={data.faqTitle} items={data.faq} />
      <CtaBand title={data.ctaTitle} ctaLabel={data.ctaLabel} />
    </>
  );
}
