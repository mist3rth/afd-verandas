import { z } from "zod";
import type { Agence } from "@/content/agences";

export const SavSchema = z.object({
  agence: z.string().trim().min(1, "Merci de sélectionner votre agence."),
  ouvrage: z.string().trim().min(1, "Merci de préciser l'ouvrage concerné."),
  nature: z.string().trim().min(1, "Merci de préciser la nature de la demande."),
  annee: z.string().trim().max(20).optional().default(""),
  reference: z.string().trim().max(60).optional().default(""),
  nom: z
    .string()
    .trim()
    .min(2, "Merci d'indiquer votre nom et prénom."),
  telephone: z
    .string()
    .trim()
    .refine(
      (v) => v.replace(/\D/g, "").length >= 8,
      "Merci d'indiquer un numéro de téléphone valide."
    ),
  email: z
    .string()
    .trim()
    .email("Merci d'indiquer une adresse e-mail valide."),
  ville: z
    .string()
    .trim()
    .min(2, "Merci de préciser votre code postal et votre ville."),
  description: z
    .string()
    .trim()
    .min(10, "Merci de décrire brièvement le besoin ou l'anomalie constatée."),
});

export type SavInput = z.infer<typeof SavSchema>;

export function buildSavMailto(
  targetAgence: Agence,
  payload: Omit<SavInput, "agence">
): string {
  const subject = `[SAV AFD] ${payload.ouvrage} — ${payload.nature} (${payload.ville})`;
  const bodyLines = [
    "Bonjour l'équipe AFD,",
    "",
    "Je souhaite déclarer une demande de Service Après-Vente (SAV) :",
    "",
    `• Ouvrage concerné : ${payload.ouvrage}`,
    `• Nature de la demande : ${payload.nature}`,
    `• Agence ciblée : ${targetAgence.nom}`,
    payload.annee ? `• Année d'installation : ${payload.annee}` : null,
    payload.reference
      ? `• Référence dossier / facture : ${payload.reference}`
      : null,
    "",
    "Coordonnées :",
    `• Nom & prénom : ${payload.nom}`,
    `• Téléphone : ${payload.telephone}`,
    `• E-mail : ${payload.email}`,
    `• Code postal & ville : ${payload.ville}`,
    "",
    "Description du constat :",
    payload.description,
    "",
    "(Pensez à joindre 2 à 3 photos de votre ouvrage à cet e-mail pour accélérer le diagnostic.)",
  ].filter((line): line is string => line !== null);

  return `mailto:${targetAgence.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}
