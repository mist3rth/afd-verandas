"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type MobileCarouselProps = {
  children: React.ReactNode;
  ariaLabel: string;
  desktopGridClassName: string;
  itemClassNames?: readonly (string | undefined)[];
  className?: string;
};

export function MobileCarousel({
  children,
  ariaLabel,
  desktopGridClassName,
  itemClassNames,
  className,
}: MobileCarouselProps) {
  const items = Children.toArray(children);
  const count = items.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const currentScroll = track.scrollLeft;
    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    for (let i = 0; i < track.children.length; i += 1) {
      const child = track.children.item(i);
      if (!(child instanceof HTMLElement)) continue;
      const targetLeft = Math.max(0, child.offsetLeft - 16);
      const distance = Math.abs(targetLeft - currentScroll);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = i;
      }
    }

    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveFromScroll();
      });
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [updateActiveFromScroll]);

  const scrollToIndex = useCallback(
    (nextIndex: number) => {
      const track = trackRef.current;
      if (!track || count === 0) return;

      const clamped = Math.max(0, Math.min(count - 1, nextIndex));
      const targetChild = track.children.item(clamped);
      if (!(targetChild instanceof HTMLElement)) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const left = Math.max(0, targetChild.offsetLeft - 16);

      track.scrollTo({
        left,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      setActiveIndex(clamped);
    },
    [count]
  );

  return (
    <div className={className}>
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carrousel"
        aria-label={ariaLabel}
        data-lenis-prevent-touch=""
        className={cn(
          "-mx-4 flex snap-x snap-mandatory scroll-pl-4 gap-4 overflow-x-auto overflow-y-hidden px-4 pt-1 pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:gap-6 sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0",
          desktopGridClassName
        )}
      >
        {items.map((child, index) => (
          <div
            key={index}
            className={cn(
              "flex w-[84vw] max-w-[330px] shrink-0 snap-start *:w-full sm:w-auto sm:max-w-none sm:shrink",
              itemClassNames?.[index]
            )}
          >
            {child}
          </div>
        ))}
      </div>

      {count > 1 ? (
        <div className="mt-4 flex items-center justify-between sm:hidden">
          <div
            role="group"
            aria-label={`Pagination ${ariaLabel}`}
            className="flex items-center gap-1"
          >
            {items.map((_, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Aller à la carte ${idx + 1} sur ${count}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => scrollToIndex(idx)}
                  className="cursor-pointer px-0.5 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-2 rounded-full transition-all duration-200",
                      isActive
                        ? "w-5 bg-brand"
                        : "w-2 bg-ink/20 hover:bg-ink/40"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`Carte précédente (${ariaLabel})`}
              disabled={activeIndex === 0}
              onClick={() => scrollToIndex(activeIndex - 1)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-ink shadow-2xs transition-colors hover:bg-surface-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Carte suivante (${ariaLabel})`}
              disabled={activeIndex >= count - 1}
              onClick={() => scrollToIndex(activeIndex + 1)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-ink shadow-2xs transition-colors hover:bg-surface-alt focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
