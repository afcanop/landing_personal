"use client"

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react"
import { useMotionPreference } from "@/hooks/useMotionPreference"

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

const RESET = {
  "--tilt-x": "0deg",
  "--tilt-y": "0deg",
  "--spot-x": "50%",
  "--spot-y": "50%",
} as const

export default function TiltCard({ children, className = "", maxTilt = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const frame = useRef<number | null>(null)
  const reduced = useMotionPreference().reduced

  useEffect(() => {
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse") return

    const el = ref.current
    if (!el) return

    el.setAttribute("data-tilting", "true")
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height

    if (frame.current !== null) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--tilt-x", `${((0.5 - y) * maxTilt * 2).toFixed(2)}deg`)
      el.style.setProperty("--tilt-y", `${((x - 0.5) * maxTilt * 2).toFixed(2)}deg`)
      el.style.setProperty("--spot-x", `${(x * 100).toFixed(1)}%`)
      el.style.setProperty("--spot-y", `${(y * 100).toFixed(1)}%`)
    })
  }

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reduced) return
    ref.current?.setAttribute("data-tilting", "true")
  }

  const handlePointerLeave = () => {
    const el = ref.current
    if (!el) return

    if (frame.current !== null) cancelAnimationFrame(frame.current)
    el.removeAttribute("data-tilting")
    for (const [key, value] of Object.entries(RESET)) {
      el.style.setProperty(key, value)
    }
  }

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  )
}
