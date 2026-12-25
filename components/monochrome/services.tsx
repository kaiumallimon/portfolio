"use client";

import Link from "next/link";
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
    <section id="services" className="w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }}
        className="px-4 sm:px-6 py-12 sm:py-16 space-y-8"
      >
        <div className="space-y-2">
          <h2 className="text-xs font-mono font-medium tracking-wider text-zinc-500 uppercase">
            Services
          </h2>
          <p className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Freelance services for web projects.
          </p>
        </div>

        <ul className="grid gap-px bg-zinc-200 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <li key={service.title} className="bg-white dark:bg-zinc-950 p-5 space-y-1.5">
              <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                {service.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {service.description}
              </p>
            </li>
          ))}
          <li className="bg-zinc-50 dark:bg-zinc-900 p-5 flex items-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-zinc-950 dark:text-zinc-50 hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/30 dark:focus-visible:ring-zinc-50/30 rounded-xs"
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
