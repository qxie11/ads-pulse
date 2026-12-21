import Link from "next/link";
import { Activity } from "lucide-react";
import type { Locale, Dictionary } from "@/lib/i18n";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href={`/${locale}`} className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 border border-white/15">
                <Activity className="h-4 w-4 text-blue-400" />
              </div>
              <span className="font-display text-base font-bold tracking-tight text-white">
                ADS <span className="text-blue-400">PULSE</span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-slate-300">
              {dict.footer.tagline}
            </p>
            <p className="mt-4 text-xs font-mono text-slate-400">
              Berlin • Warsaw • Prague • Milan
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              {dict.footer.company}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <Link href={`/${locale}/services`} className="hover:text-white">
                  {dict.nav.services}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-white">
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/markets`} className="hover:text-white">
                  {dict.nav.markets}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/cases`} className="hover:text-white">
                  {dict.nav.cases}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
              {dict.footer.legal}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <Link href={`/${locale}/privacy`} className="hover:text-white">
                  {dict.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/terms`} className="hover:text-white">
                  {dict.footer.terms}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-white">
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <span>© {new Date().getFullYear()} Ads Pulse. {dict.footer.rights}</span>
          <span>partners@adspulse.eu</span>
        </div>
      </div>
    </footer>
  );
}
