"use client";

import React, { useState, useEffect } from "react";
import { BlurHeading } from "./blur-heading";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, X, Maximize2 } from "lucide-react";
import { RiTrophyLine, RiMedalLine } from "@remixicon/react";
import { IAchievementItem } from "@/lib/data-service";
import { EASE_OUT, DURATION_NORMAL } from "@/lib/motion";

function getAchievementImages(item: IAchievementItem): string[] {
  if (item.images && item.images.length > 0) return item.images;
  const id = item.id.toLowerCase();
  const text = `${item.title} ${item.award} ${item.project}`.toLowerCase();
  if (id.includes("sad") || text.includes("system analysis")) {
    return ["/sad-lab.png", "/sad-lab-2.jpg"];
  }
  if (id.includes("se-") || text.includes("software engineering")) {
    return ["/software-lab.jpg", "/software-lab-2.jpg"];
  }
  if (id.includes("dbms") || text.includes("dbms") || text.includes("database")) {
    return ["/dbms-lab.png", "/dbms-lab-2.png"];
  }
  if (id.includes("aoop") || text.includes("aoop") || text.includes("object-oriented")) {
    return ["/aoop-lab.jpg", "/aoop-lab-2.jpg"];
  }
  return [];
}

interface FullscreenImageModalProps {
  item: IAchievementItem;
  images: string[];
  initialIndex: number;
  onClose: () => void;
}

function FullscreenImageModal({
  item,
  images,
  initialIndex,
  onClose,
}: FullscreenImageModalProps) {
  const [index, setIndex] = useState(initialIndex);
  const currentImage = images[index] || images[0];
  const hasMultiple = images.length > 1;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && hasMultiple) {
        setIndex((prev) => (prev + 1) % images.length);
      } else if (e.key === "ArrowLeft" && hasMultiple) {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = origOverflow;
    };
  }, [hasMultiple, images.length, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 select-none animate-in fade-in-0 duration-200"
      onClick={onClose}
    >
      {/* Top Header Bar */}
      <div
        className="w-full flex items-center justify-between text-white z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2">
          {item.awardRank === "champion" ? (
            <span className="px-2 py-0.5 rounded-xs text-[10px] font-mono bg-[#f97316] text-zinc-950 font-semibold flex items-center gap-1 shadow-xs">
              <RiTrophyLine className="w-3 h-3" />
              Champion
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-xs text-[10px] font-mono bg-zinc-800 text-zinc-200 font-medium flex items-center gap-1 border border-white/10 shadow-xs">
              <RiMedalLine className="w-3 h-3 text-zinc-300" />
              {item.awardRank === "1st-runner-up" ? "1st Runner-Up" : "2nd Runner-Up"}
            </span>
          )}
          <span className="text-xs font-mono text-zinc-300 hidden sm:inline">
            {item.title}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {hasMultiple && (
            <span className="font-mono text-xs text-white/45 tabular-nums">
              {index + 1} / {images.length}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xs bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700/80 transition-colors cursor-pointer flex items-center gap-1 text-xs font-mono"
            title="Close (Esc)"
            aria-label="Close fullscreen preview"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline text-[11px] opacity-70">Esc</span>
          </button>
        </div>
      </div>

      {/* Main Image Viewport with Previous/Next Controls */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() =>
              setIndex((prev) => (prev - 1 + images.length) % images.length)
            }
            className="absolute left-2 sm:left-4 z-20 p-2 sm:p-2.5 rounded-full bg-zinc-950/75 hover:bg-zinc-900 text-white border border-white/20 backdrop-blur-sm transition-all hover:scale-105 cursor-pointer shadow-lg"
            title="Previous image (←)"
            aria-label="Previous image"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        )}

        <div className="relative max-h-[75vh] sm:max-h-[80vh] max-w-[92vw] flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentImage}
            alt={`${item.award} — Photo ${index + 1}`}
            className="max-h-[75vh] sm:max-h-[80vh] max-w-[92vw] w-auto h-auto object-contain rounded-xs border border-zinc-800/80 shadow-2xl"
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % images.length)}
            className="absolute right-2 sm:right-4 z-20 p-2 sm:p-2.5 rounded-full bg-zinc-950/75 hover:bg-zinc-900 text-white border border-white/20 backdrop-blur-sm transition-all hover:scale-105 cursor-pointer shadow-lg"
            title="Next image (→)"
            aria-label="Next image"
          >
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        )}
      </div>

      {/* Bottom Information Footer */}
      <div
        className="w-full max-w-3xl mx-auto bg-zinc-950/85 border border-zinc-800 rounded-xs p-3 sm:px-4 sm:py-2.5 text-zinc-300 backdrop-blur-sm z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-0.5">
          <h4 className="text-xs sm:text-sm font-semibold text-white font-sans">
            {item.award}
          </h4>
          <p className="text-[11px] font-mono text-zinc-400">
            Project: <span className="text-zinc-200">{item.project}</span> · Team:{" "}
            <span className="text-zinc-200">{item.team}</span>
          </p>
        </div>

        <div className="text-[11px] font-mono text-zinc-500 tabular-nums self-end sm:self-center">
          {item.date}
        </div>
      </div>
    </div>
  );
}

