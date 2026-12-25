import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { siege } from "@/content/agences";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavMenu } from "./NavMenu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111622]/95 text-white backdrop-blur-md">
      <div className="flex h-18 w-full items-center justify-between gap-4 px-4 sm:px-[30px]">
        <Logo />
        <NavMenu />
        <div className="flex items-center gap-[10px] sm:gap-3">
          <Button asChild size="default" className="hidden sm:inline-flex">
            <Link href="/demande-de-devis/">
              <span>Demander mon devis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            size="icon"
            className="sm:hidden"
          >
            <a
              href={`tel:${siege.telephoneE164}`}
              aria-label={`Appeler AFD Habitat au ${siege.telephone}`}
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
