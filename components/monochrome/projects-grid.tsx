"use client";

import React, { useRef, useState } from "react";
import { BlurHeading } from "./blur-heading";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { IProject } from "@/lib/models";
import { ProjectCard } from "./project-card";
import { DeviceMockup } from "./device-mockup";

interface MonochromeProjectsProps { projects: Partial<IProject>[]; }

export function MonochromeProjects({ projects }: MonochromeProjectsProps) {
  const shouldReduceMotion = useReducedMotion();
  const displayProjects = projects.slice(0, 4);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(displayProjects.length, Math.floor(v * (displayProjects.length + 1)));
    setActive((prev) => (prev === idx ? prev : idx));
  });
  const current = displayProjects[Math.min(active, displayProjects.length - 1)];
  const title = current?.title || current?.name || "Untitled";
  const summary = current?.summary || current?.short_details || "";
  const tags = (current?.tags?.length ? current.tags : current?.technologies) || [];
  const slug = current?.slug || "";

  const header = (
    <div>
      <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
        <span className="size-1.5 rounded-full bg-[#f97316]" aria-hidden="true" />
        Selected Work
      </p>
      <BlurHeading main="Products with a" accent="point of view." className="font-bricolage mt-5 text-balance text-[clamp(1.9rem,8vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl" />
    </div>
  );

  if (shouldReduceMotion) {
    return (
      <section id="projects" className="py-24 text-zinc-100 sm:py-32">
        {header}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {displayProjects.map((p, i) => <ProjectCard key={p.slug || i} project={p} />)}
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="text-zinc-100">
      <div ref={trackRef} className="relative h-[540vh]">
        <div className="sticky top-0 grid h-[100svh] items-center gap-2 overflow-hidden py-14 sm:gap-10 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            {header}
            <div className="mt-4 border-t border-white/10 pt-4 sm:mt-12 sm:pt-8" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                  {active < displayProjects.length ? (
                    <>
                      <p className="font-mono text-sm tabular-nums text-[#f97316]">
                        {String(active + 1).padStart(2, "0")} / {String(displayProjects.length).padStart(2, "0")}
                        {current?.category ? <span className="text-white/40"> · {current.category}</span> : null}
                      </p>
                      <h3 className="font-bricolage mt-2 h-[3.4rem] overflow-hidden text-[clamp(1.35rem,6vw,1.5rem)] sm:text-[clamp(1.5rem,2.8vw,2rem)] sm:h-[4.5rem] line-clamp-2 font-semibold leading-[1.12] tracking-tight text-white"><Link href={`/projects/${slug}`} className="cursor-pointer transition hover:text-[#fdba74]">{title}</Link></h3>
                      <p className="mt-1 h-[2.8rem] line-clamp-2 sm:line-clamp-3 text-sm leading-6 sm:mt-4 sm:h-[5.25rem] sm:text-base sm:leading-7 text-white/60">{summary || ""}</p>
                      {tags.length > 0 && (
                        <div className="mt-3 flex min-h-0 flex-wrap overflow-hidden max-h-[2rem] sm:max-h-none sm:mt-6 sm:min-h-[4.5rem] content-start gap-2">
                          {tags.slice(0, 5).map((tag) => (
                            <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">{tag}</span>
                          ))}
                        </div>
                      )}
                      <Link href={`/projects/${slug}`} className="group mt-3 inline-flex sm:mt-8 items-center gap-2 text-sm font-semibold text-white transition hover:text-[#fdba74]">
                        View project <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </>
                  ) : (
                    <>
                      <p className="font-mono text-sm tabular-nums text-[#f97316]">+ / {String(displayProjects.length).padStart(2, "0")}<span className="text-white/40"> · More work</span></p>
                      <h3 className="font-bricolage mt-2 h-[3.4rem] overflow-hidden text-[clamp(1.35rem,6vw,1.5rem)] sm:text-[clamp(1.5rem,2.8vw,2rem)] sm:h-[4.5rem] line-clamp-2 font-semibold leading-[1.12] tracking-tight text-white">Looking for more work?</h3>
                      <p className="mt-1 h-[2.8rem] line-clamp-2 sm:line-clamp-3 text-sm leading-6 sm:mt-4 sm:h-[5.25rem] sm:text-base sm:leading-7 text-white/60">Mobile apps, web platforms, desktop tools, and open source. The full archive has every build with its stack and story.</p>
                      <div className="mt-3 flex min-h-0 flex-wrap overflow-hidden max-h-[2rem] sm:max-h-none sm:mt-6 sm:min-h-[4.5rem] content-start gap-2">
                        {["Mobile", "Web", "Desktop", "Open source"].map((tag) => (
                          <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">{tag}</span>
                        ))}
                      </div>
                      <Link href="/projects" prefetch={false} className="group mt-3 inline-flex sm:mt-8 items-center gap-2 text-sm font-semibold text-white transition hover:text-[#fdba74]">
                        See all projects <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="overflow-hidden">
            <motion.div animate={{ x: `-${active * 100}%` }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="flex w-full">
              {displayProjects.map((p, i) => {
                const m = p.category?.toLowerCase().includes("mobile") || p.client?.toLowerCase() === "mobile";
                return (
                  <div key={p.slug || i} className="w-full shrink-0">
                    <Link href={`/projects/${p.slug || ""}`} className="group relative flex h-[26svh] min-h-[170px] cursor-pointer items-center justify-center overflow-hidden sm:h-[520px]">
                      <DeviceMockup type={m ? "mobile" : "web"} category={p.category || (m ? "Mobile App" : "Full-Stack Web App")} title={p.title || p.name || "Untitled"} slug={p.slug} />
                    </Link>
                  </div>
                );
              })}
              <div className="w-full shrink-0">
                <Link href="/projects" prefetch={false} className="group relative flex h-[26svh] min-h-[170px] cursor-pointer items-center justify-center overflow-hidden sm:h-[520px]" aria-label="See all projects">
                  <div className="relative h-[78%] w-[82%]">
                    <div className="absolute left-0 top-8 w-[62%] -rotate-6 opacity-70 transition-transform duration-500 group-hover:-rotate-9"><DeviceMockup type="web" category="Full-Stack Web App" title="More web projects" /></div>
                    <div className="absolute bottom-0 right-0 h-full w-[42%] rotate-6 transition-transform duration-500 group-hover:rotate-9"><DeviceMockup type="mobile" category="Mobile App" title="More mobile projects" /></div>
                  </div>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
