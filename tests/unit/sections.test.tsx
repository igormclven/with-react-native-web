import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { InputsSection } from '@/components/showcase/inputs-section'
import { PlaygroundSection } from '@/components/showcase/playground-section'

describe('PlaygroundSection', () => {
  it('updates the preview style when the inputs change', async () => {
    const user = userEvent.setup()
    render(<PlaygroundSection />)
    const preview = screen.getByTestId('playground-preview')
    expect(preview).toHaveTextContent('borderRadius: 14px · padding: 20px')

    const radius = screen.getByTestId('radius-input')
    await user.clear(radius)
    await user.type(radius, '4')
    expect(preview).toHaveTextContent('borderRadius: 4px')

    const padding = screen.getByTestId('padding-input')
    await user.clear(padding)
    await user.type(padding, '48')
    expect(preview).toHaveTextContent('padding: 48px')

    const accent = screen.getByTestId('accent-input')
    await user.clear(accent)
    await user.type(accent, '#15803d')
    expect(preview).toHaveTextContent('accent: #15803d')
  })

  it('clamps numeric values and resets with the reset button', async () => {
    const user = userEvent.setup()
    render(<PlaygroundSection />)
    const radius = screen.getByTestId('radius-input')
    await user.clear(radius)
    await user.type(radius, '99')
    expect(screen.getByTestId('playground-preview')).toHaveTextContent(
      'borderRadius: 40px',
    )

    await user.click(screen.getByTestId('reset-playground'))
    expect(screen.getByTestId('playground-preview')).toHaveTextContent(
      'borderRadius: 14px · padding: 20px · accent: #c2410c',
    )
  })
})

describe('InputsSection', () => {
  it('validates the email and submits the form', async () => {
    const user = userEvent.setup()
    render(<InputsSection />)
    const submit = screen.getByTestId('submit-form')
    expect(submit).toHaveAttribute('aria-disabled', 'true')

    await user.type(screen.getByTestId('name-input'), 'Ada Lovelace')
    await user.type(screen.getByTestId('email-input'), 'ada@')
    expect(screen.getByTestId('email-error')).toBeInTheDocument()
    expect(submit).toHaveAttribute('aria-disabled', 'true')

    await user.clear(screen.getByTestId('email-input'))
    await user.type(screen.getByTestId('email-input'), 'ada@example.com')
    expect(screen.queryByTestId('email-error')).not.toBeInTheDocument()
    expect(submit).not.toHaveAttribute('aria-disabled', 'true')

    await user.click(
      screen.getByRole('switch', { name: 'Subscribe to the newsletter' }),
    )
    await user.click(submit)
    expect(screen.getByTestId('form-result')).toHaveTextContent(
      'Ada Lovelace <ada@example.com> newsletter: yes',
    )
  })
})
