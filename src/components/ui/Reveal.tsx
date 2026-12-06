"use client"

import type { CSSProperties, ReactNode } from "react"
import { useInView } from "@/hooks/useInView"
import { useMotionPreference } from "@/hooks/useMotionPreference"

type Direction = "up" | "down" | "left" | "right" | "scale" | "none"

interface RevealProps {
  children: ReactNode
  className?: string
  direction?: Direction
  distance?: number
  delay?: number
  duration?: number
  threshold?: number
  once?: boolean
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)"

function hiddenTransform(direction: Direction, distance: number) {
  switch (direction) {
    case "down":
      return `translate3d(0, -${distance}px, 0)`
    case "left":
      return `translate3d(-${distance}px, 0, 0)`
    case "right":
      return `translate3d(${distance}px, 0, 0)`
    case "scale":
      return "scale(0.94)"
    case "none":
      return "none"
    default:
      return `translate3d(0, ${distance}px, 0)`
  }
}

export default function Reveal({
  children,
  className = "",
  direction = "up",
  distance = 32,
  delay = 0,
  duration = 700,
  threshold = 0.15,
  once = true,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold, once })
  const reduced = useMotionPreference().reduced
  const visible = inView || reduced

  const style: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : hiddenTransform(direction, distance),
    transition: reduced
      ? "none"
      : `opacity ${duration}ms ${EASE} ${delay}ms, transform ${duration}ms ${EASE} ${delay}ms`,
    willChange: visible ? undefined : "opacity, transform",
  }

  return (
    <div ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </div>
  )
}
