'use client'

import { StyleSheet, Text, View } from 'react-native'

import { Section } from '@/components/ui/section'
import { colors, fontSize, space } from '@/theme/tokens'

export function UniversalLinkSection() {
  return (
    <Section
      id="links"
      kicker="Links"
      title="Universal link with Text href"
      description="Text with an href prop renders a real anchor element. Use next/link for client-side navigation and Text href for a plain universal link."
    >
      <View style={styles.row}>
        <Text
          accessibilityRole="link"
          href="/alternate"
          style={styles.link}
          testID="universal-link"
        >
          Go to the alternate page
        </Text>
      </View>
    </Section>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space[3] },
  link: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.accent,
    textDecorationLine: 'underline',
  },
})
