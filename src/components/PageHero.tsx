"use client";

import { Hero3D, type Hero3DVariant } from "@/components/Hero3D";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  variant?: Hero3DVariant;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  variant = "prism",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-navy py-12 text-white sm:py-16">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-widest text-blue-300">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-slate-300">{subtitle}</p>
          </div>
          <div className="lg:col-span-5">
            <Hero3D variant={variant} light />
          </div>
        </div>
      </div>
    </section>
  );
}
