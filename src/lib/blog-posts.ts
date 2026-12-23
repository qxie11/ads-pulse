import type { Locale } from "@/lib/i18n-types";

export interface BlogPost {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  sections: Array<{ heading: string; body: string }>;
}

const RU_POSTS: BlogPost[] = [
  {
    slug: "creative-is-90-percent-of-media-buying",
    category: "Creative Strategy",
    readTime: "15 min",
    date: "2026-12-18",
    title: "Почему креатив определяет 90% результата в performance-маркетинге",
    excerpt:
      "Глубокий разбор 4 обязательных элементов сильного креатива (Хук, Угол, Пруф, CTA), психологии скролла, структуры продакшн-конвейера и почему тонкая настройка плейсментов не спасёт слабую подачу.",
    sections: [
      {
        heading: "1. Алгоритмы сами находят аудиторию через креатив",
        body: "Современные рекламные платформы (Meta, TikTok, Google) давно ушли от ручного микротаргетинга по десяткам узких интересов. Сегодня главным сигналом для оптимизации показа выступают первые секунды удержания и поведенческие реакции пользователя. Если хук в первые 2–3 секунды не цепляет целевую боль или желание, ни одна ручная настройка устройств, возраста или плейсментов не выведет связку в плюс. Алгоритм считывает досмотры, остановку скролла, переходы на прелендинг и глубину чтения — и именно на основе этих данных подбирает похожих покупателей.",
      },
      {
        heading: "2. Формула 4 элементов: Хук, Угол, Пруф, CTA",
        body: "Сильный креатив всегда строится по чёткой структуре: (1) Хук — визуальный или текстовый триггер, который ломает шаблон в ленте и заставляет остановиться; (2) Угол — конкретный жизненный сценарий, боль или выгода, понятная целевой аудитории с полуслова; (3) Пруф — социальное доказательство, живой отзыв, демонстрация результата «до/после» или конкретные цифры; (4) CTA — понятный и низкобарьерный призыв к действию, например «Ставь + в сообщение, чтобы подобрали размер».",
      },
      {
        heading: "3. Как тестировать креативы без слива бюджета",
        body: "При запуске нового оффера мы никогда не меняем несколько переменных одновременно. В одной группе объявлений тестируется 3–5 разных хуков при абсолютно одинаковом теле видео, одинаковом оффере и одинаковом прелендинге. Только так можно эмпирически понять, что именно снизило CPA и подняло CTR. Начальный тестовый спенд в 200–300 € распределяется равномерно, чтобы алгоритм успел набрать статистически значимую выборку кликов и первых лидов.",
      },
      {
        heading: "4. Психология визуального контраста и UGC-подачи",
        body: "Студийная «глянцевая» реклама в социальных сетях вызывает баннерную слепоту уже на уровне подсознания. Напротив, нативный UGC-формат (видео, снятое на смартфон от первого лица, живые эмоции, естественное освещение, субтитры в стиле нативных роликов) воспринимается как рекомендация знакомого. При этом важно сохранять высокий темп монтажа: смена кадра каждые 1.5–2 секунды удерживает внимание до самого призыва к действию.",
      },
      {
        heading: "5. Выгорание связок и конвейер продакшна",
        body: "Даже самый удачный креатив на широкую аудиторию выгорает за 10–14 дней при активном масштабировании. Частота показов (Frequency) растёт, CTR падает, а CPA начинает ползти вверх. Поэтому команда продакшна должна готовить новые вариации углов и свежие хуки заранее — ещё до того, как ROI начнёт проседать к порогу остановки 5–10%. Системный медиабаинг — это всегда конвейер гипотез, где каждую неделю в тест уходят 10–15 новых концепций.",
      },
    ],
  },
  {
    slug: "short-conversion-windows-in-igaming-and-nutra",
    category: "Media Buying",
    readTime: "8 min",
    date: "2026-12-15",
    title: "Короткие окна сделки (3–10 минут): как ловить горячий трафик",
    excerpt:
      "Зачем медиабаеры ограничивают окно атрибуции и дожима до 3–5 минут на БАДах и до 9–10 минут на high-ticket офферах.",
    sections: [
      {
        heading: "1. Почему нельзя ждать 1–2 дня",
        body: "В импульсных вертикалях (БАДы, нутра, e-commerce) пользователь принимает решение сразу после клика. Если окно сделки растянуто, система продолжает показывать рекламу тем, кто уже остыл, либо дублирует показы. Короткие окна сделки позволяют избежать повторных показов и концентрируют бюджет на самых горячих лидах.",
      },
      {
        heading: "2. Тайминги по вертикалям: БАДы vs High-Ticket",
        body: "Для БАДов и массовых товаров импульсного спроса оптимальное окно составляет 3–5 минут. Для более дорогих high-ticket продуктов пользователю требуется больше времени на изучение прелендинга, отзывов и условий доставки — здесь обычно ставят 9–10 минут.",
      },
      {
        heading: "3. Связка короткого окна с прелендингом",
        body: "Чтобы пользователь успел оставить заявку за 3–5 минут, прелендинг должен загружаться мгновенно (менее 1.5 секунд), иметь чёткий лид-магнит или форму заказа прямо на первом-втором экране и не перегружать человека лишними полями.",
      },
    ],
  },
  {
    slug: "tier-1-vs-tier-3-unit-economics",
    category: "Market Expansion",
    readTime: "11 min",
    date: "2026-12-10",
    title: "Выбор гео: Tier-1, Tier-2 и Tier-3 глазами юнит-экономики",
    excerpt:
      "Почему нельзя выбирать страну по интуиции или дешевизне клика — считаем маржинальность, локализацию бренда и логистику.",
    sections: [
      {
        heading: "1. Что такое тиры стран",
        body: "Тир — это группировка стран по уровню экономики, ВВП на душу населения и покупательской способности. Tier-1 (США, Германия, Великобритания, Канада) даёт высокий средний чек и LTV, но дорогой CPM и жёсткую конкуренцию. Tier-3 (Индия, Нигерия, Пакистан, Уганда) даёт дешёвый трафик, но низкий апрув и платёжеспособность.",
      },
      {
        heading: "2. Правило выбора страны перед запуском",
        body: "Перед запуском в любом новом гео необходимо просчитать полную маржинальность (выплата минус стоимость трафика и оборотку), проверить качество локализации бренда на родном языке, локальные платёжные методы и реальную логистику доставки.",
      },
      {
        heading: "3. Роль менеджера по офферам и наставника",
        body: "В структурированной команде выбор страны не делается в одиночку: менеджер по офферам выдаёт оффер и подтверждает актуальную капасити по стране, техподдержка обеспечивает прокси и инфраструктуру, а финальное одобрение на запуск даёт наставник.",
      },
    ],
  },
  {
    slug: "audience-research-via-local-marketplaces",
    category: "Analytics & CRO",
    readTime: "9 min",
    date: "2026-12-04",
    title: "Как определять целевую аудиторию без догадок: анализ маркетплейсов",
    excerpt:
      "Практический метод изучения болей, языка и возражений ЦА через отзывы на локальных маркетплейсах под IP целевой страны.",
    sections: [
      {
        heading: "1. Почему интуиция обманывает медиабаера",
        body: "То, что кажется очевидным аргументом в одной стране, может совершенно не работать в другой. Лучший источник реальных формулировок — живые отзывы покупателей на локальных маркетплейсах (Amazon, Allegro, Heureka, Mercado Libre) под IP выбранного гео.",
      },
      {
        heading: "2. Извлечение триггеров для хуков",
        body: "Выписывайте дословные фразы из отзывов на 4–5 звёзд и из негативных отзывов конкурентов. Именно эти формулировки становятся самыми конверсионными заголовками на прелендингах и текстами первых 3 секунд в видеокреативах.",
      },
      {
        heading: "3. Правило возрастного диапазона и устройств",
        body: "При настройке таргетинга не стоит зажимать алгоритм слишком узкими рамками: минимальный рекомендуемый возрастной диапазон ЦА — не меньше 10 лет. На первом тесте рекомендуется запускаться на все устройства и автоматические плейсменты.",
      },
    ],
  },
  {
    slug: "scaling-rules-roi-30-to-50-percent",
    category: "Scaling",
    readTime: "9 min",
    date: "2026-11-28",
    title: "Когда масштабировать и когда стопать: правила ROI 30–50% и 5–10%",
    excerpt:
      "Чёткий фреймворк управления бюджетом: от тестового запуска на 200–300 € до безопасного скейлинга.",
    sections: [
      {
        heading: "1. Тестовый бюджет и изоляция переменных",
        body: "Рекомендуемый бюджет на первый тестовый запуск — 200–300 €. Критически важно менять только один параметр за раз, чтобы точно понимать, что именно повлияло на результат — новый креатив, прелендинг или ставка.",
      },
      {
        heading: "2. Пороги масштабирования и остановки",
        body: "Начинать масштабирование стоит только при устойчивом ROI ≥ 30–50% на достаточной выборке лидов. Если по мере роста спенда ROI проседает до 5–10%, масштабирование необходимо немедленно остановить и вернуться к обновлению креативов.",
      },
      {
        heading: "3. Look-alike аудитории как инструмент стабилизации",
        body: "Когда на аккаунте накоплено достаточно качественных взаимодействий и конверсий, подключение Look-alike аудитории (похожей на тех, кто уже взаимодействовал с аккаунтом) помогает удерживать стабильный CPA на больших бюджетах.",
      },
    ],
  },
  {
    slug: "intent-vs-awareness-traffic-architecture",
    category: "Traffic Sources",
    readTime: "8 min",
    date: "2026-11-21",
    title: "Intent vs Awareness: как комбинировать Google Search и Paid Social",
    excerpt:
      "В чём фундаментальная разница между горячим поисковым спросом и холодным охватом в социальных сетях.",
    sections: [
      {
        heading: "1. Intent-трафик (Google, Яндекс)",
        body: "Пользователь уже сформулировал запрос и ищет решение прямо сейчас. Здесь важна точность ключевых слов, релевантность посадочной страницы, скорость загрузки и прозрачное предложение без лишних шагов.",
      },
      {
        heading: "2. Awareness-трафик (Instagram, TikTok)",
        body: "Холодная аудитория, которая ещё не знает о продукте и не искала его в поиске. Задача рекламы — остановить скролл, создать интерес через боль или выгоду и перевести пользователя в воронку через сильный прелендинг.",
      },
      {
        heading: "3. Синергия каналов в единой BI-системе",
        body: "Когда Intent и Awareness работают вместе, брендовый поиск растёт за счёт охватов в соцсетях, а ретаргетинг дожимает тех, кто не оставил заявку с первого касания.",
      },
    ],
  },
];

