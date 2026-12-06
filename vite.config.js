import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `npm run deploy` membangun dengan mode "pages" supaya semua alamat
// memakai awalan /portofolio-tigor/ (alamat repo di GitHub Pages).
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/portofolio-tigor/' : '/',
  plugins: [react()],
  server: { port: 5173 },
}))
