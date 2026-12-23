import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { TiltCard } from "@/components/TiltCard";
import { ONBOARDING_GUIDES } from "@/lib/guides-data";
import { isValidLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site-url";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return {
    title: "Onboarding Guides — Ads Pulse",
    description: "Внутренние гайды по онбордингу медиабаеров Ads Pulse.",
    robots: { index: false, follow: false },
    openGraph: {
      title: "Employee Onboarding Guides — Ads Pulse",
      description: "Закрытые методические материалы для команды Ads Pulse.",
      images: [`${SITE_URL}/opengraph-image`],
    },
  };
}

export default async function GuidesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <>
      <PageHero
        eyebrow="Internal Onboarding"
        title="Employee Onboarding Guides"
        subtitle="Закрытая база знаний Ads Pulse: трафик, тиры, креативы, правила скейлинга и регламент запуска."
        variant="octahedron"
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {ONBOARDING_GUIDES.map((guide) => (
              <TiltCard
                key={guide.slug}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between transition-colors hover:border-blue-400 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="rounded-full bg-accent-light px-2.5 py-0.5 font-semibold text-accent">
                      {guide.block}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-navy">
                    {guide.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {guide.excerpt}
                  </p>
                </div>

                <Link
                  href={`/${locale}/guides/${guide.slug}`}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white shadow-[0_4px_0_#040A14] transition-all hover:-translate-y-0.5 hover:bg-navy-800"
                >
                  <BookOpen className="h-4 w-4 text-blue-300" />
                  Читать
                  <ArrowRight className="h-4 w-4 text-blue-300" />
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
