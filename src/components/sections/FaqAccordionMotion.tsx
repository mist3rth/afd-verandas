"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/content/faq";

export function FaqAccordionMotion({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: readonly FaqItem[];
}) {
  const baseId = useId();
  const [active, setActive] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActive((prev) => (prev === index ? null : index));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="space-y-8">
        <div className="mx-auto max-w-4xl space-y-2 text-center">
          <h2
            id="faq-title"
            className="font-display text-[22px] leading-snug font-medium tracking-tight text-ink sm:text-3xl sm:leading-9 md:text-4xl md:leading-[2.5rem]"
          >
            {title}
          </h2>
          <p className="mx-auto max-w-[75%] text-sm text-muted sm:text-base md:max-w-[60%]">
            {subtitle}{" "}
            <Link
              href="/showrooms/"
              className="font-medium text-ink underline-offset-4 hover:underline"
            >
              Contactez-nous.
            </Link>
          </p>
        </div>

        <div className="mx-auto flex max-w-3xl flex-col gap-4 sm:gap-5">
          {items.map((faq, i) => {
            const isOpen = active === i;
            const triggerId = `${baseId}-trigger-${i}`;
            const panelId = `${baseId}-panel-${i}`;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className={`rounded-2xl border border-border transition-colors duration-300 ${
                  isOpen
                    ? "bg-surface-alt/90"
                    : "bg-card hover:bg-surface-alt/40"
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => toggleFAQ(i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <h3 className="font-display text-base font-medium text-ink">
                    {faq.question}
                  </h3>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-alt text-ink transition-colors"
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0, filter: "blur(8px)" }}
                      animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }}
                      exit={{ height: 0, opacity: 0, filter: "blur(8px)" }}
                      transition={{
                        duration: 0.55,
                        ease: [0.4, 0, 0.2, 1],
                      }}
                      className="w-full overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-0 text-sm leading-relaxed text-muted">
                        {faq.reponse}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MotionConfig>
  );
}