const EN_POSTS: BlogPost[] = [
  {
    slug: "creative-is-90-percent-of-media-buying",
    category: "Creative Strategy",
    readTime: "10 min",
    date: "2026-12-18",
    title: "Why Creative Drives 90% of Performance Marketing Outcomes",
    excerpt:
      "A deep breakdown of the 4 core elements of a winning ad (Hook, Angle, Proof, CTA) and why micro-targeting cannot save weak creative.",
    sections: [
      {
        heading: "1. Algorithms Find Buyers Through Creative Signals",
        body: "Modern ad platforms (Meta, TikTok, Google) optimize delivery based on early retention and engagement. If your hook fails to stop the scroll within the first 2–3 seconds, no device or placement tweak will make the campaign profitable.",
      },
      {
        heading: "2. The 4-Element Framework: Hook, Angle, Proof, CTA",
        body: "High-converting ads follow a strict structure: (1) Hook — pattern-interrupting visual or opening line; (2) Angle — relatable pain point or use case; (3) Proof — social validation, reviews, or numbers; (4) CTA — clear next step.",
      },
      {
        heading: "3. Empirical Testing Without Burning Budget",
        body: "Never change multiple variables at once. Test 3–5 hooks against the exact same body and pre-lander so you know with certainty what lowered your CPA.",
      },
    ],
  },
  {
    slug: "short-conversion-windows-in-igaming-and-nutra",
    category: "Media Buying",
    readTime: "8 min",
    date: "2026-12-15",
    title: "Short Conversion Windows (3–10 Minutes): Capturing High-Intent Users",
    excerpt:
      "Why media buyers use 3–5 minute windows for supplements and 9–10 minutes for high-ticket offers.",
    sections: [
      {
        heading: "1. Avoiding Repeat Impressions",
        body: "In impulse verticals, users decide immediately after clicking. Short conversion windows prevent wasted repeat impressions and concentrate spend on hot users.",
      },
      {
        heading: "2. Vertical-Specific Timings",
        body: "Supplements typically perform best with 3–5 minute windows, while high-ticket offers require 9–10 minutes so prospects can review details.",
      },
    ],
  },
  {
    slug: "tier-1-vs-tier-3-unit-economics",
    category: "Market Expansion",
    readTime: "11 min",
    date: "2026-12-10",
    title: "Geo Selection: Tier-1 vs Tier-3 Through Unit Economics",
    excerpt:
      "Why you should never pick a country by cheap clicks alone—calculating margin, localization, and logistics.",
    sections: [
      {
        heading: "1. Understanding Country Tiers",
        body: "Tier-1 markets (US, DE, UK, CA) deliver high LTV with higher CPMs. Tier-3 markets (IN, NG, PK, UG) offer cheap traffic with lower purchasing power.",
      },
      {
        heading: "2. The Golden Rule of Geo Selection",
        body: "Always calculate net margin, verify native brand localization, and confirm fulfillment logistics before launching.",
      },
    ],
  },
  {
    slug: "audience-research-via-local-marketplaces",
    category: "Analytics & CRO",
    readTime: "9 min",
    date: "2026-12-04",
    title: "Audience Research Without Guesswork: Local Marketplace Mining",
    excerpt:
      "How to extract real buyer objections and hooks from local marketplace reviews under a country IP.",
    sections: [
      {
        heading: "1. Why Intuition Fails Across Borders",
        body: "Local marketplace reviews under the target country IP reveal the exact language, fears, and desires of real buyers.",
      },
      {
        heading: "2. Age Range & Device Rules",
        body: "Keep age ranges at least 10 years wide and start initial tests on all devices and automatic placements.",
      },
    ],
  },
  {
    slug: "scaling-rules-roi-30-to-50-percent",
    category: "Scaling",
    readTime: "9 min",
    date: "2026-11-28",
    title: "When to Scale and When to Stop: The 30–50% vs 5–10% ROI Rule",
    excerpt:
      "A disciplined budget framework from 200–300 € initial tests to profitable multi-geo scaling.",
    sections: [
      {
        heading: "1. Test Budget & Single-Variable Discipline",
        body: "Start with 200–300 € and change only one parameter at a time to isolate what drives performance.",
      },
      {
        heading: "2. Scale & Stop Thresholds",
        body: "Scale when ROI is ≥ 30–50%. Stop scaling immediately if ROI drops to 5–10%.",
      },
    ],
  },
  {
    slug: "intent-vs-awareness-traffic-architecture",
    category: "Traffic Sources",
    readTime: "8 min",
    date: "2026-11-21",
    title: "Intent vs Awareness: Combining Google Search and Paid Social",
    excerpt:
      "How hot search demand and cold social discovery work together in a unified acquisition funnel.",
    sections: [
      {
        heading: "1. Intent Traffic (Google, Yandex)",
        body: "Users actively searching for a solution—requiring tight keyword alignment and fast landing pages.",
      },
      {
        heading: "2. Awareness Traffic (Instagram, TikTok)",
        body: "Cold users discovering a product for the first time—requiring strong creative hooks and Look-alike scaling.",
      },
    ],
  },
];

