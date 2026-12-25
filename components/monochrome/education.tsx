"use client";

import React from "react";
import { BlurHeading } from "./blur-heading";
import { motion, useReducedMotion } from "framer-motion";
import { EducationItem, EDUCATION_DATA } from "@/data/education";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";

interface MonochromeEducationProps {
  education?: EducationItem[];
}

export function MonochromeEducation({ education = EDUCATION_DATA }: MonochromeEducationProps = {}) {
  const items = education && education.length > 0 ? education : EDUCATION_DATA;
  const [featured, ...rest] = items;
  const shouldReduceMotion = useReducedMotion();
  const spotlight = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const fade = (delay: number) => ({
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: DURATION_NORMAL, delay: shouldReduceMotion ? 0 : delay, ease: EASE_OUT },
  });
  return (
    <section id="education" className="py-24 text-zinc-100 sm:py-32">
      <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
        <span className="size-1.5 rounded-full bg-[#f97316]" aria-hidden="true" />
        Education
      </p>
      <BlurHeading main="Built on strong" accent="foundations." className="font-bricolage mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl" />

      <div className="mt-14 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        {featured && (
          <motion.article {...fade(0)} className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl sm:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[#f97316]/15 blur-[80px]" aria-hidden="true" />
            <p className="relative font-mono text-sm tabular-nums text-[#f97316]">{featured.period}</p>
            <h3 className="font-bricolage relative mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              {featured.degree}
            </h3>
            <p className="relative mt-3 text-lg text-white/60">{featured.institution}</p>
            <p className="relative mt-6 max-w-xl leading-8 text-white/65">
              Four years of computer science, and the place where building software stopped being coursework and became the work itself. I led software and innovation at the UIU App Forum while studying here.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-2">
              {["Computer Science", "Software Engineering", "UIU App Forum", "Dhaka"].map((chip) => (
                <span key={chip} className="rounded-full border border-white/12 bg-white/[0.06] px-4 py-1.5 text-sm font-medium text-white/80">{chip}</span>
              ))}
            </div>
            <p className="font-serif-display relative mt-10 text-3xl font-normal italic leading-tight text-white/90">
              Where the foundation was laid.
            </p>
          </motion.article>
        )}

        <div className="grid gap-4">
          {rest.map((item, idx) => (
            <motion.article key={item.id} {...fade(0.08 + idx * 0.07)} onMouseMove={spotlight}
              className="group relative flex flex-col justify-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-[#f97316]/50 sm:p-8">
              <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100" aria-hidden="true"
                style={{ background: "radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), rgba(249,115,22,0.16), transparent 65%)" }} />
              <span className="font-bricolage pointer-events-none absolute -bottom-6 right-3 select-none text-[7rem] font-bold leading-none text-white/[0.045]" aria-hidden="true">
                {item.period.slice(-4)}
              </span>
              <p className="relative font-mono text-sm tabular-nums text-[#f97316]">{item.period}</p>
              <h3 className="font-bricolage relative mt-3 text-2xl font-semibold tracking-tight text-white">{item.degree}</h3>
              <p className="relative mt-2 text-white/55">{item.institution}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
