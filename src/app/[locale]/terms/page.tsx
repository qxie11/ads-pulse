import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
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
    title: `${dict.pages.termsTitle} — Ads Pulse`,
    description: dict.pages.termsP1,
    alternates: { canonical: `https://adspulse.eu/${locale}/terms` },
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const sections = [
    {
      num: "01",
      title: "Scope & Master Services Agreements",
      body: `${dict.pages.termsP1} No binding media buying, creative production, or analytics obligation is formed solely by submitting an inquiry through this website. Commercial engagements commence only upon execution of a written Master Services Agreement (MSA) and corresponding Insertion Orders.`,
    },
    {
      num: "02",
      title: "Informational Nature & Performance Benchmarks",
      body: `${dict.pages.termsP2} Any historical performance benchmarks, CPA reductions, ROAS multipliers, or conversion metrics presented on this website reflect past empirical outcomes in specific verticals and markets and do not constitute a guarantee of future campaign performance.`,
    },
    {
      num: "03",
      title: "Intellectual Property Rights",
      body: "All trademarks, brand assets, 3D visualizations, creative frameworks, server-side telemetry methodologies, and source code displayed on this website are the exclusive intellectual property of Ads Pulse and its European affiliates. Unauthorized reproduction, scraping, or commercial redistribution is strictly prohibited.",
    },
    {
      num: "04",
      title: "Confidentiality & Non-Disclosure",
      body: "All campaign briefs, target KPIs, budget allocations, and proprietary funnel data shared with Ads Pulse during pre-contractual discussions are treated as strictly confidential and will not be disclosed to competing advertisers or third parties.",
    },
    {
      num: "05",
      title: "Limitation of Liability",
      body: "To the maximum extent permitted by applicable European law, Ads Pulse shall not be liable for any indirect, incidental, or consequential damages arising out of the use or inability to use this informational website, nor for third-party platform policy changes or ad-network outages.",
    },
    {
      num: "06",
      title: "Governing Law & Jurisdiction",
      body: "These Terms of Service and any disputes arising from commercial engagements are governed by the laws of the European Union and the specific national jurisdiction (Germany, Poland, the Czech Republic, or Italy) designated in the applicable Master Services Agreement.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={dict.footer.legal}
        title={dict.pages.termsTitle}
        subtitle={dict.pages.termsP1}
        variant="cube"
      />
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          {sections.map((sec) => (
            <div
              key={sec.num}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
            >
              <span className="font-mono text-xs text-accent">{sec.num}</span>
              <h2 className="mt-2 font-display text-xl font-semibold text-navy">
                {sec.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
