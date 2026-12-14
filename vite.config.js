import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { pages, pageMetadata } from './src/data/seo.js'

const paths = Object.keys(pages)
const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

function withMetadata(html, path) {
  const { title, url, tags, schema } = pageMetadata(path)
  const head = [
    '<title>' + escapeHtml(title) + '</title>',
    '<link rel="canonical" href="' + url + '" />',
    ...Object.entries(tags).map(([key, value]) => {
      const attr = key.startsWith('og:') ? 'property' : 'name'
      return '<meta ' + attr + '="' + key + '" content="' + escapeHtml(value) + '" />'
    }),
    '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>',
  ]
  return html.replace('<!-- page metadata -->', () => head.join('\n    '))
}

function portfolioPages() {
  return {
    name: 'portfolio-pages',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (ctx.server) return withMetadata(html, (ctx.originalUrl || ctx.path).split('?')[0])
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url.split('?')[0]
        if (path !== '/' && paths.includes(path)) req.url = path + '/index.html'
        next()
      })
    },
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      const template = index.source
      index.source = withMetadata(template, '/')
      for (const path of paths.slice(1)) {
        this.emitFile({ type: 'asset', fileName: path.slice(1) + '/index.html', source: withMetadata(template, path) })
      }
      const entries = paths.map(path => '  <url><loc>' + pageMetadata(path).url + '</loc></url>')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...entries, '</urlset>', '',
      ].join('\n') })
    },
  }
}

export default defineConfig({
  plugins: [react(), portfolioPages()],
})
