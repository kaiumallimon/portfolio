import Image from "next/image";
import type { ICaseStudy } from "@/lib/models";

const FIELDS: Array<{ key: keyof Omit<ICaseStudy, "screenshots">; label: string }> = [
  { key: "problem", label: "Problem" },
  { key: "role", label: "My role" },
  { key: "keyDecisions", label: "Key decisions" },
  { key: "challenges", label: "Challenges" },
  { key: "results", label: "Results" },
];

/**
 * Case-study section. Renders only fields the owner has filled in;
 * with no case-study content it renders nothing.
 */
export function CaseStudySection({
  caseStudy,
  title,
}: {
  caseStudy?: ICaseStudy | null;
  title: string;
}) {
  if (!caseStudy) return null;
  const filled = FIELDS.filter(({ key }) => caseStudy[key]?.trim());
  const screenshots = (caseStudy.screenshots || []).filter(Boolean);
  if (filled.length === 0 && screenshots.length === 0) return null;

  return (
    <section aria-label={`${title} case study`} className="p-4 sm:p-6 md:p-8 space-y-8 border-b border-zinc-200 dark:border-zinc-800">
      <h2 className="text-xs font-mono font-medium tracking-wider text-zinc-500 uppercase">
        Case Study
      </h2>
      <div className="space-y-8">
        {filled.map(({ key, label }) => (
          <div key={key} className="grid gap-2 sm:grid-cols-[160px_1fr] sm:gap-6">
            <h3 className="text-xs font-mono font-semibold text-zinc-950 dark:text-zinc-50 uppercase tracking-wider pt-0.5">
              {label}
            </h3>
            <div className="space-y-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
              {caseStudy[key]!
                .split(/\n{2,}/)
                .map((paragraph, i) => (
                  <p key={i}>{paragraph.trim()}</p>
                ))}
            </div>
          </div>
        ))}
      </div>
      {screenshots.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {screenshots.map((src, i) => (
            <figure
              key={src}
              className="relative aspect-video overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900"
            >
              <Image
                src={src}
                alt={`${title} screenshot ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
