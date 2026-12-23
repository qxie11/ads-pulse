"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Activity, Globe } from "lucide-react";
import { LOCALES, LOCALE_LABELS, type Locale, type Dictionary } from "@/lib/i18n";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: dict.nav.services, href: `/${locale}/services` },
    { label: dict.nav.about, href: `/${locale}/about` },
    { label: dict.nav.markets, href: `/${locale}/markets` },
    { label: dict.nav.cases, href: `/${locale}/cases` },
    { label: "Blog", href: `/${locale}/blog` },
    { label: dict.nav.contact, href: `/${locale}/contact` },
  ];

  function switchLocaleHref(targetLocale: Locale) {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    if (segments.length > 1) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}`;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-[0_4px_24px_-12px_rgba(10,22,40,0.12)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white shadow-[0_4px_0_#040A14] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:rotate-6">
            <Activity className="h-5 w-5 text-blue-400" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-navy">
            ADS <span className="text-accent">PULSE</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full border border-slate-200/80 bg-surface/80 p-1">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-slate-600 hover:text-navy"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-navy shadow-sm"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-mono font-semibold text-navy shadow-[0_3px_0_#E2E8F0] transition-all hover:-translate-y-0.5 hover:border-blue-300 active:translate-y-0.5"
            >
              <Globe className="h-3.5 w-3.5 text-accent" />
              {LOCALE_LABELS[locale].short}
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl"
                >
                  {LOCALES.map((loc) => (
                    <Link
                      key={loc}
                      href={switchLocaleHref(loc)}
                      onClick={() => setLangOpen(false)}
                      className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-xs transition-colors ${
                        loc === locale
                          ? "bg-accent-light font-semibold text-accent"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <span>{LOCALE_LABELS[loc].name}</span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {LOCALE_LABELS[loc].short}
                      </span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href={`/${locale}/contact`}
            className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-xl bg-navy px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_0_#040A14] transition-all duration-150 hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-[0_5px_0_#040A14] active:translate-y-0.5 active:shadow-[0_1px_0_#040A14]"
          >
            {dict.nav.cta}
            <ArrowUpRight className="h-4 w-4 text-blue-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden rounded-lg border border-slate-200 p-2 text-navy hover:bg-slate-100"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-slate-200 bg-navy text-white shadow-2xl"
          >
            <div className="px-4 py-5 space-y-2">
              {navLinks.map((link, idx) => {
                const active = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.22 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                        active
                          ? "bg-blue-600 text-white shadow-[0_4px_14px_rgba(37,99,235,0.45)]"
                          : "bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-blue-300">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-base">{link.label}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-blue-300" />
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-4 mt-3 border-t border-white/10">
                <div className="mb-2.5 flex items-center gap-2 px-1 text-[11px] font-mono uppercase tracking-wider text-blue-300">
                  <Globe className="h-3.5 w-3.5" />
                  Language
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {LOCALES.map((loc) => (
                    <Link
                      key={loc}
                      href={switchLocaleHref(loc)}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-mono transition-colors ${
                        loc === locale
                          ? "bg-blue-600 text-white font-semibold"
                          : "bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      <span>{LOCALE_LABELS[loc].short}</span>
                      <span className="text-[10px] opacity-70 truncate ml-1">
                        {LOCALE_LABELS[loc].name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href={`/${locale}/contact`}
                onClick={() => setOpen(false)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-sm font-semibold text-navy shadow-[0_4px_0_#94A3B8] active:translate-y-0.5"
              >
                {dict.nav.cta}
                <ArrowUpRight className="h-4 w-4 text-accent" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
