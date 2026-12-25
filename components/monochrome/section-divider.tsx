export function SectionDivider() {
  return (
    <div aria-hidden="true" className="mx-auto flex w-[min(1160px,calc(100%-2rem))] items-center gap-4">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-[#f97316]/50" />
      <span className="size-1.5 rotate-45 bg-[#f97316] shadow-[0_0_12px_rgba(249,115,22,0.9)]" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-white/15 to-[#f97316]/50" />
    </div>
  );
}
