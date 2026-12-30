import type { IconName } from "@/components/kit/Icon";

export type Language = "ru" | "en";

type NavItem = { name: string; href: string };

type FooterColumn = {
  title: string;
  links: { text: string; href: string }[];
};

type AboutItem = {
  icon: IconName;
  title: string;
  description: string;
};

type ProductTile = {
  tag: string;
  icon: IconName;
  title: string;
  description: string;
  note: string;
  imageAlt: string;
};

type BentoItem = {
  tag?: string;
  title: string;
  description: string;
  value?: string;
  valueLabel?: string;
  tags?: string[];
  rows?: { label: string; value: string }[];
  imageAlt?: string;
};

type ParticleItem = {
  title: string;
  shape: "screen" | "code" | "pen" | "bag" | "chart";
  tags: string[];
};

type PricingPlan = {
  name: string;
  description: string;
  price: string;
  period: string;
  highlighted?: boolean;
  features: string[];
  paymentCtaText: string;
  paymentSubject: string;
};

export interface SiteTranslations {
  meta: {
    title: string;
    description: string;
  };
  switcherLabel: string;
  navbar: {
    ariaLabel: string;
    menuText: string;
    closeText: string;
    navItems: NavItem[];
    ctaText: string;
  };
  footer: {
    ariaLabel: string;
    navAriaLabel: string;
    columns: FooterColumn[];
    copyright: string;
    topText: string;
  };
  hero: {
    tag: string;
    title: string;
    description: string;
    primaryButton: string;
    secondaryButton: string;
  };
  about: {
    ariaLabel: string;
    title: string;
    items: AboutItem[];
  };
  product: {
    ariaLabel: string;
    items: ProductTile[];
  };
  services: {
    tag: string;
    title: string;
    description: string;
    items: BentoItem[];
  };
  interactive: {
    label: string;
    title: string;
    primaryButton: string;
    items: ParticleItem[];
  };
  pricing: {
    tag: string;
    title: string;
    highlight: string;
    description: string;
    plans: PricingPlan[];
    enterprise: {
      label: string;
      title: string;
      description: string;
      ctaText: string;
    };
  };
  statement: {
    title: string;
    primaryCtaText: string;
    emailSubject: string;
    imageAlt: string;
  };
}

export const LANGUAGES: { code: Language; label: string; nativeName: string }[] = [
  { code: "ru", label: "RU", nativeName: "Русский" },
  { code: "en", label: "EN", nativeName: "English" },
];

