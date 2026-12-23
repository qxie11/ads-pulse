import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/ContactSection";
import { Markets } from "@/components/Markets";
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
    title: `${dict.nav.contact} — Ads Pulse`,
    description: dict.pages.contactSubtitle,
    alternates: { canonical: `https://adspulse.eu/${locale}/contact` },
  };
}

export default async function ContactPage({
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
        eyebrow={dict.nav.contact}
        title={dict.pages.contactTitle}
        subtitle={dict.pages.contactSubtitle}
        variant="cube"
      />
      <ContactSection dict={dict} />
      <Markets dict={dict} />
    </>
  );
}
