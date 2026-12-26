import type { MetadataRoute } from "next";
import { agences } from "@/content/agences";
import { blogArticles } from "@/content/blog";
import { departementsSeo } from "@/content/departements";
import { offresEmploi } from "@/content/recrutement";
import { site } from "@/content/site";
import { ALLOW_INDEXING } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!ALLOW_INDEXING) {
    return [];
  }
  const staticRoutes = [
    { path: "/", priority: 1.0 },
    { path: "/verandas/", priority: 0.9 },
    { path: "/pergolas/", priority: 0.9 },
    { path: "/fenetres-baies-vitrees/", priority: 0.85 },
    { path: "/portes-entree/", priority: 0.85 },
    { path: "/volets-bso/", priority: 0.85 },
    { path: "/portails-clotures/", priority: 0.85 },
    { path: "/portes-de-garage/", priority: 0.85 },
    { path: "/carports-sas-entree/", priority: 0.85 },
    { path: "/garde-corps-escaliers/", priority: 0.85 },
    { path: "/decors-metal/", priority: 0.8 },
    { path: "/realisations/", priority: 0.85 },
    { path: "/showrooms/", priority: 0.8 },
    ...agences.map((a) => ({
      path: `/showrooms/agence/${a.id}/`,
      priority: 0.85,
    })),
    ...departementsSeo.map((d) => ({
      path: `/showrooms/${d.slug}/`,
      priority: 0.8,
    })),
    { path: "/a-propos/", priority: 0.7 },
    { path: "/magazine/", priority: 0.75 },
    ...blogArticles.map((a) => ({
      path: `/magazine/${a.slug}/`,
      priority: 0.7,
    })),
    { path: "/recrutement/", priority: 0.6 },
    ...offresEmploi.map((o) => ({
      path: `/recrutement/${o.slug}/`,
      priority: 0.55,
    })),
    { path: "/demande-de-devis/", priority: 0.8 },
    { path: "/sav/", priority: 0.7 },
    { path: "/mentions-legales/", priority: 0.2 },
    { path: "/confidentialite/", priority: 0.2 },
  ];

  const lastModified = new Date("2026-12-01");

  return staticRoutes.map((route) => ({
    url: `${site.url}${route.path}`,
    lastModified,
    changeFrequency: route.priority >= 0.8 ? "weekly" : "yearly",
    priority: route.priority,
  }));
}
