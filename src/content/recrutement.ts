import type { StaticImageData } from "next/image";
import type { AgenceId } from "./agences";
import type { FaqItem } from "./faq";
import { images } from "./produits";

export type OffreEmploi = {
  slug: string;
  reference: string;
  titre: string;
  pole: string;
  contrat: string;
  tempsTravail: string;
  lieux: string;
  agencesIds: readonly AgenceId[];
  experience: string;
  priseDePoste: string;
  datePublicationIso: string;
  image: StaticImageData;
  imageAlt: string;
  accroche: string;
  pointsCles: readonly [string, string, string];
  presentation: readonly string[];
  missions: readonly string[];
  profil: readonly string[];
  avantagesPoste: readonly { titre: string; detail: string }[];
};

export const employeurPiliers = [
  {
    id: "zero-sous-traitance",
    icon: "users" as const,
    titre: "Zéro sous-traitance",
    detail:
      "Chez AFD, la pose est une fierté réalisée exclusivement en interne par nos équipes salariées en CDI.",
  },
  {
    id: "vehicules-outillage",
    icon: "truck" as const,
    titre: "Véhicules & outillage fournis",
    detail:
      "Camions équipés, outillage professionnel moderne et appui constant de notre usine et du Bureau d'Études.",
  },
  {
    id: "pme-solide",
    icon: "briefcase" as const,
    titre: "PME solide depuis 1993",
    detail:
      "~29,5 M€ de chiffre d'affaires, 165 salariés et des chantiers variés (vérandas, pergolas, métallerie).",
  },
] as const;

