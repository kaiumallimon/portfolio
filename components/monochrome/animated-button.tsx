"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type ComponentType,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { RiArrowRightUpLine, RiGithubLine } from "@remixicon/react";

interface AnimatedButtonProps {
  href: string;
  children: ReactNode;
  icon?: ComponentType<{ className?: string }>;
  variant?: "primary" | "ghost";
  className?: string;
  prefetch?: boolean;
  availability?: boolean;
  flood?: "orange" | "white";
  iconName?: "arrow" | "github";
}

export function AnimatedButton({
  href,
  children,
  icon: Icon,
  variant = "primary",
  className,
  prefetch,
  availability = false,
  flood = "orange",
  iconName,
}: AnimatedButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const label = typeof children === "string" ? children : "";
  const ResolvedIcon = Icon ?? (iconName === "github" ? RiGithubLine : iconName === "arrow" ? RiArrowRightUpLine : undefined);

  const handleMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setOffset({
      x: (event.clientX - rect.left - rect.width / 2) * 0.12,
      y: (event.clientY - rect.top - rect.height / 2) * 0.22,
    });
  };

  return (
    <Link
      ref={ref}
      href={href}
      prefetch={prefetch}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      className={cn(
        "group relative inline-flex cursor-pointer select-none items-center gap-3 overflow-hidden rounded-full py-2 pl-5 pr-2 text-sm font-semibold tracking-tight transition-[transform,box-shadow,border-color] duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        variant === "primary"
          ? "bg-white text-zinc-950 shadow-[0_18px_45px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_55px_rgba(249,115,22,0.45)]"
          : "border border-white/25 bg-black/30 text-white backdrop-blur-md hover:border-[#f97316]/80",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("absolute right-2 top-1/2 size-8 -translate-y-1/2 scale-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[9]", flood === "white" ? "bg-white" : "bg-[#f97316]")}
      />

      {availability ? (
        <span className="relative z-10 flex size-2 shrink-0" aria-hidden="true">
          <span className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", flood === "white" ? "bg-white" : "bg-[#f97316]")} />
          <span className={cn("relative inline-flex size-2 rounded-full transition-colors duration-300", flood === "white" ? "bg-white group-hover:bg-[#f97316]" : "bg-[#f97316] group-hover:bg-white")} />
        </span>
      ) : null}

      <span className={cn("relative z-10 flex h-5 overflow-hidden leading-5 transition-colors duration-300", flood === "white" ? "group-hover:text-zinc-950" : "group-hover:text-white")}>
        {label.split("").map((char, index) => (
          <span
            key={`${char}-${index}`}
            className="inline-block whitespace-pre transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-5"
            style={{ transitionDelay: `${index * 18}ms` }}
          >
            <span className="block h-5">{char}</span>
            <span aria-hidden="true" className="block h-5">
              {char}
            </span>
          </span>
        ))}
      </span>

      {ResolvedIcon ? (
        <span
          className={cn(
            "relative z-10 grid size-8 shrink-0 place-items-center overflow-hidden rounded-full transition-colors duration-300",
            variant === "primary"
              ? "bg-zinc-950 text-white group-hover:bg-white group-hover:text-zinc-950"
              : "bg-white/10 text-white group-hover:bg-white group-hover:text-zinc-950",
          )}
        >
          <ResolvedIcon className="absolute size-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-6 group-hover:translate-x-6" />
          <ResolvedIcon className="absolute size-4 -translate-x-6 translate-y-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      ) : null}
    </Link>
  );
}
