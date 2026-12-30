'use client'

import { StyleSheet, View } from 'react-native'

import { colors, radius, space } from '@/theme/tokens'

export function Skeleton() {
  return (
    <View aria-hidden testID="stream-skeleton" style={styles.card}>
      <View style={styles.line} />
      <View style={[styles.line, styles.lineShort]} />
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    gap: space[3],
    padding: space[6],
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  line: {
    height: 18,
    width: '60%',
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
  },
  lineShort: { width: '35%' },
})
