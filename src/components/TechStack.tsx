"use client";

import { motion } from "framer-motion";
import { Cpu, Layers, Radio, Database } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

const ICONS = [Radio, Layers, Database, Cpu];

export function TechStack({ dict }: { dict: Dictionary }) {
  return (
    <section className="border-b border-slate-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-accent">
            {dict.techStack.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {dict.techStack.title}
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.techStack.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={item.name}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="group rounded-2xl border border-slate-200 bg-surface p-6 transition-all hover:border-blue-400 hover:bg-white hover:shadow-[0_18px_36px_-12px_rgba(29,78,216,0.2)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Icon className="h-5 w-5 text-blue-300" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-navy group-hover:text-accent">
                  {item.name}
                </h3>
                <p className="mt-2 font-mono text-xs text-slate-500">
                  {item.stack}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
