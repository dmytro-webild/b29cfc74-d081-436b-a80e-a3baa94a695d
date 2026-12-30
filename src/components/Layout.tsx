import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";
import LanguageSwitcher from "@/components/kit/LanguageSwitcher";
import { useLanguage } from "@/i18n/useLanguage";

export default function Layout() {
  const { t } = useLanguage();

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="white" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="AnuweStudio"
          ariaLabel={t.navbar.ariaLabel}
          menuText={t.navbar.menuText}
          closeText={t.navbar.closeText}
          navItems={t.navbar.navItems}
          rightSlot={<LanguageSwitcher />}
          cta={{
            text: t.navbar.ctaText,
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
          ariaLabel={t.footer.ariaLabel}
          navAriaLabel={t.footer.navAriaLabel}
          columns={t.footer.columns}
          copyright={t.footer.copyright}
          topText={t.footer.topText}
        />
      </footer>
    </div>
  );
}
