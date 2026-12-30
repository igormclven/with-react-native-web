'use client'

import { StyleSheet, View } from 'react-native'

import { colors } from '@/theme/tokens'

import { Footer } from './footer'
import { Header } from './header'

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.shell}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" className="site-main">
        <View style={styles.content}>{children}</View>
      </main>
      <Footer />
    </View>
  )
}

const styles = StyleSheet.create({
  shell: {
    flexGrow: 1,
    minHeight: '100vh',
    backgroundColor: colors.bg,
  },
  content: {
    width: '100%',
    minWidth: 0,
    maxWidth: '100%',
    flexShrink: 1,
  },
})
