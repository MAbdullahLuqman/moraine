import { createServer } from 'node:http'
import { createTestDatabase } from './database.mjs'

const db = await createTestDatabase()
let pending = Promise.resolve()
const rpcParameters = {
  cms_is_admin: [],
  cms_public_pages: [],
  cms_public_page: ['p_path'],
  cms_initialize: ['p_pages'],
  cms_save_revision: ['p_path', 'p_expected', 'p_content'],
  cms_approve_revision: ['p_path', 'p_revision'],
  cms_queue_publication: ['p_path', 'p_revision'],
  cms_process_publication: ['p_id'],
  cms_archive_page: ['p_path', 'p_archived'],
  cms_submit_support: ['p_name', 'p_email', 'p_topic', 'p_message'],
  cms_update_support: ['p_id', 'p_status'],
}

const adminId = '11111111-1111-4111-8111-111111111111'
const user = (admin) => ({
  id: admin ? adminId : '22222222-2222-4222-8222-222222222222',
  email: admin ? 'admin@example.test' : 'reader@example.test',
  email_confirmed_at: '2026-12-28T00:00:00Z',
  aud: 'authenticated',
  role: 'authenticated',
  app_metadata: {},
  user_metadata: {},
  created_at: '2026-12-28T00:00:00Z',
})

createServer(async (request, response) => {
  response.setHeader('Content-Type', 'application/json')
  if (request.url === '/health') return response.end('{}')
  if (request.url.startsWith('/rest/v1/')) {
    const task = pending.then(async () => {
      const token = request.headers.authorization
      const id =
        token === 'Bearer test-admin-token'
          ? adminId
          : token === 'Bearer test-reader-token'
            ? '22222222-2222-4222-8222-222222222222'
            : ''
      try {
        const result = await db.transaction(async (tx) => {
          await tx.query(
            "select set_config('request.jwt.claim.sub', $1, true)",
            [id],
          )
          await tx.exec(`set local role ${id ? 'authenticated' : 'anon'}`)
          const url = new URL(request.url, 'http://127.0.0.1')
          const name = url.pathname.split('/').at(-1)
          if (url.pathname.includes('/rpc/')) {
            if (!Object.hasOwn(rpcParameters, name))
              throw new Error('Unknown RPC')
            let body = ''
            for await (const chunk of request) body += chunk
            const input = JSON.parse(body || '{}')
            const values = rpcParameters[name].map((key) =>
              typeof input[key] === 'object'
                ? JSON.stringify(input[key])
                : input[key],
            )
            return (
              await tx.query(
                `select public.${name}(${values.map((_, index) => `$${index + 1}`).join(',')}) as result`,
                values,
              )
            ).rows[0].result
          }
          if (
            ![
              'cms_pages',
              'cms_revisions',
              'cms_publications',
              'cms_support_messages',
            ].includes(name)
          )
            throw new Error('Unknown table')
          let rows = (await tx.query(`select * from public.${name}`)).rows
          for (const [key, value] of url.searchParams)
            if (value.startsWith('eq.'))
              rows = rows.filter((row) => String(row[key]) === value.slice(3))
          const order = url.searchParams.get('order')?.split('.')
          if (order)
            rows.sort(
              (a, b) =>
                (a[order[0]] < b[order[0]]
                  ? -1
                  : a[order[0]] > b[order[0]]
                    ? 1
                    : 0) * (order[1] === 'desc' ? -1 : 1),
            )
          if (url.searchParams.has('limit'))
            rows = rows.slice(0, Number(url.searchParams.get('limit')))
          return request.headers.accept?.includes('vnd.pgrst.object')
            ? (rows[0] ?? null)
            : rows
        })
        response.end(JSON.stringify(result))
      } catch (error) {
        response.writeHead(400)
        response.end(
          JSON.stringify({
            code: error.code ?? 'P0001',
            message: error.message,
          }),
        )
      }
    })
    pending = task.catch(() => {})
    await task
    return
  }
  if (request.url === '/storage/v1/object/list/site-images')
    return response.end('[]')
  if (request.url === '/auth/v1/token?grant_type=password') {
    let body = ''
    for await (const chunk of request) body += chunk
    const { email, password } = JSON.parse(body)
    if (
      password === 'test-password' &&
      ['admin@example.test', 'reader@example.test'].includes(email)
    ) {
      const admin = email === 'admin@example.test'
      return response.end(
        JSON.stringify({
          access_token: admin ? 'test-admin-token' : 'test-reader-token',
          refresh_token: 'unused-test-refresh-token',
          token_type: 'bearer',
          expires_in: 3600,
          user: user(admin),
        }),
      )
    }
  }
  if (request.url === '/auth/v1/user') {
    const token = request.headers.authorization
    if (token === 'Bearer test-admin-token')
      return response.end(JSON.stringify(user(true)))
    if (token === 'Bearer test-reader-token')
      return response.end(JSON.stringify(user(false)))
  }
  response.writeHead(401)
  response.end(
    JSON.stringify({
      message: 'Invalid credentials',
      code: 'invalid_credentials',
    }),
  )
}).listen(54329, '127.0.0.1')
