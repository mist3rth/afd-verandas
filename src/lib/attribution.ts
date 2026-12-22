export type Attribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  referrer: string;
  landing_page: string;
};

export const ATTRIBUTION_STORAGE_KEY = "afd_attribution_v1";

export const EMPTY_ATTRIBUTION: Attribution = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
  referrer: "direct",
  landing_page: "/",
};

export function classifyReferrer(rawReferrer: string, currentHost: string): string {
  const trimmed = rawReferrer.trim();
  if (!trimmed) return "direct";
  try {
    const url = new URL(trimmed);
    const host = url.hostname.toLowerCase();
    if (currentHost && host === currentHost.toLowerCase()) {
      return "internal";
    }
    if (host.includes("google.")) return "google_seo";
    if (host.includes("bing.")) return "bing_seo";
    if (host.includes("duckduckgo.") || host.includes("qwant.") || host.includes("ecosia.")) {
      return "search_seo";
    }
    if (host.includes("facebook.") || host.includes("instagram.") || host.includes("linkedin.")) {
      return "social_organic";
    }
    if (host.includes("eldo.")) return "eldo";
    return host;
  } catch {
    return "direct";
  }
}

export function readAttributionFromBrowser(): Attribution {
  if (typeof window === "undefined") return EMPTY_ATTRIBUTION;

  try {
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (existingRaw) {
      const parsed = JSON.parse(existingRaw) as Partial<Attribution>;
      return {
        utm_source: parsed.utm_source ?? "",
        utm_medium: parsed.utm_medium ?? "",
        utm_campaign: parsed.utm_campaign ?? "",
        utm_content: parsed.utm_content ?? "",
        referrer: parsed.referrer ?? "direct",
        landing_page: parsed.landing_page ?? "/",
      };
    }
  } catch {
    // sessionStorage indisponible (navigation privée stricte)
  }

  const params = new URLSearchParams(window.location.search);
  const referrer = classifyReferrer(document.referrer, window.location.hostname);
  const data: Attribution = {
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
    utm_content: params.get("utm_content") ?? "",
    referrer: referrer === "internal" ? "direct" : referrer,
    landing_page: `${window.location.pathname}${window.location.search}`.slice(0, 200),
  };

  try {
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // silencieux
  }

  return data;
}
