import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { RiGithubLine, RiLinkedinLine, RiTwitterXLine } from "@remixicon/react";
import { MonochromeHeader } from "@/components/monochrome/header";
import { MonochromeFooter } from "@/components/monochrome/footer";
import { getSiteSettings } from "@/lib/data-service";
import { SITE_URL } from "@/lib/site";
import { ContactForm } from "./contact-form";

const title = "Contact — Kaium Al Limon";
const description =
  "Contact Kaium Al Limon about software engineering roles, freelance projects, and collaboration.";
const ogImageUrl = `${SITE_URL}/og-image.png`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/contact`,
    title,
    description,
    siteName: "Kaium Al Limon Portfolio",
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title, type: "image/png" }],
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

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const email = settings.email || "kalimon291@gmail.com";
  const socials = [
    {
      label: "GitHub",
      href: settings.githubUrl || "https://github.com/kaiumallimon",
      Icon: RiGithubLine,
    },
    {
      label: "LinkedIn",
      href: settings.linkedinUrl || "https://linkedin.com/in/kaiumallimon",
      Icon: RiLinkedinLine,
    },
    {
      label: "X",
      href: settings.twitterUrl || "https://x.com/kaiumallimon",
      Icon: RiTwitterXLine,
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-zinc-900 selection:text-white dark:selection:bg-white dark:selection:text-zinc-950 transition-colors duration-200">
      <div className="mx-auto max-w-5xl bg-white dark:bg-zinc-950 border-x border-zinc-200 dark:border-zinc-800 min-h-screen flex flex-col">
        <MonochromeHeader />
        <main id="main-content" className="flex-1">
          <section className="w-full border-b border-zinc-200 dark:border-zinc-800">
            <div className="px-4 sm:px-6 py-14 sm:py-20 max-w-2xl mx-auto space-y-6">
              <div className="space-y-3 text-center">
                <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  Let&apos;s build something together.
                </h1>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 font-mono leading-relaxed max-w-lg mx-auto">
                  Tell me about your project, role, or question and I will reply by email.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-zinc-300 dark:border-zinc-700 font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/30 dark:focus-visible:ring-zinc-50/30"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  <span>{email}</span>
                </a>
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} profile`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-zinc-300 dark:border-zinc-700 font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/30 dark:focus-visible:ring-zinc-50/30"
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="stripe-divider h-8 border-t border-zinc-200 dark:border-zinc-800 w-full" aria-hidden="true" />
          </section>

          <section aria-label="Contact form" className="w-full border-b border-zinc-200 dark:border-zinc-800">
            <div className="px-4 sm:px-6 py-12 sm:py-16 max-w-2xl mx-auto">
              <ContactForm email={email} />
            </div>
            <div className="stripe-divider h-8 border-t border-zinc-200 dark:border-zinc-800 w-full" aria-hidden="true" />
          </section>
        </main>
        <MonochromeFooter settings={settings} />
      </div>
    </div>
  );
}
