"use client";

import { motion } from "framer-motion";
import {
  Crosshair,
  Palette,
  LineChart,
  TrendingUp,
  Globe,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

const ICONS = [Crosshair, Palette, LineChart, TrendingUp, Globe];

export function Services({ dict }: { dict: Dictionary }) {
  return (
    <section id="services" className="border-b border-slate-200 bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-accent">
            {dict.services.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {dict.services.title}
          </h2>
          <p className="mt-4 text-slate-600">{dict.services.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dict.services.items.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={service.tag}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors duration-300 hover:border-blue-400 hover:shadow-[0_20px_40px_-15px_rgba(29,78,216,0.2)]"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/0 blur-2xl transition-all duration-500 group-hover:bg-blue-500/15" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-slate-400 transition-colors group-hover:text-accent">
                      {service.tag}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-accent-light text-accent transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-navy group-hover:text-white group-hover:shadow-md">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-navy transition-colors group-hover:text-accent">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
