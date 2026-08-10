import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import enUS from "@/lang/en-us.json";
import ptBR from "@/lang/pt-br.json";

export const SUPPORTED_LANGUAGES = [
  { code: "pt-BR", short: "PT", label: "Português (BR)" },
  { code: "en-US", short: "EN", label: "English (US)" },
] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]["code"];

export const DEFAULT_LANGUAGE: LanguageCode = "pt-BR";
const STORAGE_KEY = "preferred-language";

function isSupportedLanguage(value: string | null): value is LanguageCode {
  if (!value) {
    return false;
  }

  return SUPPORTED_LANGUAGES.some((language) => language.code === value);
}

function resolveSupportedLanguage(candidate: string | undefined | null): LanguageCode | null {
  if (!candidate) {
    return null;
  }

  const exactMatch = SUPPORTED_LANGUAGES.find((language) => language.code === candidate);

  if (exactMatch) {
    return exactMatch.code;
  }

  const baseLanguage = candidate.split("-")[0]?.toLowerCase();

  if (!baseLanguage) {
    return null;
  }

  if (baseLanguage === "pt") {
    return "pt-BR";
  }

  if (baseLanguage === "en") {
    return "en-US";
  }

  return null;
}

function resolveInitialLanguage(): LanguageCode {
  if (typeof window === "undefined") {
    return DEFAULT_LANGUAGE;
  }

  const storedLanguage = window.localStorage.getItem(STORAGE_KEY);

  if (isSupportedLanguage(storedLanguage)) {
    return storedLanguage;
  }

  const preferredBrowserLanguage =
    resolveSupportedLanguage(window.navigator.language) ??
    window.navigator.languages?.map(resolveSupportedLanguage).find(Boolean) ??
    DEFAULT_LANGUAGE;

  if (preferredBrowserLanguage) {
    return preferredBrowserLanguage;
  }

  return DEFAULT_LANGUAGE;
}

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: {
      "en-US": { translation: enUS },
      "pt-BR": { translation: ptBR },
    },
    lng: resolveInitialLanguage(),
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: { escapeValue: false },
    returnObjects: true,
  });

  i18n.on("languageChanged", (language) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, language);
      document.documentElement.lang = language;
    }
  });

  if (typeof document !== "undefined") {
    document.documentElement.lang = i18n.language;
  }
}

export default i18n;
