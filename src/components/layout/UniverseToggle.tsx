"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function UniverseToggle() {
  const pathname = usePathname();
  const isPro = pathname.startsWith("/pro");

  return (
    <nav
      aria-label="Sélecteur d'univers"
      className="inline-flex items-center rounded-md border border-white/15 bg-white/5 p-0.5"
    >
      <Link
        href="/"
        aria-current={!isPro ? "page" : undefined}
        className={cn(
          "rounded px-2.5 py-1 text-xs font-semibold transition-colors",
          !isPro ? "bg-brand text-white" : "text-slate-300 hover:text-white"
        )}
      >
        Particuliers
      </Link>
      <Link
        href="/pro/"
        aria-current={isPro ? "page" : undefined}
        className={cn(
          "rounded px-2.5 py-1 text-xs font-semibold transition-colors",
          isPro ? "bg-white text-ink" : "text-slate-300 hover:text-white"
        )}
      >
        Professionnels
      </Link>
    </nav>
  );
}
