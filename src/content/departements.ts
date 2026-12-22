import type { StaticImageData } from "next/image";
import type { AgenceId } from "./agences";
import type { FaqItem } from "./faq";
import { images } from "./produits";

export type LocalChantier = {
  titre: string;
  commune: string;
  image: StaticImageData;
  alt: string;
};

export type DepartementSeo = {
  slug: string;
  code: string;
  nom: string;
  /** formulation naturelle ex. "dans l'Indre", "en Isère" */
  preposition: string;
  agenceId: AgenceId;
  distanceNote: string;
  villesCles: readonly string[];
  specificitesTitre: string;
  specificitesTexte: string;
  chantiers: readonly [LocalChantier, LocalChantier];
  faqLocale: readonly FaqItem[];
};

export const departementsSeo: readonly DepartementSeo[] = [
  {
    slug: "indre-36",
    code: "36",
    nom: "Indre",
    preposition: "dans l'Indre",
    agenceId: "la-chatre",
    distanceNote: "Au cœur de notre bassin historique — usine et showroom à La Châtre (36).",
    villesCles: ["La Châtre", "Châteauroux", "Issoudun", "Déols", "Le Blanc", "Argenton-sur-Creuse"],
    specificitesTitre: "Savoir-faire local au pied de notre usine du Berry",
    specificitesTexte:
      "Habitants de l'Indre, vous profitez d'une proximité directe avec nos ateliers de fabrication à La Châtre : visite d'usine possible, délais optimisés et pose par nos salariés du secteur.",
    chantiers: [
      {
        titre: "Véranda 4 saisons toiture plate",
        commune: "Châteauroux (36)",
        image: images.verandaInterieur,
        alt: "Véranda aluminium toiture plate posée à Châteauroux dans l'Indre",
      },
      {
        titre: "Pergola bioclimatique & portail coordonné",
        commune: "La Châtre (36)",
        image: images.heroVerandaPergola,
        alt: "Ensemble véranda et pergola bioclimatique AFD dans l'Indre",
      },
    ],
    faqLocale: [
      {
        question: "Puis-je visiter le showroom et voir l'usine dans l'Indre ?",
        reponse:
          "Oui, notre siège et notre showroom de La Châtre (Z.A. Belle Place – Route de Guéret) vous accueillent pour découvrir nos profilés aluminium et préparer votre projet.",
      },
      {
        question: "Intervenez-vous autour de Châteauroux, Issoudun et Le Blanc ?",
        reponse:
          "Oui, nos équipes salariées basées à La Châtre couvrent tout le département de l'Indre (36) sans sous-traitance.",
      },
      {
        question: "La visite technique à domicile dans le 36 est-elle gratuite ?",
        reponse:
          "Oui, la prise de cotes et l'intégration 3D sur photo de votre maison sont gratuites et sans engagement.",
      },
    ],
  },
  {
    slug: "cher-18",
    code: "18",
    nom: "Cher",
    preposition: "dans le Cher",
    agenceId: "la-chatre",
    distanceNote: "À environ 50 minutes de Bourges depuis notre usine de La Châtre (36).",
    villesCles: ["Bourges", "Vierzon", "Saint-Amand-Montrond", "Saint-Doulchard", "Mehun-sur-Yèvre", "Aubigny-sur-Nère"],
    specificitesTitre: "Maisons du Berry et pavillons contemporains du Cher",
    specificitesTexte:
      "Pour les maisons en pierre du Berry comme pour les pavillons de l'agglomération berruyère, nous adaptons teintes RAL, isolation RE2020 et finesse des profilés.",
    chantiers: [
      {
        titre: "Baies coulissantes & fenêtres alu sur pierre",
        commune: "Bourges / Saint-Doulchard (18)",
        image: images.fenetresBaies,
        alt: "Façade en pierre rénovée avec baies aluminium dans le Cher",
      },
      {
        titre: "Porte d'entrée aluminium & tierce vitrée",
        commune: "Vierzon (18)",
        image: images.porteEntree,
        alt: "Porte d'entrée aluminium contemporaine posée dans le Cher",
      },
    ],
    faqLocale: [
      {
        question: "Quelle agence AFD suit mon chantier dans le Cher (18) ?",
        reponse:
          "Votre interlocuteur est notre agence et usine de La Châtre (36), joignable au 02 54 48 41 80, à moins d'une heure de Bourges et Saint-Amand-Montrond.",
      },
      {
        question: "Posez-vous dans les secteurs classés autour de Bourges ?",
        reponse:
          "Oui, nous proposons des menuiseries aluminium, bois ou acier adaptées aux prescriptions architecturales locales et accompagnons vos démarches en mairie.",
      },
      {
        question: "Qui assure le SAV dans le Cher ?",
        reponse:
          "Nos propres techniciens salariés interviennent directement depuis La Châtre pour l'entretien et les réglages.",
      },
    ],
  },
  {
    slug: "creuse-23",
    code: "23",
    nom: "Creuse",
    preposition: "en Creuse",
    agenceId: "la-chatre",
    distanceNote: "À 40 minutes de Guéret par la route directe depuis La Châtre (36).",
    villesCles: ["Guéret", "La Souterraine", "Aubusson", "Boussac", "Bourganeuf", "Gouzon"],
    specificitesTitre: "Confort thermique hivernal et rénovation du bâti creusois",
    specificitesTexte:
      "Face aux hivers frais de la Creuse, nos vérandas à rupture totale de pont thermique et nos fenêtres double/triple vitrage transforment votre habitat en cocon lumineux.",
    chantiers: [
      {
        titre: "Véranda extension lumineuse sur longère",
        commune: "Guéret (23)",
        image: images.heroVerandaPergola,
        alt: "Véranda aluminium installée sur une maison en pierre en Creuse",
      },
      {
        titre: "Portail coulissant motorisé aluminium",
        commune: "La Souterraine (23)",
        image: images.portailAlu,
        alt: "Portail aluminium gris anthracite installé en Creuse",
      },
    ],
    faqLocale: [
      {
        question: "Vos poseurs se déplacent-ils dans toute la Creuse ?",
        reponse:
          "Oui, nos équipes salariées interviennent de Boussac et Guéret jusqu'à La Souterraine et Aubusson depuis notre base toute proche de La Châtre.",
      },
      {
        question: "Une véranda reste-t-elle confortable en hiver en Creuse ?",
        reponse:
          "Oui, grâce aux profilés à rupture thermique, aux toitures isolées et aux vitrages à haute performance énergétique.",
      },
      {
        question: "Puis-je regrouper fenêtres, volets et porte d'entrée sur un même chantier ?",
        reponse:
          "Oui, vous bénéficiez d'un interlocuteur unique et d'une harmonisation parfaite des coloris RAL.",
      },
    ],
  },
  {
    slug: "haute-vienne-87",
    code: "87",
    nom: "Haute-Vienne",
    preposition: "en Haute-Vienne",
    agenceId: "la-chatre",
    distanceNote: "Intervention directe de nos équipes de La Châtre sur tout le Limousin nord et Limoges.",
    villesCles: ["Limoges", "Saint-Junien", "Panazol", "Isle", "Bellac", "Saint-Yrieix-la-Perche"],
    specificitesTitre: "Agrandissement et menuiseries sur-mesure en Haute-Vienne",
    specificitesTexte:
      "De Bellac à Limoges et Panazol, AFD accompagne les propriétaires souhaitant gagner +20 à +40 m² avec une véranda 4 saisons ou valoriser leur entrée.",
    chantiers: [
      {
        titre: "Véranda salon ouverte sur jardin",
        commune: "Limoges / Panazol (87)",
        image: images.verandaInterieur,
        alt: "Salon véranda aluminium en Haute-Vienne",
      },
      {
        titre: "Carport aluminium toiture plate",
        commune: "Saint-Junien (87)",
        image: images.carportAlu,
        alt: "Carport aluminium moderne en Haute-Vienne",
      },
    ],
    faqLocale: [
      {
        question: "AFD intervient-il jusqu'à Limoges et Saint-Junien ?",
        reponse:
          "Oui, la Haute-Vienne (87) fait partie de nos 14 départements couverts en direct par nos poseurs salariés.",
      },
      {
        question: "Comment demander une étude 3D sur photo dans le 87 ?",
        reponse:
          "Prenez rendez-vous en ligne ou appelez notre agence de La Châtre au 02 54 48 41 80 pour planifier la venue gratuite d'un technicien-conseil.",
      },
      {
        question: "Fabriquez-vous aussi des portes d'entrée et volets pour la rénovation ?",
        reponse:
          "Oui, nous posons l'ensemble des menuiseries extérieures (fenêtres, portes, volets, portails et carports).",
      },
    ],
  },
  {
    slug: "allier-03",
    code: "03",
    nom: "Allier",
    preposition: "dans l'Allier",
    agenceId: "montlucon",
    distanceNote: "Présence directe avec notre showroom AFD à Montluçon (Z.I. Pasquis).",
    villesCles: ["Montluçon", "Domérat", "Vichy", "Cusset", "Moulins", "Commentry"],
    specificitesTitre: "Votre showroom AFD au cœur de l'Allier",
    specificitesTexte:
      "Notre agence de Montluçon vous permet de voir nos vérandas, pergolas et menuiseries grandeur nature et de bénéficier de tournées régulières vers Vichy et Moulins.",
    chantiers: [
      {
        titre: "Portail coulissant & clôture aluminium",
        commune: "Montluçon / Domérat (03)",
        image: images.portailAlu,
        alt: "Portail coulissant aluminium gris anthracite dans l'Allier",
      },
      {
        titre: "Pergola bioclimatique terrasse & piscine",
        commune: "Vichy / Bellerive-sur-Allier (03)",
        image: images.pergolaPoolHouse,
        alt: "Pergola bioclimatique avec éclairage LED installée dans l'Allier",
      },
    ],
    faqLocale: [
      {
        question: "Où se situe le showroom AFD dans l'Allier ?",
        reponse:
          "Nous vous accueillons Z.I. Pasquis – 48 Rue Jules Bournet à Montluçon (03100), joignable au 04 70 05 58 09.",
      },
      {
        question: "Couvrez-vous Vichy, Moulins et Commentry ?",
        reponse:
          "Oui, nos équipes salariées rattachées à Montluçon interviennent sur tout le département de l'Allier (03).",
      },
      {
        question: "Vos menuiseries sont-elles garanties sans sous-traitance ?",
        reponse:
          "Oui, de la fabrication à La Châtre jusqu'à la pose chez vous dans l'Allier, tout est réalisé en interne.",
      },
    ],
  },
  {
    slug: "puy-de-dome-63",
    code: "63",
    nom: "Puy-de-Dôme",
    preposition: "dans le Puy-de-Dôme",
    agenceId: "montlucon",
    distanceNote: "Rattaché à notre agence de Montluçon (03) avec suivi dédié sur le bassin clermontois.",
    villesCles: ["Clermont-Ferrand", "Riom", "Cournon-d'Auvergne", "Chamalières", "Issoire", "Thiers"],
    specificitesTitre: "Performance thermique adaptée aux hivers d'Auvergne",
    specificitesTexte:
      "Entre Clermont-Ferrand, Riom et les reliefs auvergnats, nos vérandas RE2020 et pergolas renforcées assurent étanchéité, tenue à la neige et confort d'été.",
    chantiers: [
      {
        titre: "Porte d'entrée aluminium isolante",
        commune: "Riom (63)",
        image: images.porteEntree,
        alt: "Porte d'entrée aluminium posée dans le Puy-de-Dôme",
      },
      {
        titre: "Véranda contemporaine ouverte sur terrasse",
        commune: "Cournon-d'Auvergne (63)",
        image: images.verandaInterieur,
        alt: "Véranda aluminium 4 saisons dans le Puy-de-Dôme",
      },
    ],
    faqLocale: [
      {
        question: "AFD pose-t-il sur Clermont-Ferrand, Riom et Issoire ?",
        reponse:
          "Oui, le Puy-de-Dôme (63) est couvert en direct par notre agence de Montluçon (04 70 05 58 09).",
      },
      {
        question: "Vos pergolas et vérandas tiennent-elles face au vent et à la neige ?",
        reponse:
          "Oui, nos structures sont dimensionnées pour les contraintes climatiques d'Auvergne.",
      },
      {
        question: "Proposez-vous des devis avec simulation 3D dans le 63 ?",
        reponse:
          "Oui, nos conseillers se déplacent gratuitement chez vous pour la prise de cotes et la maquette 3D sur photo.",
      },
    ],
  },
  {
    slug: "seine-et-marne-77",
    code: "77",
    nom: "Seine-et-Marne",
    preposition: "en Seine-et-Marne",
    agenceId: "courtry",
    distanceNote: "Agence & showroom AFD — Vérandas & Menuiseries (Courtry) sur place (77181).",
    villesCles: ["Courtry", "Chelles", "Meaux", "Lagny-sur-Marne", "Torcy", "Bussy-Saint-Georges"],
    specificitesTitre: "Showroom Paris-Est à Courtry et chantiers en 77",
    specificitesTexte:
      "À deux pas de Paris-Est, votre showroom de Courtry conçoit vos extensions toiture plate, vérandas verrières, fenêtres isolantes et portails motorisés.",
    chantiers: [
      {
        titre: "Baies coulissantes aluminium sur maison meulière/pierre",
        commune: "Chelles / Lagny-sur-Marne (77)",
        image: images.fenetresBaies,
        alt: "Rénovation de baies vitrées aluminium en Seine-et-Marne",
      },
      {
        titre: "Porte de garage sectionnelle motorisée",
        commune: "Bussy-Saint-Georges (77)",
        image: images.porteGarage,
        alt: "Porte de garage sectionnelle gris anthracite en Seine-et-Marne",
      },
    ],
    faqLocale: [
      {
        question: "Où visiter le showroom AFD en Seine-et-Marne ?",
        reponse:
          "Rendez-vous au 1 Rue du Poteau à Courtry (77181), ou appelez le 01 64 21 58 19.",
      },
      {
        question: "Accompagnez-vous les dossiers PLU parfois exigeants en Île-de-France ?",
        reponse:
          "Oui, nos conseillers vous accompagnent pour préparer votre déclaration préalable ou dossier mairie conforme au PLU local.",
      },
      {
        question: "Les poseurs interviennent-ils sur tout le 77 ?",
        reponse:
          "Oui, de Chelles et Meaux jusqu'au sud Seine-et-Marne, nos équipes salariées réalisent la pose sans sous-traitance.",
      },
    ],
  },
  {
    slug: "oise-60",
    code: "60",
    nom: "Oise",
    preposition: "dans l'Oise",
    agenceId: "courtry",
    distanceNote: "À proximité immédiate depuis notre showroom de Courtry (77).",
    villesCles: ["Senlis", "Chantilly", "Compiègne", "Creil", "Crépy-en-Valois", "Nanteuil-le-Haudouin"],
    specificitesTitre: "Menuiseries élégantes et extensions pour l'habitat de l'Oise",
    specificitesTexte:
      "De Senlis et Chantilly jusqu'à Compiègne, nous concevons des vérandas lumineuses et menuiseries sur-mesure respectueuses des façades de caractère.",
    chantiers: [
      {
        titre: "Véranda verrière et salon jardin",
        commune: "Senlis (60)",
        image: images.verandaInterieur,
        alt: "Véranda aluminium lumineuse posée dans l'Oise",
      },
      {
        titre: "Portail battant/coulissant aluminium sur muret",
        commune: "Chantilly (60)",
        image: images.portailAlu,
        alt: "Portail aluminium gris anthracite dans l'Oise",
      },
    ],
    faqLocale: [
      {
        question: "Quelle agence couvre Senlis, Chantilly et Compiègne ?",
        reponse:
          "Notre agence de Courtry (01 64 21 58 19) pilote toutes les visites techniques et poses dans l'Oise (60).",
      },
      {
        question: "Proposez-vous des solutions compatibles avec les zones ABF ?",
        reponse:
          "Oui, grâce à notre offre multi-matériaux (aluminium, bois, acier, PVC) et à nos profilés fins.",
      },
      {
        question: "Le circuit court fabricant s'applique-t-il aussi dans le 60 ?",
        reponse:
          "Oui, tous nos ouvrages sont fabriqués dans notre usine française de La Châtre et posés par nos propres salariés.",
      },
    ],
  },
  {
    slug: "aisne-02",
    code: "02",
    nom: "Aisne",
    preposition: "dans l'Aisne",
    agenceId: "courtry",
    distanceNote: "Couverture directe du sud et centre de l'Aisne depuis Courtry (77).",
    villesCles: ["Château-Thierry", "Soissons", "Villers-Cotterêts", "Laon", "Chauny", "Saint-Quentin"],
    specificitesTitre: "Isolation, sécurité et pièces à vivre dans l'Aisne",
    specificitesTexte:
      "À Château-Thierry, Soissons ou Villers-Cotterêts, remplacez vos anciennes ouvertures par des menuiseries RGE ou agrandissez votre maison sans déménager.",
    chantiers: [
      {
        titre: "Carport 1 véhicule toiture plate",
        commune: "Château-Thierry (02)",
        image: images.carportAlu,
        alt: "Carport aluminium moderne posé dans l'Aisne",
      },
      {
        titre: "Fenêtres & baies haute isolation",
        commune: "Soissons (02)",
        image: images.fenetresBaies,
        alt: "Fenêtres et baies vitrées aluminium posées dans l'Aisne",
      },
    ],
    faqLocale: [
      {
        question: "Intervenez-vous autour de Château-Thierry et Soissons ?",
        reponse:
          "Oui, l'Aisne (02) est directement rattachée à notre showroom AFD de Courtry (01 64 21 58 19).",
      },
      {
        question: "Puis-je obtenir une estimation gratuite à domicile ?",
        reponse:
          "Oui, un technicien-conseil se déplace gratuitement pour relever les mesures et réaliser une étude personnalisée.",
      },
      {
        question: "Vos menuiseries sont-elles posées par vos équipes ?",
        reponse:
          "Oui, AFD ne recourt pas à la sous-traitance pour la pose.",
      },
    ],
  },
  {
    slug: "aube-10",
    code: "10",
    nom: "Aube",
    preposition: "dans l'Aube",
    agenceId: "courtry",
    distanceNote: "Suivi commercial et pose organisés par notre agence de Courtry (77).",
    villesCles: ["Troyes", "Romilly-sur-Seine", "Nogent-sur-Seine", "Sainte-Savine", "La Chapelle-Saint-Luc", "Bar-sur-Aube"],
    specificitesTitre: "Vérandas, pergolas et fermetures sur-mesure dans l'Aube",
    specificitesTexte:
      "De Nogent-sur-Seine à l'agglomération troyenne, bénéficiez du direct usine AFD pour vos projets d'agrandissement, d'ombrage et de rénovation énergétique.",
    chantiers: [
      {
        titre: "Pergola bioclimatique avec éclairage LED",
        commune: "Troyes / Sainte-Savine (10)",
        image: images.pergolaPoolHouse,
        alt: "Pergola bioclimatique installée dans l'Aube",
      },
      {
        titre: "Porte d'entrée aluminium sécurisée",
        commune: "Romilly-sur-Seine (10)",
        image: images.porteEntree,
        alt: "Porte d'entrée aluminium installée dans l'Aube",
      },
    ],
    faqLocale: [
      {
        question: "AFD couvre-t-il Troyes et Romilly-sur-Seine ?",
        reponse:
          "Oui, notre agence de Courtry (01 64 21 58 19) couvre le département de l'Aube (10) en direct.",
      },
      {
        question: "Quels sont vos délais pour une étude de projet dans le 10 ?",
        reponse:
          "Nous vous recontactons sous 48 h ouvrées pour fixer une visite technique gratuite à votre domicile.",
      },
      {
        question: "Vos ouvrages disposent-ils des certifications RGE et Qualicoat ?",
        reponse:
          "Oui, nos fabrications et nos poses bénéficient des labels RGE, Qualibat, NF et Qualicoat.",
      },
    ],
  },
  {
    slug: "isere-38",
    code: "38",
    nom: "Isère",
    preposition: "en Isère",
    agenceId: "grenoble",
    distanceNote: "Showroom & pôle menuiserie-métallerie AFD sur place à Seyssinet-Pariset (38).",
    villesCles: ["Grenoble", "Seyssinet-Pariset", "Meylan", "Voiron", "Échirolles", "Bourgoin-Jallieu"],
    specificitesTitre: "Structures renforcées pour le climat alpin en Isère",
    specificitesTexte:
      "Implantée à Seyssinet-Pariset, notre agence grenobloise conçoit des vérandas 4 saisons et pergolas bioclimatiques dimensionnées pour les charges de neige et l'amplitude thermique alpine.",
    chantiers: [
      {
        titre: "Pergola bioclimatique & stores ZIP",
        commune: "Meylan (38)",
        image: images.pergolaPoolHouse,
        alt: "Pergola bioclimatique aluminium posée à Meylan en Isère",
      },
      {
        titre: "Brise-soleil orientables & volets roulants",
        commune: "Voiron / Échirolles (38)",
        image: images.voletsBso,
        alt: "Brise-soleil orientables et volets roulants posés en Isère",
      },
    ],
    faqLocale: [
      {
        question: "Où se trouve le showroom AFD près de Grenoble ?",
        reponse:
          "Au 8 rue Paul Valérien Perrin – Z.I. La Tuilerie, 38170 Seyssinet-Pariset (tél. : 04 76 15 31 17).",
      },
      {
        question: "Vos pergolas supportent-elles la neige en Isère ?",
        reponse:
          "Oui, nous renforçons nos sections aluminium en fonction de votre altitude et de votre zone climatique.",
      },
      {
        question: "Réalisez-vous aussi des ouvrages en acier ou verrières sur-mesure ?",
        reponse:
          "Oui, l'agence de Grenoble est également notre pôle historique en métallerie d'art et verrières acier.",
      },
    ],
  },
  {
    slug: "drome-26",
    code: "26",
    nom: "Drôme",
    preposition: "dans la Drôme",
    agenceId: "grenoble",
    distanceNote: "Desserte directe depuis notre agence de Seyssinet-Pariset / Grenoble (38).",
    villesCles: ["Valence", "Romans-sur-Isère", "Bourg-de-Péage", "Montélimar", "Crest", "Tain-l'Hermitage"],
    specificitesTitre: "Protection solaire et vie en terrasse dans la Drôme",
    specificitesTexte:
      "Face au fort ensoleillement et au vent de la vallée du Rhône, nos pergolas bioclimatiques, BSO anti-chaleur et vitrages à contrôle solaire préservent votre fraîcheur.",
    chantiers: [
      {
        titre: "BSO orientables anti-chaleur sur baies",
        commune: "Valence (26)",
        image: images.voletsBso,
        alt: "Brise-soleil orientables aluminium posés à Valence dans la Drôme",
      },
      {
        titre: "Pergola Pool House lames orientables",
        commune: "Romans-sur-Isère (26)",
        image: images.pergolaPoolHouse,
        alt: "Pergola bioclimatique Pool House dans la Drôme",
      },
    ],
    faqLocale: [
      {
        question: "AFD intervient-il à Valence et Romans-sur-Isère ?",
        reponse:
          "Oui, la Drôme (26) est couverte en direct par notre agence de Grenoble / Seyssinet-Pariset (04 76 15 31 17).",
      },
      {
        question: "Comment limiter la chaleur en été sous une véranda dans le 26 ?",
        reponse:
          "Nous combinons vitrages à contrôle solaire, toiture isolante et brise-soleil orientables ou stores extérieurs.",
      },
      {
        question: "Les pergolas résistent-elles aux rafales de vent ?",
        reponse:
          "Oui, avec ancrages dimensionnés, stores ZIP guidés dans les coulisses et capteurs vent automatisés.",
      },
    ],
  },
  {
    slug: "rhone-69",
    code: "69",
    nom: "Rhône",
    preposition: "dans le Rhône",
    agenceId: "grenoble",
    distanceNote: "Intervention sur l'agglomération lyonnaise et le Rhône depuis notre agence Rhône-Alpes (38).",
    villesCles: ["Lyon", "Villeurbanne", "Vénissieux", "Saint-Priest", "Villefranche-sur-Saône", "Écully"],
    specificitesTitre: "Confort d'été, acoustique et design sur-mesure dans le Rhône",
    specificitesTexte:
      "Dans le Grand Lyon et le Beaujolais, profitez d'ouvertures aluminium à isolation acoustique renforcée, de vérandas contemporaines et de fermetures motorisées.",
    chantiers: [
      {
        titre: "Porte de garage sectionnelle & carport assortis",
        commune: "Est lyonnais / Saint-Priest (69)",
        image: images.porteGarage,
        alt: "Porte de garage sectionnelle gris anthracite posée dans le Rhône",
      },
      {
        titre: "Extension véranda contemporaine toiture plate",
        commune: "Ouest lyonnais / Écully (69)",
        image: images.verandaInterieur,
        alt: "Véranda aluminium toiture plate installée dans le Rhône",
      },
    ],
    faqLocale: [
      {
        question: "AFD intervient-il à Lyon et dans tout le Rhône ?",
        reponse:
          "Oui, nos équipes salariées rattachées à notre agence de Grenoble (04 76 15 31 17) couvrent Lyon, le Grand Lyon et le département 69.",
      },
      {
        question: "Vos baies vitrées réduisent-elles les bruits urbains ?",
        reponse:
          "Oui, nos vitrages acoustiques asymétriques atténuent sensiblement les nuisances sonores tout en maximisant la lumière.",
      },
      {
        question: "Le devis et la visite technique sont-ils gratuits dans le 69 ?",
        reponse:
          "Oui, sans frais ni engagement.",
      },
    ],
  },
  {
    slug: "savoie-73",
    code: "73",
    nom: "Savoie",
    preposition: "en Savoie",
    agenceId: "grenoble",
    distanceNote: "Proximité directe de l'avant-pays savoyard et des vallées depuis Seyssinet-Pariset (38).",
    villesCles: ["Chambéry", "Aix-les-Bains", "Albertville", "La Motte-Servolex", "Saint-Jean-de-Maurienne", "Montmélian"],
    specificitesTitre: "Tenue neige, chalets et bassins alpins en Savoie",
    specificitesTexte:
      "Autour du lac du Bourget, de Chambéry et en zone de montagne, AFD dimensionne vérandas, pergolas, carports et menuiseries pour résister au froid et aux charges de neige.",
    chantiers: [
      {
        titre: "Carport aluminium renforcé toiture plate",
        commune: "Chambéry / La Motte-Servolex (73)",
        image: images.carportAlu,
        alt: "Carport aluminium posé en Savoie",
      },
      {
        titre: "Pergola bioclimatique terrasse lac & montagne",
        commune: "Aix-les-Bains (73)",
        image: images.pergolaPoolHouse,
        alt: "Pergola bioclimatique aluminium installée en Savoie",
      },
    ],
    faqLocale: [
      {
        question: "Intervenez-vous autour de Chambéry, Aix-les-Bains et Albertville ?",
        reponse:
          "Oui, la Savoie (73) fait partie des départements couverts en direct par notre agence de Grenoble / Seyssinet-Pariset (04 76 15 31 17).",
      },
      {
        question: "Vos menuiseries s'adaptent-elles à l'esthétique des chalets ?",
        reponse:
          "Oui, nous proposons l'aluminium texturé, le bois ou les finitions adaptées aux façades traditionnelles et alpines.",
      },
      {
        question: "Comment sont calculées les charges de neige sur vos vérandas et carports ?",
        reponse:
          "Notre Bureau d'Études interne applique les Eurocodes neige/vent correspondant précisément à la commune et à l'altitude de votre maison.",
      },
    ],
  },
] as const;

export function getDepartementBySlug(slug: string): DepartementSeo | undefined {
  return departementsSeo.find((d) => d.slug === slug);
}

export function getDepartementsByAgence(agenceId: AgenceId): readonly DepartementSeo[] {
  return departementsSeo.filter((d) => d.agenceId === agenceId);
}
