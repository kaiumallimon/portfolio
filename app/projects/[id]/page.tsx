import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import dynamicImport from "next/dynamic";
import {
  ArrowLeft,
  ArrowUpRight,
  Star,
  GitFork,
  CircleDot,
  FileText,
  Code2,
  ExternalLink,
} from "lucide-react";
import { RiGithubLine } from "@remixicon/react";
import { MonochromeHeader } from "@/components/monochrome/header";
import { DeviceMockup } from "@/components/monochrome/device-mockup";
import { CaseStudySection } from "@/components/monochrome/case-study";
import { MonochromeReadmeRenderer } from "@/components/monochrome/monochrome-readme-renderer";
import { getProjectBySlugOrId, getSiteSettings } from "@/lib/data-service";
import { getRepoReadme, getRepoMeta, parseRepo } from "@/lib/github";
import { SITE_URL } from "@/lib/site";
import GradientASCII from "@/components/GradientASCII";
import { Reveal } from "@/components/monochrome/reveal";
import BlurText from "@/components/BlurText";
import { AnimatedButton } from "@/components/monochrome/animated-button";

const MonochromeFooter = dynamicImport(
  () =>
    import("@/components/monochrome/footer").then((m) => m.MonochromeFooter),
  {
    loading: () => (
      <div className="h-56 w-full bg-[#050308]" />
    ),
  }
);

export const dynamic = "force-dynamic";

