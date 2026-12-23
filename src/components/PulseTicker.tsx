"use client";

import { motion } from "framer-motion";

const ITEMS = [
  "BERLIN • WARSAW • PRAGUE • MILAN",
  "35+ ACTIVE GEOS",
  "99.4% S2S ATTRIBUTION MATCH",
  "DATA OVER ASSUMPTIONS",
  "EMPIRICAL SPLIT-TESTING",
  "EUROPEAN LEGAL ENTITIES",
  "IGAMING • AFFILIATE • FINTECH",
];

export function PulseTicker() {
  return (
    <div className="relative overflow-hidden border-b border-slate-200 bg-navy py-2 text-[11px] font-mono uppercase tracking-widest text-blue-200">
      <motion.div
        className="flex w-max gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
