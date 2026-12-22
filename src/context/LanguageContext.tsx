import type { ReactNode } from "react"
import { useCallback, useEffect, useState } from "react"
import { LanguageContext } from "./language"
import type { Locale } from "./language"

const STORAGE_KEY = "tvl_locale"

function readInitialLocale(): Locale {
  if (typeof window === "undefined") return "en"
  const param = new URLSearchParams(window.location.search).get("lang")
  if (param === "vi" || param === "en") return param
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === "vi" || saved === "en") return saved
  } catch {
    // ignore storage errors
  }
  return "en"
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // ignore storage errors
    }
  }, [locale])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href)
      if (next === "en") {
        url.searchParams.delete("lang")
      } else {
        url.searchParams.set("lang", next)
      }
      window.history.replaceState({}, "", url.pathname + url.search + url.hash)
    }
  }, [])

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  )
}
