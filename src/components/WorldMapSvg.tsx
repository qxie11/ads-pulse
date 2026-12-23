"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";

interface WorldMapSvgProps {
  activeRegion: string;
  onSelectRegion: (id: string) => void;
}

interface CountryShape {
  id: string;
  name: string;
  locale?: string;
  region: string;
  d: string;
  fill: string;
  stroke: string;
  hub?: [number, number];
}

const COUNTRIES: CountryShape[] = [
  {
    id: "UK",
    name: "United Kingdom (EN)",
    locale: "en",
    region: "europe",
    d: "M 185 110 L 210 95 L 222 120 L 215 155 L 235 170 L 225 190 L 188 188 L 195 162 L 182 140 Z",
    fill: "rgba(99, 102, 241, 0.35)",
    stroke: "#818CF8",
    hub: [212, 168],
  },
  {
    id: "FR",
    name: "France (FR)",
    locale: "fr",
    region: "europe",
    d: "M 205 202 L 265 190 L 292 215 L 285 258 L 245 272 L 210 252 L 215 225 Z",
    fill: "rgba(99, 102, 241, 0.35)",
    stroke: "#818CF8",
    hub: [248, 224],
  },
  {
    id: "ES",
    name: "Spain (ES)",
    locale: "es",
    region: "europe",
    d: "M 152 265 L 232 260 L 242 292 L 212 325 L 158 322 L 145 292 Z",
    fill: "rgba(20, 184, 166, 0.32)",
    stroke: "#2DD4BF",
    hub: [194, 292],
  },
  {
    id: "DE",
    name: "Germany (DE)",
    locale: "de",
    region: "europe",
    d: "M 282 155 L 335 152 L 348 195 L 332 225 L 288 220 L 275 188 Z",
    fill: "rgba(99, 102, 241, 0.38)",
    stroke: "#818CF8",
    hub: [315, 182],
  },
  {
    id: "CZ",
    name: "Czech Republic (CS)",
    locale: "cs",
    region: "europe",
    d: "M 332 198 L 372 195 L 382 215 L 348 224 L 328 214 Z",
    fill: "rgba(132, 204, 22, 0.32)",
    stroke: "#A3E635",
    hub: [354, 208],
  },
  {
    id: "PL",
    name: "Poland (PL)",
    locale: "pl",
    region: "europe",
    d: "M 342 145 L 408 142 L 422 182 L 382 196 L 338 186 Z",
    fill: "rgba(132, 204, 22, 0.32)",
    stroke: "#A3E635",
    hub: [382, 166],
  },
  {
    id: "IT",
    name: "Italy (IT)",
    locale: "it",
    region: "europe",
    d: "M 292 235 L 330 232 L 352 275 L 372 308 L 355 322 L 332 288 L 302 262 Z",
    fill: "rgba(20, 184, 166, 0.32)",
    stroke: "#2DD4BF",
    hub: [324, 272],
  },
  {
    id: "UA",
    name: "Ukraine (UK)",
    locale: "uk",
    region: "cis",
    d: "M 422 178 L 515 172 L 545 205 L 515 235 L 445 230 L 418 205 Z",
    fill: "rgba(192, 132, 252, 0.28)",
    stroke: "#C084FC",
    hub: [478, 198],
  },
  {
    id: "RU",
    name: "CIS / RU (RU)",
    locale: "ru",
    region: "cis",
    d: "M 440 55 L 780 42 L 890 120 L 820 195 L 620 195 L 545 170 L 435 150 L 420 95 Z",
    fill: "rgba(192, 132, 252, 0.16)",
    stroke: "#9333EA",
    hub: [565, 132],
  },
  // Background context countries
  {
    id: "NORDICS",
    name: "Nordics",
    region: "europe",
    d: "M 285 65 L 385 45 L 425 85 L 385 128 L 325 135 L 280 112 Z",
    fill: "rgba(56, 189, 248, 0.18)",
    stroke: "#38BDF8",
  },
  {
    id: "KZ",
    name: "Central Asia",
    region: "cis",
    d: "M 605 198 L 795 182 L 845 235 L 760 282 L 625 268 L 590 232 Z",
    fill: "rgba(192, 132, 252, 0.22)",
    stroke: "#A855F7",
  },
];

export function WorldMapSvg({ activeRegion, onSelectRegion }: WorldMapSvgProps) {
  const [viewMode, setViewMode] = useState<"europe" | "world">("europe");
  const [zoom, setZoom] = useState(1);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#080D1A] shadow-xl">
      {/* Top-right Controls */}
      <div className="absolute right-4 top-4 z-20 flex flex-col items-end gap-2">
        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-navy/90 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => {
              setViewMode("europe");
              setZoom(1.15);
            }}
            className={`rounded-full px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors ${
              viewMode === "europe"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Europe &amp; CIS
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode("world");
              setZoom(1);
            }}
            className={`rounded-full px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider transition-colors ${
              viewMode === "world"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:text-white"
            }`}
          >
            World
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.55, +(z + 0.15).toFixed(2)))}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-navy/90 text-slate-200 hover:border-blue-400 hover:text-white"
            aria-label="Zoom in"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.9, +(z - 0.15).toFixed(2)))}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-navy/90 text-slate-200 hover:border-blue-400 hover:text-white"
            aria-label="Zoom out"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Hovered Country Pill */}
      {hovered && (
        <div className="pointer-events-none absolute bottom-4 left-4 z-20 rounded-lg border border-blue-400/40 bg-navy/90 px-3 py-1.5 text-xs font-mono text-blue-200 backdrop-blur-md">
          {hovered}
        </div>
      )}

      <div className="overflow-hidden">
        <svg
          viewBox="0 0 960 370"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: viewMode === "europe" ? "38% 52%" : "50% 50%",
          }}
          className="w-full h-auto transition-transform duration-300 ease-out"
          role="img"
          aria-label="European and CIS Language Markets Map"
        >
          <defs>
            <pattern id="geo-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="rgba(148,163,184,0.08)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="960" height="370" fill="url(#geo-grid)" />

          {COUNTRIES.map((c) => {
            const isActive = activeRegion === c.region;
            const content = (
              <g
                onMouseEnter={() => setHovered(c.name)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onSelectRegion(c.region)}
                className="cursor-pointer group"
              >
                <path
                  d={c.d}
                  fill={c.fill}
                  stroke={c.stroke}
                  strokeWidth={isActive ? 1.8 : 1.1}
                  className="transition-all duration-200 group-hover:brightness-125"
                />
                {c.hub && (
                  <g>
                    <rect
                      x={c.hub[0] - 5}
                      y={c.hub[1] - 5}
                      width="10"
                      height="10"
                      rx="2"
                      fill="#0A1628"
                      stroke={c.stroke}
                      strokeWidth="1.5"
                    />
                    <circle cx={c.hub[0]} cy={c.hub[1]} r="2" fill="#FFFFFF" />
                  </g>
                )}
              </g>
            );

            return c.locale ? (
              <Link key={c.id} href={`/${c.locale}`}>
                {content}
              </Link>
            ) : (
              <g key={c.id}>{content}</g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
