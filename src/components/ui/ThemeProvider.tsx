"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

type Mode = "dark" | "light"

interface ThemeContextType {
  mode: Mode
  toggleMode: () => void
}

const ThemeContext = createContext<ThemeContextType>({
  mode: "dark",
  toggleMode: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}

function getInitialMode(): Mode {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("color-mode") as Mode | null
    if (saved === "dark" || saved === "light") return saved
  }
  return "dark"
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(getInitialMode)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute("data-mode", mode)
    try {
      localStorage.setItem("color-mode", mode)
    } catch {
      // Ignore storage failures (private mode, blocked storage, etc.)
    }
  }, [mode])

  const toggleMode = () => {
    // Read the DOM so rapid clicks stay in sync even before React re-renders.
    const root = document.documentElement
    const current: Mode = root.getAttribute("data-mode") === "light" ? "light" : "dark"
    const next: Mode = current === "dark" ? "light" : "dark"

    root.setAttribute("data-mode", next)
    try {
      localStorage.setItem("color-mode", next)
    } catch {
      // Ignore storage failures (private mode, blocked storage, etc.)
    }
    setMode(next)
  }

  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  )
}
