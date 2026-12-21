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
  footer: {
    tagline: string;
    company: string;
    legal: string;
    privacy: string;
    terms: string;
    rights: string;
  };
}

const EN_DICT: Dictionary = {
  nav: {
    services: "Services",
    about: "About",
    markets: "Markets",
    cases: "Approach",
    contact: "Contact",
    cta: "Partner With Us",
  },
  hero: {
    badge: "European Performance Marketing & Media Buying",
    titleStart: "Data-driven user acquisition",
    titleAccent: "at global scale.",
    subtitle:
      "Ads Pulse is a European performance marketing and media buying company founded in 2019. We combine empirical testing, creative strategy, and strict unit-economics accountability.",
    primaryCta: "Launch a Campaign",
    secondaryCta: "Explore Services",
    metrics: {
      founded: "Founded",
      markets: "Global Markets",
      entities: "EU Legal Entities",
      accountability: "Accountability",
    },
  },
  services: {
    eyebrow: "Core Capabilities",
    title: "Built for performance-driven verticals",
    subtitle:
      "Every discipline under one roof—aligned around measurable acquisition efficiency rather than vanity impressions.",
    items: [
      {
        tag: "01 / ACQUISITION",
        title: "Media Buying",
        description:
          "Multi-channel traffic acquisition across paid social, search, programmatic, and native networks with strict CPA/ROAS guardrails.",
      },
      {
        tag: "02 / CREATIVE",
        title: "Creative Strategy & Production",
        description:
          "High-converting static, motion, and UGC-style ad creatives engineered around hook retention and rapid A/B iteration.",
      },
      {
        tag: "03 / TELEMETRY",
        title: "Analytics & Measurement",
        description:
          "Server-side tracking, cohort attribution, and real-time BI dashboards that tie every euro spent to net-margin contribution.",
      },
      {
        tag: "04 / CRO",
        title: "Conversion Rate Optimization",
        description:
          "Pre-lander engineering, funnel diagnostics, and continuous split-testing to maximize registration-to-deposit velocity.",
      },
      {
        tag: "05 / SCALE",
        title: "Market Expansion",
        description:
          "Localized go-to-market execution across Europe, CIS, LATAM, Southeast Asia, and MENA with native compliance and payment context.",
      },
    ],
  },
  philosophy: {
    eyebrow: "Operating Philosophy",
    title: "Not a traditional full-service agency.",
    subtitle:
      "Since 2019, we have operated as a specialized performance engine. We strip away subjective guesswork and focus relentlessly on empirical testing and measurable revenue impact.",
    items: [
      {
        title: "Data Over Assumptions",
        detail:
          "Every creative angle, bid strategy, and funnel variation is validated through structured empirical testing before scaling budget.",
      },
      {
        title: "Singular Accountability",
        detail:
          "Each account is anchored to one clear north-star metric—eliminating diffused ownership and traditional agency bloat.",
      },
      {
        title: "Transparent Unit Economics",
        detail:
          "Full visibility into spend, cohorts, LTV/CAC ratios, and net contribution across every geo and traffic source.",
      },
    ],
  },
  markets: {
    eyebrow: "Global Footprint",
    title: "Multi-geo reach, European legal backbone",
    activeRegionLabel: "Active Region",
    entitiesTitle: "Registered EU Entities",
    entitiesSubtitle:
      "Direct European contracting, invoicing, and compliance across four jurisdictions.",
    regions: [
      {
        id: "europe",
        name: "Europe",
        markets: "DE, PL, CZ, IT, ES, UK, Nordics",
        focus: "High-LTV regulated markets, localized compliance & native funnels.",
      },
      {
        id: "cis",
        name: "CIS",
        markets: "KZ, UZ, AZ, AM, GE",
        focus: "High-volume acquisition with rapid creative localization.",
      },
      {
        id: "latam",
        name: "Latin America",
        markets: "BR, MX, CO, CL, PE, AR",
        focus: "Mobile-first user acquisition and local payment-flow CRO.",
      },
      {
        id: "sea",
        name: "Southeast Asia",
        markets: "TH, VN, ID, PH, MY",
        focus: "Hyper-localized social & programmatic scale at efficient CPA.",
      },
      {
        id: "mena",
        name: "MENA",
        markets: "AE, SA, EG, MA, QA",
        focus: "Premium tier-1 & emerging Arabic-language media buying.",
      },
    ],
    entities: [
      { country: "Germany", city: "Berlin", code: "DE" },
      { country: "Poland", city: "Warsaw", code: "PL" },
      { country: "Czech Republic", city: "Prague", code: "CZ" },
      { country: "Italy", city: "Milan", code: "IT" },
    ],
  },
  cases: {
    eyebrow: "Empirical Approach",
    title: "Proven unit-economics outcomes",
    subtitle:
      "Selected performance benchmarks across iGaming, affiliate programs, and high-growth digital verticals.",
    items: [
      {
        vertical: "iGaming • Tier-1 EU",
        title: "3.4x FTD volume in 90 days via pre-lander CRO",
        metric: "-31% CPA",
        summary:
          "Restructured paid social + native acquisition funnels with localized compliance flows across DE and IT.",
      },
      {
        vertical: "Affiliate • LATAM",
        title: "Scaling mobile-first user acquisition across BR & MX",
        metric: "+215% ROAS",
        summary:
          "High-velocity UGC creative testing paired with local payment-flow optimization.",
      },
      {
        vertical: "Performance • CEE",
        title: "Multi-channel attribution & server-side tracking overhaul",
        metric: "99.4% Match",
        summary:
          "Eliminated attribution blind spots across PL and CZ campaigns, unlocking profitable bid scaling.",
      },
    ],
  },
  contact: {
    eyebrow: "Start Scaling",
    title: "Ready to test what actually converts?",
    subtitle:
      "Share your target verticals, priority geos, and acquisition goals. Our media buying team will respond with an empirical launch plan within 24 hours.",
    receivedTitle: "Inquiry Received",
    receivedText:
      "Thank you. Our European performance team will review your brief and reach out shortly.",
    sendAnother: "Send Another Brief",
    nameLabel: "Name",
    emailLabel: "Work Email",
    verticalLabel: "Vertical",
    geosLabel: "Target Geos",
    briefLabel: "Campaign Brief",
    briefPlaceholder:
      "Tell us about your target KPIs, traffic channels, and monthly budget...",
    submit: "Submit Brief",
    verticals: [
      "iGaming",
      "Affiliate Programs",
      "Fintech / Crypto",
      "Performance E-commerce",
    ],
  },
  pages: {
    servicesTitle: "Full-stack performance marketing",
    servicesSubtitle:
      "From multi-channel media buying and high-velocity creative production to server-side analytics and CRO.",
    aboutTitle: "Founded in 2019. Built on empirical truth.",
    aboutSubtitle:
      "We operate across four European legal entities with one clear standard: measurable unit economics over agency vanity metrics.",
    marketsTitle: "35+ active geos backed by EU entities",
    marketsSubtitle:
      "Localized acquisition across Europe, CIS, LATAM, Southeast Asia, and MENA with registered entities in Germany, Poland, Czech Republic, and Italy.",
    contactTitle: "Let's build your acquisition engine",
    contactSubtitle:
      "Direct access to our European media buying and strategy leads.",
    privacyTitle: "Privacy Policy",
    privacyP1:
      "Ads Pulse processes business contact information submitted through our inquiry forms solely to respond to partnership and campaign requests in accordance with GDPR.",
    privacyP2:
      "We do not sell personal data to third parties. For data access or deletion requests, contact partners@adspulse.eu.",
    termsTitle: "Terms of Service",
    termsP1:
      "All media buying, creative production, and analytics services provided by Ads Pulse are governed by individual Master Services Agreements executed with our European legal entities.",
    termsP2:
      "Content on this website is provided for informational purposes only.",
  },
  footer: {
    tagline: "European Performance Marketing & Media Buying.",
    company: "Company",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    rights: "All rights reserved.",
  },
};

