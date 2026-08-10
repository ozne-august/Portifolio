import { useTranslation } from "react-i18next";

import { SUPPORTED_LANGUAGES } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage ?? i18n.language ?? "";
  const activeLanguage =
    SUPPORTED_LANGUAGES.find(
      (lang) => current === lang.code || current.startsWith(lang.code.split("-")[0] ?? ""),
    ) ?? SUPPORTED_LANGUAGES[0];
  const nextLanguage =
    SUPPORTED_LANGUAGES[
      (SUPPORTED_LANGUAGES.indexOf(activeLanguage) + 1) % SUPPORTED_LANGUAGES.length
    ] ?? SUPPORTED_LANGUAGES[0];

  return (
    <button
      type="button"
      onClick={() => void i18n.changeLanguage(nextLanguage.code)}
      aria-label={`${t("navigation.language")}: ${activeLanguage.label}`}
      title={nextLanguage.label}
      className="type-label min-h-11 rounded-sm px-3 text-foreground transition-colors duration-(--dur-fast) hover:text-accent"
    >
      {activeLanguage.short}
    </button>
  );
}
