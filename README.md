# Portofolio (template kosong)

React + JavaScript (Vite). Tema hitam, minimalis.

## Menjalankan

```powershell
npm install
npm run dev
```

Buka http://localhost:5173. Untuk versi produksi: `npm run build`.

## Mengisi konten

Semua teks ada di `src/content/`:

- `site.js`: nama, perkenalan, kontak, riwayat pendidikan, hobi dan bakat.
- `posts.js`: daftar tulisan blog. Salin satu objek, ganti isinya, taruh paling atas.

Teks dengan garis titik-titik di layar adalah placeholder. Garis itu hilang kalau kamu menghapus class `ph` di komponennya.

## Halaman

| Alamat | Isi |
| --- | --- |
| `/` | Sambutan, pendidikan, hobi dan bakat, tulisan terbaru |
| `/blog` | Daftar semua tulisan |
| `/blog/:slug` | Satu tulisan |
| `/kontak` | Email dan tautan sosial |

Saat di-deploy, atur hosting agar semua alamat diarahkan ke `index.html` (single page app).
