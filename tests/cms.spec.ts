import { test, expect } from '@playwright/test'
import phaseOne from '../src/content/cms/phase-one.json'

test.setTimeout(90000)

test('collections edit, preview, approve, publish exact revisions, and archive', async ({
  page,
  request,
  isMobile,
}) => {
  await page.goto('/admin/login')
  await page.getByLabel('Email', { exact: true }).fill('admin@example.test')
  await page.getByLabel('Password', { exact: true }).fill('test-password')
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await expect(page).toHaveURL(/\/admin$/)
  const initialize = page.getByRole('button', {
    name: 'Initialize page library',
  })
  if (await initialize.count()) {
    await initialize.click()
    await expect(initialize).toHaveCount(0)
  }
  for (const [family, count] of [
    ['transfer', 7],
    ['export', 6],
    ['use-cases', 5],
    ['features', 4],
  ] as const) {
    await page.goto(`/admin/${family}`)
    await expect(page.locator('.studio-library-row')).toHaveCount(count)
    await expect(
      page.locator('.studio-library-row').filter({ hasText: 'landing page' }),
    ).toHaveCount(family === 'features' ? 0 : 1)
  }

  const path = isMobile ? '/export/chatgpt-to-markdown' : '/export/chatgpt'
  const title = isMobile
    ? 'A Markdown copy for your next chapter'
    : 'Keep the conversation within reach'
  await page.goto(`/admin/pages${path}`)
  await page.getByRole('button', { name: 'Edit draft', exact: true }).click()
  await page.getByLabel('Title', { exact: true }).fill(title)
  await page
    .getByLabel('Body', { exact: true })
    .fill(
      '## Your next chapter\n\nPrepare and review the saved text before keeping it.\n\n| Format | Check |\n| --- | --- |\n| Markdown | Read the saved result |',
    )
  await page
    .getByLabel('Content review date')
    .fill(new Date().toISOString().slice(0, 10))
  await page.getByRole('button', { name: 'Preview', exact: true }).click()
  await expect(page.locator('.studio-preview h1')).toHaveText(title)
  await expect(page.locator('.studio-preview table')).toHaveCount(1)
  expect((await request.get(path)).status()).toBe(404)
  await page.getByRole('button', { name: 'Back to editor' }).click()
  await page.getByRole('button', { name: 'Save draft', exact: true }).click()
  await expect(
    page.getByText('Saved revision 2', { exact: true }),
  ).toBeVisible()
  expect((await request.get(path)).status()).toBe(404)
  await expect(
    page.getByRole('button', { name: 'Publish revision', exact: true }),
  ).toBeEnabled()
  await page
    .getByRole('button', { name: 'Publish revision', exact: true })
    .click()
  await expect(page.locator('.studio-message[role="status"]')).toContainText(
    'Approve saved revision 2',
  )
  expect((await request.get(path)).status()).toBe(404)
  await page.getByRole('button', { name: 'Approve saved revision' }).click()
  await expect(
    page.getByRole('button', { name: 'Publish revision', exact: true }),
  ).toBeEnabled()
  await page
    .getByRole('button', { name: 'Publish revision', exact: true })
    .click()
  await expect(
    page.getByRole('heading', { name: 'Revision 2 is live' }),
  ).toBeVisible()
  const live = await request.get(path)
  expect(live.status()).toBe(200)
  expect(await live.text()).toContain(title)
  const publicPage = await page.context().newPage()
  await publicPage.goto('/')
  await expect(
    publicPage
      .getByRole('navigation', { name: 'Footer Export', exact: true })
      .getByRole('link', {
        name: isMobile ? 'ChatGPT to Markdown' : 'ChatGPT',
        exact: true,
      }),
  ).toBeVisible()

  await page.getByRole('button', { name: 'Edit draft', exact: true }).click()
  await page
    .getByLabel('Title', { exact: true })
    .fill(`${title} — unpublished changes`)
  await page.getByRole('button', { name: 'Save draft', exact: true }).click()
  await expect(
    page.getByText('Saved revision 3', { exact: true }),
  ).toBeVisible()
  expect(await (await request.get(path)).text()).not.toContain(
    'unpublished changes',
  )
  await expect(
    page.getByRole('button', { name: 'Publish revision', exact: true }),
  ).toBeEnabled()
  await page.getByLabel('Saved revision').selectOption('2')
  await expect(page.getByLabel('Title', { exact: true })).toHaveValue(title)
  page.once('dialog', (dialog) => dialog.accept())
  await page.getByRole('button', { name: 'Archive page', exact: true }).click()
  await expect(
    page.getByRole('button', { name: 'Restore as draft' }),
  ).toBeVisible()
  expect((await request.get(path)).status()).toBe(404)
  await publicPage.reload()
  await expect(
    publicPage
      .getByRole('navigation', { name: 'Footer Export', exact: true })
      .getByRole('link', {
        name: isMobile ? 'ChatGPT to Markdown' : 'ChatGPT',
        exact: true,
      }),
  ).toHaveCount(0)
  await publicPage.close()

  await page.goto('/admin/pages/transfer/gemini-to-claude')
  await page.getByRole('button', { name: 'Approve saved revision' }).click()
  await expect(page.locator('.studio-message[role="status"]')).toContainText(
    'content review date',
  )
  expect((await request.get('/transfer/gemini-to-claude')).status()).toBe(404)
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
})

