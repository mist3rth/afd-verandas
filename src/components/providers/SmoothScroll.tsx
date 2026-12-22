"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type Lenis from "lenis";

export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onScrollTop = () => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
        return;
      }
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: motionQuery.matches ? "auto" : "smooth",
      });
    };
    window.addEventListener("afd:scroll-top", onScrollTop);

    const onAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const rawHref = anchor.getAttribute("href");
      if (!rawHref || !rawHref.startsWith("#") || rawHref.length <= 1) return;
      if (rawHref === "#main-content") return;

      const id = decodeURIComponent(rawHref.slice(1));
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      event.preventDefault();
      window.history.pushState(null, "", rawHref);

      if (lenisRef.current && !motionQuery.matches) {
        lenisRef.current.scrollTo(targetEl, { offset: -96 });
        return;
      }

      targetEl.scrollIntoView({
        behavior: motionQuery.matches ? "auto" : "smooth",
        block: "start",
      });
    };
    document.addEventListener("click", onAnchorClick);

    if (motionQuery.matches) {
      return () => {
        window.removeEventListener("afd:scroll-top", onScrollTop);
        document.removeEventListener("click", onAnchorClick);
      };
    }

    let rafId = 0;
    let cancelled = false;
    let destroyLenis: (() => void) | undefined;

    import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) return;
      const lenis = new LenisCtor({
        duration: 1.0,
        smoothWheel: true,
        allowNestedScroll: true,
      });
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);

      destroyLenis = () => {
        window.cancelAnimationFrame(rafId);
        lenis.destroy();
        if (lenisRef.current === lenis) {
          lenisRef.current = null;
        }
      };
    });

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches && destroyLenis) {
        destroyLenis();
        destroyLenis = undefined;
      }
    };
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      cancelled = true;
      window.removeEventListener("afd:scroll-top", onScrollTop);
      document.removeEventListener("click", onAnchorClick);
      motionQuery.removeEventListener("change", onMotionChange);
      if (destroyLenis) destroyLenis();
    };
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (window.location.hash) return;

    const resetTop = () => {
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };

    resetTop();
    const rafId = window.requestAnimationFrame(resetTop);
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  return null;
}
