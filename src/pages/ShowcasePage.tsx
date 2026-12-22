import { useEffect, useMemo, useRef, useState } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  List,
  Search,
  X,
} from "lucide-react"
import rawProjects from "../data/thuyThuProjects.json"
import { COPY } from "../data/content"
import type { ProjectScope, ProjectStatus, ThuyThuProject } from "../data/content"
import { useLanguage } from "../hooks/useLanguage"
import { Header } from "../components/ui/Header"
import { Footer } from "../components/ui/Footer"
import { ShowcaseIntro } from "../components/ui/ShowcaseIntro"
import { ScrollProgress } from "../components/ui/ScrollProgress"
import { BackToTop } from "../components/ui/BackToTop"
import { ProjectThumb } from "../components/ui/ProjectThumb"
import { QuickLookSheet } from "../components/ui/QuickLookSheet"
import { FigmaIcon } from "../components/ui/BrandIcons"
import { getHostLabel } from "../utils/url"

const ALL_PROJECTS = [...(rawProjects as ThuyThuProject[])].sort((a, b) => {
  if (b.year !== a.year) return b.year - a.year
  const aHas = a.screenshot ? 1 : 0
  const bHas = b.screenshot ? 1 : 0
  if (bHas !== aHas) return bHas - aHas
  return b.index - a.index
})

const PAGE_SIZE = 12

type YearFilter = "all" | 2024 | 2025 | 2026
type ScopeFilter = "all" | ProjectScope
type StatusFilter = "all" | ProjectStatus
type ViewMode = "grid" | "list"

function readInitialYear(): YearFilter {
  const y = new URLSearchParams(window.location.search).get("year")
  if (y === "2024" || y === "2025" || y === "2026") return Number(y) as YearFilter
  return "all"
}

function readInitialPage(): number {
  const p = Number(new URLSearchParams(window.location.search).get("page"))
  return Number.isInteger(p) && p >= 1 ? p : 1
}

function buildPageNumbers(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages: (number | "ellipsis")[] = [1]
  if (current > 3) pages.push("ellipsis")
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i)
  }
  if (current < total - 2) pages.push("ellipsis")
  pages.push(total)
  return pages
}

