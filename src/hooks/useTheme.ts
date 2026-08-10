import { useEffect, useState } from 'react'
import { readJson, writeJson } from '../lib/storage'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'weather-app:theme'

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

function readStoredTheme(): Theme | null {
  const stored = readJson<Theme | null>(STORAGE_KEY, null)
  return stored === 'light' || stored === 'dark' ? stored : null
}

function getInitialTheme(): Theme {
  return (
    readStoredTheme() ??
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  )
}

// Applied at import time, before React's first paint, so the stored theme never flashes.
const initialTheme = getInitialTheme()
applyTheme(initialTheme)

/** Drives the `.dark` class that every theme token in index.css keys off. */
function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [hasChosen, setHasChosen] = useState(() => readStoredTheme() !== null)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  // Reading the media query once would only follow the OS at load. Until the visitor picks a
  // side, keep following it as it switches — macOS flips at sunset while the tab is still open.
  useEffect(() => {
    if (hasChosen) return

    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const follow = (event: MediaQueryListEvent) => setTheme(event.matches ? 'dark' : 'light')

    query.addEventListener('change', follow)
    return () => query.removeEventListener('change', follow)
  }, [hasChosen])

  // Only an explicit choice is stored: persisting the system preference on first load would
  // pin it, and the app would stop following the OS when it later switches.
  const toggleTheme = () => {
    setHasChosen(true)
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark'
      writeJson(STORAGE_KEY, next)
      return next
    })
  }

  return { theme, toggleTheme }
}

export default useTheme
