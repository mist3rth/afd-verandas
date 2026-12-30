export type FinitionIconName =
  | "blinds"
  | "cog"
  | "door-open"
  | "eye"
  | "flame"
  | "key-round"
  | "layers"
  | "lightbulb"
  | "maximize-2"
  | "palette"
  | "scissors"
  | "shield-check"
  | "sun"
  | "wrench"
  | "zap";

export type FinitionTuile = {
  readonly icon: FinitionIconName;
  readonly titre: string;
  readonly texte: string;
};

export type FinitionsEditorialConfig = {
  readonly heading: string;
  readonly items: readonly [FinitionTuile, FinitionTuile, FinitionTuile];
};

export const finitionsEditoriales = {
  verandas: {
    heading: "Éclairage, confort intérieur et finitions sur-mesure",
    items: [
      {
        icon: "lightbulb",
        titre: "Éclairage & domotique intégrés",
        texte:
          "Spots LED encastrés dans les chevrons ou le faux plafond de toiture plate, associés au pilotage centralisé de vos volets roulants et BSO par télécommande ou smartphone.",
      },
      {
        icon: "flame",
        titre: "Chauffage & confort acoustique",
        texte:
          "Conception thermique compatible chauffage central, pompe à chaleur air/air ou radiateur basse consommation, complétée par des vitrages à isolation phonique renforcée sous la pluie.",
      },
      {
        icon: "palette",
        titre: "Finitions & bi-coloration RAL",
        texte:
          "Large nuancier certifié Qualicoat permettant d'associer extérieur gris anthracite RAL 7016 et intérieur blanc lumineux, avec poignées coordonnées et seuils encastrés PMR.",
      },
    ],
  },
  pergolas: {
    heading: "Ambiance, confort thermique et finitions sur-mesure",
    items: [
      {
        icon: "lightbulb",
        titre: "Éclairage LED & sonorisation",
        texte:
          "Rampes LED à intensité variable encastrées dans les lames ou sous chéneau et option sonorisation intégrée sans câble apparent, pour prolonger vos apéritifs et soirées d'été.",
      },
      {
        icon: "flame",
        titre: "Chauffage infrarouge & brumisateurs",
        texte:
          "Chauffage à ondes courtes diffusant une chaleur immédiate dès les soirées fraîches de mi-saison, et option brumisateurs intégrés pour rafraîchir vos après-midis d'été.",
      },
      {
        icon: "palette",
        titre: "+400 teintes & textures exclusives",
        texte:
          "Nuancier RAL, sablés Terra Cigala®, effets bois Maohé® et Éclats Métalliques® (bi-coloration possible). Laquage écologique sans COV certifié Qualicoat / SEASIDE, garanti 10 à 25 ans.",
      },
    ],
  },
  "fenetres-baies-vitrees": {
    heading: "Vitrages techniques, occultation et finitions sur-mesure",
    items: [
      {
        icon: "layers",
        titre: "Vitrages haute performance",
        texte:
          "Double ou triple vitrage à isolation thermique renforcée, contrôle solaire sud ou ouest, vitrage acoustique côté rue ou feuilleté retardateur d'effraction selon chaque pièce.",
      },
      {
        icon: "blinds",
        titre: "Volets roulants, BSO & moustiquaires",
        texte:
          "Blocs-baies intégrés, coffres discrets, brise-soleil orientables motorisés et pilotage domotique centralisé adaptés aux fenêtres comme aux grandes baies vitrées.",
      },
      {
        icon: "wrench",
        titre: "Quincaillerie, petits-bois & seuils PMR",
        texte:
          "Poignées design coordonnées, petits-bois intégrés pour les maisons de pays ou secteurs ABF, grilles d'aération hygroréglables et seuils extra-plats encastrables.",
      },
    ],
  },
  "portes-entree": {
    heading: "Accessoires, finitions exclusives et fabrication à La Châtre",
    items: [
      {
        icon: "wrench",
        titre: "Poignée encastrée, bâton & numéro incrusté",
        texte:
          "Poignée encastrée contemporaine ou bâton de maréchal extérieur (4 coloris sur gamme Classique), complétés en option par votre numéro de porte incrusté en façade.",
      },
      {
        icon: "palette",
        titre: "4 finitions : Champagne, Inox, Cuivre, Noir",
        texte:
          "Personnalisez décors et accessoires en Champagne, Inox brossé, Cuivre ou Noir brillant, avec thermolaquage garanti Qualicoat et QualiMarine®.",
      },
      {
        icon: "shield-check",
        titre: "Usine 8 600 m² & pose salariée en 1 jour",
        texte:
          "Fabrication dans le Berry à La Châtre (30 ans d'expérience) et pose soignée en rénovation ou dépose totale en une journée par nos équipes salariées.",
      },
    ],
  },
  "volets-bso": {
    heading: "Stores sur-mesure, quincaillerie traditionnelle et formes cintrées",
    items: [
      {
        icon: "blinds",
        titre: "Stores d'intérieur décoratifs",
        texte:
          "Modèles vénitien, bateau, plissé, enrouleur, bandes verticales ou panneaux japonais sur-mesure pour habiller chaque pièce avec intimité et confort visuel.",
      },
      {
        icon: "sun",
        titre: "Stores d'extérieur techniques",
        texte:
          "Armatures à bras fixes ou mobiles et toiles haute tenue en version store banne, projection à l'italienne ou store vertical pour terrasses, balcons et façades.",
      },
      {
        icon: "wrench",
        titre: "Ferrures & cintrage gamme Taos®",
        texte:
          "Formes cintrées en arc de cercle et grand choix d'accessoires coordonnés : espagnolettes aluminium, pentures droites, équerres, en T ou H, contre-pentures et tourniquets marseillais.",
      },
    ],
  },
  "portails-clotures": {
    heading: "Occultation, palettes SHAR-PEI® et quincaillerie sur-mesure",
    items: [
      {
        icon: "layers",
        titre: "4 degrés d'occultation au choix",
        texte:
          "Modèles pleins à lames droites ou inclinées pour une intimité totale, barreaudés ajourés lumineux, mixtes (soubassement plein et haut ajouré) ou contemporains à tôles perforées décoratives.",
      },
      {
        icon: "palette",
        titre: "Palettes Profils Systèmes® & tons bois",
        texte:
          "Nuanciers Terra Cigala®, Profils Colors®, Éclats Métalliques® et tons bois Maohé® sur aluminium, option bicoloration, poignée alu et bouchons de montants laqués à la teinte du portail.",
      },
      {
        icon: "key-round",
        titre: "Quincaillerie réglable & motorisation",
        texte:
          "Assemblages renforcés, serrure encastrée, gonds réglables laqués et crapaudine réglable sur 3 plans, associés à une motorisation intégrée (à serrure ou autobloquante) et interphone.",
      },
    ],
  },
  "portes-de-garage": {
    heading: "Une personnalisation sur-mesure à l'image de votre maison",
    items: [
      {
        icon: "palette",
        titre: "Hublots, motifs & décors libres",
        texte:
          "Hublots vitrés avec ou sans contour inox, panneaux bicolores, stickers, motifs décoratifs ou intégration d'un logo sur simple demande pour concevoir une porte qui vous ressemble.",
      },
      {
        icon: "door-open",
        titre: "Confort pratique & accès piéton",
        texte:
          "Installation possible d'un portillon piéton intégré à seuil bas pour entrer dans votre garage sans ouvrir toute la porte, ainsi que d'une chatière ou de grilles de ventilation.",
      },
      {
        icon: "cog",
        titre: "Motorisation & harmonie façade",
        texte:
          "Moteurs silencieux à détection d'obstacle pilotables par télécommande ou smartphone, et finitions RAL coordonnées à votre portail, votre porte d'entrée et vos menuiseries AFD.",
      },
    ],
  },
  "carports-sas-entree": {
    heading: "Éclairage, recharge électrique et finitions sur-mesure",
    items: [
      {
        icon: "lightbulb",
        titre: "Éclairage LED à détection",
        texte:
          "Spots ou rubans LED encastrés sous la toiture plate et les poutres, pilotés par télécommande ou détecteur automatique de mouvement dès votre arrivée dans la cour.",
      },
      {
        icon: "zap",
        titre: "Prêt pour la recharge électrique",
        texte:
          "Cheminement des gaines dissimulé dans les profilés aluminium pour intégrer proprement une prise renforcée ou une borne de recharge véhicule électrique ou hybride.",
      },
      {
        icon: "palette",
        titre: "Finitions & harmonie RAL",
        texte:
          "Thermolaquage certifié Qualicoat (mat, sablé ou texturé) permettant d'accorder votre carport ou votre sas d'entrée à votre portail, votre porte de garage et vos fenêtres.",
      },
    ],
  },
  "garde-corps-escaliers": {
    heading: "Escaliers coordonnés, vue dégagée et matériaux durables",
    items: [
      {
        icon: "layers",
        titre: "Escaliers intérieurs & accès extérieurs",
        texte:
          "Escalier principal de pièce de vie, accès mezzanine ou escalier extérieur menant à une terrasse surélevée : limons acier ou aluminium et marches bois ou métal dimensionnés à votre trémie.",
      },
      {
        icon: "eye",
        titre: "Tout vitré sans armature apparente",
        texte:
          "Très prisé en mezzanine, terrasse ou rampe contemporaine, le vitrage feuilleté de sécurité offre une vue totalement dégagée sans dégrader l'esthétique de l'ouvrage.",
      },
      {
        icon: "palette",
        titre: "Ensemble harmonisé & décors laser",
        texte:
          "Coordonnez limon d'escalier, main courante et garde-corps dans la même teinte RAL, avec la possibilité d'intégrer nos tôles aluminium ou acier découpées au laser.",
      },
    ],
  },
  "decors-metal": {
    heading: "Découpe haute précision, formats généreux et nuancier AFD",
    items: [
      {
        icon: "scissors",
        titre: "Découpe laser aluminium ou acier",
        texte:
          "Réalisés sur tôles d'épaisseur jusqu'à 4 mm, nos motifs découpés concilient finesse du dessin, rigidité mécanique et sécurité sur portails, garde-corps et brise-vue.",
      },
      {
        icon: "maximize-2",
        titre: "Grands formats jusqu'à 1500 × 3000 mm",
        texte:
          "Pour un vantail de portail, une travée de clôture, un panneau de garde-corps ou un brise-vue de terrasse, les dimensions d'un seul tenant s'adaptent exactement à votre ouvrage.",
      },
      {
        icon: "palette",
        titre: "Coloris thermolaqués nuancier AFD",
        texte:
          "Plus de 45 motifs disponibles en teinte unie ou coordonnée à vos menuiseries existantes avec traitement et thermolaquage durables pour l'extérieur comme l'intérieur.",
      },
    ],
  },
} as const satisfies Record<string, FinitionsEditorialConfig>;

export type FinitionsEditorialKey = keyof typeof finitionsEditoriales;
