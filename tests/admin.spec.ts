import { test, expect } from '@playwright/test'

test('admin redirects anonymous visitors and rejects forged sessions', async ({
  page,
  context,
}) => {
  await page.goto('/admin')
  await expect(page).toHaveURL(/\/admin\/login$/)
  await expect(
    page.getByRole('heading', { name: 'Admin sign in' }),
  ).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    /noindex/,
  )
  await context.addCookies([
    {
      name: 'moraine-admin',
      value: 'forged',
      domain: '127.0.0.1',
      path: '/admin',
    },
  ])
  await page.goto('/admin')
  await expect(page).toHaveURL(/\/admin\/login\?error=session$/)
  await expect(
    page.getByRole('heading', { name: 'Your site, at a glance.' }),
  ).toHaveCount(0)
})

test('approved admin signs in with an HttpOnly cookie and signs out', async ({
  page,
  context,
}) => {
  await page.goto('/admin/login')
  await page.getByLabel('Email', { exact: true }).fill('admin@example.test')
  await page.getByLabel('Password', { exact: true }).fill('test-password')
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await expect(page).toHaveURL(/\/admin$/)
  await expect(
    page.getByRole('heading', { name: 'Your site, at a glance.' }),
  ).toBeVisible()
  for (const label of ['Published pages', 'Noindex samples', 'Draft routes']) {
    await expect(page.getByText(label)).toBeVisible()
  }
  await expect(
    page
      .getByRole('navigation', { name: 'Admin' })
      .getByRole('link', { name: /Transfers/ }),
  ).toHaveAttribute('href', '/admin/transfer')
  await expect(page.getByRole('button', { name: /publish|save/i })).toHaveCount(
    0,
  )
  const session = (await context.cookies()).find(
    (cookie) => cookie.name === 'moraine-admin',
  )
  expect(session).toMatchObject({
    httpOnly: true,
    sameSite: 'Strict',
    path: '/admin',
  })
  expect(await page.evaluate(() => document.cookie)).not.toContain(
    'moraine-admin',
  )
  await page.getByRole('button', { name: 'Sign out' }).click()
  await expect(page).toHaveURL(/\/admin\/login$/)
  expect(
    (await context.cookies()).some((cookie) => cookie.name === 'moraine-admin'),
  ).toBe(false)
  await page.goto('/admin')
  await expect(page).toHaveURL(/\/admin\/login$/)
})

test('invalid credentials and authenticated non-admins cannot enter', async ({
  page,
  context,
}) => {
  for (const [email, password] of [
    ['admin@example.test', 'wrong-password'],
    ['reader@example.test', 'test-password'],
  ]) {
    await page.goto('/admin/login')
    await page.getByLabel('Email', { exact: true }).fill(email)
    await page.getByLabel('Password', { exact: true }).fill(password)
    await page.getByRole('button', { name: 'Sign in', exact: true }).click()
    await expect(page).toHaveURL(/error=credentials$/)
    await expect(page.locator('.admin-login').getByRole('alert')).toHaveText(
      'Unable to sign in with these credentials.',
    )
    expect(
      (await context.cookies()).some(
        (cookie) => cookie.name === 'moraine-admin',
      ),
    ).toBe(false)
  }
  await context.addCookies([
    {
      name: 'moraine-admin',
      value: 'test-reader-token',
      domain: '127.0.0.1',
      path: '/admin',
    },
  ])
  await page.goto('/admin')
  await expect(page).toHaveURL(/error=session$/)
})
