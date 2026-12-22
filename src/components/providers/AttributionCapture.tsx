"use client";

import { useEffect } from "react";
import { readAttributionFromBrowser } from "@/lib/attribution";

export function AttributionCapture() {
  useEffect(() => {
    readAttributionFromBrowser();
  }, []);

  return null;
}
