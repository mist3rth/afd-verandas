import type { StaticImageData } from "next/image";
import { images } from "./produits";

export type AgenceId = "la-chatre" | "montlucon" | "courtry" | "grenoble";

export type Departement = { code: string; nom: string };

export type Agence = {
  id: AgenceId;
  nom: string;
  role: string;
  description: string;
  rue: string;
  codePostal: string;
  ville: string;
  region: string;
  telephone: string;
  /** format E.164 pour les liens tel: et le JSON-LD */
  telephoneE164: string;
  email: string;
  horaires: string | null;
  departements: readonly Departement[];
  villesCles: readonly string[];
};

export const agences: readonly Agence[] = [
  {
    id: "la-chatre",
    nom: "AFD — Vérandas & Menuiseries (La Châtre)",
    role: "Siège, usine & showroom",
    description:
      "Site historique de fabrication depuis 1993 et grand showroom d'exposition au cœur du Berry, pour le Cher, l'Indre, la Creuse et la Haute-Vienne.",
    rue: "Z.A. Belle Place – Route de Guéret",
    codePostal: "36400",
    ville: "La Châtre",
    region: "Centre-Val de Loire",
    telephone: "02 54 48 41 80",
    telephoneE164: "+33254484180",
    email: "lachatre@afd-verandas.com",
    horaires: null,
    departements: [
      { code: "36", nom: "Indre" },
      { code: "18", nom: "Cher" },
      { code: "23", nom: "Creuse" },
      { code: "87", nom: "Haute-Vienne" },
    ],
    villesCles: ["Châteauroux", "Bourges", "Guéret", "Limoges"],
  },
  {
    id: "montlucon",
    nom: "AFD — Vérandas & Menuiseries (Montluçon)",
    role: "Showroom Auvergne",
    description:
      "Votre espace conseil en Auvergne pour découvrir nos vérandas 4 saisons, pergolas bioclimatiques et menuiseries dans l'Allier et le Puy-de-Dôme.",
    rue: "Z.I. Pasquis – 48 Rue Jules Bournet",
    codePostal: "03100",
    ville: "Montluçon",
    region: "Auvergne-Rhône-Alpes",
    telephone: "04 70 05 58 09",
    telephoneE164: "+33470055809",
    email: "montlucon@afd-verandas.com",
    horaires: null,
    departements: [
      { code: "03", nom: "Allier" },
      { code: "63", nom: "Puy-de-Dôme" },
    ],
    villesCles: ["Moulins", "Vichy", "Clermont-Ferrand", "Riom"],
  },
  {
    id: "courtry",
    nom: "AFD — Vérandas & Menuiseries (Courtry)",
    role: "Showroom Paris-Est",
    description:
      "Showroom francilien dédié aux extensions vitrées, pergolas sur-mesure et fermetures aluminium pour la Seine-et-Marne, l'Oise, l'Aisne et l'Aube.",
    rue: "1 Rue du Poteau",
    codePostal: "77181",
    ville: "Courtry",
    region: "Île-de-France",
    telephone: "01 64 21 58 19",
    telephoneE164: "+33164215819",
    email: "courtry@afd-verandas.com",
    horaires: null,
    departements: [
      { code: "77", nom: "Seine-et-Marne" },
      { code: "60", nom: "Oise" },
      { code: "02", nom: "Aisne" },
      { code: "10", nom: "Aube" },
    ],
    villesCles: ["Chelles", "Meaux", "Senlis", "Troyes"],
  },
  {
    id: "grenoble",
    nom: "AFD — Menuiserie & Métallerie (Grenoble)",
    role: "Showroom Grenoble",
    description:
      "Agence alpine adaptée aux contraintes climatiques de montagne, couvrant l'Isère, la Drôme, le Rhône et la Savoie avec nos poseurs salariés.",
    rue: "8 rue Paul Valérien Perrin – Z.I. La Tuilerie",
    codePostal: "38170",
    ville: "Seyssinet-Pariset",
    region: "Auvergne-Rhône-Alpes",
    telephone: "04 76 15 31 17",
    telephoneE164: "+33476153117",
    email: "grenoble@afd-verandas.com",
    horaires: null,
    departements: [
      { code: "38", nom: "Isère" },
      { code: "26", nom: "Drôme" },
      { code: "69", nom: "Rhône" },
      { code: "73", nom: "Savoie" },
    ],
    villesCles: ["Grenoble", "Voiron", "Chambéry", "Valence"],
  },
] as const;

export const showroomMedia: Record<
  AgenceId,
  { image: StaticImageData; alt: string }
> = {
  "la-chatre": {
    image: images.showroomLaChatre,
    alt: "Façade extérieure du siège et showroom AFD — Vérandas & Menuiseries (La Châtre) dans l'Indre (36)",
  },
  montlucon: {
    image: images.showroomMontlucon,
    alt: "Façade extérieure du showroom AFD — Vérandas & Menuiseries (Montluçon) dans l'Allier (03)",
  },
  courtry: {
    image: images.showroomCourtry,
    alt: "Façade extérieure contemporaine du showroom AFD — Vérandas & Menuiseries (Courtry) en Seine-et-Marne (77)",
  },
  grenoble: {
    image: images.showroomGrenoble,
    alt: "Façade et carport aluminium d'exposition de l'agence AFD — Menuiserie & Métallerie (Grenoble) à Seyssinet-Pariset (38)",
  },
};

export function getAgence(id: AgenceId): Agence {
  const agence = agences.find((a) => a.id === id);
  if (!agence) throw new Error(`Agence inconnue : ${id}`);
  return agence;
}

export function getAgenceBySlug(slug: string): Agence | undefined {
  return agences.find((a) => a.id === slug);
}

export const siege = getAgence("la-chatre");
