import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const output = '.next/server/app'
const pages = [
  'index',
  'download',
  'help',
  'transfer',
  'trust',
  'use-cases',
  'pricing',
  'security',
  'privacy',
  'community',
  'about',
  'transfer/chatgpt-to-claude',
  'use-cases/developers',
  'use-cases/researchers',
  'use-cases/everyday-users',
  'use-cases/organisations',
]
const titles = new Set()
for (const page of pages) {
  const html = readFileSync(`${output}/${page}.html`, 'utf8')
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `${page}: one H1`)
  assert.match(html, /rel="canonical"/, `${page}: canonical`)
  assert.match(html, /name="description"/, `${page}: description`)
  assert.match(html, /noindex/, `${page}: staging noindex`)
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
  assert.ok(title && !titles.has(title), `${page}: unique title`)
  titles.add(title)
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)/g)) {
    const target = href === '/' ? 'index' : href.slice(1)
    assert.ok(
      existsSync(`${output}/${target}.html`),
      `${page}: ${href} resolves`,
    )
  }
}
assert.match(
  readFileSync(`${output}/transfer/chatgpt-to-claude.html`, 'utf8'),
  /Sample page/,
)
const home = readFileSync(`${output}/index.html`, 'utf8')
assert.doesNotMatch(
  home,
  /id="demo"|Interactive playground|Transfer playground/,
)
assert.match(home, /id="how-it-works"/)
assert.match(home, /25 assistants/)
assert.match(home, /Move a chat in 30 seconds/)
assert.match(home, /Moraine in 82 seconds, with sound/)
const pricing = readFileSync(`${output}/pricing.html`, 'utf8')
assert.match(pricing, /Paid prices, limits, entitlements, and availability/)
for (const page of ['pricing', 'security', 'privacy'])
  assert.match(readFileSync(`${output}/${page}.html`, 'utf8'), /noindex/)
assert.ok(!existsSync(`${output}/transfer/claude-to-chatgpt.html`))
assert.ok(!existsSync(`${output}/compare/moraine-vs-mem0.html`))
assert.ok(!existsSync(`${output}/developers.html`))
assert.ok(!existsSync(`${output}/teams.html`))
assert.doesNotMatch(readFileSync(`${output}/sitemap.xml.body`, 'utf8'), /<url>/)
assert.ok(
  readFileSync(`${output}/robots.txt.body`, 'utf8').includes('Disallow: /'),
)
console.log('Static page, metadata, draft, and staging checks passed')
