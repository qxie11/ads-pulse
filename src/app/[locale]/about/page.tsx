import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Philosophy } from "@/components/Philosophy";
import { ContactSection } from "@/components/ContactSection";
import { getDictionary, isValidLocale } from "@/lib/i18n";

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
      <ContactSection dict={dict} />
    </>
  );
}
