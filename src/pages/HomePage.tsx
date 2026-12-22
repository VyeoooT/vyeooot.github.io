import { useEffect } from "react"
import AOS from "aos"
import SmoothScroll from "smoothscroll-for-websites"
import rawProjects from "../data/thuyThuProjects.json"
import type { ThuyThuProject } from "../data/content"
import { useLanguage } from "../context/language"
import { Header } from "../components/ui/Header"
import { Footer } from "../components/ui/Footer"
import { HomeIntro } from "../components/ui/HomeIntro"
import { HeroStage } from "../components/home/HeroStage"
import { HighlightsBento } from "../components/home/HighlightsBento"
import { ExperienceInspector } from "../components/home/ExperienceInspector"
import { SkillsEducation } from "../components/home/SkillsEducation"
import { ProfileContact } from "../components/home/ProfileContact"

const projects = rawProjects as ThuyThuProject[]

let smoothScrollConfigured = false

export function HomePage() {
  const { locale, setLocale } = useLanguage()

  useEffect(() => {
    document.title = "Truong Vu Linh — Frontend Developer"
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    AOS.init({
      duration: 950,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      disable: prefersReduced,
    })
    AOS.refreshHard()

    if (!prefersReduced) {
      document.documentElement.dataset.smoothscroll = "true"
      if (!smoothScrollConfigured) {
        smoothScrollConfigured = true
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
    }

    return () => {
      delete document.documentElement.dataset.smoothscroll
    }
  }, [])

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <HomeIntro locale={locale} />
      <Header locale={locale} onLocaleChange={setLocale} page="home" />
      <main id="main">
        <HeroStage locale={locale} projects={projects} />
        <HighlightsBento locale={locale} projects={projects} />
        <ExperienceInspector locale={locale} />
        <SkillsEducation locale={locale} />
        <ProfileContact locale={locale} />
      </main>
      <Footer locale={locale} page="home" />
    </div>
  )
}
