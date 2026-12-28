import { test, expect } from '@playwright/test'

test('a visitor support request reaches the private admin inbox', async ({
  page,
  isMobile,
}) => {
  const name = isMobile ? 'Mobile support visitor' : 'Desktop support visitor'
  const email = isMobile
    ? 'mobile-support@example.test'
    : 'desktop-support@example.test'
  const message =
    'My prepared conversation is missing an original PDF. How should I reattach it?'
  await page.goto('/help')
  const form = page.getByRole('form', { name: 'Send a support request' })
  await form.getByLabel('Your name', { exact: true }).fill(name)
  await form.getByLabel('Email address', { exact: true }).fill(email)
  await form.getByLabel('Your message', { exact: true }).fill(message)
  await form.getByRole('button', { name: 'Send help request' }).click()
  await expect(form.getByRole('status')).toContainText(
    'Your request has been received.',
  )
  await page.goto('/admin/inbox')
  await expect(page).toHaveURL(/\/admin\/login$/)
  await page.getByLabel('Email', { exact: true }).fill('admin@example.test')
  await page.getByLabel('Password', { exact: true }).fill('test-password')
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await page.waitForURL(/\/admin$/)
  await page.goto('/admin/inbox')
  const card = page
    .locator('.studio-inbox-message')
    .filter({ has: page.getByRole('heading', { name, exact: true }) })
  await expect(card).toContainText(message)
  await expect(
    card.getByRole('link', { name: email, exact: true }),
  ).toHaveAttribute('href', /mailto:/)
  await card.getByLabel('Request status').selectOption('resolved')
  await expect(card.getByLabel('Request status')).toHaveValue('resolved')
  await page.reload()
  await expect(card.getByLabel('Request status')).toHaveValue('resolved')
})
