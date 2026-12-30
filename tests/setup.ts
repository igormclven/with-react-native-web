import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

let prefersDark = false
const mediaListeners = new Set<() => void>()

export function setPrefersDark(value: boolean): void {
  prefersDark = value
  for (const listener of mediaListeners) listener()
}

beforeEach(() => {
  prefersDark = false
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    get matches() {
      return query.includes('prefers-color-scheme: dark') ? prefersDark : false
    },
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: (_event: string, listener: () => void) => {
      mediaListeners.add(listener)
    },
    removeEventListener: (_event: string, listener: () => void) => {
      mediaListeners.delete(listener)
    },
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia
  window.localStorage.clear()
  delete document.documentElement.dataset.theme
  delete document.documentElement.dataset.themePreference
  document.documentElement.style.colorScheme = ''
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
