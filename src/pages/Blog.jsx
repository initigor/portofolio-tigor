import { posts } from '../content/posts.js'
import PostRow from '../components/PostRow.jsx'
import usePageTitle from '../components/usePageTitle.js'

export default function Blog() {
  usePageTitle('Blog')
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>Blog</h1>
        <p className="lede">Penjelasan materi yang kupelajari, ditulis supaya enak dibaca ulang.</p>
      </header>
      {posts.length === 0 ? (
        <p className="empty">Belum ada tulisan. Tambahkan yang pertama di <code>src/content/posts.js</code>.</p>
      ) : (
        <ol className="tracks">
          {posts.map((p, i) => (
            <PostRow key={p.slug} post={p} number={posts.length - i} />
          ))}
        </ol>
      )}
    </div>
  )
}
