"use client";

import { useCallback } from "react";
import { useLanguageStore } from "@/store/language.store";
import { translations, supportedLanguages } from "./translations";

export function useTranslation() {
  const language = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);

  const t = useCallback(
    (key) => translations[language]?.[key] ?? translations.uz[key] ?? key,
    [language]
  );

  return { t, language, setLanguage, supportedLanguages };
}
