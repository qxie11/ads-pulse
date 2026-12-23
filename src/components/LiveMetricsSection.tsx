"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Locale, Dictionary } from "@/lib/i18n";

const VERTICALS = [
  {
    id: "igaming",
    label: "iGaming",
    cpa: "-31%",
    roas: "3.4x",
    cr: "18.6%",
    geos: "DE, IT, PL, CZ",
  },
  {
    id: "affiliate",
    label: "Affiliate",
    cpa: "-24%",
    roas: "+215%",
    cr: "14.2%",
    geos: "ES, FR, UK, LATAM",
  },
  {
    id: "fintech",
    label: "Fintech",
    cpa: "-28%",
    roas: "2.9x",
    cr: "11.8%",
    geos: "DE, UK, FR, UA",
  },
];

export function LiveMetricsSection({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [selected, setSelected] = useState(VERTICALS[0].id);
  const current = VERTICALS.find((v) => v.id === selected) ?? VERTICALS[0];

  return (
    <section className="border-b border-slate-200 bg-navy py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-300">
              {dict.liveMetrics.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {dict.liveMetrics.title}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {VERTICALS.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelected(v.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-all ${
                  selected === v.id
                    ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.5)]"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-blue-400/60 hover:bg-white/10 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.35)]"
          >
            <div className="text-xs font-mono uppercase text-slate-400">
              {dict.liveMetrics.cpaLabel}
            </div>
            <div className="mt-3 font-display text-4xl font-bold text-blue-400">
              {current.cpa}
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-blue-400/60 hover:bg-white/10 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.35)]"
          >
            <div className="text-xs font-mono uppercase text-slate-400">
              {dict.liveMetrics.roasLabel}
            </div>
            <div className="mt-3 font-display text-4xl font-bold text-white">
              {current.roas}
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-blue-400/60 hover:bg-white/10 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.35)]"
          >
            <div className="text-xs font-mono uppercase text-slate-400">
              {dict.liveMetrics.crLabel}
            </div>
            <div className="mt-3 font-display text-4xl font-bold text-white">
              {current.cr}
            </div>
          </motion.div>
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col justify-between transition-colors hover:border-blue-400/60 hover:bg-white/10 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.35)]"
          >
            <div>
              <div className="text-xs font-mono uppercase text-slate-400">
                {dict.liveMetrics.geosLabel}
              </div>
              <div className="mt-3 font-mono text-sm text-blue-200">
                {current.geos}
              </div>
            </div>
            <Link
              href={`/${locale}/cases`}
              className="mt-4 inline-flex items-center gap-1 text-xs font-mono uppercase text-blue-300 hover:text-white"
            >
              {dict.liveMetrics.viewCases} <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
