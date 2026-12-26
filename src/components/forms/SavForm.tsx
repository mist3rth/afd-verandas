"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Mail,
  Phone,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { agences, getAgenceBySlug, siege, type Agence } from "@/content/agences";
import { Button } from "@/components/ui/button";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const agenceOptions: readonly SelectOption[] = [
  ...agences.map((agence) => ({
    value: agence.id,
    label: `${agence.ville} (${agence.departements.map((d) => d.code).join(", ")})`,
  })),
  {
    value: "unknown",
    label: "Je ne sais pas — orienter via le siège (La Châtre 36)",
  },
];

const ouvrageOptions: readonly SelectOption[] = [
  { value: "Véranda / extension", label: "Véranda / extension 4 saisons" },
  { value: "Pergola bioclimatique", label: "Pergola bioclimatique / Pool House" },
  { value: "Fenêtres / baies vitrées", label: "Fenêtres & baies vitrées" },
  { value: "Porte d'entrée", label: "Porte d'entrée" },
  { value: "Volets / BSO / Store", label: "Volets, BSO ou store" },
  { value: "Portail / clôture", label: "Portail & clôture" },
  { value: "Porte de garage", label: "Porte de garage" },
  { value: "Carport / sas d'entrée", label: "Carport ou sas d'entrée" },
  { value: "Garde-corps / escalier", label: "Garde-corps ou escalier" },
  { value: "Autre ouvrage AFD", label: "Autre ouvrage AFD" },
];

const natureOptions: readonly SelectOption[] = [
  { value: "Réglage / ajustement", label: "Réglage d'ouvrant / ajustement" },
  {
    value: "Motorisation / télécommande",
    label: "Motorisation, capteur ou télécommande",
  },
  { value: "Étanchéité / joint", label: "Étanchéité, joint ou évacuation" },
  { value: "Vitrage / panneau", label: "Vitrage, toiture ou panneau" },
  { value: "Quincaillerie / serrure", label: "Quincaillerie, poignée ou serrure" },
  { value: "Pièce de rechange", label: "Commande de pièce d'origine" },
  { value: "Autre demande SAV", label: "Autre demande SAV" },
];

type FormErrors = Partial<
  Record<"nom" | "telephone" | "email" | "ville" | "description", string>
>;

type SubmittedSav = {
  agence: Agence;
  mailtoHref: string;
  ouvrage: string;
  nature: string;
};

