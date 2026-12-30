'use client'

import { StyleSheet, Text, View } from 'react-native'

import { Section } from '@/components/ui/section'
import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

const tokens = [
  { name: '--color-bg', usage: 'Page background' },
  { name: '--color-surface', usage: 'Cards, inputs, header' },
  { name: '--color-border', usage: '1px hairlines' },
  { name: '--color-text', usage: 'Primary copy' },
  { name: '--color-text-muted', usage: 'Secondary copy' },
  { name: '--color-accent', usage: 'Brand accent and focus' },
  { name: '--color-primary', usage: 'Primary button fill' },
  { name: '--color-danger', usage: 'Errors' },
  { name: '--color-success', usage: 'Positive states' },
]

export function TokensSection() {
  return (
    <Section
      id="tokens"
      kicker="Theme"
      title="Design tokens as CSS custom properties"
      description="Styles use var(--token) strings. react-native-web emits them unchanged, so the same StyleSheet switches between light and dark without re-rendering."
    >
      <View style={styles.swatches}>
        {tokens.map((token) => (
          <View key={token.name} style={styles.swatch}>
            <View
              style={[styles.dot, { backgroundColor: `var(${token.name})` }]}
            />
            <View style={styles.swatchText}>
              <Text style={styles.tokenName}>{token.name}</Text>
              <Text style={styles.tokenUsage}>{token.usage}</Text>
            </View>
          </View>
        ))}
      </View>
    </Section>
  )
}

const styles = StyleSheet.create({
  swatches: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[3],
  },
  swatch: {
    flexGrow: 1,
    flexBasis: 240,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[3],
    padding: space[3],
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  swatchText: { flexGrow: 1, flexShrink: 1 },
  tokenName: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    fontFamily: 'var(--font-mono)',
    color: colors.text,
  },
  tokenUsage: {
    fontSize: fontSize.xs,
    color: colors.textMuted,
  },
})
