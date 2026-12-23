"use client";

import { motion } from "framer-motion";

interface WorldMapSvgProps {
  activeRegion: string;
  onSelectRegion: (id: string) => void;
}

const HUBS = [
  { id: "europe", label: "EU • Berlin / Prague", x: 510, y: 125 },
  { id: "cis", label: "CIS • Almaty", x: 640, y: 135 },
  { id: "mena", label: "MENA • Dubai", x: 585, y: 205 },
  { id: "latam", label: "LATAM • São Paulo", x: 325, y: 310 },
  { id: "sea", label: "SEA • Singapore", x: 755, y: 255 },
];

export function WorldMapSvg({ activeRegion, onSelectRegion }: WorldMapSvgProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy p-4 sm:p-6 shadow-md">
      <div className="mb-3 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-blue-300">
        <span>Global Operations Map</span>
        <span>35+ Active Geos</span>
      </div>

      <svg
        viewBox="0 0 1000 440"
        className="w-full h-auto"
        role="img"
        aria-label="Global Operations Map"
      >
        {/* Subtle grid */}
        <defs>
          <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="1000" height="440" fill="url(#map-grid)" rx="12" />

        {/* Stylized Continents */}
        <g fill="#162947" stroke="#254475" strokeWidth="1.2">
          {/* North America */}
          <path d="M120,75 L255,65 L295,120 L250,185 L180,195 L135,145 Z" />
          {/* South America (LATAM) */}
          <path
            d="M255,220 L345,235 L370,305 L315,395 L275,365 L250,285 Z"
            className={`cursor-pointer transition-colors ${
              activeRegion === "latam" ? "fill-blue-700/60 stroke-blue-400" : "hover:fill-navy-700"
            }`}
            onClick={() => onSelectRegion("latam")}
          />
          {/* Europe */}
          <path
            d="M445,75 L560,65 L585,125 L540,160 L455,155 L435,115 Z"
            className={`cursor-pointer transition-colors ${
              activeRegion === "europe" ? "fill-blue-700/60 stroke-blue-400" : "hover:fill-navy-700"
            }`}
            onClick={() => onSelectRegion("europe")}
          />
          {/* Africa & MENA */}
          <path
            d="M455,175 L575,170 L620,225 L575,335 L495,345 L450,255 Z"
            className={`cursor-pointer transition-colors ${
              activeRegion === "mena" ? "fill-blue-700/60 stroke-blue-400" : "hover:fill-navy-700"
            }`}
            onClick={() => onSelectRegion("mena")}
          />
          {/* CIS / Eurasia */}
          <path
            d="M575,65 L795,60 L840,145 L720,175 L590,160 Z"
            className={`cursor-pointer transition-colors ${
              activeRegion === "cis" ? "fill-blue-700/60 stroke-blue-400" : "hover:fill-navy-700"
            }`}
            onClick={() => onSelectRegion("cis")}
          />
          {/* Southeast Asia */}
          <path
            d="M705,190 L825,185 L855,275 L765,305 L715,255 Z"
            className={`cursor-pointer transition-colors ${
              activeRegion === "sea" ? "fill-blue-700/60 stroke-blue-400" : "hover:fill-navy-700"
            }`}
            onClick={() => onSelectRegion("sea")}
          />
          {/* Australia */}
          <path d="M780,320 L875,315 L890,380 L805,390 Z" />
        </g>

        {/* Connection lines from EU Hub */}
        {HUBS.filter((h) => h.id !== "europe").map((hub) => (
          <line
            key={hub.id}
            x1={510}
            y1={125}
            x2={hub.x}
            y2={hub.y}
            stroke={activeRegion === hub.id ? "#60A5FA" : "rgba(96,165,250,0.28)"}
            strokeWidth={activeRegion === hub.id ? "2" : "1.2"}
            strokeDasharray="4 4"
          />
        ))}

        {/* Pulsing Hub Markers */}
        {HUBS.map((hub) => {
          const isActive = activeRegion === hub.id;
          return (
            <g
              key={hub.id}
              onClick={() => onSelectRegion(hub.id)}
              className="cursor-pointer"
            >
              <motion.circle
                cx={hub.x}
                cy={hub.y}
                r={isActive ? 16 : 11}
                fill="rgba(59, 130, 246, 0.22)"
                animate={{ scale: [1, 1.35, 1], opacity: [0.7, 0.2, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <circle
                cx={hub.x}
                cy={hub.y}
                r={isActive ? 6.5 : 4.5}
                fill={isActive ? "#60A5FA" : "#FFFFFF"}
                stroke="#0A1628"
                strokeWidth="2"
              />
              <text
                x={hub.x}
                y={hub.y - 14}
                textAnchor="middle"
                className="fill-slate-200 font-mono text-[10px] font-semibold"
              >
                {hub.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
