'use client'

import { StyleSheet, Text, View } from 'react-native'

import { Code } from '@/components/ui/code'
import { Section } from '@/components/ui/section'
import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

import { PlatformBadge } from './platform-badge'

export function PlatformSection() {
  return (
    <Section
      id="platform"
      kicker="Platform"
      title="Platform-specific files resolve on Turbopack"
      description="Turbopack is configured with .web.* first in resolveExtensions, so importing ./platform-badge picks platform-badge.web.tsx on the web."
    >
      <View style={styles.row}>
        <Text style={styles.label}>Resolved module:</Text>
        <View style={styles.pill}>
          <Text style={styles.value} testID="platform-badge">
            {PlatformBadge()}
          </Text>
        </View>
      </View>
      <Code>{`// next.config.ts
turbopack: { resolveExtensions: ['.web.tsx', '.web.ts', '.tsx', '.ts', ...] }`}</Code>
    </Section>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: space[3],
  },
  label: { fontSize: fontSize.sm, color: colors.textMuted },
  pill: {
    paddingVertical: space[1] + 2,
    paddingHorizontal: space[3],
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  value: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    fontFamily: 'var(--font-mono)',
    color: colors.text,
  },
})
