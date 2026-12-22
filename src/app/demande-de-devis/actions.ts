"use server";

import { QuoteSchema } from "@/lib/leads/schema";
import { routeLead } from "@/lib/leads/route-lead";
import { createLeadRecord, defaultLeadSink } from "@/lib/leads/sink";

export type QuoteFormState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      fieldErrors: Partial<Record<string, string>>;
    }
  | {
      status: "success";
      title: string;
      message: string;
      zone: "VERTE" | "GRISE" | "HORS_ZONE";
    };

function readString(formData: FormData, key: string): string {
  const val = formData.get(key);
  return typeof val === "string" ? val : "";
}

export async function submitQuoteAction(
  _prevState: QuoteFormState,
  formData: FormData
): Promise<QuoteFormState> {
  // Honeypot anti-spam
  if (readString(formData, "website").trim().length > 0) {
    return {
      status: "success",
      title: "Demande enregistrée",
      message: "Merci, votre demande a bien été prise en compte.",
      zone: "VERTE",
    };
  }

  // Délai minimal de saisie (< 1.2s = soumission automatisée probable)
  const startedAtRaw = Number.parseInt(readString(formData, "started_at"), 10);
  if (!Number.isNaN(startedAtRaw) && Date.now() - startedAtRaw < 1200) {
    return {
      status: "error",
      message: "Merci de patienter un instant avant d'envoyer votre demande.",
      fieldErrors: {},
    };
  }

  const rawPayload = {
    prenom: readString(formData, "prenom"),
    nom: readString(formData, "nom"),
    email: readString(formData, "email"),
    telephone: readString(formData, "telephone"),
    code_postal: readString(formData, "code_postal"),
    ville: readString(formData, "ville"),
    type_projet: readString(formData, "type_projet"),
    ampleur_estimee: readString(formData, "ampleur_estimee"),
    message: readString(formData, "message"),
    consent_rgpd: formData.get("consent_rgpd") === "on",
    utm_source: readString(formData, "utm_source"),
    utm_medium: readString(formData, "utm_medium"),
    utm_campaign: readString(formData, "utm_campaign"),
    utm_content: readString(formData, "utm_content"),
    referrer: readString(formData, "referrer") || "direct",
    landing_page: readString(formData, "landing_page") || "/",
  };

  const parsed = QuoteSchema.safeParse(rawPayload);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<string, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      status: "error",
      message: "Veuillez vérifier les champs indiqués ci-dessous.",
      fieldErrors,
    };
  }

  const routing = routeLead(parsed.data);
  const record = createLeadRecord(parsed.data, routing);

  try {
    await defaultLeadSink.send(record);
  } catch (err) {
    console.error("[AFD Lead Mock] Erreur d'écriture locale", err);
    return {
      status: "error",
      message:
        "Une erreur technique est survenue lors de l'enregistrement. Vous pouvez nous joindre directement par téléphone.",
      fieldErrors: {},
    };
  }

  return {
    status: "success",
    title: routing.replyTitle,
    message: routing.replyMessage,
    zone: routing.zone,
  };
}
