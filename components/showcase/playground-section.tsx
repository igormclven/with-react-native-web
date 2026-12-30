'use client'

import { useState } from 'react'
import { StyleSheet, Text, TextInput, View } from 'react-native'

import { Button } from '@/components/ui/button'
import { Code } from '@/components/ui/code'
import { Section } from '@/components/ui/section'
import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

export function PlaygroundSection() {
  const [radiusValue, setRadiusValue] = useState(14)
  const [accent, setAccent] = useState('#c2410c')
  const [padding, setPadding] = useState(20)

  const reset = () => {
    setRadiusValue(14)
    setAccent('#c2410c')
    setPadding(20)
  }

  return (
    <Section
      id="playground"
      kicker="Interactive"
      title="Playground: style props in real time"
      description="Controls are React Native TextInput and Pressable components. The preview is a View whose style array is rebuilt on every change."
    >
      <View style={styles.layout}>
        <View style={styles.controls}>
          <Control
            label="Border radius"
            value={radiusValue}
            min={0}
            max={40}
            onChange={setRadiusValue}
            testID="radius-input"
          />
          <Control
            label="Padding"
            value={padding}
            min={0}
            max={48}
            onChange={setPadding}
            testID="padding-input"
          />
          <View style={styles.field}>
            <Text style={styles.label}>Accent color</Text>
            <TextInput
              accessibilityLabel="Accent color"
              value={accent}
              onChangeText={setAccent}
              autoCapitalize="none"
              style={styles.input}
              testID="accent-input"
            />
          </View>
          <Button
            label="Reset playground"
            variant="outline"
            onPress={reset}
            testID="reset-playground"
          />
        </View>
        <View
          testID="playground-preview"
          style={[
            styles.preview,
            {
              borderRadius: radiusValue,
              padding,
              borderColor: accent,
              borderWidth: 2,
            },
          ]}
        >
          <Text style={styles.previewTitle}>Styled View</Text>
          <Text style={styles.previewText}>
            borderRadius: {radiusValue}px · padding: {padding}px · accent:{' '}
            {accent}
          </Text>
        </View>
      </View>
      <Code>{`<View style={[styles.preview, { borderRadius, padding, borderColor: accent }]} />`}</Code>
    </Section>
  )
}

function Control({
  label,
  value,
  min,
  max,
  onChange,
  testID,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
  testID: string
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>
        {label}: {value}px
      </Text>
      <TextInput
        accessibilityLabel={label}
        value={String(value)}
        onChangeText={(text) => {
          const next = Number(text.replace(/[^0-9]/g, ''))
          if (Number.isNaN(next)) return
          onChange(Math.min(max, Math.max(min, next)))
        }}
        keyboardType="numeric"
        style={styles.input}
        testID={testID}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  layout: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space[5],
  },
  controls: {
    flexGrow: 1,
    flexBasis: 240,
    gap: space[3],
  },
  field: { gap: space[1] },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.text,
  },
  input: {
    height: 40,
    paddingHorizontal: space[3],
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    fontSize: fontSize.sm,
    color: colors.text,
  },
  preview: {
    flexGrow: 1,
    flexBasis: 280,
    minHeight: 180,
    justifyContent: 'center',
    alignItems: 'center',
    gap: space[2],
    backgroundColor: colors.surface,
  },
  previewTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.text,
  },
  previewText: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    textAlign: 'center',
  },
})
