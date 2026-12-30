'use client'

import { StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

export function Badge({
  label,
  tone = 'neutral',
  testID,
}: {
  label: string
  tone?: 'neutral' | 'accent' | 'success' | 'outline'
  testID?: string
}) {
  return (
    <View style={[styles.base, toneStyles[tone]]} testID={testID}>
      <Text style={[styles.text, toneTextStyles[tone]]}>{label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    paddingVertical: 2,
    paddingHorizontal: space[2] + 2,
  },
  neutral: { backgroundColor: colors.surfaceMuted },
  accent: { backgroundColor: colors.accent },
  success: { backgroundColor: colors.surfaceMuted },
  outline: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: 'transparent',
  },
  text: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textMuted,
  },
  textAccent: { color: colors.accentText },
  textSuccess: { color: colors.success },
})

const toneStyles = {
  neutral: styles.neutral,
  accent: styles.accent,
  success: styles.success,
  outline: styles.outline,
} as const

const toneTextStyles = {
  neutral: null,
  accent: styles.textAccent,
  success: styles.textSuccess,
  outline: null,
} as const
