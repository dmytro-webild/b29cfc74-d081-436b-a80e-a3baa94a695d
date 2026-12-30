import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";
import LanguageSelector from "@/i18n/LanguageSelector";

const NAV_ITEMS = [
  { name: "О студии", href: "#about" },
  { name: "Преимущества", href: "#product" },
  { name: "Услуги", href: "#services" },
  { name: "Тарифы", href: "#pricing" },
];

const FOOTER_COLUMNS = [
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
];

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="white" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="AnuweStudio"
          ariaLabel="Основная навигация"
          menuText="Меню"
          closeText="Закрыть"
          navItems={NAV_ITEMS}
          rightSlot={
            <LanguageSelector className="h-[2.25rem] cursor-pointer border border-border/80 bg-card/95 text-card-foreground backdrop-blur-md transition-colors duration-200 hover:bg-muted" />
          }
          cta={{
            text: "Консультация",
            href: "#statement-dark-panel-board-1",
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="white" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="AnuweStudio"
          wordmark="AnuweStudio."
          ariaLabel="Подвал AnuweStudio"
          navAriaLabel="Навигация в подвале"
          columns={FOOTER_COLUMNS}
          copyright="© 2026 AnuweStudio. Все права защищены."
          topText="Наверх"
        />
      </footer>
    </div>
  );
}
