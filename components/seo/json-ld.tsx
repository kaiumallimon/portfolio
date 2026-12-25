import { SITE_URL, SITE_DESCRIPTION, OG_IMAGE } from "@/lib/site";
import { ISiteSettings } from "@/lib/models";

interface JsonLdProps {
  settings?: Partial<ISiteSettings> | null;
}

export function JsonLd({ settings }: JsonLdProps) {
  const name = settings?.name || "Kaium Al Limon";
  const title = "Product Engineer";
  const description = SITE_DESCRIPTION;

  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name,
        alternateName: ["Limon", "kaiumallimon"],
        jobTitle: title,
        description,
        url: SITE_URL,
        image: OG_IMAGE.url,
        email: settings?.email ? `mailto:${settings.email}` : "mailto:kaiumallimon@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: settings?.location || "Dhaka",
          addressCountry: "Bangladesh",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "United International University",
          sameAs: "https://www.uiu.ac.bd",
        },
        sameAs: [
          settings?.githubUrl || "https://github.com/kaiumallimon",
          settings?.linkedinUrl || "https://linkedin.com/in/kaiumallimon",
          ].filter(Boolean),
        knowsAbout: [
          "Product Engineering",
          "Flutter",
          "Dart",
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "MongoDB",
          "PostgreSQL",
          "Firebase",
          "Supabase",
          "UI/UX Design",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: `${name} Portfolio`,
        description,
        publisher: {
          "@id": personId,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${name} — ${title}`,
        isPartOf: {
          "@id": websiteId,
        },
        mainEntity: {
          "@id": personId,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  );
}
