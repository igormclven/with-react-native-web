import { expect, test } from '@playwright/test'

test.describe('home page', () => {
  test('renders the showcase from the server with no console errors', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error' || message.type() === 'warning') {
        errors.push(`${message.type()}: ${message.text()}`)
      }
    })
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

    const response = await page.goto('/')
    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle('React Native for Web on Next.js')
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'React Native for Web on Next.js App Router',
      }),
    ).toBeVisible()
    await expect(page.getByRole('banner')).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()
    await expect(page.getByTestId('platform-badge')).toHaveText(
      'web resolution (.web.tsx)',
    )
    expect(errors).toEqual([])
  })

  test('server HTML carries the react-native-web stylesheet and theme script', async ({
    request,
  }) => {
    const html = await (await request.get('/')).text()
    expect(html.match(/<style id="react-native-stylesheet">/g)?.length).toBe(1)
    expect(html).toContain('stylesheet-group')
    expect(html).toContain('--color-surface')
    expect(html).toContain('theme-script')
    expect(html).toContain('React Native for Web on Next.js App Router')
  })

  test('navigates client-side between home, alternate and streaming', async ({
    page,
  }) => {
    await page.goto('/')
    await page.evaluate(() => {
      ;(window as unknown as { __marker?: number }).__marker = 1
    })
    await page
      .getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: 'Alternate' })
      .click()
    await expect(page).toHaveURL(/\/alternate$/)
    await expect(
      page.getByRole('heading', { level: 1, name: 'Alternate Page' }),
    ).toBeVisible()
    expect(
      await page.evaluate(
        () => (window as unknown as { __marker?: number }).__marker === 1,
      ),
    ).toBe(true)

    await page
      .getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: 'Home' })
      .click()
    await expect(page).toHaveURL(/\/$/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('universal Text href link renders an anchor and navigates', async ({
    page,
  }) => {
    await page.goto('/')
    const link = page.getByTestId('universal-link')
    await expect(link).toHaveAttribute('href', '/alternate')
    await expect(link.evaluate((element) => element.tagName)).resolves.toBe('A')
    await link.click()
    await expect(page).toHaveURL(/\/alternate$/)
  })

  test('has no horizontal overflow on small and large viewports', async ({
    page,
  }) => {
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/')
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(1)
    }
  })
})
