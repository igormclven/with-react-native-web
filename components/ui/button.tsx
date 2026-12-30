'use client'

import { Pressable, StyleSheet, Text } from 'react-native'

import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

type ButtonVariant = 'primary' | 'accent' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

export type ButtonProps = {
  label: string
  onPress?: () => void
  variant?: ButtonVariant
  size?: ButtonSize
  disabled?: boolean
  testID?: string
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  testID,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      testID={testID}
      style={(state) => [
        styles.base,
        sizeStyles[size],
        variantStyles[variant],
        (state.pressed || state.hovered) && styles.interactive,
        state.focused && styles.focused,
        disabled && styles.disabled,
      ]}
    >
      <Text
        style={[
          styles.label,
          size === 'lg' && styles.labelLg,
          labelToneStyles[variant],
        ]}
      >
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  sm: { paddingVertical: space[1] + 2, paddingHorizontal: space[3] },
  md: { paddingVertical: space[2] + 2, paddingHorizontal: space[4] },
  lg: { paddingVertical: space[3], paddingHorizontal: space[6] },
  primary: { backgroundColor: colors.primary },
  accent: { backgroundColor: colors.accent },
  outline: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  ghost: { backgroundColor: 'transparent' },
  interactive: { opacity: 0.85 },
  focused: {
    outlineStyle: 'solid',
    outlineWidth: 2,
    outlineColor: colors.focus,
    outlineOffset: 2,
  },
  disabled: { opacity: 0.45 },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.text,
  },
  labelLg: { fontSize: fontSize.md },
  labelPrimary: { color: colors.primaryText },
  labelAccent: { color: colors.accentText },
})

const labelToneStyles = {
  primary: styles.labelPrimary,
  accent: styles.labelAccent,
  outline: null,
  ghost: null,
} as const

const sizeStyles = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
} as const

const variantStyles = {
  primary: styles.primary,
  accent: styles.accent,
  outline: styles.outline,
  ghost: styles.ghost,
} as const
