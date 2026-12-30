import type { Metadata } from 'next'
import { Suspense } from 'react'
import { StyleSheet, Text, View } from 'react-native'

import { Skeleton } from '@/components/ui/skeleton'
import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

import { SlowProductCard } from './slow-product-card'

export const metadata: Metadata = {
  title: 'Streaming',
  description:
    'Async Server Component with Suspense that streams react-native-web components and their styles.',
}

export default function StreamingPage() {
  return (
    <View style={styles.page}>
      <Text accessibilityRole="header" aria-level={1} style={styles.title}>
        Streaming SSR with react-native-web
      </Text>
      <Text style={styles.lead}>
        The card below is an async Server Component rendered inside Suspense.
        Its styles are created during the streamed render and flushed by
        StyleRegistry into a late style tag.
      </Text>
      <Suspense fallback={<Skeleton />}>
        <SlowProductCard />
      </Suspense>
    </View>
  )
}

const styles = StyleSheet.create({
  page: { gap: space[4], maxWidth: 760 },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
    color: colors.text,
    lineHeight: 42,
  },
  lead: {
    fontSize: fontSize.lg,
    color: colors.textMuted,
    lineHeight: 30,
  },
  card: {
    gap: space[3],
    padding: space[6],
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
})
