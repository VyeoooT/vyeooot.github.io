import { motion, useReducedMotion } from "framer-motion"
import type { Locale } from "../../hooks/useLanguage"

interface LanguageSwitchProps {
  locale: Locale
  onChange: (next: Locale) => void
  idPrefix?: string
}

export function LanguageSwitch({ locale, onChange, idPrefix = "lang" }: LanguageSwitchProps) {
  const reduced = useReducedMotion()

  return (
    <div
      role="group"
      aria-label="Language"
      className="isolate relative inline-flex items-center rounded-full bg-black/[0.06] p-0.5 text-[12px] font-medium"
    >
      {(["en", "vi"] as const).map((code) => {
        const active = locale === code
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(code)}
            className={`relative rounded-full px-2.5 py-1 transition-colors duration-150 ${
              active ? "text-ink" : "text-[#59595E] hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${idPrefix}-pill`}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 36 }}
                className="absolute inset-0 z-0 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
              />
            )}
            <span className="relative z-10">{code.toUpperCase()}</span>
          </button>
        )
      })}
    </div>
  )
}