export function ShowcasePage() {
  const { locale, setLocale } = useLanguage()
  const reduced = useReducedMotion()
  const searchRef = useRef<HTMLInputElement>(null)
  const controlsRef = useRef<HTMLDivElement>(null)

  const [year, setYear] = useState<YearFilter>(readInitialYear)
  const [scope, setScope] = useState<ScopeFilter>("all")
  const [status, setStatus] = useState<StatusFilter>("all")
  const [query, setQuery] = useState("")
  const [view, setView] = useState<ViewMode>("grid")
  const [page, setPage] = useState<number>(readInitialPage)
  const [selectedCode, setSelectedCode] = useState<string | null>(null)

  // Initialize AOS with relaxed pacing (SmoothScroll is intentionally NOT used on /showcase/)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 50,
      disable: prefersReduced,
    })
  }, [])

  // Cmd/Ctrl+K shortcut to focus search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const countsByYear = useMemo(
    () => ({
      all: ALL_PROJECTS.length,
      2026: ALL_PROJECTS.filter((p) => p.year === 2026).length,
      2025: ALL_PROJECTS.filter((p) => p.year === 2025).length,
      2024: ALL_PROJECTS.filter((p) => p.year === 2024).length,
    }),
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_PROJECTS.filter((p) => {
      if (year !== "all" && p.year !== year) return false
      if (scope !== "all" && p.scope !== scope) return false
      if (status !== "all" && p.status !== status) return false
      if (!q) return true
      const host = getHostLabel(p.liveUrl || p.demoUrl || "")
      return (
        p.name.toLowerCase().includes(q) ||
        p.rawName.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        host.toLowerCase().includes(q)
      )
    })
  }, [year, scope, status, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)

  const paginated = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return filtered.slice(start, start + PAGE_SIZE)
  }, [filtered, safePage])

  // Sync year & page to URL cleanly and refresh AOS positions
  useEffect(() => {
    const url = new URL(window.location.href)
    if (year === "all") url.searchParams.delete("year")
    else url.searchParams.set("year", String(year))
    if (safePage === 1) url.searchParams.delete("page")
    else url.searchParams.set("page", String(safePage))
    window.history.replaceState({}, "", url.toString())
    const timer = window.setTimeout(() => AOS.refreshHard(), 120)
    return () => window.clearTimeout(timer)
  }, [year, safePage, scope, status, view, query])

  const goToPage = (next: number) => {
    const clamped = Math.max(1, Math.min(totalPages, next))
    setPage(clamped)
    if (controlsRef.current) {
      const top = controlsRef.current.getBoundingClientRect().top + window.scrollY - 76
      window.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" })
    }
  }

  // Quick Look browses across the entire filtered result set (even across pages)
  const selectedIndex = useMemo(
    () => (selectedCode ? filtered.findIndex((p) => p.code === selectedCode) : -1),
    [selectedCode, filtered],
  )
  const selectedProject = selectedIndex >= 0 ? filtered[selectedIndex] : null

  const scopeLabel = (s: ProjectScope) =>
    s === "template"
      ? COPY.showcase.scopeTemplate[locale]
      : s === "homepage"
        ? COPY.showcase.scopeHomepage[locale]
        : COPY.showcase.scopeFull[locale]

  const statusLabel = (s: ProjectStatus) =>
    s === "live"
      ? COPY.showcase.statusLive[locale]
      : s === "demo"
        ? COPY.showcase.statusDemo[locale]
        : s === "figma"
          ? COPY.showcase.statusFigma[locale]
          : COPY.showcase.statusArchive[locale]

  const hasFilters = year !== "all" || scope !== "all" || status !== "all" || query.trim() !== ""
  const langQuery = locale === "vi" ? "?lang=vi" : ""

  const resetFilters = () => {
    setYear("all")
    setScope("all")
    setStatus("all")
    setQuery("")
    setPage(1)
  }

  const startNum = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1
  const endNum = Math.min(safePage * PAGE_SIZE, filtered.length)
  const pageNumbers = buildPageNumbers(safePage, totalPages)

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <ShowcaseIntro locale={locale} projects={ALL_PROJECTS} />
      <ScrollProgress />
      <Header locale={locale} onLocaleChange={setLocale} page="showcase" />

      <main id="main" className="pb-14 pt-20 sm:pb-16 sm:pt-24 lg:pb-20 lg:pt-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <a
            href={`/${langQuery}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#59595E] transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            {COPY.showcase.backHome[locale]}
          </a>

          <motion.div
            initial={reduced ? undefined : { opacity: 0.2, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-[780px]"
          >
            <h1 className="text-balance text-[clamp(2.2rem,5vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink">
              {COPY.showcase.title[locale]}
            </h1>
            <p className="mt-3 text-pretty text-[15px] leading-[1.6] text-[#424245] sm:text-[17px]">
              {COPY.showcase.subtitle[locale]}
            </p>
          </motion.div>

          {/* Filter control bar */}
          <div
            ref={controlsRef}
            className="mt-8 rounded-xl bg-white p-4 shadow-tile ring-1 ring-black/[0.06] sm:p-5"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Year segmented control */}
              <div
                role="tablist"
                aria-label="Filter by year"
                className="isolate grid w-full grid-cols-4 items-center gap-1 rounded-full bg-canvas p-1 sm:inline-flex sm:w-auto"
              >
                {(["all", 2026, 2025, 2024] as const).map((yr) => {
                  const active = year === yr
                  return (
                    <button
                      key={yr}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setYear(yr)
                        setPage(1)
                      }}
                      className={`relative whitespace-nowrap rounded-full px-2 py-1.5 text-center text-[12px] font-medium transition-colors duration-150 sm:px-3.5 sm:text-[13px] ${
                        active ? "text-ink" : "text-[#59595E] hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="showcase-year-pill"
                          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 36 }}
                          className="absolute inset-0 z-0 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                        />
                      )}
                      <span className="relative z-10 tabular-nums">
                        {yr === "all" ? COPY.showcase.yearAll[locale] : yr}
                        <span className="hidden text-[#6E6E73] sm:inline"> ({countsByYear[yr]})</span>
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Search + View switch */}
              <div className="flex flex-1 items-center justify-end gap-2.5">
                <div className="relative flex-1 lg:max-w-[300px]">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]"
                    strokeWidth={1.75}
                  />
                  <input
                    ref={searchRef}
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value)
                      setPage(1)
                    }}
                    placeholder={COPY.showcase.searchPlaceholder[locale]}
                    aria-label={COPY.showcase.searchPlaceholder[locale]}
                    className="h-10 w-full rounded-full bg-canvas pl-10 pr-9 text-[14px] text-ink placeholder:text-[#6E6E73] focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  {query && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => {
                        setQuery("")
                        setPage(1)
                      }}
                      className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#59595E] hover:bg-black/[0.08]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="View mode"
                  className="inline-flex shrink-0 items-center rounded-full bg-canvas p-1"
                >
                  <button
                    type="button"
                    aria-label={COPY.showcase.gridView[locale]}
                    aria-pressed={view === "grid"}
                    onClick={() => setView("grid")}
                    className={`rounded-full p-2 transition-colors duration-150 ${
                      view === "grid" ? "bg-white text-ink shadow-sm" : "text-[#59595E] hover:text-ink"
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    aria-label={COPY.showcase.listView[locale]}
                    aria-pressed={view === "list"}
                    onClick={() => setView("list")}
                    className={`rounded-full p-2 transition-colors duration-150 ${
                      view === "list" ? "bg-white text-ink shadow-sm" : "text-[#59595E] hover:text-ink"
                    }`}
                  >
                    <List className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>

            {/* Secondary scope & status filters */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4 text-[13px]">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <select
                    aria-label={COPY.showcase.scopeAll[locale]}
                    value={scope}
                    onChange={(e) => {
                      setScope(e.target.value as ScopeFilter)
                      setPage(1)
                    }}
                    className="h-9 appearance-none rounded-full border border-black/[0.1] bg-white pl-3.5 pr-9 text-[13px] font-medium text-ink focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="all">{COPY.showcase.scopeAll[locale]}</option>
                    <option value="full">{COPY.showcase.scopeFull[locale]}</option>
                    <option value="template">{COPY.showcase.scopeTemplate[locale]}</option>
                    <option value="homepage">{COPY.showcase.scopeHomepage[locale]}</option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#59595E]"
                  />
                </div>

                <div className="relative">
                  <select
                    aria-label={COPY.showcase.statusAll[locale]}
                    value={status}
                    onChange={(e) => {
                      setStatus(e.target.value as StatusFilter)
                      setPage(1)
                    }}
                    className="h-9 appearance-none rounded-full border border-black/[0.1] bg-white pl-3.5 pr-9 text-[13px] font-medium text-ink focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <option value="all">{COPY.showcase.statusAll[locale]}</option>
                    <option value="live">{COPY.showcase.statusLive[locale]}</option>
                    <option value="demo">{COPY.showcase.statusDemo[locale]}</option>
                    <option value="figma">{COPY.showcase.statusFigma[locale]}</option>
                    <option value="archive">{COPY.showcase.statusArchive[locale]}</option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#59595E]"
                  />
                </div>

                {hasFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-full px-3 py-1.5 text-[13px] font-medium text-accent transition-colors duration-150 hover:bg-accent/[0.08]"
                  >
                    {COPY.showcase.clearFilters[locale]}
                  </button>
                )}
              </div>

              <span className="tabular-nums text-[#59595E]">
                {filtered.length > 0 ? (
                  <>
                    {COPY.showcase.showing[locale]}{" "}
                    <strong className="font-semibold text-ink">
                      {startNum}–{endNum}
                    </strong>{" "}
                    / {filtered.length} {COPY.showcase.results[locale]}
                  </>
                ) : (
                  <>0 {COPY.showcase.results[locale]}</>
                )}
              </span>
            </div>
          </div>

          {/* Empty state or paginated gallery/list */}
          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl bg-white p-14 text-center shadow-tile ring-1 ring-black/[0.06]">
              <p className="text-[16px] text-[#424245]">{COPY.showcase.empty[locale]}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-full bg-accent px-5 py-2.5 text-[14px] font-medium text-white hover:bg-accent-hover"
              >
                {COPY.showcase.clearFilters[locale]}
              </button>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${view}-${year}-${scope}-${status}-${safePage}-${query.trim()}`}
                initial={reduced ? undefined : { opacity: 0.35, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={reduced ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                {view === "grid" ? (
                  <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {paginated.map((project, idx) => {
                      const url = project.liveUrl || project.demoUrl || project.figmaUrl
                      return (
                        <article
                          key={project.code}
                          data-aos="fade-up"
                          data-aos-delay={String((idx % 3) * 150)}
                          className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-tile ring-1 ring-black/[0.06] transition-shadow duration-200 hover:shadow-tile-hover"
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedCode(project.code)}
                            className="relative aspect-[16/10] w-full overflow-hidden bg-canvas text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                          >
                            <ProjectThumb project={project} locale={locale} priority={idx < 6} />
                          </button>

                          <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <button
                                  type="button"
                                  onClick={() => setSelectedCode(project.code)}
                                  className="block max-w-full truncate text-left text-[17px] font-semibold tracking-[-0.015em] text-ink transition-colors duration-150 hover:text-accent"
                                >
                                  {project.name}
                                </button>
                                <p className="mt-0.5 text-[13px] tabular-nums text-[#59595E]">
                                  {project.code} · {project.year} · {scopeLabel(project.scope)}
                                </p>
                              </div>
                              <span
                                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                  project.status === "live"
                                    ? "bg-[#E8F5EE] text-[#156C4E]"
                                    : project.status === "demo"
                                      ? "bg-[#EBF3FE] text-[#0055B3]"
                                      : project.status === "figma"
                                        ? "bg-[#F3EEFF] text-[#5B21B6]"
                                        : "bg-black/[0.06] text-[#59595E]"
                                }`}
                              >
                                {statusLabel(project.status)}
                              </span>
                            </div>

                            <div className="flex items-center justify-between border-t border-black/[0.06] pt-3 text-[13px]">
                              <span className="truncate text-[#59595E]">
                                {getHostLabel(project.liveUrl || project.demoUrl) ||
                                  (project.figmaUrl ? "figma.com" : COPY.showcase.noPublicLink[locale])}
                              </span>

                              {url && (
                                <a
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`${project.name} external link`}
                                  className="inline-flex shrink-0 items-center gap-1 font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
                                >
                                  {project.status === "figma" ? (
                                    <FigmaIcon className="h-3.5 w-3.5" />
                                  ) : (
                                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                                  )}
                                </a>
                              )}
                            </div>
                          </div>
                        </article>
                      )
                    })}
                  </div>
                ) : (
                  <div className="mt-8 overflow-hidden rounded-xl bg-white shadow-tile ring-1 ring-black/[0.06]">
                    <div className="divide-y divide-black/[0.07]">
                      {paginated.map((project) => {
                        const url = project.liveUrl || project.demoUrl || project.figmaUrl
                        return (
                          <div
                            key={project.code}
                            className="flex flex-col gap-3 px-5 py-4 transition-colors duration-150 hover:bg-[#FAFAFC] sm:flex-row sm:items-center sm:justify-between sm:px-6"
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedCode(project.code)}
                              className="flex min-w-0 flex-1 items-center gap-4 text-left"
                            >
                              <span className="w-14 shrink-0 font-mono text-[12px] tabular-nums text-[#59595E]">
                                {project.code}
                              </span>
                              <span className="truncate text-[15px] font-semibold text-ink hover:text-accent">
                                {project.name}
                              </span>
                              <span className="hidden shrink-0 text-[13px] tabular-nums text-[#59595E] md:inline">
                                {project.year}
                              </span>
                              <span className="hidden shrink-0 text-[13px] text-[#59595E] lg:inline">
                                {scopeLabel(project.scope)}
                              </span>
                            </button>

                            <div className="flex shrink-0 items-center gap-4 pl-[4.5rem] sm:pl-0">
                              <span className="text-[12px] font-medium text-[#59595E]">
                                {statusLabel(project.status)}
                              </span>
                              {url ? (
                                <a
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[13px] font-medium text-accent hover:text-accent-hover"
                                >
                                  {getHostLabel(url) || statusLabel(project.status)}
                                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                                </a>
                              ) : (
                                <span className="text-[13px] text-[#6E6E73]">—</span>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Pagination bar */}
          {totalPages > 1 && (
            <nav
              aria-label={COPY.showcase.pageLabel[locale]}
              className="mt-12 flex items-center justify-center gap-1.5 sm:gap-2"
            >
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => goToPage(safePage - 1)}
                aria-label={COPY.showcase.prevPage[locale]}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-tile ring-1 ring-black/[0.08] transition-colors duration-150 hover:bg-black/[0.04] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <div className="flex items-center gap-1 rounded-full bg-white p-1 shadow-tile ring-1 ring-black/[0.08]">
                {pageNumbers.map((entry, i) =>
                  entry === "ellipsis" ? (
                    <span key={`e-${i}`} className="px-2 text-[13px] text-[#6E6E73]">
                      …
                    </span>
                  ) : (
                    <button
                      key={entry}
                      type="button"
                      aria-current={entry === safePage ? "page" : undefined}
                      onClick={() => goToPage(entry)}
                      className={`h-8 min-w-[2rem] rounded-full px-2.5 text-[13px] font-medium tabular-nums transition-colors duration-150 ${
                        entry === safePage
                          ? "bg-ink text-white"
                          : "text-[#424245] hover:bg-canvas hover:text-ink"
                      }`}
                    >
                      {entry}
                    </button>
                  ),
                )}
              </div>

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => goToPage(safePage + 1)}
                aria-label={COPY.showcase.nextPage[locale]}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow-tile ring-1 ring-black/[0.08] transition-colors duration-150 hover:bg-black/[0.04] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </nav>
          )}
        </div>
      </main>

      <Footer locale={locale} page="showcase" />
      <BackToTop locale={locale} />

      <QuickLookSheet
        project={selectedProject}
        locale={locale}
        hasPrev={selectedIndex > 0}
        hasNext={selectedIndex >= 0 && selectedIndex < filtered.length - 1}
        onClose={() => setSelectedCode(null)}
        onPrev={() => selectedIndex > 0 && setSelectedCode(filtered[selectedIndex - 1].code)}
        onNext={() =>
          selectedIndex >= 0 &&
          selectedIndex < filtered.length - 1 &&
          setSelectedCode(filtered[selectedIndex + 1].code)
        }
      />
    </div>
  )
}
