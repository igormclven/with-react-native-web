'use client'

import { StyleSheet, Text, View } from 'react-native'

import { Badge } from '@/components/ui/badge'
import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

export type StreamedProduct = {
  name: string
  description: string
  price: string
}

export function StreamedCard({ product }: { product: StreamedProduct }) {
  return (
    <View style={styles.card} testID="streamed-card">
      <Badge label="Streamed" tone="success" />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.description}>{product.description}</Text>
      <Text style={styles.price}>{product.price}</Text>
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
    boxShadow: '0 18px 48px -16px rgba(16, 19, 34, 0.28)',
  },
  name: {
    fontSize: fontSize['2xl'],
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  description: {
    fontSize: fontSize.md,
    color: colors.textMuted,
    lineHeight: 26,
  },
  price: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.semibold,
    color: colors.accent,
  },
})
