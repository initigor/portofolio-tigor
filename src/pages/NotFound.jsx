import { Link } from 'react-router-dom'
import usePageTitle from '../components/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Tidak ditemukan')
  return (
    <div className="wrap page">
      <h1>Halaman tidak ditemukan</h1>
      <p className="lede">Alamat ini tidak ada, atau tulisannya sudah dipindah.</p>
      <p><Link className="go" to="/blog">Ke daftar tulisan <span aria-hidden="true">→</span></Link></p>
    </div>
  )
}
