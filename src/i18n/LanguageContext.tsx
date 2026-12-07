import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { english } from "./translations";
import { languageStorageKey, resolveLanguage, type Language } from "./language";

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
} | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try { return resolveLanguage(localStorage.getItem(languageStorageKey)); }
    catch { return "pt"; }
  });

  useEffect(() => {
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.title = language === "pt"
      ? "DJ Marcus Guedes | Rádio & Club DJ Profissional"
      : "DJ Marcus Guedes | Professional Radio & Club DJ";
    try { localStorage.setItem(languageStorageKey, language); } catch { /* Storage can be unavailable. */ }
  }, [language]);

  const t = (text: string) => language === "en" ? english[text] ?? text : text;
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
