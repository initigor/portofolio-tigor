import { site } from '../content/site.js'
import usePageTitle from '../components/usePageTitle.js'

export default function Contact() {
  usePageTitle('Kontak')
  return (
    <div className="wrap page contact">
      <header className="page-head">
        <h1>Kontak</h1>
        <p className="lede">{site.contactIntro}</p>
      </header>
      <ul className="rows">
        <li className="row">
          <span className="row-when">Email</span>
          <a className="contact-val" href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        {site.links.map((l) => (
          <li key={l.label} className="row">
            <span className="row-when">{l.label}</span>
            <a className="contact-val" href={l.href} target="_blank" rel="noreferrer">{l.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
