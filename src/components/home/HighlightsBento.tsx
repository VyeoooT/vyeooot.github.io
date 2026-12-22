import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react"
import { COPY, FREELANCE_HIGHLIGHTS, PROFILE } from "../../data/content"
import type { ThuyThuProject } from "../../data/content"
import type { Locale } from "../../context/language"
import { ProjectThumb } from "../ui/ProjectThumb"
import { CountUpNumber } from "../ui/CountUpNumber"

interface HighlightsBentoProps {
  locale: Locale
  projects: ThuyThuProject[]
}

export function HighlightsBento({ locale, projects }: HighlightsBentoProps) {
  const langQuery = locale === "vi" ? "?lang=vi" : ""
  const liveCount = projects.filter((p) => p.status === "live").length
  const count2024 = projects.filter((p) => p.year === 2024).length
  const count2025 = projects.filter((p) => p.year === 2025).length
  const count2026 = projects.filter((p) => p.year === 2026).length
  const experienceNumber = Number.parseInt(PROFILE.experienceYears, 10) || 3

  const previewCodes = ["TT-61", "TT-24", "TT-28"]
  const preferred = previewCodes
    .map((code) => projects.find((p) => p.code === code && Boolean(p.screenshot)))
    .filter((p): p is ThuyThuProject => Boolean(p))
  const fallbackStrip = preferred.length >= 3 ? preferred : projects.filter((p) => Boolean(p.screenshot)).slice(0, 3)

  return (
    <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div
          data-aos="fade-up"
          className="mb-7 flex flex-col justify-between gap-3 sm:mb-9 sm:flex-row sm:items-end sm:gap-4"
        >
          <h2 className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
            {COPY.highlights.heading[locale]}
          </h2>
          <Link
            to={`/showcase${langQuery}`}
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent transition-colors duration-150 hover:text-accent-hover"
          >
            {COPY.highlights.archiveCta[locale]}
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="space-y-5">
          {/* Row 1: Full-width Thuy Thu 61-project archive */}
          <div data-aos="fade-up">
            <Link
              to={`/showcase${langQuery}`}
              className="group grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl bg-white p-5 shadow-tile ring-1 ring-black/[0.06] transition-shadow duration-200 hover:shadow-tile-hover sm:p-6 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[24px] font-semibold tracking-[-0.025em] text-ink sm:text-[26px]">
                    {COPY.highlights.archiveTitle[locale]}
                  </h3>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-canvas text-ink transition-colors duration-150 group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#424245] sm:text-[15px]">
                  {COPY.highlights.archiveBody[locale]}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-black/[0.07] pt-4 text-[13px] tabular-nums text-[#59595E]">
                  <span>
                    <strong className="font-semibold text-ink">{count2026}</strong> · 2026
                  </span>
                  <span>
                    <strong className="font-semibold text-ink">{count2025}</strong> · 2025
                  </span>
                  <span>
                    <strong className="font-semibold text-ink">{count2024}</strong> · 2024
                  </span>
                  <span>
                    <strong className="font-semibold text-ink">{liveCount}</strong> ·{" "}
                    {COPY.showcase.statusLive[locale]}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-2.5 lg:col-span-7">
                {fallbackStrip[0] && (
                  <div className="col-span-12 overflow-hidden rounded-lg bg-canvas ring-1 ring-black/[0.06] sm:col-span-7">
                    <div className="aspect-[16/10] h-full w-full overflow-hidden sm:aspect-auto">
                      <ProjectThumb project={fallbackStrip[0]} locale={locale} />
                    </div>
                  </div>
                )}
                <div className="col-span-12 grid grid-cols-2 gap-2.5 sm:col-span-5 sm:grid-cols-1">
                  {fallbackStrip.slice(1, 3).map((proj) => (
                    <div
                      key={proj.code}
                      className="aspect-[16/9] overflow-hidden rounded-lg bg-canvas ring-1 ring-black/[0.06]"
                    >
                      <ProjectThumb project={proj} locale={locale} />
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          </div>

          {/* Row 2: Freelance Next.js builds — image on top, content below, compact frame padding */}
          <div
            data-aos="fade-up"
            data-aos-delay="80"
            className="rounded-2xl bg-white p-4 shadow-tile ring-1 ring-black/[0.06] sm:p-5"
          >
            <div className="mb-4 flex flex-col justify-between gap-1 px-1 lg:flex-row lg:items-end lg:gap-6">
              <h3 className="shrink-0 text-[22px] font-semibold tracking-[-0.025em] text-ink sm:text-[24px]">
                {COPY.highlights.freelanceTitle[locale]}
              </h3>
              <p className="text-pretty text-[13px] text-[#59595E] lg:text-right">
                {COPY.highlights.freelanceSub[locale]}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {FREELANCE_HIGHLIGHTS.map((item, idx) => (
                <article
                  key={item.id}
                  data-aos="fade-up"
                  data-aos-delay={String(100 + idx * 90)}
                  className="flex flex-col overflow-hidden rounded-xl bg-canvas/70 ring-1 ring-black/[0.06]"
                >
                  {/* Image on top */}
                  {item.screenshot && item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block aspect-[16/10] w-full overflow-hidden bg-canvas"
                    >
                      <img
                        src={item.screenshot}
                        alt={`${item.title} homepage preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                      />
                    </a>
                  ) : (
                    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1A1C21] via-[#22252C] to-[#15171B] p-5 text-white">
                      <div className="flex items-center justify-between text-white/55">
                        <span className="font-mono text-[11px] tabular-nums">{item.period}</span>
                        <Layers className="h-4 w-4" strokeWidth={1.6} />
                      </div>
                      <div>
                        <p className="text-[24px] font-semibold tracking-[-0.03em] text-white">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[12px] text-white/65">
                          {item.stack.slice(0, 3).join(" · ")}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Content below with compact padding */}
                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-w-0 items-center gap-1 text-[16px] font-semibold tracking-[-0.015em] text-ink transition-colors duration-150 hover:text-accent"
                          >
                            <span className="truncate">{item.title}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.75} />
                          </a>
                        ) : (
                          <span className="truncate text-[16px] font-semibold tracking-[-0.015em] text-ink">
                            {item.title}
                          </span>
                        )}

                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 rounded-full bg-[#E8F5EE] px-2 py-0.5 text-[11px] font-medium text-[#156C4E]"
                          >
                            {item.status[locale]}
                          </a>
                        ) : (
                          <span className="shrink-0 rounded-full bg-black/[0.06] px-2 py-0.5 text-[11px] font-medium text-[#424245]">
                            {item.status[locale]}
                          </span>
                        )}
                      </div>

                      <p className="mt-1 font-mono text-[11px] tabular-nums text-[#59595E]">
                        {item.router} · {item.period}
                      </p>
                      <p className="mt-2 text-pretty text-[13px] leading-[1.5] text-[#424245]">
                        {item.summary[locale]}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Row 3: CountUp.js 4-stat summary strip */}
          <dl
            data-aos="fade-up"
            data-aos-delay="120"
            className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-black/[0.07] ring-1 ring-black/[0.06] sm:grid-cols-4"
          >
            <div className="bg-white px-5 py-5 sm:px-6">
              <dt className="text-[13px] text-[#59595E]">{COPY.highlights.metricsYearsLabel[locale]}</dt>
              <dd className="mt-1 text-[34px] font-semibold tracking-[-0.03em] text-ink">
                <CountUpNumber end={experienceNumber} suffix="+" duration={1.8} />
              </dd>
            </div>
            <div className="bg-white px-5 py-5 sm:px-6">
              <dt className="text-[13px] text-[#59595E]">{COPY.highlights.metricsSitesLabel[locale]}</dt>
              <dd className="mt-1 text-[34px] font-semibold tracking-[-0.03em] text-ink">
                <CountUpNumber end={projects.length} duration={2.4} />
              </dd>
            </div>
            <div className="bg-white px-5 py-5 sm:px-6">
              <dt className="text-[13px] text-[#59595E]">{COPY.highlights.metricsLiveLabel[locale]}</dt>
              <dd className="mt-1 text-[34px] font-semibold tracking-[-0.03em] text-ink">
                <CountUpNumber end={liveCount} duration={2.2} />
              </dd>
            </div>
            <div className="bg-white px-5 py-5 sm:px-6">
              <dt className="text-[13px] text-[#59595E]">{COPY.highlights.metricsRolesLabel[locale]}</dt>
              <dd className="mt-1 text-[34px] font-semibold tracking-[-0.03em] text-ink">
                <CountUpNumber end={7} duration={1.6} />
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