function buildSavMailto(
  targetAgence: Agence,
  payload: {
    ouvrage: string;
    nature: string;
    annee: string;
    reference: string;
    nom: string;
    telephone: string;
    email: string;
    ville: string;
    description: string;
  }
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
    payload.reference ? `• Référence dossier / facture : ${payload.reference}` : null,
    "",
    "Coordonnées :",
    `• Nom & prénom : ${payload.nom}`,
    `• Téléphone : ${payload.telephone}`,
    `• E-mail : ${payload.email}`,
    `• Code postal & commune : ${payload.ville}`,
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

export function SavForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedSav | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const agenceId = String(formData.get("agence") ?? "la-chatre").trim();
    const ouvrage = String(formData.get("ouvrage") ?? "").trim();
    const nature = String(formData.get("nature") ?? "").trim();
    const annee = String(formData.get("annee") ?? "").trim();
    const reference = String(formData.get("reference") ?? "").trim();
    const nom = String(formData.get("nom") ?? "").trim();
    const telephone = String(formData.get("telephone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const ville = String(formData.get("ville") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();

    const nextErrors: FormErrors = {};
    if (nom.length < 2) {
      nextErrors.nom = "Merci d'indiquer votre nom et prénom.";
    }
    if (telephone.replace(/\D/g, "").length < 8) {
      nextErrors.telephone = "Merci d'indiquer un numéro de téléphone valide.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Merci d'indiquer une adresse e-mail valide.";
    }
    if (ville.length < 2) {
      nextErrors.ville = "Merci de préciser votre code postal et commune.";
    }
    if (description.length < 10) {
      nextErrors.description =
        "Merci de décrire brièvement le besoin ou l'anomalie constatée.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const targetAgence = getAgenceBySlug(agenceId) ?? siege;
    const mailtoHref = buildSavMailto(targetAgence, {
      ouvrage,
      nature,
      annee,
      reference,
      nom,
      telephone,
      email,
      ville,
      description,
    });

    setSubmitted({
      agence: targetAgence,
      mailtoHref,
      ouvrage,
      nature,
    });
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full min-w-0 flex-col justify-between rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8"
      >
        <div className="space-y-5">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
              Dossier SAV préparé
            </p>
            <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
              Transmettez votre demande à {submitted.agence.ville}
            </h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Votre fiche SAV ({submitted.ouvrage} — {submitted.nature}) est
              prête. Cliquez ci-dessous pour ouvrir votre messagerie et y
              joindre 2 à 3 photos de votre installation.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface-alt/70 p-4 text-sm text-ink">
            <p className="font-bold">{submitted.agence.nom}</p>
            <p className="mt-1 break-words text-muted">
              E-mail direct :{" "}
              <span className="font-semibold text-ink">
                {submitted.agence.email}
              </span>
            </p>
            <p className="mt-0.5 text-muted">
              Téléphone :{" "}
              <span className="font-semibold text-ink">
                {submitted.agence.telephone}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <Button asChild size="lg" className="w-full">
            <a href={submitted.mailtoHref}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span className="break-words">
                Envoyer ma demande SAV par e-mail ({submitted.agence.email})
              </span>
            </a>
          </Button>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button asChild variant="outline" size="lg" className="flex-1">
              <a href={`tel:${submitted.agence.telephoneE164}`}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Appeler le {submitted.agence.telephone}</span>
              </a>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="lg"
              onClick={() => setSubmitted(null)}
              className="sm:w-auto"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Modifier ma demande</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="min-w-0 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8"
    >
      <div className="space-y-1.5 border-b border-border pb-5">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand">
          Déclarer une intervention SAV
        </p>
        <h2 className="font-display text-[22px] leading-snug font-extrabold text-ink sm:text-2xl sm:leading-8">
          Décrivez votre besoin à nos techniciens
        </h2>
        <p className="text-sm text-muted">
          Votre demande est orientée directement vers le pôle technique de
          votre agence AFD, sans plateforme externe.
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="min-w-0 space-y-2 sm:col-span-2">
          <Label htmlFor="sav-agence">Agence de rattachement</Label>
          <CustomSelect
            id="sav-agence"
            name="agence"
            options={agenceOptions}
            defaultValue="la-chatre"
          />
        </div>

        <div className="min-w-0 space-y-2">
          <Label htmlFor="sav-ouvrage">Ouvrage concerné</Label>
          <CustomSelect
            id="sav-ouvrage"
            name="ouvrage"
            options={ouvrageOptions}
            defaultValue="Véranda / extension"
          />
        </div>

        <div className="min-w-0 space-y-2">
          <Label htmlFor="sav-nature">Nature de la demande</Label>
          <CustomSelect
            id="sav-nature"
            name="nature"
            options={natureOptions}
            defaultValue="Réglage / ajustement"
          />
        </div>

        <div className="min-w-0 space-y-2">
          <Label htmlFor="sav-annee">Année de pose (optionnel)</Label>
          <Input
            id="sav-annee"
            name="annee"
            type="text"
            inputMode="numeric"
            placeholder="Ex. : 2021"
          />
        </div>

        <div className="min-w-0 space-y-2">
          <Label htmlFor="sav-reference">
            Réf. dossier ou facture (optionnel)
          </Label>
          <Input
            id="sav-reference"
            name="reference"
            type="text"
            placeholder="Ex. : AFD-2021-0452"
          />
        </div>

        <div className="min-w-0 space-y-2">
          <Label htmlFor="sav-nom">Nom &amp; prénom *</Label>
          <Input
            id="sav-nom"
            name="nom"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.nom)}
            aria-describedby={errors.nom ? "sav-nom-error" : undefined}
            placeholder="Jean Dupont"
          />
          {errors.nom ? (
            <p id="sav-nom-error" className="text-xs font-medium text-brand">
              {errors.nom}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 space-y-2">
          <Label htmlFor="sav-telephone">Téléphone *</Label>
          <Input
            id="sav-telephone"
            name="telephone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.telephone)}
            aria-describedby={
              errors.telephone ? "sav-telephone-error" : undefined
            }
            placeholder="06 00 00 00 00"
          />
          {errors.telephone ? (
            <p
              id="sav-telephone-error"
              className="text-xs font-medium text-brand"
            >
              {errors.telephone}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 space-y-2">
          <Label htmlFor="sav-email">E-mail *</Label>
          <Input
            id="sav-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "sav-email-error" : undefined}
            placeholder="vous@exemple.fr"
          />
          {errors.email ? (
            <p id="sav-email-error" className="text-xs font-medium text-brand">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 space-y-2">
          <Label htmlFor="sav-ville">Code postal &amp; commune *</Label>
          <Input
            id="sav-ville"
            name="ville"
            type="text"
            autoComplete="postal-code"
            required
            aria-invalid={Boolean(errors.ville)}
            aria-describedby={errors.ville ? "sav-ville-error" : undefined}
            placeholder="36400 La Châtre"
          />
          {errors.ville ? (
            <p id="sav-ville-error" className="text-xs font-medium text-brand">
              {errors.ville}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 space-y-2 sm:col-span-2">
          <Label htmlFor="sav-description">Description du constat *</Label>
          <Textarea
            id="sav-description"
            name="description"
            rows={4}
            required
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "sav-description-error" : undefined
            }
            placeholder="Décrivez l'élément concerné (vantail, moteur, joint, télécommande...), les symptômes et vos disponibilités."
          />
          {errors.description ? (
            <p
              id="sav-description-error"
              className="text-xs font-medium text-brand"
            >
              {errors.description}
            </p>
          ) : (
            <p className="text-xs text-muted">
              Astuce : vous pourrez joindre 2 à 3 photos lors de l&apos;envoi de
              l&apos;e-mail pour accélérer l&apos;identification de la pièce.
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-2 text-xs text-muted">
          <ShieldCheck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <span>Suivi direct par nos équipes salariées AFD</span>
        </p>

        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <span>Préparer mon SAV</span>
        </Button>
      </div>
    </form>
  );
}
