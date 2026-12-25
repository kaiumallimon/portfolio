"use client";

import React, { useState } from "react";
import { BlurHeading } from "./blur-heading";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";
import {
  RiGithubLine,
} from "@remixicon/react";
import { ArrowUpRight, BookOpen } from "lucide-react";

const PDF_URL = "/documents/thesis-project-report-team-bcrypt.pdf";

const TRUNCATED_TEXT =
  "COSMOS-ITS is personalized academic support for university students provided by an AI-powered intelligent tutoring system. With traditional educational methods, it is not easy to develop scalable and adaptable learning material which fits divergent university curricula. To address these limitations, COSMOS-ITS leverages a multi-agent architecture that incorporates state-of-the-art machine learning models, semantic vector search, and domain-specific AI agents to provide context-aware real-time tutoring...";

const FULL_ABSTRACT = `COSMOS-ITS is personalized academic support for university students provided by an AI-powered intelligent tutoring system. With traditional educational methods, it is not easy to develop scalable and adaptable learning material which fits divergent university curricula. To address these limitations, COSMOS-ITS leverages a multi-agent architecture that incorporates state-of-the-art machine learning models, semantic vector search, and domain-specific AI agents to provide context-aware real-time tutoring.

The system is organized in layers from low-level text processing to end-user interaction, including a guided chat interface, a supervised query classifier for domain routing, custom academic agents that include tools for content retrieval and explanation, and a continuous AI feedback loop with adaptive learning. The development was modular and iterative, relying on tools such as FastAPI and Pinecone.

Evaluation shows COSMOS-ITS can successfully identify and classify queries, ensure relevant multi-modal responses, and personalise help based on user history both known (profile) and unknown (feedback). This innovation provides an adaptive and personalized platform to simulate individual academic guidance, improving the learning experience of students and increasing success in the classroom.`;

export function MonochromeThesis() {
  const [showFullAbstract, setShowFullAbstract] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const layers = [
    ["01", "Guided chat", "Student asks in plain language"],
    ["02", "Query classifier", "Routes to the right domain"],
    ["03", "Academic agents", "Retrieve and explain with context"],
    ["04", "Feedback loop", "Adapts help to the student"],
  ];
  return (
    <section id="thesis" className="py-16 text-zinc-100 sm:py-24 lg:py-32">
      <div className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#f97316]"><span className="size-1.5 rounded-full bg-[#f97316]" />Capstone</div>
      <BlurHeading main="Thesis &" accent="defense project." className="font-bricolage mt-5 max-w-3xl text-[clamp(1.9rem,8vw,2.25rem)] font-semibold leading-[1.05] tracking-tight sm:text-5xl" />
      <motion.div initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }} className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:mt-14 sm:gap-12 sm:pt-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <span className="inline-flex rounded-full bg-[#f97316] px-3 py-1 text-xs font-semibold text-zinc-950">B.Sc. Final Defense</span>
          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 space-y-0 sm:mt-8 sm:block sm:space-y-5">
            <div><dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f97316]">University</dt><dd className="mt-1.5 text-sm font-medium text-white/85">United International University</dd></div>
            <div><dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f97316]">Department</dt><dd className="mt-1.5 text-sm font-medium text-white/85">Computer Science &amp; Engineering</dd></div>
            <div><dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f97316]">Defended</dt><dd className="mt-1.5 text-sm font-medium text-white/85">July 2026</dd></div>
          </dl>
          <p className="font-serif-display mt-8 text-xl sm:mt-10 sm:text-2xl italic leading-tight text-white/75">Personal tutoring, at university scale.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PDF_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f97316] px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-[#ea580c]"><BookOpen className="size-4" />View report<ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
          </div>
          <div className="mt-6 flex items-center gap-5 font-mono text-xs">
            <a href="https://cosmos-its-amber.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex cursor-pointer items-center gap-1 font-medium text-white/85 transition hover:text-[#fdba74]">Live Demo<ArrowUpRight className="size-3.5" /></a>
            <a href="https://github.com/kaiumallimon/comos-its" target="_blank" rel="noopener noreferrer" className="flex cursor-pointer items-center gap-1 text-white/55 transition hover:text-white"><RiGithubLine className="size-3.5" />Source Code</a>
          </div>
        </div>
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#f97316]">COSMOS-ITS</p>
          <h3 className="font-bricolage mt-3 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">Collaborative Orchestration System for Multi-Agent Optimization and Synthesis for Intelligent Tutoring Systems</h3>
          <div className="mt-6 space-y-3">
            <p className="whitespace-pre-line text-[15px] leading-7 sm:text-base sm:leading-8 text-white/65">{showFullAbstract ? FULL_ABSTRACT : TRUNCATED_TEXT}</p>
            <button type="button" onClick={() => setShowFullAbstract((prev) => !prev)} className="cursor-pointer font-mono text-xs text-[#fdba74] underline decoration-dotted underline-offset-4 transition hover:text-white">{showFullAbstract ? "Collapse abstract" : "Read expanded abstract"}</button>
          </div>
          <ol className="mt-8 grid gap-px sm:mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2" aria-label="COSMOS-ITS architecture">
            {layers.map(([num, title, note]) => (
              <li key={num} className="group bg-[#050308] p-5 transition sm:p-6 hover:bg-white/[0.04]">
                <p className="font-mono text-xs tabular-nums text-[#f97316]">{num}</p>
                <p className="font-bricolage mt-2 text-lg font-semibold sm:mt-3 sm:text-xl tracking-tight text-white transition group-hover:text-[#fdba74]">{title}</p>
                <p className="mt-1.5 text-sm leading-6 text-white/55">{note}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Multi-agent", "FastAPI", "Pinecone", "Semantic search", "Adaptive learning"].map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">{tag}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
