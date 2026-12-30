import { useEffect, useState } from "react";
import { currentLanguage, phrase, siteLanguages } from "./runtime";

export default function LegalNotice({ className = "" }: { className?: string }) {
  const [lang, setLang] = useState(currentLanguage());
  useEffect(() => {
    const onLang = () => setLang(currentLanguage());
    window.addEventListener("site-language", onLang);
    return () => window.removeEventListener("site-language", onLang);
  }, []);
  const text = phrase("__legal_notice__");
  if (lang === siteLanguages.source || !text) return null;
  return (
    <p className={`mb-4 rounded-lg border border-current/20 px-4 py-2 text-sm opacity-80 ${className}`} data-no-translate="">
      {text}
    </p>
  );
}