const CS_DICT: Dictionary = {
  nav: {
    services: "Služby",
    about: "O nás",
    markets: "Trhy",
    cases: "Přístup",
    contact: "Kontakt",
    cta: "Spolupracovat",
  },
  hero: {
    badge: "Evropský performance marketing & media buying",
    titleStart: "Akvizice uživatelů řízená daty",
    titleAccent: "v globálním měřítku.",
    subtitle:
      "Ads Pulse je evropská společnost pro performance marketing a media buying založená v roce 2019. Spojujeme empirické testování, kreativní strategii a jasnou odpovědnost za výsledky.",
    primaryCta: "Spustit kampaň",
    secondaryCta: "Prozkoumat služby",
    metrics: {
      founded: "Založeno",
      markets: "Globální trhy",
      entities: "Subjekty v EU",
      accountability: "Odpovědnost",
    },
  },
  services: {
    eyebrow: "Klíčové schopnosti",
    title: "Navrženo pro výkonnostní vertikály",
    subtitle:
      "Všechny disciplíny pod jednou střechou — zaměřené na měřitelnou efektivitu akvizice, nikoli na prázdné imprese.",
    items: [
      {
        tag: "01 / AKVIZICE",
        title: "Media Buying",
        description:
          "Vícekanálová akvizice návštěvnosti napříč placenými sociálními sítěmi, vyhledáváním, programmaticem a nativními sítěmi.",
      },
      {
        tag: "02 / KREATIVA",
        title: "Kreativní strategie a produkce",
        description:
          "Vysoce konverzní statické, motion a UGC kreativy navržené pro maximální retenci a rychlé A/B testování.",
      },
      {
        tag: "03 / TELEMETRIE",
        title: "Analytika a měření",
        description:
          "Server-side tracking, kohortová atribuce a BI dashboardy v reálném čase pro každé investované euro.",
      },
      {
        tag: "04 / CRO",
        title: "Optimalizace konverzního poměru",
        description:
          "Tvorba pre-landerů, diagnostika trychtýřů a kontinuální split-testování pro maximalizaci konverzí.",
      },
      {
        tag: "05 / EXPANZE",
        title: "Expanze na trhy",
        description:
          "Lokalizované vstupy na trhy v Evropě, CIS, LATAM, jihovýchodní Asii a MENA včetně lokální compliance.",
      },
    ],
  },
  philosophy: {
    eyebrow: "Filozofie řízení",
    title: "Nejsme tradiční full-service agentura.",
    subtitle:
      "Od roku 2019 fungujeme jako specializovaný výkonnostní engine. Odstraňujeme subjektivní dohady a soustředíme se na empirické testování.",
    items: [
      {
        title: "Data místo domněnek",
        detail:
          "Každý kreativní úhel, strategie nabídek i varianta trychtýře je ověřena empirickým testem před navýšením rozpočtu.",
      },
      {
        title: "Jednoznačná odpovědnost",
        detail:
          "Každý účet je navázán na jednu jasnou metriku — bez rozmělněné odpovědnosti a agenturní byrokracie.",
      },
      {
        title: "Transparentní jednotková ekonomika",
        detail:
          "Plný přehled o útratách, kohortách, poměru LTV/CAC a čistém přínosu napříč všemi regiony.",
      },
    ],
  },
  markets: {
    eyebrow: "Globální působnost",
    title: "Vícegeografický dosah, evropské právní zázemí",
    activeRegionLabel: "Aktivní region",
    entitiesTitle: "Registrované subjekty v EU",
    entitiesSubtitle:
      "Přímé evropské smlouvy, fakturace a compliance napříč čtyřmi jurisdikcemi.",
    regions: [
      {
        id: "europe",
        name: "Evropa",
        markets: "DE, PL, CZ, IT, ES, UK, Nordics",
        focus: "Regulované trhy s vysokým LTV a lokální compliance.",
      },
      {
        id: "cis",
        name: "CIS",
        markets: "KZ, UZ, AZ, AM, GE",
        focus: "Objemová akvizice s rychlou lokalizací kreativ.",
      },
      {
        id: "latam",
        name: "Latinská Amerika",
        markets: "BR, MX, CO, CL, PE, AR",
        focus: "Mobile-first akvizice a optimalizace lokálních plateb.",
      },
      {
        id: "sea",
        name: "Jihovýchodní Asie",
        markets: "TH, VN, ID, PH, MY",
        focus: "Hyperlokalizovaný social a programmatic při efektivním CPA.",
      },
      {
        id: "mena",
        name: "MENA",
        markets: "AE, SA, EG, MA, QA",
        focus: "Prémiový media buying v arabském jazyce.",
      },
    ],
    entities: [
      { country: "Německo", city: "Berlín", code: "DE" },
      { country: "Polsko", city: "Varšava", code: "PL" },
      { country: "Česká republika", city: "Praha", code: "CZ" },
      { country: "Itálie", city: "Milán", code: "IT" },
    ],
  },
  cases: {
    eyebrow: "Empirický přístup",
    title: "Ověřené výsledky jednotkové ekonomiky",
    subtitle:
      "Vybrané výkonnostní benchmarky napříč iGamingem, affiliate programy a digitálními vertikálami.",
    items: [
      {
        vertical: "iGaming • Tier-1 EU",
        title: "3,4x objem FTD za 90 dní díky CRO pre-landerů",
        metric: "-31% CPA",
        summary:
          "Restrukturalizace akvizičních trychtýřů v DE a IT s lokální compliance.",
      },
      {
        vertical: "Affiliate • LATAM",
        title: "Škálování mobile-first akvizice v BR a MX",
        metric: "+215% ROAS",
        summary:
          "Rychlé testování UGC kreativ v kombinaci s optimalizací platebních toků.",
      },
      {
        vertical: "Performance • CEE",
        title: "Vícekanálová atribuce a server-side tracking",
        metric: "99,4% shoda",
        summary:
          "Odstranění slepých míst v atribucích kampaní v PL a CZ.",
      },
    ],
  },
  contact: {
    eyebrow: "Začít škálovat",
    title: "Připraveni otestovat, co skutečně konvertuje?",
    subtitle:
      "Sdílejte své cílové vertikály, prioritní trhy a akviziční cíle. Náš tým odpoví s plánem spuštění do 24 hodin.",
    receivedTitle: "Poptávka přijata",
    receivedText:
      "Děkujeme. Náš evropský tým váš brief zkontroluje a brzy se vám ozve.",
    sendAnother: "Poslat další brief",
    nameLabel: "Jméno",
    emailLabel: "Pracovní e-mail",
    verticalLabel: "Vertikála",
    geosLabel: "Cílové trhy",
    briefLabel: "Zadání kampaně",
    briefPlaceholder:
      "Popište cílové KPI, dopravní kanály a měsíční rozpočet...",
    submit: "Odeslat zadání",
    verticals: [
      "iGaming",
      "Affiliate programy",
      "Fintech / Krypto",
      "Performance E-commerce",
    ],
  },
  pages: {
    servicesTitle: "Kompletní performance marketing",
    servicesSubtitle:
      "Od vícekanálového media buyingu a produkce kreativ po server-side analytiku a CRO.",
    aboutTitle: "Založeno v roce 2019. Postaveno na empirických datech.",
    aboutSubtitle:
      "Působíme prostřednictvím čtyř evropských právních subjektů s jedním standardem: měřitelná jednotková ekonomika.",
    marketsTitle: "35+ aktivních trhů s podporou EU entit",
    marketsSubtitle:
      "Lokalizovaná akvizice v Evropě, CIS, LATAM, jihovýchodní Asii a MENA.",
    contactTitle: "Postavme váš akviziční engine",
    contactSubtitle:
      "Přímý přístup k našim evropským lídrům pro media buying a strategii.",
    privacyTitle: "Ochrana osobních údajů",
    privacyP1:
      "Ads Pulse zpracovává obchodní kontaktní údaje z formulářů výhradně za účelem odpovědi na poptávky v souladu s GDPR.",
    privacyP2:
      "Osobní údaje neprodáváme třetím stranám. Pro žádosti pište na partners@adspulse.eu.",
    termsTitle: "Obchodní podmínky",
    termsP1:
      "Veškeré služby media buyingu, produkce kreativ a analytiky se řídí individuálními smlouvami s našimi evropskými entitami.",
    termsP2: "Obsah tohoto webu má pouze informativní charakter.",
  },
  footer: {
    tagline: "Evropský performance marketing a media buying.",
    company: "Společnost",
    legal: "Právní informace",
    privacy: "Ochrana soukromí",
    terms: "Obchodní podmínky",
    rights: "Všechna práva vyhrazena.",
  },
};

