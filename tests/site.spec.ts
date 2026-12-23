import { test, expect } from '@playwright/test'

test('homepage, navigation, demo, and published routes', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Move your AI conversations without starting over.',
  )
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    /noindex/,
  )
  for (const path of [
    '/pricing',
    '/security',
    '/privacy',
    '/community',
    '/about',
    '/download',
    '/help',
    '/transfer',
    '/trust',
    '/use-cases',
    '/transfer/chatgpt-to-claude',
    '/use-cases/developers',
    '/use-cases/researchers',
    '/use-cases/everyday-users',
    '/use-cases/organisations',
  ]) {
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
  }
  await expect(page.getByText('Sample page:')).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    /noindex/,
  )
})

test('drafts 404 and staging discovery files exclude routes', async ({
  page,
  request,
}) => {
  expect((await request.get('/compare/moraine-vs-mem0')).status()).toBe(404)
  expect((await request.get('/transfer/claude-to-chatgpt')).status()).toBe(404)
  expect(await (await request.get('/robots.txt')).text()).toContain(
    'Disallow: /',
  )
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain(
    'moraine.systems/transfer',
  )
  await page.goto('/')
  const internal = await page
    .locator('a[href^="/"]')
    .evaluateAll((nodes) => [
      ...new Set(
        nodes
          .map(
            (node) =>
              (node as HTMLAnchorElement).getAttribute('href')?.split('#')[0],
          )
          .filter(Boolean),
      ),
    ])
  for (const href of internal)
    expect((await request.get(href!)).status(), href!).toBeLessThan(400)
})

test('mobile menu is keyboard dismissible', async ({ page, isMobile }) => {
  test.skip(!isMobile)
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Open menu' })
  await menu.click()
  await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeVisible()
  await menu.focus()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('navigation', { name: 'Mobile' })).toHaveCount(0)
})

test('use case overview and help centre connect to published guidance', async ({
  page,
}) => {
  await page.goto('/use-cases')
  for (const audience of [
    'developers',
    'researchers',
    'everyday users',
    'organisations',
  ]) {
    await expect(
      page.getByRole('link', { name: `Explore ${audience}` }),
    ).toBeVisible()
  }
  await page.goto('/help')
  await page.getByText('Will every attachment transfer?').click()
  await expect(
    page.getByText(/manually reattach any missing files/),
  ).toBeVisible()
})

test('desktop header has direct navigation links', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile)
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Carry your work to any AI. Your context. Your choice.',
  )
  await expect(
    page.getByRole('navigation', { name: 'Primary' }).getByRole('link'),
  ).toHaveText(['How it works', 'Use cases', 'Pricing', 'Help'])
  await expect(page.locator('.cinematic-hero .hero-art')).toBeVisible()
  const heroBottom = await page
    .locator('.cinematic-hero')
    .evaluate((element) => element.getBoundingClientRect().bottom)
  expect(heroBottom).toBeLessThanOrEqual(page.viewportSize()!.height + 2)
  const stage = await page.locator('.hero-art .hero-flow').boundingBox()
  const copy = await page.locator('.hero-copy').boundingBox()
  const panel = await page.locator('.hero-flow-panel').boundingBox()
  const source = await page.locator('.hero-flow-source-area').boundingBox()
  expect(stage!.x).toBeGreaterThan(copy!.x + copy!.width)
  expect(panel!.x).toBeGreaterThan(source!.x + source!.width)
  expect(stage!.y + stage!.height).toBeLessThanOrEqual(
    page.viewportSize()!.height,
  )
  const [launch, research, trip, bug] = await Promise.all(
    ['Launch plan', 'Research notes', 'Trip ideas', 'Bug fix'].map((title) =>
      page.getByRole('button', { name: new RegExp(title) }).boundingBox(),
    ),
  )
  expect(launch!.x).toBeGreaterThan(research!.x + 50)
  expect(trip!.x).toBeGreaterThan(bug!.x + 50)
  expect(launch!.y).toBeLessThan(research!.y)
  expect(research!.y).toBeLessThan(trip!.y)
  expect(trip!.y).toBeLessThan(bug!.y)
})

