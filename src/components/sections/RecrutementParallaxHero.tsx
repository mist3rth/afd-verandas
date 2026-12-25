"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Truck, Users } from "lucide-react";
import { images } from "@/content/produits";
import { employeurPiliers } from "@/content/recrutement";

const iconMap = {
  users: Users,
  truck: Truck,
  briefcase: Briefcase,
} as const;

export function RecrutementParallaxHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="engagements-employeur-title"
      className="relative isolate overflow-hidden border-y border-border bg-ink py-20 sm:py-28"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: prefersReducedMotion ? "0%" : parallaxY }}
        className="pointer-events-none absolute -inset-y-16 inset-x-0 z-0"
      >
        <Image
          src={images.recrutementChantierAfdParallax}
          alt=""
          fill
          sizes="100vw"
          quality={75}
          className="scale-105 object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-ink/90 via-ink/75 to-ink/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/60"
      />

      <div className="relative z-10 w-full px-4 sm:px-[30px]">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#ff8a92]">
            Fierté du métier &amp; CDI interne
          </p>
          <h2
            id="engagements-employeur-title"
            className="font-display text-[22px] leading-snug font-extrabold tracking-tight text-white sm:text-4xl sm:leading-[2.5rem]"
          >
            Construire ensemble des ouvrages dont nous sommes fiers
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-slate-200">
            De l&apos;usine de La Châtre jusqu&apos;aux chantiers de nos 4
            agences, nous cultivons l&apos;esprit d&apos;équipe, la sécurité et
            l&apos;amour du travail bien fait.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {employeurPiliers.map(({ id, icon, titre, detail }) => {
            const Icon = iconMap[icon];
            return (
              <article
                key={id}
                className="rounded-3xl border border-white/15 bg-ink/80 p-7 text-white shadow-xl backdrop-blur-md transition-colors duration-300 hover:border-white/30 hover:bg-ink/90"
              >
                <div className="flex items-center gap-3.5 min-[400px]:block">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand text-white shadow-sm"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-[16px] leading-snug font-extrabold text-white min-[400px]:mt-6 min-[400px]:text-xl min-[400px]:leading-7">
                    {titre}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200 min-[400px]:mt-2.5">
                  {detail}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