const RU_DICT: Dictionary = {
  nav: {
    services: "Услуги",
    about: "О нас",
    markets: "Рынки",
    cases: "Подход",
    contact: "Контакты",
    cta: "Стать партнёром",
  },
  hero: {
    badge: "Европейский performance-маркетинг и media buying",
    titleStart: "Привлечение пользователей на основе данных",
    titleAccent: "в глобальном масштабе.",
    subtitle:
      "Ads Pulse — европейская компания в сфере performance-маркетинга и media buying, основанная в 2019 году. Мы объединяем эмпирическое тестирование, креативную стратегию и жёсткую ответственность за юнит-экономику.",
    primaryCta: "Запустить кампанию",
    secondaryCta: "Изучить услуги",
    metrics: {
      founded: "Основана",
      markets: "Глобальные рынки",
      entities: "Юрлица в ЕС",
      accountability: "Ответственность",
    },
  },
  services: {
    eyebrow: "Ключевые компетенции",
    title: "Создано для performance-вертикалей",
    subtitle:
      "Все дисциплины под одной крышей — с фокусом на измеримую эффективность привлечения, а не на пустые показы.",
    items: [
      {
        tag: "01 / ПРИВЛЕЧЕНИЕ",
        title: "Media Buying",
        description:
          "Мультиканальная закупка трафика в paid social, search, programmatic и нативных сетях со строгим контролем CPA/ROAS.",
      },
      {
        tag: "02 / КРЕАТИВ",
        title: "Креативная стратегия и продакшн",
        description:
          "Высококонверсионные статические, motion и UGC-креативы, созданные для удержания внимания и быстрого A/B-тестирования.",
      },
      {
        tag: "03 / ТЕЛЕМЕТРИЯ",
        title: "Аналитика и измерение",
        description:
          "Server-side трекинг, когортная атрибуция и BI-дашборды в реальном времени, связывающие каждый евро с чистой маржой.",
      },
      {
        tag: "04 / CRO",
        title: "Оптимизация конверсии (CRO)",
        description:
          "Разработка прелендингов, диагностика воронок и непрерывное сплит-тестирование для максимизации депозитов.",
      },
      {
        tag: "05 / МАСШТАБ",
        title: "Выход на новые рынки",
        description:
          "Локализованный запуск в Европе, СНГ, LATAM, Юго-Восточной Азии и MENA с учётом комплаенса и локальных платежей.",
      },
    ],
  },
  philosophy: {
    eyebrow: "Философия работы",
    title: "Не традиционное агентство полного цикла.",
    subtitle:
      "С 2019 года мы работаем как специализированный performance-движок. Мы убираем субъективные догадки и фокусируемся на эмпирических тестах.",
    items: [
      {
        title: "Данные важнее догадок",
        detail:
          "Каждый креативный подход, стратегия ставок и вариация воронки проверяются структурированным тестом до масштабирования бюджета.",
      },
      {
        title: "Персональная ответственность",
        detail:
          "Каждый аккаунт привязан к одной чёткой метрике — без размытой ответственности и агентской бюрократии.",
      },
      {
        title: "Прозрачная юнит-экономика",
        detail:
          "Полная прозрачность по расходам, когортам, LTV/CAC и чистому вкладу по каждому гео и источнику трафика.",
      },
    ],
  },
  markets: {
    eyebrow: "Глобальное присутствие",
    title: "Мульти-гео охват и европейская юридическая база",
    activeRegionLabel: "Активный регион",
    entitiesTitle: "Юрлица в Евросоюзе",
    entitiesSubtitle:
      "Прямые европейские контракты, инвойсинг и комплаенс в четырёх юрисдикциях.",
    regions: [
      {
        id: "europe",
        name: "Европа",
        markets: "DE, PL, CZ, IT, ES, UK, Nordics",
        focus: "Регулируемые рынки с высоким LTV и локальным комплаенсом.",
      },
      {
        id: "cis",
        name: "СНГ",
        markets: "KZ, UZ, AZ, AM, GE",
        focus: "Масштабное привлечение с быстрой локализацией креативов.",
      },
      {
        id: "latam",
        name: "Латинская Америка",
        markets: "BR, MX, CO, CL, PE, AR",
        focus: "Mobile-first привлечение и оптимизация локальных платёжных воронок.",
      },
      {
        id: "sea",
        name: "Юго-Восточная Азия",
        markets: "TH, VN, ID, PH, MY",
        focus: "Гиперлокализованный social и programmatic трафик с эффективным CPA.",
      },
      {
        id: "mena",
        name: "MENA",
        markets: "AE, SA, EG, MA, QA",
        focus: "Премиальный media buying на арабском языке в Tier-1 и растущих гео.",
      },
    ],
    entities: [
      { country: "Германия", city: "Берлин", code: "DE" },
      { country: "Польша", city: "Варшава", code: "PL" },
      { country: "Чехия", city: "Прага", code: "CZ" },
      { country: "Италия", city: "Милан", code: "IT" },
    ],
  },
  cases: {
    eyebrow: "Эмпирический подход",
    title: "Подтверждённые результаты юнит-экономики",
    subtitle:
      "Избранные бенчмарки по iGaming, партнёрским программам и цифровым вертикалям.",
    items: [
      {
        vertical: "iGaming • Tier-1 EU",
        title: "Рост FTD в 3.4x за 90 дней за счёт CRO прелендингов",
        metric: "-31% CPA",
        summary:
          "Перестройка воронок paid social и native в DE и IT с локальным комплаенсом.",
      },
      {
        vertical: "Affiliate • LATAM",
        title: "Масштабирование mobile-first трафика в BR и MX",
        metric: "+215% ROAS",
        summary:
          "Быстрое тестирование UGC-креативов и оптимизация локальных платёжных сценариев.",
      },
      {
        vertical: "Performance • CEE",
        title: "Мультиканальная атрибуция и server-side трекинг",
        metric: "99.4% точность",
        summary:
          "Устранение слепых зон в атрибуции кампаний в PL и CZ.",
      },
    ],
  },
  contact: {
    eyebrow: "Начать масштабирование",
    title: "Готовы протестировать то, что реально конвертит?",
    subtitle:
      "Поделитесь целевыми вертикалями, приоритетными гео и задачами. Наша команда media buying ответит с планом запуска в течение 24 часов.",
    receivedTitle: "Заявка получена",
    receivedText:
      "Спасибо! Наша европейская команда изучит бриф и свяжется с вами в ближайшее время.",
    sendAnother: "Отправить ещё один бриф",
    nameLabel: "Имя",
    emailLabel: "Рабочий Email",
    verticalLabel: "Вертикаль",
    geosLabel: "Целевые гео",
    briefLabel: "Бриф кампании",
    briefPlaceholder:
      "Расскажите о целевых KPI, источниках трафика и месячном бюджете...",
    submit: "Отправить бриф",
    verticals: [
      "iGaming",
      "Партнёрские программы",
      "Финтех / Крипто",
      "Performance E-commerce",
    ],
  },
  pages: {
    servicesTitle: "Полный стек performance-маркетинга",
    servicesSubtitle:
      "От мультиканального media buying и продакшна креативов до server-side аналитики и CRO.",
    aboutTitle: "Основана в 2019 году. Построена на эмпирических данных.",
    aboutSubtitle:
      "Мы работаем через четыре европейских юрлица с одним стандартом: измеримая юнит-экономика вместо агентских метрик тщеславия.",
    marketsTitle: "35+ активных гео на базе юрлиц в ЕС",
    marketsSubtitle:
      "Локализованное привлечение в Европе, СНГ, LATAM, Юго-Восточной Азии и MENA.",
    contactTitle: "Построим ваш движок привлечения",
    contactSubtitle:
      "Прямой доступ к нашим европейским лидам по media buying и стратегии.",
    privacyTitle: "Политика конфиденциальности",
    privacyP1:
      "Ads Pulse обрабатывает деловые контакты из форм обратной связи исключительно для ответа на запросы о партнёрстве в соответствии с GDPR.",
    privacyP2:
      "Мы не передаём персональные данные третьим лицам. По вопросам доступа или удаления пишите на partners@adspulse.eu.",
    termsTitle: "Условия использования",
    termsP1:
      "Все услуги media buying, продакшна и аналитики регулируются индивидуальными договорами с нашими европейскими юрлицами.",
    termsP2: "Информация на сайте носит исключительно ознакомительный характер.",
  },
  footer: {
    tagline: "Европейский performance-маркетинг и media buying.",
    company: "Компания",
    legal: "Правовая информация",
    privacy: "Политика конфиденциальности",
    terms: "Условия использования",
    rights: "Все права защищены.",
  },
};

