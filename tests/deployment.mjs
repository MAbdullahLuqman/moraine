import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const config = JSON.parse(readFileSync('wrangler.json', 'utf8'))
assert.equal(config.name, 'moraine')
assert.equal(
  config.services.find((service) => service.binding === 'WORKER_SELF_REFERENCE')
    ?.service,
  config.name,
  'OpenNext self-reference must target the Worker being deployed',
)
console.log('Cloudflare Worker name and self-reference match')
