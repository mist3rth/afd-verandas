import type { StaticImageData } from "next/image";
import type { FaqItem } from "./faq";
import { images } from "./produits";
import type { ProjectType } from "@/lib/leads/schema";

export type MenuiserieBenefice = {
  icon: "thermometer" | "shield" | "sparkles" | "sun" | "lock" | "wrench";
  titre: string;
  detail: string;
};

export type MenuiserieConfig = {
  titre: string;
  detail: string;
};

export type MenuiseriePageData = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  breadcrumbLabel: string;
  bannerDescription: string;
  projectParam: ProjectType;
  image: StaticImageData;
  imageAlt: string;
  introTitle: string;
  introText: string;
  highlights: readonly [string, string, string];
  benefices: readonly [MenuiserieBenefice, MenuiserieBenefice, MenuiserieBenefice];
  configurationsTitle: string;
  configurations: readonly [MenuiserieConfig, MenuiserieConfig, MenuiserieConfig];
  faqTitle: string;
  faq: readonly FaqItem[];
  ctaTitle: string;
  ctaLabel: string;
};

export const menuiseriesPages = {
  "fenetres-baies-vitrees": {
    slug: "/fenetres-baies-vitrees/",
    metaTitle: "Fenêtres & baies vitrées sur-mesure (Alu, Bois, PVC, Acier)",
    metaDescription:
      "Remplacez vos fenêtres et baies coulissantes en direct fabricant : aluminium, bois, PVC ou acier, certifié RGE et Qualibat, posé par nos propres équipes salariées.",
    title: "Fenêtres & baies vitrées sur-mesure",
    breadcrumbLabel: "Fenêtres & Baies vitrées",
    bannerDescription:
      "Gagnez en isolation thermique et en luminosité grâce au circuit court fabricant, en aluminium, bois, PVC ou acier, posé par nos propres équipes salariées.",
    projectParam: "menuiseries",
    image: images.fenetresBaies,
    imageAlt:
      "Façade de maison en pierre rénovée équipée de grandes baies coulissantes et fenêtres aluminium gris anthracite",
    introTitle: "Clair de vitrage maximal et performance thermique RGE",
    introText:
      "En rénovation comme en construction neuve, nos fenêtres à ouvrant caché et baies coulissantes à levage réduisent vos déperditions d'énergie et vos nuisances sonores tout en apportant un apport solaire naturel optimal.",
    highlights: [
      "Multi-matériaux (Alu, Bois, PVC, Acier), aluminium sain et recyclable à 99 %",
      "Labels RGE, Qualibat, NF, Qualicoat / Qualimarine et gamme primée Satin Road®",
      "Pose soignée sans sous-traitance et SAV direct depuis nos 4 agences",
    ],
    benefices: [
      {
        icon: "thermometer",
        titre: "Isolation thermique & acoustique",
        detail:
          "Double ou triple vitrage à rupture totale de pont thermique pour supprimer l'effet paroi froide et alléger la facture de chauffage.",
      },
      {
        icon: "sun",
        titre: "Profilés fins, lumière maximale",
        detail:
          "Battement central réduit et seuils encastrables PMR pour ouvrir votre salon sur la terrasse ou le jardin.",
      },
      {
        icon: "wrench",
        titre: "Chantier propre & SAV local",
        detail:
          "Dépose totale ou rénovation sur dormant existant par nos poseurs salariés, avec suivi assuré en local.",
      },
    ],
    configurationsTitle: "Des ouvertures adaptées à chaque façade",
    configurations: [
      {
        titre: "Baies coulissantes & galandage",
        detail:
          "2, 3 ou 4 vantaux ou ouverture à galandage disparaissant dans la cloison pour effacer la limite dedans/dehors.",
      },
      {
        titre: "Fenêtres à frappe & oscillo-battantes",
        detail:
          "Ouvrant caché aluminium, charme du bois ou performance du PVC, avec choix de teintes RAL et bicoloration.",
      },
      {
        titre: "Châssis fixes & verrières d'atelier",
        detail:
          "Puits de lumière, fenêtres panoramiques et profilés fins esprit acier pour valoriser les pièces de vie.",
      },
    ],
    faqTitle: "Questions fréquentes sur nos fenêtres & baies",
    faq: [
      {
        question: "Vos fenêtres sont-elles éligibles aux aides à la rénovation énergétique ?",
        reponse:
          "Oui. AFD est certifié RGE et Qualibat : selon votre projet et la réglementation en vigueur, vos menuiseries isolantes (Uw jusqu'à 1,0 W/m²K) ouvrent droit à la TVA réduite à 5,5 %, à l'Éco-prêt à taux zéro (Éco-PTZ) et aux dispositifs d'aides à la rénovation, tout en répondant aux exigences RE2020 en construction neuve.",
      },
      {
        question: "Comment se déroule la pose en rénovation sur une maison habitée ?",
        reponse:
          "Nos propres équipes salariées protègent vos sols et meubles, assurent l'étanchéité à l'air et à l'eau pièce par pièce et repartent avec l'ensemble des gravats et anciennes menuiseries.",
      },
      {
        question: "Proposez-vous plusieurs matériaux en plus de l'aluminium ?",
        reponse:
          "Oui : nous concevons et installons des menuiseries en aluminium, bois, PVC et acier pour répondre aux contraintes esthétiques ou ABF de votre commune.",
      },
      {
        question: "Quelle différence entre une baie coulissante classique et une baie à galandage ?",
        reponse:
          "Sur une baie coulissante classique (jusqu'à 8 vantaux, 3 000 mm de hauteur et 250 kg par vantail), un vantail reste sur son rail. Sur une baie à galandage, les vantaux disparaissent intégralement dans l'épaisseur des cloisons pour un gain de place total et une ouverture jusqu'à 100 % sur l'extérieur.",
      },
      {
        question: "Faut-il privilégier une pose en rénovation ou en dépose totale ?",
        reponse:
          "La pose en rénovation sur dormant sain existant préserve vos finitions intérieures sans travaux de maçonnerie. La dépose totale consiste à retirer l'ancien cadre pour gagner un maximum de clair de vitrage et traiter l'isolation périphérique. Notre technicien vous conseille la meilleure option lors de la visite gratuite.",
      },
    ],
    ctaTitle: "Estimez le remplacement de vos fenêtres ou baies",
    ctaLabel: "Demander mon devis gratuit",
  },
  "portes-entree": {
    slug: "/portes-entree/",
    metaTitle: "Portes d'entrée aluminium Solabloc & Classique, blindées & intérieur",
    metaDescription:
      "Portes d'entrée aluminium Solabloc (ouvrant caché 80 mm) et Classique fabriquées à La Châtre (8 600 m²) : serrure 3 points clé A2P, vitrage CEKAL, portes blindées et d'intérieur AFD.",
    title: "Portes d'entrée, blindées & d'intérieur sur-mesure",
    breadcrumbLabel: "Portes d'entrée",
    bannerDescription:
      "Fabriquées dans notre usine de 8 600 m² à La Châtre (36), nos portes d'entrée aluminium Solabloc et Classique, portes blindées et portes d'intérieur conjuguent sécurité A2P et haute isolation.",
    projectParam: "menuiseries",
    image: images.porteEntreeHero,
    imageAlt:
      "Porte d'entrée aluminium gris anthracite à insert vitré courbe inox, bâton de maréchal et tierce vitrée dépolie sur façade en pierre",
    introTitle: "Gammes Solabloc & Classique fabriquées à La Châtre (36)",
    introText:
      "Fort de plus de 30 ans d'expérience et d'un site de production de 8 600 m² dans le Berry, AFD conçoit des portes d'entrée à profilé haute isolation de 70 mm, double vitrage feuilleté CEKAL et serrure 3 points à cylindre A2P qui sécurisent la maison en un seul claquement.",
    highlights: [
      "2 gammes aluminium : Solabloc à ouvrant caché (7 modèles) & Classique parclosée (10 modèles)",
      "Panneau isolant jusqu'à 80 mm (2 tôles alu 2 mm), vitrage CEKAL Argon & serrure 3 points clé A2P",
      "Portes blindées design, portes d'intérieur (bois, alu, acier, PVC) & portes techniques sur-mesure",
    ],
    benefices: [
      {
        icon: "lock",
        titre: "Serrure 3 points & cylindre A2P",
        detail:
          "Mise en sécurité en un claquement de porte, cylindre certifié A2P, paumelles invisibles (Solabloc) et Mode « Tranquillité » au quotidien.",
      },
      {
        icon: "thermometer",
        titre: "Profilé 70 mm & panneau 80 mm",
        detail:
          "Âme polyuréthane haute densité prise entre deux tôles aluminium de 2 mm, double vitrage Argon Warm Edge et seuil aluminium anodisé.",
      },
      {
        icon: "sparkles",
        titre: "9 coloris & 4 finitions déco",
        detail:
          "9 teintes extérieures standards (+ hors standard), intérieur Blanc ou Noir Basalt, décors Champagne, Inox brossé, Cuivre ou Noir brillant.",
      },
    ],
    configurationsTitle: "Deux gammes exclusives & configurations sur-mesure",
    configurations: [
      {
        titre: "Gamme Solabloc (ouvrant caché — 7 modèles)",
        detail:
          "Ligne contemporaine épurée à paumelles invisibles, panneau monobloc 80 mm et seuil aluminium anodisé.",
      },
      {
        titre: "Gamme Classique (parclosée — 10 modèles)",
        detail:
          "Vitrages opalisés jusqu'à 35 mm Argon Warm Edge et inserts décoratifs pour illuminer votre entrée.",
      },
      {
        titre: "Fermeture au claquement & Mode Tranquillité",
        detail:
          "Poignée encastrée ou bâton de maréchal, sortie sans clés en Mode Tranquillité et numéro de porte incrusté.",
      },
    ],
    faqTitle: "Questions fréquentes sur nos portes d'entrée",
    faq: [
      {
        question: "Quelles sont les dimensions possibles et peut-on ajouter une tierce ou une imposte ?",
        reponse:
          "Nos ouvrants couvrent une largeur de 700 à 1 050 mm sur la gamme Solabloc (700 à 1 000 mm sur la gamme Classique, avec passage pour 900 mm > 1 092 mm hors tout) et une hauteur de 2 000 à 2 200 mm. Selon la largeur de votre entrée, la porte peut être posée seule ou accompagnée d'une partie fixe, de deux parties fixes latérales et/ou d'une imposte.",
      },
      {
        question: "Quels coloris et finitions intérieures / extérieures proposez-vous ?",
        reponse:
          "Côté extérieur, vous disposez de 9 coloris standards (Noir Structural, Gris Anthracite, Gris Clair, Gris Terre d'Ombre, Terra Sable, Blanc Structural, Vert Mousse, Bleu Saphir, Rouge Pourpre) ainsi que de teintes hors standard sur demande. Côté intérieur, optez pour le blanc ou le Noir Basalt avec décors en Champagne, Inox brossé, Cuivre ou Noir brillant.",
      },
      {
        question: "Comment fonctionne le Mode « Tranquillité » et la fermeture au claquement ?",
        reponse:
          "Avec la poignée encastrée ou le bâton de maréchal extérieur, votre maison est mise en sécurité en un seul claquement de porte sur la serrure 3 points à cylindre A2P. Lorsque vous êtes chez vous, le Mode « Tranquillité » vous permet de sortir dans le jardin sans vos clés et de ne verrouiller que lorsque c'est réellement nécessaire.",
      },
      {
        question: "Quelle est la performance d'isolation thermique d'une porte aluminium AFD ?",
        reponse:
          "Les gammes Classique et Solabloc reposent sur un profilé haute isolation de 70 mm. Le panneau Solabloc intègre une âme en mousse polyuréthane haute densité de 80 mm entre deux tôles d'aluminium de 2 mm, complétée par un double vitrage feuilleté CEKAL (28 à 35 mm gaz Argon et Warm Edge) et un seuil aluminium anodisé.",
      },
      {
        question: "Combien de temps dure la pose et qui assure le SAV ?",
        reponse:
          "La dépose de l'ancienne porte, la pose étanche de votre nouvelle porte fabriquée à La Châtre et le réglage de la serrure 3 points A2P sont réalisés en une seule journée par nos poseurs salariés. Le SAV est assuré en direct par votre agence locale (La Châtre, Montluçon, Courtry ou Grenoble).",
      },
      {
        question: "Proposez-vous des portes blindées personnalisables ?",
        reponse:
          "Oui. Pour les clients recherchant un maximum de tranquillité, AFD propose une large gamme de portes blindées personnalisables loin du style austère d'autrefois : couleurs variées et mélange des matériaux apportent une vraie légèreté visuelle tout en offrant une protection renforcée.",
      },
      {
        question: "AFD installe-t-il aussi des portes d'intérieur ou des portes techniques ?",
        reponse:
          "Oui. Nous concevons des portes d'intérieur battantes, coulissantes, pivotantes ou pliantes en bois, aluminium, acier ou PVC, disponibles dans plusieurs coloris et dans toutes les dimensions, ainsi que des portes techniques sur-mesure.",
      },
    ],
    ctaTitle: "Configurez votre porte Solabloc ou Classique avec un conseiller",
    ctaLabel: "Demander mon devis gratuit",
  },
  "volets-bso": {
    slug: "/volets-bso/",
    metaTitle: "Volets, BSO & Stores intérieurs / extérieurs sur-mesure",
    metaDescription:
      "Volets roulants et battants aluminium, brise-soleil orientables (BSO), stores intérieurs (vénitien, bateau, plissé, enrouleur, japonais) et stores extérieurs (banne, projection, vertical) pour maison et véranda.",
    title: "Volets, brise-soleil (BSO) & stores sur-mesure",
    breadcrumbLabel: "Volets, BSO & Stores",
    bannerDescription:
      "Sécurisez vos ouvertures avec nos volets aluminium et apportez confort solaire, intimité et touche décorative grâce à nos BSO et stores intérieurs et extérieurs sur-mesure.",
    projectParam: "menuiseries",
    image: images.voletsBso,
    imageAlt:
      "Façade contemporaine équipée de brise-soleil orientables et volets roulants aluminium gris anthracite sur grandes baies vitrées",
    introTitle: "Sécurité, confort d'été, décoration et pilotage centralisé",
    introText:
      "Si les volets sécurisent durablement votre maison ou appartement, les stores d'intérieur, stores d'extérieur et brise-soleil orientables (BSO) maîtrisent l'ensoleillement, préservent votre intimité et subliment l'esthétique de chaque espace, jusqu'à votre véranda.",
    highlights: [
      "Volets roulants, battants et coulissants aluminium Taos® isolés (filaire, radio ou solaire)",
      "BSO orientables et stores extérieurs : banne, projection à l'italienne et vertical",
      "Stores intérieurs décoratifs (vénitien, bateau, plissé, enrouleur, japonais) & spécial véranda",
    ],
    benefices: [
      {
        icon: "sun",
        titre: "Jusqu'à -5 °C à l'intérieur en été",
        detail:
          "Les BSO filtrent les rayons directs du soleil tout en laissant circuler l'air et la lumière douce dans votre salon.",
      },
      {
        icon: "lock",
        titre: "Occultation & retard à l'effraction",
        detail:
          "Verrous automatiques anti-soulèvement sur nos volets roulants aluminium et simulation de présence programmable.",
      },
      {
        icon: "wrench",
        titre: "Pose solaire sans saignée intérieure",
        detail:
          "Idéal en rénovation : le volet roulant solaire s'installe proprement sans tirer d'alimentation électrique dans les murs.",
      },
    ],
    configurationsTitle: "Volets, BSO et stores adaptés à chaque ouverture",
    configurations: [
      {
        titre: "Brise-soleil orientables (BSO)",
        detail:
          "Lames Z ou ourlées orientables au degré près, idéales sur les grandes baies vitrées exposées sud ou ouest.",
      },
      {
        titre: "Volets roulants aluminium rénovation ou traditionnels",
        detail:
          "Coffre discret en façade, demi-linteau ou coffre tunnel invisible, avec lames isolées double paroi.",
      },
      {
        titre: "Volets battants aluminium isolés",
        detail:
          "Esthétique traditionnelle de maison de pays sans la corvée de peinture ni d'entretien du bois.",
      },
    ],
    faqTitle: "Questions fréquentes sur nos volets, BSO & stores",
    faq: [
      {
        question: "Quelle différence entre un volet roulant et un BSO ?",
        reponse:
          "Le volet roulant assure une occultation totale et une forte sécurité nocturne. Le BSO possède des lames orientables qui bloquent la chaleur du soleil en journée tout en conservant la vue sur le jardin et la luminosité.",
      },
      {
        question: "Les volets solaires fonctionnent-ils par temps couvert ou en hiver ?",
        reponse:
          "Oui. Le capteur photovoltaïque recharge la batterie avec la lumière du jour (même sans soleil direct) et offre plusieurs semaines d'autonomie.",
      },
      {
        question: "Peut-on motoriser ou centraliser plusieurs volets ensemble ?",
        reponse:
          "Oui, nous équipons vos volets et BSO d'une commande groupée ou d'une box domotique pilotable depuis votre smartphone.",
      },
      {
        question: "Les brise-soleil orientables (BSO) résistent-ils au vent fort ?",
        reponse:
          "Oui. Nos BSO sont guidés dans des coulisses aluminium latérales rigides et peuvent être couplés à un capteur vent (anémomètre) qui remonte automatiquement les lames en position de sécurité en cas de fortes rafales.",
      },
      {
        question: "Peut-on remplacer d'anciens volets manuels sans faire de saignée électrique ?",
        reponse:
          "Oui : la motorisation solaire autonome permet de motoriser et centraliser vos nouveaux volets roulants aluminium sans tirer aucun câble à l'intérieur et sans abîmer vos murs.",
      },
      {
        question: "Quels types de stores intérieurs et extérieurs propose AFD ?",
        reponse:
          "À l'intérieur, AFD installe des stores vénitiens, bateaux, plissés, à enrouleur, à bandes verticales et des panneaux japonais pour allier esthétique, intimité et protection solaire. À l'extérieur, nous posons des stores bannes, des stores à projection à l'italienne, des stores verticaux et des brise-soleil orientables (BSO) sur balcon, terrasse, véranda, façade ou jardin.",
      },
      {
        question: "Quelles solutions de protection solaire installer sur une véranda ?",
        reponse:
          "Votre véranda peut recevoir un volet roulant intégré (discret au quotidien et sécurisant lors de vos absences), un BSO automatisé en toiture ou sur façade vitrée, ainsi que des stores intérieurs de véranda sur-mesure personnalisables en taille, texture, couleur et motifs avec une centaine de combinaisons possibles.",
      },
      {
        question: "Quelles configurations et finitions proposez-vous pour les volets battants ou coulissants aluminium ?",
        reponse:
          "Notre gamme aluminium Taos® se décline en version battante ou coulissante (modèles pleins classiques ou à barres et écharpes, persiennés fixes, ajourés ou à lames orientables, formes cintrées et traverses modulables), avec option lames à rupture de pont thermique ou mousse isolante. Elle propose 4 palettes exclusives (Profils Colors®, Terra Cigala®, tons bois Maohé® et Éclats Métalliques®), des ferrures coordonnées et un laquage garanti 10 ans Qualicoat / QualiMarine®.",
      },
    ],
    ctaTitle: "Gagnez en confort thermique et sécurité dès cet été",
    ctaLabel: "Demander mon devis gratuit",
  },
  "portails-clotures": {
    slug: "/portails-clotures/",
    metaTitle: "Portails & clôtures sur-mesure SHAR-PEI® (Alu, Bois, Acier) | AFD",
    metaDescription:
      "Portails coulissants grandes dimensions ou battants et clôtures sur-mesure : gamme aluminium SHAR-PEI® (Profils Systèmes®), bois ou acier, 4 niveaux d'occultation, motorisation et pose AFD.",
    title: "Portails & clôtures sur-mesure",
    breadcrumbLabel: "Portails & Clôtures",
    bannerDescription:
      "Délimitez et valorisez votre propriété avec un ensemble coordonné portail, portillon et clôture sur-mesure (gamme aluminium SHAR-PEI® Profils Systèmes®, bois ou acier), motorisé et posé par nos salariés.",
    projectParam: "portail",
    image: images.portailClotureHero,
    imageAlt:
      "Portail aluminium bicolore gris anthracite et tons bois mixte plein et barreaudé avec portillon piéton coordonné devant une maison contemporaine",
    introTitle:
      "Gamme aluminium SHAR-PEI®, bois ou acier : des milliers de combinaisons",
    introText:
      "Élément d'architecture à part entière dès l'entrée de votre propriété, votre portail AFD se décline en aluminium laqué SHAR-PEI® (Profils Systèmes®), en bois ou en acier selon votre région, votre degré d'intimité souhaité et la géométrie de votre terrain.",
    highlights: [
      "4 degrés d'occultation : plein (lames droites ou inclinées), barreaudé, mixte ou tôles perforées",
      "Coulissant jusqu'aux très grandes largeurs ou battant 2 vantaux (motorisation à serrure ou autobloquante)",
      "Palettes Terra Cigala®, tons bois Maohé®, bicoloration et ensemble portillon & clôture assortis",
    ],
    benefices: [
      {
        icon: "shield",
        titre: "Matériau & forme adaptés à votre région",
        detail:
          "Nos conseillers vous orientent entre aluminium SHAR-PEI®, bois ou acier et parmi nos traverses hautes (droite, bombée, incurvée chapeau de gendarme ou creuse, en biais).",
      },
      {
        icon: "lock",
        titre: "Motorisation intégrée & interphone",
        detail:
          "Ouvrez et fermez sans sortir du véhicule : motorisation battante avec serrure ou autobloquante, coulissant grandes largeurs et interphone sur demande.",
      },
      {
        icon: "sparkles",
        titre: "Ensemble portail, portillon & clôture",
        detail:
          "Harmonisez parfaitement votre portail, vos travées de clôture et votre portillon piéton en construction neuve comme en rénovation.",
      },
    ],
    configurationsTitle: "Des fermetures adaptées à la géométrie de votre terrain",
    configurations: [
      {
        titre: "Portail coulissant sur rail ou autoportant",
        detail:
          "Privilégié pour les terrains de petite surface disposant d'un dégagement latéral suffisant, y compris en très grandes dimensions.",
      },
      {
        titre: "Portail battant 2 vantaux (égaux ou inégaux)",
        detail:
          "Idéal avec une zone de dégagement profonde, avec deux options de motorisation (avec serrure ou autobloquant).",
      },
      {
        titre: "Clôtures, brise-vue & portillons coordonnés",
        detail:
          "Délimitez durablement votre propriété avec des lames assorties au design, à la forme et au coloris de votre portail.",
      },
    ],
    faqTitle: "Questions fréquentes sur nos portails & clôtures",
    faq: [
      {
        question: "Faut-il une déclaration en mairie pour poser un portail ou une clôture ?",
        reponse:
          "Selon le Plan Local d'Urbanisme (PLU) de votre commune, une déclaration préalable peut être demandée. Nos conseillers vous accompagnent pour vérifier les règles locales.",
      },
      {
        question: "Que choisir entre un portail coulissant et un portail battant ?",
        reponse:
          "Un modèle à battants (2 vantaux, avec motorisation à serrure ou autobloquante) convient aux propriétés ayant une zone de dégagement assez profonde, ou ouvrant vers l'extérieur hors voie publique. La fermeture coulissante est privilégiée sur les terrains ayant un refoulement latéral suffisant et permet de très grandes dimensions.",
      },
      {
        question: "Quels matériaux, occultations et finitions de portails propose AFD ?",
        reponse:
          "Nos conseillers vous orientent entre l'aluminium laqué SHAR-PEI® (Profils Systèmes®), le bois et l'acier, avec 4 degrés d'occultation (plein lames droites ou inclinées, barreaudé ajouré, mixte soubassement plein/haut ajouré, tôles perforées géométriques) et traverses droite, bombée, incurvée ou en biais. Côté teintes : nuanciers Terra Cigala®, Profils Colors®, Éclats Métalliques®, tons bois Maohé® et bicoloration, avec poignée alu et bouchons laqués assortis.",
      },
      {
        question: "Peut-on équiper tous les portails d'une motorisation intégrée et d'un interphone ?",
        reponse:
          "Oui. Nous proposons des motorisations calibrées au poids et au matériau (dont deux systèmes sur battants : avec serrure ou autobloquant), une serrure encastrée, des gonds laqués et crapaudine réglable sur 3 plans pour un réglage précis, ainsi que l'interphone ou visiophone.",
      },
      {
        question: "La pose de la motorisation est-elle incluse ?",
        reponse:
          "Oui, nos équipes salariées assurent la pose mécanique du portail, le réglage de la motorisation et la mise en service des sécurités (photocellules, feu clignotant, interphone).",
      },
    ],
    ctaTitle: "Valorisez l'entrée de votre propriété avec un portail sur-mesure",
    ctaLabel: "Demander mon devis gratuit",
  },
  "portes-de-garage": {
    slug: "/portes-de-garage/",
    metaTitle: "Portes de garage sur-mesure — Sectionnelles, Enroulables, Battantes & Basculantes",
    metaDescription:
      "Portes de garage sur-mesure sectionnelles plafond ou latérales, enroulables, battantes (Alu, PVC, Bois) et basculantes. Personnalisation complète et pose salariée AFD.",
    title: "Portes de garage sur-mesure",
    breadcrumbLabel: "Portes de garage",
    bannerDescription:
      "Protégez vos véhicules, sécurisez votre habitation et gagnez en confort grâce à une porte de garage sur-mesure signée AFD, motorisable et 100 % personnalisable.",
    projectParam: "autre",
    image: images.porteGarage,
    imageAlt:
      "Porte de garage sectionnelle motorisée gris anthracite intégrée à une maison pavillonnaire moderne",
    introTitle: "Un investissement utile, durable et à votre image",
    introText:
      "Plus qu'un simple élément de décoration, votre porte de garage sécurise vos véhicules et votre habitation tout en optimisant votre confort quotidien. Sectionnelle, enroulable, battante ou basculante : chaque réalisation AFD s'adapte à votre espace intérieur et à vos envies de personnalisation.",
    highlights: [
      "Tous systèmes d'ouverture : sectionnelle, enroulable, battante ou basculante",
      "Personnalisation infinie : hublots inox, chatière, panneaux bicolores, portillon piéton",
      "Motorisation silencieuse anti-relevage et pose par nos propres équipes salariées",
    ],
    benefices: [
      {
        icon: "thermometer",
        titre: "Barrière thermique vers la maison",
        detail:
          "Panneaux isolés 40 mm et joints lèvres sur les 4 côtés pour limiter les déperditions entre le garage et les pièces habitables.",
      },
      {
        icon: "lock",
        titre: "Sécurité anti-effraction & anti-pincement",
        detail:
          "Verrouillage mécanique dans le rail moteur, détection automatique d'obstacle et protection anti-pince-doigts entre panneaux.",
      },
      {
        icon: "wrench",
        titre: "Harmonie façade & hublots",
        detail:
          "Teintes RAL assorties à votre portail et votre porte d'entrée, avec hublots vitrés en option pour un garage lumineux.",
      },
    ],
    configurationsTitle: "Qualité et originalité : tous nos modèles de portes de garage",
    configurations: [
      {
        titre: "Sectionnelle à refoulement plafond",
        detail:
          "La référence gain de place : les panneaux glissent le long du plafond et dégagent entièrement les murs latéraux.",
      },
      {
        titre: "Sectionnelle à refoulement latéral",
        detail:
          "Idéale si le plafond est encombré (tuyaux, poutres) : ouverture partielle piétonne rapide sans ouvrir toute la porte.",
      },
      {
        titre: "Enroulable aluminium compacte",
        detail:
          "Coffre discret au-dessus du linteau laissant le plafond 100 % libre pour vos rangements.",
      },
    ],
    faqTitle: "Questions fréquentes sur nos portes de garage",
    faq: [
      {
        question: "Peut-on intégrer un portillon piéton dans la porte de garage ?",
        reponse:
          "Oui, il est possible d'installer un portillon piéton intégré pour bénéficier d'un accès facile à votre garage à pied ou à vélo sans ouvrir toute la porte.",
      },
      {
        question: "Comment ouvrir le garage en cas de coupure de courant ?",
        reponse:
          "Chaque porte motorisée dispose d'un système de déverrouillage manuel intérieur (et extérieur par serrure si le garage n'a pas d'autre accès) ou d'une batterie de secours.",
      },
      {
        question: "Est-il possible d'harmoniser la couleur avec mon portail et mes fenêtres ?",
        reponse:
          "Oui, nous proposons les mêmes nuanciers RAL (comme le gris anthracite 7016) et textures afin d'unifier l'ensemble de votre façade.",
      },
      {
        question: "Quelle porte de garage choisir si mon garage donne sur la voie publique ?",
        reponse:
          "La porte sectionnelle (plafond ou latérale) et la porte enroulable sont idéales car leur ouverture s'effectue sans aucun débordement vers l'extérieur, en toute conformité avec la voie publique.",
      },
      {
        question: "Quelles personnalisations sont possibles sur une porte de garage AFD ?",
        reponse:
          "Nous réalisons sur simple demande des hublots avec ou sans contour inox, une chatière, des grilles de ventilation, des panneaux bicolores, des stickers, des motifs décoratifs ou même un logo.",
      },
    ],
    ctaTitle: "Remplacez votre porte de garage en toute sérénité",
    ctaLabel: "Demander mon devis gratuit",
  },
  "carports-sas-entree": {
    slug: "/carports-sas-entree/",
    metaTitle: "Carports aluminium & sas d'entrée sur-mesure",
    metaDescription:
      "Carports aluminium toiture plate pour 1 ou 2 véhicules et sas d'entrée vitrés sur-mesure. Fabrication française à La Châtre et pose salariée.",
    title: "Carports aluminium & sas d'entrée sur-mesure",
    breadcrumbLabel: "Carports & Sas d'entrée",
    bannerDescription:
      "Protégez durablement vos véhicules des intempéries et créez une entrée abritée, lumineuse et isolante pour votre maison.",
    projectParam: "carport",
    image: images.carportAlu,
    imageAlt:
      "Carport aluminium toiture plate gris anthracite pour un véhicule accolé à une maison moderne avec éclairage LED",
    introTitle: "Abri véhicules design ou sas coupe-vent thermique",
    introText:
      "Adossé à la façade ou autoporté dans la cour, le carport aluminium AFD protège voiture, camping-car ou deux-roues contre la grêle, le gel et les UV. Côté façade, nos sas d'entrée vitrés forment un véritable sas thermique coupe-vent.",
    highlights: [
      "Carports 1 ou 2 véhicules avec toiture plate isolée et évacuation intégrée",
      "Éclairage LED détecteur de mouvement et prise de recharge véhicule électrique possibles",
      "Sas d'entrée aluminium vitrés sur-mesure, posés par nos équipes salariées",
    ],
    benefices: [
      {
        icon: "shield",
        titre: "Protection 4 saisons sans garage fermé",
        detail:
          "Fini le pare-brise givré l'hiver et l'habitacle surchauffé l'été grâce à une toiture aluminium ou polycarbonate haute résistance.",
      },
      {
        icon: "thermometer",
        titre: "Sas d'entrée anti-courants d'air",
        detail:
          "Un sas vitré devant votre porte d'entrée crée un tampon thermique et un espace pratique pour vestes, chaussures et colis.",
      },
      {
        icon: "sparkles",
        titre: "Structure aluminium durable & évolutive",
        detail:
          "Profilés robustes thermolaqués Qualicoat, brise-vue latéraux ou coffre de rangement intégrables en option.",
      },
    ],
    configurationsTitle: "Des solutions sur-mesure pour votre cour ou façade",
    configurations: [
      {
        titre: "Carport simple ou double (1 à 2 voitures)",
        detail:
          "Adossé au pignon ou autoporté sur 4 poteaux, avec grande portée pour manœuvrer confortablement.",
      },
      {
        titre: "Carport grande hauteur camping-car",
        detail:
          "Hauteur sous toiture et largeur adaptées pour abriter votre véhicule de loisirs toute l'année.",
      },
      {
        titre: "Sas d'entrée & marquise vitrée",
        detail:
          "Sas fermé par porte aluminium et châssis vitrés pour abriter le perron et réduire les pertes de chaleur.",
      },
    ],
    faqTitle: "Questions fréquentes sur les carports & sas d'entrée",
    faq: [
      {
        question: "Quelle autorisation en mairie pour un carport ou un sas d'entrée ?",
        reponse:
          "Jusqu'à 20 m² d'emprise au sol, une déclaration préalable de travaux suffit généralement (40 m² possible en zone urbaine PLU pour un ouvrage adossé). Nous préparons les pièces techniques avec vous.",
      },
      {
        question: "Le carport résiste-t-il au vent fort et au poids de la neige ?",
        reponse:
          "Oui. La section de nos poteaux et poutres aluminium est calculée selon votre zone géographique, notamment pour nos secteurs alpins (Isère, Savoie).",
      },
      {
        question: "Peut-on fermer un côté du carport contre la pluie battante ?",
        reponse:
          "Oui, vous pouvez ajouter une paroi brise-vue à lames aluminium, un store ZIP ou un panneau vitré du côté exposé aux vents dominants.",
      },
    ],
    ctaTitle: "Protégez vos véhicules ou votre entrée avec du sur-mesure AFD",
    ctaLabel: "Demander mon devis gratuit",
  },
  "garde-corps-escaliers": {
    slug: "/garde-corps-escaliers/",
    metaTitle: "Escaliers & garde-corps sur-mesure (Verre, Inox, Alu, Câble) — AFD",
    metaDescription:
      "Fabrication sur-mesure d'escaliers intérieurs ou extérieurs et de garde-corps conformes aux normes (CCH art. R.134-59, NF P01-012) : acier, aluminium, bois, verre tout vitré, inox ou câble.",
    title: "Escaliers & garde-corps sur-mesure",
    breadcrumbLabel: "Escaliers & Garde-corps",
    bannerDescription:
      "Conception et fabrication sur-mesure d'escaliers intérieurs ou extérieurs et de garde-corps coordonnés : acier, aluminium, bois, inox, câble ou tout vitré sans armature apparente.",
    projectParam: "garde_corps",
    image: images.gardeCorpsVerreMezzanine,
    imageAlt:
      "Garde-corps contemporain en verre et structure noire sécurisant une mezzanine lumineuse",
    introTitle: "Escaliers sur-mesure & garde-corps : sécurisez et valorisez chaque niveau",
    introText:
      "De la fabrication complète de votre escalier intérieur ou d'accès extérieur jusqu'aux garde-corps de terrasse, balcon, mezzanine et fenêtre d'étage, AFD conçoit chaque ouvrage aux cotes exactes de votre habitation selon les normes françaises et européennes.",
    highlights: [
      "Fabrication d'escaliers sur-mesure : droits, quart ou double quart tournant, intérieurs et extérieurs",
      "6 matériaux au choix : tout vitré sans armature apparente, inox, aluminium, fer, câble ou bois",
      "Conforme au Code de la construction (art. R.134-59) et normes NF P01-012 / NF P01-013",
    ],
    benefices: [
      {
        icon: "shield",
        titre: "Sécurité enfants & conformité normative",
        detail:
          "Hauteur réglementaire, espacement anti-escalade et résistance mécanique étudiés pour prévenir les chutes et risques de défenestration.",
      },
      {
        icon: "sun",
        titre: "Vue dégagée tout vitré ou design sur-mesure",
        detail:
          "Bénéficiez d'une transparence maximale sans armature apparente ou accordez couleur et style à la façade de votre logement.",
      },
      {
        icon: "wrench",
        titre: "Pose intérieure & extérieure sans sous-traitance",
        detail:
          "Relevé de cotes précis à domicile et installation soignée sur dalle, muret, limon d'escalier ou tableau par nos équipes salariées.",
      },
    ],
    configurationsTitle: "Des solutions adaptées à chaque espace de votre logement",
    configurations: [
      {
        titre: "Garde-corps pour terrasse, balcon & mezzanine",
        detail:
          "Délimitez avec élégance votre terrasse en hauteur ou mezzanine tout en répondant aux obligations légales de sécurité.",
      },
      {
        titre: "Escaliers & garde-corps d'escalier intérieurs / extérieurs",
        detail:
          "Essentiels avec des enfants : rampe et garde-corps assortis sur-mesure à vos volées droites, tournantes ou quartiers.",
      },
      {
        titre: "Garde-corps de fenêtre & rez-de-chaussée dénivelé",
        detail:
          "Protège efficacement les ouvertures à l'étage ou en rez-de-jardin surélevé tout en préservant la vue vers l'extérieur.",
      },
    ],
    faqTitle: "Questions fréquentes sur nos escaliers & garde-corps",
    faq: [
      {
        question: "Dans quels cas la pose d'un garde-corps est-elle obligatoire ?",
        reponse:
          "Selon le Code de la construction et de l'habitation (art. R.134-59, ex-art. R.111-15) et les normes NF P01-012 / NF P01-013, un garde-corps conforme est exigé pour les fenêtres d'étage ou de rez-de-chaussée surélevé/dénivelé, les terrasses et balcons en hauteur, les escaliers et les mezzanines présentant un risque de chute.",
      },
      {
        question: "Quels matériaux propose AFD pour un garde-corps sur-mesure ?",
        reponse:
          "AFD réalise des garde-corps en inox, en aluminium, en fer, à câbles tendus, en bois ou tout vitré sans armature apparente. Nos conseillers vous orientent selon la surface à délimiter, la façade de votre logement et le rendu souhaité.",
      },
      {
        question: "Le garde-corps tout vitré sans armature apparente résiste-t-il en extérieur ?",
        reponse:
          "Oui. Nous utilisons du verre feuilleté trempé haute sécurité dimensionné pour résister aux chocs et aux intempéries tout en offrant une vue totalement dégagée sans dégrader l'esthétique extérieure.",
      },
      {
        question: "Fabriquez-vous l'escalier complet sur-mesure en plus du garde-corps ?",
        reponse:
          "Oui. AFD conçoit et fabrique des escaliers complets sur-mesure pour l'intérieur comme pour l'extérieur : volées droites, quart ou double quart tournant, limons en acier ou aluminium thermolaqué, marches en bois massif ou métal antidérapant, accompagnés de leur rampe et du garde-corps de trémie assortis.",
      },
      {
        question: "Peut-on personnaliser un garde-corps avec des motifs découpés sur métal ?",
        reponse:
          "Oui, nos garde-corps pleins ou panneaux de remplissage peuvent intégrer nos décors découpés au laser sur tôle aluminium ou acier dans le coloris de votre choix.",
      },
    ],
    ctaTitle: "Un projet d'escalier sur-mesure ou de garde-corps ? Étudions-le ensemble",
    ctaLabel: "Demander mon devis gratuit",
  },
  "decors-metal": {
    slug: "/decors-metal/",
    metaTitle: "Décors découpés sur métal — Portails, garde-corps & brise-vue AFD",
    metaDescription:
      "Personnalisez vos portails, garde-corps et brise-vue avec nos motifs découpés au laser sur tôle aluminium ou acier jusqu'à 4 mm (format max 1500x3000 mm) et coloris nuancier AFD.",
    title: "Décors découpés sur métal sur-mesure",
    breadcrumbLabel: "Décors sur métal",
    bannerDescription:
      "Des décors dans votre vie avec nos motifs sur métal : personnalisez votre portail, votre garde-corps ou votre brise-vue grâce à notre large choix de découpes laser et de coloris.",
    projectParam: "decors_metal",
    image: images.decorsMetalHero,
    imageAlt:
      "Garde-corps extérieur en métal thermolaqué gris anthracite à panneau décoratif végétal découpé au laser AFD sur terrasse contemporaine",
    introTitle: "Des décors dans votre vie avec nos motifs sur métal",
    introText:
      "Personnalisez vos menuiseries extérieures et ouvrages métalliques avec notre collection de décors découpés sur métal. Créez votre propre portail, garde-corps ou brise-vue et choisissez la teinte idéale parmi notre nuancier AFD.",
    highlights: [
      "Plus de 45 motifs décoratifs découpés au laser (végétaux, géométriques, contemporains…)",
      "Tôle aluminium ou acier jusqu'à 4 mm d'épaisseur et grand format jusqu'à 1500 × 3000 mm",
      "Large choix de coloris thermolaqués suivant le nuancier AFD pour portail, garde-corps et brise-vue",
    ],
    benefices: [
      {
        icon: "sparkles",
        titre: "Plus de 45 modèles au catalogue AFD",
        detail:
          "Motifs organiques, géométriques ou épurés (Uthred, Nooa, Oleg, Mikkel…) disponibles pour signer votre façade et votre jardin.",
      },
      {
        icon: "shield",
        titre: "Tôle aluminium ou acier jusqu'à 4 mm",
        detail:
          "Rigidité mécanique irréprochable et découpe nette haute précision jusqu'à 1500 × 3000 mm d'un seul tenant.",
      },
      {
        icon: "sun",
        titre: "Intimité sans assombrir votre terrasse",
        detail:
          "Les ajours laissent passer la lumière naturelle et l'air tout en filtrant efficacement le vis-à-vis et les coups de vent.",
      },
    ],
    configurationsTitle: "Plusieurs façons d'intégrer nos décors métalliques",
    configurations: [
      {
        titre: "Créez votre propre portail & portillon",
        detail:
          "Intégrez un panneau découpé sur un vantail plein, semi-ajouré ou coulissant en harmonie avec votre clôture.",
      },
      {
        titre: "Personnalisez votre garde-corps ou rampe",
        detail:
          "Sécurisez terrasse, balcon ou escalier avec un remplissage tôle découpée offrant sécurité anti-escalade et style unique.",
      },
      {
        titre: "Composez votre brise-vue & claustra sur-mesure",
        detail:
          "Délimitez votre jardin, abritez une pergola ou préservez l'intimité d'un carport grâce aux panneaux décoratifs grand format.",
      },
    ],
    faqTitle: "Questions fréquentes sur nos décors sur métal",
    faq: [
      {
        question: "Sur quels équipements peut-on poser les décors découpés sur métal ?",
        reponse:
          "Nos panneaux décoratifs découpés s'intègrent sur vos portails battants ou coulissants, portillons, travées de clôture, garde-corps, brise-vue de jardin, ainsi que sur les parois latérales de pergolas ou de carports.",
      },
      {
        question: "Quelles sont les dimensions et épaisseurs possibles ?",
        reponse:
          "Les découpes sont réalisées sur tôle aluminium ou acier jusqu'à 4 mm d'épaisseur, avec un format maximal d'un seul tenant de 1500 × 3000 mm.",
      },
      {
        question: "Comment consulter l'ensemble des motifs et choisir la couleur ?",
        reponse:
          "Plus de 45 motifs sont référencés dans le nuancier AFD (dont Uthred, Nooa, Oleg, Mikkel…). Nos conseillers vous présentent les échantillons réels et nuanciers RAL lors de votre visite gratuite à domicile ou en showroom.",
      },
      {
        question: "Les panneaux découpés résistent-ils à la rouille et aux UV ?",
        reponse:
          "Oui. Chaque tôle aluminium ou acier reçoit un traitement protecteur et un thermolaquage durable issu du nuancier AFD pour conserver son éclat extérieur sans entretien lourd.",
      },
    ],
    ctaTitle: "Créez votre portail, garde-corps ou brise-vue sur-mesure",
    ctaLabel: "Demander mon devis gratuit",
  },
} as const satisfies Record<string, MenuiseriePageData>;

export type MenuiserieSlug = keyof typeof menuiseriesPages;
