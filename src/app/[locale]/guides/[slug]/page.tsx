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
    title: guide.title,
    description: guide.excerpt.slice(0, 125),
    metadataBase: new URL(SITE_URL),
    robots: { index: false, follow: false },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/${locale}/guides/${slug}`,
      siteName: "Ads Pulse",
      title: guide.title,
      description: guide.excerpt.slice(0, 125),
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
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

        <div className="mt-12 space-y-10 border-t border-slate-200 pt-10">
          {guide.sections.map((sec, sIdx) => {
            const blocks = sec.body.split("\n\n").filter(Boolean);
            return (
              <section
                key={`${sIdx}-${sec.heading}`}
                className="rounded-2xl border border-slate-200/80 bg-surface/60 p-6 sm:p-8"
              >
                <h2 className="font-display text-xl sm:text-2xl font-bold text-navy">
                  {sec.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-7 text-slate-700">
                  {blocks.map((block, bIdx) => {
                    const lines = block.split("\n").filter(Boolean);
                    const isList = lines.every((l) => l.startsWith("• "));
                    if (isList) {
                      return (
                        <ul key={bIdx} className="space-y-2.5 pl-1">
                          {lines.map((line, lIdx) => (
                            <li key={lIdx} className="flex items-start gap-3">
                              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              <span>{line.replace(/^•\s*/, "")}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={bIdx} className="whitespace-pre-line">
                        {block}
                      </p>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </article>
  );
}