interface RecognitionCardProps {
  item: IAchievementItem;
  onOpenPreview: (item: IAchievementItem, images: string[], index: number) => void;
  onNavigate: (dir: number) => void;
}

function RecognitionCard({ item, onOpenPreview, onNavigate }: RecognitionCardProps) {
  const images = getAchievementImages(item);
  const [currentIdx, setCurrentIdx] = useState(0);
  const currentImage = images[currentIdx];
  const hasMultipleImages = images.length > 1;
  const champion = item.awardRank === "champion";
  const onMove = (e: React.MouseEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); };
  const lastWheel = React.useRef(0);
  const imageRef = React.useRef<HTMLButtonElement>(null);
  const detailsRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const img = imageRef.current; const det = detailsRef.current;
    const imgHandler = (e: WheelEvent) => { if (images.length < 2) return; e.preventDefault(); e.stopPropagation(); const now = Date.now(); if (now - lastWheel.current < 650) return; lastWheel.current = now; setCurrentIdx((i) => (i + (e.deltaY > 0 ? 1 : -1) + images.length) % images.length); };
    const detHandler = (e: WheelEvent) => { e.preventDefault(); e.stopPropagation(); const now = Date.now(); if (now - lastWheel.current < 650) return; lastWheel.current = now; onNavigate(e.deltaY > 0 ? 1 : -1); };
    img?.addEventListener("wheel", imgHandler, { passive: false });
    det?.addEventListener("wheel", detHandler, { passive: false });
    return () => { img?.removeEventListener("wheel", imgHandler); det?.removeEventListener("wheel", detHandler); };
  }, [images.length, onNavigate]);
  return (
    <article onMouseMove={onMove} className="group relative grid h-full min-h-0 overflow-hidden rounded-[1.5rem] sm:min-h-[520px] sm:rounded-[1.75rem] border border-white/10 bg-[#0d0a08] shadow-[0_30px_80px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] lg:grid-cols-[1.25fr_0.75fr]">
      <button ref={imageRef} type="button" onClick={() => images.length && onOpenPreview(item, images, currentIdx)} className="relative min-h-[240px] cursor-pointer sm:min-h-[320px] overflow-hidden lg:min-h-full" aria-label={`View ${item.award} photos`}>
        {currentImage ? <AnimatePresence mode="popLayout" initial={false}><motion.span key={currentImage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: "easeOut" }} className="absolute inset-0"><Image src={currentImage} alt={`${item.award} photo ${currentIdx + 1}`} fill sizes="100vw" quality={100} className="object-cover transition duration-700 group-hover:scale-[1.03]" loading="lazy" /></motion.span></AnimatePresence> : <span className="flex h-full items-center justify-center font-mono text-xs text-white/40">No image available</span>}
        <span className="absolute right-5 top-5 rounded-full border border-white/25 bg-black/60 p-2.5 text-white opacity-0 backdrop-blur transition group-hover:opacity-100"><Maximize2 className="size-3.5" /></span>
      </button>
      {hasMultipleImages && (
        <div className="absolute left-5 top-5 z-10 flex items-center gap-1 rounded-full border border-white/25 bg-black/65 p-1.5 text-white backdrop-blur">
          <button type="button" aria-label="Previous photo" onClick={() => setCurrentIdx((currentIdx - 1 + images.length) % images.length)} className="cursor-pointer p-1 transition hover:text-[#fdba74]"><ArrowLeft className="size-3.5" /></button>
          <span className="px-1 font-mono text-[10px] tabular-nums">{currentIdx + 1}/{images.length}</span>
          <button type="button" aria-label="Next photo" onClick={() => setCurrentIdx((currentIdx + 1) % images.length)} className="cursor-pointer p-1 transition hover:text-[#fdba74]"><ArrowRight className="size-3.5" /></button>
        </div>
      )}
      <div ref={detailsRef} onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--dx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--dy", `${e.clientY - r.top}px`); }} className="relative flex flex-col justify-between gap-6 p-5 sm:gap-10 sm:p-9">
        <div className="pointer-events-none absolute inset-0 rounded-b-[1.5rem] sm:rounded-r-[1.75rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(420px circle at var(--dx, 50%) var(--dy, 50%), rgba(249,115,22,0.14), transparent 65%)" }} />
        <div className="pointer-events-none absolute inset-0 rounded-b-[1.5rem] sm:rounded-r-[1.75rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ padding: "1px", background: "radial-gradient(300px circle at var(--dx, 50%) var(--dy, 50%), rgba(249,115,22,0.9), transparent 65%)", WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }} />
        <div className="relative">
          {champion ? <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f97316] px-3.5 py-1.5 text-xs font-semibold text-zinc-950 shadow-[0_10px_30px_rgba(249,115,22,0.4)]"><RiTrophyLine className="size-3.5" />Champion</span> : <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f97316]/40 bg-[#f97316]/10 px-3.5 py-1.5 text-xs font-medium text-[#fdba74]"><RiMedalLine className="size-3.5" />{item.awardRank === "1st-runner-up" ? "1st Runner-Up" : "2nd Runner-Up"}</span>}
          <p className="mt-5 font-mono text-[11px] sm:mt-8 uppercase tracking-[0.18em] text-[#f97316]">{item.title}</p>
          <h3 className="font-bricolage mt-2 text-2xl font-semibold sm:mt-3 leading-[1.08] tracking-tight text-white sm:text-4xl">{item.award}</h3>
          <p className="font-serif-display mt-3 text-lg sm:mt-5 sm:text-xl italic leading-snug text-white/60">{champion ? "First place, earned in the room." : "On the podium, against the cohort."}</p>
        </div>
        <dl className="relative space-y-0 border-t border-white/10">
          {[["Project", item.project], ["Team", item.team], ["Date", item.date]].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5 sm:gap-6 sm:py-3.5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">{k}</dt>
              <dd className="text-right text-sm font-semibold text-white">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export function MonochromeRecognition({ achievements }: { achievements: IAchievementItem[] }) {
  const shouldReduceMotion = useReducedMotion();
  const [modalState, setModalState] = useState<{ item: IAchievementItem; images: string[]; index: number } | null>(null);
  const rowRef = React.useRef<HTMLDivElement>(null);
  const scrollByCard = React.useCallback((dir: number) => { const el = rowRef.current; if (el) el.scrollBy({ left: dir * (el.clientWidth + 24), behavior: shouldReduceMotion ? "auto" : "smooth" }); }, [shouldReduceMotion]);
  return (
    <section id="recognition" className="py-16 text-zinc-100 sm:py-24 lg:py-32">
      <div className="flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#f97316]"><span className="size-1.5 rounded-full bg-[#f97316]" />Recognition</div>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <BlurHeading main="Work that earned" accent="its place." className="font-bricolage max-w-3xl text-[clamp(1.9rem,8vw,2.25rem)] font-semibold leading-[1.05] tracking-tight sm:text-5xl" />
        <div className="flex items-center gap-4">
          <p className="font-mono text-sm tabular-nums text-white/45">{achievements.length} awards</p>
          <div className="flex gap-2">
            <button type="button" aria-label="Scroll recognition left" onClick={() => scrollByCard(-1)} className="cursor-pointer rounded-full border border-white/15 p-2.5 text-white/75 transition hover:border-[#f97316]/60 hover:text-white"><ArrowLeft className="size-4" /></button>
            <button type="button" aria-label="Scroll recognition right" onClick={() => scrollByCard(1)} className="cursor-pointer rounded-full border border-white/15 p-2.5 text-white/75 transition hover:border-[#f97316]/60 hover:text-white"><ArrowRight className="size-4" /></button>
          </div>
        </div>
      </div>
      <div ref={rowRef} className="mt-10 flex snap-x sm:mt-14 snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Recognition awards, scroll horizontally">
        {achievements.map((item, idx) => (
          <motion.div key={item.id} initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: DURATION_NORMAL, delay: shouldReduceMotion ? 0 : idx * 0.06, ease: EASE_OUT }} className="w-full shrink-0 snap-center">
            <RecognitionCard item={item} onNavigate={scrollByCard} onOpenPreview={(item, images, index) => setModalState({ item, images, index })} />
          </motion.div>
        ))}
      </div>
      {modalState && <FullscreenImageModal item={modalState.item} images={modalState.images} initialIndex={modalState.index} onClose={() => setModalState(null)} />}
    </section>
  );
}
