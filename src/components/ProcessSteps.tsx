"use client";

import { motion } from "framer-motion";
import type { Dictionary } from "@/lib/i18n";

export function ProcessSteps({ dict }: { dict: Dictionary }) {
  return (
    <section className="border-b border-slate-200 bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-accent">
            {dict.processSteps.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {dict.processSteps.title}
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.processSteps.items.map((item) => (
            <motion.div
              key={item.step}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-blue-400 hover:shadow-lg"
            >
              <span className="font-mono text-2xl font-bold text-accent">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-navy group-hover:text-accent">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
