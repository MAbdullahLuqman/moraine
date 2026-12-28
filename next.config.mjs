import createMDX from '@next/mdx'
import redirects from './src/config/redirects.json' with { type: 'json' }

const withMDX = createMDX({ extension: /\.mdx?$/ })

export default withMDX({
  experimental: { serverActions: { bodySizeLimit: '5mb' } },
  distDir: process.env.PLAYWRIGHT_TEST ? '.next-playwright' : '.next',
  typescript: {
    tsconfigPath: process.env.PLAYWRIGHT_TEST
      ? 'tsconfig.playwright.json'
      : 'tsconfig.json',
  },
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  redirects: async () => redirects,
  headers: async () =>
    process.env.NEXT_PUBLIC_DEPLOYMENT_ENV === 'production'
      ? []
      : [
          {
            source: '/:path*',
            headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
          },
        ],
})
