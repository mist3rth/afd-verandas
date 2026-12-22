import type { StaticImageData } from "next/image";
import { images } from "./produits";

export const BLOG_CATEGORIES = [
  "Tous",
  "Actualités AFD",
  "Démarches & Budget",
  "Confort & Isolation",
  "Vérandas & Pergolas",
  "Rénovation & Sécurité",
] as const;

export type BlogCategory = Exclude<(typeof BLOG_CATEGORIES)[number], "Tous">;

export type BlogSection = {
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
};

export type BlogArticle = {
  slug: string;
  categorie: BlogCategory;
  titre: string;
  chapo: string;
  date: string;
  dateIso: string;
  tempsLecture: string;
  image: StaticImageData;
  alt: string;
  sections: readonly BlogSection[];
  produitHref: string;
  produitLabel: string;
};

export const blogArticles: readonly BlogArticle[] = [
  // 1. Actualités AFD
  {
    slug: "journees-portes-ouvertes-afdays-showrooms",
    categorie: "Actualités AFD",
    titre: "Journées Portes Ouvertes AFDays dans nos 4 showrooms",
    chapo:
      "Venez découvrir nos vérandas 4 saisons, manipuler les lames de nos pergolas bioclimatiques et rencontrer nos conseillers à La Châtre, Montluçon, Courtry et Grenoble.",
    date: "Actualité AFD",
    dateIso: "2026-11-15",
    tempsLecture: "3 min",
    image: images.heroVerandaPergola,
    alt: "Véranda et pergola bioclimatique AFD exposées en situation réelle",
    sections: [
      {
        heading: "Tester les matériaux et finitions en vrai",
        paragraphs: [
          "Rien ne remplace un échange direct dans nos showrooms : vous pouvez manipuler nos coulissants aluminium à rupture thermique, comparer les teintes thermolaquées Qualicoat et observer le fonctionnement silencieux de nos lames orientables et stores ZIP.",
        ],
        bullets: [
          "La Châtre (36) : Z.A. Belle Place – Route de Guéret",
          "Montluçon (03) : Z.I. Pasquis – 48 Rue Jules Bournet",
          "Courtry (77) : 1 Rue du Poteau",
          "Grenoble / Seyssinet-Pariset (38) : 8 rue Paul Valérien Perrin",
        ],
      },
      {
        heading: "Préparez votre visite avec une photo de votre façade",
        paragraphs: [
          "Apportez quelques photos et dimensions approximatives de votre terrasse ou façade : nos techniciens-conseils vous orientent sur l'architecture la plus adaptée et programment votre étude 3D gratuite à domicile.",
        ],
      },
    ],
    produitHref: "/showrooms/",
    produitLabel: "Voir nos 4 showrooms",
  },
  {
    slug: "metalfab-savoir-faire-usine-la-chatre",
    categorie: "Actualités AFD",
    titre: "MÉTALFAB : au cœur de notre usine CN de La Châtre et du pôle métallerie",
    chapo:
      "De la découpe à commande numérique dans le Berry jusqu'à la pose par nos équipes salariées, découvrez comment notre organisation en circuit court garantit la qualité de chaque ouvrage.",
    date: "Vie d'AFD",
    dateIso: "2026-11-04",
    tempsLecture: "3 min",
    image: images.maisonContemporaine,
    alt: "Réalisation architecturale aluminium fabriquée dans nos ateliers de La Châtre",
    sections: [
      {
        heading: "Un outil industriel français depuis 1993",
        paragraphs: [
          "Depuis plus de 30 ans, Aluminium Fabrication Diffusion conçoit et usine ses ouvrages sur-mesure à La Châtre (36), en s'appuyant également sur le savoir-faire historique de notre pôle menuiserie-métallerie de Grenoble.",
          "Cette maîtrise complète nous permet d'éviter les intermédiaires et d'assurer une traçabilité totale de nos profilés aluminium, acier, bois ou PVC.",
        ],
      },
      {
        heading: "Zéro sous-traitance sur vos chantiers",
        paragraphs: [
          "Nos menuisiers-poseurs sont salariés AFD : ils connaissent nos gammes par cœur et interviennent dans nos 14 départements avec un suivi SAV assuré directement par l'agence la plus proche.",
        ],
      },
    ],
    produitHref: "/a-propos/",
    produitLabel: "Découvrir l'entreprise AFD",
  },
  {
    slug: "satisfaction-clients-note-4-6-sur-5-eldo",
    categorie: "Actualités AFD",
    titre: "Avis vérifiés Eldo : 4,6/5 de satisfaction après réception de chantier",
    chapo:
      "À chaque fin de pose, nos clients évaluent la qualité de fabrication, le soin de nos équipes salariées et le respect des délais.",
    date: "Qualité AFD",
    dateIso: "2026-10-22",
    tempsLecture: "2 min",
    image: images.verandaInterieur,
    alt: "Intérieur de véranda lumineuse livrée et réceptionnée par nos clients",
    sections: [
      {
        heading: "Des avis collectés après signature du PV de réception",
        paragraphs: [
          "Chez AFD, la confiance se construit sur des chantiers réels. Chaque client reçoit une invitation à déposer un avis certifié Eldo après l'installation de sa véranda, sa pergola ou ses menuiseries.",
        ],
        bullets: [
          "Note moyenne de 4,6/5 sur Eldo",
          "Suivi direct par le responsable de votre agence locale",
          "Réponse systématique et SAV interne sur nos 4 bassins",
        ],
      },
    ],
    produitHref: "/realisations/",
    produitLabel: "Voir nos réalisations",
  },

  // 2. Démarches & Budget
  {
    slug: "declaration-prealable-ou-permis-de-construire-veranda",
    categorie: "Démarches & Budget",
    titre: "Véranda ou pergola : déclaration préalable ou permis de construire ?",
    chapo:
      "Seuils de 5 m², 20 m² et 40 m² en zone urbaine PLU, règles d'emprise au sol et pièces à fournir : le point complet pour déposer votre dossier en mairie sereinement.",
    date: "Démarches",
    dateIso: "2026-11-18",
    tempsLecture: "4 min",
    image: images.verandaInterieur,
    alt: "Véranda extension aluminium 4 saisons conforme aux démarches d'urbanisme",
    sections: [
      {
        heading: "Les seuils à connaître avant de lancer votre projet",
        paragraphs: [
          "Pour une véranda ou une extension accolée à votre maison, une simple déclaration préalable de travaux suffit dans la majorité des cas jusqu'à 20 m² de surface de plancher ou d'emprise au sol.",
          "Si votre commune dispose d'un Plan Local d'Urbanisme (PLU), ce seuil passe à 40 m² en zone urbaine (sauf si la surface totale de la maison après travaux dépasse 150 m², auquel cas le recours à un architecte et le permis de construire deviennent nécessaires).",
        ],
        bullets: [
          "Pergola < 5 m² : aucune formalité hors secteur protégé",
          "5 à 20 m² (ou 40 m² en zone U du PLU pour un ouvrage adossé) : déclaration préalable",
          "Au-delà des seuils ou en secteur ABF : accompagnement sur-mesure du dossier",
        ],
      },
      {
        heading: "L'accompagnement administratif AFD inclus",
        paragraphs: [
          "Nos conseillers réalisent l'intégration 3D sur photo de votre maison et vous accompagnent pour réunir plans de masse, coupes et insertions paysagères demandés par votre mairie.",
        ],
      },
    ],
    produitHref: "/verandas/",
    produitLabel: "Découvrir nos vérandas",
  },
  {
    slug: "labels-rge-qualibat-et-financement-48h",
    categorie: "Démarches & Budget",
    titre: "Labels RGE, Qualibat et solutions de financement sous 48 h",
    chapo:
      "Comment sécuriser votre budget rénovation ou extension grâce au circuit court fabricant et aux certifications qui ouvrent droit aux aides en vigueur.",
    date: "Budget & Aides",
    dateIso: "2026-10-30",
    tempsLecture: "3 min",
    image: images.fenetresBaies,
    alt: "Façade équipée de fenêtres et baies aluminium éligibles RGE",
    sections: [
      {
        heading: "L'avantage concret du circuit court usine",
        paragraphs: [
          "En travaillant directement avec le fabricant de La Châtre (36), vous évitez les marges d'intermédiaires ou de réseaux franchisés tout en conservant une pose 100 % salariée.",
        ],
      },
      {
        heading: "Certifications et financement adapté",
        paragraphs: [
          "Nos labels RGE, Qualibat, NF et Qualicoat attestent des performances thermiques et de la durabilité du thermolaquage. Pour lisser votre investissement, nos agences proposent également des solutions de financement avec réponse possible sous 48 h.",
        ],
      },
    ],
    produitHref: "/fenetres-baies-vitrees/",
    produitLabel: "Voir nos fenêtres & baies RGE",
  },

  // 3. Confort & Isolation
  {
    slug: "veranda-4-saisons-re2020-ete-comme-hiver",
    categorie: "Confort & Isolation",
    titre: "Véranda 4 saisons : éviter l'effet de serre l'été et le froid l'hiver",
    chapo:
      "Rupture totale de pont thermique, vitrages à contrôle solaire et toiture isolée : les clés techniques pour vivre dans votre véranda 365 jours par an.",
    date: "Isolation",
    dateIso: "2026-11-10",
    tempsLecture: "4 min",
    image: images.heroVerandaPergola,
    alt: "Véranda contemporaine et pergola aluminium isolées pour un usage 4 saisons",
    sections: [
      {
        heading: "Pourquoi les anciennes vérandas étaient inconfortables",
        paragraphs: [
          "Les vérandas d'ancienne génération souffraient souvent de profilés conducteurs et de toitures peu isolées : surchauffe dès les premiers rayons en mai, condensation et déperditions en hiver.",
        ],
      },
      {
        heading: "Les 3 piliers d'une vraie pièce à vivre RE2020",
        paragraphs: [
          "Nos gammes actuelles combinent une rupture complète de pont thermique dans les profilés aluminium, des panneaux de toiture acoustiques et isolants haute densité, et des double vitrages à faible émissivité avec facteur solaire adapté à l'exposition.",
        ],
        bullets: [
          "Atténuation nette du bruit de pluie sur la toiture",
          "Confort thermique homogène pour salon, cuisine ouverte ou bureau",
          "Pose rapide en 3 à 5 jours par nos poseurs salariés",
        ],
      },
    ],
    produitHref: "/verandas/",
    produitLabel: "Découvrir nos vérandas 4 saisons",
  },
  {
    slug: "volets-roulants-ou-bso-contre-chaleur-estivale",
    categorie: "Confort & Isolation",
    titre: "Volets roulants ou brise-soleil orientables (BSO) contre la chaleur d'été ?",
    chapo:
      "Comparatif pratique pour protéger vos grandes baies vitrées exposées sud ou ouest sans plonger votre pièce de vie dans le noir.",
    date: "Confort d'été",
    dateIso: "2026-10-18",
    tempsLecture: "3 min",
    image: images.voletsBso,
    alt: "Brise-soleil orientables et volets roulants aluminium sur grandes baies vitrées",
    sections: [
      {
        heading: "Le BSO : lumière modulable et fraîcheur conservée",
        paragraphs: [
          "Placé à l'extérieur du vitrage, le brise-soleil orientable stoppe les rayons directs du soleil avant qu'ils n'atteignent la vitre. Vous inclinez les lames pour garder la vue sur le jardin tout en limitant la montée en température.",
        ],
      },
      {
        heading: "Le volet roulant aluminium : occultation totale et sécurité",
        paragraphs: [
          "Pour les chambres ou les façades nécessitant une fermeture nocturne hermétique, le volet roulant à lames isolées avec verrous anti-soulèvement reste imbattable — y compris en version solaire sans saignée électrique en rénovation.",
        ],
      },
    ],
    produitHref: "/volets-bso/",
    produitLabel: "Découvrir Volets & BSO",
  },

  // 4. Vérandas & Pergolas
  {
    slug: "pergola-bioclimatique-pool-house-vent-et-neige",
    categorie: "Vérandas & Pergolas",
    titre: "Pergola bioclimatique & Pool House : lames orientables, vent et neige",
    chapo:
      "Comment choisir l'implantation, les capteurs météo, les stores ZIP et les renforts structurels pour profiter de votre terrasse en plaine comme en zone alpine.",
    date: "Plein air",
    dateIso: "2026-11-08",
    tempsLecture: "4 min",
    image: images.pergolaPoolHouse,
    alt: "Pergola bioclimatique avec éclairage LED et store ZIP au bord d'une piscine",
    sections: [
      {
        heading: "Une terrasse pilotable selon la météo",
        paragraphs: [
          "Les lames orientables motorisées jusqu'à 135° régulent naturellement la ventilation sous la pergola. En cas d'averse, le capteur pluie ferme automatiquement le toit et évacue l'eau de manière invisible dans les poteaux.",
        ],
      },
      {
        heading: "Passer de la pergola ouverte au véritable Pool House",
        paragraphs: [
          "En ajoutant des stores ZIP coupe-vent sur les côtés, des bandeaux LED périphériques et des parois vitrées coulissantes, vous prolongez vos soirées au bord de la piscine dès le printemps et jusqu'à l'automne.",
        ],
      },
    ],
    produitHref: "/pergolas/",
    produitLabel: "Découvrir nos pergolas",
  },
  {
    slug: "remplacer-ancienne-veranda-passoire-thermique",
    categorie: "Vérandas & Pergolas",
    titre: "Remplacer une ancienne véranda énergivore sans tout démolir",
    chapo:
      "Votre véranda date de 15 ou 25 ans ? Découvrez comment nous déposons l'ancienne structure pour installer un ouvrage 4 saisons performant sur votre dalle existante.",
    date: "Rénovation",
    dateIso: "2026-09-28",
    tempsLecture: "3 min",
    image: images.verandaInterieur,
    alt: "Nouvelle véranda aluminium lumineuse remplaçant une ancienne structure",
    sections: [
      {
        heading: "Audit technique de la dalle et des appuis existants",
        paragraphs: [
          "Avant toute dépose, notre technicien vérifie la planéité, l'étanchéité et l'isolation de la murette ou de la dalle existante afin de garantir que la nouvelle véranda atteigne les performances thermiques actuelles.",
        ],
      },
      {
        heading: "Des démarches simplifiées et un chantier maîtrisé",
        paragraphs: [
          "À emprise identique, le remplacement d'une véranda limite souvent les contraintes administratives et valorise immédiatement l'esthétique comme le DPE de votre habitation.",
        ],
      },
    ],
    produitHref: "/verandas/",
    produitLabel: "Étudier le remplacement",
  },

  // 5. Rénovation & Sécurité
  {
    slug: "harmoniser-porte-entree-portail-et-porte-garage",
    categorie: "Rénovation & Sécurité",
    titre: "Porte d'entrée 5 points, portail et porte de garage : unifier votre façade",
    chapo:
      "Comment coordonner teintes RAL thermolaquées, sécurité anti-effraction et motorisation sur l'ensemble des accès de votre propriété.",
    date: "Sécurité & Design",
    dateIso: "2026-10-12",
    tempsLecture: "3 min",
    image: images.porteEntree,
    alt: "Porte d'entrée aluminium gris anthracite avec tierce vitrée assortie à la façade",
    sections: [
      {
        heading: "Une esthétique cohérente de la rue jusqu'au perron",
        paragraphs: [
          "Choisir le même nuancier RAL (comme le gris anthracite 7016 ou des teintes texturées Qualicoat) pour votre portail coulissant, votre porte de garage sectionnelle et votre porte d'entrée transforme instantanément la perception de la maison.",
        ],
      },
      {
        heading: "Sécurité renforcée sur tous les accès",
        paragraphs: [
          "Serrure 5 points et vitrage feuilleté sur la porte d'entrée, verrouillage automatique dans le rail sur la porte de garage isolée 40 mm, détection d'obstacle et visiophone sur le portail : chaque accès combine confort quotidien et protection.",
        ],
      },
    ],
    produitHref: "/portes-entree/",
    produitLabel: "Voir nos portes d'entrée",
  },
  {
    slug: "choisir-fenetres-aluminium-bois-pvc-acier",
    categorie: "Rénovation & Sécurité",
    titre: "Fenêtres : comment choisir entre Aluminium, Bois, PVC et Acier ?",
    chapo:
      "Chaque matériau répond à un besoin précis d'isolation, de finesse de profilé, de budget ou de règle d'urbanisme. Tour d'horizon pour bien arbitrer.",
    date: "Menuiseries",
    dateIso: "2026-09-19",
    tempsLecture: "4 min",
    image: images.fenetresBaies,
    alt: "Fenêtres et baies vitrées aluminium gris anthracite sur maison en pierre",
    sections: [
      {
        heading: "L'aluminium pour les grandes ouvertures et la finesse",
        paragraphs: [
          "Inaltérable et rigide, l'aluminium autorise des montants fins maximisant l'apport de lumière naturelle et permet de très grandes baies coulissantes ou à galandage.",
        ],
      },
      {
        heading: "Bois, PVC et Acier selon votre architecture",
        paragraphs: [
          "Le bois s'impose souvent dans les périmètres protégés ou bâtis anciens de caractère ; le PVC offre un excellent rapport isolation/budget en rénovation ; l'acier sublime les verrières d'atelier et façades patrimoniales.",
        ],
      },
    ],
    produitHref: "/fenetres-baies-vitrees/",
    produitLabel: "Voir nos fenêtres & baies",
  },
] as const;

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((a) => a.slug === slug);
}
