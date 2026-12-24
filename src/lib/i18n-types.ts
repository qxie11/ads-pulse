export const LOCALES = [
  "en",
  "cs",
  "de",
  "pl",
  "it",
  "es",
  "fr",
  "uk",
  "ru",
] as const;

export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, { name: string; short: string }> = {
  en: { name: "English", short: "EN" },
  cs: { name: "Čeština", short: "CS" },
  de: { name: "Deutsch", short: "DE" },
  pl: { name: "Polski", short: "PL" },
  it: { name: "Italiano", short: "IT" },
  es: { name: "Español", short: "ES" },
  fr: { name: "Français", short: "FR" },
  uk: { name: "Українська", short: "UK" },
  ru: { name: "Русский", short: "RU" },
};

export function isValidLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export interface Dictionary {
  nav: {
    services: string;
    about: string;
    markets: string;
    cases: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: {
      founded: string;
      markets: string;
      entities: string;
      accountability: string;
    };
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{ tag: string; title: string; description: string }>;
  };
  philosophy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{ title: string; detail: string }>;
  };
  markets: {
    eyebrow: string;
    title: string;
    activeRegionLabel: string;
    entitiesTitle: string;
    entitiesSubtitle: string;
    regions: Array<{ id: string; name: string; markets: string; focus: string }>;
    entities: Array<{ country: string; city: string; code: string }>;
  };
  cases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{ vertical: string; title: string; metric: string; summary: string }>;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    receivedTitle: string;
    receivedText: string;
    sendAnother: string;
    nameLabel: string;
    emailLabel: string;
    verticalLabel: string;
    geosLabel: string;
    briefLabel: string;
    briefPlaceholder: string;
    submit: string;
    verticals: string[];
  };
  pages: {
    servicesTitle: string;
    servicesSubtitle: string;
    aboutTitle: string;
    aboutSubtitle: string;
    marketsTitle: string;
    marketsSubtitle: string;
    contactTitle: string;
    contactSubtitle: string;
    privacyTitle: string;
    privacyP1: string;
    privacyP2: string;
    termsTitle: string;
    termsP1: string;
    termsP2: string;
  };
  techStack: {
    eyebrow: string;
    title: string;
    items: Array<{ name: string; stack: string }>;
  };
  processSteps: {
    eyebrow: string;
    title: string;
    items: Array<{ step: string; title: string; desc: string }>;
  };
  liveMetrics: {
    eyebrow: string;
    title: string;
    cpaLabel: string;
    roasLabel: string;
    crLabel: string;
    geosLabel: string;
    viewCases: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: Array<{ q: string; a: string }>;
  };
  footer: {
    tagline: string;
    company: string;
    legal: string;
    privacy: string;
    terms: string;
    rights: string;
  };
}
