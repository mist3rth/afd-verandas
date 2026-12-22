export type PointFortIcon = "award" | "file-check" | "users" | "clock";

export type PointFortEldo = {
  icon: PointFortIcon;
  titre: string;
  detail: string;
};

export type AvisClient = {
  id: string;
  auteur: string;
  note: number;
  localisation: string;
  projet: string;
  agence: string;
  date: string;
  commentaire: string;
};

export type AvisMisEnAvant = {
  auteur: string;
  signataires: string;
  date: string;
  projet: string;
  note: number;
  commentaire: string;
};

export const eldoSynthesis = {
  surtitre: "Synthèse des avis Eldo",
  titre: "Ce que les clients apprécient",
  resume:
    "Les clients soulignent la qualité des produits et la propreté du chantier. Plusieurs avis mentionnent la précision et la clarté des devis, ainsi que le bon contact et les conseils du commercial. Des clients apprécient le travail soigneux et impeccable des équipes de pose, ainsi que le respect des délais.",
  pointsForts: [
    {
      icon: "award",
      titre: "Qualité & propreté du chantier",
      detail:
        "Matériaux durables et lieux laissés propres et rangés au départ des poseurs.",
    },
    {
      icon: "file-check",
      titre: "Devis clair & respecté",
      detail:
        "Chiffrage précis et détaillé, conforme à la facture finale sans surprise.",
    },
    {
      icon: "users",
      titre: "Conseil commercial",
      detail:
        "Bon contact, écoute technique et disponibilité tout au long du projet.",
    },
    {
      icon: "clock",
      titre: "Pose soignée & délais tenus",
      detail:
        "Travail impeccable réalisé par nos équipes salariées dans les délais annoncés.",
    },
  ] as readonly PointFortEldo[],
  avisMisEnAvant: {
    auteur: "Pascal",
    signataires: "Pascal et Sophie",
    date: "16/10/2026",
    projet: "Pose de fenêtres",
    note: 5,
    commentaire:
      "Très satisfait pour la pose de fenêtres. Équipes très professionnelles. Travail soigné, patron à l'écoute. Je recommande fortement.",
  } satisfies AvisMisEnAvant,
} as const;

/**
 * Ajoutez ici vos futurs avis vérifiés (Eldo ou Google) pour les afficher
 * automatiquement sous la synthèse « Ce que les clients apprécient ».
 */
export const avisClients: readonly AvisClient[] = [];
