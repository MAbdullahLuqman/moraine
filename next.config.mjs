import createMDX from '@next/mdx'
import redirects from './src/config/redirects.json' with { type: 'json' }

const withMDX = createMDX({ extension: /\.mdx?$/ })

export default withMDX({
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
