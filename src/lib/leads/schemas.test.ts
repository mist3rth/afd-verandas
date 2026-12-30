import { describe, expect, it } from "vitest";
import { siege } from "@/content/agences";
import { QuoteSchema } from "./schema";
import { buildSavMailto, SavSchema } from "./sav-schema";

describe("QuoteSchema", () => {
  const validQuote = {
    prenom: "Jean",
    nom: "Dupont",
    email: "jean.dupont@exemple.fr",
    telephone: "06 12 34 56 78",
    code_postal: "36400",
    ville: "La Châtre",
    type_projet: "veranda",
    ampleur_estimee: "15_35m2",
    message: "Extension de 25 m² côté jardin",
    consent_rgpd: true,
  };

  it("valide une demande de devis conforme", () => {
    const res = QuoteSchema.safeParse(validQuote);
    expect(res.success).toBe(true);
  });

  it("rejette un téléphone, code postal ou consentement RGPD invalide", () => {
    const res = QuoteSchema.safeParse({
      ...validQuote,
      telephone: "123",
      code_postal: "36",
      consent_rgpd: false,
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      const fields = new Set(res.error.issues.map((i) => i.path[0]));
      expect(fields.has("telephone")).toBe(true);
      expect(fields.has("code_postal")).toBe(true);
      expect(fields.has("consent_rgpd")).toBe(true);
    }
  });

  it("rejette les selects vides sans choix utilisateur", () => {
    const res = QuoteSchema.safeParse({
      ...validQuote,
      type_projet: "",
      ampleur_estimee: "",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      const fields = new Set(res.error.issues.map((i) => i.path[0]));
      expect(fields.has("type_projet")).toBe(true);
      expect(fields.has("ampleur_estimee")).toBe(true);
    }
  });
});

describe("SavSchema & buildSavMailto", () => {
  const validSav = {
    agence: "la-chatre",
    ouvrage: "Pergola bioclimatique",
    nature: "Motorisation / télécommande",
    annee: "2022",
    reference: "AFD-2022-104",
    nom: "Marie Martin",
    telephone: "06 98 76 54 32",
    email: "marie.martin@exemple.fr",
    ville: "36400 La Châtre",
    description: "Une lame ne s'incline plus complètement avec la télécommande.",
  };

  it("valide un dossier SAV complet", () => {
    const res = SavSchema.safeParse(validSav);
    expect(res.success).toBe(true);
  });

  it("rejette une description trop courte et un e-mail invalide", () => {
    const res = SavSchema.safeParse({
      ...validSav,
      email: "invalide",
      description: "Bloquée",
    });
    expect(res.success).toBe(false);
  });

  it("rejette les selects SAV vides sans choix utilisateur", () => {
    const res = SavSchema.safeParse({
      ...validSav,
      agence: "",
      ouvrage: "",
      nature: "",
    });
    expect(res.success).toBe(false);
    if (!res.success) {
      const fields = new Set(res.error.issues.map((i) => i.path[0]));
      expect(fields.has("agence")).toBe(true);
      expect(fields.has("ouvrage")).toBe(true);
      expect(fields.has("nature")).toBe(true);
    }
  });

  it("génère un lien mailto encodé avec les informations du dossier", () => {
    const href = buildSavMailto(siege, validSav);
    expect(href.startsWith(`mailto:${siege.email}?subject=`)).toBe(true);
    expect(decodeURIComponent(href)).toContain("Pergola bioclimatique");
    expect(decodeURIComponent(href)).toContain("AFD-2022-104");
  });
});
