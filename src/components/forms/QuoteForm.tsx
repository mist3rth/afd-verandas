"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { PROJECT_SCALES, PROJECT_TYPES } from "@/lib/leads/schema";
import type { ZoneStatus } from "@/lib/leads/route-lead";
import { useAttribution } from "@/hooks/useAttribution";
import {
  submitQuoteAction,
  type QuoteFormState,
} from "@/app/demande-de-devis/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { FieldError, RequiredMark } from "./FormPrimitives";

const initialState: QuoteFormState = { status: "idle" };

const validProjects = new Set<string>(PROJECT_TYPES.map((p) => p.value));

const zoneStyles: Record<
  ZoneStatus,
  {
    cardClass: string;
    iconClass: string;
    Icon: typeof CheckCircle2;
  }
> = {
  VERTE: {
    cardClass: "border-emerald-600/35",
    iconClass: "text-emerald-700",
    Icon: CheckCircle2,
  },
  GRISE: {
    cardClass: "border-amber-500/45",
    iconClass: "text-amber-700",
    Icon: Clock,
  },
  HORS_ZONE: {
    cardClass: "border-brand/40",
    iconClass: "text-brand",
    Icon: AlertCircle,
  },
};

export function QuoteForm() {
  const searchParams = useSearchParams();
  const initialProjectParam = searchParams.get("projet") ?? "";
  const defaultProject = validProjects.has(initialProjectParam)
    ? initialProjectParam
    : "";

  const attribution = useAttribution();
  const [state, formAction, isPending] = useActionState(
    submitQuoteAction,
    initialState
  );
  const [values, setValues] = useState({
    prenom: "",
    nom: "",
    email: "",
    telephone: "",
    code_postal: "",
    ville: "",
    type_projet: defaultProject,
    ampleur_estimee: "",
    message: "",
  });
  const [consentChecked, setConsentChecked] = useState(false);
  const [startedAt] = useState(() => String(Date.now()));
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const updateField =
    (field: keyof typeof values) => (nextValue: string) => {
      setValues((prev) => ({ ...prev, [field]: nextValue }));
    };

  useEffect(() => {
    if (state.status === "error") {
      const firstErrorKey = Object.keys(state.fieldErrors)[0];
      if (firstErrorKey && formRef.current) {
        const el = formRef.current.querySelector<HTMLElement>(
          `#${firstErrorKey}, [name="${firstErrorKey}"]:not([type="hidden"])`
        );
        el?.focus();
      } else {
        statusRef.current?.focus();
      }
    } else if (state.status === "success") {
      statusRef.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    const zoneStyle = zoneStyles[state.zone];
    const ZoneIcon = zoneStyle.Icon;

    return (
      <Card
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className={`rounded-3xl bg-card focus-visible:outline-2 ${zoneStyle.cardClass}`}
      >
        <CardHeader>
          <div className={`flex items-center gap-3 ${zoneStyle.iconClass}`}>
            <ZoneIcon className="h-7 w-7 shrink-0" aria-hidden="true" />
            <CardTitle className="text-2xl text-ink">{state.title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-base text-ink leading-relaxed">{state.message}</p>
          <p className="text-xs text-muted">
            Environnement de démonstration AFD Habitat — routage territorial
            simulé en temps réel (aucun e-mail commercial envoyé).
          </p>
        </CardContent>
      </Card>
    );
  }

  const errors = state.status === "error" ? state.fieldErrors : {};

  return (
    <div className="min-w-0 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-9">
      <div className="mb-6">
        <h2 className="font-display text-xl font-extrabold text-ink">
          Décrivez votre projet
        </h2>
        <p className="mt-1 text-sm text-muted">
          Réponse rapide par l&apos;agence AFD de votre département.
        </p>
      </div>

      <form ref={formRef} action={formAction} noValidate className="space-y-5">
        {/* Champs cachés d'attribution & anti-spam */}
        <input type="hidden" name="utm_source" value={attribution.utm_source} />
        <input type="hidden" name="utm_medium" value={attribution.utm_medium} />
        <input type="hidden" name="utm_campaign" value={attribution.utm_campaign} />
        <input type="hidden" name="utm_content" value={attribution.utm_content} />
        <input type="hidden" name="referrer" value={attribution.referrer} />
        <input type="hidden" name="landing_page" value={attribution.landing_page} />
        <input type="hidden" name="started_at" value={startedAt} />

        {/* Honeypot */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Site web (ne pas remplir)</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {state.status === "error" ? (
          <div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2.5 rounded-xl border border-brand/30 bg-brand/5 p-3.5 text-sm font-medium text-brand"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{state.message}</span>
          </div>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <Label htmlFor="prenom">
              Prénom
              <RequiredMark />
            </Label>
            <Input
              id="prenom"
              name="prenom"
              autoComplete="given-name"
              placeholder="Votre prénom"
              required
              value={values.prenom}
              onChange={(e) => updateField("prenom")(e.target.value)}
              aria-invalid={Boolean(errors.prenom)}
              aria-describedby={errors.prenom ? "err-prenom" : undefined}
              className="mt-2 h-11 rounded-xl bg-surface/70"
            />
            <FieldError id="err-prenom" message={errors.prenom} />
          </div>

          <div className="min-w-0">
            <Label htmlFor="nom">
              Nom
              <RequiredMark />
            </Label>
            <Input
              id="nom"
              name="nom"
              autoComplete="family-name"
              placeholder="Votre nom"
              required
              value={values.nom}
              onChange={(e) => updateField("nom")(e.target.value)}
              aria-invalid={Boolean(errors.nom)}
              aria-describedby={errors.nom ? "err-nom" : undefined}
              className="mt-2 h-11 rounded-xl bg-surface/70"
            />
            <FieldError id="err-nom" message={errors.nom} />
          </div>

          <div className="min-w-0">
            <Label htmlFor="email">
              E-mail
              <RequiredMark />
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="nom@exemple.fr"
              required
              value={values.email}
              onChange={(e) => updateField("email")(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "err-email" : undefined}
              className="mt-2 h-11 rounded-xl bg-surface/70"
            />
            <FieldError id="err-email" message={errors.email} />
          </div>

          <div className="min-w-0">
            <Label htmlFor="telephone">
              Téléphone
              <RequiredMark />
            </Label>
            <Input
              id="telephone"
              name="telephone"
              type="tel"
              autoComplete="tel"
              placeholder="06 12 34 56 78"
              required
              value={values.telephone}
              onChange={(e) => updateField("telephone")(e.target.value)}
              aria-invalid={Boolean(errors.telephone)}
              aria-describedby={errors.telephone ? "err-telephone" : undefined}
              className="mt-2 h-11 rounded-xl bg-surface/70"
            />
            <FieldError id="err-telephone" message={errors.telephone} />
          </div>

          <div className="min-w-0">
            <Label htmlFor="code_postal">
              Code postal du projet
              <RequiredMark />
            </Label>
            <Input
              id="code_postal"
              name="code_postal"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={5}
              placeholder="36400"
              required
              value={values.code_postal}
              onChange={(e) => updateField("code_postal")(e.target.value)}
              aria-invalid={Boolean(errors.code_postal)}
              aria-describedby={errors.code_postal ? "err-cp" : undefined}
              className="mt-2 h-11 rounded-xl bg-surface/70"
            />
            <FieldError id="err-cp" message={errors.code_postal} />
          </div>

          <div className="min-w-0">
            <Label htmlFor="ville">
              Ville
              <RequiredMark />
            </Label>
            <Input
              id="ville"
              name="ville"
              autoComplete="address-level2"
              placeholder="Ex. : La Châtre"
              required
              value={values.ville}
              onChange={(e) => updateField("ville")(e.target.value)}
              aria-invalid={Boolean(errors.ville)}
              aria-describedby={errors.ville ? "err-ville" : undefined}
              className="mt-2 h-11 rounded-xl bg-surface/70"
            />
            <FieldError id="err-ville" message={errors.ville} />
          </div>

          <div className="min-w-0">
            <Label htmlFor="type_projet">
              Type de projet
              <RequiredMark />
            </Label>
            <CustomSelect
              id="type_projet"
              name="type_projet"
              options={PROJECT_TYPES}
              value={values.type_projet}
              onChange={updateField("type_projet")}
              placeholder="Choisir mon projet"
              ariaInvalid={Boolean(errors.type_projet)}
              ariaDescribedBy={errors.type_projet ? "err-projet" : undefined}
              className="mt-2"
            />
            <FieldError id="err-projet" message={errors.type_projet} />
          </div>

          <div className="min-w-0">
            <Label htmlFor="ampleur_estimee">
              Surface ou ampleur estimée
              <RequiredMark />
            </Label>
            <CustomSelect
              id="ampleur_estimee"
              name="ampleur_estimee"
              options={PROJECT_SCALES}
              value={values.ampleur_estimee}
              onChange={updateField("ampleur_estimee")}
              placeholder="Choisir l'ampleur estimée"
              ariaInvalid={Boolean(errors.ampleur_estimee)}
              ariaDescribedBy={
                errors.ampleur_estimee ? "err-ampleur" : undefined
              }
              className="mt-2"
            />
            <FieldError id="err-ampleur" message={errors.ampleur_estimee} />
          </div>
        </div>

        <div>
          <Label htmlFor="message">Précisions sur votre projet (facultatif)</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Dimensions approximatives, exposition, souhait d'ouverture ou délais..."
            value={values.message}
            onChange={(e) => updateField("message")(e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "err-message" : undefined}
            className="mt-2 min-h-[110px] rounded-xl bg-surface/70"
          />
          <FieldError id="err-message" message={errors.message} />
        </div>

        <div>
          <div className="flex items-start gap-3">
            <Checkbox
              id="consent_rgpd"
              checked={consentChecked}
              onCheckedChange={(val) => setConsentChecked(val === true)}
              aria-invalid={Boolean(errors.consent_rgpd)}
              aria-describedby={errors.consent_rgpd ? "err-rgpd" : undefined}
              className="cursor-pointer"
            />
            <input
              type="hidden"
              name="consent_rgpd"
              value={consentChecked ? "on" : ""}
            />
            <Label
              htmlFor="consent_rgpd"
              className="cursor-pointer text-sm font-normal leading-relaxed text-muted"
            >
              J&apos;accepte qu&apos;AFD utilise ces informations pour traiter ma
              demande de devis gratuit, conformément à la{" "}
              <Link
                href="/confidentialite/"
                className="font-semibold text-ink underline underline-offset-4 hover:text-brand"
              >
                politique de confidentialité
              </Link>
              .
              <RequiredMark />
            </Label>
          </div>
          <FieldError id="err-rgpd" message={errors.consent_rgpd} />
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          className="h-auto min-h-12 w-full rounded-xl px-4 py-3 text-sm font-bold sm:h-12 sm:px-6 sm:py-0 sm:text-base"
        >
          {isPending ? "Envoi en cours..." : "Recevoir mon devis gratuit"}
        </Button>
      </form>
    </div>
  );
}
