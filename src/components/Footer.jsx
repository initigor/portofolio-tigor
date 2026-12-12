import { Link } from 'react-router-dom'
import { site } from '../content/site.js'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <p>{site.name} <span className="nim">{site.nim}</span></p>
        <ul className="foot-links">
          <li><Link to="/kontak">Kontak</Link></li>
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          {site.links.map((l) => (
            <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