type Params = { id: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await getProjectBySlugOrId(id);
  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested project case study could not be found.",
    };
  }

  const title = `${project.title || project.name} — Project Case Study`;
  const description =
    project.summary ||
    project.short_details ||
    project.description ||
    `Explore ${project.title || project.name}, built by Kaium Al Limon.`;

  const canonicalSlug = project.slug || id;
  const ogImageUrl = project.coverImage?.startsWith("http")
    ? project.coverImage
    : project.coverImage
    ? `${SITE_URL}${project.coverImage.startsWith("/") ? "" : "/"}${project.coverImage}`
    : `${SITE_URL}/og-image.png`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/projects/${canonicalSlug}`,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: `${SITE_URL}/projects/${canonicalSlug}`,
      siteName: "Kaium Al Limon Portfolio",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: "@kaiumallimon",
      creator: "@kaiumallimon",
      images: [ogImageUrl],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const [project, settings] = await Promise.all([
    getProjectBySlugOrId(id),
    getSiteSettings(),
  ]);

  if (!project) notFound();

  const title = project.title || project.name || "Project";
  const summary = project.summary || project.short_details || "";
  const description = project.description || "";
  const demoUrl = project.demoUrl || project.live_url;
  const githubUrl = project.githubUrl || project.github_url;
  const tags =
    project.tags && project.tags.length > 0
      ? project.tags
      : project.technologies || [];

  const isMobile =
    project.category?.toLowerCase().includes("mobile") ||
    project.client?.toLowerCase() === "mobile";

  const categoryLabel =
    project.category || (isMobile ? "Mobile App" : "Full-Stack Web App");

  // Fetch GitHub README and metadata using the fine-grained token from .env.local
  const [readme, meta] = await Promise.all([
    githubUrl ? getRepoReadme(githubUrl) : Promise.resolve(null),
    githubUrl ? getRepoMeta(githubUrl) : Promise.resolve(null),
  ]);

  const parsedRepo = parseRepo(githubUrl);
  const rawBase =
    parsedRepo
      ? `https://raw.githubusercontent.com/${parsedRepo.owner}/${parsedRepo.repo}/${meta?.defaultBranch || "main"}`
      : undefined;

  return (
    <div className="min-h-screen bg-[#050308] text-zinc-100 selection:bg-[#f97316] selection:text-zinc-950">
      {/* Central Editorial Container */}
      <div id="main-content" className="mx-auto flex min-h-screen w-[min(1160px,calc(100%-2rem))] flex-col justify-between">
        <div>
          {/* Header */}
          <MonochromeHeader />



          {/* Project Hero Header */}
          <Reveal><section className="relative -mt-24 overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-44 -mx-[max(1rem,calc((100vw-1160px)/2))] px-[max(1rem,calc((100vw-1160px)/2))]"><div className="absolute inset-0" aria-hidden="true"><GradientASCII className="h-full w-full" colors={["#431407","#9a3412","#f97316","#fed7aa"]} shape="horizon" cellSize={18} density={0.35} glyphOpacity={0.4} glow={0.12} flicker={0.15} softness={0.65} scale={1} flow={0.5} speed={0.7} gradientOpacity={0.4} grain={0.08} mouseInteraction scrambleRadius={0.1} clickEffect="wave" intro={false} dpr={1.25} /></div><div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,3,8,0.6)_0%,rgba(5,3,8,0.15)_35%,transparent_60%,rgba(5,3,8,0.9)_100%)]" aria-hidden="true" /><div className="pointer-events-none absolute left-1/3 top-1/2 h-[240px] w-[min(520px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f97316]/15 blur-[110px] sm:h-[320px]" aria-hidden="true" /><div className="relative">
          {/* Top Breadcrumb Navigation Bar */}
          <div className="mb-8 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2 text-white/45">
              <Link
                href="/"
                className="hover:text-white transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              <Link
                href="/projects"
                className="hover:text-white transition-colors"
              >
                Projects
              </Link>
              <span>/</span>
              <span className="text-white font-medium truncate max-w-[200px] sm:max-w-xs">
                {title}
              </span>
            </div>
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-white/60 transition-colors hover:text-white"><ArrowLeft className="h-3.5 w-3.5" /><span className="hidden sm:inline">All Projects</span></Link>
          </div>
<div className="space-y-6">
            {/* Category badge */}
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-[#f97316]/35 bg-[#f97316]/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#fdba74]">
                {categoryLabel}
              </span>
              {meta?.defaultBranch && (
                <span className="font-mono text-[11px] text-white/40">
                  branch: {meta.defaultBranch}
                </span>
              )}
            </div>

            {/* Title & Summary */}
            <div className="space-y-3">
              <h1 className="font-bricolage text-[clamp(2.2rem,9vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-white">
                <BlurText text={title} animateBy="words" effect="focus" delay={90} stepDuration={0.35} blur={8} startDelay={350} className="inline" /></h1>
              {summary && (
                <p className="text-sm sm:text-base text-white/60 font-sans leading-relaxed max-w-3xl">
                  {summary}
                </p>
              )}
            </div>

            {/* Action Buttons & Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {demoUrl && (
                <AnimatedButton href={demoUrl.startsWith("http") ? demoUrl : `https://${demoUrl}`} iconName="arrow">Live Demo</AnimatedButton>
              )}

              {githubUrl && (
                <AnimatedButton href={githubUrl} variant="ghost" iconName="github">GitHub Repository</AnimatedButton>
              )}
            </div>

            {/* Live GitHub Telemetry Strip */}
            {meta && (
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-900 flex flex-wrap items-center gap-4 text-xs font-mono text-white/45">
                <span className="flex items-center gap-1.5" title="GitHub Stars">
                  <Star className="w-3.5 h-3.5 text-white/40" />
                  <span className="font-semibold text-white tabular-nums">
                    {meta.stars}
                  </span>
                  <span>stars</span>
                </span>

                <span className="flex items-center gap-1.5" title="GitHub Forks">
                  <GitFork className="w-3.5 h-3.5 text-white/40" />
                  <span className="font-semibold text-white tabular-nums">
                    {meta.forks}
                  </span>
                  <span>forks</span>
                </span>

                <span className="flex items-center gap-1.5" title="Open Issues">
                  <CircleDot className="w-3.5 h-3.5 text-white/40" />
                  <span className="font-semibold text-white tabular-nums">
                    {meta.openIssues}
                  </span>
                  <span>open issues</span>
                </span>

                {meta.language && (
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-[#f97316]" />
                    <span className="text-white">
                      {meta.language}
                    </span>
                  </span>
                )}

                {meta.license && (
                  <span className="text-white/40">
                    License: {meta.license}
                  </span>
                )}
              </div>
            )}

            {/* Tech Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div></div></section></Reveal>

          {/* Visual Device Representation Frame */}
          <div className="relative flex h-[420px] w-full items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#050308] sm:h-[480px] md:h-[520px] sm:rounded-[1.75rem]">
            <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden="true"><GradientASCII className="h-full w-full" colors={["#431407","#9a3412","#f97316","#fed7aa"]} shape="horizon" cellSize={18} density={0.35} glyphOpacity={0.35} glow={0.12} flicker={0.15} softness={0.65} scale={1} flow={0.5} speed={0.7} gradientOpacity={0.35} grain={0.08} intro={false} dpr={1.25} /></div>
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[min(520px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f97316]/15 blur-[100px]" aria-hidden="true" />
            <div className="relative flex h-full items-center justify-center py-8 [&_svg]:max-h-full"><DeviceMockup
              type={isMobile ? "mobile" : "web"}
              category={categoryLabel}
              title={title}
              slug={project.slug}
            /></div>
          </div>

          {/* Stripe Divider */}

          {/* Case Study (renders only owner-filled fields) */}
          <CaseStudySection caseStudy={project.caseStudy} title={title} />

          {/* GitHub README Section */}
          <Reveal><section className="space-y-6 py-10 sm:py-14">
            <div>
              {/* README File Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs">
                <div className="flex items-center gap-2 text-white/85 font-medium">
                  <FileText className="w-4 h-4 text-white/45" />
                  <span>README.md</span>
                  <span className="text-white/40">·</span>
                  <span className="text-[11px] text-white/45">
                    {meta?.defaultBranch || "main"}
                  </span>
                </div>

                {githubUrl && (
                  <a
                    href={`${githubUrl}/blob/${meta?.defaultBranch || "main"}/README.md`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white/45 hover:text-[#fdba74] transition-colors"
                  >
                    <span className="hidden sm:inline">View Raw on GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              {/* README Markdown Body */}
              <div className="pt-6 sm:pt-8">
                {readme ? (
                  <MonochromeReadmeRenderer content={readme} rawBase={rawBase} />
                ) : (
                  <div className="py-8 text-center space-y-4">
                    <Code2 className="w-8 h-8 text-white/40 mx-auto" />
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold font-mono text-white">
                        {githubUrl
                          ? "README currently unavailable via GitHub API"
                          : "No public GitHub repository linked"}
                      </h3>
                      <p className="text-xs text-white/45 max-w-md mx-auto font-sans">
                        {description || summary || "This project is currently private or in active staging."}
                      </p>
                    </div>

                    {githubUrl && (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-mono hover:border-[#f97316]/60 text-white/70 transition-colors"
                      >
                        <RiGithubLine className="w-3.5 h-3.5" />
                        <span>Visit Repository Directly</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section></Reveal>

          {/* Stripe Divider */}

          {/* Bottom Action Footer */}
          <div className="flex flex-col items-center justify-between gap-4 py-10 sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono font-medium text-white/70 hover:text-[#fdba74] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all projects</span>
            </Link>

            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f97316] px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-[#fb923c] active:scale-95"
              >
                <span>Discuss this project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <Reveal><MonochromeFooter settings={settings} /></Reveal>
      </div>
    </div>
  );
}
