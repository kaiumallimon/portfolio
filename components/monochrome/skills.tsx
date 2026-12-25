"use client";

import React from "react";
import { BlurHeading } from "./blur-heading";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { STACK_CATEGORIES, type TechItem } from "@/data/stack";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";

const DESCRIPTIONS: Record<string, string> = {
  "mobile-core": "Cross-platform apps with clean architecture, real state management, and release pipelines.",
  "ai-systems": "Retrieval, agents, and vector search wired into real product flows.",
  "backend-api": "APIs and data layers that stay fast, typed, and easy to reason about.",
  "web-devops": "Web platforms, deployment, and the automation that keeps shipping boring.",
};

interface MonochromeSkillsProps {
  skills?: { category: string; skills: string[] }[];
}

export function MonochromeSkills({}: MonochromeSkillsProps = {}) {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = React.useState(STACK_CATEGORIES[0].id);
  const active = STACK_CATEGORIES.find((c) => c.id === activeId) ?? STACK_CATEGORIES[0];
  const [selected, setSelected] = React.useState<TechItem | null>(null);
  const proof = selected && active.items.includes(selected) ? selected : (active.items.find((i) => i.isPrimary) ?? active.items[0]);

  return (
    <section id="stack" className="py-16 text-zinc-100 sm:py-24 lg:py-32">
      <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
        <span className="size-1.5 rounded-full bg-[#f97316]" aria-hidden="true" />
        Expertise
      </p>
      <BlurHeading main="The tools behind the" accent="products." className="font-bricolage mt-5 max-w-3xl text-balance text-[clamp(1.9rem,8vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl" />
      <p className="mt-5 max-w-2xl text-base leading-7 text-white/55">
        A focused stack for designing, building, and shipping complete software. Pick a category, then tap a tool to see where I used it.
      </p>

      <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:mt-14 sm:gap-10 sm:pt-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div role="tablist" aria-label="Expertise categories" className="grid grid-cols-2 gap-2 lg:flex lg:flex-col">
          {STACK_CATEGORIES.map((category) => {
            const [num, ...rest] = category.title.split(" ");
            const isActive = category.id === activeId;
            return (
              <button key={category.id} role="tab" aria-selected={isActive}
                onClick={() => { setActiveId(category.id); setSelected(null); }}
                className={`group flex cursor-pointer flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:gap-3 rounded-2xl border px-4 py-3 sm:px-5 sm:py-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] lg:w-full ${isActive ? "border-[#f97316]/60 bg-[#f97316]/10" : "border-white/10 bg-white/[0.03] hover:border-white/25"}`}>
                <span className={`font-mono text-sm ${isActive ? "text-[#f97316]" : "text-white/40"}`}>{num}</span>
                <span className={`font-bricolage text-base font-semibold leading-tight tracking-tight sm:text-xl lg:text-2xl ${isActive ? "text-white" : "text-white/60 group-hover:text-white"}`}>
                  {rest.join(" ")}
                </span>
              </button>
            );
          })}
        </div>

        <div>
          <AnimatePresence mode="wait">
            <motion.div key={active.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }}>
              <p className="text-[15px] leading-7 text-white/60 sm:text-base">{DESCRIPTIONS[active.id]}</p>
              <div className="mt-6 flex flex-wrap gap-2 sm:mt-7">
                {active.items.map((item, i) => {
                  const isSelected = proof?.name === item.name;
                  return (
                    <motion.button key={item.name} type="button"
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : i * 0.035, ease: EASE_OUT }}
                      onClick={() => setSelected(item)} aria-pressed={isSelected}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] sm:px-3.5 sm:py-2 sm:text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-[#f97316] ${isSelected ? "border-[#f97316] bg-[#f97316] font-semibold text-white" : item.isPrimary ? "border-[#f97316]/60 bg-[#f97316]/15 font-semibold text-[#fdba74] hover:border-[#f97316]" : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/30 hover:text-white"}`}>
                      {item.isPrimary && <span className={`size-1.5 shrink-0 rounded-full ${isSelected ? "bg-white" : "animate-pulse bg-[#f97316]"}`} aria-hidden="true" />}
                      {item.name}
                    </motion.button>
                  );
                })}
              </div>
              {proof && (
                <div className="mt-7 border-l-2 border-[#f97316] pl-4 sm:mt-8 sm:pl-5" aria-live="polite">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f97316]">{proof.name}</p>
                  <p className="mt-2 text-base leading-7 sm:text-lg sm:leading-8 text-white/85">
                    {proof.note ?? "Part of my regular toolkit in this category."}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          <p className="mt-8 font-mono text-xs text-white/40">
            <span className="mr-2 inline-block size-1.5 rounded-full bg-[#f97316] align-middle" />
            Primary tools I reach for first.
          </p>
        </div>
      </div>
      <p className="font-serif-display mt-10 text-xl sm:mt-12 sm:text-3xl font-normal italic leading-tight text-white/80 sm:text-3xl">
        And if a product needs a tool I have not used yet, I adapt to it.
      </p>
    </section>
  );
}
