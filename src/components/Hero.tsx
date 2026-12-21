"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Globe2, ShieldCheck, Zap } from "lucide-react";
import type { Locale, Dictionary } from "@/lib/i18n";
import { Hero3D } from "@/components/Hero3D";

interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

export function Hero({ locale, dict }: HeroProps) {
  const metrics = [
    { label: dict.hero.metrics.founded, value: "2019", icon: ShieldCheck },
    { label: dict.hero.metrics.markets, value: "35+", icon: Globe2 },
    { label: dict.hero.metrics.entities, value: "4", icon: BarChart3 },
    { label: dict.hero.metrics.accountability, value: "100%", icon: Zap },
  ];

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-grid-navy bg-white">
      <div className="pointer-events-none absolute -top-32 right-0 h-[460px] w-[560px] rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-accent-light px-3.5 py-1 text-xs font-mono uppercase tracking-wider text-accent">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              {dict.hero.badge}
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-navy sm:text-6xl leading-[1.06]">
              {dict.hero.titleStart}{" "}
              <span className="text-accent">{dict.hero.titleAccent}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base text-slate-600 sm:text-lg leading-relaxed">
              {dict.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={`/${locale}/contact`}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-navy px-7 py-3.5 text-sm font-semibold text-white shadow-[0_6px_0_#040A14,0_14px_28px_-6px_rgba(10,22,40,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-[0_8px_0_#040A14,0_18px_32px_-6px_rgba(29,78,216,0.4)] active:translate-y-1 active:shadow-[0_2px_0_#040A14]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                {dict.hero.primaryCta}
                <ArrowRight className="h-4 w-4 text-blue-300 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href={`/${locale}/services`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-navy shadow-[0_5px_0_#CBD5E1,0_10px_20px_-8px_rgba(10,22,40,0.15)] transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-surface hover:shadow-[0_7px_0_#93C5FD,0_14px_24px_-8px_rgba(29,78,216,0.2)] active:translate-y-1 active:shadow-[0_2px_0_#CBD5E1]"
              >
                {dict.hero.secondaryCta}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Hero3D />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="group rounded-xl border border-slate-200 bg-white/95 p-5 shadow-sm backdrop-blur-sm transition-colors hover:border-blue-400 hover:shadow-[0_16px_32px_-12px_rgba(29,78,216,0.2)]"
              >
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-mono uppercase tracking-wider">
                    {item.label}
                  </span>
                  <Icon className="h-4 w-4 text-accent transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6" />
                </div>
                <div className="mt-3 font-display text-3xl font-bold text-navy transition-colors group-hover:text-accent">
                  {item.value}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
