import Link from "next/link";
import { Phone } from "lucide-react";
import { siege } from "@/content/agences";

export function UniverseSwitcher() {
  return (
    <div className="hidden border-b border-white/10 bg-[#0b0f17] text-slate-300 sm:block">
      <div className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs sm:px-[30px]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-2 font-bold text-white">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-brand"
            />
            <span>Concepteur &amp; Fabricant Français depuis 1993</span>
          </span>
          <span className="hidden lg:inline text-slate-300">
            Usine à La Châtre (36)
          </span>
          <span className="hidden xl:inline text-slate-400">
            Showrooms : La Châtre • Montluçon • Courtry • Grenoble
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={`tel:${siege.telephoneE164}`}
            className="inline-flex items-center gap-1.5 font-bold text-white transition-colors hover:text-slate-200"
          >
            <Phone className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{siege.telephone}</span>
          </a>

          <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
            |
          </span>

          <Link
            href="/#footer-sav"
            className="hidden text-slate-300 transition-colors hover:text-white sm:inline"
          >
            Espace SAV
          </Link>
        </div>
      </div>
    </div>
  );
}
