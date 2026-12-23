import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/ContactSection";
import { Markets } from "@/components/Markets";
import { getDictionary, isValidLocale } from "@/lib/i18n";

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
