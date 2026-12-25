"use client";

import Image from "next/image";
import { BlurHeading } from "./blur-heading";
import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";

const subscribe = () => () => {};
const getGreetingSnapshot = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  return "Good evening";
};
const getGreetingServerSnapshot = () => "Hello";

const FACTS = [
  { label: "Based in", value: "Dhaka, Bangladesh" },
  { label: "Education", value: "B.Sc. in CSE, United International University" },
  { label: "Focus", value: "Flutter apps and Next.js platforms" },
  { label: "Approach", value: "One owner, sketch to release" },
];

export function MonochromeAbout() {
  const greeting = useSyncExternalStore(
    subscribe,
    getGreetingSnapshot,
    getGreetingServerSnapshot
  );

  return (
    <section id="about" className="py-16 text-zinc-100 sm:py-24 lg:py-32">
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }}
      >
        <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
          <span className="size-1.5 rounded-full bg-[#f97316]" aria-hidden="true" />
          About me
        </p>
        <BlurHeading main="Building complete products, from interface to" accent="infrastructure." className="font-bricolage mt-5 max-w-3xl text-balance text-[clamp(1.9rem,8vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl" />
      </motion.div>

      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: DURATION_NORMAL, ease: EASE_OUT, delay: 0.08 }}
        className="mt-10 grid gap-8 sm:mt-14 sm:gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
      >
        <div className="relative h-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:rounded-[1.75rem] sm:p-9">
          <div
            className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[#f97316]/20 blur-[90px]"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="relative block size-20 sm:size-24 overflow-hidden rounded-full shadow-[0_0_0_2px_rgba(249,115,22,0.35),0_18px_60px_rgba(249,115,22,0.3)]">
              <Image
                src="/bordered.webp"
                alt="Kaium Al Limon"
                fill
                sizes="96px"
                className="object-cover object-top brightness-110"
              />
            </span>
            <p className="font-bricolage mt-6 text-2xl font-semibold tracking-tight">
              Kaium Al Limon
            </p>
            <p className="mt-1 text-sm text-white/55">
              Product Engineer · Dhaka
            </p>
            <p className="mt-5 flex items-center gap-2.5 text-sm font-medium text-white/80">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f97316] opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-[#f97316]" />
              </span>
              Open to product work
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Flutter", "Next.js", "TypeScript"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/12 bg-white/[0.06] px-4 py-1.5 text-sm font-medium text-white/80"
                >
                  {item}
                </span>
              ))}
            </div>
            <dl className="mt-9 space-y-5 border-t border-white/10 pt-7">
              {[
                {
                  label: "Languages",
                  value: "Bangla and English",
                },
                {
                  label: "Open source",
                  value: "Flutter packages on pub.dev, R-IDM download manager, and the muse-vscode extension",
                },
                {
                  label: "Leadership",
                  value: "Head, Software & Innovation, UIU App Forum",
                },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f97316]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium leading-6 text-white/85">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="font-serif-display mt-8 text-2xl sm:mt-10 sm:text-3xl font-normal italic leading-tight text-white/90">
              One owner. No handoffs.
            </p>
          </div>
        </div>

        <div>
          <p className="font-mono text-sm uppercase tracking-[0.22em] text-[#f97316]">
            {greeting},
          </p>
          <p className="font-bricolage mt-2 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
            I&apos;m Kaium Al Limon.
          </p>
          <div className="mt-5 space-y-4 text-[15px] leading-7 sm:mt-6 sm:space-y-5 sm:text-base sm:leading-8 text-white/65">
            <p>
              I&apos;m a software engineer who enjoys turning ideas and complex
              problems into practical, well-engineered software.
            </p>
            <p>
              A Computer Science &amp; Engineering graduate from{" "}
              <a
                href="https://www.uiu.ac.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline decoration-[#f97316]/60 underline-offset-4 transition-colors hover:decoration-[#f97316]"
              >
                United International University (UIU)
              </a>
              , I specialize in cross-platform mobile development with Flutter,
              modern web applications with Next.js, and backend engineering. I
              care about clean architecture, thoughtful user experiences,
              performance, and building software that solves actual problems.
            </p>
            <p>
              Over the years, I&apos;ve worked on several academic, personal,
              and collaborative projects, taking ideas from initial concepts to
              functional products.
            </p>
          </div>

          <dl className="mt-8 divide-y sm:mt-10 divide-white/10 border-y border-white/10">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f97316]">
                  {fact.label}
                </dt>
                <dd className="text-sm font-medium text-white/85">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
    </section>
  );
}
