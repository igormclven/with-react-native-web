import { expect, test } from '@playwright/test'

test.describe('alternate page and 404', () => {
  test('alternate page renders and links back home', async ({ page }) => {
    const response = await page.goto('/alternate')
    expect(response?.status()).toBe(200)
    await expect(
      page.getByRole('heading', { level: 1, name: 'Alternate Page' }),
    ).toBeVisible()
    await page.getByRole('button', { name: 'Go back home' }).click()
    await expect(page).toHaveURL(/\/$/)
  })

  test('404 page is styled and returns HTTP 404', async ({ page }) => {
    const response = await page.goto('/definitely-not-a-page')
    expect(response?.status()).toBe(404)
    await expect(
      page.getByRole('heading', { level: 1, name: 'Page not found' }),
    ).toBeVisible()
    await expect(page.getByRole('banner')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Back home' })).toBeVisible()
  })
})
