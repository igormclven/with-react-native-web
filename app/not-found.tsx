'use client'

import Link from 'next/link'
import { StyleSheet, Text, View } from 'react-native'

import { Button } from '@/components/ui/button'
import { colors, fontSize, fontWeight, space } from '@/theme/tokens'

export default function NotFound() {
  return (
    <View style={styles.page}>
      <Text style={styles.kicker}>404</Text>
      <Text accessibilityRole="header" aria-level={1} style={styles.title}>
        Page not found
      </Text>
      <Text style={styles.body}>
        The page you are looking for does not exist.
      </Text>
      <View style={styles.link}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Button label="Back home" />
        </Link>
      </View>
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
  kicker: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.accent,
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
  link: {},
})
