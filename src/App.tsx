import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import SmoothScroll from "smoothscroll-for-websites"
import rawProjects from "./data/thuyThuProjects.json"
import type { ThuyThuProject } from "./data/content"
import { useLanguage } from "./hooks/useLanguage"
import { Header } from "./components/ui/Header"
import { Footer } from "./components/ui/Footer"
import { HomeIntro } from "./components/ui/HomeIntro"
import { ScrollProgress } from "./components/ui/ScrollProgress"
import { BackToTop } from "./components/ui/BackToTop"
import { HeroStage } from "./components/home/HeroStage"
import { HighlightsBento } from "./components/home/HighlightsBento"
import { ExperienceInspector } from "./components/home/ExperienceInspector"
import { SkillsEducation } from "./components/home/SkillsEducation"
import { ProfileContact } from "./components/home/ProfileContact"

const projects = rawProjects as ThuyThuProject[]

function App() {
  const { locale, setLocale } = useLanguage()

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    AOS.init({
      duration: 950,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      disable: prefersReduced,
    })

    if (!prefersReduced) {
      document.documentElement.dataset.smoothscroll = "true"
      SmoothScroll({
        animationTime: 900,
        stepSize: 80,
        accelerationDelta: 30,
        accelerationMax: 2.5,
        keyboardSupport: true,
        arrowScroll: 40,
        pulseAlgorithm: true,
        pulseScale: 5,
        pulseNormalize: 1,
        touchpadSupport: true,
        fixedBackground: true,
        excluded: ".overflow-y",
      })
    }

    return () => {
      delete document.documentElement.dataset.smoothscroll
      if (typeof SmoothScroll.destroy === "function") {
        SmoothScroll.destroy()
      }
    }
  }, [])

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <HomeIntro locale={locale} />
      <ScrollProgress />
      <Header locale={locale} onLocaleChange={setLocale} page="home" />
      <main id="main">
        <HeroStage locale={locale} projects={projects} />
        <HighlightsBento locale={locale} projects={projects} />
        <ExperienceInspector locale={locale} />
        <SkillsEducation locale={locale} />
        <ProfileContact locale={locale} />
      </main>
      <Footer locale={locale} page="home" />
      <BackToTop locale={locale} />
    </div>
  )
}

export default App
