"use client";

import React from "react";
import { TechItem } from "@/data/stack";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface TechTagProps {
  item: TechItem;
}

export function TechTag({ item }: TechTagProps) {
  const isPrimary = Boolean(item.isPrimary);

  const tagContent = (
    <span
      tabIndex={item.note ? 0 : undefined}
      className={`inline-flex cursor-default select-none items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-[#f97316] ${
        isPrimary
          ? "border-[#f97316]/60 bg-[#f97316]/15 font-semibold text-[#fdba74]"
          : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/25 hover:text-white"
      }`}
    >
      {isPrimary && (
        <span
          className="size-1.5 shrink-0 animate-pulse rounded-full bg-[#f97316]"
          aria-hidden="true"
        />
      )}
      <span>{item.name}</span>
    </span>
  );

  if (!item.note) {
    return tagContent;
  }

  return (
    <TooltipProvider delayDuration={150}>
      <Tooltip>
        <TooltipTrigger asChild>{tagContent}</TooltipTrigger>
        <TooltipContent
          side="top"
          sideOffset={5}
          className="font-mono text-[10px] bg-zinc-900 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 border border-zinc-700 dark:border-zinc-300 py-1 px-2 shadow-md z-50 pointer-events-none"
        >
          {item.note}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
