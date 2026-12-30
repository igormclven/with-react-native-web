'use client'

import { StyleSheet, Text, View } from 'react-native'

import { Code } from '@/components/ui/code'
import { Section } from '@/components/ui/section'
import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

const primitives = [
  { name: 'View', role: 'Block layout container (flex column by default)' },
  { name: 'Text', role: 'Text node; renders <a> when given href' },
  { name: 'Pressable', role: 'Press/hover/focus states with style callback' },
  { name: 'TextInput', role: 'Controlled input mapped to a real <input>' },
  { name: 'Switch', role: 'Accessible checkbox with role="switch"' },
  { name: 'StyleSheet', role: 'Atomic CSS classes extracted at SSR' },
]

export function PrimitivesSection() {
  return (
    <Section
      id="primitives"
      kicker="Core primitives"
      title="React Native primitives rendered to DOM"
      description="Every component below is imported from 'react-native', aliased to react-native-web by Turbopack. No react-dom elements are used in the tree."
    >
      <View style={styles.grid}>
        {primitives.map((item) => (
          <View key={item.name} style={styles.tile}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.role}>{item.role}</Text>
          </View>
        ))}
      </View>
      <Code>{`import { View, Text, StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  card: { padding: 20, borderRadius: 14, backgroundColor: 'var(--color-surface)' },
})

export function Card() {
  return (
    <View style={styles.card}>
      <Text style={{ color: 'var(--color-text)' }}>Hello</Text>
    </View>
  )
}`}</Code>
    </Section>
  )
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[3],
  },
  tile: {
    flexGrow: 1,
    flexBasis: 240,
    gap: space[1],
    padding: space[4],
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  name: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    fontFamily: 'var(--font-mono)',
    color: colors.accent,
  },
  role: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    lineHeight: 20,
  },
})
