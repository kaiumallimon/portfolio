"use client";

import Link from "next/link";
import { SectionHeading } from "./section-heading";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";

// Fiverr profile link intentionally omitted until the owner supplies it.
const SERVICES = [
  {
    title: "Next.js web apps",
    description: "Full-stack Next.js applications with TypeScript, from landing page to dashboard.",
  },
  {
    title: "Bug fixes",
    description: "Diagnosing and fixing broken builds, runtime errors, and misbehaving features.",
  },
  {
    title: "UI redesign",
    description: "Reworking existing interfaces into clean, fast, responsive designs.",
  },
  {
    title: "API & JWT work",
    description: "REST APIs, authentication, and token-based access control for web and mobile clients.",
  },
  {
    title: "Refactoring",
    description: "Splitting oversized files, removing dead code, and making codebases maintainable.",
  },
  {
    title: "Landing pages",
    description: "Fast, focused marketing pages that load quickly and read clearly.",
  },
  {
    title: "E-commerce",
    description: "Storefronts, product catalogs, carts, and checkout flows.",
  },
];

export function MonochromeServices() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services">
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }}
        className=""
      >
        <SectionHeading eyebrow="What I Do" title="Services that bring products to life." description="Freelance services for web and mobile projects, from first build to careful refinement." />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service.title} className="min-h-56 space-y-4 rounded-[1.75rem] border border-white/10 bg-[#0a2233] p-7 text-white shadow-[0_24px_60px_rgba(2,132,199,0.12)] transition hover:-translate-y-1 hover:border-sky-400/50">
              <h3 className="font-display text-2xl font-medium text-white">
                {service.title}
              </h3>
              <p className="text-sm leading-6 text-zinc-300">
                {service.description}
              </p>
            </li>
          ))}
          <li className="flex min-h-56 items-center justify-center rounded-[1.75rem] bg-lime-300 p-7 text-zinc-950 shadow-[0_24px_60px_rgba(132,204,22,0.22)]">
            <Link
              href="/contact"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 focus-visible:outline-2 focus-visible:outline-zinc-950"
            >
              <span>Start a project</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </motion.div>
      <div className="stripe-divider h-8 border-t border-zinc-200 dark:border-zinc-800 w-full" aria-hidden="true" />
    </section>
  );
}
