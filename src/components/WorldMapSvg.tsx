"use client";

import { motion } from "framer-motion";

interface WorldMapSvgProps {
  activeRegion: string;
  onSelectRegion: (id: string) => void;
}

const HUBS = [
  { id: "europe", label: "EU • Berlin / Prague", x: 505, y: 118 },
  { id: "cis", label: "CIS • Almaty", x: 645, y: 132 },
  { id: "mena", label: "MENA • Dubai", x: 590, y: 198 },
  { id: "latam", label: "LATAM • São Paulo", x: 328, y: 298 },
  { id: "sea", label: "SEA • Singapore", x: 755, y: 245 },
];

// Compact dotted-continent coordinate clusters (col, row on 50x22 grid)
const DOTS: Array<[number, number, string?]> = [
  // North America
  [7,4],[8,4],[9,4],[10,4],[11,4],[6,5],[7,5],[8,5],[9,5],[10,5],[11,5],[12,5],
  [7,6],[8,6],[9,6],[10,6],[11,6],[8,7],[9,7],[10,7],[9,8],[10,8],
  // LATAM
  [14,11,"latam"],[15,11,"latam"],[14,12,"latam"],[15,12,"latam"],[16,12,"latam"],
  [15,13,"latam"],[16,13,"latam"],[17,13,"latam"],[15,14,"latam"],[16,14,"latam"],
  [17,14,"latam"],[16,15,"latam"],[17,15,"latam"],[15,16,"latam"],[16,16,"latam"],
  [15,17,"latam"],[15,18,"latam"],
  // Europe
  [23,4,"europe"],[24,4,"europe"],[25,4,"europe"],[26,4,"europe"],
  [22,5,"europe"],[23,5,"europe"],[24,5,"europe"],[25,5,"europe"],[26,5,"europe"],[27,5,"europe"],
  [23,6,"europe"],[24,6,"europe"],[25,6,"europe"],[26,6,"europe"],[27,6,"europe"],
  [23,7,"europe"],[24,7,"europe"],[25,7,"europe"],[26,7,"europe"],
  // MENA & Africa
  [24,9,"mena"],[25,9,"mena"],[26,9,"mena"],[27,9,"mena"],[28,9,"mena"],[29,9,"mena"],
  [23,10,"mena"],[24,10,"mena"],[25,10,"mena"],[26,10,"mena"],[27,10,"mena"],[28,10,"mena"],[29,10,"mena"],
  [24,11],[25,11],[26,11],[27,11],[25,12],[26,12],[27,12],[25,13],[26,13],[26,14],[26,15],
  // CIS / Eurasia
  [28,4,"cis"],[29,4,"cis"],[30,4,"cis"],[31,4,"cis"],[32,4,"cis"],[33,4,"cis"],[34,4,"cis"],[35,4,"cis"],[36,4,"cis"],
  [28,5,"cis"],[29,5,"cis"],[30,5,"cis"],[31,5,"cis"],[32,5,"cis"],[33,5,"cis"],[34,5,"cis"],[35,5,"cis"],[36,5,"cis"],[37,5,"cis"],
  [29,6,"cis"],[30,6,"cis"],[31,6,"cis"],[32,6,"cis"],[33,6,"cis"],[34,6,"cis"],[35,6,"cis"],[36,6,"cis"],
  [30,7,"cis"],[31,7,"cis"],[32,7,"cis"],[33,7,"cis"],[34,7,"cis"],
  // SEA & East Asia
  [35,8,"sea"],[36,8,"sea"],[37,8,"sea"],[38,8,"sea"],[39,8,"sea"],
  [35,9,"sea"],[36,9,"sea"],[37,9,"sea"],[38,9,"sea"],[39,9,"sea"],
  [36,10,"sea"],[37,10,"sea"],[38,10,"sea"],[37,11,"sea"],[38,11,"sea"],[39,11,"sea"],
  [37,12,"sea"],[38,12,"sea"],[39,12,"sea"],
  // Australia
  [40,15],[41,15],[42,15],[40,16],[41,16],[42,16],[43,16],[41,17],[42,17],
];

export function WorldMapSvg({ activeRegion, onSelectRegion }: WorldMapSvgProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-navy p-5 sm:p-8 shadow-md">
      <div className="mb-4 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-blue-300">
        <span>Global Operations Network</span>
        <span>35+ Active Geos</span>
      </div>

      <svg
        viewBox="0 0 1000 420"
        className="w-full h-auto"
        role="img"
        aria-label="Global Operations Map"
      >
        {/* Dotted World Matrix */}
        {DOTS.map(([col, row, region], i) => {
          const isRegionActive = region && region === activeRegion;
          return (
            <circle
              key={i}
              cx={col * 20 + 10}
              cy={row * 19 + 15}
              r={isRegionActive ? 4.2 : 3.2}
              onClick={() => region && onSelectRegion(region)}
              className={`transition-all duration-300 ${
                region ? "cursor-pointer" : ""
              } ${
                isRegionActive
                  ? "fill-blue-400"
                  : region
                  ? "fill-slate-600 hover:fill-blue-300"
                  : "fill-slate-800"
              }`}
            />
          );
        })}

        {/* Connection arcs from EU Hub */}
        {HUBS.filter((h) => h.id !== "europe").map((hub) => {
          const isActive = activeRegion === hub.id;
          const mx = (505 + hub.x) / 2;
          const my = Math.min(118, hub.y) - 45;
          return (
            <path
              key={hub.id}
              d={`M 505 118 Q ${mx} ${my} ${hub.x} ${hub.y}`}
              fill="none"
              stroke={isActive ? "#60A5FA" : "rgba(96,165,250,0.22)"}
              strokeWidth={isActive ? "2" : "1.2"}
              strokeDasharray="4 4"
            />
          );
        })}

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
                fill="rgba(59, 130, 246, 0.25)"
                animate={{ scale: [1, 1.35, 1], opacity: [0.75, 0.2, 0.75] }}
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
                className="fill-slate-100 font-mono text-[11px] font-semibold"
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
