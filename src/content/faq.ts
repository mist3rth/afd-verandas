export type FaqItem = { question: string; reponse: string };

export const faqGenerale: readonly FaqItem[] = [
  {
    question: "Faut-il un permis de construire pour une véranda ou une pergola ?",
    reponse:
      "Dans la majorité des cas, une déclaration préalable de travaux en mairie suffit jusqu'à 20 m² (jusqu'à 40 m² en zone urbaine couverte par un PLU). Nos conseillers préparent le dossier administratif avec vous.",
  },
  {
    question: "Qui réalise la pose ? Travaillez-vous avec des sous-traitants ?",
    reponse:
      "Aucune sous-traitance chez AFD : tous nos ouvrages sont fabriqués dans notre usine de La Châtre (36) et posés par nos propres équipes salariées.",
  },
  {
    question: "Le devis et la visite technique sont-ils gratuits ?",
    reponse:
      "Oui. La visite d'un technicien-conseil à domicile, la prise de cotes et l'intégration 3D sur photo de votre maison sont gratuites et sans engagement.",
  },
  {
    question: "Dans quels départements intervenez-vous ?",
    reponse:
      "Nos 4 agences couvrent 14 départements : Indre, Cher, Creuse, Haute-Vienne, Allier, Puy-de-Dôme, Seine-et-Marne, Oise, Aisne, Aube, Isère, Drôme, Rhône et Savoie.",
  },
] as const;

export const faqVerandas: readonly FaqItem[] = [
  {
    question: "Une véranda est-elle trop chaude en été et froide en hiver ?",
    reponse:
      "Nos profilés aluminium à rupture de pont thermique et nos vitrages à contrôle solaire limitent l'effet de serre l'été et les déperditions l'hiver. La véranda devient une vraie pièce à vivre toute l'année.",
  },
  {
    question: "Combien de temps dure la pose d'une véranda ?",
    reponse:
      "Après fabrication dans notre usine, la pose par nos équipes salariées dure en général de 3 à 5 jours selon la surface et la configuration.",
  },
  {
    question: "Quelle surface puis-je gagner ?",
    reponse:
      "La plupart de nos clients gagnent entre 20 et 40 m² : salon, cuisine ouverte sur le jardin, salle à manger ou bureau, sans déménager.",
  },
  {
    question: "Pouvez-vous remplacer une ancienne véranda ?",
    reponse:
      "Oui. Nous déposons l'ancienne structure et installons une véranda neuve aux performances thermiques actuelles.",
  },
  {
    question: "Quelle différence entre une véranda toiture plate et une véranda classique ?",
    reponse:
      "La véranda à toiture plate offre l'esthétique d'une extension contemporaine avec plafond plat, spots encastrés et puits de lumière vitré. La véranda classique ou verrière atelier privilégie une toiture en pente vitrée ou mixte pour un apport lumineux panoramique.",
  },
  {
    question: "Quelles garanties couvrent une véranda fabriquée et posée par AFD ?",
    reponse:
      "Nos vérandas bénéficient de la garantie décennale constructeur-poseur (structure, étanchéité et pose salariée), ainsi que de la certification Qualicoat sur le thermolaquage aluminium et d'un SAV direct piloté par nos 4 agences.",
  },
] as const;

export const faqPergolas: readonly FaqItem[] = [
  {
    question: "Une pergola bioclimatique résiste-t-elle au vent et à la neige ?",
    reponse:
      "Oui. Notre structure aluminium Wallis & Outdoor® (alliage 6060 et axes inox Ø 12 mm) supporte une charge de neige jusqu'à 90 kg/m² et est dimensionnée selon l'exposition au vent de votre région, plaine comme secteurs alpins (Isère, Savoie).",
  },
  {
    question: "Les lames orientables protègent-elles de la pluie ?",
    reponse:
      "Oui. Fermées, les lames forment une toiture étanche qui dirige l'eau dans le chéneau périphérique puis de façon invisible dans un poteau. Leur profil maintient l'étanchéité même lorsque vous rouvrez les lames après une averse : aucune goutte ne tombe sur votre table.",
  },
  {
    question: "Peut-on fermer les côtés de la pergola ?",
    reponse:
      "Oui, avec des stores ZIP verticaux (protection soleil, vent et vis-à-vis) ou des panneaux vitrés coulissants pour créer un véritable Pool House.",
  },
  {
    question: "Quelle déclaration en mairie pour une pergola ?",
    reponse:
      "Dans la majorité des projets particuliers, aucun permis de construire n'est requis : aucune formalité sous 5 m² (hors secteur ABF), et une simple déclaration préalable de 5 à 20 m² (et jusqu'à 40 m² pour une pergola adossée en zone urbaine couverte par un PLU). Au-delà, un permis de construire s'applique. Nous vérifions votre PLU et préparons le dossier complet.",
  },
  {
    question: "Quelle différence entre une pergola bioclimatique et une véranda ?",
    reponse:
      "La pergola bioclimatique est un espace extérieur évolutif qui protège du soleil, de la pluie et du vent grâce à ses lames orientables et fermetures latérales (stores ZIP, parois vitrées). La véranda est une véritable pièce de vie isolée thermiquement (RE2020) habitable toute l'année, même par grand froid.",
  },
  {
    question: "Quel délai prévoir entre la commande et l'installation de ma pergola ?",
    reponse:
      "Une fois l'étude technique validée et les éventuelles démarches en mairie acceptées, nos ateliers de La Châtre usinent votre pergola sur-mesure en quelques semaines, puis nos équipes salariées planifient la pose sur 1 à 3 jours selon la configuration et les accessoires.",
  },
] as const;
