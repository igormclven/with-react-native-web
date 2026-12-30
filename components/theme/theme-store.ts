import {
  THEME_STORAGE_KEY,
  type ResolvedTheme,
  type ThemePreference,
} from './theme-config'

const listeners = new Set<() => void>()

function isPreference(value: string | null): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function getStoredTheme(): ThemePreference {
  if (typeof window === 'undefined') return 'system'
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  return isPreference(stored) ? stored : 'system'
}

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export function applyTheme(preference: ThemePreference): ResolvedTheme {
  const resolved: ResolvedTheme =
    preference === 'system' ? getSystemTheme() : preference
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    root.dataset.theme = resolved
    root.dataset.themePreference = preference
    root.style.colorScheme = resolved
  }
  return resolved
}

export function getThemeSnapshot(): string {
  const preference = getStoredTheme()
  const resolved: ResolvedTheme =
    preference === 'system' ? getSystemTheme() : preference
  return `${preference}:${resolved}`
}

export function getServerThemeSnapshot(): string {
  return 'system:light'
}

export function parseThemeSnapshot(snapshot: string): {
  theme: ThemePreference
  resolvedTheme: ResolvedTheme
} {
  const separator = snapshot.indexOf(':')
  const theme = snapshot.slice(0, separator)
  const resolvedTheme = snapshot.slice(separator + 1)
  return {
    theme: isPreference(theme) ? theme : 'system',
    resolvedTheme: resolvedTheme === 'dark' ? 'dark' : 'light',
  }
}

export function setStoredTheme(preference: ThemePreference): void {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference)
  }
  applyTheme(preference)
  for (const listener of listeners) listener()
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener)
  if (typeof window === 'undefined') {
    return () => {
      listeners.delete(listener)
    }
  }
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  media.addEventListener('change', listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    media.removeEventListener('change', listener)
    window.removeEventListener('storage', onStorage)
  }
}
