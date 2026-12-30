'use client'

import { StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, radius, space } from '@/theme/tokens'

export function Code({ children }: { children: string }) {
  return (
    <View style={styles.block}>
      <Text style={styles.code} selectable>
        {children}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  block: {
    padding: space[3],
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  code: {
    fontFamily: 'var(--font-mono)',
    fontSize: fontSize.xs,
    lineHeight: 18,
    color: colors.text,
    flexShrink: 1,
    minWidth: 0,
  },
})
