import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: `${dict.pages.privacyTitle} — Ads Pulse`,
    description: dict.pages.privacyP1,
    alternates: { canonical: `https://adspulse.eu/${locale}/privacy` },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-mono uppercase tracking-widest text-accent">
          {dict.footer.legal}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
          {dict.pages.privacyTitle}
        </h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate-600">
          <p>{dict.pages.privacyP1}</p>
          <p>{dict.pages.privacyP2}</p>
        </div>
      </div>
    </section>
  );
}
