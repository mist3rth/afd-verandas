export type BrochureInfo = {
  href: string;
  filename: string;
  label: string;
};

export const brochures = {
  verandas: {
    href: "/pdf/brochure-verandas-afd.pdf",
    filename: "brochure-verandas-afd.pdf",
    label: "Télécharger la brochure Vérandas (PDF)",
  },
  pergolas: {
    href: "/pdf/brochure-pergolas-afd.pdf",
    filename: "brochure-pergolas-afd.pdf",
    label: "Télécharger la brochure Pergolas (PDF)",
  },
  "fenetres-baies-vitrees": {
    href: "/pdf/brochure-fenetres-baies-vitrees-afd.pdf",
    filename: "brochure-fenetres-baies-vitrees-afd.pdf",
    label: "Télécharger la brochure Fenêtres & Baies (PDF)",
  },
  "portes-entree": {
    href: "/pdf/brochure-portes-entree-afd.pdf",
    filename: "brochure-portes-entree-afd.pdf",
    label: "Télécharger la brochure Portes d'entrée (PDF)",
  },
  "volets-bso": {
    href: "/pdf/brochure-volets-bso-afd.pdf",
    filename: "brochure-volets-bso-afd.pdf",
    label: "Télécharger la brochure Volets & BSO (PDF)",
  },
  "portails-clotures": {
    href: "/pdf/brochure-portails-clotures-afd.pdf",
    filename: "brochure-portails-clotures-afd.pdf",
    label: "Télécharger la brochure Portails & Clôtures (PDF)",
  },
  "portes-de-garage": {
    href: "/pdf/brochure-portes-de-garage-afd.pdf",
    filename: "brochure-portes-de-garage-afd.pdf",
    label: "Télécharger la brochure Portes de garage (PDF)",
  },
  "carports-sas-entree": {
    href: "/pdf/brochure-carports-sas-entree-afd.pdf",
    filename: "brochure-carports-sas-entree-afd.pdf",
    label: "Télécharger la brochure Carports & Sas (PDF)",
  },
  "decors-metal": {
    href: "/pdf/brochure-decors-metal-afd.pdf",
    filename: "brochure-decors-metal-afd.pdf",
    label: "Télécharger la brochure Décors métal (PDF)",
  },
  "garde-corps-escaliers": {
    href: "/pdf/brochure-garde-corps-escaliers-afd.pdf",
    filename: "brochure-garde-corps-escaliers-afd.pdf",
    label: "Télécharger la brochure Escaliers & Garde-corps (PDF)",
  },
} as const satisfies Record<string, BrochureInfo>;

export type BrochureKey = keyof typeof brochures;

export function getBrochureBySlug(slug: string): BrochureInfo | undefined {
  const key = slug.replace(/^\/+|\/+$/g, "") as BrochureKey;
  return brochures[key];
}
