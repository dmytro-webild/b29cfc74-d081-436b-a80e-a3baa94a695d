"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useLanguage } from "@/i18n/useLanguage";
import { LANGUAGES } from "@/i18n/translations";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const spring = { type: "spring", stiffness: 420, damping: 32 } as const;

interface LanguageSwitcherProps {
  className?: string;
}

const LanguageSwitcher = ({ className }: LanguageSwitcherProps) => {
  const { language, setLanguage, t } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <div
      role="group"
      aria-label={t.switcherLabel}
      className={cn(
        "relative inline-flex h-[2.25rem] shrink-0 items-center rounded-[0.75rem] border border-border/80 bg-card/95 p-[0.125rem] text-card-foreground backdrop-blur-md",
        className,
      )}
    >
      {LANGUAGES.map((item) => {
        const active = item.code === language;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLanguage(item.code)}
            aria-pressed={active}
            aria-label={item.nativeName}
            className={cn(
              "relative z-10 inline-flex h-full min-w-[2.25rem] cursor-pointer items-center justify-center rounded-[0.625rem] px-2 text-[length:var(--text-small)] font-medium leading-none tracking-[0.02em] transition-colors duration-200",
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {active && (
              <motion.span
                layoutId="active-language-pill"
                transition={reduce ? { duration: 0 } : spring}
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-[0.625rem] bg-primary"
              />
            )}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
