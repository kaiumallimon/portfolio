"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RiGithubLine } from "@remixicon/react";
import { IProject } from "@/lib/models";
import { DeviceMockup } from "./device-mockup";
import PixelCard from "@/components/PixelCard";

interface ProjectCardProps {
  project: Partial<IProject>;
  isHighlighted?: boolean;
  onHover?: (slug: string | null) => void;
}

export function ProjectCard({ project, isHighlighted = false, onHover }: ProjectCardProps) {
  const slug = project.slug || (project._id ? String(project._id) : "");
  const title = project.title || project.name || "Untitled";
  const summary = project.summary || project.short_details || "";
  const demoUrl = project.demoUrl || project.live_url;
  const githubUrl = project.githubUrl || project.github_url;
  const tags = project.tags && project.tags.length > 0 ? project.tags : project.technologies || [];
  const isMobile =
    project.category?.toLowerCase().includes("mobile") ||
    project.client?.toLowerCase() === "mobile";
  const categoryLabel = project.category || (isMobile ? "Mobile App" : "Full-Stack Web App");

  return (
    <article
      id={slug ? `project-${slug}` : undefined}
      onMouseEnter={() => slug && onHover?.(slug)}
      onMouseLeave={() => onHover?.(null)}
      onFocusCapture={() => slug && onHover?.(slug)}
      onBlurCapture={() => onHover?.(null)}
      className={`group relative flex h-full scroll-mt-24 flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#050308] transition duration-500 hover:-translate-y-1.5 ${
        isHighlighted
          ? "shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
          : "hover:shadow-[0_24px_70px_rgba(0,0,0,0.55)]"
      }`}
    >
      <PixelCard colors={["#431407", "#9a3412", "#f97316"]} gap={7} speed={35} opacity={0.35} radius={12} className="flex-1" style={{ width: "100%", height: "100%" }}>
        <div className="flex h-full w-full flex-col">
      <Link
        href={`/projects/${slug}`}
        aria-label={`Open ${title}`}
        className="relative block aspect-[16/10] shrink-0 cursor-pointer overflow-hidden"
      >
        <span aria-hidden="true" className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "28px 28px", maskImage: "radial-gradient(ellipse at center, black 55%, transparent 100%)" }} />
        <div className="absolute inset-0 flex items-center justify-center transition duration-700 ease-out scale-[0.7] group-hover:scale-[0.73]">
          <DeviceMockup type={isMobile ? "mobile" : "web"} category={categoryLabel} title={title} slug={project.slug} />
        </div>
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#fdba74] backdrop-blur-md">
          {categoryLabel}
        </span>
        <span className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-[#f97316] text-zinc-950 opacity-0 transition duration-300 group-hover:opacity-100">
          <ArrowUpRight className="size-5" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col bg-white/[0.03] p-5">
        <h3 className="font-bricolage text-xl font-semibold leading-tight tracking-tight text-white">
          <Link href={`/projects/${slug}`} className="transition-colors hover:text-[#fdba74]">
            {title}
          </Link>
        </h3>
        {summary && <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/55">{summary}</p>}
        {tags.length > 0 && (
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white/40">
            {tags.slice(0, 4).join("  ·  ")}
          </p>
        )}
        <div className="mt-auto flex items-center gap-5 pt-4 text-sm [margin-top:auto]">
          <Link href={`/projects/${slug}`} className="font-semibold text-white transition-colors hover:text-[#fdba74]">
            Overview
          </Link>
          {demoUrl && (
            <a href={demoUrl.startsWith("http") ? demoUrl : `https://${demoUrl}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-white/50 transition-colors hover:text-white">
              Live <ArrowUpRight className="size-3.5" />
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="ml-auto flex items-center gap-1.5 text-white/50 transition-colors hover:text-white">
              <RiGithubLine className="size-4" /> Code
            </a>
          )}
        </div>
      </div>
        </div>
      </PixelCard>
    </article>
  );
}
