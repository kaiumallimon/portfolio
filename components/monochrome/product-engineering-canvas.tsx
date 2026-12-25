"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CloudUpload,
  Database,
  Server,
  Smartphone,
  Users,
} from "lucide-react";

const NODES = [
  {
    id: "users",
    label: "Users",
    title: "Real people, real constraints",
    detail:
      "I start from the person using the product, their device, network, and the job they need finished.",
    meta: "Product thinking",
    icon: Users,
    className:
      "lg:left-[2%] lg:top-[24%] lg:w-48 lg:[transform:perspective(900px)_rotateY(24deg)_rotate(-2deg)]",
  },
  {
    id: "app",
    label: "Flutter App",
    title: "One codebase, native feel",
    detail:
      "Cross-platform mobile interfaces with deliberate states, smooth motion, and performance kept visible from day one.",
    meta: "Flutter · Dart",
    icon: Smartphone,
    className:
      "lg:left-[21%] lg:top-[10%] lg:w-56 lg:[transform:perspective(900px)_rotateY(13deg)_rotate(-1deg)]",
  },
  {
    id: "api",
    label: "Next.js API",
    title: "The product brain",
    detail:
      "Typed APIs, authentication, business rules, and admin workflows designed as one coherent system.",
    meta: "Next.js · TypeScript",
    icon: Server,
    className: "lg:left-1/2 lg:top-[2%] lg:w-64 lg:-translate-x-1/2",
  },
  {
    id: "data",
    label: "Database",
    title: "Data with a shape",
    detail:
      "Models, indexes, migrations, and access rules planned around how the product will actually grow.",
    meta: "PostgreSQL · MongoDB",
    icon: Database,
    className:
      "lg:right-[21%] lg:top-[10%] lg:w-56 lg:[transform:perspective(900px)_rotateY(-13deg)_rotate(1deg)]",
  },
  {
    id: "ship",
    label: "Deployment",
    title: "Shipped, not just finished",
    detail:
      "Builds, releases, monitoring, and iteration close the loop from first sketch to final release.",
    meta: "CI/CD · Vercel · Stores",
    icon: CloudUpload,
    className:
      "lg:right-[2%] lg:top-[24%] lg:w-48 lg:[transform:perspective(900px)_rotateY(-24deg)_rotate(2deg)]",
  },
] as const;

export function ProductEngineeringCanvas() {
  const [activeId, setActiveId] = useState<(typeof NODES)[number]["id"]>("api");
  const reduce = useReducedMotion();
  const active = NODES.find((node) => node.id === activeId) ?? NODES[2];

  return (
    <section
      className="engineering-canvas relative bg-[#050308] px-3 pb-4 sm:px-4"
      aria-label="Product engineering canvas"
    >
      <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_50%_-10%,rgba(82,39,255,0.5),transparent_55%),linear-gradient(180deg,#120a24_0%,#0b0616_58%,#050308_100%)] text-white">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-64 opacity-90"
          style={{
            background:
              "radial-gradient(ellipse 34rem 9rem at 8% 108%, rgba(255,159,252,.28), transparent 68%), radial-gradient(ellipse 42rem 11rem at 38% 112%, rgba(82,39,255,.38), transparent 70%), radial-gradient(ellipse 38rem 10rem at 72% 110%, rgba(255,159,252,.22), transparent 68%), radial-gradient(ellipse 30rem 8rem at 98% 106%, rgba(139,92,246,.32), transparent 68%)",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto w-[min(1160px,calc(100%-2rem))] pb-14 pt-4 sm:pb-16">
          <div className="relative grid gap-3 sm:grid-cols-2 lg:block lg:h-[330px]">
            {NODES.map((node) => {
              const Icon = node.icon;
              const selected = node.id === activeId;
              const darkCard = node.id === "ship" && !selected;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  aria-pressed={selected}
                  className={`group relative z-10 flex min-h-40 w-full cursor-pointer flex-col items-start justify-between gap-8 rounded-[1.35rem] border p-5 text-left shadow-[0_28px_60px_rgba(0,0,0,0.38)] transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff9ffc] lg:absolute ${node.className} ${
                    selected
                      ? "border-[#ff9ffc] bg-[#ff9ffc] text-zinc-950"
                      : darkCard
                        ? "border-white/15 bg-zinc-950 text-white hover:border-[#ff9ffc]/70"
                        : "border-white/70 bg-white/95 text-zinc-950 hover:border-[#ff9ffc]"
                  }`}
                >
                  <span className="flex w-full items-start justify-between gap-3">
                    <span
                      className={`flex size-10 items-center justify-center rounded-full ${
                        selected
                          ? "bg-zinc-950 text-[#ff9ffc]"
                          : darkCard
                            ? "bg-white/10 text-[#ff9ffc]"
                            : "bg-violet-100 text-violet-700"
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`size-2.5 rounded-full ${
                        selected ? "bg-zinc-950" : "bg-[#ff9ffc]"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                  <span>
                    <span className="font-display block text-xl font-semibold tracking-[-0.03em]">
                      {node.label}
                    </span>
                    <span
                      className={`mt-1 block text-xs font-medium uppercase tracking-[0.14em] ${
                        selected
                          ? "text-zinc-700"
                          : darkCard
                            ? "text-white/60"
                            : "text-zinc-500"
                      }`}
                    >
                      {node.meta}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={active.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 mx-auto mt-6 grid max-w-3xl gap-2 rounded-[1.5rem] border border-white/15 bg-white/[0.06] px-6 py-5 text-center shadow-[0_24px_60px_rgba(0,0,0,0.28)] backdrop-blur-md sm:grid-cols-[220px_1fr] sm:text-left"
            aria-live="polite"
          >
            <p className="font-display text-2xl font-semibold leading-tight tracking-[-0.03em]">
              {active.title}
            </p>
            <p className="text-sm leading-6 text-white/85">{active.detail}</p>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
