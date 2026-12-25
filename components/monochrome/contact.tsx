"use client";

import { useState } from "react";
import { BlurHeading } from "./blur-heading";
import { motion, useReducedMotion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { RiArrowRightUpLine } from "react-icons/ri";
import { AnimatedButton } from "./animated-button";
import { ISiteSettings } from "@/lib/models";
import { toast } from "sonner";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";

export function MonochromeContact({ settings }: { settings: ISiteSettings }) {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const email = settings.email || "kalimon291@gmail.com";
  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    toast.success("Email address copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <section id="contact" className="py-16 text-zinc-100 sm:py-24 lg:py-32">
      <motion.div initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }} onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--cx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--cy", `${e.clientY - r.top}px`); }} className="group/cta relative overflow-hidden rounded-[1.5rem] bg-[#f97316] px-5 py-10 sm:rounded-[2rem] text-center shadow-[0_35px_90px_rgba(249,115,22,0.35)] sm:px-14 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/cta:opacity-100" style={{ background: "radial-gradient(480px circle at var(--cx, 50%) var(--cy, 50%), rgba(255,255,255,0.28), transparent 65%)" }} />
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full border-[28px] border-white/15 transition-transform duration-700 group-hover/cta:scale-110" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full border-[36px] border-zinc-950/10 transition-transform duration-700 group-hover/cta:scale-110" />
        <div className="relative">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-zinc-950/20 bg-white/20 px-3.5 py-1.5 text-xs font-semibold sm:px-4 sm:py-2 sm:text-sm text-zinc-950">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-zinc-950 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-zinc-950" />
            </span>
            Open to software roles, product teams, and interesting problems
          </div>
          <BlurHeading main="Let's build something" accent="worth shipping." accentClassName="font-serif-display font-normal italic text-white" className="font-bricolage mx-auto mt-6 max-w-3xl text-[clamp(1.9rem,9vw,2.5rem)] sm:mt-8 font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl" />
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 sm:mt-5 sm:text-base text-zinc-950/70">
            I am looking for a team where I can own products end to end, from the first sketch to the final release.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:mt-9">
            <AnimatedButton href="/contact" prefetch={false} availability flood="white" icon={RiArrowRightUpLine} className="bg-zinc-950 text-white shadow-none [&>span:last-child]:bg-white [&>span:last-child]:text-zinc-950 hover:[&>span:last-child]:bg-zinc-950 hover:[&>span:last-child]:text-white">Let&apos;s talk</AnimatedButton>
            <button type="button" onClick={copyEmail} title="Copy email to clipboard" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-zinc-950/25 bg-white/20 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-white/35">
              {copied ? <Check className="size-3.5 text-zinc-950" /> : <Copy className="size-3.5" />}
              <span>{email}</span>
            </button>
          </div>
          <p className="mt-6 font-mono text-[11px] sm:mt-8 uppercase tracking-[0.16em] text-zinc-950/55">Typically replies within 24 hours · Dhaka (UTC+6)</p>
        </div>
      </motion.div>
    </section>
  );
}
