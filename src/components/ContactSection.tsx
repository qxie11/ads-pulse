"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

export function ContactSection({ dict }: { dict: Dictionary }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-surface p-8 sm:p-12 lg:p-16 shadow-sm">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono uppercase tracking-widest text-accent">
                {dict.contact.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {dict.contact.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {dict.contact.subtitle}
              </p>

              <div className="mt-8 space-y-2 text-sm text-slate-600 font-mono">
                <div className="text-navy font-semibold">partners@adspulse.eu</div>
                <div>Berlin • Warsaw • Prague • Milan</div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-blue-200 bg-white p-8 text-center">
                  <CheckCircle2 className="h-10 w-10 text-accent" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-navy">
                    {dict.contact.receivedTitle}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-600">
                    {dict.contact.receivedText}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-lg border border-slate-300 px-4 py-2 text-xs font-mono uppercase tracking-wider text-navy hover:bg-surface"
                  >
                    {dict.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                        {dict.contact.nameLabel}
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Alexey Ivanov"
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                        {dict.contact.emailLabel}
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="alex@company.com"
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                        {dict.contact.verticalLabel}
                      </label>
                      <select className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy focus:border-accent focus:outline-none">
                        {dict.contact.verticals.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                        {dict.contact.geosLabel}
                      </label>
                      <input
                        type="text"
                        placeholder="EU, LATAM, SEA..."
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                      {dict.contact.briefLabel}
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder={dict.contact.briefPlaceholder}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 2 }}
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-navy px-7 py-3.5 text-sm font-semibold text-white shadow-[0_5px_0_#040A14,0_12px_24px_-6px_rgba(10,22,40,0.4)] transition-all hover:bg-navy-800 active:shadow-[0_2px_0_#040A14]"
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    {dict.contact.submit}
                    <Send className="h-4 w-4 text-blue-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
