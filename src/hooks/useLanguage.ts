import { useCallback, useEffect, useState } from "react"

export type Locale = "en" | "vi"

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

export function useLanguage() {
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
      url.searchParams.set("lang", next)
      window.history.replaceState({}, "", url.toString())
    }
  }, [])

  return { locale, setLocale }
}
