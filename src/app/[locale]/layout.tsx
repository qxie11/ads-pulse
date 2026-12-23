import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { PulseTicker } from "@/components/PulseTicker";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { LOCALES, getDictionary, isValidLocale } from "@/lib/i18n";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://ads-pulse-green.vercel.app");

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

  const rawTitle = `Ads Pulse — ${dict.hero.badge}`;
  const title =
    rawTitle.length > 58 ? `${rawTitle.slice(0, 55).trimEnd()}...` : rawTitle;
  const rawDesc = dict.hero.subtitle;
  const description =
    rawDesc.length > 125 ? `${rawDesc.slice(0, 122).trimEnd()}...` : rawDesc;

  return {
    title,
    description,
    keywords: [
      "performance marketing",
      "media buying",
      "user acquisition",
      "iGaming marketing",
      "CRO",
      "Ads Pulse",
      "European media buying",
    ],
    authors: [{ name: "Ads Pulse" }],
    creator: "Ads Pulse",
    publisher: "Ads Pulse",
    category: "Marketing & Advertising",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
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
      images: [
        {
          url: `${BASE_URL}/${locale}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${BASE_URL}/${locale}/opengraph-image`],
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
      <CustomCursor />
      <Navbar locale={locale} dict={dict} />
      <PulseTicker />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer locale={locale} dict={dict} />
    </div>
  );
}
