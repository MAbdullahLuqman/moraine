import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:3100' },
  projects: [
    {
      name: 'desktop',
      testIgnore: '**/cms.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile',
      testIgnore: '**/cms.spec.ts',
      use: { ...devices['iPhone 13'], browserName: 'chromium' },
    },
    {
      name: 'cms-desktop',
      testMatch: '**/cms.spec.ts',
      dependencies: ['desktop', 'mobile'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'cms-mobile',
      testMatch: '**/cms.spec.ts',
      dependencies: ['desktop', 'mobile'],
      use: { ...devices['iPhone 13'], browserName: 'chromium' },
    },
  ],
  // Publishing tests mutate the shared fixture; run them after public link checks.
  webServer: [
    {
      command: 'node tests/fixtures/auth-server.mjs',
      url: 'http://127.0.0.1:54329/health',
    },
    {
      command: './node_modules/.bin/next dev --hostname 127.0.0.1 --port 3100',
      url: 'http://127.0.0.1:3100',
      env: {
        PLAYWRIGHT_TEST: '1',
        NEXT_PUBLIC_SUPABASE_URL: 'http://127.0.0.1:54329',
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'test-publishable-key',
        ADMIN_USER_IDS: '11111111-1111-4111-8111-111111111111',
      },
      timeout: 120000,
    },
  ],
})