export interface BlogUi {
  nav: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  read: string;
  back: string;
}

const BLOG_UI: Record<Locale, BlogUi> = {
  en: {
    nav: "Blog",
    eyebrow: "Ads Pulse Insights",
    title: "Performance Marketing & Media Buying Blog",
    subtitle: "Empirical playbooks on creative testing, short conversion windows, tier unit economics, and multi-geo scaling.",
    read: "Read",
    back: "Back to Blog",
  },
  cs: {
    nav: "Blog",
    eyebrow: "Ads Pulse Insights",
    title: "Blog o performance marketingu a media buyingu",
    subtitle: "Empirické návody pro testování kreativ, krátká konverzní okna, jednotkovou ekonomiku a škálování.",
    read: "Číst",
    back: "Zpět na blog",
  },
  de: {
    nav: "Blog",
    eyebrow: "Ads Pulse Insights",
    title: "Performance Marketing & Media Buying Blog",
    subtitle: "Empirische Playbooks zu Creative-Testing, kurzen Conversion-Fenstern, Unit Economics und Skalierung.",
    read: "Lesen",
    back: "Zurück zum Blog",
  },
  pl: {
    nav: "Blog",
    eyebrow: "Ads Pulse Insights",
    title: "Blog o performance marketingu i media buyingu",
    subtitle: "Empiryczne poradniki o testowaniu kreacji, krótkich oknach konwersji i skalowaniu multi-geo.",
    read: "Czytaj",
    back: "Powrót do bloga",
  },
  it: {
    nav: "Blog",
    eyebrow: "Ads Pulse Insights",
    title: "Blog di Performance Marketing & Media Buying",
    subtitle: "Guide empiriche su creative testing, finestre di conversione brevi, unit economics e scaling.",
    read: "Leggi",
    back: "Torna al blog",
  },
  es: {
    nav: "Blog",
    eyebrow: "Ads Pulse Insights",
    title: "Blog de Performance Marketing y Media Buying",
    subtitle: "Guías empíricas sobre testing creativo, ventanas cortas de conversión y escalado multi-geo.",
    read: "Leer",
    back: "Volver al blog",
  },
  fr: {
    nav: "Blog",
    eyebrow: "Ads Pulse Insights",
    title: "Blog Performance Marketing & Media Buying",
    subtitle: "Guides empiriques sur le testing créatif, les fenêtres de conversion courtes et le scaling multi-géo.",
    read: "Lire",
    back: "Retour au blog",
  },
  uk: {
    nav: "Блог",
    eyebrow: "Ads Pulse Аналітика",
    title: "Блог про performance-маркетинг та media buying",
    subtitle: "Емпіричні гайди з тестування креативів, коротких вікон угоди, юніт-економіки та масштабування.",
    read: "Читати",
    back: "Назад до блогу",
  },
  ru: {
    nav: "Блог",
    eyebrow: "Ads Pulse Аналитика",
    title: "Блог о performance-маркетинге и media buying",
    subtitle: "Эмпирические гайды по тестированию креативов, коротким окнам сделки, юнит-экономике и масштабированию.",
    read: "Читать",
    back: "Назад в блог",
  },
};

