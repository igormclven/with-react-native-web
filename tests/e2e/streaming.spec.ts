import { expect, test } from '@playwright/test'

test.describe('streaming route', () => {
  test('streams the slow card inside Suspense with late styles', async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error' || message.type() === 'warning') {
        errors.push(`${message.type()}: ${message.text()}`)
      }
    })
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

    const response = await page.goto('/streaming')
    expect(response?.status()).toBe(200)
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Streaming SSR with react-native-web',
      }),
    ).toBeVisible()
    await expect(page.getByTestId('streamed-card')).toBeVisible()
    await expect(page.getByTestId('streamed-card')).toContainText(
      'Streamed Card',
    )
    await expect(page.getByTestId('streamed-card')).toContainText('$42.00')

    const boxShadow = await page
      .getByTestId('streamed-card')
      .evaluate((element) => getComputedStyle(element).boxShadow)
    expect(boxShadow).not.toBe('none')
    expect(errors).toEqual([])
  })

  test('server HTML contains the streamed card after the shell', async ({
    request,
  }) => {
    const html = await (await request.get('/streaming')).text()
    const styleTags = html.match(/<style id="react-native-stylesheet">/g) ?? []
    expect(styleTags.length).toBeGreaterThanOrEqual(1)
    expect(html).toContain('Streamed Card')
    expect(html).toContain('stream-skeleton')
  })
})
