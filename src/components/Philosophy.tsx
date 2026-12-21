"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

export function Philosophy({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="philosophy"
      className="border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-widest text-accent">
              {dict.philosophy.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {dict.philosophy.title}
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              {dict.philosophy.subtitle}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {dict.philosophy.items.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ x: 8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 350, damping: 24 }}
                className="group flex gap-4 rounded-2xl border border-slate-200 bg-surface p-6 transition-all duration-300 hover:border-blue-400 hover:bg-white hover:shadow-[0_14px_30px_-12px_rgba(29,78,216,0.18)]"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:scale-125" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
