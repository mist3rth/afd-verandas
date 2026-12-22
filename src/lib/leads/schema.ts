import { z } from "zod";

export const PROJECT_TYPES = [
  { value: "veranda", label: "Véranda / Extension 4 saisons" },
  { value: "pergola", label: "Pergola bioclimatique / Pool House" },
  { value: "menuiseries", label: "Fenêtres & baies coulissantes" },
  { value: "portail", label: "Portail & clôture" },
  { value: "carport", label: "Carport aluminium" },
  { value: "garde_corps", label: "Escaliers & garde-corps" },
  { value: "decors_metal", label: "Décors découpés sur métal (portail, garde-corps, brise-vue)" },
  { value: "autre", label: "Autre projet" },
] as const;

export const PROJECT_SCALES = [
  { value: "gt_35m2", label: "Grande surface (> 35 m²)" },
  { value: "15_35m2", label: "Surface moyenne (15 à 35 m²)" },
  { value: "lt_15m2", label: "Petite surface (< 15 m²)" },
  { value: "3plus_menuiseries", label: "3 menuiseries ou plus" },
  { value: "1_2_menuiseries", label: "1 à 2 menuiseries (porte ou fenêtres)" },
  { value: "non_precise", label: "À définir lors de la visite technique" },
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number]["value"];
export type ProjectScale = (typeof PROJECT_SCALES)[number]["value"];

const projectTypeValues = PROJECT_TYPES.map((p) => p.value) as [
  ProjectType,
  ...ProjectType[],
];
const projectScaleValues = PROJECT_SCALES.map((s) => s.value) as [
  ProjectScale,
  ...ProjectScale[],
];

export const QuoteSchema = z.object({
  prenom: z.string().trim().min(2, "Veuillez indiquer votre prénom."),
  nom: z.string().trim().min(2, "Veuillez indiquer votre nom."),
  email: z.string().trim().email("Veuillez saisir une adresse e-mail valide."),
  telephone: z
    .string()
    .trim()
    .regex(
      /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/,
      "Veuillez saisir un numéro de téléphone français valide."
    ),
  code_postal: z
    .string()
    .trim()
    .regex(/^\d{5}$/, "Veuillez saisir un code postal à 5 chiffres."),
  ville: z.string().trim().min(2, "Veuillez indiquer votre commune."),
  type_projet: z.enum(projectTypeValues, {
    message: "Veuillez sélectionner un type de projet.",
  }),
  ampleur_estimee: z.enum(projectScaleValues, {
    message: "Veuillez indiquer l'ampleur estimée du projet.",
  }),
  message: z
    .string()
    .trim()
    .max(2000, "Votre message ne doit pas dépasser 2000 caractères.")
    .optional()
    .default(""),
  consent_rgpd: z.literal(true, {
    message: "Veuillez accepter le traitement de vos données pour recevoir votre devis.",
  }),
  utm_source: z.string().trim().max(120).optional().default(""),
  utm_medium: z.string().trim().max(120).optional().default(""),
  utm_campaign: z.string().trim().max(120).optional().default(""),
  utm_content: z.string().trim().max(120).optional().default(""),
  referrer: z.string().trim().max(200).optional().default("direct"),
  landing_page: z.string().trim().max(200).optional().default("/"),
});

export type QuoteInput = z.infer<typeof QuoteSchema>;
