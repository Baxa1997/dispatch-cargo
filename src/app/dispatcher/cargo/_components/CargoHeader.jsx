"use client";

import { Search, Globe } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";

export function CargoHeader({
  title,
  subtitle,
  searchPlaceholder,
  searchValue,
  onSearchChange,
}) {
  const { language, setLanguage, supportedLanguages } = useTranslation();

  return (
    <header className="border-b border-blue-900/10 bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-900 text-white shadow-lg">
      <div className="container mx-auto max-w-7xl px-4 py-7 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-blue-200/80">
              Sarbon · Dispatcher
            </div>
            <h1 className="mt-1 text-2xl font-semibold text-white lg:text-3xl">
              {title}
            </h1>
            <p className="mt-1 text-sm text-blue-200/80">{subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-300" />
              <input
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-lg border border-blue-800/60 bg-blue-950/40 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-blue-300/70 outline-none transition focus:border-blue-400 focus:bg-blue-950/60 focus:ring-2 focus:ring-blue-400/30"
              />
            </div>

            <div className="flex items-center gap-1 rounded-lg border border-blue-800/60 bg-blue-950/40 p-1">
              <Globe className="ml-1 h-4 w-4 text-blue-300" />
              {supportedLanguages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium uppercase tracking-wide transition ${
                    language === lang
                      ? "bg-blue-500 text-white shadow"
                      : "text-blue-200 hover:bg-blue-900/60 hover:text-white"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
