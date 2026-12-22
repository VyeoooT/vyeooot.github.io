import { useState } from "react"
import { Check, Copy, FileDown, Mail, MapPin, Phone } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons"
import portrait640 from "../../assets/portrait-640.webp"
import portrait960 from "../../assets/portrait-960.webp"
import { COPY, PROFILE } from "../../data/content"
import type { Locale } from "../../hooks/useLanguage"

interface ProfileContactProps {
  locale: Locale
}

export function ProfileContact({ locale }: ProfileContactProps) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <section id="contact" className="px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-20">
      <div className="mx-auto max-w-[1200px]">
        <div
          data-aos="fade-up"
          className="overflow-hidden rounded-2xl bg-white shadow-tile ring-1 ring-black/[0.06]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Portrait column */}
            <div className="flex flex-col items-center justify-center bg-[#EFEFF2] p-8 sm:p-10 lg:col-span-4">
              <div className="aspect-square w-full max-w-[260px] overflow-hidden rounded-xl ring-1 ring-black/[0.08]">
                <img
                  src={portrait640}
                  srcSet={`${portrait640} 640w, ${portrait960} 960w`}
                  sizes="(min-width: 1024px) 260px, 65vw"
                  width={640}
                  height={640}
                  alt={PROFILE.name}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover saturate-[0.75] contrast-[1.03]"
                />
              </div>
              <p className="mt-4 text-center text-[13px] font-medium text-[#424245]">
                {COPY.contact.portraitCaption[locale]}
              </p>
            </div>

            {/* Direct contact column */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-8 lg:p-12">
              <div>
                <h2 className="text-[clamp(2rem,3.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
                  {COPY.contact.heading[locale]}
                </h2>
                <p className="mt-2.5 max-w-[54ch] text-[16px] leading-[1.6] text-[#424245]">
                  {COPY.contact.subheading[locale]}
                </p>

                <dl className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-lg bg-canvas p-5">
                    <dt className="flex items-center gap-2 text-[12px] font-medium text-[#59595E]">
                      <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                      {COPY.contact.emailLabel[locale]}
                    </dt>
                    <dd className="mt-1.5 flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="truncate text-[15px] font-semibold text-ink transition-colors duration-150 hover:text-accent"
                      >
                        {PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors duration-150 hover:bg-black/[0.04]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#156c4e]" strokeWidth={2} />
                            {COPY.contact.copied[locale]}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                            {COPY.contact.copyEmail[locale]}
                          </>
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="rounded-lg bg-canvas p-5">
                    <dt className="flex items-center gap-2 text-[12px] font-medium text-[#59595E]">
                      <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
                      {COPY.contact.callPhone[locale]}
                    </dt>
                    <dd className="mt-1.5 flex items-center justify-between gap-2">
                      <a
                        href={`tel:${PROFILE.phoneHref}`}
                        className="font-mono text-[15px] font-medium tabular-nums text-ink transition-colors duration-150 hover:text-accent"
                      >
                        {PROFILE.phoneDisplay}
                      </a>
                      <a
                        href={PROFILE.zaloUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors duration-150 hover:bg-black/[0.04]"
                      >
                        Zalo
                      </a>
                    </dd>
                  </div>

                  <div className="rounded-lg bg-canvas p-5 sm:col-span-2">
                    <dt className="flex items-center gap-2 text-[12px] font-medium text-[#59595E]">
                      <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                      {COPY.contact.locationLabel[locale]}
                    </dt>
                    <dd className="mt-1.5 text-[15px] font-medium text-ink">
                      {PROFILE.location[locale]}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-black/[0.08] pt-6">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-accent-hover"
                >
                  <FileDown className="h-4 w-4" strokeWidth={1.75} />
                  {COPY.contact.downloadCv[locale]}
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/[0.12] bg-white px-4 py-2.5 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-canvas"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/[0.12] bg-white px-4 py-2.5 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-canvas"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
