'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from 'react'

import {
  applyTheme,
  getServerThemeSnapshot,
  getThemeSnapshot,
  parseThemeSnapshot,
  setStoredTheme,
  subscribeTheme,
} from './theme-store'
import type { ResolvedTheme, ThemePreference } from './theme-config'

export type ThemeContextValue = {
  theme: ThemePreference
  resolvedTheme: ResolvedTheme
  setTheme: (theme: ThemePreference) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  )
  const { theme, resolvedTheme } = parseThemeSnapshot(snapshot)

  useEffect(() => {
    applyTheme(theme)
  }, [theme, resolvedTheme])

  const setTheme = useCallback((next: ThemePreference) => {
    setStoredTheme(next)
  }, [])

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
