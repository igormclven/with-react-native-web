'use client'

import { useEffect } from 'react'
import { StyleSheet, Text, View } from 'react-native'

import { Button } from '@/components/ui/button'
import { colors, fontSize, fontWeight, space } from '@/theme/tokens'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <View style={styles.page}>
      <Text accessibilityRole="header" aria-level={1} style={styles.title}>
        Something went wrong
      </Text>
      <Text style={styles.body}>
        An unexpected error happened while loading this page.
      </Text>
      <Button label="Try again" onPress={reset} />
    </View>
  )
}

const styles = StyleSheet.create({
  page: {
    alignItems: 'center',
    gap: space[4],
    paddingVertical: space[16],
    paddingHorizontal: space[4],
  },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  body: {
    fontSize: fontSize.md,
    color: colors.textMuted,
  },
})