export const offresEmploi: readonly OffreEmploi[] = [
  {
    slug: "menuisier-poseur-experimente",
    reference: "AFD-POSE-01",
    titre: "Menuisier-Poseur expérimenté (H/F)",
    pole: "Pose & Chantier",
    contrat: "CDI · Temps plein",
    tempsTravail: "39 h hebdomadaires, chantiers régionaux",
    lieux: "La Châtre (36) · Montluçon (03) · Courtry (77) · Grenoble (38)",
    agencesIds: ["la-chatre", "montlucon", "courtry", "grenoble"],
    experience: "2 ans+ en pose de menuiseries ou vérandas",
    priseDePoste: "Dès que possible",
    datePublicationIso: "2026-12-01",
    image: images.poseEquipeSalariee,
    imageAlt:
      "Poseur salarié AFD ajustant avec précision une structure aluminium sur chantier",
    accroche:
      "Installez en binôme salarié nos vérandas 4 saisons, pergolas bioclimatiques, menuiseries aluminium et portails chez nos clients particuliers sans sous-traitance.",
    pointsCles: [
      "Fourgon équipé et outillage électroportatif professionnel fournis",
      "Chantiers de proximité autour de votre agence de rattachement",
      "Dossiers complets préparés par notre Bureau d'Études interne",
    ],
    presentation: [
      "Au sein de nos équipes de pose 100 % salariées, vous êtes le garant de la qualité finale qui fait la réputation d'AFD depuis 1993. Vous intervenez en binôme sur des projets sur-mesure fabriqués dans notre usine de La Châtre (36).",
      "Contrairement aux chantiers standardisés à la chaîne, chaque installation met en valeur votre savoir-faire technique : vérandas à rupture thermique RE2020, pergolas bioclimatiques Wallis & Outdoor, baies à galandage, portes d'entrée et portails motorisés.",
    ],
    missions: [
      "Préparer et contrôler le chargement complet de l'ouvrage et de la quincaillerie avant départ",
      "Réaliser la pose soignée (vérandas, pergolas, fenêtres, baies vitrées, volets, portails et garde-corps)",
      "Assurer les réglages mécaniques, l'étanchéité périphérique et la mise en service des motorisations",
      "Effectuer la réception de fin de chantier avec le client et veiller à la propreté irréprochable des lieux",
      "Rédiger le compte-rendu d'intervention en lien direct avec le responsable technique de votre agence",
    ],
    profil: [
      "Expérience confirmée en menuiserie aluminium/PVC/bois, fermeture du bâtiment ou pose de vérandas",
      "Sens du détail, soin apporté aux finitions intérieures/extérieures et respect des consignes de sécurité",
      "Bon relationnel client et esprit d'équipe pour travailler efficacement en binôme",
      "Permis B indispensable (BE apprécié pour la remorque ou la manutention)",
    ],
    avantagesPoste: [
      {
        titre: "Véhicule & outillage dédiés",
        detail:
          "Camion atelier équipé, équipements de protection et outillage renouvelé régulièrement.",
      },
      {
        titre: "Rayon d'action régional",
        detail:
          "Interventions autour de votre showroom (36, 03, 77 ou 38) pour préserver votre équilibre vie pro/perso.",
      },
      {
        titre: "Appui usine & Bureau d'Études",
        detail:
          "Plans de pose détaillés, pièces repérées en atelier et interlocuteur technique joignable à tout moment.",
      },
      {
        titre: "Stabilité CDI & évolution",
        detail:
          "Rémunération motivante selon expérience, paniers repas, mutuelle d'entreprise et perspectives vers chef d'équipe.",
      },
    ],
  },
  {
    slug: "serrurier-metallier",
    reference: "AFD-METAL-02",
    titre: "Serrurier-Métallier (H/F)",
    pole: "Atelier & Métallerie",
    contrat: "CDI · Temps plein",
    tempsTravail: "Temps plein en atelier et interventions ciblées",
    lieux: "La Châtre (36) · Grenoble / Seyssinet-Pariset (38)",
    agencesIds: ["la-chatre", "grenoble"],
    experience: "2 ans+ en métallerie acier / aluminium",
    priseDePoste: "Dès que possible",
    datePublicationIso: "2026-12-01",
    image: images.atelierSoudureAfd,
    imageAlt:
      "Technicien soudeur AFD assemblant une structure métallique sur-mesure en atelier",
    accroche:
      "Fabriquez et assemblez des escaliers sur-mesure, garde-corps, verrières atelier d'artiste, murs-rideaux et ouvrages de métallerie lourde en acier et aluminium.",
    pointsCles: [
      "Atelier équipé de postes TIG/MIG, découpe et centres d'usinage",
      "Pièces unitaires et architecturales à forte valeur ajoutée",
      "Projets Habitat, tertiaires, CHR et patrimoine (La Châtre ou Grenoble)",
    ],
    presentation: [
      "Rattaché à notre pôle Métallerie & Pro, vous donnez vie aux ouvrages les plus techniques conçus par notre Bureau d'Études : escaliers à limons acier ou alu, garde-corps tout vitré ou multi-matériaux, verrières monumentales et structures sur-mesure.",
      "Vous travaillez sur des pièces unitaires variées loin de la répétition industrielle, avec le plaisir de voir vos réalisations posées chez des particuliers exigeants, des restaurateurs ou des collectivités.",
    ],
    missions: [
      "Lire et interpréter les plans d'exécution et fiches de débit transmis par le Bureau d'Études",
      "Réaliser le traçage, le débit, le pliage, l'assemblage et la soudure (MIG/MAG/TIG) acier et aluminium",
      "Effectuer les meulages, ajustages et montages à blanc en atelier avant départ au thermolaquage",
      "Intégrer les tôles découpées au laser, quincailleries inox et sous-ensembles vitrés",
      "Participer ponctuellement à la pose d'ouvrages spécifiques sur chantier avec nos équipes",
    ],
    profil: [
      "Formation CAP/BAC Pro/BP Serrurerie-Métallerie ou Chaudronnerie avec expérience en atelier",
      "Maîtrise de la soudure acier et aluminium ainsi que de la lecture de plans techniques",
      "Rigueur dimensionnelle, autonomie au poste et goût du travail propre et soigné",
      "CACES / habilitation travail en hauteur appréciés lors des interventions sur site",
    ],
    avantagesPoste: [
      {
        titre: "Outil industriel complet",
        detail:
          "Postes ergonomiques, équipements de levage et pièces préparées avec traçabilité numérique.",
      },
      {
        titre: "Diversité architecturale",
        detail:
          "Escaliers, verrières d'art, terrasses CHR, décors métal : aucun chantier ne se ressemble.",
      },
      {
        titre: "Compagnonnage & transmission",
        detail:
          "Équipes stables où l'expérience des anciens accompagne la montée en compétence.",
      },
      {
        titre: "Package CDI complet",
        detail:
          "Salaire selon qualification, primes, mutuelle et perspective d'évolution en atelier ou chantier.",
      },
    ],
  },
  {
    slug: "technicien-chiffreur-bureau-etudes",
    reference: "AFD-BE-03",
    titre: "Technicien Chiffreur / Bureau d'Études (H/F)",
    pole: "Bureau d'Études",
    contrat: "CDI · Temps plein ou Alternance",
    tempsTravail: "Temps plein (ou rythme alternance BTS/Licence)",
    lieux: "La Châtre (36) · Grenoble (38)",
    agencesIds: ["la-chatre", "grenoble"],
    experience: "Débutant motivé (alternance) à profil confirmé",
    priseDePoste: "Dès que possible",
    datePublicationIso: "2026-12-01",
    image: images.etude3dBureau,
    imageAlt:
      "Technicien du Bureau d'Études AFD modélisant une véranda sur-mesure en 3D",
    accroche:
      "Réalisez les études techniques, intégrations 3D sur photo, notes de calcul et plans de fabrication numérique pour nos gammes Habitat et nos dossiers Pro.",
    pointsCles: [
      "Lien direct entre les commerciaux terrain, l'usine et les poseurs",
      "Maîtrise CAO/DAO, chiffrage technique et réglementation RE2020",
      "Ouvert aux profils expérimentés comme aux alternants rigoureux",
    ],
    presentation: [
      "Le Bureau d'Études est le cœur technique d'AFD. Vous transformez les relevés de cotes pris chez nos clients en projets 3D réalistes pour l'aide à la décision, puis en dossiers de fabrication complets pour nos centres d'usinage.",
      "Vous intervenez à la fois sur les vérandas 4 saisons, pergolas bioclimatiques et menuiseries Habitat, ainsi que sur les dossiers tertiaires et métallerie de l'agence de Grenoble ou du siège de La Châtre.",
    ],
    missions: [
      "Analyser les relevés techniques, contraintes architecturales et règles d'urbanisme (PLU, zones neige/vent)",
      "Établir les chiffrages détaillés, nomenclatures profilés/vitrages et devis techniques complets",
      "Concevoir les plans CAO/DAO 2D/3D et visuels d'intégration sur photo de la maison du client",
      "Générer les dossiers de fabrication et fiches d'usinage pour les ateliers de La Châtre",
      "Assurer le support technique auprès des conseillers commerciaux et des équipes de pose",
    ],
    profil: [
      "Formation BTS Enveloppe des Bâtiments, ERA, Conception de Produits Industriels ou Licence Pro",
      "À l'aise avec les logiciels de CAO/DAO, les outils de chiffrage menuiserie et la lecture de plans bâtiment",
      "Esprit d'analyse, précision mathématique et sens du service envers les équipes terrain",
      "Curiosité technique pour la thermique du bâtiment, l'aluminium et les normes de construction",
    ],
    avantagesPoste: [
      {
        titre: "Impact concret de A à Z",
        detail:
          "Suivez vos études jusqu'à leur usinage réel à quelques mètres du bureau ou sur chantier.",
      },
      {
        titre: "Formation aux logiciels métier",
        detail:
          "Accompagnement complet sur nos outils 3D, configurateurs Profils Systèmes et normes RE2020.",
      },
      {
        titre: "CDI ou Alternance tutorée",
        detail:
          "Parcours adapté selon votre expérience avec véritable mentorat technique en interne.",
      },
      {
        titre: "Cadre de travail moderne",
        detail:
          "Stations graphiques performantes et collaboration fluide avec des interlocuteurs identifiés.",
      },
    ],
  },
  {
    slug: "directeur-marketing-strategie-digitale-ai",
    reference: "AFD-DIR-AI-04",
    titre:
      "Directeur Marketing / Stratégie Digitale - Product AI Driven (H/F)",
    pole: "Direction & Digital AI",
    contrat: "CDI · Cadre / Hybride",
    tempsTravail: "Temps plein · Organisation hybride agile",
    lieux: "Siège La Châtre (36) · Courtry (77) · Grenoble (38) · Hybride",
    agencesIds: ["la-chatre", "courtry", "grenoble"],
    experience: "7 ans+ en stratégie digitale, produit web & workflows IA",
    priseDePoste: "Création de poste stratégique",
    datePublicationIso: "2026-12-01",
    image: images.recrutementDirecteurMarketing,
    imageAlt:
      "Directeur marketing et stratégie digitale travaillant sur la feuille de route produit et IA face à un showroom aluminium AFD",
    accroche:
      "Pilotez la transformation digitale, l'acquisition multi-bassins (Habitat & Pro) et la création d'outils produits propulsés par l'IA directement auprès de la présidence.",
    pointsCles: [
      "Création de poste rattachée directement à la direction générale",
      "Écosystème web SSG haute performance, SEO/GEO local & routage de leads",
      "Culture Product AI-Driven : automatisation, projection client & studio créatif augmenté",
    ],
    presentation: [
      "Création de poste née d'une conviction forte : un fabricant français indépendant fort de 165 salariés et de 30 ans de savoir-faire mérite une stratégie digitale et produit au niveau des meilleurs standards tech, sans dépendre d'agences externes lentes et génériques.",
      "Directement rattaché à la présidence, vous orchestrez la refonte et l'accélération de l'écosystème digital AFD : acquisition locale sur nos 14 départements, expérience produit sur le web, studio de contenus augmenté par l'IA et nouveaux outils d'aide à la vente pour nos 4 showrooms.",
    ],
    missions: [
      "Piloter la feuille de route Product & Growth : plateforme web Next.js SSG haute performance, parcours devis et conversion multi-gammes",
      "Déployer la stratégie d'acquisition omnicanale et SEO/GEO locale sur les 4 bassins (La Châtre, Montluçon, Courtry, Grenoble) et les fiches Google Business",
      "Concevoir et industrialiser des workflows Product AI-Driven : automatisation marketing, qualification intelligente des leads, aide à la projection 3D et production d'assets",
      "Structurer l'image de marque premium (brochures des 10 gammes, opérations AFDays, preuves sociales et pôle AFD Pro & Métallerie)",
      "Connecter l'attribution marketing au routage territorial des leads et aux retours terrain des conseillers en showroom",
      "Acculturer les équipes commerciales, bureau d'études et direction aux usages concrets et mesurables de l'IA appliquée au business",
    ],
    profil: [
      "Profil hybride rare entre Direction Marketing / Growth stratégique, Product Builder hands-on et maîtrise avancée des outils IA génératifs et agentiques",
      "Capacité à concevoir une architecture SEO/AEO/CRO exigeante tout en mettant les mains dans le produit, la donnée et le prototypage rapide",
      "Goût prononcé pour l'économie réelle, l'artisanat industriel français et les résultats mesurables (coût d'acquisition, leads qualifiés, chiffre d'affaires signé)",
      "Excellente culture design, éditoriale et technique web moderne (Next.js, analytics, CRM, automatisations)",
      "Leadership simple, direct et pragmatique : vous préférez livrer de la valeur concrète plutôt que multiplier les présentations",
    ],
    avantagesPoste: [
      {
        titre: "Création de poste à fort impact",
        detail:
          "Autonomie totale et ligne directe avec la présidence pour bâtir un pôle stratégique de zéro.",
      },
      {
        titre: "Terrain de jeu Product & IA réel",
        detail:
          "10 gammes produits, 4 showrooms, 14 départements, pôle Pro : un laboratoire idéal pour prouver l'efficacité AI-Driven.",
      },
      {
        titre: "Organisation hybride souple",
        detail:
          "Rythme hybride combinant télétravail productif et présence régulière entre le siège de La Châtre (36), Courtry (77) et Grenoble (38).",
      },
      {
        titre: "Package cadre attractif",
        detail:
          "Rémunération fixe + variable indexé sur la croissance générée, équipement tech complet et budget d'expérimentation outils IA.",
      },
    ],
  },
] as const;

