"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { RiGithubLine, RiLinkedinLine } from "@remixicon/react";
import { ISiteSettings } from "@/lib/models";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";

const NAV = [
  { label: "About", href: "/#about" },
  { label: "Stack", href: "/#stack" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Recognition", href: "/#recognition" },
  { label: "Contact", href: "/contact" },
];

export function MonochromeFooter({ settings }: { settings: Partial<ISiteSettings> }) {
  const shouldReduceMotion = useReducedMotion();
  const socials = [
    { label: "LinkedIn", href: settings.linkedinUrl || "https://linkedin.com/in/kaiumallimon", Icon: RiLinkedinLine },
    { label: "GitHub", href: settings.githubUrl || "https://github.com/kaiumallimon", Icon: RiGithubLine },
  ];
  return (
    <footer className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden border-t border-white/10 bg-[#050308] pt-10 sm:pt-14 text-white">
      <motion.div initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: DURATION_NORMAL, ease: EASE_OUT }} className="mx-auto w-[min(1160px,calc(100%-2rem))]">
        <div className="flex flex-col gap-8 pb-10 sm:gap-10 sm:pb-12 md:flex-row md:items-start md:justify-between">
          <div>
            <Link href="/" className="font-tiny5 text-3xl text-white transition hover:text-[#f97316]">KAL<span className="text-[#f97316]">.</span></Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/50">Product engineer building complete software, from first sketch to final release.</p>
            <p className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/40"><span className="size-2 rounded-full bg-[#f97316]" /> Dhaka, Bangladesh · UTC+6</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 sm:gap-x-14 gap-y-3 text-sm">
            {NAV.map((item) => (
              <Link key={item.label} href={item.href} className="text-white/60 transition hover:text-[#fdba74]">{item.label}</Link>
            ))}
          </nav>
          <div className="flex flex-col items-start gap-4">
            <div className="flex gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-white/70 transition hover:-translate-y-0.5 hover:border-[#f97316]/70 hover:text-[#fdba74]">
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="group inline-flex cursor-pointer items-center gap-2 text-sm text-white/60 transition hover:text-[#fdba74]">
              Back to top <ArrowUp className="size-4 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 font-mono text-[11px] text-white/40">
          <span>© {new Date().getFullYear()} Kaium Al Limon</span>
          <span>Built with Next.js · Deployed on Vercel</span>
        </div>
      </motion.div>
      <div aria-hidden className="pointer-events-none flex select-none items-center justify-center overflow-hidden text-center">
        <span className="font-tiny5 translate-y-[33%] whitespace-nowrap text-[19vw] font-normal uppercase leading-[0.72] text-white/[0.07] sm:text-[120px] md:text-[170px] lg:text-[220px] xl:text-[270px]">LIMON</span>
      </div>
    </footer>
  );
}
