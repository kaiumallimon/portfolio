"use client";
import BlurText from "@/components/BlurText";
export function BlurHeading({ main, accent, className = "", accentClassName = "font-serif-display font-normal italic text-[#fdba74]" }: { main: string; accent: string; className?: string; accentClassName?: string }) {
  return (
    <h2 className={className}>
      <BlurText text={main} animateBy="words" effect="focus" delay={90} stepDuration={0.35} blur={8} className="inline" />{" "}
      <span className={accentClassName}>
        <BlurText text={accent} animateBy="words" effect="focus" delay={90} stepDuration={0.35} blur={8} className="inline" />
      </span>
    </h2>
  );
}
