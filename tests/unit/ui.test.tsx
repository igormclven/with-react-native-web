import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Section } from '@/components/ui/section'

describe('Button', () => {
  it('renders a button with its label and fires onPress', async () => {
    const onPress = vi.fn()
    render(<Button label="Press me" onPress={onPress} testID="btn" />)
    const button = screen.getByRole('button', { name: 'Press me' })
    expect(button).toBeInTheDocument()
    await userEvent.click(button)
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('does not fire onPress when disabled', async () => {
    const onPress = vi.fn()
    render(<Button label="Disabled" disabled onPress={onPress} />)
    const button = screen.getByRole('button', { name: 'Disabled' })
    expect(button).toHaveAttribute('aria-disabled', 'true')
    button.click()
    expect(onPress).not.toHaveBeenCalled()
  })
})

describe('Badge, Card and Section', () => {
  it('renders a badge label', () => {
    render(<Badge label="New" tone="accent" />)
    expect(screen.getByText('New')).toBeInTheDocument()
  })

  it('renders a card with a heading and children', () => {
    render(
      <Card title="Card title" subtitle="Card subtitle">
        <p>Card body</p>
      </Card>,
    )
    expect(
      screen.getByRole('heading', { name: 'Card title' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Card subtitle')).toBeInTheDocument()
    expect(screen.getByText('Card body')).toBeInTheDocument()
  })

  it('renders a labelled section with a level 2 heading', () => {
    render(
      <Section id="demo" kicker="Kicker" title="Section title">
        <p>Section body</p>
      </Section>,
    )
    const region = screen.getByRole('region', { name: 'Section title' })
    expect(region).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Section title' }),
    ).toBeInTheDocument()
  })
})
