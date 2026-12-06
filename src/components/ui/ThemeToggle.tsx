"use client"

import { useRef } from "react"
import { flushSync } from "react-dom"
import { getMotionReduced } from "@/hooks/useMotionPreference"
import { useTheme } from "./ThemeProvider"

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> }
}

export default function ThemeToggle() {
  const { mode, toggleMode } = useTheme()
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleToggle = () => {
    const root = document.documentElement
    const doc = document as ViewTransitionDocument
    const reduced = getMotionReduced()

    if (reduced || typeof doc.startViewTransition !== "function") {
      if (!reduced) {
        root.classList.add("theme-fade")
        window.setTimeout(() => root.classList.remove("theme-fade"), 460)
      }
      toggleMode()
      return
    }

    const rect = buttonRef.current?.getBoundingClientRect()
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    root.style.setProperty("--theme-x", `${x}px`)
    root.style.setProperty("--theme-y", `${y}px`)
    root.style.setProperty("--theme-r", `${radius}px`)

    const transition = doc.startViewTransition(() => {
      flushSync(() => toggleMode())
    })

    transition.finished.finally(() => {
      root.style.removeProperty("--theme-x")
      root.style.removeProperty("--theme-y")
      root.style.removeProperty("--theme-r")
    })
  }

  return (
    <button
      ref={buttonRef}
      onClick={handleToggle}
      aria-label={mode === "dark" ? "Modo claro" : "Modo oscuro"}
      className="fixed bottom-8 left-8 z-40 w-10 h-10 rounded-full bg-bg-darker/80 backdrop-blur-xl border border-accent/10 flex items-center justify-center text-sm transition-all duration-300 hover:scale-110 shadow-lg"
    >
      {mode === "dark" ? (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-accent">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-accent">
          <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      )}
    </button>
  )
}
