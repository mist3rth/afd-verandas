export const site = {
  name: "AFD Habitat",
  legalName: "AFD — Aluminium Fabrication Diffusion",
  siteName: "AFD Habitat — Vérandas & Menuiseries",
  url: "https://www.afd-verandas.com",
  foundingYear: 1993,
  tagline: "Vérandas, Pergolas, Menuiseries & Portails",
  description:
    "Vérandas, pergolas bioclimatiques et menuiseries aluminium fabriquées dans notre usine de La Châtre (36) et posées par nos propres équipes salariées. Étude 3D gratuite, 4 showrooms.",
  eldo: { rating: 4.6, best: 5 },
  certifications: ["RGE", "Qualibat", "NF", "Qualicoat"],
  locale: "fr_FR",
} as const;

export type NavItem = { label: string; href: string; bold?: boolean };

export type MenuiserieSubItem = {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: "window" | "door" | "sun" | "fence" | "warehouse" | "car" | "shield" | "grid";
};

export const mainNav: readonly NavItem[] = [
  { label: "Pergolas", href: "/pergolas/", bold: true },
  { label: "Vérandas", href: "/verandas/", bold: true },
  { label: "Réalisations", href: "/realisations/" },
  { label: "Nos 4 Showrooms", href: "/showrooms/" },
] as const;

export const menuiseriesSubItems: readonly MenuiserieSubItem[] = [
  {
    id: "fenetres",
    label: "Fenêtres & Baies vitrées",
    description: "Isolation thermique & clair de vitrage maximal",
    href: "/fenetres-baies-vitrees/",
    icon: "window",
  },
  {
    id: "portes-entree",
    label: "Portes d'entrée",
    description: "Sécurité 5 points & design aluminium sur-mesure",
    href: "/portes-entree/",
    icon: "door",
  },
  {
    id: "volets-bso",
    label: "Volets & BSO",
    description: "Confort d'été, occultation & motorisation",
    href: "/volets-bso/",
    icon: "sun",
  },
  {
    id: "portails",
    label: "Portails & Clôtures",
    description: "Aluminium thermolaqué sans aucun entretien",
    href: "/portails-clotures/",
    icon: "fence",
  },
  {
    id: "portes-garage",
    label: "Portes de garage",
    description: "Sectionnelles isolées, motorisées & sécurisées",
    href: "/portes-de-garage/",
    icon: "warehouse",
  },
  {
    id: "carports",
    label: "Carports & Sas d'entrée",
    description: "Protection véhicules & entrée abritée lumineuse",
    href: "/carports-sas-entree/",
    icon: "car",
  },
  {
    id: "garde-corps",
    label: "Escaliers & Garde-corps",
    description: "Sécurité aux normes, verre, inox, câble ou alu",
    href: "/garde-corps-escaliers/",
    icon: "shield",
  },
  {
    id: "decors-metal",
    label: "Décors sur métal",
    description: "Motifs découpés pour portails, garde-corps & brise-vue",
    href: "/decors-metal/",
    icon: "grid",
  },
] as const;

export const legalNav: readonly NavItem[] = [
  { label: "Mentions légales", href: "/mentions-legales/" },
  { label: "Confidentialité", href: "/confidentialite/" },
] as const;

export type SocialLink = {
  id: "facebook" | "instagram" | "linkedin";
  label: string;
  href: string | null;
};

export const socialLinks: readonly SocialLink[] = [
  { id: "facebook", label: "Facebook AFD Habitat", href: null },
  { id: "instagram", label: "Instagram AFD Habitat", href: null },
  { id: "linkedin", label: "LinkedIn AFD Habitat", href: null },
];
