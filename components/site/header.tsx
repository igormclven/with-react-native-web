'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { StyleSheet, Text, View } from 'react-native'

import { ThemeToggle } from '@/components/theme'
import { colors, fontSize, fontWeight, radius, space } from '@/theme/tokens'

const links = [
  { href: '/', label: 'Home' },
  { href: '/alternate', label: 'Alternate' },
  { href: '/streaming', label: 'Streaming' },
] as const

export function Header() {
  const pathname = usePathname()

  return (
    <View accessibilityRole="banner" style={styles.banner}>
      <View style={styles.inner}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Text style={styles.brand}>RNW × Next.js</Text>
        </Link>
        <View
          accessibilityRole="navigation"
          aria-label="Main"
          style={styles.nav}
        >
          {links.map((link) => {
            const active =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href)
            return (
              <View
                key={link.href}
                style={[styles.link, active && styles.linkActive]}
              >
                <Link
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  style={{ textDecoration: 'none' }}
                >
                  <Text
                    style={[styles.linkText, active && styles.linkTextActive]}
                  >
                    {link.label}
                  </Text>
                </Link>
              </View>
            )
          })}
        </View>
        <View style={styles.actions}>
          <ThemeToggle />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  banner: {
    position: 'sticky',
    top: 0,
    zIndex: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.bg,
  },
  inner: {
    width: '100%',
    maxWidth: 1120,
    marginHorizontal: 'auto',
    paddingHorizontal: space[4],
    paddingVertical: space[3],
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: space[3],
  },
  brand: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.bold,
    color: colors.text,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space[1],
    flexGrow: 1,
  },
  link: {
    paddingVertical: space[1] + 2,
    paddingHorizontal: space[3],
    borderRadius: radius.full,
  },
  linkActive: { backgroundColor: colors.surfaceMuted },
  linkText: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.textMuted,
  },
  linkTextActive: { color: colors.text },
  actions: { marginLeft: 'auto', flexDirection: 'row', alignItems: 'center' },
})