export function getBlogUi(locale: Locale): BlogUi {
  return BLOG_UI[locale] ?? BLOG_UI.en;
}

const LOCALE_TITLES: Partial<Record<Locale, Record<string, { title: string; excerpt: string }>>> = {
  cs: {
    "creative-is-90-percent-of-media-buying": {
      title: "Proč kreativa určuje 90 % výsledku v performance marketingu",
      excerpt: "Detailní rozbor 4 prvků silné kreativy (Hook, Úhel, Důkaz, CTA) a proč nastavení cílení nezachrání slabé video.",
    },
    "short-conversion-windows-in-igaming-and-nutra": {
      title: "Krátká konverzní okna (3–10 minut): jak zachytit horký traffic",
      excerpt: "Proč media buyeři používají okna 3–5 minut pro doplňky stravy a 9–10 minut pro high-ticket nabídky.",
    },
    "tier-1-vs-tier-3-unit-economics": {
      title: "Výběr geo: Tier-1 vs Tier-3 pohledem jednotkové ekonomiky",
      excerpt: "Proč nevybírat zemi podle levných kliků — počítáme marži, lokalizaci značky a logistiku.",
    },
    "audience-research-via-local-marketplaces": {
      title: "Výzkum publika bez domněnek: analýza lokálních tržišť",
      excerpt: "Jak získat reálné argumenty a námitky zákazníků z recenzí pod IP cílové země.",
    },
    "scaling-rules-roi-30-to-50-percent": {
      title: "Kdy škálovat a kdy zastavit: pravidlo ROI 30–50 % vs 5–10 %",
      excerpt: "Disciplinovaný rámec rozpočtu od testu 200–300 € až po ziskové multi-geo škálování.",
    },
    "intent-vs-awareness-traffic-architecture": {
      title: "Intent vs Awareness: kombinace Google Search a Paid Social",
      excerpt: "Jak horká poptávka z vyhledávání a studené oslovení na sociálních sítích tvoří jeden celek.",
    },
  },
  de: {
    "creative-is-90-percent-of-media-buying": {
      title: "Warum das Creative 90 % des Performance-Erfolgs bestimmt",
      excerpt: "Tiefenanalyse der 4 Elemente starker Ads (Hook, Angle, Proof, CTA) und warum Targeting schwache Creatives nicht rettet.",
    },
    "short-conversion-windows-in-igaming-and-nutra": {
      title: "Kurze Conversion-Fenster (3–10 Minuten): Heißen Traffic abfangen",
      excerpt: "Warum Media Buyer 3–5 Minuten für Supplements und 9–10 Minuten für High-Ticket-Offers nutzen.",
    },
    "tier-1-vs-tier-3-unit-economics": {
      title: "Geo-Auswahl: Tier-1 vs. Tier-3 aus Sicht der Unit Economics",
      excerpt: "Warum billige Klicks täuschen — Marge, Lokalisierung und Logistik richtig kalkulieren.",
    },
    "audience-research-via-local-marketplaces": {
      title: "Zielgruppenanalyse ohne Raten: Lokale Marktplätze auswerten",
      excerpt: "Wie man echte Kaufmotive und Einwände aus Bewertungen unter der Ziel-IP extrahiert.",
    },
    "scaling-rules-roi-30-to-50-percent": {
      title: "Wann skalieren, wann stoppen: Die 30–50 % vs. 5–10 % ROI-Regel",
      excerpt: "Klare Budget-Steuerung vom 200–300 € Test bis zur profitablen Multi-Geo-Skalierung.",
    },
    "intent-vs-awareness-traffic-architecture": {
      title: "Intent vs. Awareness: Google Search und Paid Social kombinieren",
      excerpt: "Wie heiße Suchanfragen und kalte Social-Reichweite in einem Funnel zusammenspielen.",
    },
  },
  pl: {
    "creative-is-90-percent-of-media-buying": {
      title: "Dlaczego kreacja odpowiada za 90% wyniku w performance marketingu",
      excerpt: "Analiza 4 elementów skutecznej reklamy (Hook, Angle, Proof, CTA) i dlaczego targetowanie nie uratuje słabej kreacji.",
    },
    "short-conversion-windows-in-igaming-and-nutra": {
      title: "Krótkie okna konwersji (3–10 minut): jak łapać gorący ruch",
      excerpt: "Dlaczego media buyerzy stosują okna 3–5 minut dla suplementów i 9–10 minut dla ofert high-ticket.",
    },
    "tier-1-vs-tier-3-unit-economics": {
      title: "Wybór geo: Tier-1 vs Tier-3 okiem ekonomiki jednostkowej",
      excerpt: "Dlaczego nie warto wybierać kraju po tanim kliknięciu — liczymy marżę, lokalizację i logistykę.",
    },
    "audience-research-via-local-marketplaces": {
      title: "Badanie grupy docelowej bez zgadywania: analiza marketplace’ów",
      excerpt: "Jak wyciągać prawdziwe obiekcje i argumenty z opinii pod IP wybranego kraju.",
    },
    "scaling-rules-roi-30-to-50-percent": {
      title: "Kiedy skalować, a kiedy zatrzymać: zasada ROI 30–50% vs 5–10%",
      excerpt: "Konkretny framework budżetowy od testu za 200–300 € do skalowania multi-geo.",
    },
    "intent-vs-awareness-traffic-architecture": {
      title: "Intent vs Awareness: łączenie Google Search i Paid Social",
      excerpt: "Jak gorący popyt z wyszukiwarki i zimny ruch z social mediów wzmacniają ten sam lejek.",
    },
  },
};

export function getBlogPosts(locale: Locale): BlogPost[] {
  if (locale === "ru" || locale === "uk") return RU_POSTS;
  const overrides = LOCALE_TITLES[locale];
  if (!overrides) return EN_POSTS;
  return EN_POSTS.map((post) => {
    const tr = overrides[post.slug];
    return tr ? { ...post, title: tr.title, excerpt: tr.excerpt } : post;
  });
}
