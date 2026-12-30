'use client'

import { StyleSheet, View } from 'react-native'

import { space } from '@/theme/tokens'

import { AnimationSection } from './animation-section'
import { Hero } from './hero'
import { InputsSection } from './inputs-section'
import { PlatformSection } from './platform-section'
import { PlaygroundSection } from './playground-section'
import { PrimitivesSection } from './primitives-section'
import { ResponsiveSection } from './responsive-section'
import { TokensSection } from './tokens-section'
import { UniversalLinkSection } from './universal-link-section'

export function Showcase() {
  return (
    <View style={styles.page}>
      <Hero />
      <PrimitivesSection />
      <PlaygroundSection />
      <TokensSection />
      <AnimationSection />
      <InputsSection />
      <ResponsiveSection />
      <PlatformSection />
      <UniversalLinkSection />
    </View>
  )
}

const styles = StyleSheet.create({
  page: { gap: space[16] },
})
