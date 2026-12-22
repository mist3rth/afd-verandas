"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

type MaskedTextTag = "h1" | "h2" | "p" | "div";
type MaskedTextMode = "words" | "block";

export function MaskedTextReveal({
  text,
  as: Tag = "div",
  mode = "words",
  delay = 0.05,
  className = "",
}: {
  text: string;
  as?: MaskedTextTag;
  mode?: MaskedTextMode;
  delay?: number;
  className?: string;
}) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  if (mode === "block") {
    return (
      <Tag className={className}>
        <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            key={`${pathname}-block`}
            className="block"
            initial={
              prefersReducedMotion
                ? { y: "0%", opacity: 1 }
                : { y: "105%", opacity: 0 }
            }
            animate={{ y: "0%", opacity: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {text}
          </motion.span>
        </span>
      </Tag>
    );
  }

  const words = text.split(" ");

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" key={pathname}>
        {words.map((word, idx) => (
          <Fragment key={`${idx}-${word}`}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
              <motion.span
                className="inline-block"
                initial={
                  prefersReducedMotion
                    ? { y: "0%", opacity: 1 }
                    : { y: "115%", opacity: 0 }
                }
                animate={{ y: "0%", opacity: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.65,
                        delay: delay + idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
              >
                {word}
              </motion.span>
            </span>
            {idx < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
