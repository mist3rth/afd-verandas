"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HouseWatermarkMotion({ delay = 0 }: { delay?: number }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none select-none absolute -right-8 -bottom-10 z-0 h-[230px] w-[230px] text-white sm:h-[260px] sm:w-[260px]">
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="h-full w-full"
        initial={
          prefersReducedMotion
            ? { y: 0, opacity: 0.13, rotate: -12 }
            : { y: 85, opacity: 0, rotate: -12 }
        }
        whileInView={{ y: 0, opacity: 0.13, rotate: -12 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                duration: 0.75,
                delay,
                ease: [0.22, 1, 0.36, 1],
              }
        }
      >
        <path
          d="M 30 220 V 104 Q 30 92 40 84 L 110 28 Q 120 20 130 28 L 200 84 Q 210 92 210 104 V 220"
          stroke="currentColor"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 86 220 V 136 Q 86 122 100 122 H 140 Q 154 122 154 136 V 220"
          stroke="currentColor"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  );
}
