import { getAgence, type AgenceId } from "@/content/agences";
import type { QuoteInput } from "./schema";
import {
  extractDepartment,
  GREEN_ZONES,
  GREY_CLOSEST_AGENCE,
  GREY_ZONES,
} from "./zones";

export type ZoneStatus = "VERTE" | "GRISE" | "HORS_ZONE";

export type LeadRoutingResult = {
  zone: ZoneStatus;
  departement: string;
  agenceId: AgenceId | null;
  tags: readonly string[];
  pushErp: boolean;
  replyTitle: string;
  replyMessage: string;
};

function isSmallJob(input: QuoteInput): boolean {
  if (input.ampleur_estimee === "1_2_menuiseries") return true;
  return (
    input.type_projet !== "veranda" &&
    input.type_projet !== "pergola" &&
    input.ampleur_estimee === "lt_15m2"
  );
}

export function routeLead(input: QuoteInput): LeadRoutingResult {
  const departement = extractDepartment(input.code_postal);
  const greenAgenceId = GREEN_ZONES[departement];

  if (greenAgenceId) {
    const agence = getAgence(greenAgenceId);
    return {
      zone: "VERTE",
      departement,
      agenceId: greenAgenceId,
      tags: ["ZONE_STATUT=VERTE", `AGENCE=${greenAgenceId}`],
      pushErp: true,
      replyTitle: "Votre demande a bien été transmise",
      replyMessage: `Votre projet dans le département ${departement} est pris en charge par notre agence ${agence.nom} (${agence.telephone}). Un technicien-conseil vous recontactera sous 48 h ouvrées pour planifier votre étude 3D gratuite.`,
    };
  }

  if (GREY_ZONES.has(departement)) {
    const closestId = GREY_CLOSEST_AGENCE[departement] ?? "la-chatre";
    const closest = getAgence(closestId);

    if (isSmallJob(input)) {
      return {
        zone: "GRISE",
        departement,
        agenceId: null,
        tags: ["ZONE_STATUT=GRISE", "[HORS ZONE - PETIT CHANTIER]"],
        pushErp: false,
        replyTitle: "Demande enregistrée — précision sur notre secteur",
        replyMessage: `Merci pour votre message. Pour des interventions ponctuelles dans le département ${departement}, nos équipes restent concentrées en priorité sur nos 14 départements d'ancrage afin de garantir la réactivité de notre SAV salarié.`,
      };
    }

    return {
      zone: "GRISE",
      departement,
      agenceId: closestId,
      tags: ["ZONE_STATUT=GRISE", "[ZONE GRISE - RENTABILITÉ À VALIDER]"],
      pushErp: true,
      replyTitle: "Votre projet est en cours d'étude de faisabilité",
      replyMessage: `Votre demande dans le département limitrophe ${departement} a été transmise au responsable de notre agence ${closest.nom} pour validation de secteur. Nous revenons vers vous très rapidement.`,
    };
  }

  if (input.ampleur_estimee === "gt_35m2") {
    return {
      zone: "HORS_ZONE",
      departement,
      agenceId: "la-chatre",
      tags: ["ZONE_STATUT=HORS_ZONE", "[EXCEPTIONNEL HORS ZONE]"],
      pushErp: true,
      replyTitle: "Projet transmis à notre siège de La Châtre",
      replyMessage: `Votre projet de grande envergure (département ${departement}) a été transmis pour étude exceptionnelle à notre siège de La Châtre (36).`,
    };
  }

  return {
    zone: "HORS_ZONE",
    departement,
    agenceId: null,
    tags: ["ZONE_STATUT=HORS_ZONE"],
    pushErp: false,
    replyTitle: "Merci pour votre intérêt envers AFD Habitat",
    replyMessage: `Votre commune (département ${departement}) se situe en dehors des 14 départements couverts directement par nos propres équipes salariées. Afin de garantir un suivi et un SAV de qualité, nous n'assurons pas la pose sur ce secteur.`,
  };
}
