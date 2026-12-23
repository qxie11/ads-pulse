import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Philosophy } from "@/components/Philosophy";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Markets } from "@/components/Markets";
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
    title: `${dict.nav.about} — Ads Pulse`,
    description: dict.pages.aboutSubtitle,
    alternates: { canonical: `https://adspulse.eu/${locale}/about` },
  };
}

export default async function AboutPage({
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
        eyebrow={dict.nav.about}
        title={dict.pages.aboutTitle}
        subtitle={dict.pages.aboutSubtitle}
        variant="octahedron"
      />
      <Philosophy dict={dict} />
      <ProcessSteps dict={dict} />
      <Markets dict={dict} />
      <ContactSection dict={dict} />
    </>
  );
}
