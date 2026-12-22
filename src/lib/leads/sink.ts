import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import type { QuoteInput } from "./schema";
import type { LeadRoutingResult } from "./route-lead";

export type LeadRecord = {
  id: string;
  createdAt: string;
  input: QuoteInput;
  routing: LeadRoutingResult;
};

export interface LeadSink {
  send(lead: LeadRecord): Promise<void>;
}

/**
 * Implémentation locale de développement/pré-prod : écriture NDJSON dans data/leads.ndjson
 * (gitignoré) sans jamais exposer de données personnelles dans les logs console.
 */
export class FileLeadSink implements LeadSink {
  private readonly filePath: string;

  constructor(
    filePath: string = path.join(process.cwd(), "data", "leads.ndjson")
  ) {
    this.filePath = filePath;
  }

  async send(lead: LeadRecord): Promise<void> {
    await mkdir(path.dirname(this.filePath), { recursive: true });
    await appendFile(this.filePath, `${JSON.stringify(lead)}\n`, "utf8");

    console.info(
      `[AFD Lead Mock] id=${lead.id} zone=${lead.routing.zone} dept=${lead.routing.departement} agence=${lead.routing.agenceId ?? "aucune"} pushErp=${lead.routing.pushErp} tags=${lead.routing.tags.join(",")}`
    );
  }
}

export function createLeadRecord(
  input: QuoteInput,
  routing: LeadRoutingResult
): LeadRecord {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    input,
    routing,
  };
}

export const defaultLeadSink: LeadSink = new FileLeadSink();
