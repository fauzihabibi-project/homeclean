"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Language = "en" | "id";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (english: string, indonesian: string) => string;
};

const STORAGE_KEY = "topclean-language";
const LANGUAGE_EVENT = "topclean-language-change";
const LanguageContext = createContext<LanguageContextValue | null>(null);

function readLanguage(): Language {
  if (typeof window === "undefined") return "en";

  const cookieLanguage = document.cookie.match(/(?:^|; )topclean-language=(en|id)(?:;|$)/)?.[1];
  if (cookieLanguage === "en" || cookieLanguage === "id") return cookieLanguage;

  return window.localStorage.getItem(STORAGE_KEY) === "id" ? "id" : "en";
}

function subscribeToLanguageChanges(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(LANGUAGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(LANGUAGE_EVENT, onChange);
  };
}

function saveLanguage(language: Language) {
  window.localStorage.setItem(STORAGE_KEY, language);
  document.cookie = `${STORAGE_KEY}=${language}; path=/; max-age=31536000; samesite=lax`;
  window.dispatchEvent(new Event(LANGUAGE_EVENT));
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(subscribeToLanguageChanges, readLanguage, (): Language => "en");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value: LanguageContextValue = {
    language,
    setLanguage: saveLanguage,
    toggleLanguage: () => saveLanguage(language === "en" ? "id" : "en"),
    t: (english, indonesian) => language === "en" ? english : indonesian,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
