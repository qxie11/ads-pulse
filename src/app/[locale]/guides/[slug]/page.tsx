import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { ONBOARDING_GUIDES } from "@/lib/guides-data";
import { LOCALES, isValidLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site-url";

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string }> = [];
  for (const locale of LOCALES) {
    for (const guide of ONBOARDING_GUIDES) {
      params.push({ locale, slug: guide.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = ONBOARDING_GUIDES.find((g) => g.slug === slug);
  if (!guide || !isValidLocale(locale)) return {};
  return {
    title: `${guide.title} — Ads Pulse`,
    description: guide.excerpt.slice(0, 125),
    robots: { index: false, follow: false },
    openGraph: {
      title: guide.title,
      description: guide.excerpt.slice(0, 125),
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();
  const guide = ONBOARDING_GUIDES.find((g) => g.slug === slug);
  if (!guide) notFound();

  return (
    <article className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}/guides`}
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Все гайды
        </Link>

        <div className="mt-6 flex items-center gap-4 text-xs font-mono text-slate-500">
          <span className="rounded-full bg-accent-light px-3 py-1 font-semibold text-accent">
            {guide.block}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {guide.readTime}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-4 text-lg text-slate-600 leading-relaxed">
          {guide.excerpt}
        </p>

        <div className="mt-10 space-y-8 border-t border-slate-200 pt-10">
          {guide.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-xl font-bold text-navy">
                {sec.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700 whitespace-pre-line">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
