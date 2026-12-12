import { Link, NavLink } from 'react-router-dom'
import { site } from '../content/site.js'

export default function Header() {
  return (
    <header className="bar">
      <div className="wrap bar-in">
        <Link to="/" className="mark" aria-label={`${site.name}, ke beranda`}>
          <span>{site.name}</span>
          <span className="nim">{site.nim}</span>
        </Link>
        <nav aria-label="Utama" className="nav">
          <Link to="/#pendidikan">Pendidikan</Link>
          <Link to="/#hobi">Hobi</Link>
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/kontak">Kontak</NavLink>
        </nav>
      </div>
    </header>
  )
}