function withOverrides(
  base: Dictionary,
  partial: Partial<Pick<Dictionary, "nav" | "hero" | "footer">>
): Dictionary {
  return {
    ...base,
    ...partial,
  };
}

const DICTIONARIES: Record<Locale, Dictionary> = {
  en: EN_DICT,
  cs: CS_DICT,
  ru: RU_DICT,
  de: withOverrides(EN_DICT, {
    nav: {
      services: "Leistungen",
      about: "Über uns",
      markets: "Märkte",
      cases: "Ansatz",
      contact: "Kontakt",
      cta: "Partner werden",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Europäisches Performance Marketing & Media Buying",
      titleStart: "Datengetriebene Nutzerakquise",
      titleAccent: "im globalen Maßstab.",
      primaryCta: "Kampagne starten",
      secondaryCta: "Leistungen ansehen",
    },
  }),
  pl: withOverrides(EN_DICT, {
    nav: {
      services: "Usługi",
      about: "O nas",
      markets: "Rynki",
      cases: "Podejście",
      contact: "Kontakt",
      cta: "Współpraca",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Europejski performance marketing i media buying",
      titleStart: "Pozyskiwanie użytkowników oparte na danych",
      titleAccent: "w skali globalnej.",
      primaryCta: "Uruchom kampanię",
      secondaryCta: "Zobacz usługi",
    },
  }),
  it: withOverrides(EN_DICT, {
    nav: {
      services: "Servizi",
      about: "Chi siamo",
      markets: "Mercati",
      cases: "Approccio",
      contact: "Contatti",
      cta: "Collabora con noi",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Performance Marketing & Media Buying Europeo",
      titleStart: "Acquisizione utenti basata sui dati",
      titleAccent: "su scala globale.",
      primaryCta: "Avvia una campagna",
      secondaryCta: "Scopri i servizi",
    },
  }),
  es: withOverrides(EN_DICT, {
    nav: {
      services: "Servicios",
      about: "Nosotros",
      markets: "Mercados",
      cases: "Enfoque",
      contact: "Contacto",
      cta: "Colaborar",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Performance Marketing y Media Buying Europeo",
      titleStart: "Adquisición de usuarios basada en datos",
      titleAccent: "a escala global.",
      primaryCta: "Lanzar campaña",
      secondaryCta: "Ver servicios",
    },
  }),
  fr: withOverrides(EN_DICT, {
    nav: {
      services: "Services",
      about: "À propos",
      markets: "Marchés",
      cases: "Approche",
      contact: "Contact",
      cta: "Collaborer",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Performance Marketing & Media Buying Européen",
      titleStart: "Acquisition d'utilisateurs pilotée par la data",
      titleAccent: "à l'échelle mondiale.",
      primaryCta: "Lancer une campagne",
      secondaryCta: "Découvrir nos services",
    },
  }),
  uk: withOverrides(RU_DICT, {
    nav: {
      services: "Послуги",
      about: "Про нас",
      markets: "Ринки",
      cases: "Підхід",
      contact: "Контакти",
      cta: "Співпраця",
    },
    hero: {
      ...RU_DICT.hero,
      badge: "Європейський performance-маркетинг та media buying",
      titleStart: "Залучення користувачів на основі даних",
      titleAccent: "у глобальному масштабі.",
      primaryCta: "Запустити кампанію",
      secondaryCta: "Переглянути послуги",
    },
  }),
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? EN_DICT;
}
