"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface WorldMapSvgProps {
  activeRegion: string;
  onSelectRegion: (id: string) => void;
}

const LANGUAGE_HUBS = [
  { code: "UK", label: "EN • London", locale: "en", x: 350, y: 120, region: "europe" },
  { code: "FR", label: "FR • Paris", locale: "fr", x: 375, y: 175, region: "europe" },
  { code: "ES", label: "ES • Madrid", locale: "es", x: 325, y: 245, region: "europe" },
  { code: "DE", label: "DE • Berlin", locale: "de", x: 455, y: 135, region: "europe" },
  { code: "CZ", label: "CS • Prague", locale: "cs", x: 485, y: 165, region: "europe" },
  { code: "PL", label: "PL • Warsaw", locale: "pl", x: 535, y: 135, region: "europe" },
  { code: "IT", label: "IT • Milan", locale: "it", x: 455, y: 225, region: "europe" },
  { code: "UA", label: "UK • Kyiv", locale: "uk", x: 615, y: 160, region: "cis" },
  { code: "RU", label: "RU • CIS", locale: "ru", x: 705, y: 125, region: "cis" },
];

export function WorldMapSvg({ activeRegion, onSelectRegion }: WorldMapSvgProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy p-5 sm:p-8 shadow-md">
      <div className="mb-4 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-blue-300">
        <span>Active Language &amp; Legal Markets</span>
        <span>9 Supported Languages</span>
      </div>

      <svg
        viewBox="0 0 1000 340"
        className="w-full h-auto"
        role="img"
        aria-label="Supported Language Markets Map"
      >
        <defs>
          <pattern id="lang-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="16" cy="16" r="1.2" fill="rgba(148,163,184,0.16)" />
          </pattern>
        </defs>
        <rect width="1000" height="340" fill="url(#lang-grid)" rx="12" />

        {/* Connection arcs from Central EU Hub (Berlin/Prague) */}
        {LANGUAGE_HUBS.filter((h) => h.code !== "DE").map((hub) => {
          const isHighlighted = activeRegion === hub.region;
          const mx = (455 + hub.x) / 2;
          const my = Math.min(135, hub.y) - 35;
          return (
            <path
              key={hub.code}
              d={`M 455 135 Q ${mx} ${my} ${hub.x} ${hub.y}`}
              fill="none"
              stroke={isHighlighted ? "#60A5FA" : "rgba(96,165,250,0.28)"}
              strokeWidth={isHighlighted ? "1.8" : "1.1"}
              strokeDasharray="4 4"
            />
          );
        })}

        {/* Pulsing Language Market Markers */}
        {LANGUAGE_HUBS.map((hub) => {
          const isHighlighted = activeRegion === hub.region;
          return (
            <Link key={hub.code} href={`/${hub.locale}`}>
              <g
                onClick={() => onSelectRegion(hub.region)}
                className="cursor-pointer group"
              >
                <motion.circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isHighlighted ? 16 : 12}
                  fill="rgba(59, 130, 246, 0.25)"
                  animate={{ scale: [1, 1.35, 1], opacity: [0.75, 0.2, 0.75] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isHighlighted ? 6.5 : 5}
                  fill={isHighlighted ? "#60A5FA" : "#FFFFFF"}
                  stroke="#0A1628"
                  strokeWidth="2"
                />
                <text
                  x={hub.x}
                  y={hub.y - 14}
                  textAnchor="middle"
                  className="fill-slate-100 font-mono text-[11px] font-semibold group-hover:fill-blue-300"
                >
                  {hub.label}
                </text>
              </g>
            </Link>
          );
        })}
      </svg>
    </div>
  );
}
