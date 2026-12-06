import { Link } from 'react-router-dom'
import { formatDate } from '../content/posts.js'

// Satu baris tracklist: nomor, judul + ringkasan, tanggal dan lama baca.
export default function PostRow({ post, number }) {
  return (
    <li className="track">
      <Link to={`/blog/${post.slug}`} className="track-link">
        <span className="track-no">{String(number).padStart(2, '0')}</span>
        <span className="track-main">
          <span className="track-title">{post.title}</span>
          <span className="track-sum">{post.summary}</span>
        </span>
        <span className="track-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.minutes} mnt baca</span>
        </span>
      </Link>
    </li>
  )
}
