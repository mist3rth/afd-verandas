"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type UnderlineVariant = "zigzag" | "arc";

const UNDERLINE_PATHS: Record<UnderlineVariant, string> = {
  zigzag: "M 2 17 Q 58 13, 108 12 L 96 20 Q 154 10, 218 11",
  arc: "M 2 16 Q 110 10, 218 13",
};

export function AnimatedUnderline({
  children,
  variant = "zigzag",
  strokeWidth = 6,
  delay = 0.35,
  className = "",
}: {
  children: ReactNode;
  variant?: UnderlineVariant;
  strokeWidth?: number;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <span className={`relative inline-block sm:whitespace-nowrap ${className}`}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 26"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-2.5 left-0 h-[0.42em] w-full overflow-visible text-brand"
      >
        <motion.path
          d={UNDERLINE_PATHS[variant]}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={
            prefersReducedMotion
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.8, margin: "0px 0px -15% 0px" }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  pathLength: {
                    duration: 1.25,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: { duration: 0.3, delay },
                }
          }
        />
      </svg>
    </span>
  );
}
