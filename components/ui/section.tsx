'use client'

import { StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, fontWeight, space } from '@/theme/tokens'

export function Section({
  id,
  kicker,
  title,
  description,
  children,
}: {
  id: string
  kicker: string
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <View
      nativeID={id}
      accessibilityRole="region"
      aria-labelledby={`${id}-title`}
      style={styles.section}
    >
      <View style={styles.heading}>
        <Text style={styles.kicker}>{kicker}</Text>
        <Text
          accessibilityRole="header"
          aria-level={2}
          nativeID={`${id}-title`}
          style={styles.title}
        >
          {title}
        </Text>
        {description ? (
          <Text style={styles.description}>{description}</Text>
        ) : null}
      </View>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  section: { gap: space[4] },
  heading: { gap: space[1], maxWidth: 720 },
  kicker: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.accent,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: colors.text,
    lineHeight: 34,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    lineHeight: 26,
  },
})
