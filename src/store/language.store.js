import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useLanguageStore = create(
  persist(
    (set) => ({
      language: "uz",
      setLanguage: (language) => {
        if (typeof window !== "undefined") {
          window.localStorage.setItem("app-language", language);
        }
        set({ language });
      },
    }),
    {
      name: "app-language-store",
    }
  )
);
