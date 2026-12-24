"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { FancySelect } from "@/components/FancySelect";

interface FormErrors {
  name?: string;
  email?: string;
  geos?: string;
  brief?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ dict }: { dict: Dictionary }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [vertical, setVertical] = useState(dict.contact.verticals[0] ?? "");
  const [geos, setGeos] = useState("");
  const [brief, setBrief] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Min. 2 characters";
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      next.email = "Invalid work email";
    }
    if (geos.trim().length < 2) {
      next.geos = "Specify at least one target geo";
    }
    if (brief.trim().length < 15) {
      next.brief = "Min. 15 characters";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, vertical, geos, brief }),
      });
    } catch {
      // ignore network error
    } finally {
      setSubmitting(false);
    }
    setSubmitted(true);
  }

  function handleReset() {
    setSubmitted(false);
    setName("");
    setEmail("");
    setGeos("");
    setBrief("");
    setErrors({});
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
                    onClick={handleReset}
                    className="mt-6 rounded-lg border border-slate-300 px-4 py-2 text-xs font-mono uppercase tracking-wider text-navy hover:bg-surface"
                  >
                    {dict.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                        {dict.contact.nameLabel} *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Alex Mercer"
                        className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:outline-none ${
                          errors.name
                            ? "border-red-500 focus:border-red-500"
                            : "border-slate-300 focus:border-accent"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                        {dict.contact.emailLabel} *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="alex@company.eu"
                        className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:outline-none ${
                          errors.email
                            ? "border-red-500 focus:border-red-500"
                            : "border-slate-300 focus:border-accent"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                        {dict.contact.verticalLabel}
                      </label>
                      <FancySelect
                        value={vertical}
                        onChange={setVertical}
                        options={dict.contact.verticals}
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                        {dict.contact.geosLabel} *
                      </label>
                      <input
                        type="text"
                        value={geos}
                        onChange={(e) => {
                          setGeos(e.target.value);
                          if (errors.geos) setErrors({ ...errors, geos: undefined });
                        }}
                        placeholder="EU, LATAM, SEA..."
                        className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:outline-none ${
                          errors.geos
                            ? "border-red-500 focus:border-red-500"
                            : "border-slate-300 focus:border-accent"
                        }`}
                      />
                      {errors.geos && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.geos}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                      {dict.contact.briefLabel} *
                    </label>
                    <textarea
                      rows={4}
                      value={brief}
                      onChange={(e) => {
                        setBrief(e.target.value);
                        if (errors.brief) setErrors({ ...errors, brief: undefined });
                      }}
                      placeholder={dict.contact.briefPlaceholder}
                      className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:outline-none ${
                        errors.brief
                          ? "border-red-500 focus:border-red-500"
                          : "border-slate-300 focus:border-accent"
                      }`}
                    />
                    {errors.brief && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.brief}
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={submitting ? undefined : { y: -2 }}
                    whileTap={submitting ? undefined : { y: 2 }}
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-navy px-7 py-3.5 text-sm font-semibold text-white shadow-[0_5px_0_#040A14,0_12px_24px_-6px_rgba(10,22,40,0.4)] transition-all hover:bg-navy-800 active:shadow-[0_2px_0_#040A14] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-blue-300" />
                        Sending...
                      </>
                    ) : (
                      <>
                        {dict.contact.submit}
                        <Send className="h-4 w-4 text-blue-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </>
                    )}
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
