"use client";

import { useEffect, useRef } from "react";

const TRAIL = 8;

export function InverseCursor() {
  const mainRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("inverse-cursor");
    let x = -100, y = -100, scale = 1, target = 1, raf = 0;
    const points = Array.from({ length: TRAIL + 1 }, () => ({ x: -100, y: -100 }));

    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      const t = e.target as HTMLElement | null;
      target = t?.closest("a, button, [role='button'], input, textarea, select, label") ? 2.2 : 1;
      el.style.opacity = "1";
      trailRefs.current.forEach((d) => { if (d) d.style.opacity = "1"; });
    };
    const leave = () => {
      el.style.opacity = "0";
      trailRefs.current.forEach((d) => { if (d) d.style.opacity = "0"; });
    };
    const down = () => { target = 0.7; };
    const up = () => { target = 1; };
    const loop = () => {
      points[0].x += (x - points[0].x) * 0.35;
      points[0].y += (y - points[0].y) * 0.35;
      for (let i = 1; i < points.length; i++) {
        points[i].x += (points[i - 1].x - points[i].x) * 0.32;
        points[i].y += (points[i - 1].y - points[i].y) * 0.32;
      }
      scale += (target - scale) * 0.18;
      el.style.transform = `translate(${points[0].x}px, ${points[0].y}px) translate(-50%, -50%) scale(${scale})`;
      trailRefs.current.forEach((d, i) => {
        if (!d) return;
        const p = points[i + 1];
        const s = (1 - (i + 1) / (TRAIL + 1)) * scale;
        d.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) scale(${s})`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("inverse-cursor");
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] mix-blend-difference">
      {Array.from({ length: TRAIL }).map((_, i) => (
        <div
          key={i}
          ref={(d) => { trailRefs.current[i] = d; }}
          aria-hidden="true"
          className="absolute left-0 top-0 size-[22px] rounded-full bg-white opacity-0 transition-opacity duration-300"
        />
      ))}
      <div
        ref={mainRef}
        aria-hidden="true"
        className="absolute left-0 top-0 size-[22px] rounded-full bg-white opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
