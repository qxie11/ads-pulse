"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, MapPin } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { WorldMapSvg } from "@/components/WorldMapSvg";

export function Markets({ dict }: { dict: Dictionary }) {
  const [activeRegion, setActiveRegion] = useState(dict.markets.regions[0].id);
  const current =
    dict.markets.regions.find((r) => r.id === activeRegion) ??
    dict.markets.regions[0];

  return (
    <section
      id="markets"
      className="border-b border-slate-200 bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-accent">
            {dict.markets.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {dict.markets.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap gap-2">
              {dict.markets.regions.map((region) => (
                <motion.button
                  key={region.id}
                  type="button"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveRegion(region.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
                    activeRegion === region.id
                      ? "bg-navy text-white font-semibold shadow-sm"
                      : "border border-slate-200 bg-surface text-slate-600 hover:border-blue-300 hover:text-navy"
                  }`}
                >
                  {region.name}
                </motion.button>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-surface p-6 transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-md">
              <div className="flex items-center gap-2 text-accent text-xs font-mono uppercase tracking-wider">
                <MapPin className="h-4 w-4" />
                {dict.markets.activeRegionLabel}: {current.name}
              </div>
              <p className="mt-3 font-display text-xl font-semibold text-navy">
                {current.markets}
              </p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {current.focus}
              </p>
            </div>
          </div>

          <div
            id="entities"
            className="lg:col-span-5 rounded-2xl border border-slate-200 bg-navy p-6 sm:p-8 text-white shadow-md"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-300">
              <Building2 className="h-4 w-4" />
              {dict.markets.entitiesTitle}
            </div>
            <p className="mt-2 text-sm text-slate-300">
              {dict.markets.entitiesSubtitle}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {dict.markets.entities.map((entity) => (
                <motion.div
                  key={entity.code}
                  whileHover={{ y: -4, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-blue-400/50 hover:bg-white/10"
                >
                  <span className="font-mono text-xs text-blue-300">
                    {entity.code}
                  </span>
                  <div className="mt-1 font-display text-base font-semibold text-white">
                    {entity.country}
                  </div>
                  <div className="text-xs text-slate-400">{entity.city}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <WorldMapSvg
            activeRegion={activeRegion}
            onSelectRegion={setActiveRegion}
          />
        </div>
      </div>
    </section>
  );
}
