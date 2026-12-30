import { createContext, useContext } from "react";
import type { Language, SiteTranslations } from "./translations";

export interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: SiteTranslations;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
