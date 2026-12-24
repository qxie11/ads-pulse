import { notFound } from "next/navigation";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";
import { LiveMetricsSection } from "@/components/LiveMetricsSection";
import { Philosophy } from "@/components/Philosophy";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Markets } from "@/components/Markets";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { getDictionary, isValidLocale } from "@/lib/i18n";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <Services dict={dict} />
      <TechStack dict={dict} />
      <LiveMetricsSection locale={locale} dict={dict} />
      <Philosophy dict={dict} />
      <ProcessSteps dict={dict} />
      <Markets dict={dict} />
      <FaqSection dict={dict} />
      <ContactSection dict={dict} />
    </>
  );
}
