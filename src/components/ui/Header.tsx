import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowUpRight, FileDown, Menu, X } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { COPY, PROFILE } from "../../data/content"
import type { Locale } from "../../context/language"
import logo from "../../assets/logo.png"
import { scrollToHash } from "../../utils/scroll"
import { LanguageSwitch } from "./LanguageSwitch"

interface HeaderProps {
  locale: Locale
  onLocaleChange: (next: Locale) => void
  page: "home" | "showcase"
}

export function Header({ locale, onLocaleChange, page }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  const langQuery = locale === "vi" ? "?lang=vi" : ""
  const homeHref = page === "home" ? "#top" : `/${langQuery}`
  const showcaseHref = `/showcase${langQuery}`

  const navItems =
    page === "home"
      ? [
          { label: COPY.nav.overview[locale], href: "#overview" },
          { label: COPY.nav.experience[locale], href: "#experience" },
          { label: COPY.nav.skills[locale], href: "#skills" },
          { label: COPY.nav.contact[locale], href: "#contact" },
          { label: COPY.nav.showcase[locale], href: showcaseHref, highlight: true },
        ]
      : [
          { label: COPY.nav.home[locale], href: `/${langQuery}` },
          { label: COPY.nav.experience[locale], href: `/${langQuery}#experience` },
          { label: COPY.nav.contact[locale], href: `/${langQuery}#contact` },
        ]

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string, closeMobile = false) => {
    if (!href.startsWith("#")) return
    event.preventDefault()
    if (closeMobile) setMenuOpen(false)
    scrollToHash(href, 64)
  }

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-accent px-4 py-2 text-xs font-medium text-white transition-transform duration-150 focus:translate-y-0"
      >
        {COPY.nav.skip[locale]}
      </a>

      <header className="glass-nav fixed inset-x-0 top-0 z-50 h-14">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {page === "home" ? (
            <a
              href={homeHref}
              onClick={(e) => handleNavClick(e, homeHref)}
              aria-label={`${PROFILE.name} — ${COPY.nav.home[locale]}`}
              className="inline-flex items-center gap-2 whitespace-nowrap text-[15px] font-semibold tracking-[-0.02em] text-ink transition-opacity duration-150 hover:opacity-75"
            >
              <img src={logo} alt="" width={28} height={28} className="h-7 w-7 shrink-0 object-contain" />
              <span>{PROFILE.name}</span>
            </a>
          ) : (
            <Link
              to={homeHref}
              aria-label={`${PROFILE.name} — ${COPY.nav.home[locale]}`}
              className="inline-flex items-center gap-2 whitespace-nowrap text-[15px] font-semibold tracking-[-0.02em] text-ink transition-opacity duration-150 hover:opacity-75"
            >
              <img src={logo} alt="" width={28} height={28} className="h-7 w-7 shrink-0 object-contain" />
              <span>{PROFILE.name}</span>
            </Link>
          )}

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) =>
              item.href.startsWith("#") ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap text-[13px] transition-colors duration-150 ${
                    item.highlight
                      ? "font-medium text-accent hover:text-accent-hover"
                      : "text-[#424245] hover:text-ink"
                  }`}
                >
                  {item.label}
                  {item.highlight && <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />}
                </a>
              ) : (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`inline-flex items-center gap-1 whitespace-nowrap text-[13px] transition-colors duration-150 ${
                    item.highlight
                      ? "font-medium text-accent hover:text-accent-hover"
                      : "text-[#424245] hover:text-ink"
                  }`}
                >
                  {item.label}
                  {item.highlight && <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitch locale={locale} onChange={onLocaleChange} idPrefix={`header-${page}`} />

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors duration-150 hover:bg-ink/85 sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5" strokeWidth={1.75} />
              {COPY.nav.resume[locale]}
            </a>

            <button
              type="button"
              aria-label={menuOpen ? COPY.nav.closeMenu[locale] : COPY.nav.openMenu[locale]}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors duration-150 hover:bg-black/[0.06] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.18 }}
            className="fixed inset-0 z-40 bg-canvas/95 backdrop-blur-2xl pt-20 px-6 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-black/[0.08]">
              {navItems.map((item) =>
                item.href.startsWith("#") ? (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, true)}
                    className="flex items-center justify-between py-4 text-[18px] font-medium text-ink"
                  >
                    <span>{item.label}</span>
                    {item.highlight && <ArrowUpRight className="h-5 w-5 text-accent" />}
                  </a>
                ) : (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-4 text-[18px] font-medium text-ink"
                  >
                    <span>{item.label}</span>
                    {item.highlight && <ArrowUpRight className="h-5 w-5 text-accent" />}
                  </Link>
                ),
              )}
            </nav>
            <div className="mt-8">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-[15px] font-medium text-white"
              >
                <FileDown className="h-4 w-4" />
                {COPY.nav.resume[locale]}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
