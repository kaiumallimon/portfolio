"use client";

import Image from "next/image";
import BlurText from "@/components/BlurText";
import { motion } from "framer-motion";
import {
  RiArrowDownLine,
  RiArrowRightUpLine,
} from "@remixicon/react";
import GradientASCII from "@/components/GradientASCII";
import { AnimatedButton } from "./animated-button";
import { ProcessTimeline } from "./process-timeline";
import {
  SiDart,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

import type { ISiteSettings } from "@/lib/models";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";

interface HeroProps {
  settings: ISiteSettings;
  coverRef?: React.RefObject<HTMLDivElement | null>;
}

const MARQUEE = [
  { label: "Flutter", icon: SiFlutter, color: "#54C5F8" },
  { label: "Dart", icon: SiDart, color: "#0175C2" },
  { label: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { label: "React", icon: SiReact, color: "#61DAFB" },
  { label: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { label: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
  { label: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { label: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { label: "MySQL", icon: SiMysql, color: "#4479A1" },
  { label: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { label: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { label: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
  { label: "Figma", icon: SiFigma, color: "#F24E1E" },
  { label: "Git", icon: SiGit, color: "#F05032" },
  { label: "Vercel", icon: SiVercel, color: "#ffffff" },
];


export function MonochromeHero({ settings, coverRef }: HeroProps) {
  const name = settings?.name || "Kaium Al Limon";

  return (
    <section
      className="hero-redesign relative -mt-20 overflow-hidden text-white"
      style={{ backgroundColor: "#050308" }}
    >
      <div className="absolute inset-0" aria-hidden="true">
        <GradientASCII
          className="h-full w-full"
          colors={["#431407", "#9a3412", "#f97316", "#fed7aa"]}
          shape="horizon"
          cellSize={18}
          density={0.35}
          glyphOpacity={0.4}
          glow={0.12}
          flicker={0.15}
          softness={0.65}
          scale={1}
          flow={0.5}
          speed={0.7}
          gradientOpacity={0.4}
          grain={0.08}
          mouseInteraction
          scrambleRadius={0.1}
          clickEffect="wave"
          intro={false}
          dpr={1.25}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,3,8,0.58)_0%,rgba(5,3,8,0.12)_30%,transparent_58%,rgba(5,3,8,0.82)_100%)]"
        aria-hidden="true"
      />

      {/* Soft ambient halo, like Arche Mailbox login */}
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] h-[300px] w-[min(640px,90vw)] sm:h-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f97316]/15 blur-[110px]"
        aria-hidden="true"
      />

      <div
        ref={coverRef}
        className="relative mx-auto flex min-h-[100svh] w-[min(88rem,calc(100%-2rem))] flex-col justify-end pb-24 pt-32 sm:w-[min(88rem,calc(100%-2.5rem))] sm:pb-32 sm:pt-36 lg:pt-40"
      >
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex w-full flex-col items-center">
            <div className="hero-seq hero-seq-1 mb-6 flex flex-col items-center pt-10 sm:mb-8 sm:pt-16 text-center">
              <span className="relative block size-20 sm:size-24 overflow-hidden rounded-full shadow-[0_0_0_2px_rgba(249,115,22,0.35),0_18px_60px_rgba(249,115,22,0.35)]">
                <Image
                  src="/bordered.webp"
                  alt={name}
                  fill
                  sizes="96px"
                  className="rounded-full object-cover object-top brightness-110"
                  priority
                />
              </span>
              <span className="mt-4 block text-base font-semibold tracking-tight">
                {name}
              </span>
              <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.18em] text-white/60">
                CSE Graduate · Product Engineer
              </span>
            </div>

            <h1 className="font-serif-display max-w-6xl text-balance text-[clamp(2.6rem,11vw,4.4rem)] font-normal leading-[0.95] tracking-[-0.04em] drop-shadow-[0_4px_36px_rgba(0,0,0,0.55)] sm:text-8xl sm:leading-[0.9] lg:text-[8.25rem]">
              <BlurText text="I own the product from" startDelay={700} animateBy="words" effect="focus" delay={90} stepDuration={0.35} blur={10} className="inline" />{" "}
              <em className="bg-[linear-gradient(100deg,#f97316,#fdba74_58%,#ffffff)] bg-clip-text font-normal italic text-transparent">
                <BlurText text="first sketch" startDelay={1150} animateBy="words" effect="focus" delay={90} stepDuration={0.35} blur={10} className="inline" />
              </em>{" "}
              <BlurText text="to final release." startDelay={1400} animateBy="words" effect="focus" delay={90} stepDuration={0.35} blur={10} className="inline" />
            </h1>

            <div className="hero-seq hero-seq-2 mt-7 flex flex-col items-center gap-6 sm:mt-9 sm:gap-7">
              <p className="max-w-5xl text-balance text-[15px] leading-7 sm:text-base text-white/78 drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)] sm:text-lg sm:leading-8">
                I turn rough product ideas into complete, release-ready
                software: planning the experience, designing the interface,
                building the Flutter app and Next.js platform, wiring APIs
                and data, then testing, deploying, and iterating after
                launch. One owner from the first decision to the final
                release, with no handoffs or half-built features.
              </p>

              <div className="flex w-full flex-col items-center justify-center gap-3 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:flex-wrap">
                <AnimatedButton href="#projects" icon={RiArrowDownLine}>
                  View projects
                </AnimatedButton>
                <AnimatedButton
                  href="/contact"
                  prefetch={false}
                  variant="ghost"
                  icon={RiArrowRightUpLine}
                >
                  Let&apos;s talk
                </AnimatedButton>
              </div>
            </div>
          </div>

        </motion.div>

        <ProcessTimeline />
      </div>

      <div
        className="absolute inset-x-0 bottom-0 overflow-hidden border-y border-white/10 bg-black/35 py-4 backdrop-blur-md [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        aria-hidden="true"
      >
        <div className="portfolio-marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
            >
              {MARQUEE.map(({ label, icon: Icon, color }) => (
                <span
                  key={label}
                  className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-white/75"
                >
                  <Icon className="size-[18px] shrink-0" style={{ color }} />
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
