"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  RiCodeSSlashLine,
  RiFlaskLine,
  RiPaletteLine,
  RiPencilRuler2Line,
  RiRocket2Line,
} from "@remixicon/react";

const STEP_ICONS = [
  RiPencilRuler2Line,
  RiPaletteLine,
  RiCodeSSlashLine,
  RiFlaskLine,
  RiRocket2Line,
];

const STEPS = [
  { title: "Sketch", text: "Rough idea, clear scope", detail: "I pin down the problem, the users, and the smallest version worth shipping." },
  { title: "Design", text: "Interface and experience", detail: "Flows and screens designed as one system, not a pile of pages." },
  { title: "Build", text: "Flutter app, Next.js platform", detail: "App, API, and data built together so nothing gets lost in handoffs." },
  { title: "Test", text: "Real devices, real flows", detail: "Checked on actual hardware and edge cases before anyone else sees it." },
  { title: "Ship", text: "Release, then iterate", detail: "Deployed, monitored, and improved from real usage after launch." },
];

export function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = setInterval(
      () => setActive((value) => (value + 1) % STEPS.length),
      2000
    );
    return () => clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <div
      className="relative mt-12 w-full sm:mt-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-[10%] top-[19px] hidden h-px bg-white/12 lg:block"
      />
      <motion.span
        aria-hidden="true"
        className="absolute left-[10%] top-[19px] hidden h-px origin-left bg-gradient-to-r from-[#f97316]/40 to-[#f97316] shadow-[0_0_10px_rgba(249,115,22,0.7)] lg:block"
        animate={{ width: `${(active / (STEPS.length - 1)) * 80}%` }}
        transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      <ol className="grid grid-cols-5 gap-x-1 gap-y-8 sm:gap-x-4 lg:gap-y-10">
        {STEPS.map((step, index) => {
          const isActive = index === active;
          const isDone = index < active;
          const Icon = STEP_ICONS[index];
          return (
            <li key={step.title} className="flex flex-col items-center text-center">
              <button
                type="button"
                onClick={() => setActive(index)}
                onFocus={() => { setPaused(true); setActive(index); }}
                onBlur={() => setPaused(false)}
                aria-pressed={isActive}
                aria-label={`Step ${index + 1}: ${step.title}`}
                className="group flex cursor-pointer flex-col items-center rounded-2xl px-2 pb-1 pt-0 outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]"
              >
                <span className="relative grid size-10 place-items-center">
                  {isActive && !reduceMotion ? (
                    <span className="absolute inset-0 animate-ping rounded-full bg-[#f97316]/35 [animation-duration:1.8s]" />
                  ) : null}
                  <motion.span
                    animate={{ scale: isActive ? 1.18 : 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 20 }}
                    className={`relative z-10 grid size-10 place-items-center rounded-full border backdrop-blur-md transition-colors duration-300 ${
                      isActive
                        ? "border-[#fdba74]/70 bg-gradient-to-br from-[#fb923c] to-[#ea580c] text-white shadow-[0_0_0_5px_rgba(249,115,22,0.18),0_10px_30px_rgba(249,115,22,0.55)]"
                        : isDone
                          ? "border-[#f97316]/60 bg-[#f97316]/15 text-[#fdba74]"
                          : "border-white/15 bg-white/5 text-white/50 group-hover:border-[#f97316]/60 group-hover:text-[#fdba74]"
                    }`}
                  >
                    <Icon className="size-[18px]" />
                  </motion.span>
                </span>
                <span
                  className={`mt-3 font-mono text-[10px] tracking-[0.22em] transition-colors duration-300 ${
                    isActive ? "text-[#f97316]" : "text-white/35"
                  }`}
                >
                  0{index + 1}
                </span>
                <span
                  className={`mt-1 text-sm font-semibold tracking-tight transition-colors duration-300 ${
                    isActive ? "text-white" : "text-white/60 group-hover:text-white"
                  }`}
                >
                  {step.title}
                </span>
                <span className="mt-1 hidden max-w-[11rem] text-xs leading-5 text-white/50 md:block">
                  {step.text}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mx-auto mt-8 flex min-h-6 max-w-xl items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm leading-6 text-white/70"
          >
            <span className="font-semibold text-[#fdba74]">{STEPS[active].title}.</span>{" "}
            {STEPS[active].detail}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
