"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import {
  AppWindow,
  Car,
  ChevronDown,
  DoorClosed,
  Fence,
  Grid3x3,
  Home,
  ShieldCheck,
  Sun,
  Warehouse,
} from "lucide-react";
import { menuiseriesSubItems, type MenuiserieSubItem } from "@/content/site";
import { cn, isPathActive, scrollPageToTop } from "@/lib/utils";

function SubItemIcon({ icon }: { icon: MenuiserieSubItem["icon"] }) {
  const cls = "h-4 w-4 text-brand";
  switch (icon) {
    case "window":
      return <AppWindow className={cls} aria-hidden="true" />;
    case "door":
      return <DoorClosed className={cls} aria-hidden="true" />;
    case "sun":
      return <Sun className={cls} aria-hidden="true" />;
    case "fence":
      return <Fence className={cls} aria-hidden="true" />;
    case "warehouse":
      return <Warehouse className={cls} aria-hidden="true" />;
    case "car":
      return <Car className={cls} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "grid":
      return <Grid3x3 className={cls} aria-hidden="true" />;
  }
}

const navActiveIndicator =
  "relative text-white after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:rounded-full after:bg-brand";

export function NavMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dropdownId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const isHome = isPathActive(pathname, "/");
  const isPergolas = isPathActive(pathname, "/pergolas/");
  const isVerandas = isPathActive(pathname, "/verandas/");
  const isRealisations = isPathActive(pathname, "/realisations/");
  const isShowrooms = isPathActive(pathname, "/showrooms/");
  const isMenuiseriesActive = menuiseriesSubItems.some((item) =>
    isPathActive(pathname, item.href)
  );

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  return (
    <nav
      aria-label="Navigation principale"
      className="hidden items-center gap-6 lg:flex"
    >
      <Link
        href="/"
        scroll={true}
        aria-label="Accueil"
        aria-current={isHome ? "page" : undefined}
        onClick={(e) => {
          if (isHome) {
            e.preventDefault();
            scrollPageToTop();
          }
        }}
        className={cn(
          "inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",
          isHome
            ? "border-brand bg-brand text-white hover:bg-brand-hover"
            : "border-white/20 bg-white/5 text-slate-200 hover:scale-105 hover:border-white/50 hover:bg-white/15 hover:text-white"
        )}
      >
        <Home className="h-4 w-4" aria-hidden="true" />
      </Link>
      <Link
        href="/pergolas/"
        aria-current={isPergolas ? "page" : undefined}
        className={cn(
          "text-sm font-bold transition-colors hover:text-white",
          isPergolas ? navActiveIndicator : "text-white/90"
        )}
      >
        Pergolas
      </Link>
      <Link
        href="/verandas/"
        aria-current={isVerandas ? "page" : undefined}
        className={cn(
          "text-sm font-bold transition-colors hover:text-white",
          isVerandas ? navActiveIndicator : "text-white/90"
        )}
      >
        Vérandas
      </Link>

      <div ref={containerRef} className="relative">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={dropdownId}
          onClick={() => setOpen((prev) => !prev)}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md py-1 text-sm font-semibold transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer",
            isMenuiseriesActive ? navActiveIndicator : "text-slate-200"
          )}
        >
          <span>Menuiseries &amp; Extérieurs</span>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              open && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence>
          {open ? (
            <div className="pointer-events-none absolute left-1/2 top-full z-50 mt-3 w-[34rem] -translate-x-1/2">
              <motion.div
                key="desktop-menuiseries-dropdown"
                id={dropdownId}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: -10, scale: 0.97 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6, scale: 0.98 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
                }
                className="pointer-events-auto origin-top overflow-hidden rounded-xl border border-border bg-card text-ink shadow-2xl"
              >
                <div className="flex items-center justify-between border-b border-border bg-surface-alt/70 px-5 py-3 text-xs">
                  <span className="font-semibold text-ink">
                    Toutes nos solutions fabriquées sur-mesure
                  </span>
                  <Link
                    href="/#gammes"
                    onClick={(e) => {
                      setOpen(false);
                      if (isHome) {
                        e.preventDefault();
                        const target = document.getElementById("gammes");
                        if (target) {
                          const reduced = window.matchMedia(
                            "(prefers-reduced-motion: reduce)"
                          ).matches;
                          target.scrollIntoView({
                            behavior: reduced ? "auto" : "smooth",
                          });
                        }
                        window.history.replaceState(null, "", "/#gammes");
                      }
                    }}
                    className="font-bold text-brand hover:underline underline-offset-4"
                  >
                    Voir nos gammes →
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-2 p-4">
                  {menuiseriesSubItems.map((item, index) => {
                    const subActive = isPathActive(pathname, item.href);
                    return (
                      <motion.div
                        key={item.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.2,
                                delay: 0.03 + index * 0.018,
                                ease: [0.22, 1, 0.36, 1],
                              }
                        }
                      >
                        <Link
                          href={item.href}
                          aria-current={subActive ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-surface-alt",
                            subActive && "bg-brand/10 ring-1 ring-brand/25"
                          )}
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand/10">
                            <SubItemIcon icon={item.icon} />
                          </span>
                          <span className="min-w-0">
                            <span
                              className={cn(
                                "block text-sm font-bold",
                                subActive ? "text-brand" : "text-ink"
                              )}
                            >
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-muted leading-snug">
                              {item.description}
                            </span>
                          </span>
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between border-t border-border bg-ink px-5 py-2.5 text-xs text-slate-200">
                  <span>
                    <strong className="text-white">Sérénité :</strong> Pose assurée
                    par nos propres salariés.
                  </span>
                  <span className="font-bold text-amber-300">
                    Garantie Décennale
                  </span>
                </div>
              </motion.div>
            </div>
          ) : null}
        </AnimatePresence>
      </div>

      <Link
        href="/realisations/"
        aria-current={isRealisations ? "page" : undefined}
        className={cn(
          "text-sm font-semibold transition-colors hover:text-white",
          isRealisations ? navActiveIndicator : "text-slate-200"
        )}
      >
        Réalisations
      </Link>
      <Link
        href="/showrooms/"
        aria-current={isShowrooms ? "page" : undefined}
        className={cn(
          "text-sm font-semibold transition-colors hover:text-white",
          isShowrooms ? navActiveIndicator : "text-slate-200"
        )}
      >
        Nos 4 Showrooms
      </Link>
    </nav>
  );
}
