import { useEffect, useState } from "react";
import { contentByLanguage } from "@/data/content";
import { LanguageContext } from "./language";

const storageKey = "otas-language";

function readLanguage() {
  try {
    return localStorage.getItem(storageKey) === "my" ? "my" : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(readLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // The current language still works when storage is unavailable.
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, content: contentByLanguage[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}
