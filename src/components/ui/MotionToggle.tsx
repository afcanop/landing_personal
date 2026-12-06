"use client"

import { useEffect } from "react"
import { useMotionPreference } from "@/hooks/useMotionPreference"

export default function MotionToggle() {
  const { reduced, toggleMotion } = useMotionPreference()

  useEffect(() => {
    document.documentElement.setAttribute("data-motion", reduced ? "reduced" : "full")
  }, [reduced])

  return (
    <button
      type="button"
      onClick={toggleMotion}
      aria-pressed={reduced}
      title={reduced ? "Volver a mostrar las animaciones" : "Desactivar las animaciones"}
      className="group mt-3 inline-flex items-center gap-2 rounded-full border border-accent/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-text-tertiary transition-colors duration-300 hover:border-accent/40 hover:text-accent"
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full bg-current ${reduced ? "opacity-40" : "animate-pulse"}`}
      />
      {reduced ? "Activar animaciones" : "Desactivar animaciones"}
    </button>
  )
}
