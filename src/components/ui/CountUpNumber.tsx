import { useEffect, useRef } from "react"
import { CountUp } from "countup.js"

interface CountUpNumberProps {
  end: number
  suffix?: string
  duration?: number
  className?: string
}

export function CountUpNumber({
  end,
  suffix = "",
  duration = 2.2,
  className = "",
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      el.textContent = `${end}${suffix}`
      return
    }

    const instance = new CountUp(el, end, {
      startVal: 0,
      duration,
      suffix,
      useEasing: true,
      useGrouping: true,
      autoAnimate: true,
      autoAnimateOnce: true,
      autoAnimateDelay: 120,
    })

    if (instance.error) {
      el.textContent = `${end}${suffix}`
    }
  }, [end, suffix, duration])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {end}
      {suffix}
    </span>
  )
}
