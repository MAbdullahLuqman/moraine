export function GET() {
  return new Response(
    '# Moraine Systems\n\nMoraine is a Chrome extension for preparing AI conversation transfers in the browser.\n\n- Home: /\n- Transfer directory: /transfer\n- Trust: /trust\n- Product claims and compatibility should be verified against current documentation.\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  )
}
