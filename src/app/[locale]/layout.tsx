import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { LOCALES, getDictionary, isValidLocale } from "@/lib/i18n";

const BASE_URL = "https://adspulse.eu";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[l] = `${BASE_URL}/${l}`;
  }

  const title = `Ads Pulse — ${dict.hero.badge}`;
  const description = dict.hero.subtitle;

  return {
    title,
    description,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages,
    },
    openGraph: {
      title,
      description,
      url: `${BASE_URL}/${locale}`,
      siteName: "Ads Pulse",
      locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Ads Pulse",
    url: `${BASE_URL}/${locale}`,
    foundingDate: "2019",
    description: dict.hero.subtitle,
    email: "partners@adspulse.eu",
    areaServed: ["Europe", "CIS", "LATAM", "Southeast Asia", "MENA"],
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-navy">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar locale={locale} dict={dict} />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer locale={locale} dict={dict} />
    </div>
  );
}
