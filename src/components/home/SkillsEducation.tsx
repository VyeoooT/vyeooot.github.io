import { GraduationCap } from "lucide-react"
import { COPY, SKILL_GROUPS } from "../../data/content"
import type { Locale } from "../../hooks/useLanguage"

interface SkillsEducationProps {
  locale: Locale
}

export function SkillsEducation({ locale }: SkillsEducationProps) {
  return (
    <section id="skills" className="px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div data-aos="fade-up" className="mb-7 max-w-[640px] sm:mb-9">
          <h2 className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
            {COPY.skills.heading[locale]}
          </h2>
          <p className="mt-2 text-pretty text-[15px] leading-[1.6] text-[#424245] sm:mt-2.5 sm:text-[16px]">
            {COPY.skills.subheading[locale]}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Structured skills ledger */}
          <div
            data-aos="fade-up"
            data-aos-delay="60"
            className="divide-y divide-black/[0.08] overflow-hidden rounded-2xl bg-white shadow-tile ring-1 ring-black/[0.06] lg:col-span-8"
          >
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"
              >
                <span className="w-36 shrink-0 text-[14px] font-medium text-[#59595E]">
                  {group.label[locale]}
                </span>
                <div className="flex flex-1 flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="whitespace-nowrap rounded-full bg-canvas px-3 py-1.5 text-[13px] font-medium text-ink"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education tile — strictly UIT, no GPA/years per user instruction */}
          <div
            data-aos="fade-up"
            data-aos-delay="140"
            className="flex h-full flex-col justify-between rounded-2xl bg-white p-7 shadow-tile ring-1 ring-black/[0.06] sm:p-8 lg:col-span-4"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-canvas text-ink">
              <GraduationCap className="h-5 w-5" strokeWidth={1.6} />
            </div>

            <div className="mt-10">
              <p className="text-[13px] font-medium text-[#59595E]">
                {COPY.skills.educationLabel[locale]}
              </p>
              <h3 className="mt-1.5 text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-ink">
                {COPY.skills.school}
              </h3>
              <p className="mt-2 text-[15px] text-[#424245]">{COPY.skills.program[locale]}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
