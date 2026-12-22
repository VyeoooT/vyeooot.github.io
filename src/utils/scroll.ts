let activeRaf = 0

function cancelActiveScroll() {
  if (activeRaf) {
    window.cancelAnimationFrame(activeRaf)
    activeRaf = 0
  }
  window.removeEventListener("wheel", cancelActiveScroll)
  window.removeEventListener("touchstart", cancelActiveScroll)
  window.removeEventListener("keydown", cancelActiveScroll)
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function scrollToHash(hash: string, offset = 64) {
  if (typeof window === "undefined" || !hash.startsWith("#")) return

  const targetY =
    hash === "#top"
      ? 0
      : (() => {
          const el = document.querySelector<HTMLElement>(hash)
          if (!el) return null
          return Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset)
        })()

  if (targetY === null) return

  window.history.replaceState({}, "", hash === "#top" ? window.location.pathname + window.location.search : hash)

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (prefersReduced) {
    window.scrollTo(0, targetY)
    return
  }

  cancelActiveScroll()

  const startY = window.scrollY
  const distance = targetY - startY
  if (Math.abs(distance) < 4) return

  const duration = Math.min(1800, Math.max(950, Math.abs(distance) * 0.65))
  const startTime = performance.now()

  window.addEventListener("wheel", cancelActiveScroll, { passive: true, once: true })
  window.addEventListener("touchstart", cancelActiveScroll, { passive: true, once: true })
  window.addEventListener("keydown", cancelActiveScroll, { passive: true, once: true })

  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / duration)
    const eased = easeInOutCubic(progress)
    window.scrollTo(0, startY + distance * eased)
    if (progress < 1) {
      activeRaf = window.requestAnimationFrame(step)
    } else {
      cancelActiveScroll()
    }
  }

  activeRaf = window.requestAnimationFrame(step)
}
