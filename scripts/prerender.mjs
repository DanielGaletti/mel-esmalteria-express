// Grava o HTML já renderizado em dist/, para o Google e o WhatsApp lerem o conteúdo sem JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
const { render } = await import('../.ssr/entry-server.js')
const html = readFileSync('dist/index.html', 'utf8')
if (!html.includes('<!--app-->')) throw new Error('Marcador <!--app--> não encontrado em dist/index.html')
writeFileSync('dist/index.html', html.replace('<!--app-->', () => render()))
const url = html.match(/rel="canonical" href="([^"]+)"/)[1]
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>\n`)
writeFileSync('dist/.nojekyll', '')
rmSync('.ssr', { recursive: true, force: true })
console.log('Página pré-renderizada para', url)
