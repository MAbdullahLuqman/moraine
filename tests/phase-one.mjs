import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync('docs/source/phase-one-landing-pages.md', 'utf8')
const pages = JSON.parse(readFileSync('src/content/cms/phase-one.json', 'utf8'))
const blocks = source.split(/^# PAGE \d+ \| /m).slice(1)
assert.equal(pages.length, 5)
for (const [index, block] of blocks.entries()) {
  const clean = block.split('# Implementation checklist (not public copy)')[0]
  const publicCopy = clean.split('## Public page copy\n\n')[1].trim()
  const page = pages[index]
  assert.equal(
    `# ${page.title}\n\n${page.summary}\n\n${page.body}`,
    publicCopy,
    `${page.path}: exact supplied public copy`,
  )
  assert.equal(
    page.path,
    clean.match(/^URL: https:\/\/moraine\.systems(.+)$/m)[1],
  )
  assert.equal(page.seoTitle, clean.match(/^SEO title: (.+)$/m)[1])
  assert.equal(page.seoDescription, clean.match(/^Meta description: (.+)$/m)[1])
  assert.doesNotMatch(
    page.body,
    /Visual note \(not public\)|Implementation checklist|Primary intent:/,
  )
}
console.log(
  'All five Phase 1 pages match the supplied public copy and SEO fields exactly; implementation notes are excluded',
)
