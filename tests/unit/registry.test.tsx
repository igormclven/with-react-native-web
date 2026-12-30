import { render } from '@testing-library/react'
import { StyleSheet } from 'react-native'
import { describe, expect, it, vi } from 'vitest'

import { StyleRegistry } from '@/components/style-registry'

const inserted: (() => React.ReactNode)[] = []

vi.mock('next/navigation', () => ({
  useServerInsertedHTML: (callback: () => React.ReactNode) => {
    inserted.push(callback)
  },
}))

describe('StyleRegistry', () => {
  it('flushes the react-native-web stylesheet once per render pass', () => {
    inserted.length = 0
    const { container } = render(
      <StyleRegistry>
        <div>content</div>
      </StyleRegistry>,
    )
    expect(container).toHaveTextContent('content')

    const sheet = StyleSheet.getSheet?.()
    expect(sheet).toBeDefined()
    expect(sheet?.textContent).toContain('stylesheet-group')

    const first = inserted[0]?.()
    expect(first).not.toBeNull()
    const second = inserted[0]?.()
    expect(second).toBeNull()
  })

  it('renders the style element with the react-native-stylesheet id', () => {
    inserted.length = 0
    render(
      <StyleRegistry>
        <div>content</div>
      </StyleRegistry>,
    )
    const element = inserted[0]?.()
    const style = element as React.ReactElement<{
      id: string
      dangerouslySetInnerHTML: { __html: string }
    }>
    expect(style.props.id).toBe('react-native-stylesheet')
    expect(style.props.dangerouslySetInnerHTML.__html).toContain(
      'stylesheet-group',
    )
  })
})
