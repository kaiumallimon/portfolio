"use client";

import React from "react";
import { SectionHeading } from "./section-heading";
import { motion } from "framer-motion";
import { CountUp, EASE_OUT, DURATION_NORMAL } from "@/lib/motion";
import { SITE_STATS } from "@/lib/site-stats";

const CARD_STYLES = [
  "bg-[linear-gradient(145deg,#0099dc,#35b6f2)] text-white",
  "bg-[#f1f5f9] text-zinc-950 dark:bg-zinc-900 dark:text-zinc-50",
  "bg-lime-300 text-zinc-950",
  "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950",
];

export function MonochromeCommunityStats({
  githubStars,
}: {
  githubStars?: number | null;
}) {

  const stats = [
    {
      label: "Years in Software Development",
      value: SITE_STATS.yearsInSoftwareDevelopment,
    },
    { label: "Competitions", value: SITE_STATS.competitions },
    { label: "Wins & Top 3s", value: SITE_STATS.winsAndTop3s },
    ...(typeof githubStars === "number"
      ? [{ label: "GitHub Stars", value: String(githubStars) }]
      : []),
  ];

  return (
    <section>
      <SectionHeading eyebrow="Milestones" title="Proof of progress." />

      <motion.dl
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }}
        className={`grid gap-4 sm:grid-cols-2 ${
          stats.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className={`flex min-h-48 flex-col justify-between rounded-[1.75rem] p-6 shadow-[0_24px_60px_rgba(2,132,199,0.08)] ${
              CARD_STYLES[index % CARD_STYLES.length]
            }`}
          >
            <dt className="max-w-40 text-sm font-medium leading-6 opacity-75">
              {stat.label}
            </dt>
            <dd className="font-display mt-10 text-6xl font-semibold tracking-[-0.05em] tabular-nums">
              <CountUp value={stat.value} delay={index * 0.06} />
            </dd>
          </motion.div>
        ))}
      </motion.dl>

      <div className="stripe-divider h-8 w-full border-t border-zinc-200 dark:border-zinc-800" />
    </section>
  );
}
