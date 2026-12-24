import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="white" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="AnuweStudio"
          navItems={[
            {
              name: "О студии",
              href: "#about"
            },
            {
              name: "Преимущества",
              href: "#product"
            },
            {
              name: "Услуги",
              href: "#services"
            },
            {
              name: "Отзывы",
              href: "#customers"
            },
            {
              name: "Тарифы",
              href: "#pricing"
            }
          ]}
          cta={{
            text: "Консультация",
            href: "#statement-dark-panel-board-1"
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
          columns={[
            {
              title: "Услуги",
              links: [
                {
                  text: "Создание сайтов",
                  href: "#services"
                },
                {
                  text: "Дизайн логотипов",
                  href: "#product"
                },
                {
                  text: "Оплата bePaid",
                  href: "#services"
                },
                {
                  text: "SEO-оптимизация",
                  href: "#product"
                }
              ]
            },
            {
              title: "Студия",
              links: [
                {
                  text: "О нас",
                  href: "#about"
                },
                {
                  text: "Отзывы",
                  href: "#customers"
                },
                {
                  text: "Тарифы",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Навигация",
              links: [
                {
                  text: "Главная",
                  href: "#home"
                },
                {
                  text: "Преимущества",
                  href: "#product"
                },
                {
                  text: "Консультация",
                  href: "#statement-dark-panel-board-1"
                }
              ]
            },
            {
              title: "Контакты",
              links: [
                {
                  text: "info@anuwestudio.by",
                  href: "mailto:info@anuwestudio.by"
                },
                {
                  text: "+375 (29) 612-34-56",
                  href: "tel:+375296123456"
                },
                {
                  text: "Оставить заявку",
                  href: "#statement-dark-panel-board-1"
                }
              ]
            }
          ]}
          copyright="© 2026 AnuweStudio. Все права защищены."
          topText="Наверх"
        />
      </footer>
    </div>
  );
}
