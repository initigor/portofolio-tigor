// Cara menambah tulisan: salin satu objek di bawah, ganti isinya, taruh di paling atas.
// Jenis blok isi:
//   'p' paragraf, 'h2' / 'h3' subjudul, 'ul' / 'ol' daftar (items),
//   'table' tabel (head, rows), 'math' rumus LaTeX (tex), 'code' kode (text),
//   'video' video (src di folder public, label untuk pembaca layar).
// Di dalam teks: **tebal**, *miring*, dan `kode`.

const tex = String.raw

export const posts = [
  {
    slug: 'teori-bahasa-formal-dan-automata',
    title: 'Teori Bahasa Formal dan Automata: Ternyata Dipakai di Mana-Mana',
    summary:
      '"Ini nanti dipakai di mana sih?" Dari fitur Ctrl+F, kompiler, sampai lampu lalu lintas: pemanfaatan teori bahasa formal dan automata, lengkap dengan rumusnya.',
    date: '2026-12-11',
    minutes: 6,
    body: [
      { type: 'p', text: 'Waktu pertama kali kuliah Teori Bahasa dan Otomata, banyak mahasiswa informatika bertanya: "Ini nanti dipakai di mana sih?" Jawabannya mengejutkan: hampir semua software yang kamu pakai sehari-hari menyimpan ide dari mata kuliah ini. Mulai dari fitur Ctrl+F, kompiler, sampai lampu lalu lintas. Di tulisan ini aku bahas pemanfaatannya dengan bahasa sederhana, tapi tetap lengkap dengan rumusnya.' },

      { type: 'h2', text: '1. Bekal Dasar: Bahasa dan Mesin' },
      { type: 'p', text: 'Sebelum masuk ke penerapan, kita samakan istilah dulu.' },
      { type: 'ul', items: [
        '**Alfabet (Σ)** adalah himpunan simbol yang boleh dipakai. Contoh: Σ = {0, 1}.',
        '**String** adalah rangkaian simbol dari alfabet, misalnya `0110`.',
        '**Σ∗** adalah himpunan semua string yang mungkin dibuat dari Σ.',
        '**Bahasa (L)** adalah himpunan string yang "dianggap benar", dengan L ⊆ Σ∗.',
      ] },
      { type: 'p', text: 'Jadi dalam teori ini, "bahasa" tidak harus bahasa manusia. Himpunan semua kode Python yang valid pun adalah sebuah bahasa.' },

      { type: 'h3', text: 'Finite Automata: Mesin Paling Sederhana' },
      { type: 'p', text: 'Mesin ini membaca string simbol demi simbol dan hanya "mengingat" posisi state-nya saat ini. Secara formal, Deterministic Finite Automata (DFA) adalah 5-tuple:' },
      { type: 'math', tex: tex`M = (Q, \Sigma, \delta, q_0, F)` },
      { type: 'table', head: ['Simbol', 'Arti'], rows: [
        ['Q', 'Himpunan state'],
        ['Σ', 'Alfabet input'],
        ['δ : Q × Σ → Q', 'Fungsi transisi'],
        ['q₀', 'State awal'],
        ['F ⊆ Q', 'Himpunan state akhir (penerima)'],
      ] },
      { type: 'p', text: 'Bahasa yang dikenali mesin M:' },
      { type: 'math', tex: tex`L(M) = \{\, w \in \Sigma^* \mid \delta^*(q_0, w) \in F \,\}` },
      { type: 'p', text: 'Artinya, sebuah string diterima kalau setelah dibaca sampai habis, mesin berhenti di state akhir.' },
      { type: 'p', text: '**Contoh:** DFA yang menerima string biner dengan jumlah angka 1 genap. Mesin ini hanya perlu dua state: q₀ (jumlah 1 genap, sekaligus state awal dan akhir) dan q₁ (jumlah 1 ganjil). Membaca `0` tidak mengubah state, sedangkan membaca `1` membuat mesin berpindah antara q₀ dan q₁. String `1011` berakhir di q₁ sehingga ditolak, sedangkan `1001` berakhir di q₀ sehingga diterima.' },
      { type: 'p', text: 'Mesin ini tidak perlu menyimpan seluruh string. Ia cukup mengingat satu hal: genap atau ganjil.' },

      { type: 'h2', text: '2. Kompiler: Penerapan Paling Klasik' },
      { type: 'p', text: 'Saat kamu menekan tombol "Run", kompiler atau interpreter bekerja dalam beberapa tahap, dan hampir setiap tahap memakai teori bahasa formal:' },
      { type: 'ol', items: [
        '**Analisis leksikal (lexer).** Kode dipecah menjadi potongan bermakna yang disebut token (kata kunci, nama variabel, angka, operator). Tahap ini memakai **regular expression** dan **finite automata**. Contoh pola nama variabel: `[a-zA-Z_][a-zA-Z0-9_]*`. Artinya, diawali huruf atau garis bawah, lalu diikuti huruf, angka, atau garis bawah sebanyak apa pun.',
        '**Analisis sintaks (parser).** Token disusun menjadi pohon struktur dan diperiksa apakah susunannya sah menurut aturan bahasa. Tahap ini memakai **Context Free Grammar** dan **Pushdown Automata**. Inilah yang memunculkan pesan `syntax error`.',
        '**Analisis semantik dan pembuatan kode.** Pohon dari parser diperiksa maknanya (misalnya tipe data) lalu diterjemahkan ke kode mesin.',
      ] },
      { type: 'p', text: 'Alat-alat seperti **Lex/Flex**, **Yacc/Bison**, dan **ANTLR** pada dasarnya adalah generator otomatis: kamu tulis regex dan grammar-nya, dan alat itu membangunkan automata-nya untukmu.' },

      { type: 'h2', text: '3. Regular Expression: Senjata Sehari-hari Programmer' },
      { type: 'p', text: 'Regular expression dibangun dari tiga operasi dasar:' },
      { type: 'table', head: ['Operasi', 'Notasi', 'Arti'], rows: [
        ['Union', '`a | b`', 'a **atau** b'],
        ['Konkatenasi', '`ab`', 'a **diikuti** b'],
        ['Kleene star', '`a*`', 'a diulang **nol kali atau lebih**'],
      ] },
      { type: 'p', text: 'Contoh, ekspresi `(a|b)*abb` menerima semua string dari a dan b yang berakhiran "abb".' },
      { type: 'p', text: 'Ada teorema penting dari Kleene: **sebuah bahasa bisa dinyatakan dengan regular expression jika dan hanya jika bahasa itu dikenali oleh suatu finite automata.** Jadi regex dan automata adalah dua wajah dari hal yang sama.' },
      { type: 'p', text: 'Pemakaiannya ada di mana-mana:' },
      { type: 'ul', items: [
        'Fitur cari dan ganti di editor teks',
        'Perintah `grep` di terminal',
        'Validasi form (format email, nomor telepon, password)',
        'Web scraping dan pembersihan data',
      ] },

      { type: 'h2', text: '4. Finite State Machine di Software dan Game' },
      { type: 'p', text: 'Banyak sistem punya "status" yang berpindah berdasarkan kejadian, dan itu cocok dimodelkan dengan automata:' },
      { type: 'ul', items: [
        '**Lampu lalu lintas:** merah → hijau → kuning → merah.',
        '**Mesin penjual otomatis:** menunggu koin → koin cukup → mengeluarkan barang.',
        '**Karakter game (NPC):** patroli → melihat pemain → mengejar → menyerang.',
        '**Protokol jaringan:** koneksi TCP berpindah antara state seperti LISTEN, ESTABLISHED, dan CLOSED.',
        '**Alur UI:** halaman login → verifikasi → dashboard.',
      ] },
      { type: 'p', text: 'Untuk sistem yang menghasilkan output, dipakai varian **Mealy machine** dan **Moore machine**:' },
      { type: 'ul', items: [
        'Moore: output ditentukan oleh state saja, **λ : Q → Δ**',
        'Mealy: output ditentukan oleh state dan input, **λ : Q × Σ → Δ**',
      ] },
      { type: 'p', text: 'Keuntungannya, perilaku sistem jadi terdefinisi jelas dan mudah diuji. Setiap kemungkinan perpindahan bisa dihitung dan diperiksa.' },

      { type: 'h2', text: '5. Struktur Bersarang: JSON, XML, dan Bahasa Alami' },
      { type: 'p', text: 'Mengapa regex tidak cukup untuk memeriksa apakah tanda kurung atau tag HTML tertutup dengan benar? Karena struktur bersarang butuh "menghitung", dan finite automata tidak punya memori untuk itu. Di sinilah **CFG dan Pushdown Automata** dipakai:' },
      { type: 'ul', items: [
        '**Parser JSON dan XML** memeriksa apakah `{ }` dan `<tag> </tag>` berpasangan benar.',
        '**Bahasa pemrograman** punya blok kode bersarang (`if` di dalam `for` di dalam fungsi).',
        '**Natural Language Processing (NLP)** memakai grammar untuk memecah struktur kalimat, misalnya mengenali subjek, predikat, dan objek.',
      ] },

      { type: 'h2', text: '6. Keamanan dan Verifikasi Software' },
      { type: 'p', text: 'Teori ini juga dipakai untuk menjaga software tetap benar dan aman:' },
      { type: 'ul', items: [
        '**Model checking.** Sistem dimodelkan sebagai automata, lalu dicek secara otomatis apakah ada jalur yang menuju keadaan berbahaya. Ini dipakai untuk memverifikasi protokol dan sistem kritis.',
        '**Grammar-based fuzzing.** Penguji keamanan memakai grammar untuk menghasilkan banyak input yang bentuknya valid tapi aneh, demi menemukan celah pada program.',
        '**Deteksi intrusi dan filter spam.** Pola serangan atau spam dikenali dengan pencocokan pola berbasis automata.',
        '**ReDoS.** Regex yang ditulis sembarangan bisa membuat server macet karena proses pencocokan menjadi sangat lambat. Memahami cara kerja automata membantu kita menghindari jebakan ini.',
      ] },

      { type: 'h2', text: '7. Desain Hardware dan Sirkuit Digital' },
      { type: 'p', text: 'Chip, pengendali mesin, dan prosesor memakai rangkaian sekuensial yang pada dasarnya adalah finite state machine. Insinyur menggambar diagram state-nya dulu, lalu menerjemahkannya menjadi rangkaian logika. Jadi automata bukan hanya urusan software.' },

      { type: 'h2', text: '8. Batas Kemampuan Komputer: Mesin Turing' },
      { type: 'p', text: 'Di puncak hierarki ada **Mesin Turing**, model teoretis dari komputer modern. Teori ini juga memberi tahu kita hal yang mengejutkan: **ada masalah yang tidak mungkin dipecahkan oleh program apa pun.**' },
      { type: 'p', text: 'Contoh terkenalnya adalah **Halting Problem**, yaitu menentukan apakah sebuah program akan berhenti atau berjalan selamanya:' },
      { type: 'math', tex: tex`\begin{gathered} \text{HALT} = \{\, \langle M, w \rangle \mid \\ \text{mesin } M \text{ berhenti pada input } w \,\} \end{gathered}` },
      { type: 'p', text: 'Alan Turing membuktikan bahwa bahasa HALT bersifat **undecidable**, yang berarti tidak ada algoritma yang bisa menjawabnya dengan benar untuk semua kasus. Akibatnya, tidak akan pernah ada "pendeteksi bug sempurna" yang bisa memeriksa semua program. Pengetahuan ini membuat kita realistis tentang apa yang bisa dan tidak bisa diharapkan dari tools analisis kode.' },

      { type: 'h2', text: 'Ringkasan: Dari Teori ke Praktik' },
      { type: 'table', head: ['Tingkat', 'Model', 'Contoh pemanfaatan'], rows: [
        ['Regular', 'Finite Automata, Regex', 'Lexer, pencarian teks, validasi input, FSM game'],
        ['Context-Free', 'CFG, Pushdown Automata', 'Parser kompiler, JSON/XML, NLP'],
        ['Context-Sensitive', 'Linear Bounded Automata', 'Analisis bahasa yang lebih kompleks (lebih jarang dipakai langsung)'],
        ['Unrestricted', 'Mesin Turing', 'Dasar teori komputasi, batas kemampuan komputer'],
      ] },

      { type: 'h2', text: 'Kesimpulan' },
      { type: 'p', text: 'Teori bahasa formal dan automata adalah fondasi dari banyak hal yang kita anggap biasa: kompiler yang menerjemahkan kodemu, regex yang mencari teks, mesin status di game dan protokol jaringan, sampai alat verifikasi keamanan. Teori ini juga memberi tahu kita batas dari komputasi itu sendiri.' },
      { type: 'p', text: 'Jadi lain kali ada yang bertanya "belajar automata itu buat apa?", jawabannya: **supaya kamu tahu bagaimana komputer memahami bahasa, dan sejauh mana ia bisa melakukannya.**' },
    ],
  },
  {
    slug: 'context-free-grammar',
    title: 'Context Free Grammar: Cara Komputer Memahami "Tata Bahasa"',
    summary:
      'Bagaimana kompiler tahu kode programmu salah kurung? Mengenal Context Free Grammar, Pushdown Automata, dan hierarki Chomsky dengan bahasa yang bisa dipahami siapa saja.',
    date: '2026-12-11',
    minutes: 5,
    body: [
      { type: 'p', text: 'Pernah bertanya-tanya bagaimana kompiler tahu kode programmu salah kurung, atau bagaimana Google Translate memecah kalimat? Di balik itu semua ada konsep dari teori bahasa dan otomata bernama **Context Free Grammar (CFG)**. Di tulisan ini aku jelaskan dari sudut pandang anak informatika, tapi dengan bahasa yang bisa dipahami siapa saja.' },

      { type: 'h2', text: '1. Apa Itu Context Free Grammar?' },
      { type: 'p', text: 'Bayangkan kamu punya buku resep pembentuk kalimat. Isinya aturan seperti:' },
      { type: 'ul', items: [
        'Kalimat terdiri dari subjek diikuti predikat.',
        'Subjek bisa berupa "kucing" atau "anjing".',
        'Predikat bisa berupa "tidur" atau "makan".',
      ] },
      { type: 'p', text: 'Dengan aturan itu kamu bisa menghasilkan kalimat "kucing tidur" atau "anjing makan". Kamu tidak perlu menghafal semua kalimat, cukup punya aturannya. **CFG adalah buku aturan seperti itu, tapi ditulis secara matematis.**' },
      { type: 'p', text: 'Kata **"context free"** artinya tiap aturan bisa dipakai kapan saja tanpa peduli apa yang ada di kiri atau kanannya. Kalau aturan bilang "Subjek boleh diganti jadi kucing", ia akan diganti begitu saja, tidak peduli kata sebelumnya apa.' },

      { type: 'h3', text: 'Definisi Formal' },
      { type: 'p', text: 'CFG didefinisikan sebagai 4-tuple:' },
      { type: 'math', tex: tex`G = (V, T, P, S)` },
      { type: 'table', head: ['Simbol', 'Nama', 'Penjelasan sederhana'], rows: [
        ['V', 'Variabel (non-terminal)', '"Kategori" yang masih bisa diurai lagi, misalnya Subjek, Predikat'],
        ['T', 'Terminal', '"Bahan jadi" yang tidak diurai lagi, misalnya kucing, tidur'],
        ['P', 'Production rules', 'Aturan penggantian'],
        ['S', 'Start symbol', 'Titik awal penurunan, dengan S ∈ V'],
      ] },
      { type: 'p', text: 'Setiap aturan produksi berbentuk:' },
      { type: 'math', tex: tex`\begin{gathered} A \to \alpha \\ \text{dengan } A \in V \text{ dan } \alpha \in (V \cup T)^* \end{gathered}` },
      { type: 'p', text: 'Artinya, satu variabel A di sisi kiri boleh diganti dengan rangkaian variabel dan terminal α (boleh kosong) di sisi kanan.' },
      { type: 'p', text: 'Bahasa yang dihasilkan grammar G ditulis:' },
      { type: 'math', tex: tex`L(G) = \{\, w \in T^* \mid S \Rightarrow^* w \,\}` },
      { type: 'p', text: 'Artinya, semua string yang hanya berisi terminal dan bisa diturunkan dari S lewat aturan-aturan tadi.' },

      { type: 'h2', text: '2. Contoh: Bahasa aⁿbⁿ' },
      { type: 'p', text: 'Ini contoh klasik. Kita ingin menghasilkan string dengan jumlah "a" sama dengan jumlah "b", seperti `ab`, `aabb`, `aaabbb`.' },
      { type: 'p', text: 'Grammar-nya:' },
      { type: 'math', tex: tex`S \to aSb \mid \varepsilon` },
      { type: 'p', text: 'dengan ε berarti string kosong, dan tanda `|` berarti "atau".' },
      { type: 'p', text: 'Mari turunkan `aaabbb`:' },
      { type: 'math', tex: tex`S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aaaSbbb \Rightarrow aaabbb` },
      { type: 'p', text: 'Aturan pertama dipakai tiga kali untuk "membungkus" S dengan a di kiri dan b di kanan, lalu aturan kedua (ε) menghentikan prosesnya.' },
      { type: 'p', text: 'Bahasa ini mencakup semua string aⁿbⁿ dengan n ≥ 0, dan kita bisa menuliskannya sebagai:' },
      { type: 'math', tex: tex`L = \{\, a^n b^n \mid n \ge 0 \,\}` },

      { type: 'h3', text: 'Contoh Lain: Ekspresi Aritmetika' },
      { type: 'p', text: 'Kompiler memakai CFG seperti ini untuk memahami `2 + 3 * 4`:' },
      { type: 'code', text: 'E → E + T | T\nT → T * F | F\nF → ( E ) | angka' },
      { type: 'p', text: 'Karena `*` ada di level T yang lebih "dalam" daripada `+` di level E, grammar ini otomatis membuat perkalian dikerjakan lebih dulu. Prioritas operator ternyata bisa "ditanam" langsung ke dalam grammar.' },

      { type: 'h2', text: '3. Parse Tree dan Ambiguitas' },
      { type: 'p', text: 'Setiap penurunan bisa digambar sebagai **pohon penurunan (parse tree)**. S ada di akar, variabel menjadi cabang, dan terminal menjadi daun. Kalau daun-daunnya dibaca dari kiri ke kanan, kamu mendapatkan string hasilnya.' },
      { type: 'p', text: 'Ada kalanya satu string punya lebih dari satu parse tree yang berbeda. Grammar seperti ini disebut **ambigu**. Contohnya kalimat "saya melihat orang dengan teropong". Siapa yang membawa teropong, saya atau orangnya? Dalam pemrograman, ambiguitas itu berbahaya karena komputer bisa menafsirkan kode dengan cara yang tidak kita maksud.' },

      { type: 'h2', text: '4. "Mesin"-nya: Pushdown Automata (PDA)' },
      { type: 'p', text: 'Pertanyaan berikutnya: **mesin apa yang bisa mengenali bahasa CFG?** Jawabannya adalah **Pushdown Automata (PDA)**.' },
      { type: 'h3', text: 'Analogi' },
      { type: 'p', text: 'Bayangkan kamu memeriksa apakah tanda kurung di sebuah ekspresi seimbang, misalnya `((()))`. Kamu butuh "ingatan" untuk menghitung berapa kurung buka yang belum ditutup. Mesin biasa (finite automata) hanya punya memori terbatas sehingga tidak bisa menghitung sebanyak apa pun. PDA mengatasinya dengan membawa **tumpukan (stack)** seperti tumpukan piring: yang terakhir ditaruh adalah yang pertama diambil.' },
      { type: 'h3', text: 'Definisi Formal' },
      { type: 'p', text: 'PDA adalah 7-tuple:' },
      { type: 'math', tex: tex`M = (Q, \Sigma, \Gamma, \delta, q_0, Z_0, F)` },
      { type: 'table', head: ['Simbol', 'Arti'], rows: [
        ['Q', 'Himpunan state'],
        ['Σ', 'Alfabet input'],
        ['Γ', 'Alfabet stack'],
        ['δ', 'Fungsi transisi'],
        ['q₀', 'State awal'],
        ['Z₀', 'Simbol awal di stack'],
        ['F', 'Himpunan state akhir'],
      ] },
      { type: 'p', text: 'Fungsi transisinya:' },
      { type: 'math', tex: tex`\begin{gathered} \delta : Q \times (\Sigma \cup \{\varepsilon\}) \times \Gamma \to \\ \text{himpunan bagian dari } (Q \times \Gamma^*) \end{gathered}` },
      { type: 'p', text: 'Artinya, berdasarkan state saat ini, simbol input (atau tanpa input), dan simbol teratas stack, mesin memutuskan pindah ke state mana dan apa yang diganti di puncak stack.' },

      { type: 'h3', text: 'Cara Kerja: Mengenali aⁿbⁿ' },
      { type: 'p', text: 'Strateginya begini:' },
      { type: 'ol', items: [
        'Setiap membaca **a**, masukkan satu penanda ke stack (**push**).',
        'Setelah itu, setiap membaca **b**, keluarkan satu penanda dari stack (**pop**).',
        'Kalau input habis dan stack kosong, string **diterima**. Kalau tidak, string **ditolak**.',
      ] },
      { type: 'p', text: 'Untuk `aaabbb`: tiga "a" membuat stack berisi tiga penanda, lalu tiga "b" mengosongkannya satu per satu. Stack kosong, jadi diterima. Untuk `aabbb`, stack sudah kosong tapi masih ada "b" tersisa, jadi ditolak.' },
      { type: 'p', text: 'Itulah kenapa PDA "bisa menghitung" sementara mesin yang lebih sederhana tidak.' },
      { type: 'p', text: '**Teorema penting:** bahasa dikenali oleh suatu PDA **jika dan hanya jika** bahasa itu dihasilkan oleh suatu CFG. Keduanya setara, hanya dilihat dari dua sisi: CFG sebagai pembangkit, PDA sebagai pengenal.' },

      { type: 'h2', text: '5. Hubungan dengan Hierarki Chomsky' },
      { type: 'p', text: 'Noam Chomsky mengelompokkan grammar menjadi 4 tingkat berdasarkan seberapa "bebas" aturan produksinya:' },
      { type: 'table', head: ['Tipe', 'Nama', 'Bentuk aturan', 'Mesin pengenal'], rows: [
        ['Tipe 0', 'Unrestricted', 'α → β (bebas)', 'Mesin Turing'],
        ['Tipe 1', 'Context-Sensitive', 'αAβ → αγβ, dengan |γ| ≥ 1', 'Linear Bounded Automata'],
        ['**Tipe 2**', '**Context-Free**', '**A → α**', '**Pushdown Automata**'],
        ['Tipe 3', 'Regular', 'A → aB atau A → a', 'Finite Automata'],
      ] },
      { type: 'p', text: 'Tingkatan ini bersarang seperti boneka matryoshka:' },
      { type: 'math', tex: tex`\begin{gathered} \text{Regular} \subset \text{Context-Free} \\ \subset \text{Context-Sensitive} \subset \text{Unrestricted} \end{gathered}` },
      { type: 'p', text: 'Artinya, setiap bahasa regular pasti context-free, tapi tidak sebaliknya. Contohnya aⁿbⁿ adalah context-free tapi **bukan** regular, sebab ia butuh stack untuk menghitung. Sementara bahasa aⁿbⁿcⁿ sudah di luar jangkauan CFG dan masuk ke context-sensitive.' },
      { type: 'p', text: 'Jadi CFG ada di tengah-tengah. Ia lebih kuat daripada regular expression (cukup untuk kurung bersarang, struktur kalimat, dan sintaks bahasa pemrograman), tapi lebih sederhana dan lebih mudah dianalisis daripada tingkat di atasnya.' },

      { type: 'h2', text: 'Kesimpulan' },
      { type: 'ul', items: [
        '**CFG** adalah kumpulan aturan penggantian berbentuk **A → α** untuk menghasilkan string-string suatu bahasa.',
        'Ia didefinisikan sebagai **G = (V, T, P, S)**.',
        'Mesin pengenalnya adalah **Pushdown Automata**, yaitu mesin dengan stack sebagai memori.',
        'Dalam **hierarki Chomsky**, CFG adalah **Tipe 2**, lebih kuat dari Regular (Tipe 3) dan lebih terbatas dari Context-Sensitive (Tipe 1).',
      ] },
      { type: 'p', text: 'Kalau suatu hari kamu melihat error "syntax error" di kode, ingatlah bahwa di balik layar ada sebuah CFG yang sedang bilang: "Susunan ini tidak ada di buku aturanku."' },
    ],
  },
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
