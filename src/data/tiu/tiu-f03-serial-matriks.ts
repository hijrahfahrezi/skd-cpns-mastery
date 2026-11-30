import { StudyModule } from '@/types/skd';

export const tiuF03SerialMatriks: StudyModule = {
  id: 'TIU-F03',
  category: 'TIU',
  order: 21,
  title: 'Figural: Serial & Matriks 3x3',
  subtitle:
    'Membedah deret progresi berjenjang (rotasi, translasi, paritas) dan operasi baris/kolom matriks 3x3 (overlay, XOR, irisan, Sudoku atribut, dan aljabar elemen) via SVG parametrik.',
  estimatedMinutes: 50,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Konsep Dasar Deret Serial Figural ($G_n = T_n(G_{n-1})$)',
      fundamentalConcept:
        'Soal **Serial Figural** (deret gambar berurutan: $P_1 \\to P_2 \\to P_3 \\to \\dots \\to ?$) berisi gambar yang berubah dari satu kotak ke kotak berikutnya. Setiap kotak $P_k$ adalah hasil perubahan ($T_n$) dari kotak sebelumnya ($G_{n-1}$). Berbeda dari soal analogi tunggal ($A : B = C : D$), soal serial menuntut Anda membaca **besar perubahan** di setiap langkah. Periksa tiga hal ini: (1) apakah sudut putarnya **tetap** ($\\Delta\\theta_k = c$) atau **bertambah teratur** ($\\Delta\\theta_k = k \\cdot d$, misalnya $+45^\\circ, +90^\\circ, +135^\\circ$); (2) apakah posisi benda bergeser pada jalur memutar yang berulang setiap $N$ langkah; dan (3) apakah ada dua bagian gambar yang bergerak ke **arah berlawanan**, yaitu searah jarum jam (**CW**) dan berlawanan arah jarum jam (**CCW**).',
      fastTrick:
        'Gunakan cara **Pecah dan Lacak Satu Bagian**: jangan melihat semua isi kotak sekaligus. Pilih **satu bagian yang paling mudah dilihat** (misalnya arah panah utama atau letak titik). Teruskan polanya sampai kotak `?`, lalu coret 2–3 pilihan jawaban yang salah. Setelah itu, baru periksa bagian kedua dan ketiga untuk memastikan jawaban.',
      commonTrap:
        'Kesalahan yang paling sering terjadi adalah langsung menganggap selisih sudut atau jarak selalu tetap hanya dari melihat $P_1 \\to P_2$. Selalu hitung selisih $P_2 \\to P_3$ (dan $P_3 \\to P_4$ jika ada) untuk memastikan polanya **tetap**, **bertambah teratur**, atau **berselang-seling**.',
    },
    {
      type: 'formula_derivation',
      title: '2. Aturan Kotak Matriks 3×3: Overlay, Irisan, XOR, & Aturan Sudoku',
      fundamentalConcept:
        'Matriks gambar $3\\times 3$ berisi sembilan kotak $M_{i,j}$ ($1 \\le i,j \\le 3$) dengan kotak pojok kanan bawah $M_{3,3}$ kosong (`?`). Hubungan antarkolom di tiap baris (atau antarbaris di tiap kolom) biasanya mengikuti salah satu dari empat aturan dasar berikut:\n1. **Overlay / Gabungan ($A \\cup B$):** kotak $M_{i,3}$ menggabungkan semua bagian gambar dari $M_{i,1}$ dan $M_{i,2}$.\n2. **Intersection / Irisan ($A \\cap B$):** kotak $M_{i,3}$ hanya menyisakan bagian yang muncul di **kedua** kotak ($M_{i,1}$ dan $M_{i,2}$).\n3. **XOR / Saling Hapus ($A \\oplus B = (A \\cup B) \\setminus (A \\cap B)$):** bagian yang berada di posisi sama pada $M_{i,1}$ dan $M_{i,2}$ **saling menghapus hingga hilang**. Bagian yang hanya muncul di salah satu kotak tetap ada.\n4. **Aturan Sudoku:** setiap baris dan setiap kolom berisi susunan lengkap 3 jenis ciri tanpa ada yang kembar (misalnya 3 bentuk $\\times$ 3 jenis isian $\\times$ 3 arah hadap).',
      fastTrick:
        'Gunakan **Aturan Cek Ulang 2 Baris**: temukan dugaan aturan di **Baris 1**, lalu **wajib uji lagi di Baris 2** untuk memastikan aturannya **Overlay** ($\\cup$) atau **XOR** ($\\oplus$). Setelah pasti cocok, baru terapkan aturan itu di **Baris 3**.',
      commonTrap:
        'Jika di Baris 1 kebetulan tidak ada bagian yang berada di posisi sama antara Kolom 1 dan Kolom 2, hasil **Overlay** ($A \\cup B$) dan **XOR** ($A \\oplus B$) tampak sama persis. Peserta yang melewatkan pengecekan Baris 2 sering salah memilih hasil gabungan (Overlay) di Baris 3, padahal bagian yang bertumpuk seharusnya hilang karena aturan XOR.',
    },
    {
      type: 'comparison_table',
      title: '3. Daftar 6 Pola Utama Serial Gambar & Matriks 3×3 SKD',
      headers: ['Arketipe Pola', 'Mekanisme Matematis', 'Sinyal Deteksi Cepat'],
      rows: [
        [
          '1. Serial Progresi Konstan vs Bertingkat',
          'Konstan: $\\Delta\\theta = c$ atau $\\Delta n = +1$. Bertingkat: $\\Delta\\theta_k = +45^\\circ, +90^\\circ, +135^\\circ$ atau Fibonacci ($1,1,2,3,5$).',
          'Bandingkan lompatan $P_1\\to P_2$ dengan $P_2\\to P_3$; jika membesar, polanya bertingkat.',
        ],
        [
          '2. Serial Gerak Ganda Berlawanan (CW vs CCW)',
          'Elemen A berotasi/bergeser searah jarum jam (CW), sedangkan elemen B bergerak berlawanan (CCW).',
          'Pecah elemen menjadi jalur terpisah; jangan gabungkan arah gerak kedua komponen.',
        ],
        [
          '3. Serial Pertukaran Lapisan & Siklus Arsiran',
          'Lapisan dalam keluar membesar (ripple shift) disertai siklus periodik 2 atau 3 tahap (`none -> gray -> solid`).',
          'Lacak elemen terdalam pada $P_k$: ia selalu menjadi bingkai terluar pada $P_{k+1}$.',
        ],
        [
          '4. Matriks 3×3 Hukum Sudoku (3-Variabel)',
          'Setiap baris dan kolom memuat tepat 1 kemunculan dari masing-masing 3 nilai tiap variabel atribut.',
          'Daftar 3 jenis bentuk/isian/posisi pada Baris 3, lalu pilih atribut yang belum muncul.',
        ],
        [
          '5. Matriks 3×3 Operator Logika ($\\cup, \\cap, \\oplus$)',
          'Sel ke-3 merupakan fungsi himpunan biner atas posisi elemen pada Sel 1 dan Sel 2.',
          'Cek elemen yang bertumpuk di Sel 1 & 2: bertahan semua ($\\cup$), hanya yang sama ($\\cap$), atau hilang ($\\oplus$).',
        ],
        [
          '6. Matriks 3×3 Aljabar & Transformasi Baris',
          'Jumlah elemen mengikuti penjumlahan bertanda ($+1/-1$), pergeseran siklik triplet, atau komposisi refleksi + rotasi.',
          'Hitung selisih kuantitatif titik atau periksa apakah posisi elemen dicerminkan dari Kolom 1 ke Kolom 2.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '4. Cara Cepat 20 Detik Mengerjakan Soal Serial Gambar & Matriks 3×3',
      content:
        'Saat tes CAT SKD, soal deret gambar dan matriks $3\\times 3$ sering menyita waktu jika semua bagian dilihat bersamaan. Ikuti urutan langkah berikut agar lebih cepat dan tepat memilih jawaban.',
      keyPoints: [
        '**Langkah 1 (0–5 detik) — Kenali Jenis Polanya:** Pada soal serial, cek apakah gambar berubah dari segi jumlah ($+1$ sisi atau titik) atau berubah letak (berputar atau pindah sudut). Pada matriks $3\\times 3$, cek cepat apakah tiap baris punya 3 bentuk berbeda (aturan **Sudoku**) atau menggabungkan posisi gambar (**Overlay**, **Intersection/Irisan**, atau **XOR**).',
        '**Langkah 2 (5–13 detik) — Pilih 1 Ciri Lalu Coret Jawaban Salah:** Ambil satu ciri yang paling jelas terlihat (misalnya warna isi hitam penuh `solid` vs putih polos `none`, atau arah kepala panah). Tentukan hasil ciri itu di kotak `?`, lalu langsung coret pilihan jawaban yang tidak cocok.',
        '**Langkah 3 (13–20 detik) — Cek Ulang Baris dan Kolom:** Pada matriks $3\\times 3$, selalu cocokkan aturan yang ditemukan ke baris lain maupun kolom lain sebelum memilih jawaban. Banyak soal matriks SKD berlaku sama untuk arah baris sekaligus kolom.',
        '**Trik Cepat Sudoku ($<10$ detik):** Pada matriks $3 \\times 3$, jika setiap baris berisi 3 bentuk, 3 warna, dan 3 jumlah yang masing-masing hanya muncul satu kali, pakai aturan **Sudoku / Latin Square** (cari ciri yang belum muncul) untuk menentukan kotak `?` dalam waktu kurang dari 10 detik.',
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Ringkasan Penalaran Analitis & Perubahan Gambar (Figural)',
      headers: ['Tipe Soal', 'Aturan / Strategi Inti', 'Ciri & Jebakan Umum'],
      rows: [
        ['Urutan Linear (Antrean/Ranking)', 'Gunakan tanda `>` atau slot bernomor $1\\dots n$; kunci dulu syarat mutlak (ujung/tengah/berjarak tepat).', 'Jangan mengasumsikan "A di depan B" berarti tepat di sebelahnya kecuali ada kata "tepat/langsung".'],
        ['Meja Bundar (Siklis)', 'Gambar lingkaran dengan slot bernomor searah jam; "berhadapan" pada $n$ kursi genap = selisih posisi $n/2$.', 'Kiri/kanan dilihat dari perspektif orang yang **menghadap ke pusat meja**, bukan dari mata pembaca!'],
        ['Jadwal & Penugasan Kombinasi', 'Buat matriks baris $\\times$ kolom; beri tanda $\\checkmark$ untuk pasti dan $\\times$ untuk larangan.', 'Mulai dari premis negatif ("tidak boleh bersama", "bukan hari Senin") untuk mencoret kandidat cepat.'],
        ['Figural: Analogi ($A : B = C : D$)', 'Audit 4 parameter: (1) Rotasi sudut, (2) Refleksi cermin, (3) Perubahan jumlah sisi/titik, (4) Inversi warna/arsiran.', 'Sering ada aturan gabungan: rotasi $90^\\circ$ CW + inversi arsiran (hitam $\\leftrightarrow$ putih).'],
        ['Figural: Ketidaksamaan (Rotasi vs Refleksi)', 'Bangun hasil **rotasi** murni tetap kongruen orientasinya (urutan jarum jam elemen sama); hasil **refleksi** membalik orientasi kiri-kanan.', 'Gunakan metode "jalan searah jarum jam" dari ujung panah/titik: jika urutan titik-arsiran berbalik, itulah cerminan (anomali)!'],
        ['Figural: Serial (Lanjutan Gambar)', 'Lacak tiap elemen secara terpisah (elemen 1 gerak $+45^\\circ$ CW, elemen 2 gerak $+90^\\circ$ CCW atau lompat sudut).', 'Waspadai pola rotasi bertambah bertingkat: $+45^\\circ, +90^\\circ, +135^\\circ, +180^\\circ$.'],
        ['Figural: Matriks $3 \\times 3$', 'Cek baris demi baris atau kolom demi kolom untuk 3 hukum: (1) Penjumlahan elemen, (2) Pengurangan, (3) **XOR** (sama hilang, beda tetap).', 'Hukum XOR paling sering muncul di HOTS: garis/titik yang muncul di sel 1 dan sel 2 akan **hilang** di sel 3!'],
      ],
    },
    {
      type: 'comparison_table',
      title: '6. Ringkasan Hafalan Cepat & Cara Coret Jawaban 15 Detik',
      headers: [
        'Tipe Soal SVG',
        'Aturan / Operator Matematis Kunci',
        'Protokol Eliminasi 15 Detik & Anti-Jebakan',
      ],
      rows: [
        [
          'Serial: Rotasi & Translasi Elemen',
          'Lacak **tiap elemen secara terpisah**: konstan ($+45^\\circ/+90^\\circ$), bertingkat ($+45^\\circ, +90^\\circ, +135^\\circ$), atau berlawanan arah (Elemen 1 CW, Elemen 2 CCW).',
          'Kunci satu elemen tercepat dulu untuk mencoret 3 opsi; wajib cek selisih $P_2 \\to P_3$ agar tidak tertipu pola bertingkat atau alternasi.',
        ],
        [
          'Serial: Lapisan In–Out & Siklus Arsiran',
          'Efek *ripple* (lapisan terdalam $P_k$ membesar menjadi bingkai luar $P_{k+1}$) dan siklus warna periodik (`none` $\\to$ `gray` $\\to$ `solid`).',
          'Tentukan warna bingkai terluar di `?` dalam 3 detik berdasarkan elemen terdalam panel sebelumnya, lalu eliminasi opsi yang warnanya meleset.',
        ],
        [
          'Matriks $3 \\times 3$: Hukum Sudoku (3-Variabel)',
          'Setiap baris dan kolom memuat tepat $1$ kemunculan untuk masing-masing $3$ bentuk, $3$ isian (`none`/`striped`/`solid`), dan $3$ orientasi.',
          'Daftar atribut yang sudah muncul di Baris 3 & Kolom 3, lalu pilih kombinasi yang hilang dalam $<10$ detik tanpa perlu menghitung rotasi rumit.',
        ],
        [
          'Matriks $3 \\times 3$: Overlay ($\\cup$) vs Irisan ($\\cap$)',
          '**Overlay**: semua elemen Sel 1 dan Sel 2 digabung ke Sel 3; **Intersection**: hanya elemen yang sama persis di Sel 1 & Sel 2 yang bertahan.',
          'Hitung jumlah elemen di Sel 3: jika bertambah/penuh berarti Overlay; jika menyusut hanya menyisakan bagian beririsan berarti Intersection.',
        ],
        [
          'Matriks $3 \\times 3$: Operator XOR ($\\oplus$)',
          'Elemen/garis/titik yang muncul di koordinat sama pada Sel 1 dan Sel 2 **saling menghilangkan (hilang di Sel 3)**; elemen tunggal tetap bertahan.',
          'Aturan **Verifikasi 2-Baris**: jika Baris 1 tidak punya elemen bertumpuk, wajib uji **Baris 2** agar tidak keliru membedakan XOR dari Overlay!',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-F03-MD-01',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Serial Rotasi Konstan 90 Derajat CW',
      stem: 'Tentukan gambar yang paling tepat untuk melengkapi serial berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 0, fill: 'none' }],
          },
          {
            label: '2',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'none' }],
          },
          {
            label: '3',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 180, fill: 'none' }],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Mengarah ke atas ($0^\\circ$), ini akan melompati arah kiri.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Mengarah ke kanan ($90^\\circ$), sama dengan panel 2.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Arah benar ke kiri, tetapi isian berubah menjadi hitam penuh (`solid`).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Panah berotasi konstan $+90^\\circ$ searah jarum jam: atas $\\to$ kanan $\\to$ bawah $\\to$ kiri ($270^\\circ$) dengan isian tetap putih.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 225, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Sudut $225^\\circ$ (kiri bawah) hanya berputar $45^\\circ$ dari panel 3.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Arah panah bertambah secara konstan sebesar $\\Delta\\theta = +90^\\circ$ searah jarum jam pada setiap langkah: $0^\\circ$ (atas) $\\to$ $90^\\circ$ (kanan) $\\to$ $180^\\circ$ (bawah) $\\to$ $270^\\circ$ (kiri), tanpa perubahan warna isian (`none`).',
        fastTrick: 'Urutan arah jarum jam: Atas $\\to$ Kanan $\\to$ Bawah $\\to$ **Kiri** (Opsi D).',
      },
    },
    {
      id: 'TIU-F03-MD-02',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Serial Translasi Sudut Persegi (CW)',
      stem: 'Pilihlah gambar lanjutan yang tepat untuk deret gambar berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Lingkaran hitam berpindah satu sudut searah jarum jam: kiri atas $\\to$ kanan atas $\\to$ kanan bawah $\\to$ kiri bawah.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kembali ke sudut kiri atas akan melompati sudut kiri bawah.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 32, y: 68, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi benar di kiri bawah, tetapi lingkaran berubah menjadi putih.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 50, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lingkaran berada di tengah sisi bawah, bukan di sudut kiri bawah.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'square', x: 32, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bentuk elemen kecil berubah menjadi persegi.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Lingkaran hitam kecil bertranslasi mengelilingi empat sudut bagian dalam persegi sebesar satu langkah searah jarum jam: Kiri Atas $\\to$ Kanan Atas $\\to$ Kanan Bawah $\\to$ **Kiri Bawah** (Opsi A).',
      },
    },
    {
      id: 'TIU-F03-MD-03',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Serial Penambahan Jumlah Sisi Poligon (+1)',
      stem: 'Tentukan gambar berikutnya yang sesuai dengan pola urutan bangun berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [{ shape: 'triangle', x: 50, y: 54, size: 58, fill: 'none' }],
          },
          {
            label: '2',
            elements: [{ shape: 'square', x: 50, y: 50, size: 52, fill: 'none' }],
          },
          {
            label: '3',
            elements: [{ shape: 'pentagon', x: 50, y: 52, size: 58, fill: 'none' }],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'diamond', x: 50, y: 50, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Belah ketupat hanya memiliki 4 sisi.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 58, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi benar (6), tetapi warnanya berubah menjadi hitam penuh.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Jumlah sisi bertambah $+1$ setiap langkah: $3 \\to 4 \\to 5 \\to 6$ sisi (segienam putih).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'circle', x: 50, y: 50, size: 56, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Lingkaran tidak termasuk poligon bersisi lurus $n=6$.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'star', x: 50, y: 52, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Bintang adalah poligon non-konveks dengan 10 sisi luar.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung jumlah sisi poligon pada tiap panel: $n_1 = 3$ (segitiga), $n_2 = 4$ (persegi), $n_3 = 5$ (segilima). Dengan aturan progresi linear $n_k = n_{k-1} + 1$, panel ke-4 harus memiliki $n_4 = 6$ sisi, yaitu **segienam** berwarna putih (Opsi C).',
      },
    },
    {
      id: 'TIU-F03-MD-04',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Matriks 3x3 Hukum Sudoku Bentuk & Isian Baris',
      stem: 'Pilihlah gambar yang paling tepat untuk mengisi kotak bertanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          { elements: [{ shape: 'triangle', x: 50, y: 54, size: 56, fill: 'none' }] },
          { elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'none' }] },
          { elements: [{ shape: 'circle', x: 50, y: 50, size: 52, fill: 'none' }] },
          { elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'gray' }] },
          { elements: [{ shape: 'circle', x: 50, y: 50, size: 52, fill: 'gray' }] },
          { elements: [{ shape: 'triangle', x: 50, y: 54, size: 56, fill: 'gray' }] },
          { elements: [{ shape: 'circle', x: 50, y: 50, size: 52, fill: 'solid' }] },
          { elements: [{ shape: 'triangle', x: 50, y: 54, size: 56, fill: 'solid' }] },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Bentuk persegi benar, tetapi seluruh sel Baris 3 berwarna hitam penuh (`solid`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar. Memenuhi Hukum Sudoku bentuk (melengkapi segitiga dan lingkaran di Baris 3 serta segitiga dan lingkaran di Kolom 3) dengan isian hitam penuh konsisten Baris 3.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. Warna abu-abu adalah ciri Baris 2, bukan Baris 3.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 54, size: 56, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Segitiga sudah muncul di Baris 3 Kolom 2 dan Baris 2 Kolom 3.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'circle', x: 50, y: 50, size: 52, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Lingkaran sudah muncul di Baris 3 Kolom 1 dan Baris 1 Kolom 3.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Dua aturan bekerja pada matriks $3\\times 3$ ini:\n1. **Hukum Sudoku Bentuk:** setiap baris dan kolom wajib memuat tepat satu `{segitiga, persegi, lingkaran}`. Di Baris 3 baru ada lingkaran dan segitiga, sehingga sel `?` wajib berupa **persegi** (sesuai pula dengan Kolom 3 yang sudah memuat lingkaran dan segitiga).\n2. **Aturan Isian per Baris:** Baris 1 semuanya putih (`none`), Baris 2 semuanya abu-abu (`gray`), dan Baris 3 semuanya hitam (`solid`). Jadi jawabannya adalah **persegi hitam penuh** (Opsi B).',
      },
    },
    {
      id: 'TIU-F03-MD-05',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Matriks 3x3 Operator Overlay / Gabungan',
      stem: 'Tentukan gambar yang paling tepat untuk mengisi posisi tanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
              { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
              { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
              { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
              { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
              { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lingkaran kiri bawah dari Kolom 1 hilang.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Sudut kiri atas tidak muncul di Baris 3 Kolom 1 maupun Kolom 2.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kedua titik kanan dari Kolom 2 tidak tergabung.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini akan menjadi hasil irisan ($C_1 \\cap C_2$), padahal aturan baris adalah gabungan ($C_1 \\cup C_2$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Gabungan (overlay) antara titik kiri bawah (Kolom 1) dan dua titik di sisi kanan (Kolom 2) menghasilkan tiga titik sudut.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Pada setiap baris berlaku operasi **Overlay (Gabungan Himpunan)**: $M_{i,3} = M_{i,1} \\cup M_{i,2}$.\n- Baris 1: $\\{\\text{Kiri Atas}\\} \\cup \\{\\text{Kanan Bawah}\\} = \\{\\text{Kiri Atas, Kanan Bawah}\\}$.\n- Baris 2: $\\{\\text{Kanan Atas, Kiri Bawah}\\} \\cup \\{\\text{Kiri Atas}\\} = \\{\\text{Kiri Atas, Kanan Atas, Kiri Bawah}\\}$.\n- Baris 3: $\\{\\text{Kiri Bawah}\\} \\cup \\{\\text{Kanan Atas, Kanan Bawah}\\} = \\{\\text{Kanan Atas, Kanan Bawah, Kiri Bawah}\\}$ (Opsi E).',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-F03-HOTS-01',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Progresi Sudut Bertingkat (+45, +90, +135, +180)',
      stem: 'Tentukan gambar kelima yang paling tepat untuk melanjutkan deret rotasi berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 0, fill: 'solid' }],
          },
          {
            label: '2',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 45, fill: 'solid' }],
          },
          {
            label: '3',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 135, fill: 'solid' }],
          },
          {
            label: '4',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'solid' }],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 0, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Mengarah ke atas ($0^\\circ$) hanya berputar $+90^\\circ$ dari panel 4.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 45, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Arah $45^\\circ$ (kanan atas) hanya bertambah $+135^\\circ$ dari panel 4.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar. Sudut rotasi bertambah bertingkat $+45^\\circ, +90^\\circ, +135^\\circ, +180^\\circ$ sehingga $270^\\circ + 180^\\circ = 450^\\circ \\equiv 90^\\circ$ (mengarah ke kanan).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 180, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Mengarah ke bawah ($180^\\circ$) setara rotasi $-90^\\circ$ atau $+270^\\circ$.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 315, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Arah $315^\\circ$ (kiri atas) hanya berputar $+45^\\circ$ dari panel 4.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Catat posisi sudut arah panah searah jarum jam (CW):\n- Panel 1: $0^\\circ$ (atas)\n- Panel 2: $45^\\circ$ (kanan atas) $\\implies \\Delta_1 = +45^\\circ$\n- Panel 3: $135^\\circ$ (kanan bawah) $\\implies \\Delta_2 = +90^\\circ$\n- Panel 4: $270^\\circ$ (kiri) $\\implies \\Delta_3 = +135^\\circ$\n\nSelisih sudut membentuk deret aritmetika bertambah $45^\\circ$ tiap langkah, sehingga $\\Delta_4 = +180^\\circ$. Maka $\\theta_5 = (270^\\circ + 180^\\circ) \\bmod 360^\\circ = 90^\\circ$ (mengarah ke **kanan**, Opsi C).',
        fastTrick: 'Rotasi $+180^\\circ$ langsung membalik arah panah panel 4 (dari kiri menjadi **kanan**).',
      },
    },
    {
      id: 'TIU-F03-HOTS-02',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Gerak Ganda Berlawanan Arah (CW vs CCW) + Alternasi Warna',
      stem: 'Tentukan gambar yang paling tepat untuk melengkapi urutan serial berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 0, fill: 'none' },
              { shape: 'circle', x: 26, y: 26, size: 12, fill: 'solid' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 270, fill: 'none' },
              { shape: 'circle', x: 74, y: 26, size: 12, fill: 'none' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 180, fill: 'none' },
              { shape: 'circle', x: 74, y: 74, size: 12, fill: 'solid' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 90, fill: 'none' },
                  { shape: 'circle', x: 26, y: 74, size: 12, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi lingkaran dan arah panah benar, tetapi warna lingkaran seharusnya berganti menjadi putih (`none`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 270, fill: 'none' },
                  { shape: 'circle', x: 26, y: 74, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah di tengah menghadap ke kiri (berputar searah jarum jam dari bawah), padahal panah berputar berlawanan jarum jam.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 90, fill: 'none' },
                  { shape: 'circle', x: 26, y: 74, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Panah berputar $90^\\circ$ CCW menghadap kanan, sedangkan lingkaran berpindah CW ke kiri bawah dan berwarna putih.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 90, fill: 'none' },
                  { shape: 'circle', x: 26, y: 26, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lingkaran berada di kiri atas (melompati kiri bawah).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 90, fill: 'solid' },
                  { shape: 'circle', x: 26, y: 74, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah berubah menjadi hitam penuh, padahal panah selalu putih.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pecah menjadi dua lintasan independen:\n1. **Panah Tengah:** berotasi **$90^\\circ$ berlawanan jarum jam (CCW)** dengan warna tetap putih: atas ($0^\\circ$) $\\to$ kiri ($270^\\circ$) $\\to$ bawah ($180^\\circ$) $\\to$ **kanan ($90^\\circ$)**.\n2. **Lingkaran Sudut:** berpindah satu sudut **searah jarum jam (CW)** (kiri atas $\\to$ kanan atas $\\to$ kanan bawah $\\to$ **kiri bawah**) sambil bergantian warna `solid` $\\to$ `none` $\\to$ `solid` $\\to$ **`none`**.\nKombinasi keduanya adalah Opsi C.',
        trapWarning: 'Jangan mengasumsikan semua elemen berputar ke arah yang sama; panah bergerak CCW sedangkan titik bergerak CW.',
      },
    },
    {
      id: 'TIU-F03-HOTS-03',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Deret Fibonacci Titik & Kontras Bingkai',
      stem: 'Pilihlah gambar kelima yang paling tepat melanjutkan deret gambar berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 70,
                fill: 'none',
                dots: [{ x: 0, y: 0, filled: true }],
              },
            ],
          },
          {
            label: '2',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 70,
                fill: 'gray',
                dots: [{ x: 0, y: 0, filled: false }],
              },
            ],
          },
          {
            label: '3',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 70,
                fill: 'none',
                dots: [
                  { x: -12, y: -12, filled: true },
                  { x: 12, y: 12, filled: true },
                ],
              },
            ],
          },
          {
            label: '4',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 70,
                fill: 'gray',
                dots: [
                  { x: -14, y: -14, filled: false },
                  { x: 0, y: 0, filled: false },
                  { x: 14, y: 14, filled: false },
                ],
              },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 70,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -14, filled: true },
                      { x: 14, y: -14, filled: true },
                      { x: -14, y: 14, filled: true },
                      { x: 14, y: 14, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik hanya 4 (progresi $+1$ biasa), padahal pola jumlah titik adalah deret Fibonacci $1, 1, 2, 3, 5$.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 70,
                    fill: 'gray',
                    dots: [
                      { x: -14, y: -14, filled: true },
                      { x: 14, y: -14, filled: true },
                      { x: 0, y: 0, filled: true },
                      { x: -14, y: 14, filled: true },
                      { x: 14, y: 14, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik benar 5 (hitam), tetapi warna persegi luar seharusnya kembali putih (`none`).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 70,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -14, filled: false },
                      { x: 14, y: -14, filled: false },
                      { x: 0, y: 0, filled: false },
                      { x: -14, y: 14, filled: false },
                      { x: 14, y: 14, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik pada panel ganjil (1, 3, 5) berwarna hitam (`filled`), bukan putih.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 70,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -14, filled: true },
                      { x: 14, y: -14, filled: true },
                      { x: 0, y: 0, filled: true },
                      { x: -14, y: 14, filled: true },
                      { x: 14, y: 14, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Memuat $2 + 3 = 5$ titik hitam di dalam persegi putih.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 70,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -14, filled: true },
                      { x: 0, y: -14, filled: true },
                      { x: 14, y: -14, filled: true },
                      { x: -14, y: 14, filled: true },
                      { x: 0, y: 14, filled: true },
                      { x: 14, y: 14, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Memuat 6 titik ($3\\times 2$).',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Terdapat dua pola serentak:\n1. **Deret Fibonacci pada Jumlah Titik:** $1, 1, 2, 3, \\dots$ di mana $a_n = a_{n-1} + a_{n-2}$. Panel ke-5 memiliki $2 + 3 = 5$ titik.\n2. **Alternasi Kontras Bingkai-Titik:** pada panel ganjil (1, 3, 5) bingkai putih dengan titik hitam; pada panel genap (2, 4) bingkai abu-abu dengan titik putih. Maka panel ke-5 adalah **persegi putih dengan 5 titik hitam** (Opsi D).',
      },
    },
    {
      id: 'TIU-F03-HOTS-04',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Komposisi 3 Aturan: Poligon +1 Sisi, Rotasi Panah, Siklus Isian',
      stem: 'Tentukan gambar keempat yang melengkapi serial komposisi berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'triangle', x: 50, y: 54, size: 78, fill: 'none' },
              { shape: 'arrow', x: 50, y: 58, size: 22, rotation: 0, fill: 'none' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 22, rotation: 90, fill: 'gray' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'pentagon', x: 50, y: 52, size: 74, fill: 'none' },
              { shape: 'arrow', x: 50, y: 52, size: 22, rotation: 180, fill: 'solid' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 22, rotation: 270, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah masih hitam penuh, padahal siklus 3 warna (`none -> gray -> solid -> none`) mengembalikan warna panah menjadi putih.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 22, rotation: 270, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Poligon menjadi segienam (6 sisi), panah berputar $+90^\\circ$ CW menghadap kiri ($270^\\circ$), dan siklus isian kembali ke putih (`none`).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 22, rotation: 90, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah menghadap ke kanan ($90^\\circ$), bukan ke kiri ($270^\\circ$).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 52, size: 74, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 52, size: 22, rotation: 270, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bangun luar masih segilima (5 sisi), belum bertambah menjadi segienam.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'gray' },
                  { shape: 'arrow', x: 50, y: 50, size: 22, rotation: 270, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Siklus warna berlaku pada panah di dalam, bukan pada poligon luar.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Urai tiga parameter secara terpisah:\n1. **Poligon Luar ($+1$ sisi):** segitiga ($3$) $\\to$ persegi ($4$) $\\to$ segilima ($5$) $\\to$ **segienam ($6$)**.\n2. **Rotasi Panah Dalam ($+90^\\circ$ CW):** atas ($0^\\circ$) $\\to$ kanan ($90^\\circ$) $\\to$ bawah ($180^\\circ$) $\\to$ **kiri ($270^\\circ$)**.\n3. **Siklus Warna Panah (Periode 3):** putih (`none`) $\\to$ abu-abu (`gray`) $\\to$ hitam (`solid`) $\\to$ **putih (`none`)**.\nHasil akhirnya adalah Opsi B.',
      },
    },
    {
      id: 'TIU-F03-HOTS-05',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Lintasan 8-Titik Keliling (+3 Langkah) & Refleksi Vertikal',
      stem: 'Pilihlah gambar keempat yang paling tepat melanjutkan pola serial berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 0, fill: 'none' },
              { shape: 'diamond', x: 50, y: 24, size: 14, fill: 'solid' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 180, fill: 'none' },
              { shape: 'diamond', x: 74, y: 74, size: 14, fill: 'solid' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 0, fill: 'none' },
              { shape: 'diamond', x: 24, y: 50, size: 14, fill: 'solid' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 180, fill: 'none' },
                  { shape: 'diamond', x: 74, y: 26, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Belah ketupat melompat $+3$ titik keliling CW dari Tengah Kiri ke Kanan Atas, sementara segitiga di pusat terbalik menghadap bawah.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 0, fill: 'none' },
                  { shape: 'diamond', x: 74, y: 26, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi belah ketupat benar di kanan atas, tetapi segitiga seharusnya menghadap ke bawah ($180^\\circ$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 180, fill: 'none' },
                  { shape: 'diamond', x: 76, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Belah ketupat melompat $+4$ titik ke Tengah Kanan, bukan $+3$ titik.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 180, fill: 'none' },
                  { shape: 'diamond', x: 26, y: 26, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kiri atas hanya berjarak $+1$ langkah CW dari Tengah Kiri.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 180, fill: 'solid' },
                  { shape: 'diamond', x: 74, y: 26, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Warna segitiga dan belah ketupat tertukar.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Beri indeks 8 titik keliling persegi searah jarum jam: $0=$ Tengah Atas, $1=$ Kanan Atas, $2=$ Tengah Kanan, $3=$ Kanan Bawah, $4=$ Tengah Bawah, $5=$ Kiri Bawah, $6=$ Tengah Kiri, $7=$ Kiri Atas.\n- Posisi belah ketupat hitam bergerak dengan aturan $(p + 3) \\bmod 8$: $0 \\to 3 \\to 6 \\to (6+3)\\bmod 8 = 1$ (**Kanan Atas**).\n- Segitiga di pusat mengalami refleksi vertikal bergantian: atas ($0^\\circ$) $\\to$ bawah ($180^\\circ$) $\\to$ atas ($0^\\circ$) $\\to$ **bawah ($180^\\circ$)**.',
        fastTrick: 'Pada lintasan 8 titik, lompat $+3$ searah jarum jam selalu tepat satu titik sebelum posisi berseberangan ($+4$).',
      },
    },
    {
      id: 'TIU-F03-HOTS-06',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Pertukaran Lapisan Berantai 3-Bangun & Alternasi Arsiran',
      stem: 'Tentukan gambar keempat yang paling tepat untuk melanjutkan pola lapisan bersarang berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 80, fill: 'none' },
              { shape: 'square', x: 50, y: 50, size: 46, fill: 'gray' },
              { shape: 'hexagon', x: 50, y: 50, size: 22, fill: 'solid' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'hexagon', x: 50, y: 50, size: 82, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 46, fill: 'striped' },
              { shape: 'square', x: 50, y: 50, size: 20, fill: 'solid' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none' },
              { shape: 'hexagon', x: 50, y: 50, size: 46, fill: 'gray' },
              { shape: 'circle', x: 50, y: 50, size: 20, fill: 'solid' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 80, fill: 'none' },
                  { shape: 'square', x: 50, y: 50, size: 46, fill: 'gray' },
                  { shape: 'hexagon', x: 50, y: 50, size: 22, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Urutan bangun benar, tetapi isian lapisan tengah pada panel genap (2, 4) seharusnya bergaris miring (`striped`), bukan abu-abu.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 82, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 46, fill: 'striped' },
                  { shape: 'square', x: 50, y: 50, size: 20, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini mengulang susunan bangun pada panel 2.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 80, fill: 'none' },
                  { shape: 'hexagon', x: 50, y: 50, size: 46, fill: 'striped' },
                  { shape: 'square', x: 50, y: 50, size: 20, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lapisan tengah dan dalam tertukar; persegi dari luar harus masuk ke lapisan tengah.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 80, fill: 'none' },
                  { shape: 'square', x: 50, y: 50, size: 46, fill: 'striped' },
                  { shape: 'hexagon', x: 50, y: 50, size: 22, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Lingkaran terdalam keluar menjadi bingkai terluar (putih), persegi masuk ke tengah (arsir miring), dan segienam masuk ke inti (hitam penuh).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 80, fill: 'none' },
                  { shape: 'square', x: 50, y: 50, size: 46, fill: 'striped' },
                  { shape: 'hexagon', x: 50, y: 50, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bangun inti terdalam selalu berwarna hitam penuh (`solid`), bukan putih.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Amati pergeseran lapisan $(\\text{Luar}, \\text{Tengah}, \\text{Dalam}) \\to (\\text{Dalam}, \\text{Luar}, \\text{Tengah})$:\n- Panel 1: `(Lingkaran, Persegi, Segienam)`\n- Panel 2: `(Segienam, Lingkaran, Persegi)`\n- Panel 3: `(Persegi, Segienam, Lingkaran)`\n- Panel 4: `(Lingkaran, Persegi, Segienam)`.\nSementara itu, isian lapisan tengah bergantian `gray` (panel 1) $\\to$ `striped` (panel 2) $\\to$ `gray` (panel 3) $\\to$ **`striped`** (panel 4), sedangkan luar selalu putih dan inti selalu hitam (Opsi D).',
      },
    },
    {
      id: 'TIU-F03-HOTS-07',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Migrasi Elemen Dalam-ke-Luar & Inversi Warna Titik',
      stem: 'Tentukan gambar keempat yang paling tepat melengkapi perubahan posisi titik berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
              { shape: 'circle', x: 42, y: 44, size: 8, fill: 'solid' },
              { shape: 'circle', x: 58, y: 44, size: 8, fill: 'solid' },
              { shape: 'circle', x: 58, y: 58, size: 8, fill: 'solid' },
              { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
              { shape: 'circle', x: 58, y: 44, size: 8, fill: 'solid' },
              { shape: 'circle', x: 58, y: 58, size: 8, fill: 'solid' },
              { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
              { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
              { shape: 'circle', x: 58, y: 58, size: 8, fill: 'solid' },
              { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
              { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
              { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
                  { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
                  { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 82, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik di dalam (1) dan di luar (3) tepat, tetapi titik ketiga di luar seharusnya berubah menjadi putih.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
                  { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 82, size: 8, fill: 'none' },
                  { shape: 'circle', x: 18, y: 82, size: 8, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Semua 4 titik sudah keluar, ini merupakan kondisi panel ke-5.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
                  { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
                  { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 18, y: 82, size: 8, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik luar ketiga berada di kiri bawah, melompati sudut kanan bawah pada urutan CW.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
                  { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
                  { shape: 'circle', x: 58, y: 58, size: 8, fill: 'solid' },
                  { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 82, size: 8, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Total titik menjadi 5 (2 di dalam + 3 di luar), padahal jumlah total titik selalu 4.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
                  { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
                  { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 82, size: 8, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Tersisa 1 titik hitam di dalam (kiri bawah) dan 3 titik putih di sudut luar (kiri atas, kanan atas, kanan bawah).',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Total elemen kecil selalu konstan $4$ buah. Pada setiap langkah, tepat **1 titik bermigrasi dari dalam segilima ke sudut luar panel** mengikuti urutan searah jarum jam (kiri atas $\\to$ kanan atas $\\to$ kanan bawah) sambil **berubah warna** dari hitam (`solid`) menjadi putih (`none`).\n- Panel 1: 4 dalam, 0 luar\n- Panel 2: 3 dalam, 1 luar\n- Panel 3: 2 dalam, 2 luar\n- Panel 4: **1 dalam (hitam kiri bawah), 3 luar (putih di kiri atas, kanan atas, kanan bawah)** (Opsi E).',
      },
    },
    {
      id: 'TIU-F03-HOTS-08',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Operator XOR / Selisih Simetris',
      stem: 'Tentukan gambar yang paling tepat mengisi kotak tanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
              { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
              { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
              { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
              { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
              { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini hasil Overlay ($C_1 \\cup C_2$) di mana titik kiri tidak dibatalkan.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Posisi Kiri muncul di C1 dan C2 sehingga saling meniadakan (XOR), sementara Atas, Kanan, Bawah, dan Pusat bertahan.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini adalah hasil Irisan ($C_1 \\cap C_2$), berkebalikan dengan aturan XOR.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik Pusat hanya muncul di C2 sehingga seharusnya ikut bertahan.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik Kanan dan Pusat dihilangkan secara keliru.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Setiap baris menerapkan operator **XOR (Selisih Simetris)**: $M_{i,3} = M_{i,1} \\oplus M_{i,2}$ (posisi yang ada di kedua sel saling meniadakan; posisi yang hanya muncul sekali bertahan).\n- Baris 1: `Atas` muncul di C1 & C2 $\\to$ hilang. Sisa: `{Kiri, Kanan, Pusat}`.\n- Baris 2: `Bawah` dan `Pusat` muncul di C1 & C2 $\\to$ hilang. Sisa: `{Atas, Kanan}`.\n- Baris 3: hanya `Kiri` yang muncul di C1 & C2 $\\to$ hilang. Sisa: `{Atas, Kanan, Bawah, Pusat}` (Opsi B).',
      },
    },
    {
      id: 'TIU-F03-HOTS-09',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Operator Irisan / Intersection',
      stem: 'Tentukan gambar yang paling tepat mengisi kotak tanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 70, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 70, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 70, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Hanya posisi Kanan Atas dan Kiri Bawah yang muncul sekaligus di Baris 3 Kolom 1 dan Kolom 2.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 70, y: 70, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini adalah hasil XOR ($C_1 \\oplus C_2$), bukan Irisan.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Elemen pusat tidak ada di Kolom 2, sehingga tidak lolos irisan.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 70, y: 70, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini hasil Overlay ($C_1 \\cup C_2$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi Kiri Bawah juga dimiliki keduanya sehingga harus ikut bertahan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Setiap baris menerapkan operator **Irisan / Intersection ($M_{i,3} = M_{i,1} \\cap M_{i,2}$)**: hanya belah ketupat yang posisinya **sama-sama hadir** di Kolom 1 dan Kolom 2 yang dipertahankan di Kolom 3.\n- Baris 1: irisan menghasilkan `{Kanan Atas, Pusat}`.\n- Baris 2: irisan menghasilkan `{Kiri Atas, Kiri Bawah}`.\n- Baris 3: C1 punya `{Kanan Atas, Kiri Bawah, Pusat}` dan C2 punya `{Kiri Atas, Kanan Atas, Kanan Bawah, Kiri Bawah}`. Irisan keduanya adalah **`{Kanan Atas, Kiri Bawah}`** (Opsi A).',
      },
    },
    {
      id: 'TIU-F03-HOTS-10',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Hukum Sudoku 3-Variabel Ortogonal',
      stem: 'Pilihlah gambar yang paling tepat mengisi bagian bertanda tanya berdasarkan pola distribusi atribut pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'triangle', x: 50, y: 54, size: 76, fill: 'none' },
              { shape: 'circle', x: 50, y: 58, size: 22, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'diamond', x: 50, y: 50, size: 24, fill: 'gray' },
            ],
          },
          {
            elements: [
              { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
              { shape: 'star', x: 50, y: 50, size: 24, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'star', x: 50, y: 50, size: 24, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 22, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'triangle', x: 50, y: 54, size: 76, fill: 'none' },
              { shape: 'diamond', x: 50, y: 58, size: 24, fill: 'gray' },
            ],
          },
          {
            elements: [
              { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
              { shape: 'diamond', x: 50, y: 50, size: 24, fill: 'gray' },
            ],
          },
          {
            elements: [
              { shape: 'triangle', x: 50, y: 54, size: 76, fill: 'none' },
              { shape: 'star', x: 50, y: 58, size: 24, fill: 'solid' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 22, fill: 'gray' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lingkaran dalam tidak boleh abu-abu karena abu-abu sudah ada di Baris 3 Kolom 1 dan Kolom 3 Baris 2.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'diamond', x: 50, y: 50, size: 24, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Belah ketupat sudah muncul di Baris 3 Kolom 1 dan Baris 2 Kolom 3.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Segienam luar sudah ada di Baris 3 Kolom 1 dan Baris 1 Kolom 3.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Melengkapi tiga atribut Sudoku sekaligus pada Baris 3 & Kolom 3: bingkai luar Persegi, bangun dalam Lingkaran, dan isian Putih (`none`).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 22, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Isian hitam penuh (`solid`) sudah digunakan di Baris 3 Kolom 2 dan Baris 1 Kolom 3.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Matriks ini mengikuti **Hukum Sudoku 3-Variabel** pada setiap baris maupun kolom:\n1. **Bingkai Luar:** `{Segitiga, Persegi, Segienam}`. Baris 3 sudah memiliki Segienam & Segitiga $\\implies$ wajib **Persegi**.\n2. **Bangun Dalam:** `{Lingkaran, Belah Ketupat, Bintang}`. Baris 3 sudah memiliki Belah Ketupat & Bintang $\\implies$ wajib **Lingkaran**.\n3. **Isian Bangun Dalam:** `{Putih, Abu-abu, Hitam}`. Baris 3 sudah memiliki Abu-abu & Hitam $\\implies$ wajib **Putih (`none`)**.\nHanya Opsi D yang memenuhi ketiganya.',
      },
    },
    {
      id: 'TIU-F03-HOTS-11',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Rotasi Dual-Sumbu (+90 Horizontal, +45 Vertikal) & Sudoku Isian',
      stem: 'Tentukan gambar yang paling tepat mengisi kotak bertanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 0, fill: 'none' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'gray' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 180, fill: 'solid' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 45, fill: 'gray' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 135, fill: 'solid' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 225, fill: 'none' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'solid' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 180, fill: 'none' }] },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Arah rotasi benar ke kiri ($270^\\circ$), tetapi warna putih sudah dipakai di Baris 3 Kolom 2.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 315, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. Warna abu-abu benar, tetapi sudut $315^\\circ$ (kiri atas) keliru (+135 dari $180^\\circ$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'gray' }] }],
          },
          optionAnalysis: 'Benar. Panah berputar $+90^\\circ$ CW dari $180^\\circ$ ke $270^\\circ$ (kiri) dan melengkapi distribusi warna abu-abu.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Warna hitam sudah muncul di Baris 3 Kolom 1 dan Baris 1 Kolom 3.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. Panah mengarah ke kanan ($90^\\circ$), berlawanan arah dengan hasil $+90^\\circ$ dari bawah.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pola dua dimensi berlaku secara simultan:\n1. **Sudut Panah:** bergeser ke kanan (antar-kolom) bertambah **$+90^\\circ$ CW**; bergeser ke bawah (antar-baris) bertambah **$+45^\\circ$ CW**. Pada Baris 3: $90^\\circ \\to 180^\\circ \\to \\mathbf{270^\\circ}$ (konsisten pula dengan Kolom 3: $180^\\circ \\to 225^\\circ \\to \\mathbf{270^\\circ}$).\n2. **Isian Warna (Sudoku):** tiap baris dan kolom memuat `{none, gray, solid}`. Pada Baris 3 sudah ada `solid` dan `none`, maka sel `?` wajib berwarna **`gray`** (Opsi C).',
      },
    },
    {
      id: 'TIU-F03-HOTS-12',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Aljabar Titik Bertanda (Hitam +1 vs Putih -1)',
      stem: 'Tentukan gambar yang paling tepat mengisi kotak bertanda tanya berdasarkan operasi kuantitatif titik pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'circle', x: 25, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 50, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 75, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 50, y: 62, size: 12, fill: 'solid' },
            ],
          },
          {
            elements: [{ shape: 'circle', x: 50, y: 50, size: 12, fill: 'none' }],
          },
          {
            elements: [
              { shape: 'circle', x: 25, y: 50, size: 12, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 12, fill: 'solid' },
              { shape: 'circle', x: 75, y: 50, size: 12, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 38, y: 50, size: 12, fill: 'solid' },
              { shape: 'circle', x: 62, y: 50, size: 12, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 25, y: 38, size: 12, fill: 'none' },
              { shape: 'circle', x: 50, y: 38, size: 12, fill: 'none' },
              { shape: 'circle', x: 75, y: 38, size: 12, fill: 'none' },
              { shape: 'circle', x: 38, y: 62, size: 12, fill: 'none' },
              { shape: 'circle', x: 62, y: 62, size: 12, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 25, y: 50, size: 12, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 12, fill: 'none' },
              { shape: 'circle', x: 75, y: 50, size: 12, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 25, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 50, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 75, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 38, y: 62, size: 12, fill: 'solid' },
              { shape: 'circle', x: 62, y: 62, size: 12, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 25, y: 50, size: 12, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 12, fill: 'none' },
              { shape: 'circle', x: 75, y: 50, size: 12, fill: 'none' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 38, y: 50, size: 12, fill: 'none' },
                  { shape: 'circle', x: 62, y: 50, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah 2 benar, tetapi nilai bersih positif ($+5 - 3 = +2$) sehingga harus berwarna hitam (`solid`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 38, y: 50, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 62, y: 50, size: 12, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. 5 titik hitam ($+5$) digabung dengan 3 titik putih ($-3$) menghasilkan $+2$, yaitu 2 titik hitam.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 25, y: 38, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 38, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 75, y: 38, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 25, y: 62, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 62, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 75, y: 62, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 38, y: 78, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 62, y: 78, size: 12, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Menjumlahkan mutlak $5 + 3 = 8$ mengabaikan tanda berlawanan dari titik putih.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 38, y: 50, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 62, y: 50, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Sel hasil Kolom 3 selalu homogen satu warna sesuai nilai bersihnya.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'circle', x: 50, y: 50, size: 12, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Selisih $5 - 3 = 2$, bukan $1$.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Tetapkan nilai bertanda: **lingkaran hitam $= +1$** dan **lingkaran putih $= -1$**, dengan hukum baris $M_{i,3} = M_{i,1} + M_{i,2}$:\n- Baris 1: $(+4) + (-1) = +3 \\implies 3$ lingkaran hitam.\n- Baris 2: $(+2) + (-5) = -3 \\implies 3$ lingkaran putih.\n- Baris 3: $(+5) + (-3) = +2 \\implies$ **2 lingkaran hitam** (Opsi B).',
      },
    },
    {
      id: 'TIU-F03-HOTS-13',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Pergeseran Siklik Triplet Baris-Kolom',
      stem: 'Tentukan urutan tiga bangun yang tepat mengisi kotak tanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'triangle', x: 26, y: 50, size: 16, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 15, fill: 'solid' },
              { shape: 'diamond', x: 74, y: 50, size: 16, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'diamond', x: 26, y: 50, size: 16, fill: 'solid' },
              { shape: 'triangle', x: 50, y: 50, size: 16, fill: 'solid' },
              { shape: 'circle', x: 74, y: 50, size: 15, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 26, y: 50, size: 15, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 50, size: 16, fill: 'solid' },
              { shape: 'triangle', x: 74, y: 50, size: 16, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'diamond', x: 26, y: 50, size: 16, fill: 'none' },
              { shape: 'triangle', x: 50, y: 50, size: 16, fill: 'none' },
              { shape: 'circle', x: 74, y: 50, size: 15, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 26, y: 50, size: 15, fill: 'none' },
              { shape: 'diamond', x: 50, y: 50, size: 16, fill: 'none' },
              { shape: 'triangle', x: 74, y: 50, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'triangle', x: 26, y: 50, size: 16, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 15, fill: 'none' },
              { shape: 'diamond', x: 74, y: 50, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 26, y: 50, size: 15, fill: 'gray' },
              { shape: 'diamond', x: 50, y: 50, size: 16, fill: 'gray' },
              { shape: 'triangle', x: 74, y: 50, size: 16, fill: 'gray' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'triangle', x: 26, y: 50, size: 16, fill: 'gray' },
              { shape: 'circle', x: 50, y: 50, size: 15, fill: 'gray' },
              { shape: 'diamond', x: 74, y: 50, size: 16, fill: 'gray' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'diamond', x: 26, y: 50, size: 16, fill: 'solid' },
                  { shape: 'triangle', x: 50, y: 50, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 74, y: 50, size: 15, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Urutan bangun benar, tetapi seluruh bangun di Baris 3 berwarna abu-abu (`gray`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 26, y: 50, size: 15, fill: 'gray' },
                  { shape: 'diamond', x: 50, y: 50, size: 16, fill: 'gray' },
                  { shape: 'triangle', x: 74, y: 50, size: 16, fill: 'gray' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Urutan ini mengulang Baris 3 Kolom 1 (setara geser 2 langkah, bukan 1 langkah).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'diamond', x: 26, y: 50, size: 16, fill: 'gray' },
                  { shape: 'circle', x: 50, y: 50, size: 15, fill: 'gray' },
                  { shape: 'triangle', x: 74, y: 50, size: 16, fill: 'gray' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lingkaran dan segitiga tertukar posisinya; lingkaran di tengah bergeser ke kanan.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'triangle', x: 26, y: 50, size: 16, fill: 'gray' },
                  { shape: 'diamond', x: 50, y: 50, size: 16, fill: 'gray' },
                  { shape: 'circle', x: 74, y: 50, size: 15, fill: 'gray' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Segitiga di kiri seharusnya ikut bergeser ke posisi tengah.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'diamond', x: 26, y: 50, size: 16, fill: 'gray' },
                  { shape: 'triangle', x: 50, y: 50, size: 16, fill: 'gray' },
                  { shape: 'circle', x: 74, y: 50, size: 15, fill: 'gray' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Pergeseran siklik ke kanan 1 posisi dari `[Segitiga, Lingkaran, Belah Ketupat]` menghasilkan `[Belah Ketupat, Segitiga, Lingkaran]` berwarna abu-abu.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Setiap langkah ke kanan (maupun ke bawah), ketiga bangun bergeser **siklik 1 posisi ke kanan** ($[X, Y, Z] \\to [Z, X, Y]$). Pada Baris 3 Kolom 2 urutannya adalah `[Segitiga, Lingkaran, Belah Ketupat]`, maka di Kolom 3 belah ketupat melompat ke kiri menjadi **`[Belah Ketupat, Segitiga, Lingkaran]`** dengan warna abu-abu sesuai Baris 3 (Opsi E).',
      },
    },
    {
      id: 'TIU-F03-HOTS-14',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Komposisi Refleksi Horizontal (C1->C2) & Rotasi 90 CW (C2->C3)',
      stem: 'Tentukan gambar yang paling tepat mengisi kotak tanda tanya berdasarkan transformasi berurutan pada tiap baris matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 34, y: 34, size: 24, rotation: 0, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 66, y: 34, size: 24, rotation: 0, fill: 'solid' },
              { shape: 'circle', x: 34, y: 66, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 66, y: 66, size: 24, rotation: 90, fill: 'solid' },
              { shape: 'circle', x: 34, y: 34, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 34, y: 66, size: 24, rotation: 90, fill: 'solid' },
              { shape: 'circle', x: 66, y: 34, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 66, y: 66, size: 24, rotation: 270, fill: 'solid' },
              { shape: 'circle', x: 34, y: 34, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 34, y: 66, size: 24, rotation: 0, fill: 'solid' },
              { shape: 'circle', x: 66, y: 34, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 66, y: 34, size: 24, rotation: 180, fill: 'solid' },
              { shape: 'circle', x: 34, y: 66, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 34, y: 34, size: 24, rotation: 180, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 14, fill: 'none' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'arrow', x: 66, y: 34, size: 24, rotation: 90, fill: 'solid' },
                  { shape: 'circle', x: 34, y: 66, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi sudut benar, tetapi rotasi panah $90^\\circ$ CW dari $180^\\circ$ (bawah) harusnya menunjuk ke kiri ($270^\\circ$), bukan ke kanan.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'arrow', x: 34, y: 66, size: 24, rotation: 270, fill: 'solid' },
                  { shape: 'circle', x: 66, y: 34, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini adalah hasil rotasi $90^\\circ$ berlawanan jarum jam (CCW) dari Kolom 2.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'arrow', x: 66, y: 34, size: 24, rotation: 270, fill: 'solid' },
                  { shape: 'circle', x: 34, y: 66, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Seluruh panel Kolom 2 diputar $90^\\circ$ CW: panah di kiri atas menghadap bawah berpindah ke kanan atas menghadap kiri ($270^\\circ$), dan lingkaran kanan bawah berpindah ke kiri bawah.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'arrow', x: 66, y: 34, size: 24, rotation: 180, fill: 'solid' },
                  { shape: 'circle', x: 34, y: 66, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah belum ikut berotasi $90^\\circ$ CW (masih menghadap bawah).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'arrow', x: 66, y: 66, size: 24, rotation: 270, fill: 'solid' },
                  { shape: 'circle', x: 34, y: 34, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah berpindah $+180^\\circ$ ke kanan bawah, bukan $+90^\\circ$ CW ke kanan atas.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada setiap baris berlaku dua operator berurutan:\n1. **Kolom 1 $\\to$ Kolom 2 (Refleksi Horizontal):** seluruh isi panel dicerminkan kiri $\\leftrightarrow$ kanan (terlihat di Baris 2 saat panah menghadap kanan berubah menjadi menghadap kiri).\n2. **Kolom 2 $\\to$ Kolom 3 (Rotasi $90^\\circ$ CW):** seluruh panel Kolom 2 diputar $90^\\circ$ searah jarum jam.\nPada Baris 3 Kolom 2, panah di **kiri atas** menghadap **bawah** ($180^\\circ$) dan lingkaran di **kanan bawah**. Setelah diputar $90^\\circ$ CW: panah pindah ke **kanan atas** menghadap **kiri** ($270^\\circ$), dan lingkaran pindah ke **kiri bawah** (Opsi C).',
      },
    },
    {
      id: 'TIU-F03-HOTS-15',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Dual-Operator: XOR Posisi + Inversi Warna',
      stem: 'Tentukan gambar yang paling tepat mengisi posisi tanda tanya pada matriks 3×3 kombinasi aturan berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 34, y: 34, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 34, y: 34, size: 16, fill: 'none' },
              { shape: 'circle', x: 66, y: 66, size: 16, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 34, y: 34, size: 16, fill: 'none' },
              { shape: 'circle', x: 34, y: 66, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 16, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 34, y: 34, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'none' },
              { shape: 'circle', x: 34, y: 66, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 16, fill: 'none' },
              { shape: 'circle', x: 34, y: 66, size: 16, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 34, y: 34, size: 16, fill: 'none' },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'none' },
              { shape: 'circle', x: 34, y: 66, size: 16, fill: 'solid' },
            ],
          },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 34, y: 34, size: 16, fill: 'none' },
                  { shape: 'circle', x: 66, y: 66, size: 16, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi XOR sudah tepat (Kiri Atas & Kanan Bawah), tetapi warna kedua lingkaran belum diinversi dari putih ke hitam.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 34, y: 34, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 66, y: 66, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Posisi Kanan Atas dan Kiri Bawah saling meniadakan (XOR), sementara Kiri Atas (putih) dan Kanan Bawah (putih) bertahan lalu terinversi menjadi hitam penuh.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 34, y: 34, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 66, y: 34, size: 16, fill: 'none' },
                  { shape: 'circle', x: 66, y: 66, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi Kanan Atas seharusnya tetap dibatalkan oleh XOR meskipun warnanya berbeda di Kolom 1 dan Kolom 2.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 66, y: 34, size: 16, fill: 'none' },
                  { shape: 'circle', x: 34, y: 66, size: 16, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini menerapkan operator Irisan ($C_1 \\cap C_2$), bukan XOR.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 34, y: 34, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 66, y: 34, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 66, y: 66, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 34, y: 66, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini menerapkan Overlay ($C_1 \\cup C_2$) dan menghitamkan seluruh kuadran.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Ini adalah soal HOTS **Dual-Operator** pada setiap baris matriks:\n1. **Operator Posisi (XOR):** kuadran yang terisi lingkaran baik di Kolom 1 maupun Kolom 2 (terlepas dari warnanya sama atau berbeda!) akan **saling menghilangkan**.\n2. **Operator Warna (Inversi):** lingkaran pada kuadran yang bertahan mengalami pembalikan warna (`solid` $\\leftrightarrow$ `none`).\n\nVerifikasi Baris 1 & 2:\n- Baris 1: `Kanan Atas` (putih & hitam) hilang $\\to$ `Kiri Atas` (hitam $\\to$ putih) dan `Kanan Bawah` (putih $\\to$ hitam).\n- Baris 2: `Kiri Atas` dan `Kiri Bawah` hilang $\\to$ `Kanan Atas` (putih $\\to$ hitam) dan `Kanan Bawah` (hitam $\\to$ putih).\n\nTerapkan pada Baris 3:\n- `Kanan Atas` (ada di C1 & C2) dan `Kiri Bawah` (ada di C1 & C2) **hilang**.\n- `Kiri Atas` (putih di C2) $\\to$ **hitam**; `Kanan Bawah` (putih di C1) $\\to$ **hitam** (Opsi B).',
        trapWarning: 'Pada operator posisi XOR murni, dua elemen di koordinat yang sama tetap saling membatalkan meskipun warnanya berbeda (terbukti di Baris 1 & Baris 2).',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-F03-01',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Apa perbedaan utama antara Serial Progresi Konstan dan Serial Progresi Bertingkat?',
      back: 'Progresi Konstan memiliki selisih langkah tetap (misal $+90^\\circ$ tiap panel), sedangkan Progresi Bertingkat memiliki selisih yang bertambah teratur (misal $+45^\\circ, +90^\\circ, +135^\\circ, +180^\\circ$).',
      memoryHook: 'Jangan berhenti cek di P1->P2; selalu cek P2->P3!',
    },
    {
      id: 'FC-TIU-F03-02',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Bagaimana strategi tercepat mengerjakan soal Serial Figural dengan 3–4 elemen berbeda dalam satu kotak?',
      back: 'Gunakan Metode Dekomposisi Lacak-Satu-Elemen: ikuti satu elemen paling mencolok dulu dari panel 1 ke 3, coret opsi salah, lalu cek elemen kedua.',
      memoryHook: 'Satu elemen per putaran scan = anti-pusing & lebih cepat.',
    },
    {
      id: 'FC-TIU-F03-03',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Pada lintasan 8 titik keliling persegi (4 sudut + 4 tengah sisi), melangkah $+3$ searah jarum jam (CW) setara dengan berapa langkah berlawanan jarum jam (CCW)?',
      back: '$3 \\text{ CW} \\equiv 5 \\text{ CCW}$ (atau satu titik sebelum posisi berseberangan diagonal/$+4$).',
      memoryHook: 'Keliling 8 titik: $+3$ CW = tepat sebelum seberangnya ($+4$).',
    },
    {
      id: 'FC-TIU-F03-04',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Apa definisi operator Overlay ($A \\cup B$) pada matriks figural 3×3?',
      back: 'Sel ke-3 merupakan gabungan seluruh elemen dari Sel 1 dan Sel 2; semua garis atau titik dari kedua sel tetap ditampilkan.',
      memoryHook: 'Overlay = Gabungan ($\\cup$), tumpuk dua gambar jadi satu.',
    },
    {
      id: 'FC-TIU-F03-05',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Apa definisi operator Irisan / Intersection ($A \\cap B$) pada matriks figural 3×3?',
      back: 'Sel ke-3 hanya mempertahankan elemen yang muncul di posisi yang sama pada KEDUA sel (Sel 1 dan Sel 2).',
      memoryHook: 'Irisan ($\cap$) = Hanya yang kembar di keduanya yang lolos.',
    },
    {
      id: 'FC-TIU-F03-06',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Apa definisi operator XOR / Selisih Simetris ($A \\oplus B$) pada matriks figural 3×3?',
      back: 'Elemen yang muncul di posisi sama pada Sel 1 dan Sel 2 saling meniadakan (hilang), sedangkan elemen yang hanya ada di salah satu sel tetap bertahan.',
      memoryHook: 'XOR = Kembar HILANG, Tunggal BERTAHAN.',
    },
    {
      id: 'FC-TIU-F03-07',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Mengapa hipotesis Overlay ($\\cup$) dari Baris 1 pada matriks 3×3 WAJIB diuji ulang pada Baris 2?',
      back: 'Karena jika pada Baris 1 tidak ada elemen yang bertumpuk, Overlay dan XOR memberi gambar identik. Hanya Baris 2 (yang punya posisi bertumpuk) yang membedakan keduanya.',
      memoryHook: 'Baris 1 untuk menebak, Baris 2 untuk membedakan Overlay vs XOR!',
    },
    {
      id: 'FC-TIU-F03-08',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Bagaimana cara mengenali pola Hukum Sudoku 3-Variabel pada matriks 3×3?',
      back: 'Setiap baris dan setiap kolom selalu memuat tepat satu kali kemunculan dari masing-masing 3 variasi atribut (misal 3 bentuk luar, 3 bentuk dalam, 3 warna isian).',
      memoryHook: 'Tiap baris & kolom = paket lengkap 3-serangkai tanpa duplikat.',
    },
    {
      id: 'FC-TIU-F03-09',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Sebutkan barisan jumlah elemen khas Deret Fibonacci Figural hingga suku ke-6!',
      back: '$1, 1, 2, 3, 5, 8$ (setiap suku adalah jumlah dari dua suku tepat sebelumnya).',
      memoryHook: 'Dua panel pertama sama ($1, 1$) lalu membesar ($2, 3, 5$)? Curigai Fibonacci!',
    },
    {
      id: 'FC-TIU-F03-10',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Bagaimana membedakan Refleksi Horizontal terhadap Rotasi $90^\\circ$ CW pada peralihan antar-kolom matriks 3×3?',
      back: 'Refleksi Horizontal hanya membalik arah kiri $\\leftrightarrow$ kanan (panah atas tetap mengarah ke atas), sedangkan Rotasi $90^\\circ$ CW memutar semua arah (panah atas berubah menghadap ke kanan).',
      memoryHook: 'Cermin kiri-kanan menjaga arah vertikal; rotasi $90^\\circ$ mengubah vertikal jadi horizontal.',
    },
    {
      id: 'FC-TIU-F03-11',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Bagaimana pola "Aljabar Titik Bertanda" bekerja pada matriks 3×3?',
      back: 'Titik hitam bernilai $+1$ dan titik putih bernilai $-1$ (atau sebaliknya), sehingga Sel 3 menampilkan selisih bersih dengan warna milik kelompok yang lebih banyak.',
      memoryHook: 'Hitam ($+1$) + Putih ($-1$) = saling melenyapkan berpasangan.',
    },
    {
      id: 'FC-TIU-F03-12',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Apa pola "Pertukaran Lapisan Berantai" (Ripple Shift) pada serial bangun bersarang 3 lapis?',
      back: 'Bangun terdalam (inti) keluar membesar menjadi bingkai terluar, sementara bingkai luar bergeser masuk ke tengah dan tengah menjadi inti.',
      memoryHook: 'Inti melompat ke paling luar; sisanya mundur satu lapis ke dalam.',
    },
  ],
};
