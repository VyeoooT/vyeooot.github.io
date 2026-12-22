import { useState } from "react"
import { Link } from "react-router-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react"
import { COPY, EXPERIENCE_ENTRIES } from "../../data/content"
import type { Locale } from "../../context/language"

interface ExperienceInspectorProps {
  locale: Locale
}

export function ExperienceInspector({ locale }: ExperienceInspectorProps) {
  const [selectedId, setSelectedId] = useState(EXPERIENCE_ENTRIES[0].id)
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(EXPERIENCE_ENTRIES[0].id)
  const reduced = useReducedMotion()
  const active = EXPERIENCE_ENTRIES.find((e) => e.id === selectedId) ?? EXPERIENCE_ENTRIES[0]
  const langQuery = locale === "vi" ? "?lang=vi" : ""

  return (
    <section id="experience" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div data-aos="fade-up" className="mb-7 max-w-[640px] sm:mb-9">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
            {COPY.experience.heading[locale]}
          </h2>
          <p className="mt-2 text-pretty text-[15px] leading-[1.6] text-[#424245] sm:mt-2.5 sm:text-[16px]">
            {COPY.experience.subheading[locale]}
          </p>
        </div>

        {/* Desktop Master-Detail Inspector */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="hidden overflow-hidden rounded-2xl bg-white shadow-tile ring-1 ring-black/[0.06] lg:grid lg:grid-cols-12"
        >
          <div
            role="tablist"
            aria-label={COPY.experience.heading[locale]}
            className="flex flex-col border-r border-black/[0.08] bg-[#FAFAFC] p-3 lg:col-span-5"
          >
            {EXPERIENCE_ENTRIES.map((entry) => {
              const isSelected = entry.id === selectedId
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(entry.id)}
                  className={`relative rounded-lg px-4 py-3.5 text-left transition-colors duration-150 ${
                    isSelected ? "text-ink" : "text-[#424245] hover:bg-black/[0.03] hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="exp-active-row"
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.06]"
                    />
                  )}
                  <div className="relative flex items-baseline justify-between gap-3">
                    <span className="truncate text-[15px] font-semibold tracking-[-0.01em]">
                      {entry.company}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#59595E]">
                      {entry.period}
                    </span>
                  </div>
                  <p className="relative mt-0.5 truncate text-[13px] text-[#59595E]">
                    {entry.role[locale]} · {entry.kind[locale]}
                  </p>
                </button>
              )
            })}
          </div>

          <div className="flex flex-col justify-between p-10 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                role="tabpanel"
                initial={reduced ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={reduced ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-black/[0.08] pb-5">
                  <div>
                    <h3 className="text-[28px] font-semibold tracking-[-0.025em] text-ink">
                      {active.company}
                    </h3>
                    <p className="mt-1 text-[15px] text-[#424245]">
                      {active.role[locale]} · {active.kind[locale]}
                    </p>
                  </div>
                  <span className="font-mono text-[13px] tabular-nums text-[#59595E]">{active.period}</span>
                </div>

                <ul className="mt-6 space-y-3 text-[15px] leading-[1.65] text-[#2C2C2E]">
                  {active.bullets[locale].map((line) => (
                    <li key={line} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                {active.pendingLinkNote && (
                  <p className="mt-5 text-[13px] text-[#59595E]">{active.pendingLinkNote[locale]}</p>
                )}

                <div className="mt-8 flex flex-wrap gap-2">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-canvas px-3 py-1 text-[12px] font-medium text-[#424245]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {active.liveUrl && (
                  <div className="mt-8 border-t border-black/[0.08] pt-6">
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
                    >
                      {COPY.experience.visitSite[locale]} ({active.company})
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </a>
                  </div>
                )}

                {active.hasShowcaseLink && (
                  <div className="mt-8 border-t border-black/[0.08] pt-6">
                    <Link
                      to={`/showcase${langQuery}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
                    >
                      {COPY.experience.inspectShowcase[locale]}
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / Tablet Accessible Accordion */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="divide-y divide-black/[0.08] overflow-hidden rounded-xl bg-white shadow-tile ring-1 ring-black/[0.06] lg:hidden"
        >
          {EXPERIENCE_ENTRIES.map((entry) => {
            const isOpen = mobileOpenId === entry.id
            return (
              <div key={entry.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setMobileOpenId(isOpen ? null : entry.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[16px] font-semibold tracking-[-0.01em] text-ink">
                      {entry.company}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#59595E]">
                      {entry.role[locale]} · <span className="font-mono tabular-nums">{entry.period}</span>
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#59595E] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reduced ? undefined : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={reduced ? undefined : { opacity: 0, height: 0 }}
                      transition={reduced ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5">
                        <ul className="space-y-2.5 text-[14px] leading-[1.6] text-[#2C2C2E]">
                          {entry.bullets[locale].map((line) => (
                            <li key={line} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {entry.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-canvas px-2.5 py-1 text-[12px] text-[#424245]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        {entry.liveUrl && (
                          <a
                            href={entry.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-accent"
                          >
                            {COPY.experience.visitSite[locale]}
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                          </a>
                        )}
                        {entry.hasShowcaseLink && (
                          <Link
                            to={`/showcase${langQuery}`}
                            className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-accent"
                          >
                            {COPY.experience.inspectShowcase[locale]}
                            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
