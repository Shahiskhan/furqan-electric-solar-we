import { createContext, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import commonUr from "./locales/ur/common.json";
import homeUr from "./locales/ur/home.json";
import aboutUr from "./locales/ur/about.json";
import productsUr from "./locales/ur/products.json";
import manufacturingUr from "./locales/ur/manufacturing.json";
import contactUr from "./locales/ur/contact.json";
import businessUr from "./locales/ur/business.json";
import commonEn from "./locales/en/common.json";
import homeEn from "./locales/en/home.json";
import aboutEn from "./locales/en/about.json";
import productsEn from "./locales/en/products.json";
import manufacturingEn from "./locales/en/manufacturing.json";
import contactEn from "./locales/en/contact.json";
import businessEn from "./locales/en/business.json";

export type Language = "en" | "ur";
const dictionary = { ...commonUr, ...homeUr, ...aboutUr, ...productsUr, ...manufacturingUr, ...contactUr, ...businessUr } as Record<string, string>;
const englishDictionary = { ...commonEn, ...homeEn, ...aboutEn, ...productsEn, ...manufacturingEn, ...contactEn, ...businessEn } as Record<string, string>;
let activeLanguage: Language = "en";
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({
  language: "en",
  setLanguage: () => undefined,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const urlLanguage = new URLSearchParams(window.location.search).get("lang");
      activeLanguage = urlLanguage === "ur" || urlLanguage === "en"
        ? urlLanguage
        : localStorage.getItem("furqan-language") === "ur" ? "ur" : "en";
    } catch { activeLanguage = "en"; }
    return activeLanguage;
  });
  const setLanguage = (next: Language) => {
    activeLanguage = next;
    try { localStorage.setItem("furqan-language", next); } catch { /* storage may be unavailable */ }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
    } catch { /* URL updates may be unavailable outside a browser */ }
    setLanguageState(next);
  };
  useLayoutEffect(() => {
    activeLanguage = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ur" ? "rtl" : "ltr";
    document.documentElement.dataset.language = language;
    try { localStorage.setItem("furqan-language", language); } catch { /* storage may be unavailable */ }
  }, [language]);
  const value = useMemo(() => ({ language, setLanguage }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() { return useContext(LanguageContext); }

export function useT() {
  useLanguage();
  return t;
}

/** Looks up a complete English source string in the locale resources. */
export function t(source: string): string {
  return activeLanguage === "ur" ? dictionary[source] ?? source : englishDictionary[source] ?? source;
}
