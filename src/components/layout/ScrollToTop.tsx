"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const initRaf = window.requestAnimationFrame(() => setIsDesktop(mq.matches));

    const onChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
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
    if (!isDesktop) return;

    let rafId = 0;

    const evaluate = () => {
      rafId = 0;
      const main = document.getElementById("main-content");
      const contentHeight =
        main?.offsetHeight ?? document.documentElement.scrollHeight;
      const threshold = (contentHeight / 2) * (2 / 3);

      const footer = document.getElementById("footer-sav");
      const reachedFooter = footer
        ? footer.getBoundingClientRect().top <= window.innerHeight
        : false;

      setVisible(window.scrollY >= threshold && !reachedFooter);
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
  }, [isDesktop, pathname]);

  if (!isDesktop) return null;

  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("afd:scroll-top"));
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-to-top"
          type="button"
          onClick={handleClick}
          aria-label="Revenir en haut de la page"
          title="Haut de page"
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 12, scale: 0.9 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 12, scale: 0.9 }
          }
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-7 bottom-7 z-40 hidden h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/25 transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-brand md:inline-flex"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
