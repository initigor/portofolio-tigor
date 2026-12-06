import katex from 'katex'
import 'katex/dist/katex.min.css'

// Rumus LaTeX ditulis sendiri di posts.js, jadi aman dirender sebagai HTML.
export default function Math({ tex }) {
  const html = katex.renderToString(tex, { displayMode: true, throwOnError: false })
  return <div className="math" role="math" aria-label={tex} dangerouslySetInnerHTML={{ __html: html }} />
}
