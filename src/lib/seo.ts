import type { Metadata } from "next";
import { agences, siege, type Agence } from "@/content/agences";
import { site } from "@/content/site";
import type { FaqItem } from "@/content/faq";

export type JsonLdObject = Record<string, unknown>;

export const ALLOW_INDEXING =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const NO_INDEX_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
    "max-snippet": -1,
    "max-image-preview": "none",
  },
};

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

export const DEFAULT_OG_IMAGE = {
  url: "/og-afd-habitat.jpg",
  width: 1200,
  height: 630,
  alt: "AFD Habitat — Vérandas 4 saisons, Pergolas bioclimatiques et Menuiseries Aluminium sur-mesure",
} as const;

export function buildMetadata({
  title,
  description,
  path,
  noIndex = false,
}: MetadataInput): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.siteName,
      locale: site.locale,
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
    robots: !ALLOW_INDEXING || noIndex
      ? NO_INDEX_ROBOTS
      : { index: true, follow: true },
  };
}

export function organizationJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    foundingDate: String(site.foundingYear),
    telephone: siege.telephoneE164,
    email: siege.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siege.rue,
      postalCode: siege.codePostal,
      addressLocality: siege.ville,
      addressCountry: "FR",
    },
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.siteName,
    inLanguage: "fr-FR",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

function agenceToLocalBusiness(agence: Agence): JsonLdObject {
  return {
    "@type": "HomeAndConstructionBusiness",
    "@id": `${site.url}/showrooms/#${agence.id}`,
    name: agence.nom,
    url: `${site.url}/showrooms/agence/${agence.id}/`,
    telephone: agence.telephoneE164,
    email: agence.email,
    parentOrganization: { "@id": `${site.url}/#organization` },
    address: {
      "@type": "PostalAddress",
      streetAddress: agence.rue,
      postalCode: agence.codePostal,
      addressLocality: agence.ville,
      addressCountry: "FR",
    },
    areaServed: agence.departements.map((d) => ({
      "@type": "AdministrativeArea",
      name: `${d.nom} (${d.code})`,
    })),
  };
}

export function localBusinessesJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@graph": agences.map(agenceToLocalBusiness),
  };
}

export function breadcrumbJsonLd(
  items: readonly { name: string; path: string }[]
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqJsonLd(items: readonly FaqItem[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.reponse,
      },
    })),
  };
}
