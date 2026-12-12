import { Link } from 'react-router-dom'
import { site, education, talents } from '../content/site.js'
import { posts } from '../content/posts.js'
import PostRow from '../components/PostRow.jsx'
import usePageTitle from '../components/usePageTitle.js'

export default function Home() {
  usePageTitle('')
  const latest = posts.slice(0, 3)

  return (
    <>
      <section className="hero wrap" aria-labelledby="salam">
        <h1 id="salam" className="rise" style={{ '--i': 0 }}>
          {site.greeting} {site.name}.
        </h1>
        <p className="lede rise" style={{ '--i': 1 }}>{site.intro}</p>
        <p className="nim-line rise" style={{ '--i': 1 }}>
          <span>NIM</span> <span className="nim">{site.nim}</span>
        </p>
        <p className="rise" style={{ '--i': 2 }}>
          <Link className="go" to="/blog">Baca blog <span aria-hidden="true">→</span></Link>
        </p>

        <ul className="sheet rise" style={{ '--i': 3 }} aria-label="Ringkasan">
          <li><a href="#hobi"><span>Drum</span><span>Profesional</span></a></li>
          <li><a href="#hobi"><span>Produksi musik</span><span>Amatir</span></a></li>
          <li><a href="#pendidikan"><span>Teknik Informatika</span><span>Universitas Hasanuddin</span></a></li>
        </ul>
      </section>

      <section id="pendidikan" className="block wrap" aria-labelledby="h-pendidikan">
        <h2 id="h-pendidikan">Riwayat pendidikan</h2>
        <ol className="rows">
          {education.map((e) => (
            <li key={e.school} className="row">
              <span className="row-when">{e.period}</span>
              <span className="row-main">
                <strong>{e.school}</strong>
                <span>{e.program}</span>
              </span>
              <span className="row-note">{e.note}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="hobi" className="block wrap" aria-labelledby="h-hobi">
        <h2 id="h-hobi">Hobi &amp; bakat</h2>
        <ul className="rows">
          {talents.map((t) => (
            <li key={t.id} className="row talent">
              <span className="row-when talent-level">{t.level}</span>
              <span className="row-main">
                <strong>{t.title}</strong>
                <span>{t.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="block wrap" aria-labelledby="h-terbaru">
        <h2 id="h-terbaru">Tulisan terbaru</h2>
        <div className="side">
          <ol className="tracks">
            {latest.map((p, i) => (
              <PostRow key={p.slug} post={p} number={posts.length - i} />
            ))}
          </ol>
          <p className="more"><Link className="go" to="/blog">Semua tulisan <span aria-hidden="true">→</span></Link></p>
        </div>
      </section>
    </>
  )
}
