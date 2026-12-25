"use client";

import { useEffect, useMemo } from "react";

const COLS = 53;
const ROWS = 7;
const COLORS = ["#1c1917", "#431407", "#9a3412", "#f97316", "#fdba74"];

export function ContributionRain({
  data = [],
  durationMs = 1600,
  onComplete,
}: {
  data?: { date: string; count: number; level: number }[];
  durationMs?: number;
  onComplete?: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(() => onComplete?.(), durationMs);
    return () => clearTimeout(t);
  }, [durationMs, onComplete]);

  const cells = useMemo(() => {
    if (!data.length) return [];
    const offset = new Date(`${data[0].date}T00:00:00`).getDay();
    return data.map((day, i) => {
      const col = Math.floor((i + offset) / ROWS);
      const row = (i + offset) % ROWS;
      const seed = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      const rand = seed - Math.floor(seed);
      return {
        col,
        row,
        color: COLORS[Math.min(4, Math.max(0, day.level))],
        delay: col * 14 + rand * 260,
      };
    });
  }, [data]);

  return (
    <div className="flex w-full flex-col items-center select-none py-1" aria-hidden="true">
      <div className="flex w-full justify-start overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-2 lg:justify-center">
        <svg
          width={COLS * 16 + 28}
          height={ROWS * 16 + 18}
          viewBox={`0 0 ${COLS * 16 + 28} ${ROWS * 16 + 18}`}
          className="block h-[142px] w-auto shrink-0"
        >
          <style>{`@keyframes contribution-rain { 0% { transform: translateY(-130px); opacity: 0; } 55% { opacity: 1; } 78% { transform: translateY(4px); } 100% { transform: translateY(0); opacity: 1; } }`}</style>
          {cells.map((cell, i) => (
            <rect
              key={i}
              x={28 + cell.col * 16}
              y={18 + cell.row * 16}
              width={13}
              height={13}
              rx={3}
              ry={3}
              fill={cell.color}
              style={{
                opacity: 0,
                animation: `contribution-rain 750ms cubic-bezier(0.22, 1.4, 0.36, 1) ${cell.delay}ms forwards`,
              }}
            />
          ))}
        </svg>
      </div>
      <div className="mt-2 flex w-full max-w-[848px] items-center gap-2 border-t border-dashed border-white/10 pt-2 font-mono text-[11px] text-white/50">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f97316] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f97316]" />
        </span>
        <span className="font-medium text-white">Loading contributions</span>
      </div>
    </div>
  );
}
