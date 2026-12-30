'use client'

import Link from 'next/link'
import { StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, space } from '@/theme/tokens'

export function Footer() {
  return (
    <View accessibilityRole="contentinfo" style={styles.footer}>
      <View style={styles.inner}>
        <Text style={styles.text}>
          Built with react-native-web 0.22, Next.js 16 and React 19.
        </Text>
        <Link href="/alternate" style={{ textDecoration: 'none' }}>
          <Text style={styles.linkText}>Alternate page</Text>
        </Link>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  inner: {
    width: '100%',
    maxWidth: 1120,
    marginHorizontal: 'auto',
    paddingHorizontal: space[4],
    paddingVertical: space[5],
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space[3],
  },
  text: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    flexShrink: 1,
    minWidth: 0,
  },
  linkText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.accent,
  },
})
