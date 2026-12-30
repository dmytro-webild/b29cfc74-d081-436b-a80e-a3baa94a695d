import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesStackingTilesMakro from "@/components/sections/features/FeaturesStackingTilesMakro";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import ParticleBento from "@/components/showcase/ParticleBento";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import StatementDarkPanelBoard from "@/components/sections/statement/StatementDarkPanelBoard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";
import { useLanguage } from "@/i18n/useLanguage";

const WATER_BG = "https://storage.googleapis.com/webild/users/user_3NqvSFWC2rvxYxOX1ZpYRieB3YW/uploaded-1798146501330-ilbnm24o.jpg";

const HERO_SCREENS = [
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
  "https://img.b2bpic.net/free-photo/3d-render-cursor-hands-with-different-skin-colors_107791-16648.jpg",
];

const PRODUCT_IMAGES = [
  "https://img.b2bpic.net/free-photo/woman-engaging-with-intelligent-ai-chatbot-complete-work-related-tasks_482257-120931.jpg",
  "https://img.b2bpic.net/free-photo/pregnant-woman-using-laptop-desk_482257-119457.jpg",
  "https://img.b2bpic.net/free-photo/close-up-photo-young-woman-hands-writing-cute-notes-paper-desk-isolated_574295-5238.jpg",
  "https://img.b2bpic.net/free-photo/person-paying-with-its-smartphone-wallet-app_23-2149167299.jpg",
];

const SERVICES_IMAGES: Record<number, string> = {
  2: "https://img.b2bpic.net/free-photo/template-badge-layout-mock-up-visual-blank-concept_53876-127513.jpg",
  4: "https://img.b2bpic.net/free-photo/close-up-hands-holding-tablet_23-2149105728.jpg",
};

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <ScrollToneBackdrop />

      <LoaderChipFill label="AnuweStudio" />

      <div id="home" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="home">
        <ScreenWellHero
          tag={t.hero.tag}
          title={t.hero.title}
          description={t.hero.description}
          primaryButton={{
            text: t.hero.primaryButton,
            href: "#statement-dark-panel-board-1",
          }}
          secondaryButton={{
            text: t.hero.secondaryButton,
            href: "#services",
          }}
          screens={HERO_SCREENS}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          ariaLabel={t.about.ariaLabel}
          title={t.about.title}
          items={t.about.items}
        />
      </div>

      <div id="product" data-webild-section="FeaturesStackingTilesMakro" data-webild-section-id="FeaturesStackingTilesMakro-1" data-section="product" data-tone="card">
        <FeaturesStackingTilesMakro
          ariaLabel={t.product.ariaLabel}
          items={t.product.items.map((item, index) => ({
            ...item,
            imageSrc: PRODUCT_IMAGES[index],
          }))}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag={t.services.tag}
          title={t.services.title}
          description={t.services.description}
          backgroundImageSrc={WATER_BG}
          items={t.services.items.map((item, index) => ({
            ...item,
            ...(SERVICES_IMAGES[index] ? { imageSrc: SERVICES_IMAGES[index] } : {}),
          }))}
        />
      </div>

      <div id="3d-interactive" data-webild-section="ParticleBento" data-webild-section-id="ParticleBento-1" data-section="3d-interactive">
        <ParticleBento
          label={t.interactive.label}
          title={t.interactive.title}
          backgroundImageSrc={WATER_BG}
          primaryButton={{
            text: t.interactive.primaryButton,
            href: "#statement-dark-panel-board-1",
          }}
          items={t.interactive.items}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTrayPlans" data-webild-section-id="PricingTrayPlans-1" data-section="pricing">
        <PricingTrayPlans
          tag={t.pricing.tag}
          title={t.pricing.title}
          highlight={t.pricing.highlight}
          description={t.pricing.description}
          items={t.pricing.plans.map((plan) => ({
            name: plan.name,
            description: plan.description,
            price: plan.price,
            period: plan.period,
            highlighted: plan.highlighted,
            features: plan.features,
            paymentCta: {
              text: plan.paymentCtaText,
              href: `mailto:info@anuwestudio.org?subject=${encodeURIComponent(plan.paymentSubject)}`,
            },
          }))}
          enterprise={{
            label: t.pricing.enterprise.label,
            title: t.pricing.enterprise.title,
            description: t.pricing.enterprise.description,
            cta: {
              text: t.pricing.enterprise.ctaText,
              href: "#statement-dark-panel-board-1",
            },
          }}
        />
      </div>

      <div id="statement-dark-panel-board-1" data-webild-section="StatementDarkPanelBoard" data-webild-section-id="StatementDarkPanelBoard-1" data-section="statement-dark-panel-board-1">
        <StatementDarkPanelBoard
          title={t.statement.title}
          primaryCta={{
            text: t.statement.primaryCtaText,
            href: `mailto:info@anuwestudio.org?subject=${encodeURIComponent(t.statement.emailSubject)}`,
          }}
          imageSrc={WATER_BG}
          imageAlt={t.statement.imageAlt}
        />
      </div>
    </>
  );
}
