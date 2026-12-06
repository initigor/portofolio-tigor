// GitHub Pages: alamat seperti /blog/... harus jatuh ke index.html (aplikasi satu halaman).
import { copyFileSync, writeFileSync } from 'node:fs'

copyFileSync('dist/index.html', 'dist/404.html')
writeFileSync('dist/.nojekyll', '')
