import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion"
import { ArrowUp } from "lucide-react"
import { COPY } from "../../data/content"
import type { Locale } from "../../hooks/useLanguage"
import { scrollToHash } from "../../utils/scroll"

interface BackToTopProps {
  locale: Locale
}

export function BackToTop({ locale }: BackToTopProps) {
  const [visible, setVisible] = useState(false)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        raf = 0
        setVisible(window.scrollY > 360)
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  const scrollToTop = () => {
    scrollToHash("#top", 0)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={COPY.nav.backToTop[locale]}
          title={COPY.nav.backToTop[locale]}
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
          whileTap={reduced ? undefined : { scale: 0.95 }}
          transition={reduced ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-ink shadow-[0_6px_24px_rgba(0,0,0,0.1)] ring-1 ring-black/[0.08] backdrop-blur-xl transition-colors duration-150 hover:bg-white hover:text-accent sm:bottom-7 sm:right-7"
        >
          {!reduced && (
            <svg
              aria-hidden="true"
              viewBox="0 0 44 44"
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            >
              <circle
                cx="22"
                cy="22"
                r="20.5"
                fill="none"
                stroke="rgba(0,0,0,0.06)"
                strokeWidth="1.75"
              />
              <motion.circle
                cx="22"
                cy="22"
                r="20.5"
                fill="none"
                stroke="#0071E3"
                strokeWidth="1.75"
                strokeLinecap="round"
                style={{ pathLength: smoothProgress }}
              />
            </svg>
          )}
          <ArrowUp className="relative h-4 w-4" strokeWidth={2} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
