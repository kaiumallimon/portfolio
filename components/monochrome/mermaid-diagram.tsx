"use client";
import React, { useEffect, useId, useRef, useState } from "react";

export function MermaidDiagram({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [error, setError] = useState(false);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({ startOnLoad: false, theme: "dark", securityLevel: "strict", themeVariables: { primaryColor: "#2a1a10", primaryBorderColor: "#f97316", primaryTextColor: "#ffffff", lineColor: "#fdba74", edgeLabelBackground: "#050308", clusterBkg: "rgba(255,255,255,0.03)", clusterBorder: "rgba(249,115,22,0.4)", secondaryColor: "#1c1917", tertiaryColor: "#14100d", fontFamily: "inherit", fontSize: "14px" }, flowchart: { nodeSpacing: 90, rankSpacing: 110, padding: 16, useMaxWidth: true }, sequence: { actorMargin: 70, boxMargin: 12, messageMargin: 40 } });
        const { svg } = await mermaid.render(`mermaid-${rawId}`, chart);
        if (!cancelled && ref.current) ref.current.innerHTML = svg;
      } catch { if (!cancelled) setError(true); }
    })();
    return () => { cancelled = true; };
  }, [chart, rawId]);
  if (error) return <pre className="overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-4 font-mono text-xs text-white/70">{chart}</pre>;
  return <div ref={ref} className="my-4 overflow-x-auto p-2 [&_.edgeLabel]:!bg-[#050308] [&_.edgeLabel]:px-1 [&_.labelBkg]:!bg-[#050308] [&_svg]:h-auto [&_svg]:max-w-none [&_svg]:min-w-[900px]" aria-label="Diagram" />;
}
