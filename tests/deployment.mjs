import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const config = JSON.parse(readFileSync('wrangler.json', 'utf8'))
const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
assert.ok(pkg.dependencies['@opennextjs/cloudflare'])
assert.ok(pkg.devDependencies.wrangler)
assert.equal(config.build.command, 'npm run build:worker')
assert.equal(pkg.scripts['build:worker'], 'opennextjs-cloudflare build')
assert.equal(pkg.scripts.build, 'opennextjs-cloudflare build')
assert.equal(pkg.scripts['build:next'], 'next build --webpack')
assert.ok(
  existsSync('.open-next/.build/open-next.config.mjs'),
  'Cloudflare deploy requires the compiled OpenNext configuration',
)
assert.ok(
  existsSync(config.main),
  'OpenNext must generate the Worker entrypoint',
)
assert.ok(
  existsSync(config.assets.directory),
  'OpenNext must generate the Worker assets',
)
assert.equal(config.name, 'moraine')
assert.equal(
  config.services.find((service) => service.binding === 'WORKER_SELF_REFERENCE')
    ?.service,
  config.name,
  'OpenNext self-reference must target the Worker being deployed',
)
console.log(
  'Cloudflare build tooling, generated Worker, assets, and self-reference checks passed',
)
