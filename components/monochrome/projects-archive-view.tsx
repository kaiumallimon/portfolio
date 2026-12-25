"use client";

import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { Reveal } from "./reveal";
import BlurText from "@/components/BlurText";
import dynamic from "next/dynamic";
import { RiSearchLine, RiCloseLine, RiLoader4Line } from "@remixicon/react";
import { IProject, ISiteSettings } from "@/lib/models";
import { PaginatedProjectsResult } from "@/lib/data-service";
import { MonochromeHeader } from "./header";
import { ProjectCard } from "./project-card";
import GradientASCII from "@/components/GradientASCII";
import { ProjectConstellation } from "./project-constellation";

const MonochromeFooter = dynamic(
  () => import("./footer").then((m) => m.MonochromeFooter),
  {
    loading: () => (
      <div className="h-56 w-full bg-[#050308]" />
    ),
  }
);

/**
 * Editable description copy template for the Projects Archive hero.
 * Tokens {count} and {techs} are derived from data or fallback list.
 */
export const ARCHIVE_HERO_DESCRIPTION_TEMPLATE =
  "Curated archive of {count} projects across mobile apps, web systems, APIs and AI, built with {techs}.";

/**
 * Top technologies featured in the description copy. Tweak this array to adjust highlighted stack.
 */
export const ARCHIVE_HERO_TOP_TECHS = ["Flutter", "Next.js", "TypeScript", "Python"];

/**
 * Formats the archive hero description using the template and project dataset.
 */
export function formatArchiveDescription(
  count: number,
  template = ARCHIVE_HERO_DESCRIPTION_TEMPLATE,
  topTechs = ARCHIVE_HERO_TOP_TECHS
): string {
  const techsFormatted = topTechs.slice(0, 4).join(", ");
  return template
    .replace("{count}", String(count))
    .replace("{techs}", techsFormatted);
}

interface ProjectsArchiveViewProps {
  projects?: Partial<IProject>[];
  allProjects?: Partial<IProject>[];
  initialPaginated?: PaginatedProjectsResult;
  settings: ISiteSettings;
}

