'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { Code } from '@/components/ui/code'
import { Section } from '@/components/ui/section'
import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function AnimationSection() {
  const [bounce] = useState(() => new Animated.Value(0))

  const run = useCallback(() => {
    if (prefersReducedMotion()) {
      bounce.setValue(0)
      return
    }
    bounce.setValue(0)
    Animated.sequence([
      Animated.timing(bounce, {
        toValue: -16,
        duration: 180,
        easing: Easing.out(Easing.quad),
        useNativeDriver: false,
      }),
      Animated.spring(bounce, {
        toValue: 0,
        friction: 4,
        tension: 80,
        useNativeDriver: false,
      }),
    ]).start()
  }, [bounce])

  useEffect(() => {
    run()
  }, [run])

  return (
    <Section
      id="animation"
      kicker="Motion"
      title="Animated with the web driver"
      description="Animated.timing and Animated.spring run with useNativeDriver: false on web, and the animation is skipped when the user prefers reduced motion."
    >
      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Play bounce animation"
          onPress={run}
          testID="bounce-button"
          style={(state) => [
            styles.button,
            state.pressed && styles.buttonPressed,
          ]}
        >
          <Animated.View
            testID="bounce-ball"
            style={[styles.ball, { transform: [{ translateY: bounce }] }]}
          >
            <Text style={styles.ballText}>RNW</Text>
          </Animated.View>
        </Pressable>
        <Text style={styles.hint}>Press the ball to replay the bounce.</Text>
      </View>
      <Code>{`Animated.spring(bounce, { toValue: 0, friction: 4, useNativeDriver: false }).start()`}</Code>
      <Text style={styles.meta}>Platform.OS = {Platform.OS}</Text>
    </Section>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: space[4],
  },
  button: {
    padding: space[4],
    borderRadius: radius.xl,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: { opacity: 0.8 },
  ball: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ballText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    color: colors.accentText,
  },
  hint: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    flexGrow: 1,
    flexBasis: 200,
  },
  meta: {
    fontSize: fontSize.xs,
    fontFamily: 'var(--font-mono)',
    color: colors.textMuted,
  },
})
