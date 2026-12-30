'use client'

import { StyleSheet, Text, View } from 'react-native'

import {
  colors,
  fontSize,
  fontWeight,
  radius,
  shadows,
  space,
} from '@/theme/tokens'

export function Card({
  title,
  subtitle,
  children,
  testID,
}: {
  title?: string
  subtitle?: string
  children: React.ReactNode
  testID?: string
}) {
  return (
    <View style={styles.card} testID={testID}>
      {title ? (
        <View style={styles.header}>
          <Text accessibilityRole="header" aria-level={3} style={styles.title}>
            {title}
          </Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      ) : null}
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    gap: space[3],
    padding: space[5],
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    boxShadow: shadows.sm,
  },
  header: { gap: space[1] },
  title: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.text,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    lineHeight: 20,
  },
})
