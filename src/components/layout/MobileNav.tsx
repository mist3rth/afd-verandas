"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Home, Menu } from "lucide-react";
import { useState } from "react";
import { menuiseriesSubItems } from "@/content/site";
import { cn, isPathActive, scrollPageToTop } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function mobileLinkClass(active: boolean, base: string): string {
  return cn(
    base,
    active ? "bg-brand/10 text-brand font-bold" : "hover:bg-surface-alt"
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuiseriesOpen, setMenuiseriesOpen] = useState(false);

  const isMenuiseriesActive = menuiseriesSubItems.some((item) =>
    isPathActive(pathname, item.href)
  );

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setMenuiseriesOpen(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-white lg:hidden"
          aria-label="Ouvrir le menu de navigation"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto">
        <SheetTitle className="sr-only">Menu de navigation</SheetTitle>
        <nav aria-label="Menu mobile" className="flex flex-col gap-1.5">
          <SheetClose asChild>
            <Link
              href="/"
              scroll={true}
              aria-current={isPathActive(pathname, "/") ? "page" : undefined}
              onClick={(e) => {
                if (isPathActive(pathname, "/")) {
                  e.preventDefault();
                  scrollPageToTop();
                }
              }}
              className={mobileLinkClass(
                isPathActive(pathname, "/"),
                "inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-base font-bold text-ink"
              )}
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Accueil</span>
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              href="/pergolas/"
              aria-current={isPathActive(pathname, "/pergolas/") ? "page" : undefined}
              className={mobileLinkClass(
                isPathActive(pathname, "/pergolas/"),
                "rounded-lg px-3 py-2.5 text-base font-bold text-ink"
              )}
            >
              Pergolas
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              href="/verandas/"
              aria-current={isPathActive(pathname, "/verandas/") ? "page" : undefined}
              className={mobileLinkClass(
                isPathActive(pathname, "/verandas/"),
                "rounded-lg px-3 py-2.5 text-base font-bold text-ink"
              )}
            >
              Vérandas
            </Link>
          </SheetClose>

          <div className="my-0.5">
            <button
              type="button"
              aria-expanded={menuiseriesOpen}
              aria-controls="mobile-menuiseries-submenu"
              onClick={() => setMenuiseriesOpen((prev) => !prev)}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                isMenuiseriesActive || menuiseriesOpen
                  ? "bg-brand/10 text-brand"
                  : "text-ink hover:bg-surface-alt"
              )}
            >
              <span>Menuiseries &amp; Extérieurs</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 transition-transform duration-200",
                  menuiseriesOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {menuiseriesOpen ? (
              <div
                id="mobile-menuiseries-submenu"
                className="mt-1 ml-3 flex flex-col gap-1 border-l-2 border-brand/25 pl-3"
              >
                {menuiseriesSubItems.map((item) => {
                  const active = isPathActive(pathname, item.href);
                  return (
                    <SheetClose asChild key={item.id}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "rounded-md px-2.5 py-2 text-sm font-medium text-ink transition-colors",
                          active
                            ? "bg-brand/10 font-bold text-brand"
                            : "hover:bg-surface-alt"
                        )}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                })}
              </div>
            ) : null}
          </div>

          <SheetClose asChild>
            <Link
              href="/realisations/"
              aria-current={
                isPathActive(pathname, "/realisations/") ? "page" : undefined
              }
              className={mobileLinkClass(
                isPathActive(pathname, "/realisations/"),
                "rounded-lg px-3 py-2.5 text-base font-semibold text-ink"
              )}
            >
              Réalisations
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              href="/showrooms/"
              aria-current={isPathActive(pathname, "/showrooms/") ? "page" : undefined}
              className={mobileLinkClass(
                isPathActive(pathname, "/showrooms/"),
                "rounded-lg px-3 py-2.5 text-base font-semibold text-ink"
              )}
            >
              Nos 4 Showrooms
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              href="/a-propos/"
              aria-current={isPathActive(pathname, "/a-propos/") ? "page" : undefined}
              className={mobileLinkClass(
                isPathActive(pathname, "/a-propos/"),
                "rounded-lg px-3 py-2.5 text-base font-semibold text-ink"
              )}
            >
              À propos
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              href="/recrutement/"
              aria-current={
                isPathActive(pathname, "/recrutement/") ? "page" : undefined
              }
              className={mobileLinkClass(
                isPathActive(pathname, "/recrutement/"),
                "rounded-lg px-3 py-2.5 text-base font-semibold text-ink"
              )}
            >
              Recrutement
            </Link>
          </SheetClose>

          <div className="mt-2 flex flex-col gap-1 border-t border-border pt-2">
            <SheetClose asChild>
              <Link
                href="/#footer-sav"
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-surface-alt hover:text-ink"
              >
                Espace SAV
              </Link>
            </SheetClose>
            <SheetClose asChild>
              <Link
                href="/pro/"
                aria-current={isPathActive(pathname, "/pro/") ? "page" : undefined}
                className={mobileLinkClass(
                  isPathActive(pathname, "/pro/"),
                  "rounded-lg px-3 py-2 text-sm font-medium text-muted hover:text-ink"
                )}
              >
                Espace Professionnels
              </Link>
            </SheetClose>
          </div>
        </nav>

        <div className="mt-auto border-t border-border pt-4">
          <SheetClose asChild>
            <Link
              href="/demande-de-devis/"
              className="group flex w-full items-center justify-between rounded-full bg-brand py-2.5 pr-2.5 pl-6 font-display text-[15px] font-extrabold text-white shadow-md transition-all duration-200 hover:bg-brand-hover active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span>Demander mon devis gratuit</span>
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