test('feature explorer changes the explanation and illustration', async ({
  page,
}) => {
  await page.goto('/#features')
  const files = page.getByRole('button', { name: /Supported files/ })
  await files.click()
  await expect(files).toHaveAttribute('aria-expanded', 'true')
  await expect(
    page.getByRole('heading', { name: 'Keep relevant files in view.' }),
  ).toBeVisible()
  await expect(
    page.getByRole('img', {
      name: /Supported files: Review attachment selection/,
    }),
  ).toBeVisible()
  await page.getByRole('button', { name: /Export options/ }).click()
  await expect(page.getByText('SAVE MARKDOWN')).toBeVisible()
})

test('feature progress advances to the next item', async ({ page }) => {
  await page.clock.install()
  await page.goto('/#features')
  await expect(page.locator('.feature-active-line.is-playing')).toHaveCount(1)
  await page.clock.fastForward(4700)
  await expect(
    page.getByRole('button', { name: /Supported files/ }),
  ).toHaveAttribute('aria-expanded', 'true')
})

test('hero handoff preview prepares a draft', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#how-it-works')
  const flow = page.locator('#how-it-works')
  const chat = flow.getByRole('button', { name: /Launch plan/ })
  await chat.click()
  await expect(chat).toBeVisible()
  await expect(flow.getByText('Drop a chat here')).toBeVisible()
  await chat.press('Enter')
  await expect(flow.getByText('Launch plan selected')).toBeVisible()
  await expect(flow.locator('.hero-flow-chat')).toHaveCount(4)
  const brief = flow.getByRole('button', { name: 'Brief' })
  await brief.click()
  await expect(brief).toHaveAttribute('aria-pressed', 'true')
  await flow.getByRole('checkbox', { name: 'Include an example file' }).check()
  await flow.getByRole('button', { name: 'Drag to another AI' }).click()
  await expect(
    flow.getByText(
      'Brief handoff selected with an example file. Review before sending.',
    ),
  ).toBeVisible()
  await flow.getByRole('button', { name: 'Drag out as a file' }).click()
  await expect(
    flow.getByText('File option selected. No file is created in this example.'),
  ).toBeVisible()
  await expect(flow.locator('.hero-flow-draft')).toHaveCount(0)
  await expect(page.locator('.hero-flow')).toHaveCount(1)
  await expect(page.locator('.transfer-preview')).toContainText(
    'CLAUDE · SOURCE',
  )
  await expect(page.locator('.transfer-preview')).toContainText(
    'CHATGPT · DESTINATION',
  )
})

test('example chat follows the pointer into the Moraine sidebox', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#how-it-works')
  const flow = page.locator('#how-it-works')
  const chat = flow.getByRole('button', { name: /Launch plan/ })
  const connectors = flow.locator('.hero-flow-route > path')
  await expect(connectors).toHaveCount(1)
  await expect(connectors.first()).not.toHaveAttribute('d', '')
  const initialPath = await connectors.first().getAttribute('d')
  await expect(flow.locator('.hero-flow-chat')).toHaveCount(4)
  const source = (await chat.boundingBox())!
  const panel = (await flow.locator('.hero-flow-panel').boundingBox())!
  await page.mouse.move(
    source.x + source.width / 2,
    source.y + source.height / 2,
  )
  await page.mouse.down()
  await page.mouse.move(panel.x + panel.width / 2, panel.y + panel.height / 2, {
    steps: 12,
  })
  const dragged = (await chat.boundingBox())!
  expect(dragged.x).toBeGreaterThan(source.x + 50)
  await expect
    .poll(() => connectors.first().getAttribute('d'))
    .not.toBe(initialPath)
  await page.mouse.up()
  await expect(flow.getByText('Launch plan selected')).toBeVisible()
  await expect(chat).toBeHidden()
  await expect(connectors).toHaveCount(0)
})
