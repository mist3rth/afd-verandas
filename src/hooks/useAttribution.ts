"use client";

import { useSyncExternalStore } from "react";
import {
  EMPTY_ATTRIBUTION,
  readAttributionFromBrowser,
  type Attribution,
} from "@/lib/attribution";

let cachedSnapshot: Attribution | null = null;

function subscribe(): () => void {
  return () => {};
}

function getSnapshot(): Attribution {
  if (!cachedSnapshot) {
    cachedSnapshot = readAttributionFromBrowser();
  }
  return cachedSnapshot;
}

function getServerSnapshot(): Attribution {
  return EMPTY_ATTRIBUTION;
}

export function useAttribution(): Attribution {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
