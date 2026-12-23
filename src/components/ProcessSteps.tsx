"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    step: "01",
    title: "Unit-Economics Audit",
    desc: "We benchmark target CPA, LTV cohorts, and compliance requirements before spending a single euro.",
  },
  {
    step: "02",
    title: "Creative & Funnel Sprint",
    desc: "Rapid production of localized static, motion, and UGC angles paired with custom pre-landers.",
  },
  {
    step: "03",
    title: "Empirical Split-Testing",
    desc: "Structured A/B validation across traffic sources to isolate winning combinations.",
  },
  {
    step: "04",
    title: "Multi-Geo Scaling",
    desc: "Aggressive budget expansion into profitable cohorts with real-time BI reporting.",
  },
];

export function ProcessSteps() {
  return (
    <section className="border-b border-slate-200 bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-accent">
            Execution Pipeline
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            From hypothesis to scale in 4 steps
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => (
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
