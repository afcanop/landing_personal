"use client"

import { useSyncExternalStore } from "react"

const STORAGE_KEY = "motion-preference"

const listeners = new Set<() => void>()
let cached: boolean | null = null

function readStored(): boolean {
  if (typeof window === "undefined") return false
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "reduced"
  } catch {
    return false
  }
}

function emit() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return
    cached = readStored()
    emit()
  }
  window.addEventListener("storage", onStorage)

  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

function getSnapshot() {
  if (cached === null) cached = readStored()
  return cached
}

function getServerSnapshot() {
  return false
}

export function getMotionReduced() {
  return getSnapshot()
}

export function setMotionReduced(reduced: boolean) {
  cached = reduced
  document.documentElement.setAttribute("data-motion", reduced ? "reduced" : "full")
  try {
    window.localStorage.setItem(STORAGE_KEY, reduced ? "reduced" : "full")
  } catch {
    // Ignore storage failures (private mode, blocked storage, etc.)
  }
  emit()
}

export function useMotionPreference() {
  const reduced = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  return {
    reduced,
    toggleMotion: () => setMotionReduced(!getSnapshot()),
  }
}
