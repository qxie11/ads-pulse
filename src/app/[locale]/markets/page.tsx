import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Markets } from "@/components/Markets";
import { TechStack } from "@/components/TechStack";
import { ContactSection } from "@/components/ContactSection";
import { getDictionary, isValidLocale } from "@/lib/i18n";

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
