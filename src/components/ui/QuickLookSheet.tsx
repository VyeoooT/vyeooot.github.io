import { useEffect, useRef } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowLeft, ArrowRight, ExternalLink, X } from "lucide-react"
import { FigmaIcon } from "./BrandIcons"
import { COPY } from "../../data/content"
import type { ThuyThuProject } from "../../data/content"
import type { Locale } from "../../hooks/useLanguage"
import { ProjectThumb } from "./ProjectThumb"
import { getHostLabel } from "../../utils/url"

interface QuickLookSheetProps {
  project: ThuyThuProject | null
  locale: Locale
  hasPrev: boolean
  hasNext: boolean
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function QuickLookSheet({
  project,
  locale,
  hasPrev,
  hasNext,
  onClose,
  onPrev,
  onNext,
}: QuickLookSheetProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft" && hasPrev) onPrev()
      if (e.key === "ArrowRight" && hasNext) onNext()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [project, hasPrev, hasNext, onClose, onPrev, onNext])

  const scopeLabel = (scope: ThuyThuProject["scope"]) => {
    if (scope === "template") return COPY.showcase.scopeTemplate[locale]
    if (scope === "homepage") return COPY.showcase.scopeHomepage[locale]
    return COPY.showcase.scopeFull[locale]
  }

  const statusLabel = (status: ThuyThuProject["status"]) => {
    if (status === "live") return COPY.showcase.statusLive[locale]
    if (status === "demo") return COPY.showcase.statusDemo[locale]
    if (status === "figma") return COPY.showcase.statusFigma[locale]
    return COPY.showcase.statusArchive[locale]
  }

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quicklook-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.97, y: 8 }}
            transition={reduced ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-[960px] flex-col overflow-hidden rounded-2xl bg-white shadow-sheet ring-1 ring-black/[0.08]"
          >
            {/* Window header */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-black/[0.08] px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="shrink-0 font-mono text-[12px] tabular-nums text-[#59595E]">
                  {project.code}
                </span>
                <span className="truncate text-[14px] font-medium text-ink">
                  {getHostLabel(project.liveUrl || project.demoUrl || project.figmaUrl) || project.name}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={!hasPrev}
                  aria-label={COPY.showcase.previous[locale]}
                  onClick={onPrev}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors duration-150 hover:bg-black/[0.06] disabled:opacity-30"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  disabled={!hasNext}
                  aria-label={COPY.showcase.next[locale]}
                  onClick={onNext}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors duration-150 hover:bg-black/[0.06] disabled:opacity-30"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label={COPY.showcase.close[locale]}
                  onClick={onClose}
                  className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.06] text-ink transition-colors duration-150 hover:bg-black/[0.12]"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Screenshot area */}
            <div className="relative min-h-[220px] flex-1 overflow-hidden bg-canvas">
              <div className="aspect-[16/10] max-h-[62vh] w-full overflow-hidden">
                <ProjectThumb project={project} locale={locale} priority />
              </div>
            </div>

            {/* Metadata bar */}
            <div className="flex shrink-0 flex-col justify-between gap-4 border-t border-black/[0.08] p-5 sm:flex-row sm:items-end sm:p-6">
              <div className="min-w-0">
                <h2
                  id="quicklook-title"
                  className="text-[22px] font-semibold tracking-[-0.02em] text-ink sm:text-[26px]"
                >
                  {project.name}
                </h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#59595E]">
                  <span className="tabular-nums">{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{scopeLabel(project.scope)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{statusLabel(project.status)}</span>
                  {project.extraTag && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{project.extraTag}</span>
                    </>
                  )}
                </div>
                {project.note && (
                  <p className="mt-2 text-[13px] text-[#59595E]">
                    {COPY.showcase.rawNoteLabel[locale]}: {project.note}
                  </p>
                )}
                <p className="mt-2 hidden text-[12px] text-[#6E6E73] sm:block">
                  {COPY.showcase.keyboardHint[locale]}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-accent-hover"
                  >
                    {COPY.showcase.openLive[locale]}
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.12] bg-white px-4 py-2 text-[13px] font-medium text-ink transition-colors duration-150 hover:bg-canvas"
                  >
                    {COPY.showcase.openDemo[locale]}
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                )}
                {project.figmaUrl && (
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.12] bg-white px-4 py-2 text-[13px] font-medium text-ink transition-colors duration-150 hover:bg-canvas"
                  >
                    <FigmaIcon className="h-3.5 w-3.5" />
                    {COPY.showcase.openFigma[locale]}
                  </a>
                )}
                {!project.liveUrl && !project.demoUrl && !project.figmaUrl && (
                  <span className="rounded-full bg-canvas px-4 py-2 text-[13px] text-[#59595E]">
                    {COPY.showcase.noPublicLink[locale]}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
