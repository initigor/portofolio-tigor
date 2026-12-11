import { Link, useParams } from 'react-router-dom'
import { posts, formatDate } from '../content/posts.js'
import usePageTitle from '../components/usePageTitle.js'
import Inline from '../components/Inline.jsx'
import Math from '../components/Math.jsx'
import NotFound from './NotFound.jsx'

function Block({ b }) {
  switch (b.type) {
    case 'h2':
      return <h2>{b.text}</h2>
    case 'h3':
      return <h3>{b.text}</h3>
    case 'ul':
      return <ul>{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>
    case 'ol':
      return <ol>{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ol>
    case 'math':
      return <Math tex={b.tex} />
    case 'table':
      return (
        <div className="table-wrap" tabIndex={0}>
          <table>
            <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>{r.map((c, i) => <td key={i}><Inline text={c} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'video':
      return (
        <figure className="video">
          <video controls preload="metadata" playsInline aria-label={b.label}>
            <source src={b.src} type="video/mp4" />
            Peramban kamu tidak mendukung video ini.
          </video>
        </figure>
      )
    case 'code':
      return <pre tabIndex={0}><code>{b.text}</code></pre>
    default:
      return <p><Inline text={b.text} /></p>
  }
}

export default function Post() {
  const { slug } = useParams()
  const i = posts.findIndex((p) => p.slug === slug)
  const post = posts[i]
  usePageTitle(post ? post.title : 'Tidak ditemukan')
  if (!post) return <NotFound />

  const newer = posts[i - 1]
  const older = posts[i + 1]

  return (
    <article className="wrap page article">
      <div className="article-col">
      <Link to="/blog" className="back"><span aria-hidden="true">←</span> Semua tulisan</Link>
      <header className="article-head">
        <h1>{post.title}</h1>
        <p className="article-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.minutes} mnt baca</span>
        </p>
      </header>
      <div className="prose">
        {post.body.map((b, k) => <Block key={k} b={b} />)}
      </div>
      {(newer || older) && <nav className="pager" aria-label="Tulisan lain">
        {newer ? <Link to={`/blog/${newer.slug}`}><small>Lebih baru</small>{newer.title}</Link> : <span />}
        {older ? <Link to={`/blog/${older.slug}`}><small>Lebih lama</small>{older.title}</Link> : <span />}
      </nav>}
      </div>
    </article>
  )
}
