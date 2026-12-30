'use client'

import Link from 'next/link'
import { StyleSheet, Text, View } from 'react-native'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { colors, fontSize, fontWeight, space } from '@/theme/tokens'

export default function AlternatePage() {
  return (
    <View style={styles.page}>
      <Badge label="Universal route" tone="accent" />
      <Text accessibilityRole="header" aria-level={1} style={styles.title}>
        Alternate Page
      </Text>
      <Text style={styles.lead}>
        This page keeps the original example route and is composed only from
        React Native for Web primitives.
      </Text>
      <Card title="How it is wired" subtitle="Same stack as the home showcase">
        <Text style={styles.body}>
          The header uses next/link for client-side navigation. The link below
          is a plain Text with an href prop, which react-native-web renders as a
          native anchor and triggers a full document navigation.
        </Text>
        <View style={styles.actions}>
          <View style={styles.link}>
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Button label="Go back home" variant="primary" />
            </Link>
          </View>
          <Text
            accessibilityRole="link"
            href="/"
            style={styles.universalLink}
            testID="universal-back-link"
          >
            Go back (Text href)
          </Text>
        </View>
      </Card>
    </View>
  )
}

const styles = StyleSheet.create({
  page: { gap: space[4], maxWidth: 720 },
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
  body: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    lineHeight: 24,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: space[4],
    marginTop: space[2],
  },
  link: {},
  universalLink: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.accent,
    textDecorationLine: 'underline',
  },
})
