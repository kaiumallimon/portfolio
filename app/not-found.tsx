"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderGit2, User, Mail } from "lucide-react";
import { MonochromeHeader } from "@/components/monochrome/header";
import { MonochromeFooter } from "@/components/monochrome/footer";
import GradientASCII from "@/components/GradientASCII";
import { ISiteSettings } from "@/lib/models";

const DEFAULT_SETTINGS: Partial<ISiteSettings> = {
  name: "Kaium Al Limon",
  title: "Full-Stack Software Engineer",
  email: "kalimon291@gmail.com",
  githubUrl: "https://github.com/kaiumallimon",
  linkedinUrl: "https://linkedin.com/in/kaiumallimon",
};

const LINKS = [
  { label: "Projects", href: "/#projects", note: "Selected work", icon: FolderGit2 },
  { label: "About", href: "/#about", note: "Who I am", icon: User },
  { label: "Contact", href: "/contact", note: "Start a conversation", icon: Mail },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050308] text-zinc-100 selection:bg-[#f97316] selection:text-zinc-950">
      <MonochromeHeader />
      <main className="relative -mt-24 overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <GradientASCII className="h-full w-full" colors={["#431407", "#9a3412", "#f97316", "#fed7aa"]} shape="horizon" cellSize={18} density={0.35} glyphOpacity={0.4} glow={0.12} flicker={0.15} softness={0.65} scale={1} flow={0.5} speed={0.7} gradientOpacity={0.4} grain={0.08} mouseInteraction scrambleRadius={0.1} clickEffect="wave" intro={false} dpr={1.25} />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,3,8,0.6)_0%,rgba(5,3,8,0.15)_35%,transparent_60%,rgba(5,3,8,0.92)_100%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute left-1/2 top-[42%] h-[380px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f97316]/15 blur-[110px]" aria-hidden="true" />
        <section className="relative mx-auto flex min-h-[92vh] w-[min(1160px,calc(100%-2rem))] flex-col items-center justify-center pb-24 pt-44 text-center">
          <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#f97316]"><span className="size-2 rounded-full bg-[#f97316]" /> Error 404</p>
          <span className="font-tiny5 mt-4 select-none text-[120px] font-normal leading-none text-white sm:text-[180px] md:text-[220px]">4<span className="text-[#f97316]">0</span>4</span>
          <h1 className="font-bricolage mt-2 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            This page never made it to <span className="font-serif-display font-normal italic text-[#fdba74]">release.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-white/60">The link may be old, or the page moved. Everything that did ship is one click away.</p>
          <Link href="/" prefetch={false} className="group mt-9 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-[#f97316]">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" /> Back to home
          </Link>
          <div className="mt-14 grid w-full max-w-2xl gap-3 text-left sm:grid-cols-3">
            {LINKS.map((item, i) => (
              <Link key={item.label} href={item.href} prefetch={false} className="group relative cursor-pointer overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#f97316]/50 hover:shadow-[0_24px_60px_rgba(249,115,22,0.18)]">
                <span className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-[#f97316]/0 blur-2xl transition duration-300 group-hover:bg-[#f97316]/25" aria-hidden="true" />
                <span className="relative flex items-start justify-between">
                  <span className="flex size-11 items-center justify-center rounded-2xl border border-[#f97316]/30 bg-[#f97316]/10 text-[#fdba74]"><item.icon className="size-5" /></span>
                  <span className="font-mono text-xs text-white/35">0{i + 1}</span>
                </span>
                <span className="font-bricolage relative mt-8 flex items-center justify-between text-xl font-semibold text-white">{item.label}<span className="flex size-8 items-center justify-center rounded-full border border-white/15 text-white/50 transition group-hover:border-[#f97316] group-hover:bg-[#f97316] group-hover:text-zinc-950"><ArrowUpRight className="size-4" /></span></span>
                <span className="relative mt-1 block text-sm text-white/50">{item.note}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <MonochromeFooter settings={DEFAULT_SETTINGS} />
    </div>
  );
}
