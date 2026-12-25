"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileStickyCta({
  triggerSelector = "#home-hero",
  href = "/demande-de-devis/",
  label = "Demander mon devis",
}: {
  triggerSelector?: string;
  href?: string;
  label?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const initRaf = window.requestAnimationFrame(() => setIsMobile(mq.matches));

    const onChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
      if (!e.matches) {
        setVisible(false);
      }
    };

    mq.addEventListener("change", onChange);
    return () => {
      window.cancelAnimationFrame(initRaf);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    if (!isMobile) return;

    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const triggerEl = document.querySelector<HTMLElement>(triggerSelector);
      const ctaBand = document.querySelector<HTMLElement>(
        '[data-cta-band="true"]'
      );

      const triggerGone = triggerEl
        ? triggerEl.getBoundingClientRect().bottom <= 72
        : false;
      const ctaReached = ctaBand
        ? ctaBand.getBoundingClientRect().top <= window.innerHeight
        : false;

      setVisible(triggerGone && !ctaReached);
    };

    const scheduleEvaluate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(evaluate);
    };

    scheduleEvaluate();
    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
    };
  }, [isMobile, triggerSelector]);

  if (!isMobile) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mobile-sticky-cta"
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
          }
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.18)] backdrop-blur-md sm:hidden"
        >
          <Button asChild size="lg" className="w-full text-[15px] shadow-sm">
            <Link href={href}>
              <span>{label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
