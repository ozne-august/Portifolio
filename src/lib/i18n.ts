import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import ptBR from "@/lang/pt-br.json";

export const SUPPORTED_LANGUAGES = [
  { code: "pt-BR", short: "PT", label: "Português (BR)" },
] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]["code"];

export const DEFAULT_LANGUAGE: LanguageCode = "pt-BR";

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: {
      "pt-BR": { translation: ptBR },
    },
    lng: DEFAULT_LANGUAGE,
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: { escapeValue: false },
    returnObjects: true,
  });
}

export default i18n;
