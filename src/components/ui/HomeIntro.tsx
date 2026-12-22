import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { PROFILE } from "../../data/content"
import type { Locale } from "../../context/language"

interface HomeIntroProps {
  locale: Locale
}

/**
 * Home page intro: Apple-inspired bright welcome curtain.
 * Greeting word ("Hello." / "Xin chào.") gives way to name + role hairline,
 * then lifts away smoothly into the studio canvas. Click or press any key to skip.
 */
export function HomeIntro({ locale }: HomeIntroProps) {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(!reduced)
  const [phase, setPhase] = useState<"greet" | "name">("greet")

  useEffect(() => {
    if (reduced) {
      setVisible(false)
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const finish = () => {
      setVisible(false)
    }

    const t1 = window.setTimeout(() => setPhase("name"), 560)
    const t2 = window.setTimeout(finish, 1420)

    window.addEventListener("keydown", finish, { once: true })

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.removeEventListener("keydown", finish)
      document.body.style.overflow = prevOverflow
    }
  }, [reduced])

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
          aria-label={locale === "vi" ? "Màn hình chào mừng" : "Welcome intro"}
          onClick={() => setVisible(false)}
          initial={{ opacity: 1, y: "0%" }}
          exit={{ y: "-100%", opacity: 0.96 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex cursor-pointer select-none flex-col items-center justify-center bg-[#F5F5F7] px-6 text-ink"
        >
          <div className="relative flex min-h-[120px] items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              {phase === "greet" ? (
                <motion.p
                  key="greet"
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center text-[clamp(3rem,9vw,5.5rem)] font-semibold tracking-[-0.04em] text-ink"
                >
                  {locale === "vi" ? "Xin chào." : "Hello."}
                </motion.p>
              ) : (
                <motion.div
                  key="name"
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  <p className="text-[clamp(2rem,5.5vw,3.5rem)] font-semibold tracking-[-0.035em] text-ink">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1.5 text-[15px] font-medium text-[#59595E] sm:text-[17px]">
                    {PROFILE.role[locale]}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-black/[0.08]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.32, ease: [0.22, 1, 0.36, 1] }}
              className="h-full origin-left bg-ink"
            />
          </div>

          <span className="mt-6 text-[12px] text-[#6E6E73]">
            {locale === "vi" ? "Nhấn để bỏ qua" : "Click anywhere to skip"}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