test('the supplied five pages import exactly as reviewed drafts', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'One import suffices for the shared fixture database')
  await page.goto('/admin/login')
  await page.getByLabel('Email', { exact: true }).fill('admin@example.test')
  await page.getByLabel('Password', { exact: true }).fill('test-password')
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await page.waitForURL(/\/admin$/)
  await page
    .getByRole('button', { name: 'Import Phase 1 copy', exact: true })
    .click()
  await expect(
    page.locator('.studio-source-import [role="status"]'),
  ).toContainText('new revisions imported')
  for (const imported of phaseOne) {
    await page.goto(`/admin/pages${imported.path}`)
    await expect(page.getByLabel('Title', { exact: true })).toHaveValue(
      imported.title,
    )
    await expect(page.getByLabel('Summary', { exact: true })).toHaveValue(
      imported.summary,
    )
    await expect(page.getByLabel('Body', { exact: true })).toHaveValue(
      imported.body,
    )
    await expect(page.getByLabel('SEO title', { exact: true })).toHaveValue(
      imported.seoTitle,
    )
    await expect(page.locator('.studio-publication')).toContainText(
      'Approval required',
    )
  }
  await page.goto('/admin/pages/export/gemini')
  await page
    .getByRole('button', { name: 'Publish revision', exact: true })
    .click()
  await expect(page.locator('.studio-message[role="status"]')).toContainText(
    'Approve saved revision',
  )
  await expect(
    page.getByRole('heading', { name: 'Publication review', exact: true }),
  ).toBeFocused()
  await page.getByRole('button', { name: 'Approve saved revision' }).click()
  await expect(page.locator('.studio-message[role="status"]')).toContainText(
    'Revision 2 approved.',
  )
  await page.getByRole('button', { name: 'Preview', exact: true }).click()
  await expect(page.locator('.studio-preview h1')).toHaveText(
    'Gemini conversation exporter',
  )
  await expect(page.locator('.studio-preview')).not.toContainText(
    'Implementation overview',
  )
})

test('feature drafts can be edited and saved without publication', async ({
  page,
  request,
  isMobile,
}) => {
  await page.goto('/admin/login')
  await page.getByLabel('Email', { exact: true }).fill('admin@example.test')
  await page.getByLabel('Password', { exact: true }).fill('test-password')
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
  await page.waitForURL(/\/admin$/)
  await page
    .getByRole('navigation', { name: 'Admin', exact: true })
    .getByRole('link', { name: 'Features' })
    .click()
  await expect(page.locator('.studio-library-row')).toHaveCount(4)
  const path = isMobile ? '/context-preservation' : '/conversation-brief'
  await page.goto(`/admin/pages${path}`)
  await page.getByRole('button', { name: 'Edit draft', exact: true }).click()
  const title = isMobile
    ? 'Context preservation draft for review'
    : 'Conversation Brief draft for review'
  await page.getByLabel('Title', { exact: true }).fill(title)
  await page.getByRole('button', { name: 'Save draft', exact: true }).click()
  await expect(
    page.getByText('Saved revision 2', { exact: true }),
  ).toBeVisible()
  await page.reload()
  await expect(page.getByLabel('Title', { exact: true })).toHaveValue(title)
  expect((await request.get(path)).status()).toBe(404)
})
