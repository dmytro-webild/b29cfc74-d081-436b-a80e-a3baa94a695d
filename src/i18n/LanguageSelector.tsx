import { useEffect, useRef, useState } from "react";
import { currentLanguage, setLanguage, siteLanguages } from "./runtime";

const nameOf = (code: string) => {
  try {
    const name = new Intl.DisplayNames([code], { type: "language" }).of(code) ?? code;
    return name.charAt(0).toUpperCase() + name.slice(1);
  } catch {
    return code.toUpperCase();
  }
};

export default function LanguageSelector({ className = "", up = false }: { className?: string; up?: boolean }) {
  const [lang, setLang] = useState(currentLanguage());
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onLang = () => setLang(currentLanguage());
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("site-language", onLang);
    document.addEventListener("mousedown", onDown);
    return () => {
      window.removeEventListener("site-language", onLang);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  return (
    <div ref={box} className="relative inline-block" translate="no" data-no-translate="">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={nameOf(lang)}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium uppercase tracking-wide ${className}`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9M12 3c-2.5 2.7-3.8 5.7-3.8 9s1.3 6.3 3.8 9" />
        </svg>
        {lang}
      </button>
      {open && (
        <ul
          role="listbox"
          className={`absolute right-0 z-50 min-w-44 overflow-hidden rounded-xl border border-black/10 bg-white py-1 text-sm normal-case tracking-normal text-neutral-900 shadow-xl ${up ? "bottom-full mb-2" : "top-full mt-2"}`}
        >
          {siteLanguages.languages.map((code) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={code === lang}
                onClick={() => {
                  setLanguage(code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-4 px-4 py-2 text-left hover:bg-neutral-100 ${code === lang ? "font-semibold" : ""}`}
              >
                {nameOf(code)}
                <small className="text-xs uppercase text-neutral-500">{code}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
