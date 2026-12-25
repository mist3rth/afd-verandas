"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logoAfd from "@/assets/images/logo-afd.png";
import { site } from "@/content/site";
import { isPathActive, scrollPageToTop } from "@/lib/utils";

export function Logo() {
  const pathname = usePathname();
  const onHome = isPathActive(pathname, "/");

  return (
    <Link
      href="/"
      scroll={true}
      onClick={(e) => {
        if (onHome) {
          e.preventDefault();
          scrollPageToTop();
        }
      }}
      className="inline-flex shrink-0 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      aria-label={`${site.name} — Retour à l'accueil`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-xs">
        <Image
          src={logoAfd}
          alt="Logo AFD"
          width={36}
          height={36}
          priority
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display text-[16px] font-extrabold tracking-tight text-white min-[400px]:text-lg">
          AFD HABITAT
        </span>
        <span className="hidden text-[11px] font-medium text-slate-300 sm:block">
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
