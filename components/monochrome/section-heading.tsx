import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  dark?: boolean;
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  action,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
      <p
        className={`flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] ${
          dark ? "text-lime-200" : "text-zinc-500 dark:text-zinc-400"
        }`}
      >
        <span className="size-1.5 rounded-full bg-lime-400" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={`font-display mt-4 text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-5xl lg:text-6xl ${
          dark ? "text-white" : "text-zinc-950 dark:text-zinc-50"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mx-auto mt-5 max-w-2xl text-base leading-7 ${
            dark ? "text-sky-100/75" : "text-zinc-600 dark:text-zinc-300"
          }`}
        >
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
    </div>
  );
}
