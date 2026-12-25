import type { Metadata } from "next";
import { ProjectsArchiveView } from "@/components/monochrome/projects-archive-view";
import { getProjects, getPaginatedProjects, getSiteSettings } from "@/lib/data-service";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const projects = await getProjects();
  const title = `Projects Archive (${projects.length}) — Kaium Al Limon`;
  const description =
    "Every build in one place: Flutter apps, Next.js platforms, desktop tools, and open-source packages by Kaium Al Limon.";
  const ogImageUrl = OG_IMAGE.url;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/projects`,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: `${SITE_URL}/projects`,
      title,
      description,
      siteName: "Kaium Al Limon Portfolio",
      images: [
        { ...OG_IMAGE, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function ProjectsPage() {
  const [allProjects, initialPaginated, settings] = await Promise.all([
    getProjects(),
    getPaginatedProjects({ page: 1, limit: 10 }),
    getSiteSettings(),
  ]);

  return (
    <ProjectsArchiveView
      allProjects={allProjects}
      initialPaginated={initialPaginated}
      settings={settings}
    />
  );
}