export function getOffreBySlug(slug: string): OffreEmploi | undefined {
  return offresEmploi.find((offre) => offre.slug === slug);
}

export function buildCandidatureMailto(
  email: string,
  offre?: Pick<OffreEmploi, "titre" | "reference">
): string {
  const subject = offre
    ? `Candidature AFD - ${offre.titre} (Réf. ${offre.reference})`
    : "Candidature spontanée AFD - [Métier / Agence]";

  const body = offre
    ? [
        "Bonjour,",
        "",
        `Je vous adresse ma candidature pour le poste de ${offre.titre} (Réf. ${offre.reference}).`,
        "",
        "Agence / secteur souhaité (La Châtre 36, Montluçon 03, Courtry 77 ou Grenoble 38) :",
        "Téléphone :",
        "Disponibilité :",
        "",
        "Vous trouverez ci-joint mon CV ainsi que ma lettre de motivation.",
        "",
        "Cordialement,",
      ].join("\n")
    : [
        "Bonjour,",
        "",
        "Je souhaite vous adresser ma candidature spontanée pour rejoindre les équipes salariées d'AFD.",
        "",
        "Poste / métier visé :",
        "Agence / secteur souhaité (La Châtre 36, Montluçon 03, Courtry 77 ou Grenoble 38) :",
        "Téléphone :",
        "Disponibilité :",
        "",
        "Vous trouverez ci-joint mon CV ainsi que ma lettre de motivation.",
        "",
        "Cordialement,",
      ].join("\n");

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const recrutementEtapes = [
  {
    step: "1",
    titre: "Envoi du CV & lettre de motivation",
    detail:
      "Cliquez sur une offre ou candidatez spontanément par e-mail avec votre CV (PDF) et votre lettre de motivation en précisant votre secteur.",
  },
  {
    step: "2",
    titre: "Premier échange direct sous 72 h",
    detail:
      "Votre candidature est étudiée en interne par notre direction sans cabinet intermédiaire. Nous vous rappelons rapidement pour un premier échange.",
  },
  {
    step: "3",
    titre: "Rencontre en agence ou à l'usine",
    detail:
      "Visite de l'atelier de La Châtre (36) ou de votre showroom régional (03, 77, 38) pour découvrir les ouvrages, les outils et vos futurs collègues.",
  },
  {
    step: "4",
    titre: "Intégration accompagnée en équipe",
    detail:
      "Remise de votre matériel ou accès bureau, binômage terrain et accompagnement progressif sur nos méthodes qualité AFD.",
  },
] as const;

export const recrutementFaq: readonly FaqItem[] = [
  {
    question: "Comment postuler à une offre ou envoyer une candidature spontanée ?",
    reponse:
      "Ouvrez la fiche du poste qui vous intéresse puis cliquez sur « Postuler par e-mail (CV + LM) ». Votre messagerie s'ouvre avec l'adresse de la direction à La Châtre (lachatre@afd-verandas.com) et l'objet pré-rempli : il ne reste plus qu'à joindre votre CV (format PDF conseillé) et votre lettre de motivation.",
  },
  {
    question: "Les poseurs effectuent-ils de grands déplacements à la semaine ?",
    reponse:
      "Non. Chaque équipe est rattachée à l'une de nos 4 agences (La Châtre 36, Montluçon 03, Courtry 77 ou Grenoble 38) et intervient sur les départements de son bassin pour rentrer chez soi le soir.",
  },
  {
    question: "Recrutez-vous aussi des alternants ou des profils en reconversion motivés ?",
    reponse:
      "Oui, notamment au Bureau d'Études et dans nos équipes atelier/pose grâce au compagnonnage interne avec nos menuisiers et métalliers expérimentés. N'hésitez pas à préciser votre parcours dans votre lettre de motivation.",
  },
  {
    question: "Sous quel délai vais-je recevoir une réponse à ma candidature ?",
    reponse:
      "Toutes les candidatures arrivent directement auprès de la direction à La Châtre sans filtre de cabinet externe. Nous nous engageons à étudier chaque dossier complet (CV + lettre de motivation) et à vous répondre rapidement.",
  },
] as const;
