"use client";

import React from "react";
import { BlurHeading } from "./blur-heading";
import { motion, useReducedMotion } from "framer-motion";
import { IExperience } from "@/lib/models";
import { EXPERIENCE_DATA } from "@/data/experience";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";

interface MonochromeExperienceProps {
  experiences?: Partial<IExperience>[];
}

export function MonochromeExperience({}: MonochromeExperienceProps = {}) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section id="experience" className="py-16 text-zinc-100 sm:py-24 lg:py-32">
      <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
        <span className="size-1.5 rounded-full bg-[#f97316]" aria-hidden="true" />
        Leadership
      </p>
      <BlurHeading main="Leading, not just" accent="building." className="font-bricolage mt-5 max-w-3xl text-balance text-[clamp(1.9rem,8vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl" />

      <div className="mt-10 grid gap-8 sm:mt-14 sm:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h3 className="font-bricolage text-3xl font-semibold tracking-tight text-white">{EXPERIENCE_DATA.organization}</h3>
          <p className="mt-3 leading-7 text-white/55">{EXPERIENCE_DATA.tagline}</p>
          <p className="mt-1 text-white/45">{EXPERIENCE_DATA.institution} · {EXPERIENCE_DATA.location}</p>
          <p className="font-serif-display mt-6 text-2xl sm:mt-8 sm:text-3xl font-normal italic leading-tight text-white/85">
            Three roles, one forum.
          </p>
        </div>

        <ol aria-label="Leadership roles, latest first" className="relative">
          <span className="absolute bottom-8 left-[7px] top-3 w-px bg-gradient-to-b from-[#f97316]/70 via-white/15 to-transparent" aria-hidden="true" />
          {EXPERIENCE_DATA.roles.map((role, idx) => (
            <motion.li key={role.id}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: DURATION_NORMAL, delay: shouldReduceMotion ? 0 : idx * 0.1, ease: EASE_OUT }}
              className="group relative list-none pb-6 pl-10 last:pb-0 sm:pb-10 sm:pl-14">
              <span className="absolute left-[3px] top-7 size-[9px] rounded-full border border-[#f97316]/80 bg-[#050308] transition group-hover:bg-[#f97316]" aria-hidden="true" />
              <div className="rounded-3xl border border-transparent px-4 py-4 sm:px-6 sm:py-5 transition group-hover:border-white/10 group-hover:bg-white/[0.03] sm:px-6">
                <p className="font-mono text-sm tabular-nums text-[#f97316]">{role.period}</p>
                <h3 className="font-bricolage mt-2 text-xl font-semibold sm:text-3xl tracking-tight text-white transition group-hover:text-[#fdba74] sm:text-3xl">
                  {role.role}
                </h3>
                <p className="mt-2 text-white/50">{EXPERIENCE_DATA.organization}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
