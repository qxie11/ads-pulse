import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";
import { ProcessSteps } from "@/components/ProcessSteps";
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
    title: `${dict.nav.services} — Ads Pulse`,
    description: dict.pages.servicesSubtitle,
    alternates: { canonical: `https://adspulse.eu/${locale}/services` },
  };
}

export default async function ServicesPage({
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
        eyebrow={dict.nav.services}
        title={dict.pages.servicesTitle}
        subtitle={dict.pages.servicesSubtitle}
        variant="prism"
      />
      <Services dict={dict} />
      <TechStack dict={dict} />
      <ProcessSteps dict={dict} />
      <ContactSection dict={dict} />
    </>
  );
}
