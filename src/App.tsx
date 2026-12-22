import { useEffect, useLayoutEffect } from "react"
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom"
import AOS from "aos"
import "aos/dist/aos.css"
import { LanguageProvider } from "./context/LanguageContext"
import { useLanguage } from "./context/language"
import { HomePage } from "./pages/HomePage"
import { ShowcasePage } from "./pages/ShowcasePage"
import { ScrollProgress } from "./components/ui/ScrollProgress"
import { BackToTop } from "./components/ui/BackToTop"

/**
 * Stops SmoothScroll's bubbling window listeners when not on Home (data-smoothscroll !== "true")
 * or when scrolling inside an .overflow-y container, without disturbing React events inside #root.
 */
function SmoothScrollRouteGuard() {
  useEffect(() => {
    const guard = (event: Event) => {
      const target = event.target as HTMLElement | null
      const onHome = document.documentElement.dataset.smoothscroll === "true"
      const inExcluded = Boolean(target?.closest?.(".overflow-y"))
      if (!onHome || inExcluded) {
        event.stopPropagation()
      }
    }

    document.addEventListener("wheel", guard, { passive: true })
    document.addEventListener("keydown", guard)
    return () => {
      document.removeEventListener("wheel", guard)
      document.removeEventListener("keydown", guard)
    }
  }, [])

  return null
}

function RouteScrollManager() {
  const { pathname, hash } = useLocation()

  // Pre-position scroll instantly before HomeIntro locks body overflow so the target
  // section is already framed right underneath when the intro curtain lifts away.
  useLayoutEffect(() => {
    if (hash) {
      const target = document.querySelector<HTMLElement>(hash)
      if (target) {
        const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64)
        window.scrollTo(0, y)
        window.requestAnimationFrame(() => AOS.refreshHard())
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function AppShell() {
  const { locale } = useLanguage()

  return (
    <>
      <SmoothScrollRouteGuard />
      <RouteScrollManager />
      <ScrollProgress />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/showcase" element={<ShowcasePage />} />
        <Route path="/showcase/" element={<ShowcasePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <BackToTop locale={locale} />
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
