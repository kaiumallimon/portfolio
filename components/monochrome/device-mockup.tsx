"use client";
import React from "react";
interface DeviceMockupProps { type?: "mobile" | "web" | "desktop" | "devtool"; category?: string; title?: string; slug?: string; }

export function DeviceMockup({ type, category, title }: DeviceMockupProps) {
  const cat = (category || "").toLowerCase();
  const mobile = type === "mobile" || cat.includes("mobile");
  const desktop = type === "desktop" || cat.includes("desktop");
  const devtool = type === "devtool" || cat.includes("developer");
  const label = title ? `${title} preview` : "Project preview";
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden select-none" title={label} aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full hidden" />
      {desktop ? (
        <svg viewBox="0 0 640 440" className="relative h-[86%] w-auto max-w-[94%] transition-transform duration-500 group-hover:scale-[1.015]" fill="none">
          <rect x="6" y="6" width="628" height="428" rx="16" fill="#14100d" stroke="rgba(255,255,255,.18)" strokeWidth="1.5"/>
          <rect x="6" y="6" width="628" height="42" rx="16" fill="#292524"/><rect x="6" y="32" width="628" height="16" fill="#292524"/>
          <circle cx="34" cy="27" r="11" fill="#f97316"/><path d="M30 20v14M30 27h7M37 20v14" stroke="#14100d" strokeWidth="3" strokeLinecap="round"/>
          <rect x="56" y="21" width="90" height="11" rx="5.5" fill="rgba(255,255,255,.85)"/>
          <path d="M540 27h16M576 20v14M576 20l-5 5M576 20l5 5M604 20l14 14M618 20l-14 14" stroke="rgba(255,255,255,.6)" strokeWidth="2.4" strokeLinecap="round"/>
          <rect x="24" y="64" width="592" height="54" rx="12" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.09)"/>
          <rect x="42" y="79" width="360" height="10" rx="5" fill="rgba(255,255,255,.55)"/><rect x="42" y="97" width="210" height="8" rx="4" fill="rgba(255,255,255,.3)"/>
          <rect x="500" y="78" width="96" height="26" rx="13" fill="#f97316"/>
          {[0,1,2].map(i=>(<g key={i}><rect x="24" y={134+i*82} width="592" height="68" rx="12" fill={i===0?"rgba(249,115,22,.08)":"rgba(255,255,255,.04)"} stroke={i===0?"rgba(249,115,22,.35)":"rgba(255,255,255,.08)"}/><rect x="42" y={152+i*82} width="34" height="34" rx="9" fill={i===0?"#f97316":"rgba(255,255,255,.14)"}/><rect x="92" y={150+i*82} width={220-i*36} height="11" rx="5.5" fill="rgba(255,255,255,.85)"/><rect x="92" y={170+i*82} width="150" height="8" rx="4" fill="rgba(255,255,255,.35)"/><rect x="92" y={188+i*82} width={420-i*90} height="6" rx="3" fill="rgba(255,255,255,.12)"/><rect x="92" y={188+i*82} width={[300,170,90][i]} height="6" rx="3" fill="#f97316"/><rect x="528" y={154+i*82} width="68" height="22" rx="11" fill="rgba(255,255,255,.1)"/><rect x="542" y={162+i*82} width="40" height="7" rx="3.5" fill="rgba(255,255,255,.6)"/></g>))}
          <rect x="24" y="386" width="592" height="32" rx="10" fill="rgba(255,255,255,.05)"/>
          <circle cx="44" cy="402" r="5" fill="#f97316"/><rect x="58" y="398" width="120" height="8" rx="4" fill="rgba(255,255,255,.5)"/>
          <rect x="470" y="398" width="120" height="8" rx="4" fill="rgba(255,255,255,.35)"/>
        </svg>
      ) : devtool ? (
        <svg viewBox="0 0 640 440" className="relative h-[86%] w-auto max-w-[94%] transition-transform duration-500 group-hover:scale-[1.015]" fill="none">
          <rect x="6" y="6" width="628" height="428" rx="16" fill="#0f0f12" stroke="rgba(255,255,255,.18)" strokeWidth="1.5"/>
          <rect x="6" y="6" width="628" height="42" rx="16" fill="#1e1e24"/><rect x="6" y="32" width="628" height="16" fill="#1e1e24"/>
          <circle cx="30" cy="27" r="7" fill="#ff5f57"/><circle cx="54" cy="27" r="7" fill="#febc2e"/><circle cx="78" cy="27" r="7" fill="#28c840"/>
          <rect x="210" y="16" width="220" height="22" rx="7" fill="rgba(255,255,255,.08)"/><rect x="282" y="24" width="76" height="7" rx="3.5" fill="rgba(255,255,255,.45)"/>
          <rect x="6" y="48" width="52" height="386" fill="#17171c"/>
          {[0,1,2,3].map(i=>(<rect key={i} x="20" y={66+i*48} width="24" height="24" rx="7" fill={i===0?"#f97316":"rgba(255,255,255,.16)"}/>))}
          <rect x="58" y="48" width="150" height="386" fill="#131318"/>
          <rect x="76" y="66" width="80" height="9" rx="4.5" fill="rgba(255,255,255,.7)"/>
          {[0,1,2,3,4,5].map(i=>(<g key={i}><rect x={84+(i%2)*14} y={94+i*30} width={86-(i%3)*16} height="8" rx="4" fill={i===1?"rgba(249,115,22,.75)":"rgba(255,255,255,.35)"}/></g>))}
          <rect x="208" y="48" width="426" height="386" fill="#0f0f12"/>
          <rect x="208" y="48" width="150" height="34" fill="#1a1a20"/><rect x="208" y="80" width="150" height="3" fill="#f97316"/>
          <rect x="226" y="61" width="86" height="8" rx="4" fill="rgba(255,255,255,.75)"/>
          {[0,1,2,3,4,5,6,7,8,9].map(i=>(<g key={i}><rect x="228" y={104+i*28} width="16" height="7" rx="3.5" fill="rgba(255,255,255,.22)"/><rect x={262+(i%3)*26} y={104+i*28} width={[150,210,110,260,180,90,230,140,200,120][i]} height="9" rx="4.5" fill={i%4===0?"rgba(249,115,22,.8)":i%4===1?"rgba(253,186,116,.55)":"rgba(255,255,255,.38)"}/></g>))}
          <rect x="262" y="104" width="3" height="16" fill="#f97316"/>
          <rect x="208" y="400" width="426" height="34" fill="#f97316"/>
          <rect x="226" y="413" width="110" height="8" rx="4" fill="rgba(0,0,0,.65)"/><rect x="500" y="413" width="100" height="8" rx="4" fill="rgba(0,0,0,.5)"/>
        </svg>
      ) : mobile ? (
        <svg viewBox="0 0 390 800" className="relative h-auto w-[270px] max-h-[96%] transition-transform duration-500 group-hover:scale-[1.02]" fill="none">
          <rect x="2" y="2" width="386" height="796" rx="56" fill="#27272a"/>
          <rect x="14" y="14" width="362" height="772" rx="46" fill="#14100d"/>
          <rect x="140" y="28" width="110" height="30" rx="15" fill="#000"/>
          <circle cx="228" cy="43" r="6" fill="#18181b"/>
          <g fill="rgba(255,255,255,.14)">
            <rect x="40" y="38" width="40" height="10" rx="5"/><rect x="310" y="38" width="40" height="10" rx="5"/>
            <circle cx="58" cy="100" r="24" fill="#f97316"/>
            <rect x="94" y="86" width="130" height="12" rx="6" fill="rgba(255,255,255,.75)"/>
            <rect x="94" y="106" width="90" height="10" rx="5"/>
            <circle cx="334" cy="100" r="18"/>
            <rect x="34" y="144" width="322" height="46" rx="23"/>
            <rect x="34" y="210" width="322" height="160" rx="20" fill="#2a1a10" stroke="rgba(249,115,22,.35)"/>
            <rect x="58" y="242" width="150" height="16" rx="8" fill="rgba(255,255,255,.85)"/>
            <rect x="58" y="270" width="100" height="11" rx="5.5"/>
            <rect x="58" y="306" width="86" height="34" rx="17" fill="#f97316"/>
            <rect x="34" y="390" width="80" height="32" rx="16" fill="rgba(249,115,22,.25)"/>
            <rect x="124" y="390" width="80" height="32" rx="16"/><rect x="214" y="390" width="80" height="32" rx="16"/><rect x="304" y="390" width="52" height="32" rx="16"/>
            {[446,532,618].map((y,i)=>(<g key={y}><rect x="34" y={y} width="68" height="68" rx="14" fill={i===0?"rgba(249,115,22,.3)":"rgba(255,255,255,.12)"}/><rect x="118" y={y+10} width={190-i*20} height="12" rx="6" fill="rgba(255,255,255,.65)"/><rect x="118" y={y+32} width="238" height="10" rx="5"/><rect x="118" y={y+50} width={120+i*10} height="10" rx="5"/></g>))}
          </g>
          <rect x="32" y="690" width="252" height="66" rx="33" fill="rgba(255,255,255,.09)" stroke="rgba(255,255,255,.22)" strokeWidth="1.5"/>
          <circle cx="325" cy="723" r="33" fill="rgba(255,255,255,.09)" stroke="rgba(255,255,255,.22)" strokeWidth="1.5"/>
          <rect x="37" y="695" width="80" height="56" rx="28" fill="rgba(249,115,22,.22)"/>
          <g fill="rgba(255,255,255,.4)">
            <rect x="66" y="704" width="22" height="22" rx="7" fill="#f97316"/><rect x="61" y="734" width="32" height="6" rx="3" fill="#f97316"/>
            <rect x="147" y="704" width="22" height="22" rx="7"/><rect x="142" y="734" width="32" height="6" rx="3"/>
            <rect x="228" y="704" width="22" height="22" rx="7"/><rect x="223" y="734" width="32" height="6" rx="3"/>
          </g>
          <g fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="3" strokeLinecap="round"><circle cx="322" cy="720" r="9"/><path d="M329 727l7 7"/></g>
          <rect x="135" y="768" width="120" height="5" rx="2.5" fill="rgba(255,255,255,.5)"/>
        </svg>
      ) : (
        <svg viewBox="0 0 640 440" className="relative h-[86%] w-auto max-w-[94%] transition-transform duration-500 group-hover:scale-[1.015]" fill="none">
          <rect x="6" y="6" width="628" height="428" rx="18" fill="#1c1917" stroke="rgba(255,255,255,.18)" strokeWidth="1.5"/>
          <rect x="6" y="6" width="628" height="46" rx="18" fill="#292524"/>
          <rect x="6" y="34" width="628" height="18" fill="#292524"/>
          <circle cx="30" cy="29" r="7" fill="#ff5f57"/><circle cx="54" cy="29" r="7" fill="#febc2e"/><circle cx="78" cy="29" r="7" fill="#28c840"/>
          <path d="M112 23l-6 6 6 6M132 23l6 6-6 6" stroke="rgba(255,255,255,.55)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/><path d="M158 23a7 7 0 1 1-2 5" stroke="rgba(255,255,255,.55)" strokeWidth="2.2" strokeLinecap="round"/><rect x="180" y="17" width="290" height="24" rx="8" fill="rgba(255,255,255,.08)"/>
          <circle cx="198" cy="29" r="4" fill="rgba(255,255,255,.45)"/>
          <rect x="210" y="26" width="110" height="6" rx="3" fill="rgba(255,255,255,.4)"/>
          <rect x="560" y="20" width="52" height="18" rx="9" fill="rgba(249,115,22,.25)"/>
          <rect x="24" y="70" width="132" height="346" rx="14" fill="rgba(255,255,255,.045)" stroke="rgba(255,255,255,.08)"/>
          <circle cx="48" cy="96" r="11" fill="#f97316"/>
          <rect x="66" y="90" width="58" height="8" rx="4" fill="rgba(255,255,255,.8)"/>
          {[0,1,2,3,4].map(i=>(<g key={i}><rect x="38" y={128+i*44} width="104" height="30" rx="9" fill={i===0?"rgba(249,115,22,.22)":"rgba(255,255,255,.05)"}/><circle cx="54" cy={143+i*44} r="5" fill={i===0?"#f97316":"rgba(255,255,255,.3)"}/><rect x="66" y={139+i*44} width={i===0?52:42} height="7" rx="3.5" fill="rgba(255,255,255,.55)"/></g>))}
          <rect x="38" y="364" width="104" height="34" rx="10" fill="rgba(255,255,255,.06)"/>
          <circle cx="54" cy="381" r="7" fill="rgba(255,255,255,.35)"/><rect x="68" y="377" width="44" height="7" rx="3.5" fill="rgba(255,255,255,.45)"/>
          <rect x="176" y="70" width="440" height="150" rx="14" fill="#2a1a10" stroke="rgba(249,115,22,.3)"/>
          <rect x="198" y="94" width="170" height="13" rx="6.5" fill="rgba(255,255,255,.88)"/>
          <rect x="198" y="118" width="112" height="9" rx="4.5" fill="rgba(255,255,255,.4)"/>
          <rect x="198" y="146" width="84" height="30" rx="15" fill="#f97316"/>
          <path d="M330 196 C380 178 404 150 448 158 C492 166 520 128 594 132" stroke="#f97316" strokeWidth="4" strokeLinecap="round"/>
          {[0,1,2].map(i=>(<g key={i}><rect x={176+i*152} y="240" width="136" height="176" rx="14" fill="rgba(255,255,255,.045)" stroke="rgba(255,255,255,.08)"/><rect x={192+i*152} y="258" width="104" height="72" rx="10" fill={i===1?"rgba(249,115,22,.35)":"rgba(255,255,255,.12)"}/><rect x={192+i*152} y="348" width="78" height="9" rx="4.5" fill="rgba(255,255,255,.8)"/><rect x={192+i*152} y="366" width="52" height="8" rx="4" fill="rgba(255,255,255,.35)"/><rect x={192+i*152} y="388" width="44" height="16" rx="8" fill={i===1?"#f97316":"rgba(255,255,255,.14)"}/></g>))}
        </svg>
      )}
    </div>
  );
}
