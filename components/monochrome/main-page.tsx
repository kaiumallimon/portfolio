"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ScrollProgress } from "./scroll-progress";
import { MonochromeHeader } from "./header";
import { MonochromeHero } from "./hero";
import { SectionDivider } from "./section-divider";
import { Reveal } from "./reveal";
import type { ISiteSettings, IProject, IExperience } from "@/lib/models";
import type { IEducationItem, IAchievementItem } from "@/lib/data-service";
import type { GitHubStats } from "@/lib/github";
import { Toaster } from "sonner";

// Lazy-loaded below-the-fold sections for instant initial page rendering
const MonochromeGitHubTelemetry = dynamic(
  () => import("./github-telemetry").then((m) => m.MonochromeGitHubTelemetry),
  {
    loading: () => (
      <div className="w-full h-44 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10" />
    ),
  }
);

const MonochromeAbout = dynamic(
  () => import("./about").then((m) => m.MonochromeAbout),
  {
    loading: () => (
      <div className="w-full h-32 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10" />
    ),
  }
);


const MonochromeSkills = dynamic(
  () => import("./skills").then((m) => m.MonochromeSkills),
  {
    loading: () => (
      <div className="w-full h-56 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10" />
    ),
  }
);

const MonochromeEducation = dynamic(
  () => import("./education").then((m) => m.MonochromeEducation),
  {
    loading: () => (
      <div className="w-full h-48 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10" />
    ),
  }
);

const MonochromeExperience = dynamic(
  () => import("./experience").then((m) => m.MonochromeExperience),
  {
    loading: () => (
      <div className="w-full h-56 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10" />
    ),
  }
);

const MonochromeProjects = dynamic(
  () => import("./projects-grid").then((m) => m.MonochromeProjects),
  {
    loading: () => (
      <div className="w-full h-80 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10" />
    ),
  }
);

const MonochromeThesis = dynamic(
  () => import("./thesis").then((m) => m.MonochromeThesis),
  {
    loading: () => (
      <div className="w-full h-64 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10" />
    ),
  }
);

const MonochromeRecognition = dynamic(
  () => import("./recognition").then((m) => m.MonochromeRecognition),
  {
    loading: () => (
      <div className="w-full h-80 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10" />
    ),
  }
);

const MonochromeContact = dynamic(
  () => import("./contact").then((m) => m.MonochromeContact),
  {
    loading: () => (
      <div className="w-full h-48 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10" />
    ),
  }
);

const MonochromeFooter = dynamic(
  () => import("./footer").then((m) => m.MonochromeFooter),
  {
    loading: () => (
      <div className="w-full h-56 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/20 dark:bg-zinc-900/10" />
    ),
  }
);

const MonochromeCommandDialog = dynamic(
  () => import("./command-dialog").then((m) => m.MonochromeCommandDialog)
);

interface MainPageProps {
  settings: ISiteSettings;
  projects: Partial<IProject>[];
  experiences: Partial<IExperience>[];
  skills: { category: string; skills: string[] }[];
  education: IEducationItem[];
  achievements: IAchievementItem[];
  gitHubStats: GitHubStats | null;
}

export function MonochromeMainPage({
  settings,
  projects,
  experiences,
  skills,
  education,
  achievements,
  gitHubStats,
}: MainPageProps) {
  const [commandOpen, setCommandOpen] = useState(false);
  // ref attached to the cover section — shared with Header for scroll-driven KAL animation
  const coverRef = useRef<HTMLDivElement>(null);

  return (
    <div className="portfolio-redesign min-h-screen bg-[#050308] text-zinc-100 selection:bg-[#f97316] selection:text-zinc-950 transition-colors duration-200">
      <Toaster position="bottom-right" theme="system" />

      {/* Central Editorial Container: max-w-5xl */}
      <div className="mx-auto min-h-screen w-full">
        {/* Sticky Header — receives coverRef to drive KAL scroll animation */}
        <MonochromeHeader
          onOpenCommand={() => setCommandOpen(true)}
          starsCount={gitHubStats?.totalStars}
          coverRef={coverRef}
        />

        <main id="main-content">
          {/* 1. Hero — coverRef attached to the cover div */}
          <Reveal><MonochromeHero settings={settings} coverRef={coverRef} /></Reveal>


          {/* 2. GitHub Contribution Calendar & Telemetry */}
          <SectionDivider />
          <Reveal>
          <MonochromeGitHubTelemetry
            stats={gitHubStats}
            username={settings.githubUsername || "kaiumallimon"}
          />
          </Reveal>

          {/* 3. About */}
          <SectionDivider />
          <Reveal><MonochromeAbout /></Reveal>

          {/* 5. Stack */}
          <SectionDivider />
          <Reveal>
          <MonochromeSkills skills={skills} />
          </Reveal>

          {/* 6. Education */}
          <SectionDivider />
          <Reveal>
          <MonochromeEducation education={education} />
          </Reveal>

          {/* 7. Co-Curricular & Engineering Leadership */}
          <SectionDivider />
          <Reveal>
          <MonochromeExperience experiences={experiences} />
          </Reveal>

          {/* 8. Projects */}
          <SectionDivider />
          <MonochromeProjects projects={projects} />

          {/* 9. Thesis & Defense Project */}
          <SectionDivider />
          <Reveal><MonochromeThesis /></Reveal>

          {/* 10. Recognition */}
          <SectionDivider />
          <Reveal>
          <MonochromeRecognition achievements={achievements} />
          </Reveal>


          {/* 12. Contact & Message Dispatch */}
          <SectionDivider />
          <Reveal>
          <MonochromeContact settings={settings} />
          </Reveal>

          {/* 13. Footer */}
          <Reveal>
          <MonochromeFooter settings={settings} />
          </Reveal>
        </main>
      </div>

      {/* Command Palette */}
      <MonochromeCommandDialog
        open={commandOpen}
        onOpenChange={setCommandOpen}
      />
      <ScrollProgress />
    </div>
  );
}
