import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import type { ThuyThuProject } from "../../data/content"
import type { Locale } from "../../hooks/useLanguage"

interface ShowcaseIntroProps {
  locale: Locale
  projects: ThuyThuProject[]
}

/**
 * Showcase subpage intro: distinct dark aperture contact-sheet reveal.
 * Fanned preview frames snap into place while the archive counter rolls 00 -> 61,
 * then parts upward via clip-path into the gallery grid. Click or press any key to skip.
 */
export function ShowcaseIntro({ locale, projects }: ShowcaseIntroProps) {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(!reduced)
  const [count, setCount] = useState(0)

  const previewShots = ["TT-61", "TT-24", "TT-28"]
    .map((code) => projects.find((p) => p.code === code && Boolean(p.screenshot))?.screenshot)
    .filter((s): s is string => Boolean(s))

  useEffect(() => {
    if (reduced) {
      setVisible(false)
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const total = projects.length
    const duration = 920
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * total))
      if (progress < 1) {
        raf = window.requestAnimationFrame(tick)
      }
    }
    raf = window.requestAnimationFrame(tick)

    const timer = window.setTimeout(() => setVisible(false), 1460)
    const skip = () => setVisible(false)
    window.addEventListener("keydown", skip, { once: true })

    return () => {
      window.cancelAnimationFrame(raf)
      window.clearTimeout(timer)
      window.removeEventListener("keydown", skip)
      document.body.style.overflow = prevOverflow
    }
  }, [reduced, projects.length])

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = ""
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label={locale === "vi" ? "Mở kho dự án Thủy Thủ Agency" : "Opening Thuy Thu Agency Archive"}
          onClick={() => setVisible(false)}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex cursor-pointer select-none flex-col items-center justify-center bg-[#141416] px-6 text-white"
        >
          {/* Fanned real screenshot deck */}
          {previewShots.length === 3 && (
            <div className="relative mb-10 h-[140px] w-[260px] sm:h-[168px] sm:w-[320px]">
              <motion.img
                src={previewShots[1]}
                alt=""
                initial={{ opacity: 0, x: 0, rotate: 0, scale: 0.86 }}
                animate={{ opacity: 0.72, x: -46, rotate: -9, scale: 0.9 }}
                transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full rounded-xl object-cover object-top ring-1 ring-white/15"
              />
              <motion.img
                src={previewShots[2]}
                alt=""
                initial={{ opacity: 0, x: 0, rotate: 0, scale: 0.86 }}
                animate={{ opacity: 0.78, x: 46, rotate: 9, scale: 0.9 }}
                transition={{ duration: 0.62, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full rounded-xl object-cover object-top ring-1 ring-white/15"
              />
              <motion.img
                src={previewShots[0]}
                alt=""
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 h-full w-full rounded-xl object-cover object-top shadow-2xl ring-1 ring-white/25"
              />
            </div>
          )}

          {/* Counter rolling 00 -> 61 */}
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[clamp(3rem,9vw,4.75rem)] font-medium leading-none tracking-[-0.04em] tabular-nums text-white">
              {String(count).padStart(2, "0")}
            </span>
            <span className="text-[16px] font-medium text-white/60 sm:text-[18px]">
              {locale === "vi" ? "dự án" : "projects"}
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 text-center text-[15px] font-medium text-white/75"
          >
            {locale === "vi" ? "Thủy Thủ Agency · 2024–2026" : "Thuy Thu Agency · 2024–2026"}
          </motion.p>

          <span className="mt-8 text-[12px] text-white/45">
            {locale === "vi" ? "Nhấn để bỏ qua" : "Click anywhere to skip"}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
