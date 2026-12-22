import { describe, expect, it } from "vitest";
import { routeLead } from "./route-lead";
import { extractDepartment } from "./zones";
import type { QuoteInput } from "./schema";

function makeInput(overrides: Partial<QuoteInput> = {}): QuoteInput {
  return {
    prenom: "Camille",
    nom: "Dupont",
    email: "camille@example.fr",
    telephone: "06 12 34 56 78",
    code_postal: "36400",
    ville: "La Châtre",
    type_projet: "veranda",
    ampleur_estimee: "15_35m2",
    message: "",
    consent_rgpd: true,
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    referrer: "direct",
    landing_page: "/",
    ...overrides,
  };
}

describe("extractDepartment", () => {
  it("extrait les départements standards, Corse et DOM", () => {
    expect(extractDepartment("36400")).toBe("36");
    expect(extractDepartment("03100")).toBe("03");
    expect(extractDepartment("20000")).toBe("2A");
    expect(extractDepartment("20200")).toBe("2B");
    expect(extractDepartment("97100")).toBe("971");
  });
});

describe("routeLead — 3 zones", () => {
  it("route les 14 départements verts vers les 4 agences", () => {
    expect(routeLead(makeInput({ code_postal: "18000" }))).toMatchObject({
      zone: "VERTE",
      agenceId: "la-chatre",
      pushErp: true,
    });
    expect(routeLead(makeInput({ code_postal: "63000" }))).toMatchObject({
      zone: "VERTE",
      agenceId: "montlucon",
      pushErp: true,
    });
    expect(routeLead(makeInput({ code_postal: "77181" }))).toMatchObject({
      zone: "VERTE",
      agenceId: "courtry",
      pushErp: true,
    });
    expect(routeLead(makeInput({ code_postal: "73000" }))).toMatchObject({
      zone: "VERTE",
      agenceId: "grenoble",
      pushErp: true,
    });
  });

  it("valide les gros projets en zone grise avec push ERP", () => {
    const res = routeLead(
      makeInput({
        code_postal: "45000",
        type_projet: "pergola",
        ampleur_estimee: "15_35m2",
      })
    );
    expect(res.zone).toBe("GRISE");
    expect(res.pushErp).toBe(true);
    expect(res.tags).toContain("[ZONE GRISE - RENTABILITÉ À VALIDER]");
  });

  it("filtre les petits chantiers en zone grise sans push ERP", () => {
    const res = routeLead(
      makeInput({
        code_postal: "45000",
        type_projet: "menuiseries",
        ampleur_estimee: "1_2_menuiseries",
      })
    );
    expect(res.zone).toBe("GRISE");
    expect(res.pushErp).toBe(false);
    expect(res.tags).toContain("[HORS ZONE - PETIT CHANTIER]");
  });

  it("refuse poliment le hors zone standard", () => {
    const res = routeLead(
      makeInput({
        code_postal: "33000",
        type_projet: "veranda",
        ampleur_estimee: "15_35m2",
      })
    );
    expect(res.zone).toBe("HORS_ZONE");
    expect(res.pushErp).toBe(false);
    expect(res.agenceId).toBeNull();
  });

  it("transmet au siège les projets hors zone > 35 m²", () => {
    const res = routeLead(
      makeInput({
        code_postal: "33000",
        type_projet: "veranda",
        ampleur_estimee: "gt_35m2",
      })
    );
    expect(res.zone).toBe("HORS_ZONE");
    expect(res.pushErp).toBe(true);
    expect(res.agenceId).toBe("la-chatre");
    expect(res.tags).toContain("[EXCEPTIONNEL HORS ZONE]");
  });
});
