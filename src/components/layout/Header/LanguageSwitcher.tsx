import { useTranslation } from "react-i18next";

import { SUPPORTED_LANGUAGES } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = i18n.language;

  return (
    <div className="flex items-center gap-1" role="group" aria-label={t("navigation.language")}>
      {SUPPORTED_LANGUAGES.map((lang) => {
        const active = current === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => void i18n.changeLanguage(lang.code)}
            aria-pressed={active}
            title={lang.label}
            className={`type-label min-h-11 rounded-[var(--radius-sm)] px-3 transition-colors duration-[var(--dur-fast)] ${
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {lang.short}
          </button>
        );
      })}
    </div>
  );
}
