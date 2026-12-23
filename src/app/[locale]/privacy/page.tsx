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

  const sections = [
    {
      num: "01",
      title: "Data Controller & European Entities",
      body: `${dict.pages.privacyP1} Ads Pulse operates through registered European legal entities in Germany (Berlin), Poland (Warsaw), the Czech Republic (Prague), and Italy (Milan). Depending on the jurisdiction of your commercial inquiry or Master Services Agreement, the respective entity acts as the Data Controller within the meaning of Article 4(7) of Regulation (EU) 2016/679 (GDPR).`,
    },
    {
      num: "02",
      title: "Categories of Personal Data Processed",
      body: "When you submit a partnership inquiry, campaign brief, or contact our team via email, we process business contact details including your full name, corporate email address, target verticals, geographic markets, and any campaign parameters voluntarily provided in your message. We do not intentionally collect special categories of personal data under Article 9 GDPR.",
    },
    {
      num: "03",
      title: "Legal Basis for Processing (GDPR Art. 6)",
      body: "We process your business contact information strictly on the following legal bases: (a) Article 6(1)(b) GDPR where processing is necessary for steps prior to entering into a commercial contract at your request; and (b) Article 6(1)(f) GDPR based on our legitimate business interest in evaluating B2B partnership inquiries, preventing fraud, and maintaining network security.",
    },
    {
      num: "04",
      title: "Cookies, Telemetry & Server-Side Analytics",
      body: "Our corporate website is designed with a privacy-first architecture. We do not deploy invasive third-party advertising trackers or sell browsing profiles. Essential technical logs (such as IP address timestamps and HTTP headers) are processed transiently by our hosting infrastructure solely to ensure availability, DDoS mitigation, and diagnostic integrity.",
    },
    {
      num: "05",
      title: "Data Sharing & International Transfers",
      body: `${dict.pages.privacyP2} Where operational workflows require coordination across our European offices or vetted cloud infrastructure providers, transfers are governed by Standard Contractual Clauses (SCCs) or equivalent safeguards recognized by the European Commission.`,
    },
    {
      num: "06",
      title: "Retention Periods & Your Rights",
      body: "Inquiry data is retained only for as long as necessary to evaluate and conduct B2B communications, or as required by statutory commercial and tax retention obligations. Under the GDPR, you have the right to request access, rectification, erasure, restriction of processing, data portability, and to object to processing, as well as the right to lodge a complaint with a competent EU supervisory authority. Contact: partners@adspulse.eu.",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={dict.footer.legal}
        title={dict.pages.privacyTitle}
        subtitle={dict.pages.privacyP1}
        variant="octahedron"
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
