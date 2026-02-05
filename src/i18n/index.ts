import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Import translation files
import commonPT from "@/locales/pt-PT/common.json";
import authPT from "@/locales/pt-PT/auth.json";
import validationPT from "@/locales/pt-PT/validation.json";
import homePT from "@/locales/pt-PT/home.json";
import sacramentsPT from "@/locales/pt-PT/sacraments.json";
import adminPT from "@/locales/pt-PT/admin.json";
import parishPT from "@/locales/pt-PT/parish.json";
import liturgyPT from "@/locales/pt-PT/liturgy.json";

import commonEN from "@/locales/en/common.json";
import authEN from "@/locales/en/auth.json";
import validationEN from "@/locales/en/validation.json";
import homeEN from "@/locales/en/home.json";
import sacramentsEN from "@/locales/en/sacraments.json";
import adminEN from "@/locales/en/admin.json";
import parishEN from "@/locales/en/parish.json";
import liturgyEN from "@/locales/en/liturgy.json";

export const defaultNS = "common";
export const supportedLanguages = ["pt-PT", "en"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export const languageNames: Record<SupportedLanguage, string> = {
  "pt-PT": "Português",
  en: "English",
};

export const resources = {
  "pt-PT": {
    common: commonPT,
    auth: authPT,
    validation: validationPT,
    home: homePT,
    sacraments: sacramentsPT,
    admin: adminPT,
    parish: parishPT,
    liturgy: liturgyPT,
  },
  en: {
    common: commonEN,
    auth: authEN,
    validation: validationEN,
    home: homeEN,
    sacraments: sacramentsEN,
    admin: adminEN,
    parish: parishEN,
    liturgy: liturgyEN,
  },
} as const;

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "pt-PT",
    defaultNS,
    ns: ["common", "auth", "validation", "home", "sacraments", "admin", "parish", "liturgy"],
    
    detection: {
      // Order of detection: localStorage > browser language > default
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "preferred-language",
      caches: ["localStorage"],
    },

    interpolation: {
      escapeValue: false, // React already escapes by default
    },

    react: {
      useSuspense: false, // Disable suspense to avoid loading flicker
    },
  });

export default i18n;
