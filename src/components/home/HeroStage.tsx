import { useMemo, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react"
import { COPY, HERO_FEATURED_CODES, PROFILE } from "../../data/content"
import type { ThuyThuProject } from "../../data/content"
import type { Locale } from "../../context/language"
import { TiltFrame } from "../ui/TiltFrame"
import { ProjectThumb } from "../ui/ProjectThumb"
import { getHostLabel } from "../../utils/url"

interface HeroStageProps {
  locale: Locale
  projects: ThuyThuProject[]
}

export function HeroStage({ locale, projects }: HeroStageProps) {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const headingY = useTransform(scrollYProgress, [0, 0.7], [0, -34])
  const headingOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0.25])
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.945])
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 28])

  const featured = useMemo(() => {
    const withShots = projects.filter((p) => Boolean(p.screenshot))
    const prioritized = HERO_FEATURED_CODES.map((code) => withShots.find((p) => p.code === code)).filter(
      (p): p is ThuyThuProject => Boolean(p),
    )
    const fallback = (withShots.length > 0 ? withShots : projects).slice(0, 6)
    return prioritized.length >= 3 ? prioritized.slice(0, 6) : fallback
  }, [projects])

  const [activeIndex, setActiveIndex] = useState(0)
  const active = featured[activeIndex] ?? featured[0]
  const langQuery = locale === "vi" ? "?lang=vi" : ""
  const showcaseHref = `/showcase${langQuery}`

  return (
    <section ref={sectionRef} id="overview" className="px-4 pb-10 pt-20 sm:px-6 sm:pb-14 sm:pt-24 lg:px-8 lg:pb-20 lg:pt-28">
      <div className="mx-auto max-w-[1200px]">
        {/* Quiet centered Apple-keynote hero text */}
        <motion.div
          style={reduced ? undefined : { y: headingY, opacity: headingOpacity }}
          initial={reduced ? undefined : { opacity: 0.92, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[760px] text-center will-change-transform"
        >
          <h1 className="text-balance text-[clamp(2.6rem,6vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
            {PROFILE.name}
          </h1>
          <p className="mt-2 text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium tracking-[-0.02em] text-[#59595E]">
            {PROFILE.role[locale]}
          </p>
          <p className="mx-auto mt-4 max-w-[54ch] text-pretty text-[15px] leading-[1.6] text-[#424245] sm:mt-5 sm:text-[18px]">
            {COPY.hero.summary[locale]}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={showcaseHref}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-accent-hover"
            >
              {COPY.hero.primaryCta[locale]}
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-black/[0.14] bg-white px-6 py-3 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-black/[0.03]"
            >
              <FileDown className="h-4 w-4" strokeWidth={1.75} />
              {COPY.hero.secondaryCta[locale]}
            </a>
          </div>
        </motion.div>

        {/* Interactive Spatial Preview Stage */}
        {active && (
          <motion.div
            style={reduced ? undefined : { scale: stageScale, y: stageY }}
            className="mx-auto mt-9 max-w-[1040px] will-change-transform sm:mt-12 lg:mt-14"
          >
            <TiltFrame maxDeg={3.5}>
              <div className="overflow-hidden rounded-xl bg-white shadow-stage ring-1 ring-black/[0.08]">
                {/* Minimal macOS-inspired window bar */}
                <div className="flex h-11 items-center justify-between gap-4 border-b border-black/[0.07] bg-[#FAFAFC] px-4">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D1D1D6]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D1D1D6]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D1D1D6]" />
                  </div>

                  <div className="flex min-w-0 flex-1 items-center justify-center">
                    <span className="max-w-[340px] truncate rounded-full bg-black/[0.045] px-4 py-1 font-mono text-[11px] tabular-nums text-[#424245]">
                      {getHostLabel(active.liveUrl || active.demoUrl) || `${active.code} · ${active.name}`}
                    </span>
                  </div>

                  {active.liveUrl || active.demoUrl ? (
                    <a
                      href={active.liveUrl || active.demoUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${COPY.hero.openLive[locale]}: ${active.name}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium text-accent transition-colors duration-150 hover:bg-accent/[0.08]"
                    >
                      <span className="hidden sm:inline">{COPY.hero.openLive[locale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </a>
                  ) : (
                    <span className="w-6 shrink-0" aria-hidden="true" />
                  )}
                </div>

                {/* Live screenshot viewport */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-canvas">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.code}
                      initial={reduced ? undefined : { opacity: 0, scale: 1.015 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduced ? undefined : { opacity: 0, scale: 0.99 }}
                      transition={reduced ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <ProjectThumb project={active} locale={locale} priority />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </TiltFrame>

            {/* Interactive project dock switcher */}
            <div className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div
                role="tablist"
                aria-label="Featured projects"
                className="isolate flex flex-wrap items-center justify-center gap-1 sm:justify-start"
              >
                {featured.map((item, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors duration-150 ${
                        isActive ? "text-ink" : "text-[#59595E] hover:text-ink"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-stage-tab"
                          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 36 }}
                          className="absolute inset-0 z-0 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.06]"
                        />
                      )}
                      <span className="relative z-10">{item.name}</span>
                    </button>
                  )
                })}
              </div>

              <Link
                to={showcaseHref}
                className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
              >
                {COPY.hero.viewAll[locale]}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
            <p className="mx-auto mt-3 max-w-[34ch] text-balance text-center text-[12px] text-[#6E6E73] sm:mx-0 sm:max-w-none sm:text-left">
              {COPY.hero.stageHint[locale]}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
