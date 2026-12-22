import { createContext, useContext } from "react"

export type Locale = "en" | "vi"

export interface LanguageContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return ctx
}
