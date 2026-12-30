import { describe, expect, it } from 'vitest'

import { breakpointFor, breakpoints, colors, space } from '@/theme/tokens'

describe('tokens', () => {
  it('resolves breakpoints at their boundaries', () => {
    expect(breakpointFor(0)).toBe('xs')
    expect(breakpointFor(breakpoints.sm - 1)).toBe('xs')
    expect(breakpointFor(breakpoints.sm)).toBe('sm')
    expect(breakpointFor(breakpoints.md)).toBe('md')
    expect(breakpointFor(breakpoints.lg)).toBe('lg')
    expect(breakpointFor(breakpoints.xl)).toBe('xl')
  })

  it('exposes color tokens as CSS custom properties', () => {
    expect(colors.bg).toBe('var(--color-bg)')
    expect(colors.text).toBe('var(--color-text)')
    expect(colors.accent).toBe('var(--color-accent)')
  })

  it('uses a 4px spacing scale', () => {
    expect(space[1]).toBe(4)
    expect(space[4]).toBe(16)
    expect(space[8]).toBe(32)
  })
})