export const translations: Record<Language, SiteTranslations> = {
  ru: {
    meta: {
      title: "AnuweStudio | Создание сайтов и упаковка бизнеса",
      description: "AnuweStudio упакует ваш бизнес: создание сайтов, дизайн логотипов и SEO-оптимизация под ключ.",
    },
    switcherLabel: "Выбор языка",
    navbar: {
      ariaLabel: "Основная навигация",
      menuText: "Меню",
      closeText: "Закрыть",
      navItems: [
        { name: "О студии", href: "#about" },
        { name: "Преимущества", href: "#product" },
        { name: "Услуги", href: "#services" },
        { name: "Тарифы", href: "#pricing" },
      ],
      ctaText: "Консультация",
    },
    footer: {
      ariaLabel: "Подвал AnuweStudio",
      navAriaLabel: "Навигация в подвале",
      columns: [
        {
          title: "Услуги",
          links: [
            { text: "Создание сайтов", href: "#services" },
            { text: "Дизайн логотипов", href: "#product" },
            { text: "UI/UX дизайн", href: "#services" },
            { text: "SEO-оптимизация", href: "#product" },
          ],
        },
        {
          title: "Студия",
          links: [
            { text: "О нас", href: "#about" },
            { text: "Тарифы", href: "#pricing" },
          ],
        },
        {
          title: "Навигация",
          links: [
            { text: "Главная", href: "#home" },
            { text: "Преимущества", href: "#product" },
            { text: "Консультация", href: "#statement-dark-panel-board-1" },
          ],
        },
        {
          title: "Контакты",
          links: [
            { text: "info@anuwestudio.org", href: "mailto:info@anuwestudio.org" },
            { text: "Оставить заявку", href: "#statement-dark-panel-board-1" },
          ],
        },
      ],
      copyright: "© 2026 AnuweStudio. Все права защищены.",
      topText: "Наверх",
    },
    hero: {
      tag: "Упаковка бренда и сайтов",
      title: "Упакуем ваш бизнес, пусть всем будет радость",
      description: "Разработка сайтов под ключ, уникальный логотип и SEO-оптимизация.",
      primaryButton: "Консультация",
      secondaryButton: "Услуги",
    },
    about: {
      ariaLabel: "О студии",
      title: "Ваш бизнес заслуживает идеального лица в сети",
      items: [
        {
          icon: "Palette",
          title: "Уникальный стиль",
          description: "Логотип и фирменные изображения, полностью отражающие индивидуальность вашего бренда.",
        },
        {
          icon: "Globe",
          title: "Хостинг и SEO",
          description: "Бесплатный или собственный домен, защищенный хостинг и полноценная SEO-оптимизация.",
        },
        {
          icon: "ShieldCheck",
          title: "Надежная защита",
          description: "Защищенный SSL-хостинг и бесперебойная работа вашего веб-сайта.",
        },
      ],
    },
    product: {
      ariaLabel: "Преимущества",
      items: [
        {
          tag: "Домен и хостинг",
          icon: "globe",
          title: "Бесплатный домен и хостинг",
          description: "Подключение вашего домена и надежный защищенный хостинг с ежедневными бэкапами включены в стоимость.",
          note: "SSL-сертификат и защита включены",
          imageAlt: "Работа с веб-сервисами и онлайн-инструментами",
        },
        {
          tag: "SEO-оптимизация",
          icon: "search",
          title: "SEO-оптимизация под ключ",
          description: "Комплексная настройка сайта для быстрого индексирования поисковиками и роста органического трафика.",
          note: "Высокие позиции в поиске",
          imageAlt: "Специалист настраивает SEO-оптимизацию за ноутбуком",
        },
        {
          tag: "Брендинг и стиль",
          icon: "palette",
          title: "Индивидуальный стиль бренда",
          description: "Создаем логотип и графику, полностью отражающие характер, цветовые решения и индивидуальность компании.",
          note: "Исходники для сайта и рекламы",
          imageAlt: "Разработка фирменного стиля и концепции бренда",
        },
        {
          tag: "Адаптивный дизайн",
          icon: "smartphone",
          title: "Адаптивность для всех устройств",
          description: "Идеальное отображение и безупречная работа сайта на смартфонах, планшетах и компьютерах.",
          note: "100% удобство использования",
          imageAlt: "Использование адаптивного сайта на смартфоне",
        },
      ],
    },
    services: {
      tag: "Услуги под ключ",
      title: "Что входит в наш пакет",
      description: "Полная цифровизация и упаковка вашего бренда для высокого доверия клиентов и стабильных продаж.",
      items: [
        {
          tag: "Интеграции",
          title: "Интеграция веб-сервисов",
          description: "Подключаем домен, SSL-сертификаты и необходимые сервисы для работы сайта.",
          tags: ["SEO", "Яндекс", "Google", "Домен", "SSL"],
        },
        {
          title: "Скорость и SEO",
          description: "Базовая SEO-оптимизация и оптимизация загрузки страниц под ключ.",
          value: "100%",
          valueLabel: "оптимизация под Google",
        },
        {
          title: "Индивидуальный дизайн",
          description: "Логотип и стиль, которые полностью отражают вашу уникальность.",
          imageAlt: "Макет фирменного бейджа и айдентики",
        },
        {
          title: "Состав комплекса",
          description: "Всё необходимое для быстрого запуска вашего бизнеса в сети.",
          rows: [
            { label: "Дизайн логотипа", value: "Включено" },
            { label: "Защищенный хостинг", value: "Включено" },
            { label: "Бесплатный домен", value: "Включено" },
          ],
        },
        {
          title: "Фирменная упаковка",
          description: "Создаем графику и фирменные изображения для сайта и маркетинга.",
          imageAlt: "Просмотр фирменного сайта на планшете",
        },
        {
          title: "Надежность и поддержка",
          description: "Сайт размещается на защищенном хостинге с круглосуточной поддержкой.",
          value: "24/7",
          valueLabel: "техподдержка сайта",
        },
      ],
    },
    interactive: {
      label: "3D Интерактив",
      title: "Интерактивные 3D эффекты на вашем сайте",
      primaryButton: "Заказать сайт",
      items: [
        { title: "Цифровая веб-интеграция", shape: "screen", tags: ["Сервисы", "Домен"] },
        { title: "Чистый современный код", shape: "code", tags: ["SEO", "Хостинг"] },
        { title: "Уникальный брендинг", shape: "pen", tags: ["Логотип", "Дизайн"] },
        { title: "Защита и безопасность", shape: "bag", tags: ["SSL", "Безопасность"] },
        { title: "Высокая конверсия", shape: "chart", tags: ["Рост", "Результат"] },
      ],
    },
    pricing: {
      tag: "Тарифы",
      title: "Выберите свой путь к",
      highlight: "успеху",
      description: "Прозрачные цены на все наши услуги.",
      plans: [
        {
          name: "Базовый",
          description: "Идеальный старт для небольшого бизнеса.",
          price: "$499",
          period: "разово (от)",
          features: ["Лендинг до 5 блоков", "SEO-база", "Хостинг на 1 год"],
          paymentCtaText: "Оплатить тариф",
          paymentSubject: "Оплата тарифа Базовый",
        },
        {
          name: "Премиум",
          description: "Полная упаковка бизнеса и интеграции.",
          price: "$999",
          period: "разово (от)",
          highlighted: true,
          features: [
            "Адаптивный дизайн",
            "Логотип в векторе",
            "Брендированные фото",
            "Техподдержка 3 мес.",
          ],
          paymentCtaText: "Оплатить тариф",
          paymentSubject: "Оплата тарифа Премиум",
        },
      ],
      enterprise: {
        label: "Индивидуально",
        title: "Нужно персональное решение?",
        description: "Свяжитесь с нами для обсуждения сложных проектов, особых интеграций и индивидуальных условий.",
        ctaText: "Консультация",
      },
    },
    statement: {
      title: "Готовы сделать ваш бизнес ярче?",
      primaryCtaText: "Записаться",
      emailSubject: "Детали",
      imageAlt: "Водный всплеск AnuweStudio 3D",
    },
  },
  en: {
    meta: {
      title: "AnuweStudio | Website Development & Brand Packaging",
      description: "AnuweStudio packages your business: turnkey websites, logo design, and SEO optimization.",
    },
    switcherLabel: "Select language",
    navbar: {
      ariaLabel: "Main navigation",
      menuText: "Menu",
      closeText: "Close",
      navItems: [
        { name: "About", href: "#about" },
        { name: "Benefits", href: "#product" },
        { name: "Services", href: "#services" },
        { name: "Pricing", href: "#pricing" },
      ],
      ctaText: "Consultation",
    },
    footer: {
      ariaLabel: "AnuweStudio footer",
      navAriaLabel: "Footer navigation",
      columns: [
        {
          title: "Services",
          links: [
            { text: "Website Development", href: "#services" },
            { text: "Logo Design", href: "#product" },
            { text: "UI/UX Design", href: "#services" },
            { text: "SEO Optimization", href: "#product" },
          ],
        },
        {
          title: "Studio",
          links: [
            { text: "About Us", href: "#about" },
            { text: "Pricing", href: "#pricing" },
          ],
        },
        {
          title: "Navigation",
          links: [
            { text: "Home", href: "#home" },
            { text: "Benefits", href: "#product" },
            { text: "Consultation", href: "#statement-dark-panel-board-1" },
          ],
        },
        {
          title: "Contact",
          links: [
            { text: "info@anuwestudio.org", href: "mailto:info@anuwestudio.org" },
            { text: "Get in Touch", href: "#statement-dark-panel-board-1" },
          ],
        },
      ],
      copyright: "© 2026 AnuweStudio. All rights reserved.",
      topText: "Back to top",
    },
    hero: {
      tag: "Brand & Website Packaging",
      title: "We package your business so everyone is delighted",
      description: "Turnkey website development, a unique logo, and SEO optimization.",
      primaryButton: "Consultation",
      secondaryButton: "Services",
    },
    about: {
      ariaLabel: "About",
      title: "Your business deserves a flawless online presence",
      items: [
        {
          icon: "Palette",
          title: "Unique Style",
          description: "A logo and branded visuals that fully reflect your brand's individuality.",
        },
        {
          icon: "Globe",
          title: "Hosting & SEO",
          description: "Free or custom domain, secure hosting, and complete SEO optimization.",
        },
        {
          icon: "ShieldCheck",
          title: "Reliable Protection",
          description: "SSL-secured hosting and uninterrupted performance for your website.",
        },
      ],
    },
    product: {
      ariaLabel: "Benefits",
      items: [
        {
          tag: "Domain & Hosting",
          icon: "globe",
          title: "Free Domain and Hosting",
          description: "Connecting your domain and reliable secure hosting with daily backups are included in the price.",
          note: "SSL certificate and protection included",
          imageAlt: "Working with web services and online tools",
        },
        {
          tag: "SEO Optimization",
          icon: "search",
          title: "Turnkey SEO Optimization",
          description: "Comprehensive site setup for fast search engine indexing and steady organic traffic growth.",
          note: "Strong search visibility",
          imageAlt: "Specialist configuring SEO optimization on a laptop",
        },
        {
          tag: "Branding & Style",
          icon: "palette",
          title: "Custom Brand Identity",
          description: "We create a logo and graphics that fully express your company's character, palette, and identity.",
          note: "Source files for web and ads",
          imageAlt: "Developing a brand identity and visual concept",
        },
        {
          tag: "Responsive Design",
          icon: "smartphone",
          title: "Built for Every Device",
          description: "Flawless display and smooth performance across smartphones, tablets, and desktops.",
          note: "100% effortless usability",
          imageAlt: "Using a responsive website on a smartphone",
        },
      ],
    },
    services: {
      tag: "Turnkey Services",
      title: "What's included in our package",
      description: "Complete digitalization and brand packaging to build strong customer trust and steady sales.",
      items: [
        {
          tag: "Integrations",
          title: "Web Service Integration",
          description: "We connect your domain, SSL certificates, and the essential services your site needs.",
          tags: ["SEO", "Yandex", "Google", "Domain", "SSL"],
        },
        {
          title: "Speed & SEO",
          description: "Foundational SEO setup and turnkey page speed optimization.",
          value: "100%",
          valueLabel: "Google optimization",
        },
        {
          title: "Custom Design",
          description: "A logo and visual style that truly reflect what makes you unique.",
          imageAlt: "Mockup of a custom brand badge and identity",
        },
        {
          title: "Package Breakdown",
          description: "Everything you need to launch your business online quickly.",
          rows: [
            { label: "Logo design", value: "Included" },
            { label: "Secure hosting", value: "Included" },
            { label: "Free domain", value: "Included" },
          ],
        },
        {
          title: "Brand Packaging",
          description: "We design custom graphics and branded imagery for your site and marketing.",
          imageAlt: "Viewing a branded website on a tablet",
        },
        {
          title: "Reliability & Support",
          description: "Your site runs on secure hosting with round-the-clock support.",
          value: "24/7",
          valueLabel: "technical support",
        },
      ],
    },
    interactive: {
      label: "3D Interactive",
      title: "Interactive 3D effects on your website",
      primaryButton: "Order a Website",
      items: [
        { title: "Digital web integration", shape: "screen", tags: ["Services", "Domain"] },
        { title: "Clean modern code", shape: "code", tags: ["SEO", "Hosting"] },
        { title: "Unique branding", shape: "pen", tags: ["Logo", "Design"] },
        { title: "Protection & security", shape: "bag", tags: ["SSL", "Security"] },
        { title: "High conversion", shape: "chart", tags: ["Growth", "Results"] },
      ],
    },
    pricing: {
      tag: "Pricing",
      title: "Choose your path to",
      highlight: "success",
      description: "Transparent pricing for all our services.",
      plans: [
        {
          name: "Basic",
          description: "The ideal start for a small business.",
          price: "$499",
          period: "one-time (from)",
          features: ["Landing page up to 5 sections", "Basic SEO setup", "1 year of hosting"],
          paymentCtaText: "Pay for plan",
          paymentSubject: "Basic plan payment",
        },
        {
          name: "Premium",
          description: "Complete business packaging and integrations.",
          price: "$999",
          period: "one-time (from)",
          highlighted: true,
          features: [
            "Responsive design",
            "Vector logo",
            "Branded visuals",
            "3 months of support",
          ],
          paymentCtaText: "Pay for plan",
          paymentSubject: "Premium plan payment",
        },
      ],
      enterprise: {
        label: "Custom",
        title: "Need a custom solution?",
        description: "Get in touch to discuss complex projects, special integrations, and tailored terms.",
        ctaText: "Consultation",
      },
    },
    statement: {
      title: "Ready to make your business shine?",
      primaryCtaText: "Book a Call",
      emailSubject: "Details",
      imageAlt: "AnuweStudio 3D water splash",
    },
  },
};
