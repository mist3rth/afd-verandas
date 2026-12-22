import type { StaticImageData } from "next/image";
import { images } from "./produits";

export const REALISATION_CATEGORIES = [
  "Toutes",
  "Vérandas",
  "Pergolas",
  "Menuiseries",
  "Portails & Extérieurs",
] as const;

export type RealisationCategory = Exclude<
  (typeof REALISATION_CATEGORIES)[number],
  "Toutes"
>;

export type RealisationItem = {
  id: string;
  titre: string;
  badge: string;
  categorie: RealisationCategory;
  date: string;
  dateIso: string;
  lieu: string;
  description: string;
  image: StaticImageData;
  alt: string;
  href: string;
};

export const realisations: readonly RealisationItem[] = [
  {
    id: "veranda-indre-36",
    titre: "Véranda 4 saisons toiture plate & verrière",
    badge: "Extension 4 saisons",
    categorie: "Vérandas",
    date: "Novembre 2026",
    dateIso: "2026-11",
    lieu: "Secteur Indre (36)",
    description:
      "Création d'un salon de 28 m² ouvert sur le jardin avec rupture totale de pont thermique RE2020 et puits de lumière.",
    image: images.verandaInterieur,
    alt: "Véranda aluminium toiture plate installée ouverte sur le jardin",
    href: "/verandas/",
  },
  {
    id: "pergola-isere-38",
    titre: "Pergola bioclimatique & espace Pool House",
    badge: "Pool House bioclimatique",
    categorie: "Pergolas",
    date: "Octobre 2026",
    dateIso: "2026-10",
    lieu: "Secteur Isère (38)",
    description:
      "Pergola aluminium RAL 7016 renforcée pour le climat alpin, avec lames motorisées, éclairage LED et stores latéraux.",
    image: images.pergolaPoolHouse,
    alt: "Pergola bioclimatique aluminium anthracite avec éclairage LED au bord d'une piscine",
    href: "/pergolas/",
  },
  {
    id: "baies-seine-marne-77",
    titre: "Rénovation de baies & fenêtres aluminium",
    badge: "Rénovation RGE",
    categorie: "Menuiseries",
    date: "Septembre 2026",
    dateIso: "2026-09",
    lieu: "Secteur Seine-et-Marne (77)",
    description:
      "Remplacement complet des ouvrants par des baies coulissantes à profilés fins et double vitrage haute isolation RGE.",
    image: images.fenetresBaies,
    alt: "Façade en pierre rénovée avec baies coulissantes aluminium RAL 7016",
    href: "/fenetres-baies-vitrees/",
  },
  {
    id: "portail-allier-03",
    titre: "Portail coulissant motorisé & clôture assortie",
    badge: "Accès motorisé",
    categorie: "Portails & Extérieurs",
    date: "Juillet 2026",
    dateIso: "2026-07",
    lieu: "Secteur Allier (03)",
    description:
      "Portail coulissant aluminium à lames horizontales gris anthracite et clôture coordonnée sur muret existant.",
    image: images.portailAlu,
    alt: "Portail coulissant aluminium gris anthracite et clôture sur muret",
    href: "/portails-clotures/",
  },
  {
    id: "extension-veranda-pergola-18",
    titre: "Ensemble véranda & pergola bioclimatique attenante",
    badge: "Projet combiné",
    categorie: "Vérandas",
    date: "Juin 2026",
    dateIso: "2026-06",
    lieu: "Secteur Cher (18)",
    description:
      "Double aménagement associant une extension véranda isolée et une terrasse couverte sous pergola lames orientables.",
    image: images.heroVerandaPergola,
    alt: "Véranda et pergola bioclimatique aluminium gris anthracite accolées à une maison en pierre",
    href: "/verandas/",
  },
  {
    id: "porte-entree-63",
    titre: "Porte d'entrée aluminium avec tierce vitrée",
    badge: "Sécurité A2P",
    categorie: "Menuiseries",
    date: "Mai 2026",
    dateIso: "2026-05",
    lieu: "Secteur Puy-de-Dôme (63)",
    description:
      "Porte d'entrée monobloc RAL 7016 avec barre de tirage inox, vitrage dépoli retardateur d'effraction et seuil PMR.",
    image: images.porteEntree,
    alt: "Porte d'entrée aluminium gris anthracite avec tierce vitrée sur maison en pierre",
    href: "/portes-entree/",
  },
  {
    id: "volets-bso-69",
    titre: "Brise-soleil orientables & volets roulants alu",
    badge: "Confort d'été",
    categorie: "Menuiseries",
    date: "Avril 2026",
    dateIso: "2026-04",
    lieu: "Secteur Rhône (69)",
    description:
      "Équipement complet de grandes baies vitrées exposées ouest avec BSO à lames orientables et volets roulants motorisés.",
    image: images.voletsBso,
    alt: "Brise-soleil orientables et volets roulants aluminium gris anthracite sur maison contemporaine",
    href: "/volets-bso/",
  },
  {
    id: "carport-garage-73",
    titre: "Carport aluminium toiture plate & éclairage LED",
    badge: "Tenue neige & vent",
    categorie: "Portails & Extérieurs",
    date: "Mars 2026",
    dateIso: "2026-03",
    lieu: "Secteur Savoie (73)",
    description:
      "Abri véhicule adossé en aluminium thermolaqué avec bandeau LED intégré et évacuation d'eau dissimulée dans les poteaux.",
    image: images.carportAlu,
    alt: "Carport aluminium toiture plate gris anthracite accolé à une maison moderne",
    href: "/carports-sas-entree/",
  },
] as const;
