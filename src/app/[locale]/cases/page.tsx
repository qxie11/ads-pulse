import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { TiltCard } from "@/components/TiltCard";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Philosophy } from "@/components/Philosophy";
import { ContactSection } from "@/components/ContactSection";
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
    title: `${dict.nav.cases} — Ads Pulse`,
    description: dict.cases.subtitle,
    alternates: { canonical: `https://adspulse.eu/${locale}/cases` },
  };
}

export default async function CasesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero
        eyebrow={dict.cases.eyebrow}
        title={dict.cases.title}
        subtitle={dict.cases.subtitle}
        variant="helix"
      />

      <section className="border-b border-slate-200 bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-3">
          {dict.cases.items.map((item) => (
            <TiltCard
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between transition-colors hover:border-blue-400 hover:shadow-[0_24px_48px_-16px_rgba(29,78,216,0.22)]"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  {item.vertical}
                </span>
                <h2 className="mt-3 font-display text-xl font-semibold text-navy">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 font-display text-2xl font-bold text-navy">
                {item.metric}
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      <ProcessSteps dict={dict} />
      <Philosophy dict={dict} />
      <ContactSection dict={dict} />
    </>
  );
}
