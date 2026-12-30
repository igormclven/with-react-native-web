import { expect, test } from '@playwright/test'

test.describe('playground, forms and animation', () => {
  test('playground updates the preview and resets', async ({ page }) => {
    await page.goto('/')
    const preview = page.getByTestId('playground-preview')
    await expect(preview).toContainText('borderRadius: 14px · padding: 20px')

    await page.getByTestId('radius-input').fill('4')
    await page.getByTestId('padding-input').fill('40')
    await page.getByTestId('accent-input').fill('#15803d')
    await expect(preview).toContainText('borderRadius: 4px · padding: 40px')
    await expect(preview).toContainText('accent: #15803d')
    const style = await preview.getAttribute('style')
    expect(style).toContain('border-radius: 4px')
    expect(style).toContain('border-color: rgb(21, 128, 61)')

    await page.getByTestId('reset-playground').click()
    await expect(preview).toContainText(
      'borderRadius: 14px · padding: 20px · accent: #c2410c',
    )
  })

  test('form validates email and submits', async ({ page }) => {
    await page.goto('/')
    const submit = page.getByTestId('submit-form')
    await expect(submit).toHaveAttribute('aria-disabled', 'true')

    await page.getByTestId('name-input').fill('Ada Lovelace')
    await page.getByTestId('email-input').fill('ada@')
    await expect(page.getByTestId('email-error')).toBeVisible()
    await expect(submit).toHaveAttribute('aria-disabled', 'true')

    await page.getByTestId('email-input').fill('ada@example.com')
    await expect(page.getByTestId('email-error')).toHaveCount(0)
    await page
      .getByRole('switch', { name: 'Subscribe to the newsletter' })
      .click()
    await submit.click()
    await expect(page.getByTestId('form-result')).toHaveText(
      'Ada Lovelace <ada@example.com> newsletter: yes',
    )
  })

  test('animation section exposes Platform.OS web and a bounce button', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto('/')
    await expect(page.getByText('Platform.OS = web')).toBeVisible()
    await page.getByTestId('bounce-button').click()
    await page.waitForTimeout(400)
    expect(errors).toEqual([])
  })

  test('responsive section reports the real viewport width after hydration', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 900, height: 800 })
    await page.goto('/')
    await expect(page.getByTestId('metric-width')).toHaveText('900px')
    await expect(page.getByTestId('metric-breakpoint')).toHaveText('md')

    await page.setViewportSize({ width: 400, height: 800 })
    await expect(page.getByTestId('metric-width')).toHaveText('400px')
    await expect(page.getByTestId('metric-breakpoint')).toHaveText('xs')
  })
})
