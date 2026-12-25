"use client";

import { motion, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollProgress() {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setVisible(v > window.innerHeight * 0.8));
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const [pct, setPct] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setPct(Math.round(v * 100)));
  return (
    <div className={`fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-full border border-white/10 bg-black/40 px-2 py-3 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-opacity duration-500 md:flex lg:right-5 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}>
      <span className="font-mono text-[10px] tabular-nums text-[#fdba74]">{pct}%</span>
      <div className="relative h-40 w-[5px] overflow-hidden rounded-full bg-white/10">
        <motion.div className="absolute inset-x-0 top-0 h-full origin-top rounded-full bg-[linear-gradient(180deg,#fdba74,#f97316,#ea580c)] shadow-[0_0_14px_rgba(249,115,22,0.75)]" style={{ scaleY }} />
        {[25, 50, 75].map((t) => (
          <span key={t} className="absolute inset-x-0 h-px bg-black/60" style={{ top: `${t}%` }} aria-hidden="true" />
        ))}
      </div>
      <button type="button" aria-label="Back to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="group grid size-8 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 transition hover:border-[#f97316] hover:bg-[#f97316] hover:text-zinc-950">
        <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
      </button>
    </div>
  );
}
