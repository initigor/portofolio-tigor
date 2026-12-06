import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scroll ke atas saat pindah halaman, atau ke bagian yang dituju (#hash).
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
