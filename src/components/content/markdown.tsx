import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export function Markdown({
  source,
  availablePaths,
}: {
  source: string
  availablePaths?: string[]
}) {
  return (
    <div className="article-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          h2: ({ children, node }) => (
            <h2 id={`section-${node?.position?.start.line}`}>{children}</h2>
          ),
          table: ({ children }) => (
            <div className="article-table">
              <table>{children}</table>
            </div>
          ),
          a: ({ children, href }) => {
            const local =
              href?.replace(
                /^https:\/\/(?:www\.)?moraine\.systems(?=\/|$)/,
                '',
              ) || '/'
            if (
              availablePaths &&
              local.startsWith('/') &&
              !availablePaths.includes(local.split('#')[0] || '/')
            )
              return <span>{children}</span>
            const install = href?.startsWith(
              'https://chromewebstore.google.com/',
            )
            return (
              <a
                href={local}
                className={
                  install ? 'button button-primary article-install' : undefined
                }
                target={install ? '_blank' : undefined}
                rel={
                  href?.startsWith('http') ? 'noopener noreferrer' : undefined
                }
              >
                {children}
              </a>
            )
          },
        }}
      >
        {source}
      </ReactMarkdown>
    </div>
  )
}
