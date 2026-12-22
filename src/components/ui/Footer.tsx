import { Link } from "react-router-dom"
import { COPY, PROFILE } from "../../data/content"
import type { Locale } from "../../context/language"
import { scrollToHash } from "../../utils/scroll"

interface FooterProps {
  locale: Locale
  page: "home" | "showcase"
}

export function Footer({ locale, page }: FooterProps) {
  const langQuery = locale === "vi" ? "?lang=vi" : ""

  return (
    <footer className="border-t border-black/[0.08] bg-canvas">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-6 text-[13px] text-[#59595E] sm:flex-row sm:items-center sm:px-6 sm:py-7 lg:px-8">
        <div>
          <p className="font-medium text-ink">© 2026 {PROFILE.name}</p>
          <p className="mt-0.5 text-[12px]">{COPY.contact.footerNote[locale]}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
          <Link to={`/${langQuery}`} className="transition-colors duration-150 hover:text-ink">
            {COPY.nav.home[locale]}
          </Link>
          {page === "showcase" ? (
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash("#top", 0)
              }}
              className="transition-colors duration-150 hover:text-ink"
            >
              {COPY.nav.showcase[locale]}
            </a>
          ) : (
            <Link to={`/showcase${langQuery}`} className="transition-colors duration-150 hover:text-ink">
              {COPY.nav.showcase[locale]}
            </Link>
          )}
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-ink"
          >
            {COPY.nav.resume[locale]}
          </a>
          <a href={`mailto:${PROFILE.email}`} className="transition-colors duration-150 hover:text-ink">
            {PROFILE.email}
          </a>
        </nav>
      </div>
    </footer>
  )
}
