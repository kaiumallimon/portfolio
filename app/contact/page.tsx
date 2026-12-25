import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { RiGithubLine, RiLinkedinLine } from "@remixicon/react";
import { MonochromeHeader } from "@/components/monochrome/header";
import { MonochromeFooter } from "@/components/monochrome/footer";
import { getSiteSettings } from "@/lib/data-service";
import { SITE_URL } from "@/lib/site";
import { ContactForm } from "./contact-form";
import GradientASCII from "@/components/GradientASCII";
import { Reveal } from "@/components/monochrome/reveal";
import BlurText from "@/components/BlurText";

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
  ];

  return (
    <div className="min-h-screen bg-[#050308] text-zinc-100 selection:bg-[#f97316] selection:text-zinc-950">
      <MonochromeHeader />
      <main id="main-content" className="mx-auto w-[min(1160px,calc(100%-2rem))]">
        <section className="relative -mt-24 -mx-[max(1rem,calc((100vw-1160px)/2))] overflow-hidden px-[max(1rem,calc((100vw-1160px)/2))] pb-14 pt-32 sm:pb-20 sm:pt-44">
          <div className="absolute inset-0" aria-hidden="true">
            <GradientASCII className="h-full w-full" colors={["#431407", "#9a3412", "#f97316", "#fed7aa"]} shape="horizon" cellSize={18} density={0.35} glyphOpacity={0.4} glow={0.12} flicker={0.15} softness={0.65} scale={1} flow={0.5} speed={0.7} gradientOpacity={0.4} grain={0.08} mouseInteraction scrambleRadius={0.1} clickEffect="wave" intro={false} dpr={1.25} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,3,8,0.6)_0%,rgba(5,3,8,0.15)_35%,transparent_60%,rgba(5,3,8,0.9)_100%)]" aria-hidden="true" />
          <div className="pointer-events-none absolute left-1/3 top-1/2 h-[240px] w-[min(520px,90vw)] sm:h-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f97316]/15 blur-[110px]" aria-hidden="true" />
          <Reveal><div className="relative">
          <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-[#f97316]"><span className="size-2 rounded-full bg-[#f97316]" /> Contact</p>
          <h1 className="font-bricolage mt-5 max-w-3xl text-[clamp(2.4rem,11vw,3rem)] font-semibold leading-[1.02] tracking-tight text-white sm:text-7xl">
            <BlurText text="Let's talk about" animateBy="words" effect="focus" delay={90} stepDuration={0.35} blur={8} startDelay={350} className="inline" />{" "}<span className="font-serif-display font-normal italic text-[#fdba74]"><BlurText text="the work." animateBy="words" effect="focus" delay={90} stepDuration={0.35} blur={8} startDelay={700} className="inline" /></span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] sm:mt-6 sm:text-base leading-7 text-white/60">
            A role, a product, or a hard problem. Tell me what you are building and I will reply by email, usually within 24 hours.
          </p>
          </div></Reveal>
        </section>
        <Reveal><section aria-label="Contact form" className="grid gap-8 border-t border-white/10 pb-16 pt-10 sm:gap-10 sm:pb-24 sm:pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[#f97316]/35 bg-[#f97316]/10 px-4 py-2 text-sm font-medium text-[#fdba74]">
              <span className="relative flex size-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f97316] opacity-75" /><span className="relative inline-flex size-2 rounded-full bg-[#f97316]" /></span>
              Open to software roles and product teams
            </p>
            <dl className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
              <div><dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f97316]">Email</dt><dd className="mt-1.5"><a href={`mailto:${email}`} className="inline-flex items-center gap-2 text-white/85 underline decoration-[#f97316]/60 underline-offset-4 transition hover:text-white"><Mail className="size-4" />{email}</a></dd></div>
              <div><dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f97316]">Based in</dt><dd className="mt-1.5 text-white/85">Dhaka, Bangladesh · UTC+6</dd></div>
              <div><dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#f97316]">Response</dt><dd className="mt-1.5 text-white/85">Typically within 24 hours</dd></div>
            </dl>
            <div className="mt-8 flex flex-wrap sm:mt-10 gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} profile`} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm text-white/75 transition hover:border-[#f97316]/70 hover:text-[#fdba74]">
                  <Icon className="size-4" aria-hidden="true" /><span>{label}</span>
                </a>
              ))}
            </div>
            <p className="font-serif-display mt-8 text-xl sm:mt-12 sm:text-2xl italic leading-tight text-white/75">One owner, sketch to release.</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 sm:rounded-[1.75rem] shadow-[0_35px_90px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:p-9">
            <ContactForm email={email} />
          </div>
        </section></Reveal>
      </main>
      <Reveal><MonochromeFooter settings={settings} /></Reveal>
    </div>
  );
}
