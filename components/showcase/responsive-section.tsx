'use client'

import { StyleSheet, Text, View, useWindowDimensions } from 'react-native'

import {
  breakpointFor,
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  radius,
  space,
} from '@/theme/tokens'

export function ResponsiveSection() {
  const { width } = useWindowDimensions()
  const breakpoint = breakpointFor(width)

  return (
    <View
      nativeID="responsive"
      accessibilityRole="region"
      aria-labelledby="responsive-title"
      style={styles.section}
    >
      <View style={styles.heading}>
        <Text style={styles.kicker}>Responsive</Text>
        <Text
          accessibilityRole="header"
          aria-level={2}
          nativeID="responsive-title"
          style={styles.title}
        >
          useWindowDimensions reacts to resizes
        </Text>
        <Text style={styles.description}>
          The server snapshot reports 0×0 to avoid hydration mismatches; after
          hydration the hook tracks the real viewport.
        </Text>
      </View>
      <View style={styles.row}>
        <Metric label="Width" value={`${width}px`} testID="metric-width" />
        <Metric
          label="Breakpoint"
          value={breakpoint}
          testID="metric-breakpoint"
        />
        <Metric
          label="sm / md / lg"
          value={`${breakpoints.sm} / ${breakpoints.md} / ${breakpoints.lg}`}
        />
      </View>
    </View>
  )
}

function Metric({
  label,
  value,
  testID,
}: {
  label: string
  value: string
  testID?: string
}) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue} testID={testID}>
        {value}
      </Text>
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
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space[3] },
  metric: {
    flexGrow: 1,
    flexBasis: 180,
    gap: space[1],
    padding: space[4],
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  metricLabel: { fontSize: fontSize.xs, color: colors.textMuted },
  metricValue: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.text,
    fontFamily: 'var(--font-mono)',
  },
})
