import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Markets } from "@/components/Markets";
import { TechStack } from "@/components/TechStack";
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
    title: `${dict.nav.markets} — Ads Pulse`,
    description: dict.pages.marketsSubtitle,
    alternates: { canonical: `https://adspulse.eu/${locale}/markets` },
  };
}

export default async function MarketsPage({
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
        eyebrow={dict.nav.markets}
        title={dict.pages.marketsTitle}
        subtitle={dict.pages.marketsSubtitle}
        variant="torus"
      />
      <Markets dict={dict} />
      <TechStack dict={dict} />
      <ContactSection dict={dict} />
    </>
  );
}
