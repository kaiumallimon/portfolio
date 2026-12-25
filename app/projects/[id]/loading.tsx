import React from "react";
import { MonochromeHeader } from "@/components/monochrome/header";
import GradientASCII from "@/components/GradientASCII";

const bar = "animate-pulse rounded-full bg-white/10";

export default function ProjectDetailLoading() {
  return (
    <div className="min-h-screen bg-[#050308] text-zinc-100 selection:bg-[#f97316] selection:text-zinc-950">
      <div className="mx-auto flex min-h-screen w-[min(1160px,calc(100%-2rem))] flex-col justify-between">
        <div>
          <MonochromeHeader />
          <section className="relative -mt-24 overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-44 -mx-[max(1rem,calc((100vw-1160px)/2))] px-[max(1rem,calc((100vw-1160px)/2))]">
            <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true">
              <GradientASCII className="h-full w-full" colors={["#431407", "#9a3412", "#f97316", "#fed7aa"]} shape="horizon" cellSize={18} density={0.35} glyphOpacity={0.4} glow={0.12} flicker={0.15} softness={0.65} scale={1} flow={0.5} speed={0.7} gradientOpacity={0.4} grain={0.08} intro={false} dpr={1.25} />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,3,8,0.6)_0%,rgba(5,3,8,0.15)_35%,transparent_60%,rgba(5,3,8,0.9)_100%)]" aria-hidden="true" />
            <div className="pointer-events-none absolute left-1/3 top-1/2 h-[240px] w-[min(520px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f97316]/15 blur-[110px] sm:h-[320px]" aria-hidden="true" />
            <div className="relative space-y-6">
              <div className="mb-8 flex items-center justify-between">
                <div className={`${bar} h-3.5 w-48`} />
                <div className={`${bar} h-3.5 w-24`} />
              </div>
              <div className="h-6 w-28 animate-pulse rounded-full border border-[#f97316]/35 bg-[#f97316]/10" />
              <div className="space-y-3">
                <div className={`${bar} h-12 w-2/3 max-w-lg sm:h-16`} />
                <div className={`${bar} h-4 w-full max-w-2xl`} />
                <div className={`${bar} h-4 w-4/5 max-w-xl`} />
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="h-12 w-36 animate-pulse rounded-full bg-white/85" />
                <div className="h-12 w-48 animate-pulse rounded-full border border-white/25 bg-black/30" />
              </div>
              <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                {[64, 64, 96, 80].map((w, i) => <div key={i} className={`${bar} h-3.5`} style={{ width: w }} />)}
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {[72, 60, 88, 68].map((w, i) => <div key={i} className="h-7 animate-pulse rounded-full border border-white/10 bg-white/[0.04]" style={{ width: w }} />)}
              </div>
            </div>
          </section>
          <div className="relative flex h-[420px] w-full items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] sm:h-[480px] sm:rounded-[1.75rem] md:h-[520px]">
            <div className="h-3/4 w-full max-w-md animate-pulse rounded-[1.5rem] border border-white/10 bg-white/[0.05]" />
          </div>
          <section className="space-y-6 py-10 sm:py-14">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] sm:rounded-[1.75rem]">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3 sm:px-6">
                <div className={`${bar} h-3.5 w-24`} />
                <div className={`${bar} h-3.5 w-32`} />
              </div>
              <div className="space-y-3 p-5 sm:p-8">
                <div className={`${bar} h-5 w-1/3`} />
                <div className={`${bar} h-4 w-full`} />
                <div className={`${bar} h-4 w-11/12`} />
                <div className={`${bar} h-4 w-4/5`} />
              </div>
            </div>
          </section>
        </div>
        <div className="h-56 w-full bg-[#050308]" />
      </div>
    </div>
  );
}
