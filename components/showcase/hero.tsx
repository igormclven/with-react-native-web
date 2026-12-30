'use client'

import Link from 'next/link'
import { StyleSheet, Text, View } from 'react-native'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

export function Hero() {
  return (
    <View accessibilityRole="region" aria-label="Intro" style={styles.hero}>
      <Badge
        label="react-native-web 0.22 · Next.js 16 · React 19"
        tone="accent"
      />
      <Text accessibilityRole="header" aria-level={1} style={styles.title}>
        React Native for Web on Next.js App Router
      </Text>
      <Text style={styles.lead}>
        Write components with React Native primitives (View, Text, Pressable,
        StyleSheet) and render them on the web with server-side style
        extraction, streaming and a token-driven light, dark and system theme.
      </Text>
      <View style={styles.actions}>
        <View style={styles.link}>
          <Link href="/alternate" style={{ textDecoration: 'none' }}>
            <Button
              label="Open the alternate page"
              variant="primary"
              size="lg"
            />
          </Link>
        </View>
        <View style={styles.link}>
          <Link href="/streaming" style={{ textDecoration: 'none' }}>
            <Button label="See streaming SSR" variant="outline" size="lg" />
          </Link>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  hero: {
    gap: space[4],
    paddingVertical: space[8],
    paddingHorizontal: space[5],
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  title: {
    fontSize: fontSize['3xl'],
    fontWeight: fontWeight.bold,
    lineHeight: 42,
    color: colors.text,
    maxWidth: 760,
  },
  lead: {
    fontSize: fontSize.lg,
    lineHeight: 30,
    color: colors.textMuted,
    maxWidth: 680,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[3],
    marginTop: space[2],
  },
  link: {},
})
