import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import {
  ThemeProvider,
  ThemeToggle,
  THEME_STORAGE_KEY,
} from '@/components/theme'
import { parseThemeSnapshot } from '@/components/theme/theme-store'

import { setPrefersDark } from '../setup'

function renderToggle() {
  return render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  )
}

describe('theme store helpers', () => {
  it('parses snapshots and falls back to system/light', () => {
    expect(parseThemeSnapshot('dark:dark')).toEqual({
      theme: 'dark',
      resolvedTheme: 'dark',
    })
    expect(parseThemeSnapshot('nonsense')).toEqual({
      theme: 'system',
      resolvedTheme: 'light',
    })
  })
})

describe('ThemeToggle', () => {
  it('renders an accessible group with the three options', () => {
    renderToggle()
    expect(screen.getByRole('group', { name: 'Theme' })).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Light theme' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Dark theme' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'System theme' }),
    ).toBeInTheDocument()
  })

  it('defaults to system and marks it as pressed', () => {
    renderToggle()
    expect(
      screen.getByRole('button', { name: 'System theme' }),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('switches to dark, updates data-theme and persists the choice', async () => {
    const user = userEvent.setup()
    renderToggle()
    await user.click(screen.getByRole('button', { name: 'Dark theme' }))

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.dataset.themePreference).toBe('dark')
    expect(document.documentElement.style.colorScheme).toBe('dark')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(screen.getByRole('button', { name: 'Dark theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('restores a persisted theme on mount', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    renderToggle()
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(screen.getByRole('button', { name: 'Dark theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('resolves system to dark when the media query matches', () => {
    setPrefersDark(true)
    renderToggle()
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.dataset.themePreference).toBe('system')
  })

  it('is keyboard operable', async () => {
    const user = userEvent.setup()
    renderToggle()
    screen.getByRole('button', { name: 'Light theme' }).focus()
    await user.keyboard('{Enter}')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
  })
})
