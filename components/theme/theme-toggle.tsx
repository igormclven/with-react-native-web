'use client'

import { Pressable, StyleSheet, Text, View } from 'react-native'

import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

import { themeOptions } from './theme-config'
import { useTheme } from './theme-provider'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <View
      accessibilityRole="group"
      aria-label="Theme"
      style={styles.group}
      testID="theme-toggle"
    >
      {themeOptions.map(({ value, label }) => {
        const active = theme === value
        return (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityLabel={label}
            aria-pressed={active}
            onPress={() => setTheme(value)}
            style={[styles.option, active && styles.optionActive]}
          >
            <Text
              style={[styles.optionText, active && styles.optionTextActive]}
            >
              {label.split(' ')[0]}
            </Text>
          </Pressable>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    padding: 2,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  option: {
    paddingVertical: space[1] + 2,
    paddingHorizontal: space[3],
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionActive: {
    backgroundColor: colors.primary,
  },
  optionText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textMuted,
  },
  optionTextActive: {
    color: colors.primaryText,
  },
})
