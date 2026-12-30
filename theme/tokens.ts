export const colors = {
  bg: 'var(--color-bg)',
  surface: 'var(--color-surface)',
  surfaceMuted: 'var(--color-surface-muted)',
  border: 'var(--color-border)',
  text: 'var(--color-text)',
  textMuted: 'var(--color-text-muted)',
  primary: 'var(--color-primary)',
  primaryText: 'var(--color-primary-text)',
  accent: 'var(--color-accent)',
  accentText: 'var(--color-accent-text)',
  focus: 'var(--color-focus)',
  danger: 'var(--color-danger)',
  success: 'var(--color-success)',
} as const

export const space = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  full: 999,
} as const

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  '2xl': 28,
  '3xl': 36,
} as const

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const

export const lineHeight = {
  tight: 20,
  snug: 24,
  normal: 28,
  relaxed: 32,
  loose: 40,
} as const

export const shadows = {
  sm: '0 1px 2px rgba(16, 19, 34, 0.06)',
  md: '0 8px 24px -8px rgba(16, 19, 34, 0.18)',
  lg: '0 18px 48px -16px rgba(16, 19, 34, 0.28)',
} as const

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const

export const zIndex = {
  header: 10,
  overlay: 50,
} as const

export type Breakpoint = keyof typeof breakpoints

export function breakpointFor(width: number): Breakpoint | 'xs' {
  if (width >= breakpoints.xl) return 'xl'
  if (width >= breakpoints.lg) return 'lg'
  if (width >= breakpoints.md) return 'md'
  if (width >= breakpoints.sm) return 'sm'
  return 'xs'
}
