'use client'

import { useRef } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { StyleSheet } from 'react-native'

/**
 * Flushes react-native-web's atomic StyleSheet into the SSR HTML.
 *
 * The sheet is module-level, so every flush sees the rules created so far.
 * The last flushed text is tracked per render pass: the shell emits one style
 * tag and any streamed Suspense chunk that adds rules emits another one.
 */
export function StyleRegistry({ children }: { children: React.ReactNode }) {
  const lastFlushed = useRef('')

  useServerInsertedHTML(() => {
    const sheet = StyleSheet.getSheet?.()
    if (!sheet || !sheet.textContent) return null
    if (sheet.textContent === lastFlushed.current) return null
    lastFlushed.current = sheet.textContent
    return (
      <style
        id={sheet.id}
        key={`${sheet.id}-${sheet.textContent.length}`}
        dangerouslySetInnerHTML={{ __html: sheet.textContent }}
      />
    )
  })

  return <>{children}</>
}
