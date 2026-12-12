import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Direct visits need a document even when the static host has no SPA rewrite.
const stories = [
  { path: 'votex', title: 'VoteX', image: 'votex/tour/02-candidates.jpg',
    description: 'How Lee Gabriel Isidro built a student election platform with ballot receipts and voter feedback analysis.' },
  { path: 'liwanag', title: 'LIWANAG', image: 'liwanag/tour/street-illumination.jpg',
    description: 'How Lee Gabriel Isidro mapped street lighting in Balanga City using React and readings from a sensor prototype.' },
]

function caseStudyPages() {
  return {
    name: 'case-study-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = bundle['index.html'].source
      for (const story of stories) {
        const title = `${story.title} · Lee Gabriel Isidro`
        const url = `https://leeisidro.me/${story.path}`
        const source = html
          .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
          .replace(/(<link rel="canonical" href=")[^"]+/, `$1${url}`)
          .replace(/(<meta property="og:url" content=")[^"]+/, `$1${url}`)
          .replace(/(<meta property="og:title" content=")[^"]+/, `$1${title}`)
          .replace(/(<meta property="og:image" content=")[^"]+/, `$1https://leeisidro.me/${story.image}`)
          .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]+/g, `$1${story.description}`)
        this.emitFile({ type: 'asset', fileName: `${story.path}/index.html`, source })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), caseStudyPages()],
})
