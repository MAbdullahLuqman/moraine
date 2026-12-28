import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const output = '.next/server/app'
const manifest = JSON.parse(
  readFileSync('.next/server/app-paths-manifest.json', 'utf8'),
)
for (const route of [
  '/(marketing)/page',
  '/transfer/page',
  '/transfer/[pair]/page',
  '/export/page',
  '/export/[slug]/page',
  '/[feature]/page',
  '/use-cases/page',
  '/use-cases/[slug]/page',
  '/admin/page',
  '/admin/login/page',
  '/admin/[section]/page',
  '/admin/pages/[...path]/page',
])
  assert.ok(manifest[route], `${route}: production route compiled`)
for (const path of [
  'admin',
  'admin/login',
  'transfer/claude-to-chatgpt',
  'compare/moraine-vs-mem0',
  'developers',
  'teams',
]) {
  assert.ok(
    !existsSync(`${output}/${path}.html`),
    `${path}: no cached private or draft HTML`,
  )
}
assert.doesNotMatch(readFileSync(`${output}/sitemap.xml.body`, 'utf8'), /<url>/)
assert.ok(
  readFileSync(`${output}/robots.txt.body`, 'utf8').includes('Disallow: /'),
)
console.log(
  'Production route, private-page, draft, and staging discovery checks passed; browser tests cover rendered page metadata and links',
)