export function ProjectsArchiveView({
  projects,
  allProjects,
  initialPaginated,
  settings,
}: ProjectsArchiveViewProps) {
  // Global dataset of all projects: used for hero description, constellation, and global stats
  const globalProjects = useMemo(() => {
    return allProjects || projects || [];
  }, [allProjects, projects]);

  // Server-side paginated list of projects currently loaded on the screen (starts with 10)
  const [displayedProjects, setDisplayedProjects] = useState<Partial<IProject>[]>(() => {
    if (initialPaginated?.projects) return initialPaginated.projects;
    return globalProjects.slice(0, 10);
  });

  const [page, setPage] = useState<number>(initialPaginated?.page || 1);
  const [hasMore, setHasMore] = useState<boolean>(() => {
    if (initialPaginated) return initialPaginated.hasMore;
    return globalProjects.length > 10;
  });

  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [totalMatching, setTotalMatching] = useState<number>(() => {
    if (initialPaginated) return initialPaginated.totalMatching;
    return globalProjects.length;
  });

  // Global matching slugs for search highlighting in constellation
  const [matchingSlugs, setMatchingSlugs] = useState<Set<string>>(() => {
    if (initialPaginated?.matchingSlugs) return new Set(initialPaginated.matchingSlugs);
    return new Set(globalProjects.map((p) => p.slug || (p._id ? String(p._id) : "")));
  });

  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const isInitialMount = useRef(true);

  // 1. Server-side Search with 250ms debounce
  useEffect(() => {
    // Avoid double fetch on initial render
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const q = searchQuery.trim();
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(
          `/api/projects?page=1&limit=10&q=${encodeURIComponent(q)}`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data: PaginatedProjectsResult = await res.json();
          setDisplayedProjects(data.projects);
          setPage(1);
          setHasMore(data.hasMore);
          setTotalMatching(data.totalMatching);
          setMatchingSlugs(new Set(data.matchingSlugs));
        }
      } catch (err: unknown) {
        if ((err as Error).name !== "AbortError") {
          console.error("Failed to search projects:", err);
        }
      } finally {
        setIsSearching(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  // 2. Load More handler (fetches next page from server)
  const loadMore = useCallback(async () => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    const nextPage = page + 1;
    const q = searchQuery.trim();

    try {
      const [res] = await Promise.all([
        fetch(`/api/projects?page=${nextPage}&limit=10&q=${encodeURIComponent(q)}`),
        new Promise((resolve) => setTimeout(resolve, 500)), // Smooth transition so loading animation is visible
      ]);

      if (res.ok) {
        const data: PaginatedProjectsResult = await res.json();
        setDisplayedProjects((prev) => {
          const existingIds = new Set(prev.map((p) => p.slug || String(p._id)));
          const fresh = data.projects.filter(
            (p) => !existingIds.has(p.slug || String(p._id))
          );
          return [...prev, ...fresh];
        });
        setPage(nextPage);
        setHasMore(data.hasMore);
        setTotalMatching(data.totalMatching);
      }
    } catch (err) {
      console.error("Failed to load more projects:", err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, hasMore, page, searchQuery]);

  // 3. Infinite Scroll Sentinel via IntersectionObserver
  useEffect(() => {
    if (!hasMore || isLoadingMore) return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMore();
        }
      },
      { rootMargin: "100px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, loadMore]);

  // 4. Handle clicking a constellation node: if not on screen yet, load all and scroll
  const handleSelectProject = useCallback(
    async (slug: string) => {
      const existing = document.getElementById(`project-${slug}`);
      if (existing) {
        existing.scrollIntoView({ behavior: "smooth", block: "center" });
        existing.classList.add("ring-2", "ring-[#f97316]");
        setTimeout(() => {
          existing.classList.remove("ring-2", "ring-[#f97316]");
        }, 1200);
        return;
      }

      // If project is on a subsequent page, load remaining projects
      try {
        const res = await fetch(
          `/api/projects?page=1&limit=50&q=${encodeURIComponent(searchQuery.trim())}`
        );
        if (res.ok) {
          const data: PaginatedProjectsResult = await res.json();
          setDisplayedProjects(data.projects);
          setHasMore(false);
          setTimeout(() => {
            const el = document.getElementById(`project-${slug}`);
            if (el) {
              el.scrollIntoView({ behavior: "smooth", block: "center" });
              el.classList.add("ring-2", "ring-[#f97316]");
              setTimeout(() => {
                el.classList.remove("ring-2", "ring-[#f97316]");
              }, 1200);
            }
          }, 150);
        }
      } catch (err) {
        console.error("Failed to jump to project:", err);
      }
    },
    [searchQuery]
  );

  const descriptionText = useMemo(() => {
    return formatArchiveDescription(globalProjects.length);
  }, [globalProjects.length]);

  return (
    <div className="min-h-screen bg-[#050308] text-zinc-100 selection:bg-[#f97316] selection:text-zinc-950">
      {/* Central Editorial Container */}
      <div id="main-content" className="flex min-h-screen flex-col justify-between">
        <div>
          {/* Header */}
          <MonochromeHeader />

          {/* Page Banner / Tightened Hero */}
          <section className="relative -mt-24 overflow-hidden border-b border-white/10 pb-12 pt-32 sm:pb-16 sm:pt-44">
            <div className="absolute inset-0" aria-hidden="true"><GradientASCII className="h-full w-full" colors={["#431407", "#9a3412", "#f97316", "#fed7aa"]} shape="horizon" cellSize={18} density={0.35} glyphOpacity={0.4} glow={0.12} flicker={0.15} softness={0.65} scale={1} flow={0.5} speed={0.7} gradientOpacity={0.4} grain={0.08} mouseInteraction scrambleRadius={0.1} clickEffect="wave" intro={false} dpr={1.25} /></div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,3,8,0.6)_0%,rgba(5,3,8,0.15)_35%,transparent_60%,rgba(5,3,8,0.92)_100%)]" aria-hidden="true" />
            <div className="pointer-events-none absolute left-1/3 top-1/2 h-[240px] w-[min(520px,90vw)] sm:h-[320px] -translate-y-1/2 rounded-full bg-[#f97316]/15 blur-[110px]" aria-hidden="true" />
            <Reveal><div className="relative mx-auto grid w-[min(1160px,calc(100%-2rem))] grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-12">
              {/* Left Column: Breadcrumb, H1, Description, Metadata row */}
              <div className="md:col-span-7 flex flex-col justify-center">
                <p className="mb-4 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#f97316]"><span className="size-2 rounded-full bg-[#f97316]" /> Projects</p>

                <div className="space-y-1.5">
                  <h1 className="font-bricolage text-[clamp(2.4rem,11vw,3rem)] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl"><BlurText text="Every build," animateBy="words" effect="focus" delay={90} stepDuration={0.35} blur={8} startDelay={350} className="inline" />{" "}<span className="font-serif-display font-normal italic text-[#fdba74]"><BlurText text="in one place." animateBy="words" effect="focus" delay={90} stepDuration={0.35} blur={8} startDelay={650} className="inline" /></span></h1>
                  <p className="mt-4 max-w-lg text-[15px] sm:mt-5 sm:text-base leading-7 text-white/60">
                    {descriptionText}
                  </p>
                </div>

                {/* Metadata Row — Plain, non-interactive text based on global dataset */}
                <div className="mt-6 flex flex-wrap items-center sm:mt-7 gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white/45">
                  <span>
                    {globalProjects.length} projects · Mobile & Web
                  </span>
                </div>
              </div>

              {/* Right Column: Cardless Constellation Visual with global project nodes */}
              <div className="md:col-span-5 flex items-center justify-center md:justify-end overflow-visible">
                <ProjectConstellation
                  projects={globalProjects}
                  hoveredSlug={hoveredSlug}
                  onHoverSlug={setHoveredSlug}
                  matchingSlugs={matchingSlugs}
                  onSelectProject={handleSelectProject}
                />
              </div>
            </div></Reveal>
          </section>

          {/* Search Bar */}
          <Reveal>
          <section className="mx-auto w-[min(1160px,calc(100%-2rem))] pb-2 pt-8 sm:pt-10">
            <div className="relative w-full max-w-xl">
              {isSearching ? (
                <RiLoader4Line className="absolute left-4 top-1/2 size-4 -translate-y-1/2 animate-spin text-[#f97316]" />
              ) : (
                <RiSearchLine className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/40" />
              )}
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, stack, keyword (Flutter, Next.js, etc.)..."
                className="w-full rounded-full border-2 border-white/10 bg-black/30 py-3.5 pl-11 pr-10 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#f97316]/40 focus:outline-none focus-visible:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer p-0.5 text-white/40 transition hover:text-white"
                  title="Clear search"
                  aria-label="Clear search"
                >
                  <RiCloseLine className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </section></Reveal>

          {/* Results Status Subtext */}
          <div className="mx-auto flex w-[min(1160px,calc(100%-2rem))] items-center justify-between py-5 font-mono text-xs text-white/45">
            <span>
              Showing {displayedProjects.length} of {totalMatching} {searchQuery ? "results" : "projects"}
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="cursor-pointer font-medium text-[#fdba74] hover:underline"
              >
                Reset search
              </button>
            )}
          </div>

          {/* Projects Grid */}
          <section className="mx-auto w-[min(1160px,calc(100%-2rem))] pb-16 sm:pb-24">
            {displayedProjects.length > 0 ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                  {displayedProjects.map((p, index) => {
                    const slug = p.slug || (p._id ? String(p._id) : `project-${index}`);
                    return (
                      <ProjectCard
                        key={slug}
                        project={p}
                        isHighlighted={hoveredSlug === slug}
                        onHover={setHoveredSlug}
                      />
                    );
                  })}
                </div>

                {/* When max displayed reached & still more to load: show loading animation */}
                {hasMore && (
                  <div ref={sentinelRef} className="pt-2 space-y-4">
                    {/* Skeleton Wireframe Preview Cards */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                      <div className="animate-pulse space-y-4 rounded-[1.75rem] border border-dashed border-white/10 bg-white/[0.03] p-5">
                        <div className="flex h-36 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03]">
                          <span className="size-2 animate-ping rounded-full bg-[#f97316]" />
                        </div>
                        <div className="space-y-2 pt-1">
                          <div className="h-3 w-20 rounded-full bg-white/10" />
                          <div className="h-4 w-44 rounded-full bg-white/10" />
                          <div className="h-3 w-5/6 rounded-full bg-white/[0.06]" />
                        </div>
                      </div>
                      <div className="animate-pulse space-y-4 rounded-[1.75rem] border border-dashed border-white/10 bg-white/[0.03] p-5 hidden sm:block">
                        <div className="flex h-36 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03]">
                          <span className="size-2 animate-ping rounded-full bg-[#f97316]" />
                        </div>
                        <div className="space-y-2 pt-1">
                          <div className="h-3 w-24 rounded-full bg-white/10" />
                          <div className="h-4 w-40 rounded-full bg-white/10" />
                          <div className="h-3 w-4/6 rounded-full bg-white/[0.06]" />
                        </div>
                      </div>
                    </div>

                    {/* Animated Loader Status Bar */}
                    <div className="py-6 flex flex-col items-center justify-center gap-1.5 text-center">
                      <div className="flex items-center gap-2 font-mono text-xs text-white/70">
                        <RiLoader4Line className="size-4 animate-spin text-[#f97316]" />
                        <span>Loading more projects...</span>
                      </div>
                      <span className="font-mono text-[10px] text-white/40">
                        {totalMatching - displayedProjects.length} remaining in archive
                      </span>
                    </div>
                  </div>
                )}

                {/* End of list banner when all projects are loaded */}
                {!hasMore && displayedProjects.length >= 10 && (
                  <div className="mt-10 py-6 text-center font-mono text-[11px] text-white/40">
                    All {totalMatching} projects loaded
                  </div>
                )}
              </div>
            ) : (
              /* Empty State */
              <div className="my-6 space-y-4 rounded-[1.75rem] border border-dashed border-white/10 bg-white/[0.03] p-8 text-center sm:p-12">
                <p className="font-mono text-sm text-white/60">
                  No projects match your search query &quot;{searchQuery}&quot;
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="cursor-pointer rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-white transition hover:border-[#f97316]/70 hover:text-[#fdba74]"
                >
                  Clear search
                </button>
              </div>
            )}
          </section>

          
        </div>

        {/* Footer */}
        <MonochromeFooter settings={settings} />
      </div>
    </div>
  );
}
