import { z } from 'zod'
import redirectsConfig from './redirects.json'

const routeSchema = z.object({
  path: z.string().regex(/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/),
  status: z.enum(['published', 'sample', 'draft']),
  title: z.string().min(1),
})

const proposed = [
  '/context-preservation',
  '/conversation-brief',
  '/attachment-transfer',
  '/token-preview',
  '/transfer/claude-to-chatgpt',
  '/transfer/chatgpt-to-gemini',
  '/transfer/gemini-to-chatgpt',
  '/transfer/claude-to-gemini',
  '/transfer/gemini-to-claude',
  '/transfer/chatgpt-to-perplexity',
  '/transfer/chatgpt-to-deepseek',
  '/transfer/chatgpt-to-grok',
  '/transfer/perplexity-to-claude',
  '/transfer/chatgpt-to-notebooklm',
  '/transfer/aistudio-to-claude',
  '/compare/moraine-vs-threadport',
  '/compare/moraine-vs-contextswitchai',
  '/compare/moraine-vs-continue-ai',
  '/compare/moraine-vs-sortbase',
  '/compare/moraine-vs-native-memory-import',
  '/compare/moraine-vs-mem0',
  '/migration-pilot',
  '/enterprise',
  '/export/chatgpt',
  '/export/gemini',
  '/export/grok',
  '/export/chatgpt-to-markdown',
  '/export/claude-conversation',
  '/api',
  '/docs',
  '/changelog',
  '/guides',
] as const

export const routes = routeSchema.array().parse([
  {
    path: '/',
    status: 'published',
    title: 'Moraine | Move your AI conversations',
  },
  {
    path: '/download',
    status: 'published',
    title: 'Download Moraine for Chrome',
  },
  { path: '/pricing', status: 'sample', title: 'Moraine pricing status' },
  { path: '/community', status: 'published', title: 'Moraine community' },
  { path: '/about', status: 'published', title: 'About Moraine' },
  { path: '/security', status: 'sample', title: 'Moraine security overview' },
  { path: '/privacy', status: 'sample', title: 'Moraine privacy overview' },
  { path: '/transfer', status: 'published', title: 'AI assistant transfers' },
  {
    path: '/export',
    status: 'published',
    title: 'AI conversation export guides',
  },
  { path: '/trust', status: 'published', title: 'Moraine trust center' },
  { path: '/help', status: 'published', title: 'Moraine help centre' },
  { path: '/use-cases', status: 'published', title: 'Moraine use cases' },
  {
    path: '/use-cases/developers',
    status: 'published',
    title: 'Moraine for developers',
  },
  {
    path: '/use-cases/researchers',
    status: 'published',
    title: 'Moraine for researchers',
  },
  {
    path: '/use-cases/everyday-users',
    status: 'published',
    title: 'Moraine for everyday users',
  },
  {
    path: '/use-cases/organisations',
    status: 'published',
    title: 'Moraine for organisations',
  },
  {
    path: '/transfer/chatgpt-to-claude',
    status: 'sample',
    title: 'ChatGPT to Claude transfer sample',
  },
  ...proposed.map((path) => ({
    path,
    status: 'draft',
    title: path.split('/').at(-1)!.replaceAll('-', ' '),
  })),
])

if (new Set(routes.map((route) => route.path)).size !== routes.length)
  throw new Error('Duplicate route')

export const publicRoutes = routes.filter(
  (route) => route.status === 'published',
)
export const redirects = z
  .array(
    z.object({
      source: z.string().startsWith('/'),
      destination: z.string().startsWith('/'),
      permanent: z.boolean(),
    }),
  )
  .parse(redirectsConfig)
if (redirects.some((redirect) => redirect.source === redirect.destination))
  throw new Error('Self redirect')
