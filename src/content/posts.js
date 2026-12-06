// Cara menambah tulisan: salin satu objek di bawah, ganti isinya, taruh di paling atas.
// Jenis blok isi:
//   'p' paragraf, 'h2' / 'h3' subjudul, 'ul' / 'ol' daftar (items),
//   'table' tabel (head, rows), 'math' rumus LaTeX (tex), 'code' kode (text),
//   'video' video (src di folder public, label untuk pembaca layar).
// Di dalam teks: **tebal** dan *miring*.

const tex = String.raw

export const posts = [
  {
    slug: 'kompleksitas-komputasi',
    title: 'Kenapa Komputer Juga Bisa Kewalahan? Mengenal Kompleksitas Komputasi',
    summary:
      'Kenapa Google Maps menemukan rute tercepat dalam sekejap, sementara menyusun jadwal kuliah yang sempurna terasa sangat sulit? Pengantar kompleksitas komputasi, dari Big-O sampai P vs NP.',
    date: '2026-12-06',
    minutes: 8,
    body: [
      { type: 'p', text: 'Komputer bisa menyelesaikan hampir semua masalah yang kita berikan, tetapi sebagian masalah butuh waktu lebih lama dari umur alam semesta. Perbedaan antara masalah yang "mudah" dan yang "mustahil dalam praktik" itulah yang dipelajari dalam **kompleksitas komputasi**.' },
      { type: 'p', text: 'Pernah bertanya kenapa Google Maps menemukan rute tercepat dalam sekejap, sementara menyusun jadwal kuliah yang sempurna untuk seluruh kampus terasa sangat sulit, bahkan bagi superkomputer? Tulisan ini mengajak kamu mengenal ide di balik pertanyaan itu, dari sudut pandang anak informatika, dengan bahasa yang tidak perlu latar belakang IT. Rumus dan istilah pentingnya tetap kita bahas, tetapi pelan-pelan.' },
      { type: 'p', text: 'Pembahasannya berakar dari **teori bahasa dan automata**, cabang informatika yang mempelajari "seberapa pintar" sebuah mesin hitung dan apa saja yang bisa (dan tidak bisa) ia kerjakan.' },

      { type: 'video', src: '/videos/kompleksitas-komputasi.mp4', label: 'Video: Kenapa Komputer Juga Bisa Kewalahan? Mengenal Kompleksitas Komputasi' },

      { type: 'h2', text: 'Apa Itu Kompleksitas Komputasi?' },
      { type: 'p', text: 'Kompleksitas komputasi mengukur **sumber daya yang dibutuhkan untuk menyelesaikan suatu masalah**, terutama **waktu** (berapa banyak langkah) dan **ruang** (berapa banyak memori), dibandingkan dengan besar masalahnya.' },
      { type: 'p', text: 'Ada dua pertanyaan yang sering tertukar:' },
      { type: 'ul', items: [
        '**Bisakah masalah ini diselesaikan sama sekali?** Ini urusan *computability* (kemampuan dihitung). Beberapa masalah terbukti tidak bisa diselesaikan oleh program apa pun, misalnya Halting Problem: tidak ada program yang bisa memastikan program lain pasti berhenti atau tidak.',
        '**Kalau bisa, seberapa cepat dan hemat?** Ini urusan kompleksitas.',
      ] },
      { type: 'p', text: 'Analogi sederhananya: mencari satu nama di daftar absen 30 orang itu cepat, tinggal baca dari atas. Mencari satu nama di buku telepon sejuta orang tetap bisa dilakukan, tetapi kalau caranya salah (membaca satu per satu), kamu butuh waktu sangat lama. Masalahnya sama, hanya ukurannya yang membesar. Kompleksitas komputasi bertanya: **seberapa cepat kerja bertambah ketika masalah membesar?**' },

      { type: 'h2', text: 'Bagaimana Cara Mengukurnya?' },
      { type: 'p', text: 'Ukurannya bukan detik, karena detik tergantung pada kecepatan laptop. Yang dihitung adalah **jumlah langkah** sebagai fungsi dari **ukuran input**, yang biasa ditulis **n**.' },
      { type: 'ul', items: [
        '**Kompleksitas waktu T(n):** jumlah langkah yang dibutuhkan untuk input berukuran n.',
        '**Kompleksitas ruang S(n):** jumlah memori yang dibutuhkan untuk input berukuran n.',
      ] },
      { type: 'p', text: 'Karena langkah bisa berbeda-beda tergantung "nasib" inputnya, biasanya kita memakai **kasus terburuk (worst case)**. Mencari nama di daftar berisi n orang paling banyak butuh n langkah, yaitu ketika namanya ada di urutan terakhir atau tidak ada sama sekali.' },

      { type: 'h3', text: 'Notasi Big-O' },
      { type: 'p', text: 'Kita tidak peduli pada angka-angka kecil seperti "3n + 5". Yang penting adalah **bentuk pertumbuhannya** ketika n sangat besar. Itulah gunanya notasi Big-O:' },
      { type: 'math', tex: tex`f(n) = O(g(n)) \iff \exists\, c > 0,\ n_0 : \; f(n) \le c \cdot g(n) \ \text{untuk semua } n \ge n_0` },
      { type: 'p', text: 'Artinya, mulai dari ukuran n tertentu, f(n) tidak akan melampaui g(n) dikalikan konstanta. Contoh:' },
      { type: 'math', tex: tex`T(n) = 3n^2 + 5n + 2 \;\Rightarrow\; T(n) = O(n^2)` },
      { type: 'p', text: 'Suku yang paling besar menang, dan konstanta diabaikan. Selain Big-O (batas atas), ada **Ω** (batas bawah) dan **Θ** (batas pas, atas dan bawah sekaligus).' },

      { type: 'h3', text: 'Bentuk pertumbuhan yang sering muncul' },
      { type: 'table', head: ['Notasi', 'Nama', 'Contoh sehari-hari'], rows: [
        ['O(1)', 'Konstan', 'Membuka laci nomor tertentu'],
        ['O(log n)', 'Logaritmik', 'Mencari kata di kamus dengan membelah halaman'],
        ['O(n)', 'Linear', 'Membaca daftar absen dari atas ke bawah'],
        ['O(n log n)', 'Linearitmik', 'Mengurutkan data dengan cara yang efisien'],
        ['O(n²)', 'Kuadratik', 'Mencocokkan setiap orang dengan setiap orang lain'],
        ['O(2ⁿ)', 'Eksponensial', 'Mencoba semua kombinasi ya/tidak dari n pilihan'],
        ['O(n!)', 'Faktorial', 'Mencoba semua urutan kunjungan n kota'],
      ] },

      { type: 'h3', text: 'Kenapa eksponensial itu menakutkan' },
      { type: 'p', text: 'Kelompok **polinomial** (n, n², n³, dan seterusnya) dianggap **praktis**. Kelompok **eksponensial** (2ⁿ, n!) dianggap **tidak praktis**. Lihat bedanya ketika n membesar:' },
      { type: 'table', head: ['n', 'n² langkah', '2ⁿ langkah'], rows: [
        ['10', '100', '1.024'],
        ['20', '400', 'sekitar 1 juta'],
        ['50', '2.500', 'sekitar 1,1 × 10¹⁵'],
        ['100', '10.000', 'sekitar 1,3 × 10³⁰'],
      ] },
      { type: 'p', text: 'Andaikan komputermu melakukan satu miliar langkah per detik. Untuk n = 50, algoritma 2ⁿ butuh sekitar 13 hari. Untuk n = 100, ia butuh sekitar 4 × 10¹³ tahun, ribuan kali umur alam semesta (sekitar 1,4 × 10¹⁰ tahun). Komputer yang dua kali lebih cepat tidak menolong banyak, karena eksponensial menelan semua peningkatan kecepatan.' },

      { type: 'h2', text: 'Apa Hubungannya dengan Teori Bahasa dan Automata?' },
      { type: 'p', text: 'Teori bahasa dan automata mempelajari "mesin hitung" imajiner dari yang paling sederhana sampai yang paling kuat. Kompleksitas komputasi menambahkan satu pertanyaan: **berapa mahal biaya kerja tiap mesin itu?**' },

      { type: 'h3', text: 'Mesin Turing sebagai penggaris bersama' },
      { type: 'p', text: 'Kelas-kelas kompleksitas didefinisikan memakai **Mesin Turing**, model komputer paling dasar dalam teori komputasi. Satu "langkah" berarti satu gerakan mesin, dan satu "memori" berarti satu kotak pita. Dengan penggaris yang sama, masalah-masalah yang berbeda bisa dibandingkan secara adil.' },

      { type: 'h3', text: 'Makin kuat mesinnya, makin mahal (atau mustahil) biayanya' },
      { type: 'p', text: 'Masalah yang kita ajukan ke mesin berbentuk: "apakah string *w* termasuk dalam bahasa *L*?" Berikut tingkatan bahasa dalam hierarki Chomsky beserta biaya menjawabnya:' },
      { type: 'table', head: ['Kelas bahasa', 'Mesin pengenal', 'Biaya menentukan keanggotaan string'], rows: [
        ['Reguler', 'DFA / NFA', 'Linear, O(n), dengan memori konstan pada DFA'],
        ['Bebas konteks', 'PDA', 'Polinomial, O(n³) dengan algoritma CYK'],
        ['Sensitif konteks', 'Linear Bounded Automaton', 'Sangat mahal (PSPACE-complete)'],
        ['Rekursif enumerabel', 'Mesin Turing', 'Tidak bisa diputuskan (undecidable)'],
      ] },
      { type: 'p', text: 'Sebagai gambaran, DFA hanya membaca string satu kali dari kiri ke kanan, jadi biayanya sebanding dengan panjang string. Untuk bahasa bebas konteks yang tata bahasanya sudah dalam bentuk normal Chomsky, algoritma CYK membutuhkan:' },
      { type: 'math', tex: tex`T(n) = O(n^3 \cdot |G|)` },
      { type: 'p', text: 'dengan n panjang string dan |G| ukuran tata bahasanya. Karena n³ adalah polinomial, semua bahasa reguler dan bebas konteks termasuk masalah yang "mudah".' },

      { type: 'h3', text: 'Ledakan state: dari NFA ke DFA' },
      { type: 'p', text: 'Dalam teori automata, NFA dan DFA terbukti sama kuatnya: keduanya mengenali bahasa reguler. Tetapi **biaya konversinya** bisa meledak. NFA dengan n state kadang membutuhkan DFA dengan sampai 2ⁿ state:' },
      { type: 'math', tex: tex`|Q_{DFA}| \le 2^{|Q_{NFA}|}` },
      { type: 'p', text: 'NFA dengan 30 state bisa menjadi DFA dengan lebih dari satu miliar state. Sama-sama "bisa", tetapi harganya sangat berbeda. Inilah contoh nyata bahwa kuat saja belum cukup, kita juga perlu bertanya soal efisiensi.' },

      { type: 'h3', text: 'Deterministik vs non-deterministik' },
      { type: 'p', text: 'DFA dan NFA punya "kembaran" di level Mesin Turing: **DTM** (deterministik, selalu satu langkah pasti) dan **NTM** (non-deterministik, boleh "menebak" banyak cabang sekaligus). Perbedaan keduanya ternyata menjadi akar dari pertanyaan paling terkenal di ilmu komputer, yaitu **P vs NP**, yang kita bahas berikutnya.' },

      { type: 'h3', text: 'Hanya masalah yang bisa diputuskan yang layak diukur' },
      { type: 'p', text: 'Kompleksitas hanya bermakna untuk masalah yang *decidable*, yaitu yang punya algoritma yang selalu berhenti dengan jawaban ya atau tidak. Masalah *undecidable* seperti Halting Problem tidak punya algoritma sama sekali, jadi membicarakan kecepatannya tidak ada gunanya.' },

      { type: 'h2', text: 'Empat Kelas Masalah: P, NP, NP-Hard, dan NP-Complete' },
      { type: 'p', text: 'Para ilmuwan mengelompokkan masalah berdasarkan seberapa sulit ia diselesaikan. Untuk menyederhanakan, kelas-kelas ini biasanya dibahas untuk **decision problem**, yaitu masalah dengan jawaban "ya" atau "tidak".' },

      { type: 'h3', text: 'P: mudah diselesaikan' },
      { type: 'p', text: '**P** (Polynomial time) adalah kumpulan masalah yang bisa **diselesaikan** oleh komputer biasa (deterministik) dalam waktu polinomial.' },
      { type: 'math', tex: tex`P = \bigcup_{k \ge 1} \text{TIME}(n^k)` },
      { type: 'p', text: 'Contohnya mengurutkan nama, mencari rute terpendek di peta (algoritma Dijkstra), atau mengecek apakah sebuah string cocok dengan tata bahasa bebas konteks (CYK). Masalah di P dianggap "mudah" karena waktunya masih masuk akal ketika datanya membesar.' },

      { type: 'h3', text: 'NP: mudah diperiksa' },
      { type: 'p', text: '**NP** (Nondeterministic Polynomial time) adalah kumpulan masalah yang jawabannya bisa **diperiksa** dalam waktu polinomial, walau menemukannya mungkin sulit. Secara formal, ia dikenali oleh Mesin Turing non-deterministik dalam waktu polinomial:' },
      { type: 'math', tex: tex`NP = \bigcup_{k \ge 1} \text{NTIME}(n^k)` },
      { type: 'p', text: 'Analogi paling mudah adalah **Sudoku**. Mengisi Sudoku kosong yang besar bisa memakan waktu berjam-jam, tetapi kalau ada orang menyerahkan Sudoku yang sudah terisi, kamu cukup mengecek tiap baris, kolom, dan kotak, dan itu cepat. "Sulit ditemukan, mudah diperiksa" adalah ciri khas NP.' },
      { type: 'p', text: 'Karena masalah yang bisa diselesaikan cepat pasti bisa diperiksa cepat, maka **P ⊆ NP**.' },

      { type: 'h3', text: 'Reduksi: mengubah satu masalah menjadi masalah lain' },
      { type: 'p', text: 'Untuk membandingkan tingkat kesulitan, kita memakai **reduksi polinomial**. Masalah A dapat direduksi ke masalah B jika setiap contoh A bisa diubah menjadi contoh B dalam waktu polinomial:' },
      { type: 'math', tex: tex`A \le_p B` },
      { type: 'p', text: 'Artinya, B **paling tidak sesulit** A. Kalau kamu punya cara cepat menyelesaikan B, kamu otomatis punya cara cepat menyelesaikan A. Idenya mirip menerjemahkan soal ke bahasa yang kamu kuasai, asalkan proses menerjemahkannya cepat.' },

      { type: 'h3', text: 'NP-Hard: sulitnya minimal sama dengan seluruh NP' },
      { type: 'p', text: 'Masalah disebut **NP-Hard** jika **semua** masalah di NP bisa direduksi ke masalah itu. Jadi ia setidaknya sesulit masalah mana pun di NP. Catatan penting: NP-Hard **tidak harus berada di NP**. Ia bahkan bisa tidak bisa diputuskan sama sekali, seperti Halting Problem, atau berupa masalah optimasi seperti "cari rute terpendek yang melewati semua kota".' },

      { type: 'h3', text: 'NP-Complete: yang tersulit di dalam NP' },
      { type: 'p', text: 'Masalah disebut **NP-Complete** jika memenuhi dua syarat sekaligus:' },
      { type: 'ol', items: [
        'Ia berada di **NP** (jawabannya bisa diperiksa cepat).',
        'Ia **NP-Hard** (semua masalah NP bisa direduksi ke dia).',
      ] },
      { type: 'math', tex: tex`\text{NP-Complete} = \text{NP} \cap \text{NP-Hard}` },
      { type: 'p', text: 'Masalah NP-Complete pertama yang dibuktikan adalah **SAT** (apakah ada pemberian nilai benar/salah yang membuat sebuah rumus logika bernilai benar), lewat teorema Cook-Levin. Contoh lain: Clique, Vertex Cover, Hamiltonian Cycle, dan versi "ya/tidak" dari Traveling Salesman. Untuk membuktikan masalah baru NP-Complete, caranya dua langkah: tunjukkan ia di NP, lalu reduksi dari masalah NP-Complete yang sudah dikenal.' },

      { type: 'h3', text: 'Ringkasan keempatnya' },
      { type: 'table', head: ['Kelas', 'Intinya', 'Contoh'], rows: [
        ['P', 'Bisa diselesaikan dengan cepat', 'Mengurutkan data, rute terpendek'],
        ['NP', 'Jawaban bisa diperiksa dengan cepat', 'Sudoku, SAT'],
        ['NP-Hard', 'Minimal sesulit semua masalah NP, tidak harus di NP', 'Traveling Salesman (optimasi), Halting Problem'],
        ['NP-Complete', 'Ada di NP dan NP-Hard sekaligus', 'SAT, Clique, Vertex Cover'],
      ] },

      { type: 'h3', text: 'Pertanyaan senilai satu juta dolar: P = NP?' },
      { type: 'p', text: 'Belum ada yang tahu apakah masalah yang mudah diperiksa pasti juga mudah diselesaikan. Jika **satu saja** masalah NP-Complete ternyata bisa diselesaikan dalam waktu polinomial, maka **semua** masalah di NP juga bisa, dan itu berarti P = NP. Hampir semua ahli menduga P ≠ NP, tetapi belum ada yang berhasil membuktikannya. Pertanyaan ini termasuk salah satu dari tujuh Millennium Prize Problems dengan hadiah US$1 juta dari Clay Mathematics Institute.' },
      { type: 'p', text: 'Dampaknya besar. Kalau P = NP, banyak hal yang kita anggap sulit (misalnya memecahkan sebagian sandi) menjadi mudah. Kalau P ≠ NP, kita punya kepastian bahwa sebagian masalah memang tidak punya jalan pintas.' },

      { type: 'h2', text: 'Penutup' },
      { type: 'p', text: 'Kompleksitas komputasi mengajarkan bahwa "bisa dihitung" belum tentu "praktis dihitung". Beberapa poin yang perlu diingat:' },
      { type: 'ul', items: [
        'Kompleksitas mengukur **berapa banyak langkah dan memori** yang dibutuhkan, sebagai fungsi dari ukuran masalah **n**, dan dinyatakan dengan notasi **Big-O**.',
        'Pertumbuhan **polinomial** (n, n², n³) dianggap praktis, sedangkan **eksponensial** (2ⁿ, n!) cepat menjadi mustahil.',
        'Dalam teori bahasa dan automata, makin kuat sebuah mesin, makin mahal atau makin tidak mungkin ia dipakai untuk memutuskan masalah, dan **Mesin Turing** menjadi penggaris bersama untuk mengukurnya.',
        '**P** adalah masalah yang cepat diselesaikan, **NP** adalah masalah yang cepat diperiksa, **NP-Hard** adalah masalah yang minimal sesulit seluruh NP, dan **NP-Complete** adalah yang tersulit di dalam NP.',
        'Apakah **P = NP** masih menjadi pertanyaan terbuka terbesar di ilmu komputer.',
      ] },
      { type: 'p', text: 'Lain kali kamu melihat aplikasi yang bisa menyusun rute atau jadwal dengan cepat, ingatlah bahwa di baliknya ada orang-orang yang bekerja keras mencari cara agar masalah yang tampak mustahil menjadi cukup mudah. Dan jika kamu penasaran, mulailah dari pertanyaan sederhana: *seberapa cepat kerja bertambah kalau masalahnya membesar?*' },
    ],
  },
]

export function formatDate(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
