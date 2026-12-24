import type { Locale, Dictionary } from "@/lib/i18n-types";
import { DE_DICT, PL_DICT, IT_DICT } from "@/lib/locales/de-pl-it";
import { ES_DICT, FR_DICT, UK_DICT } from "@/lib/locales/es-fr-uk";

export {
  LOCALES,
  LOCALE_LABELS,
  isValidLocale,
  type Locale,
  type Dictionary,
} from "@/lib/i18n-types";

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
  techStack: {
    eyebrow: "Acquisition Infrastructure",
    title: "Channels & tracking stack",
    items: [
      { name: "Paid Social & Search", stack: "Meta • Google Ads • TikTok • Bing" },
      { name: "Programmatic & Native", stack: "DSP • Taboola • Outbrain • Push" },
      { name: "Server-Side Telemetry", stack: "CAPI • S2S Postbacks • Cohort BI" },
      { name: "Creative Automation", stack: "Dynamic Feeds • UGC • Motion Lab" },
    ],
  },
  processSteps: {
    eyebrow: "Execution Pipeline",
    title: "From hypothesis to scale in 4 steps",
    items: [
      { step: "01", title: "Unit-Economics Audit", desc: "We benchmark target CPA, LTV cohorts, and compliance requirements before spending a single euro." },
      { step: "02", title: "Creative & Funnel Sprint", desc: "Rapid production of localized static, motion, and UGC angles paired with custom pre-landers." },
      { step: "03", title: "Empirical Split-Testing", desc: "Structured A/B validation across traffic sources to isolate winning combinations." },
      { step: "04", title: "Multi-Geo Scaling", desc: "Aggressive budget expansion into profitable cohorts with real-time BI reporting." },
    ],
  },
  liveMetrics: {
    eyebrow: "Empirical Telemetry",
    title: "Real-time vertical benchmarks",
    cpaLabel: "CPA Reduction",
    roasLabel: "Avg. ROAS",
    crLabel: "Funnel CR",
    geosLabel: "Priority Geos",
    viewCases: "View Cases",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        q: "What is the recommended budget for a test launch and how is it allocated?",
        a: "We recommend starting with 200–300 € per test wave across all devices and automatic placements. We isolate one variable at a time (such as 3–5 distinct hooks against the same pre-lander) so we gather statistically meaningful click and conversion data without burning budget.",
      },
      {
        q: "Which European legal entities do you contract and invoice through?",
        a: "We operate four registered EU entities in Germany (Berlin), Poland (Warsaw), the Czech Republic (Prague), and Italy (Milan). This allows direct European contracting, compliant B2B invoicing, and smooth payment workflows across all jurisdictions.",
      },
      {
        q: "How do you measure, attribute, and report conversions across channels?",
        a: "We deploy server-side tracking (Meta CAPI, S2S postbacks, and first-party event pipelines) paired with real-time cohort BI dashboards achieving 99.4% attribution match—tying every euro spent directly to net contribution.",
      },
      {
        q: "When do you start scaling a campaign and when do you pause?",
        a: "We begin scaling only when ROI holds steady at ≥ 30–50% across a reliable conversion sample. If ROI drops toward 5–10% as daily spend increases, we immediately pause scaling and rotate in fresh creative angles.",
      },
      {
        q: "How fast can you launch a new campaign from brief to live traffic?",
        a: "A standard launch takes 3–5 business days: Day 1–2 covers unit-economics audit and local marketplace audience mining; Day 3–4 covers localized creative & pre-lander production; Day 5 goes live with structured A/B split-testing.",
      },
      {
        q: "How do you handle creative fatigue and ongoing production?",
        a: "Winning creatives typically fatigue within 10–14 days under active spend. Our creative lab runs a continuous production pipeline—delivering 10–15 new hook, angle, and UGC variations weekly before performance dips.",
      },
      {
        q: "Which verticals and geographic regions do you specialize in?",
        a: "We specialize in performance-driven verticals including iGaming, affiliate programs, fintech, and performance e-commerce across 35+ markets in Europe, CIS, LATAM, Southeast Asia, and MENA.",
      },
    ],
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
  techStack: {
    eyebrow: "Akviziční infrastruktura",
    title: "Kanály a měřicí stack",
    items: [
      { name: "Paid Social & Search", stack: "Meta • Google Ads • TikTok • Bing" },
      { name: "Programmatic & Native", stack: "DSP • Taboola • Outbrain • Push" },
      { name: "Server-Side telemetrie", stack: "CAPI • S2S Postbacks • Cohort BI" },
      { name: "Automatizace kreativ", stack: "Dynamic Feeds • UGC • Motion Lab" },
    ],
  },
  processSteps: {
    eyebrow: "Realizační pipeline",
    title: "Od hypotézy ke škálování ve 4 krocích",
    items: [
      { step: "01", title: "Audit jednotkové ekonomiky", desc: "Stanovíme cílové CPA, LTV kohorty a compliance ještě před utracením prvního eura." },
      { step: "02", title: "Kreativní a funnel sprint", desc: "Rychlá produkce lokalizovaných statických, motion a UGC kreativ s pre-landery." },
      { step: "03", title: "Empirické split-testování", desc: "Strukturovaná A/B validace napříč zdroji pro nalezení vítězných kombinací." },
      { step: "04", title: "Multi-geo škálování", desc: "Agresivní navyšování rozpočtu do ziskových kohort s BI reportingem v reálném čase." },
    ],
  },
  liveMetrics: {
    eyebrow: "Empirická telemetrie",
    title: "Benchmarky vertikál v reálném čase",
    cpaLabel: "Snížení CPA",
    roasLabel: "Prům. ROAS",
    crLabel: "Konverze funnelu",
    geosLabel: "Prioritní trhy",
    viewCases: "Zobrazit případové studie",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Často kladené otázky",
    items: [
      {
        q: "Jaký je doporučený rozpočet na testovací spuštění a jak se rozděluje?",
        a: "Doporučujeme začít s 200–300 € na testovací vlnu napříč všemi zařízeními a automatickými placementy. Vždy testujeme jen jednu proměnnou najednou, abychom získali čistá empirická data.",
      },
      {
        q: "Přes jaké evropské subjekty uzavíráte smlouvy a fakturujete?",
        a: "Působíme prostřednictvím čtyř registrovaných entit v EU: Německo (Berlín), Polsko (Varšava), ČR (Praha) a Itálie (Milán), což zajišťuje přímé B2B smlouvy a plnou compliance.",
      },
      {
        q: "Jak měříte, přiřazujete a reportujete konverze?",
        a: "Používáme server-side tracking (CAPI / S2S postbacky) a kohortové BI dashboardy v reálném čase s 99,4% shodou atribuce.",
      },
      {
        q: "Kdy začínáte kampaň škálovat a kdy ji zastavujete?",
        a: "Škálujeme při stabilním ROI ≥ 30–50 % na dostatečném vzorku konverzí a okamžitě zastavujeme při poklesu k 5–10 %.",
      },
      {
        q: "Jak rychle dokážete spustit novou kampaň od zadání briefu?",
        a: "Standardní spuštění trvá 3–5 pracovních dnů: audit jednotkové ekonomiky, analýza publika na lokálních tržištích, produkce kreativ a spuštění A/B testů.",
      },
      {
        q: "Jak řešíte únavu kreativ při vyšších rozpočtech?",
        a: "Náš kreativní tým připravuje každý týden 10–15 nových variací hooků, úhlů a UGC formátů ještě předtím, než klesne CTR.",
      },
      {
        q: "Na jaké vertikály a regiony se specializujete?",
        a: "Specializujeme se na iGaming, affiliate programy, fintech a performance e-commerce na více než 35 trzích v Evropě, CIS, LATAM, SEA a MENA.",
      },
    ],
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
  techStack: {
    eyebrow: "Инфраструктура привлечения",
    title: "Каналы трафика и стек аналитики",
    items: [
      { name: "Paid Social & Search", stack: "Meta • Google Ads • TikTok • Bing" },
      { name: "Programmatic & Native", stack: "DSP • Taboola • Outbrain • Push" },
      { name: "Server-Side телеметрия", stack: "CAPI • S2S Postbacks • Cohort BI" },
      { name: "Автоматизация креативов", stack: "Dynamic Feeds • UGC • Motion Lab" },
    ],
  },
  processSteps: {
    eyebrow: "Пайплайн запуска",
    title: "От гипотезы до масштаба за 4 шага",
    items: [
      { step: "01", title: "Аудит юнит-экономики", desc: "Фиксируем целевой CPA, когорты LTV и комплаенс до траты первого евро." },
      { step: "02", title: "Креативный и вороночный спринт", desc: "Быстрый продакшн локализованных static, motion и UGC-связок с прелендингами." },
      { step: "03", title: "Эмпирическое сплит-тестирование", desc: "Структурированная A/B-валидация по источникам трафика для поиска рабочих связок." },
      { step: "04", title: "Мульти-гео масштабирование", desc: "Агрессивный рост бюджета в профитные когорты с BI-отчётностью в реальном времени." },
    ],
  },
  liveMetrics: {
    eyebrow: "Эмпирическая телеметрия",
    title: "Бенчмарки вертикалей в реальном времени",
    cpaLabel: "Снижение CPA",
    roasLabel: "Средний ROAS",
    crLabel: "CR воронки",
    geosLabel: "Приоритетные гео",
    viewCases: "Смотреть кейсы",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Частые вопросы",
    items: [
      {
        q: "Какой бюджет рекомендуется для тестового запуска и как он распределяется?",
        a: "Мы рекомендуем начинать с 200–300 € на тестовую волну на всех устройствах и автоматических плейсментах. Мы меняем только один параметр за раз (например, 3–5 разных хуков на один прелендинг), чтобы получить чистую статистику без слива бюджета.",
      },
      {
        q: "Через какие европейские юрлица вы работаете и выставляете счета?",
        a: "У нас четыре зарегистрированных юрлица в ЕС: Германия (Берлин), Польша (Варшава), Чехия (Прага) и Италия (Милан). Это позволяет заключать прямые B2B-контракты и работать в полном соответствии с европейским комплаенсом.",
      },
      {
        q: "Как вы отслеживаете, атрибуцируете и показываете конверсии?",
        a: "Мы используем server-side трекинг (Meta CAPI, S2S postbacks) и когортные BI-дашборды в реальном времени с точностью атрибуции 99.4%, привязывая каждый потраченный евро к чистой марже.",
      },
      {
        q: "При каком ROI начинается масштабирование и когда вы его останавливаете?",
        a: "Масштабирование запускается при устойчивом ROI ≥ 30–50% на достаточной выборке лидов. Если по мере роста спенда ROI падает до 5–10%, мы немедленно стопаем скейлинг и обновляем связку.",
      },
      {
        q: "Как быстро вы запускаете новую кампанию после получения брифа?",
        a: "Стандартный запуск занимает 3–5 рабочих дней: аудит юнит-экономики, анализ ЦА на локальных маркетплейсах под IP страны, продакшн креативов и прелендингов, затем старт A/B-тестов.",
      },
      {
        q: "Как вы боретесь с выгоранием креативов при росте бюджета?",
        a: "При активном спенде креативы выгорают за 10–14 дней. Наша продакшн-команда каждую неделю готовит 10–15 новых вариаций хуков, углов и UGC-подач заранее — до просадки CTR.",
      },
      {
        q: "С какими вертикалями и гео вы работаете?",
        a: "Мы специализируемся на iGaming, партнёрских программах, финтехе и performance e-commerce более чем в 35 странах Европы, СНГ, LATAM, Юго-Восточной Азии и MENA.",
      },
    ],
  },
};

const DICTIONARIES: Record<Locale, Dictionary> = {
  en: EN_DICT,
  cs: CS_DICT,
  ru: RU_DICT,
  de: DE_DICT,
  pl: PL_DICT,
  it: IT_DICT,
  es: ES_DICT,
  fr: FR_DICT,
  uk: UK_DICT,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? EN_DICT;
}
