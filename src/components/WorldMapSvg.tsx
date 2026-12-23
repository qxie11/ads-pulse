"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { geoMercator, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldData from "world-atlas/countries-110m.json";
import { Plus, Minus } from "lucide-react";

interface WorldMapSvgProps {
  activeRegion: string;
  onSelectRegion: (id: string) => void;
}

interface CountryMeta {
  name: string;
  locale: string;
  region: string;
  fill: string;
  stroke: string;
  coords: [number, number]; // [lon, lat]
}

// ISO 3166-1 numeric codes for our 9 supported language markets
const LANGUAGE_COUNTRIES: Record<string, CountryMeta> = {
  "826": {
    name: "United Kingdom (EN)",
    locale: "en",
    region: "europe",
    fill: "rgba(99, 102, 241, 0.38)",
    stroke: "#818CF8",
    coords: [-0.12, 51.5],
  },
  "250": {
    name: "France (FR)",
    locale: "fr",
    region: "europe",
    fill: "rgba(99, 102, 241, 0.38)",
    stroke: "#818CF8",
    coords: [2.35, 48.85],
  },
  "724": {
    name: "Spain (ES)",
    locale: "es",
    region: "europe",
    fill: "rgba(20, 184, 166, 0.35)",
    stroke: "#2DD4BF",
    coords: [-3.7, 40.4],
  },
  "276": {
    name: "Germany (DE)",
    locale: "de",
    region: "europe",
    fill: "rgba(99, 102, 241, 0.42)",
    stroke: "#818CF8",
    coords: [13.4, 52.52],
  },
  "203": {
    name: "Czech Republic (CS)",
    locale: "cs",
    region: "europe",
    fill: "rgba(132, 204, 22, 0.35)",
    stroke: "#A3E635",
    coords: [14.43, 50.07],
  },
  "616": {
    name: "Poland (PL)",
    locale: "pl",
    region: "europe",
    fill: "rgba(132, 204, 22, 0.35)",
    stroke: "#A3E635",
    coords: [21.01, 52.23],
  },
  "380": {
    name: "Italy (IT)",
    locale: "it",
    region: "europe",
    fill: "rgba(20, 184, 166, 0.35)",
    stroke: "#2DD4BF",
    coords: [12.49, 41.9],
  },
  "804": {
    name: "Ukraine (UK)",
    locale: "uk",
    region: "cis",
    fill: "rgba(192, 132, 252, 0.32)",
    stroke: "#C084FC",
    coords: [30.52, 50.45],
  },
  "643": {
    name: "CIS / RU (RU)",
    locale: "ru",
    region: "cis",
    fill: "rgba(192, 132, 252, 0.18)",
    stroke: "#9333EA",
    coords: [37.61, 55.75],
  },
};

export function WorldMapSvg({ activeRegion, onSelectRegion }: WorldMapSvgProps) {
  const [viewMode, setViewMode] = useState<"europe" | "world">("europe");
  const [zoom, setZoom] = useState(1);
  const [hovered, setHovered] = useState<string | null>(null);

  const countries = useMemo(() => {
    const topo = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    return feature(topo, topo.objects.countries).features;
  }, []);

  const { pathGenerator, projection } = useMemo(() => {
    if (viewMode === "europe") {
      const proj = geoMercator()
        .center([24, 52])
        .scale(480 * zoom)
        .translate([480, 210]);
      return { pathGenerator: geoPath().projection(proj), projection: proj };
    }
    const proj = geoNaturalEarth1()
      .scale(175 * zoom)
      .translate([480, 210]);
    return { pathGenerator: geoPath().projection(proj), projection: proj };
  }, [viewMode, zoom]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#080D1A] shadow-xl">
      {/* Top-right Controls */}
      <div className="absolute right-4 top-4 z-20 flex flex-col items-end gap-2">
        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-navy/90 p-1 backdrop-blur-md">
          <button
            type="button"
            onClick={() => {
              setViewMode("europe");
              setZoom(1);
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
            onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.2).toFixed(2)))}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-navy/90 text-slate-200 hover:border-blue-400 hover:text-white"
            aria-label="Zoom in"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.2).toFixed(2)))}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-navy/90 text-slate-200 hover:border-blue-400 hover:text-white"
            aria-label="Zoom out"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {hovered && (
        <div className="pointer-events-none absolute bottom-4 left-4 z-20 rounded-lg border border-blue-400/40 bg-navy/90 px-3 py-1.5 text-xs font-mono text-blue-200 backdrop-blur-md">
          {hovered}
        </div>
      )}

      <svg
        viewBox="0 0 960 400"
        className="w-full h-auto"
        role="img"
        aria-label="Real Geographic Map of Supported Markets"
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
        <rect width="960" height="400" fill="url(#geo-grid)" />

        {/* Real Country Contours */}
        {countries.map((geo, idx) => {
          const id = String(geo.id ?? idx);
          if (id === "010") return null; // skip Antarctica
          const meta = LANGUAGE_COUNTRIES[id];
          const d = pathGenerator(geo) ?? "";
          if (!d) return null;

          if (!meta) {
            return (
              <path
                key={id}
                d={d}
                fill="#0F172A"
                stroke="#1E293B"
                strokeWidth={0.7}
              />
            );
          }

          const isActive = activeRegion === meta.region;
          const pt = projection(meta.coords);

          return (
            <Link key={id} href={`/${meta.locale}`}>
              <g
                onMouseEnter={() => setHovered(meta.name)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => onSelectRegion(meta.region)}
                className="cursor-pointer group"
              >
                <path
                  d={d}
                  fill={meta.fill}
                  stroke={meta.stroke}
                  strokeWidth={isActive ? 1.6 : 1.1}
                  className="transition-all duration-200 group-hover:brightness-125"
                />
                {pt && (
                  <g>
                    <rect
                      x={pt[0] - 4.5}
                      y={pt[1] - 4.5}
                      width="9"
                      height="9"
                      rx="2"
                      fill="#0A1628"
                      stroke={meta.stroke}
                      strokeWidth="1.5"
                    />
                    <circle cx={pt[0]} cy={pt[1]} r="1.8" fill="#FFFFFF" />
                  </g>
                )}
              </g>
            </Link>
          );
        })}
      </svg>
    </div>
  );
}
