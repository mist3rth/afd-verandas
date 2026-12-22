import type { AgenceId } from "@/content/agences";

export const GREEN_ZONES: Readonly<Record<string, AgenceId>> = {
  // La Châtre (36)
  "36": "la-chatre",
  "18": "la-chatre",
  "23": "la-chatre",
  "87": "la-chatre",
  // Montluçon (03)
  "03": "montlucon",
  "63": "montlucon",
  // Courtry (77)
  "77": "courtry",
  "60": "courtry",
  "02": "courtry",
  "10": "courtry",
  // Grenoble (38)
  "38": "grenoble",
  "26": "grenoble",
  "69": "grenoble",
  "73": "grenoble",
};

export const GREY_ZONES: ReadonlySet<string> = new Set([
  "45",
  "37",
  "86",
  "58",
  "42",
  "01",
  "74",
  "91",
  "93",
  "94",
  "95",
  "51",
]);

export const GREY_CLOSEST_AGENCE: Readonly<Record<string, AgenceId>> = {
  "45": "la-chatre",
  "37": "la-chatre",
  "86": "la-chatre",
  "58": "montlucon",
  "42": "grenoble",
  "01": "grenoble",
  "74": "grenoble",
  "91": "courtry",
  "93": "courtry",
  "94": "courtry",
  "95": "courtry",
  "51": "courtry",
};

export function extractDepartment(codePostal: string): string {
  const cp = codePostal.trim();
  if (cp.startsWith("97") || cp.startsWith("98")) {
    return cp.slice(0, 3);
  }
  if (cp.startsWith("20")) {
    const num = Number.parseInt(cp, 10);
    if (!Number.isNaN(num) && num >= 20200) return "2B";
    return "2A";
  }
  return cp.slice(0, 2);
}
