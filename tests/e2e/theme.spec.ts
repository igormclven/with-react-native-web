import { expect, test } from '@playwright/test'

test.describe('theme', () => {
  test.use({ colorScheme: 'dark' })

  test('honours the system preference without JavaScript', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      colorScheme: 'dark',
    })
    const page = await context.newPage()
    await page.goto('/')

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const background = await page.evaluate(
      () => getComputedStyle(document.body).backgroundColor,
    )
    expect(background).toBe('rgb(14, 14, 17)')
    await context.close()
  })

  test('switches theme, persists it and survives a reload', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error' || message.type() === 'warning') {
        errors.push(`${message.type()}: ${message.text()}`)
      }
    })
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

    await page.goto('/')
    await page.getByRole('button', { name: 'Light theme' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'light')
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe(
      'light',
    )

    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(
      page.getByRole('button', { name: 'Light theme' }),
    ).toHaveAttribute('aria-pressed', 'true')

    await page.getByRole('button', { name: 'Dark theme' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe(
      'dark',
    )
    expect(errors).toEqual([])
  })

  test('can return to the system theme with the keyboard', async ({ page }) => {
    await page.goto('/')
    const system = page.getByRole('button', { name: 'System theme' })
    await system.focus()
    await page.keyboard.press('Enter')
    await expect(system).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  })
})
