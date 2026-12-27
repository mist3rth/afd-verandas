export type BrochureInfo = {
  href: string;
  filename?: string;
  label: string;
};

export const brochures = {
  verandas: {
    href: "/pdf/brochures/Brochure-verandas-et-extensions-Afd.pdf",
    filename: "Brochure-verandas-et-extensions-Afd.pdf",
    label: "Télécharger la brochure Vérandas (PDF)",
  },
  pergolas: {
    href: "/pdf/brochures/Brochure-pergolas-Afd.pdf",
    filename: "Brochure-pergolas-Afd.pdf",
    label: "Télécharger la brochure Pergolas (PDF)",
  },
  "fenetres-baies-vitrees": {
    href: "#",
    filename: undefined,
    label: "Télécharger la brochure Fenêtres & Baies (PDF)",
  },
  "portes-entree": {
    href: "#",
    filename: undefined,
    label: "Télécharger la brochure Portes d'entrée (PDF)",
  },
  "volets-bso": {
    href: "#",
    filename: undefined,
    label: "Télécharger la brochure Volets & BSO (PDF)",
  },
  "portails-clotures": {
    href: "#",
    filename: undefined,
    label: "Télécharger la brochure Portails & Clôtures (PDF)",
  },
  "portes-de-garage": {
    href: "#",
    filename: undefined,
    label: "Télécharger la brochure Portes de garage (PDF)",
  },
  "carports-sas-entree": {
    href: "#",
    filename: undefined,
    label: "Télécharger la brochure Carports & Sas (PDF)",
  },
  "decors-metal": {
    href: "#",
    filename: undefined,
    label: "Télécharger la brochure Décors métal (PDF)",
  },
  "garde-corps-escaliers": {
    href: "#",
    filename: undefined,
    label: "Télécharger la brochure Escaliers & Garde-corps (PDF)",
  },
} as const satisfies Record<string, BrochureInfo>;

export type FasciculeInfo = {
  href: string;
  filename: string;
};

export const fascicules = {
  "fenetres-baies-vitrees": {
    href: "/pdf/fascicules/fascicules-tech-fenetres-baie.pdf",
    filename: "fascicules-tech-fenetres-baie.pdf",
  },
  "portes-entree": {
    href: "/pdf/fascicules/fascicules-tech-portes.pdf",
    filename: "fascicules-tech-portes.pdf",
  },
  "volets-bso": {
    href: "/pdf/fascicules/fascicules-tech-store-bso.pdf",
    filename: "fascicules-tech-store-bso.pdf",
  },
  "portails-clotures": {
    href: "/pdf/fascicules/fascicules-tech-portail-cloture.pdf",
    filename: "fascicules-tech-portail-cloture.pdf",
  },
  "decors-metal": {
    href: "/pdf/fascicules/fascicules-tech-motifs-serigraphie.pdf",
    filename: "fascicules-tech-motifs-serigraphie.pdf",
  },
} as const satisfies Record<string, FasciculeInfo>;

export type BrochureKey = keyof typeof brochures;

export function getBrochureBySlug(slug: string): BrochureInfo | undefined {
  const key = slug.replace(/^\/+|\/+$/g, "") as BrochureKey;
  return brochures[key];
}
