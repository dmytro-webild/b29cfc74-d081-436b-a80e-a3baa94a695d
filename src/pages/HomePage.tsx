import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesStackingTilesMakro from "@/components/sections/features/FeaturesStackingTilesMakro";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import ParticleBento from "@/components/showcase/ParticleBento";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

const WATER_BG = "https://storage.googleapis.com/webild/users/user_3NqvSFWC2rvxYxOX1ZpYRieB3YW/uploaded-1798146501330-ilbnm24o.jpg";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      <LoaderChipFill label="AnuweStudio" />

      <div id="home" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="home">
        <ScreenWellHero
          tag="Упаковка бренда и сайтов"
          title="Упакуем ваш бизнес, пусть всем будет радость"
          description="Разработка сайтов под ключ, уникальный логотип, SEO-оптимизация и подключение онлайн-оплаты bePaid."
          primaryButton={{
            text: "Консультация",
            href: "#statement-dark-panel-board-1"
          }}
          secondaryButton={{
            text: "Услуги",
            href: "#services"
          }}
          screens={[
            WATER_BG,
            "https://img.b2bpic.net/free-photo/3d-render-hand-gestures-body-language-elements-set_107791-16379.jpg",
            "https://img.b2bpic.net/free-photo/woman-engaging-with-intelligent-ai-chatbot-complete-work-related-tasks_482257-120931.jpg",
            "https://img.b2bpic.net/free-photo/pregnant-woman-using-laptop-desk_482257-119457.jpg",
            "https://img.b2bpic.net/free-photo/close-up-photo-young-woman-hands-writing-cute-notes-paper-desk-isolated_574295-5238.jpg",
            "https://img.b2bpic.net/free-photo/person-paying-with-its-smartphone-wallet-app_23-2149167299.jpg",
            WATER_BG,
            "https://img.b2bpic.net/free-photo/template-badge-layout-mock-up-visual-blank-concept_53876-127513.jpg",
            "https://img.b2bpic.net/free-photo/close-up-hands-holding-tablet_23-2149105728.jpg",
            "https://img.b2bpic.net/free-photo/smiling-businesswoman-looking-through-window_1262-1977.jpg",
            "https://img.b2bpic.net/free-photo/portrait-mature-male-freelance-designer-glasses-casual-clothes-standing-modern-co-working-space_176420-7932.jpg",
            "https://img.b2bpic.net/free-photo/3d-render-cursor-hands-with-different-skin-colors_107791-16648.jpg"
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Ваш бизнес заслуживает идеального лица в сети"
          items={[
            {
              icon: "Palette",
              title: "Уникальный стиль",
              description: "Логотип и фирменные изображения, полностью отражающие индивидуальность вашего бренда."
            },
            {
              icon: "Globe",
              title: "Хостинг и SEO",
              description: "Бесплатный или собственный домен, защищенный хостинг и полноценная SEO-оптимизация."
            },
            {
              icon: "CreditCard",
              title: "Оплата bePaid",
              description: "Быстрая и безопасная интеграция приема онлайн-платежей с помощью сервиса bePaid."
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="FeaturesStackingTilesMakro" data-webild-section-id="FeaturesStackingTilesMakro-1" data-section="product" data-tone="card">
        <FeaturesStackingTilesMakro
          items={[
            {
              tag: "Домен и хостинг",
              icon: "globe",
              title: "Бесплатный домен и хостинг",
              description: "Подключение вашего домена и надежный защищенный хостинг с ежедневными бэкапами включены в стоимость.",
              note: "SSL-сертификат и защита включены",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-engaging-with-intelligent-ai-chatbot-complete-work-related-tasks_482257-120931.jpg",
              imageAlt: "Woman engaging with an intelligent AI chatbot to complete work related tasks"
            },
            {
              tag: "SEO и продвижение",
              icon: "search",
              title: "SEO-оптимизация под ключ",
              description: "Комплексная настройка сайта для быстрого индексирования поисковиками и роста органического трафика.",
              note: "Высокие позиции в поиске",
              imageSrc: "https://img.b2bpic.net/free-photo/pregnant-woman-using-laptop-desk_482257-119457.jpg",
              imageAlt: "Pregnant woman using laptop at desk"
            },
            {
              tag: "Брендинг и стиль",
              icon: "palette",
              title: "Индивидуальный стиль бренда",
              description: "Создаем логотип и графику, полностью отражающие характер, цветовые решения и индивидуальность компании.",
              note: "Исходники для сайта и рекламы",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-photo-young-woman-hands-writing-cute-notes-paper-desk-isolated_574295-5238.jpg",
              imageAlt: "Close up photo of young woman hands writing cute notes on paper on desk isolated"
            },
            {
              tag: "Прием платежей",
              icon: "credit-card",
              title: "Онлайн-оплата bePaid",
              description: "Быстрое и безопасное подключение эквайринга bePaid для прямого приема платежей банковскими картами.",
              note: "Безопасная обработка карт",
              imageSrc: "https://img.b2bpic.net/free-photo/person-paying-with-its-smartphone-wallet-app_23-2149167299.jpg",
              imageAlt: "Person paying with its smartphone wallet app"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Услуги под ключ"
          title="Что входит в наш пакет"
          description="Полная цифровизация и упаковка вашего бренда для высокого доверия клиентов и стабильных продаж."
          backgroundImageSrc={WATER_BG}
          items={[
            {
              tag: "Интеграции",
              title: "Сервисы и онлайн-оплата",
              description: "Подключаем платежную систему bePaid и аналитику для приема платежей.",
              tags: [
                "bePaid",
                "SEO",
                "Яндекс",
                "Google",
                "Домен"
              ]
            },
            {
              title: "Скорость и SEO",
              description: "Базовая SEO-оптимизация и оптимизация загрузки страниц под ключ.",
              value: "100%",
              valueLabel: "оптимизация под Google"
            },
            {
              title: "Индивидуальный дизайн",
              description: "Логотип и стиль, которые полностью отражают вашу уникальность.",
              imageSrc: "https://img.b2bpic.net/free-photo/template-badge-layout-mock-up-visual-blank-concept_53876-127513.jpg",
              imageAlt: "Template Badge Layout Mock-up Visual Blank Concept"
            },
            {
              title: "Состав комплекса",
              description: "Всё необходимое для быстрого запуска вашего бизнеса в сети.",
              rows: [
                {
                  label: "Дизайн логотипа",
                  value: "Включено"
                },
                {
                  label: "Защищенный хостинг",
                  value: "Включено"
                },
                {
                  label: "Бесплатный домен",
                  value: "Включено"
                }
              ]
            },
            {
              title: "Фирменная упаковка",
              description: "Создаем графику и фирменные изображения для сайта и маркетинга.",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-hands-holding-tablet_23-2149105728.jpg",
              imageAlt: "Close up hands holding tablet"
            },
            {
              title: "Надежность и поддержка",
              description: "Сайт размещается на защищенном хостинге с круглосуточной поддержкой.",
              value: "24/7",
              valueLabel: "техподдержка сайта"
            }
          ]}
        />
      </div>

      <div id="3d-interactive" data-webild-section="ParticleBento" data-webild-section-id="ParticleBento-1" data-section="3d-interactive">
        <ParticleBento
          label="3D Интерактив"
          title="Интерактивные 3D эффекты на вашем сайте"
          backgroundImageSrc={WATER_BG}
          primaryButton={{
            text: "Заказать сайт",
            href: "#statement-dark-panel-board-1"
          }}
          items={[
            { title: "Цифровая веб-интеграция", shape: "screen", tags: ["bePaid", "Домен"] },
            { title: "Чистый современный код", shape: "code", tags: ["SEO", "Хостинг"] },
            { title: "Уникальный брендинг", shape: "pen", tags: ["Логотип", "Дизайн"] },
            { title: "Онлайн-эквайринг bePaid", shape: "bag", tags: ["Оплата", "Безопасность"] },
            { title: "Высокая конверсия", shape: "chart", tags: ["Рост", "Результат"] }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Отзывы"
          title="Нам доверяют успех"
          items={[
            {
              company: "Silk & Style",
              quote: "AnuweStudio сделали сайт мечты! Работают быстро и профессионально.",
              name: "Елена",
              role: "Основатель бренда",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-businesswoman-looking-through-window_1262-1977.jpg",
              stats: [
                {
                  label: "Рост конверсии",
                  value: "+45%"
                },
                {
                  label: "Срок разработки",
                  value: "12 дней"
                }
              ]
            },
            {
              company: "АвтоТехСервис",
              quote: "Теперь мой бизнес выглядит солидно. Спасибо за логотип и интеграцию оплаты.",
              name: "Алексей",
              role: "Предприниматель",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-mature-male-freelance-designer-glasses-casual-clothes-standing-modern-co-working-space_176420-7932.jpg",
              stats: [
                {
                  label: "Интеграция bePaid",
                  value: "Под ключ"
                },
                {
                  label: "Рост заявок",
                  value: "в 2.5 раза"
                }
              ]
            },
            {
              company: "Flora Decor",
              quote: "Индивидуальный подход, это про них. Рекомендую всем!",
              name: "Мария",
              role: "Флорист",
              imageSrc: "https://img.b2bpic.net/free-photo/browneyed-shorthaired-young-lady-stylish-floral-summer-dress-looks-into-camera-smiles-gently-poses-cozy-room_197531-29853.jpg",
              stats: [
                {
                  label: "Готовность сайта",
                  value: "100%"
                },
                {
                  label: "Оценка работы",
                  value: "5 из 5"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTrayPlans" data-webild-section-id="PricingTrayPlans-1" data-section="pricing">
        <PricingTrayPlans
          tag="Тарифы"
          title="Выберите свой путь к"
          highlight="успеху"
          description="Прозрачные цены на все наши услуги."
          items={[
            {
              name: "Базовый",
              description: "Идеальный старт для небольшого бизнеса.",
              price: "$499",
              period: "разово (от)",
              features: [
                "Лендинг до 5 блоков",
                "SEO-база",
                "Хостинг на 1 год"
              ],
              cta: {
                text: "Выбрать",
                href: "#statement-dark-panel-board-1"
              }
            },
            {
              name: "Премиум",
              description: "Полная упаковка бизнеса и интеграции.",
              price: "$999",
              period: "разово (от)",
              highlighted: true,
              features: [
                "Интеграция bePaid",
                "Логотип в векторе",
                "Брендированные фото",
                "Техподдержка 3 мес."
              ],
              cta: {
                text: "Выбрать",
                href: "#statement-dark-panel-board-1"
              }
            }
          ]}
          enterprise={{
            label: "Индивидуально",
            title: "Нужно персональное решение?",
            description: "Свяжитесь с нами для обсуждения сложных проектов, особых интеграций и индивидуальных условий.",
            cta: {
              text: "Консультация",
              href: "#statement-dark-panel-board-1"
            }
          }}
        />
      </div>

      <div id="statement-dark-panel-board-1" data-webild-section="StatementDarkPanelBoard" data-webild-section-id="StatementDarkPanelBoard-1" data-section="statement-dark-panel-board-1">
        <StatementDarkPanelBoard
          title="Готовы сделать ваш бизнес ярче?"
          primaryCta={{
            text: "Записаться",
            href: "#statement-dark-panel-board-1"
          }}
          secondaryCta={{
            text: "Позвонить",
            href: "#statement-dark-panel-board-1"
          }}
          imageSrc={WATER_BG}
          imageAlt="Водный всплеск AnuweStudio 3D"
        />
      </div>
    </>
  );
}
