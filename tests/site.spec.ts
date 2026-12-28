import { test, expect } from '@playwright/test'

test('homepage, navigation, demo, and published routes', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Carry your work to any AI. Your context. Your choice.',
  )
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    /noindex/,
  )
  const titles = new Set([await page.title()])
  for (const path of [
    '/pricing',
    '/security',
    '/privacy',
    '/community',
    '/about',
    '/download',
    '/help',
    '/transfer',
    '/export',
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
    await expect(page.locator('meta[name="description"]')).toHaveCount(1)
    const title = await page.title()
    expect(titles.has(title), `${path}: unique title`).toBe(false)
    titles.add(title)
  }
  await page.goto('/transfer/chatgpt-to-claude')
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
  for (const path of [
    '/context-preservation',
    '/conversation-brief',
    '/attachment-transfer',
    '/token-preview',
  ])
    expect((await request.get(path)).status(), path).toBe(404)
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
  await page.getByRole('button', { name: 'Close menu' }).focus()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('navigation', { name: 'Mobile' })).toHaveCount(0)
})

test('assistant showcase lists 25 sites and can pause', async ({ page }) => {
  await page.goto('/')
  const showcase = page.locator('.assistant-showcase')
  await expect(showcase.locator('ul').first().locator('li')).toHaveCount(25)
  await expect(
    showcase.locator('ul').first().getByText('ChatGPT'),
  ).toBeVisible()
  const pause = showcase.getByRole('button', { name: 'Pause names' })
  await pause.click()
  await expect(
    showcase.getByRole('button', { name: 'Resume names' }),
  ).toHaveAttribute('aria-pressed', 'true')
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
  const stage = await page.locator('.hero-art').boundingBox()
  const copy = await page.locator('.hero-copy').boundingBox()
  expect(stage!.x).toBeGreaterThanOrEqual(copy!.x + copy!.width)
  expect(stage!.y).toBeLessThan(page.viewportSize()!.height)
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
  if (page.viewportSize()!.width < 768)
    expect(dragged.y).toBeGreaterThan(source.y + 50)
  else expect(dragged.x).toBeGreaterThan(source.x + 50)
  await expect
    .poll(() => connectors.first().getAttribute('d'))
    .not.toBe(initialPath)
  await page.mouse.up()
  await expect(flow.getByText('Launch plan selected')).toBeVisible()
  await expect(chat).toBeHidden()
  await expect(connectors).toHaveCount(0)
})

test('homepage header contracts on scroll and expands at the top', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const header = page.getByRole('banner')
  await expect(header).toHaveAttribute('data-compact', 'false')
  await page.evaluate(() => window.scrollTo(0, 300))
  await expect(header).toHaveAttribute('data-compact', 'true')
  await page.evaluate(() => window.scrollTo(0, 0))
  await expect(header).toHaveAttribute('data-compact', 'false')
})

test('public pages share the homepage header and pricing has four plans', async ({
  page,
}) => {
  const readHeader = () =>
    page.locator('.site-header').evaluate((element) => {
      const style = getComputedStyle(element)
      const logo = element.querySelector('img')!
      return {
        radius: style.borderRadius,
        color: style.color,
        background: style.backgroundColor,
        width: style.width,
        logoWidth: getComputedStyle(logo).width,
      }
    })
  await page.goto('/')
  const reference = await readHeader()
  for (const path of [
    '/transfer',
    '/export',
    '/use-cases',
    '/help',
    '/pricing',
    '/about',
  ]) {
    await page.goto(path)
    expect(await readHeader(), `${path}: homepage header`).toEqual(reference)
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `${path}: no overflow`,
    ).toBe(true)
  }
  await page.goto('/pricing')
  await expect(page.locator('.pricing-plan')).toHaveCount(4)
  await expect(page.locator('.pricing-plan-featured h2')).toHaveText('Pro')
  await expect(page.getByText('Opening soon', { exact: true })).toHaveCount(3)
  await page.goto('/export')
  await expect(
    page
      .getByRole('navigation', { name: 'Footer Export', exact: true })
      .getByRole('link', { name: 'Export', exact: true }),
  ).toHaveAttribute('href', '/export')
})
