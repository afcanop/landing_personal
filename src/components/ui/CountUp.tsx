"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useInView } from "@/hooks/useInView"
import { useMotionPreference } from "@/hooks/useMotionPreference"

interface CountUpProps {
  value: string
  duration?: number
  className?: string
}

export default function CountUp({ value, duration = 1300, className = "" }: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 })
  const reduced = useMotionPreference().reduced
  const started = useRef(false)

  const parsed = useMemo(() => {
    const match = value.match(/^(\D*)(\d+)(\D*)$/)
    return {
      valid: Boolean(match),
      prefix: match?.[1] ?? "",
      target: match ? Number(match[2]) : 0,
      suffix: match?.[3] ?? "",
    }
  }, [value])

  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!parsed.valid || !inView || reduced || started.current) return
    started.current = true

    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * parsed.target))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [duration, inView, parsed.target, parsed.valid, reduced])

  if (!parsed.valid) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    )
  }

  const current = reduced ? parsed.target : display

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {parsed.prefix}
        {current}
        {parsed.suffix}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  )
}
