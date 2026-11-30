import { StudyModule } from '@/types/skd';

export const tiuF01AnalogiGambar: StudyModule = {
  id: 'TIU-F01',
  category: 'TIU',
  order: 19,
  title: 'Figural: Analogi Gambar (A : B = C : D)',
  subtitle:
    'Membedah transformasi rotasi, refleksi, perubahan jumlah sisi, inversi arsiran, dan pergeseran elemen melalui visual SVG parametrik.',
  estimatedMinutes: 45,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Konsep Dasar Perubahan Gambar pada Soal Analogi Figural SKD',
      fundamentalConcept:
        'Pada soal analogi gambar $A : B = C : D$, kita mencari aturan perubahan $T$ dari gambar $A$ ke gambar $B$, yaitu $B = T(A)$. Setelah itu, pakai aturan $T$ yang **sama persis** pada gambar $C$ untuk mendapat gambar $D$, yaitu $D = T(C)$. Umumnya, perubahan gambar adalah gabungan dari dua hal. Pertama, **perubahan letak dan arah**: putaran sudut $\\theta$ (**rotasi**), pencerminan kiri-kanan atau atas-bawah pada sumbu-$x$/sumbu-$y$ (**refleksi**), dan pergeseran posisi (**translasi**). Kedua, **perubahan bentuk dan isi**: tambah atau kurang jumlah sisi bangun ($n \\pm k$), balik warna atau arsiran (**inversi**), dan tukar tempat bagian dalam dengan luar.',
      fastTrick:
        'Pakai **Cara Coret Satu Ciri**: jangan memeriksa semua bagian gambar sekaligus. Pilih **satu bagian paling mencolok** (misalnya arah panah atau warna titik). Tentukan bentuknya pada gambar $D$, lalu langsung coret 2–3 pilihan jawaban yang salah sebelum mengecek ciri kedua.',
      commonTrap:
        'Jebakan yang sering muncul adalah tertukar antara **putar $180^\\circ$ (rotasi)** dan **cermin kiri-kanan (refleksi `flipX`)**. Pada bentuk yang sisi kiri-kanannya tidak sama, **putar $180^\\circ$** membalik arah atas-bawah sekaligus kiri-kanan. Sementara itu, **cermin kiri-kanan** hanya menukar posisi kiri dan kanan tanpa mengubah posisi atas-bawah.',
    },
    {
      type: 'comparison_table',
      title: '2. Tabel 6 Ciri Perubahan yang Wajib Dicek',
      headers: ['Parameter', 'Contoh Pola A ke B', 'Cara Verifikasi Cepat'],
      rows: [
        [
          '1. Rotasi Sudut ($\\theta$)',
          'Panah menghadap atas ($0^\\circ$) $\\to$ menghadap kanan ($90^\\circ$ CW).',
          'Tentukan arah putaran: searah jarum jam (CW) atau berlawanan (CCW) beserta besar sudutnya ($45^\\circ, 90^\\circ, 135^\\circ, 180^\\circ$).',
        ],
        [
          '2. Refleksi (Pencerminan)',
          'Elemen di sisi kiri berpindah simetris ke sisi kanan.',
          'Bayangkan garis cermin vertikal (kiri $\\leftrightarrow$ kanan) atau horizontal (atas $\\leftrightarrow$ bawah).',
        ],
        [
          '3. Jumlah Sisi / Elemen',
          'Segitiga ($3$ sisi) $\\to$ Persegi ($4$ sisi).',
          'Hitung selisih sisi poligon ($+1$ atau $-1$) maupun penambahan/pengurangan titik kecil.',
        ],
        [
          '4. Inversi Arsiran / Warna',
          'Putih (`none`) $\\to$ Hitam (`solid`), atau Arsir (`striped`) $\\to$ Abu-abu (`gray`).',
          'Periksa apakah warna bangun utama dan titik di dalamnya ikut bertukar atau tetap.',
        ],
        [
          '5. Pertukaran Lapisan (In-Out)',
          'Lingkaran kecil di dalam kotak besar $\\to$ Kotak kecil di dalam lingkaran besar.',
          'Bangun terluar mengecil ke dalam, bangun terdalam membesar ke luar.',
        ],
        [
          '6. Translasi Sudut / Posisi',
          'Titik di sudut kiri atas bergeser ke sudut kanan atas.',
          'Lacak pergerakan titik mengelilingi tepi panel searah atau berlawanan jarum jam.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '3. Jenis Perubahan Analogi Gambar ($A : B = C : D$) dan Cara Coret Jawaban',
      headers: ['Dimensi Perubahan', 'Ciri Visual ($A \\rightarrow B$)', 'Jebakan Umum & Cara Cek Cepat'],
      rows: [
        [
          'Rotasi vs Refleksi',
          'Orientasi bangun berputar searah/berlawanan jarum jam ($45^\\circ, 90^\\circ, 180^\\circ$) atau terbalik secara cermin horizontal/vertikal.',
          'Elemen asimetris yang dicerminkan tidak akan pernah cocok hanya dengan diputar; kunci satu titik sudut sebagai penanda arah.',
        ],
        [
          'Progresi Jumlah Sisi / Titik',
          'Jumlah sisi poligon atau titik penanda bertambah/berkurang konstan ($n \\pm k$, misal segitiga $\\rightarrow$ segiempat).',
          'Hitung terpisah antara titik isi (hitam) dan titik kosong (putih) karena keduanya sering memiliki aturan perubahan berlawanan.',
        ],
        [
          'Inversi Warna & Arsiran',
          'Isian bangun bertukar pola (hitam pekat $\\leftrightarrow$ putih kosong $\\leftrightarrow$ bergaris/abu-abu) antara elemen luar dan dalam.',
          'Perhatikan apakah pertukaran warna terjadi pada seluruh bangun atau hanya pada bangun yang berpindah posisi.',
        ],
        [
          'Relasi Posisi Dalam–Luar',
          'Bangun yang semula berada di dalam berpindah menjadi pembungkus luar dengan ukuran membesar, sementara bangun luar mengecil ke dalam.',
          'Pastikan orientasi rotasi bangun yang berpindah lapisan tetap dipertahankan sesuai aturan $A \\rightarrow B$.',
        ],
        [
          'Transformasi Komposit (2 Operasi)',
          'Kombinasi dua perubahan serentak, misalnya rotasi $90^\\circ$ CW sekaligus inversi warna atau penambahan satu elemen baru.',
          'Eliminasi 2–3 opsi salah menggunakan aturan pertama (rotasi/warna), lalu tentukan jawaban akhir dengan aturan kedua.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Matriks Penalaran Analitis & Transformasi Figural',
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
      title: '5. Ringkasan Hafalan Cepat dan Langkah Cek 15 Detik',
      headers: [
        'Langkah / Parameter Audit SVG',
        'Protokol Eliminasi 15 Detik ($A : B = C : D$)',
        'Jebakan Visual & Cara Cek Cepat',
      ],
      rows: [
        [
          'Detik 1–4: Isolasi 1 Elemen Mencolok',
          'Pilih atribut paling kontras di $A \\to B$ (mis. arah kepala panah atau warna `fill`: `none` $\\leftrightarrow$ `solid`), terapkan ke $C$, lalu coret 2–3 opsi salah.',
          'Jangan menganalisis semua elemen bersamaan; mengunci warna atau arah utama langsung memangkas separuh opsi pengecoh.',
        ],
        [
          'Detik 5–9: Bedakan Rotasi vs Refleksi',
          'Uji apakah $A \\to B$ berupa putaran $\\theta$ ($45^\\circ, 90^\\circ, 180^\\circ$ CW/CCW) atau pencerminan (`flipX` kiri–kanan / `flipY` atas–bawah).',
          'Jebakan klasik: mengira **rotasi $180^\\circ$** sama dengan **refleksi vertikal/horizontal**—pada bentuk asimetris, titik penanda kiri–kanan hanya berbalik pada refleksi.',
        ],
        [
          'Detik 10–12: Cek Sisi Poligon & Titik',
          'Hitung selisih jumlah sisi ($n \\pm k$) serta jumlah titik isi (`filled: true`) vs titik kosong (`filled: false`) secara terpisah.',
          'Sering kali jumlah sisi bertambah $+1$ sementara titik berkurang $-1$ atau bertukar status isi–kosong secara berlawanan.',
        ],
        [
          'Detik 13–15: Inversi Warna & Lapisan In–Out',
          'Pastikan apakah isian (`none`, `striped`, `gray`, `solid`) bertukar serentak dan apakah bangun dalam membesar ke luar menggantikan bingkai luar.',
          'Saat bangun dalam–luar bertukar lapisan, cek apakah sudut rotasi masing-masing elemen ikut dipertahankan atau ikut berputar.',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-F01-MD-01',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Rotasi 90 Derajat Searah Jarum Jam',
      stem: 'Pilihlah gambar yang tepat untuk melengkapi analogi hubungan gambar berikut ($A : B = C : ?$):',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 55, rotation: 0, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 55, rotation: 90, fill: 'none' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'triangle', x: 50, y: 50, size: 55, rotation: 0, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 55, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Segitiga diputar $90^\\circ$ searah jarum jam sehingga puncaknya menghadap ke kanan.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 55, rotation: 180, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Rotasi $180^\\circ$ membuat puncak segitiga menghadap ke bawah.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 55, rotation: 270, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Ini hasil rotasi $90^\\circ$ berlawanan jarum jam (menghadap kiri).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 55, rotation: 90, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Arah rotasi benar, tetapi warna tidak berubah menjadi hitam penuh.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 55, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Bentuk dasar C adalah segitiga, bukan panah.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Dari gambar $A$ ke $B$, panah yang semula menghadap ke atas ($0^\\circ$) diputar sebesar **$90^\\circ$ searah jarum jam** sehingga menghadap ke kanan ($90^\\circ$). Terapkan transformasi yang sama pada segitiga di gambar $C$: puncak segitiga yang menghadap ke atas berputar $90^\\circ$ searah jarum jam menjadi menghadap ke kanan.',
        fastTrick:
          'Arah atas $\\to$ kanan. Segitiga di $C$ puncaknya di atas, maka di $?$ puncaknya harus menunjuk ke kanan (Opsi A).',
      },
    },
    {
      id: 'TIU-F01-MD-02',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Inversi Warna Bangun (Putih ke Hitam)',
      stem: 'Tentukan gambar yang memiliki hubungan analogi yang sama seperti pasangan pertama:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'solid' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Bangun belum mengalami inversi warna.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi berubah menjadi segilima, padahal bentuk harus tetap segienam.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Arsiran garis miring tidak sesuai dengan perubahan menjadi hitam solid pada B.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar. Segienam tetap mempertahankan bentuk dan orientasinya serta berubah menjadi hitam penuh.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, rotation: 30, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Segienam ikut terputar $30^\\circ$, padahal tidak ada rotasi pada A ke B.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Transformasi dari $A$ ke $B$ mempertahankan bentuk, ukuran, dan orientasi bangun datar, tetapi mengubah isiannya dari transparan/putih (`none`) menjadi hitam penuh (`solid`). Maka segienam pada $C$ berubah menjadi segienam hitam penuh tanpa rotasi.',
      },
    },
    {
      id: 'TIU-F01-MD-03',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penambahan Jumlah Sisi Poligon (+1)',
      stem: 'Pilih gambar yang paling tepat untuk mengisi kotak bertanda tanya:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'triangle', x: 50, y: 50, size: 54, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'none' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Persegi memiliki 4 sisi (berkurang 1 dari segilima).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Segilima ($5$ sisi) bertambah $1$ sisi menjadi segienam ($6$ sisi).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'circle', x: 50, y: 50, size: 52, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Lingkaran tidak memiliki sudut/sisi poligon.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi benar ($6$), tetapi warna berubah menjadi hitam penuh.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'diamond', x: 50, y: 50, size: 54, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Belah ketupat hanya memiliki 4 sisi.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Hitung jumlah sisi bangun poligon: gambar $A$ adalah segitiga ($3$ sisi) dan gambar $B$ adalah persegi ($4$ sisi), sehingga aturannya adalah **$+1$ sisi**. Gambar $C$ adalah segilima ($5$ sisi), maka gambar $?$ harus memiliki $5 + 1 = 6$ sisi yaitu segienam (Opsi B).',
      },
    },
    {
      id: 'TIU-F01-MD-04',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Pertukaran Lapisan Dalam-Luar',
      stem: 'Tentukan gambar yang sesuai untuk melengkapi analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'square', x: 50, y: 50, size: 28, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 30, fill: 'solid' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'triangle', x: 50, y: 54, size: 72, fill: 'none' },
              { shape: 'diamond', x: 50, y: 58, size: 26, fill: 'solid' },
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
                  { shape: 'diamond', x: 50, y: 50, size: 70, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 52, size: 26, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Belah ketupat yang semula kecil dan hitam membesar di luar (putih), sementara segitiga membesar/mengecil ke dalam (hitam).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 50, size: 70, fill: 'solid' },
                  { shape: 'triangle', x: 50, y: 52, size: 26, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Warna lapisan terbalik: lapisan luar harus tetap putih dan lapisan dalam harus hitam.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 54, size: 72, fill: 'none' },
                  { shape: 'diamond', x: 50, y: 58, size: 26, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi bangun dalam dan luar belum bertukar.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 52, size: 26, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bangun dalam pada C adalah belah ketupat, bukan persegi.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 50, size: 70, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 26, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bangun luar pada C adalah segitiga, bukan lingkaran.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$, dua bangun bertukar lapisan (dalam menjadi luar dan sebaliknya), sementara aturan warna tetap mempertahankan **bangun luar berwarna putih (`none`)** dan **bangun dalam berwarna hitam (`solid`)**. Maka pada $C$, belah ketupat menjadi bangun luar (putih) dan segitiga menjadi bangun dalam (hitam).',
      },
    },
    {
      id: 'TIU-F01-MD-05',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penambahan Titik & Perubahan Warna Titik',
      stem: 'Pilih gambar yang tepat untuk melengkapi hubungan gambar berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 56,
                dots: [{ x: 0, y: 0, filled: true }],
              },
            ],
          },
          {
            label: 'B',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 56,
                dots: [
                  { x: -10, y: 0, filled: true },
                  { x: 10, y: 0, filled: true },
                ],
              },
            ],
          },
          {
            label: 'C',
            elements: [
              {
                shape: 'circle',
                x: 50,
                y: 50,
                size: 58,
                dots: [
                  { x: -10, y: 0, filled: false },
                  { x: 10, y: 0, filled: false },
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
                    shape: 'circle',
                    x: 50,
                    y: 50,
                    size: 58,
                    dots: [{ x: 0, y: 0, filled: false }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik berkurang menjadi 1, padahal aturannya bertambah 1.',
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
                    shape: 'circle',
                    x: 50,
                    y: 50,
                    size: 58,
                    dots: [
                      { x: -12, y: 0, filled: true },
                      { x: 0, y: 0, filled: true },
                      { x: 12, y: 0, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik pada C berlubang/putih, tidak berubah menjadi hitam penuh.',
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
                    shape: 'circle',
                    x: 50,
                    y: 50,
                    size: 58,
                    dots: [
                      { x: -12, y: 0, filled: false },
                      { x: 0, y: 0, filled: false },
                      { x: 12, y: 0, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Jumlah titik putih bertambah dari 2 menjadi 3 di dalam lingkaran.',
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
                    shape: 'circle',
                    x: 50,
                    y: 50,
                    size: 58,
                    dots: [
                      { x: -10, y: -8, filled: false },
                      { x: 10, y: -8, filled: false },
                      { x: -10, y: 8, filled: false },
                      { x: 10, y: 8, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik menjadi 4 (bertambah 2).',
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
                    size: 56,
                    dots: [
                      { x: -12, y: 0, filled: false },
                      { x: 0, y: 0, filled: false },
                      { x: 12, y: 0, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bangun luar berubah menjadi persegi, padahal harus tetap lingkaran.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Dari $A$ ke $B$, bangun luar tetap dan jumlah titik di dalamnya bertambah $+1$ dengan jenis titik tetap sama. Karena gambar $C$ memiliki $2$ titik putih di dalam lingkaran, gambar $?$ harus memiliki $2 + 1 = 3$ titik putih di dalam lingkaran (Opsi C).',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-F01-HOTS-01',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Komposisi 2 Aturan: Rotasi 45 CW + Inversi Warna',
      stem: 'Tentukan gambar yang paling tepat untuk melengkapi pasangan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 0, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 45, fill: 'solid' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'cross', x: 50, y: 50, size: 52, rotation: 0, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'cross', x: 50, y: 50, size: 52, rotation: 0, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Warna berubah hitam, tetapi belum diputar $45^\\circ$ menyerupai huruf X.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'cross', x: 50, y: 50, size: 52, rotation: 45, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Sudah diputar $45^\\circ$, tetapi belum dihitamkan.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'cross', x: 50, y: 50, size: 52, rotation: 45, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar. Tanda tambah (+) berputar $45^\\circ$ menjadi tanda silang (X) sekaligus berubah menjadi hitam penuh.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'star', x: 50, y: 50, size: 54, rotation: 45, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Bentuk dasar berubah menjadi bintang.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'cross', x: 50, y: 50, size: 52, rotation: 45, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Arsiran tidak sesuai dengan isian hitam penuh pada B.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Dua transformasi bekerja bersamaan dari $A$ ke $B$: (1) rotasi sebesar **$45^\\circ$ searah jarum jam**, dan (2) inversi isian dari putih (`none`) menjadi hitam penuh (`solid`). Ketika tanda palang (`cross` $0^\\circ$) diputar $45^\\circ$, bentuknya berubah orientasi menjadi silang diagonal dan terisi hitam penuh (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-02',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Refleksi Horizontal (Kiri ke Kanan)',
      stem: 'Pilih gambar yang tepat untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
              { shape: 'circle', x: 34, y: 34, size: 14, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
              { shape: 'circle', x: 66, y: 34, size: 14, fill: 'solid' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
              { shape: 'triangle', x: 34, y: 66, size: 16, rotation: 0, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
                  { shape: 'triangle', x: 66, y: 34, size: 16, rotation: 0, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi berpindah secara diagonal ke kanan atas, padahal aturan A ke B adalah pencerminan horizontal (kiri ke kanan pada baris yang sama).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
                  { shape: 'triangle', x: 66, y: 66, size: 16, rotation: 0, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Pencerminan terhadap sumbu vertikal memindahkan segitiga kecil dari sudut kiri bawah ke sudut kanan bawah.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
                  { shape: 'triangle', x: 34, y: 34, size: 16, rotation: 0, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini pencerminan vertikal (bawah ke atas).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
                  { shape: 'triangle', x: 66, y: 66, size: 16, rotation: 180, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi benar, tetapi segitiga ikut terbalik $180^\\circ$ ke bawah.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
                  { shape: 'circle', x: 66, y: 66, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Elemen di dalam C adalah segitiga, bukan lingkaran.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Perhatikan posisi lingkaran kecil pada $A$ (sudut kiri atas) ke $B$ (sudut kanan atas). Ini merupakan **refleksi horizontal (pencerminan kiri $\\leftrightarrow$ kanan)** dengan posisi vertikal tetap. Pada $C$, segitiga kecil berada di sudut kiri bawah; jika dicerminkan ke kanan, posisinya berpindah ke **sudut kanan bawah** dengan arah puncak tetap menghadap ke atas (Opsi B).',
      },
    },
    {
      id: 'TIU-F01-HOTS-03',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pengurangan Sisi (-1) & Arsiran Garis',
      stem: 'Tentukan gambar yang sesuai untuk mengisi bagian bertanda tanya:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'hexagon', x: 50, y: 50, size: 56, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'pentagon', x: 50, y: 50, size: 56, fill: 'striped' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'pentagon', x: 50, y: 50, size: 56, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 56, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi bertambah menjadi 6, padahal aturannya berkurang 1 sisi.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 52, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi benar (4), tetapi belum diberi arsiran garis miring.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 52, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Isian hitam penuh, bukan arsiran garis (`striped`).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 54, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Segitiga memiliki 3 sisi (berkurang 2 sisi).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 52, fill: 'striped' }] }],
          },
          optionAnalysis: 'Benar. Segilima ($5$ sisi) berkurang $1$ sisi menjadi persegi ($4$ sisi) dan terisi arsiran garis miring.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Dari $A$ ke $B$: (1) poligon berkurang $1$ sisi (segienam $\\to$ segilima), dan (2) isian berubah dari kosong (`none`) menjadi arsiran diagonal (`striped`). Terapkan pada $C$ (segilima kosong): berkurang $1$ sisi menjadi **persegi ($4$ sisi)** dengan **arsiran diagonal** (Opsi E).',
      },
    },
    {
      id: 'TIU-F01-HOTS-04',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rotasi 180 Derajat & Inversi Titik',
      stem: 'Pilih gambar yang paling tepat untuk melengkapi analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              {
                shape: 'triangle',
                x: 50,
                y: 50,
                size: 62,
                rotation: 0,
                dots: [{ x: 0, y: 6, filled: false }],
              },
            ],
          },
          {
            label: 'B',
            elements: [
              {
                shape: 'triangle',
                x: 50,
                y: 50,
                size: 62,
                rotation: 180,
                dots: [{ x: 0, y: 6, filled: true }],
              },
            ],
          },
          {
            label: 'C',
            elements: [
              {
                shape: 'arrow',
                x: 50,
                y: 50,
                size: 62,
                rotation: 90,
                dots: [{ x: 0, y: 8, filled: false }],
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
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 270,
                    dots: [{ x: 0, y: 8, filled: false }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah sudah berputar $180^\\circ$ ke kiri, tetapi titik di dalamnya belum berubah menjadi hitam penuh.',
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
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 180,
                    dots: [{ x: 0, y: 8, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah menghadap ke bawah (rotasi $90^\\circ$), bukan menghadap ke kiri (rotasi $180^\\circ$).',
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
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 270,
                    dots: [{ x: 0, y: 8, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Panah menghadap kanan ($90^\\circ$) diputar $180^\\circ$ menjadi menghadap kiri ($270^\\circ$) dan titik putih berubah menjadi titik hitam.',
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
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 0,
                    dots: [{ x: 0, y: 8, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah menghadap ke atas (rotasi $90^\\circ$ berlawanan jarum jam).',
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
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 270,
                    fill: 'solid',
                    dots: [{ x: 0, y: 8, filled: false }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Yang berubah warna menjadi hitam adalah titik di dalam, bukan badan panahnya.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$, bangun utama berputar **$180^\\circ$** (puncak atas berbalik ke bawah) dan titik putih di dalamnya berubah menjadi titik hitam penuh. Pada gambar $C$, panah menghadap ke kanan ($90^\\circ$); jika diputar $180^\\circ$, panah berbalik menghadap ke **kiri ($270^\\circ$)** dengan titik hitam di dalamnya (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-05',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rotasi 90 Derajat Berlawanan Jarum Jam (CCW)',
      stem: 'Tentukan gambar yang tepat untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 64, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 90, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 64, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 0, fill: 'solid' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 180, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 270, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Dari $180^\\circ$ (bawah) ke $270^\\circ$ (kiri) adalah rotasi searah jarum jam, padahal A ke B berlawanan jarum jam.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 90, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Panah menghadap bawah ($180^\\circ$) diputar $90^\\circ$ berlawanan jarum jam menjadi menghadap kanan ($90^\\circ$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 0, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini rotasi $180^\\circ$.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 90, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bingkai luar pada C adalah persegi, bukan lingkaran.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 90, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah di dalam harus tetap hitam penuh.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$, bingkai luar tetap, sedangkan panah di dalam berputar dari arah kanan ($90^\\circ$) ke arah atas ($0^\\circ$), yaitu **$90^\\circ$ berlawanan jarum jam (CCW)**. Pada gambar $C$, panah menghadap ke bawah ($180^\\circ$); jika diputar $90^\\circ$ berlawanan jarum jam, panah akan menghadap ke **kanan ($90^\\circ$)** di dalam bingkai persegi (Opsi B).',
      },
    },
    {
      id: 'TIU-F01-HOTS-06',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Duplikasi Simetris Horizontal',
      stem: 'Pilih gambar yang tepat untuk melengkapi pasangan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'triangle', x: 50, y: 50, size: 36, rotation: 90, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [
              { shape: 'triangle', x: 30, y: 50, size: 36, rotation: 270, fill: 'none' },
              { shape: 'triangle', x: 70, y: 50, size: 36, rotation: 90, fill: 'none' },
            ],
          },
          {
            label: 'C',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 38, rotation: 90, fill: 'solid' }],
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
                  { shape: 'arrow', x: 30, y: 50, size: 38, rotation: 90, fill: 'solid' },
                  { shape: 'arrow', x: 70, y: 50, size: 38, rotation: 90, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kedua panah menghadap ke kanan (translasi), bukan saling bertolak belakang secara simetris.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 30, y: 50, size: 38, rotation: 90, fill: 'solid' },
                  { shape: 'arrow', x: 70, y: 50, size: 38, rotation: 270, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kedua panah saling berhadapan ke tengah, sedangkan pada B kedua segitiga saling membelakangi ke luar.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 30, y: 50, size: 38, rotation: 270, fill: 'solid' },
                  { shape: 'arrow', x: 70, y: 50, size: 38, rotation: 90, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Panah digandakan menjadi dua di sisi kiri dan kanan yang saling bertolak belakang (kiri menghadap kiri, kanan menghadap kanan).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 30, size: 38, rotation: 0, fill: 'solid' },
                  { shape: 'arrow', x: 50, y: 70, size: 38, rotation: 180, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Susunannya vertikal atas-bawah, padahal B tersusun horizontal kiri-kanan.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 30, y: 50, size: 38, rotation: 270, fill: 'none' },
                  { shape: 'arrow', x: 70, y: 50, size: 38, rotation: 90, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah berubah menjadi putih (`none`), padahal C berwarna hitam penuh.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada gambar $A$, terdapat satu segitiga tunggal di tengah. Pada gambar $B$, objek tersebut digandakan menjadi **dua elemen sejajar kiri-kanan** yang saling bertolak belakang secara simetris (kiri menghadap kiri, kanan menghadap kanan). Terapkan hal yang sama pada panah hitam di $C$: menjadi dua panah hitam sejajar kiri-kanan yang masing-masing menunjuk ke arah luar (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-07',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pertukaran Posisi Vertikal & Arsiran',
      stem: 'Tentukan gambar yang sesuai untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'circle', x: 50, y: 30, size: 28, fill: 'solid' },
              { shape: 'square', x: 50, y: 70, size: 28, fill: 'none' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'square', x: 50, y: 30, size: 28, fill: 'solid' },
              { shape: 'circle', x: 50, y: 70, size: 28, fill: 'none' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'triangle', x: 50, y: 30, size: 30, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 70, size: 30, fill: 'none' },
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
                  { shape: 'diamond', x: 50, y: 30, size: 30, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 70, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi bangun atas-bawah sudah tertukar, tetapi aturan warna di B mewajibkan posisi atas tetap hitam dan bawah tetap putih.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 30, size: 30, fill: 'solid' },
                  { shape: 'triangle', x: 50, y: 70, size: 30, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Belah ketupat naik ke atas dan menjadi hitam, sementara segitiga turun ke bawah dan menjadi putih.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 30, size: 30, fill: 'none' },
                  { shape: 'diamond', x: 50, y: 70, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi bangun atas dan bawah belum bertukar.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 30, size: 30, fill: 'solid' },
                  { shape: 'triangle', x: 50, y: 70, size: 30, rotation: 180, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Segitiga ikut berputar $180^\\circ$ ke bawah.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 30, y: 50, size: 30, fill: 'solid' },
                  { shape: 'triangle', x: 70, y: 50, size: 30, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Susunan berubah menjadi horizontal kiri-kanan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Dari $A$ ke $B$, dua bangun vertikal bertukar tempat (atas $\\leftrightarrow$ bawah), sedangkan **slot warna berdasarkan posisi tetap**: elemen yang menempati posisi atas selalu berwarna hitam (`solid`) dan elemen yang menempati posisi bawah selalu berwarna putih (`none`). Maka belah ketupat pindah ke atas (hitam) dan segitiga pindah ke bawah (putih) (Opsi B).',
      },
    },
    {
      id: 'TIU-F01-HOTS-08',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rotasi 135 Derajat Searah Jarum Jam',
      stem: 'Pilih gambar yang paling tepat untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 0, fill: 'gray' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 135, fill: 'gray' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 90, fill: 'gray' }],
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
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 180, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. $90^\\circ \\to 180^\\circ$ hanya berputar $90^\\circ$.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 225, fill: 'gray' }] }],
          },
          optionAnalysis: 'Benar. $90^\\circ + 135^\\circ = 225^\\circ$ (menunjuk diagonal kiri bawah / arah jam 7.30).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 270, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. $90^\\circ \\to 270^\\circ$ adalah rotasi $180^\\circ$.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 315, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. Ini adalah rotasi $135^\\circ$ berlawanan jarum jam.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 225, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Sudut rotasi benar, tetapi warna abu-abu hilang.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$, panah berputar dari arah atas ($0^\\circ$ / jam 12.00) ke diagonal kanan bawah ($135^\\circ$ / jam 04.30), yakni **$+135^\\circ$ searah jarum jam**. Terapkan sudut yang sama pada gambar $C$ yang menghadap kanan ($90^\\circ$ / jam 03.00): $90^\\circ + 135^\\circ = 225^\\circ$ (diagonal kiri bawah / jam 07.30) dengan warna tetap abu-abu (Opsi B).',
      },
    },
    {
      id: 'TIU-F01-HOTS-09',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Translasi Sudut Searah Jarum Jam',
      stem: 'Tentukan gambar yang sesuai untuk menggantikan tanda tanya:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
              { shape: 'star', x: 32, y: 32, size: 16, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
              { shape: 'star', x: 68, y: 68, size: 16, fill: 'solid' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
              { shape: 'cross', x: 68, y: 32, size: 16, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'cross', x: 32, y: 32, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi berpindah ke kiri atas (1 langkah CCW), padahal aturan A ke B adalah lompat diagonal (2 langkah sudut / 180 derajat).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'cross', x: 68, y: 68, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi berpindah ke kanan bawah (1 langkah CW).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'cross', x: 32, y: 68, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Perpindahan diagonal menyilang dari sudut kanan atas menuju sudut kiri bawah.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'cross', x: 50, y: 50, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Elemen berhenti di pusat persegi.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'star', x: 32, y: 68, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bentuk elemen pada C adalah palang (`cross`), bukan bintang.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$, bintang kecil berpindah secara **diagonal menyilang** dari sudut kiri atas ke sudut kanan bawah (setara rotasi $180^\\circ$ terhadap titik pusat persegi). Pada gambar $C$, tanda palang berada di sudut kanan atas; jika berpindah diagonal menyilang, posisinya menjadi di **sudut kiri bawah** (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-10',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perubahan Skala & Pembelahan Elemen',
      stem: 'Pilih gambar yang paling tepat untuk melengkapi pasangan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'circle', x: 50, y: 50, size: 54, fill: 'solid' }],
          },
          {
            label: 'B',
            elements: [
              { shape: 'circle', x: 34, y: 34, size: 22, fill: 'none' },
              { shape: 'circle', x: 66, y: 66, size: 22, fill: 'none' },
            ],
          },
          {
            label: 'C',
            elements: [{ shape: 'square', x: 50, y: 50, size: 52, fill: 'solid' }],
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
                  { shape: 'square', x: 34, y: 34, size: 22, fill: 'solid' },
                  { shape: 'square', x: 66, y: 66, size: 22, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kedua persegi kecil masih hitam penuh, padahal pada B berubah menjadi putih (`none`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 34, y: 66, size: 22, fill: 'none' },
                  { shape: 'square', x: 66, y: 34, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi diagonalnya berada di kiri bawah–kanan atas, sedangkan pada B berada di kiri atas–kanan bawah.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 34, y: 34, size: 22, fill: 'none' },
                  { shape: 'square', x: 66, y: 66, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Satu persegi besar hitam terbelah menjadi dua persegi kecil putih di posisi diagonal kiri atas dan kanan bawah.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 32, y: 50, size: 22, fill: 'none' },
                  { shape: 'square', x: 68, y: 50, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi sejajar mendatar, bukan diagonal.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 34, y: 34, size: 22, fill: 'none' },
                  { shape: 'diamond', x: 66, y: 66, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bentuk berubah menjadi belah ketupat.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Tiga aturan sekaligus diterapkan dari $A$ ke $B$: (1) bangun tunggal besar mengecil dan terbelah menjadi **dua bangun identik**, (2) keduanya ditempatkan pada **diagonal kiri atas dan kanan bawah**, dan (3) warna berubah dari hitam (`solid`) menjadi putih (`none`). Terapkan pada persegi hitam besar di $C$ untuk memperoleh Opsi C.',
      },
    },
    {
      id: 'TIU-F01-HOTS-11',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Inversi Arsiran Abu-Abu vs Garis + Rotasi 90',
      stem: 'Tentukan gambar yang sesuai untuk mengisi bagian bertanda tanya:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'diamond', x: 50, y: 50, size: 62, rotation: 0, fill: 'gray' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'diamond', x: 50, y: 50, size: 62, rotation: 90, fill: 'striped' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 0, fill: 'gray' }],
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
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 90, fill: 'striped' }] }],
          },
          optionAnalysis: 'Benar. Segitiga diputar $90^\\circ$ searah jarum jam dan isian abu-abu berubah menjadi arsiran garis miring.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 90, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. Warna abu-abu belum berubah menjadi arsiran garis.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 0, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Segitiga belum diputar $90^\\circ$.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 270, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Arah rotasi berlawanan jarum jam (ke kiri).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 90, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Isian berubah menjadi hitam penuh, bukan arsiran diagonal.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Belah ketupat vertikal di $A$ berubah menjadi horizontal di $B$ (rotasi **$90^\\circ$ searah jarum jam**) disertai perubahan tekstur dari abu-abu (`gray`) menjadi arsiran diagonal (`striped`). Maka segitiga di $C$ diputar $90^\\circ$ searah jarum jam (menghadap kanan) dengan tekstur arsiran diagonal (Opsi A).',
      },
    },
    {
      id: 'TIU-F01-HOTS-12',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penambahan 2 Titik & Rotasi 45 Derajat',
      stem: 'Pilih gambar yang paling tepat untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 50,
                rotation: 0,
                dots: [{ x: 0, y: 0, filled: true }],
              },
            ],
          },
          {
            label: 'B',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 50,
                rotation: 45,
                dots: [
                  { x: -10, y: 0, filled: true },
                  { x: 0, y: 0, filled: true },
                  { x: 10, y: 0, filled: true },
                ],
              },
            ],
          },
          {
            label: 'C',
            elements: [
              {
                shape: 'cross',
                x: 50,
                y: 50,
                size: 54,
                rotation: 0,
                dots: [
                  { x: -8, y: 0, filled: true },
                  { x: 8, y: 0, filled: true },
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
                    shape: 'cross',
                    x: 50,
                    y: 50,
                    size: 54,
                    rotation: 45,
                    dots: [
                      { x: -10, y: 0, filled: true },
                      { x: 0, y: 0, filled: true },
                      { x: 10, y: 0, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik hanya bertambah 1 (menjadi 3), padahal aturan A ke B bertambah 2 titik (dari 1 ke 3).',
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
                    shape: 'cross',
                    x: 50,
                    y: 50,
                    size: 54,
                    rotation: 0,
                    dots: [
                      { x: -9, y: -9, filled: true },
                      { x: 9, y: -9, filled: true },
                      { x: -9, y: 9, filled: true },
                      { x: 9, y: 9, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik benar (4), tetapi bentuk palang belum diputar $45^\\circ$.',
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
                    shape: 'cross',
                    x: 50,
                    y: 50,
                    size: 54,
                    rotation: 45,
                    dots: [
                      { x: -9, y: -9, filled: true },
                      { x: 9, y: -9, filled: true },
                      { x: -9, y: 9, filled: true },
                      { x: 9, y: 9, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Bangun diputar $45^\\circ$ dan jumlah titik hitam bertambah $+2$ (dari 2 menjadi 4).',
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
                    shape: 'cross',
                    x: 50,
                    y: 50,
                    size: 54,
                    rotation: 45,
                    dots: [
                      { x: -9, y: -9, filled: false },
                      { x: 9, y: -9, filled: false },
                      { x: -9, y: 9, filled: false },
                      { x: 9, y: 9, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik berubah menjadi putih berlubang.',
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
                    size: 50,
                    rotation: 45,
                    dots: [
                      { x: -9, y: -9, filled: true },
                      { x: 9, y: -9, filled: true },
                      { x: -9, y: 9, filled: true },
                      { x: 9, y: 9, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bentuk bangun pada C adalah palang (`cross`), bukan persegi.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Dari $A$ ke $B$, persegi berputar **$45^\\circ$** dan titik hitam di dalamnya bertambah **$+2$** (dari $1$ menjadi $3$). Pada gambar $C$, terdapat tanda palang dengan $2$ titik hitam; setelah diputar $45^\\circ$ dan ditambah $2$ titik hitam, hasilnya adalah silang dengan **$4$ titik hitam** (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-13',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penghilangan Bingkai Luar & Pembesaran Elemen Dalam',
      stem: 'Tentukan gambar yang tepat untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'hexagon', x: 50, y: 50, size: 70, fill: 'none' },
              { shape: 'star', x: 50, y: 50, size: 28, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [{ shape: 'star', x: 50, y: 50, size: 58, fill: 'none' }],
          },
          {
            label: 'C',
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 70, fill: 'none' },
              { shape: 'pentagon', x: 50, y: 50, size: 28, fill: 'solid' },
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
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 58, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Segilima membesar, tetapi warnanya masih hitam penuh (belum diinversi menjadi putih).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'circle', x: 50, y: 50, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Yang dipertahankan dan diperbesar adalah elemen dalam (segilima), bukan bingkai luar (lingkaran).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Bingkai lingkaran luar dihapus, sedangkan segilima dalam membesar dan berubah menjadi putih (`none`).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Elemen dalam pada C adalah segilima ($5$ sisi), bukan segienam.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 58, rotation: 180, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Segilima terbalik $180^\\circ$, padahal tidak ada rotasi pada A ke B.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$: (1) bingkai luar dihapus, (2) elemen dalam diperbesar menjadi ukuran utama, dan (3) isiannya diinversi dari hitam (`solid`) menjadi putih (`none`). Maka pada gambar $C$, lingkaran luar hilang dan segilima hitam di dalamnya membesar menjadi **segilima putih** (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-14',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Refleksi Vertikal (Atas ke Bawah) & Inversi Titik',
      stem: 'Pilih gambar yang paling tepat untuk melengkapi pasangan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'triangle', x: 50, y: 34, size: 34, rotation: 0, fill: 'none' },
              { shape: 'circle', x: 50, y: 72, size: 14, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'triangle', x: 50, y: 66, size: 34, rotation: 180, fill: 'none' },
              { shape: 'circle', x: 50, y: 28, size: 14, fill: 'none' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'arrow', x: 50, y: 34, size: 36, rotation: 0, fill: 'none' },
              { shape: 'square', x: 50, y: 72, size: 14, fill: 'solid' },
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
                  { shape: 'arrow', x: 50, y: 66, size: 36, rotation: 180, fill: 'none' },
                  { shape: 'square', x: 50, y: 28, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Pencerminan vertikal sudah benar, tetapi persegi kecil di atas belum berubah menjadi putih (`none`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 66, size: 36, rotation: 0, fill: 'none' },
                  { shape: 'square', x: 50, y: 28, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah di bawah masih menghadap ke atas (tidak ikut dicerminkan secara vertikal).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 66, size: 36, rotation: 180, fill: 'none' },
                  { shape: 'square', x: 50, y: 28, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Seluruh komposisi dicerminkan atas-bawah (panah turun ke bawah menghadap bawah, persegi naik ke atas dan berubah menjadi putih).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 66, size: 36, rotation: 180, fill: 'solid' },
                  { shape: 'square', x: 50, y: 28, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah ikut terisi hitam, padahal bangun utama tetap putih.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 66, size: 36, rotation: 180, fill: 'none' },
                  { shape: 'circle', x: 50, y: 28, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Elemen kecil pada C adalah persegi, bukan lingkaran.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Dari $A$ ke $B$, panel dicerminkan terhadap sumbu horizontal (atas $\\leftrightarrow$ bawah): segitiga di atas turun ke bawah dengan puncak menghadap ke bawah, sementara lingkaran hitam di bawah naik ke atas dan berubah warna menjadi putih (`none`). Terapkan pencerminan yang sama pada panah dan persegi kecil di $C$ untuk mendapatkan Opsi C.',
      },
    },
    {
      id: 'TIU-F01-HOTS-15',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kombinasi 3 Aturan: Rotasi 90 CW + Tambah 1 Sisi + Inversi Warna',
      stem: 'Tentukan gambar yang paling tepat untuk melengkapi analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'triangle', x: 50, y: 50, size: 54, rotation: 0, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'diamond', x: 50, y: 50, size: 58, rotation: 90, fill: 'solid' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'square', x: 50, y: 50, size: 50, rotation: 0, fill: 'solid' }],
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
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi menjadi 5 dan warna putih, tetapi segilima belum diputar $90^\\circ$ searah jarum jam.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 90, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Warna masih hitam penuh, belum diinversi menjadi putih (`none`).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi menjadi 6 (bertambah 2), padahal aturannya $+1$ sisi.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Persegi ($4$ sisi, hitam) berubah menjadi segilima ($5$ sisi), diputar $90^\\circ$ searah jarum jam (puncak menunjuk kanan), dan diinversi menjadi putih (`none`).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 270, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Puncak segilima menunjuk ke kiri (rotasi $90^\\circ$ berlawanan jarum jam).',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Ini adalah soal HOTS tiga parameter sekaligus:\n1. **Jumlah sisi ($+1$):** Segitiga ($3$) $\\to$ Segiempat/belah ketupat ($4$), maka Persegi ($4$) $\\to$ **Segilima ($5$)**.\n2. **Rotasi ($90^\\circ$ CW):** Puncak atas berputar $90^\\circ$ searah jarum jam menunjuk ke **kanan**.\n3. **Inversi warna:** Putih menjadi hitam (`A -> B`), maka hitam pada `C` menjadi **putih (`none`)**.\nHanya Opsi D yang memenuhi ketiga syarat secara bersamaan.',
        fastTrick:
          'Cek warna dulu (hitam $\\to$ putih, coret B) dan jumlah sisi ($4 + 1 = 5$, coret C), lalu pastikan puncak segilima menghadap ke kanan (Opsi D).',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-F01-01',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Apa langkah tercepat dalam menyelesaikan soal analogi figural kompleks dengan 3 parameter perubahan?',
      back: 'Gunakan Metode Eliminasi 1 Parameter: lacak satu elemen paling mencolok (misal arah panah atau warna titik), coret opsi yang salah, lalu cek parameter berikutnya.',
      memoryHook: 'Jangan analisis seluruh gambar sekaligus—kunci 1 ciri paling mencolok dulu!',
    },
    {
      id: 'FC-TIU-F01-02',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Bagaimana membedakan hasil Rotasi $180^\\circ$ dengan Pencerminan Horizontal (`flipX`)?',
      back: 'Rotasi $180^\\circ$ membalik atas-bawah DAN kiri-kanan sekaligus.\nPencerminan Horizontal hanya menukar kiri-kanan, sementara posisi atas-bawah tetap.',
      memoryHook: 'Cermin kiri-kanan = atas tetap di atas!',
    },
    {
      id: 'FC-TIU-F01-03',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Berapa derajat sudut setiap arah mata angin utama pada soal rotasi panah?',
      back: 'Atas = $0^\\circ$ | Kanan Atas = $45^\\circ$ | Kanan = $90^\\circ$ | Kanan Bawah = $135^\\circ$ | Bawah = $180^\\circ$ | Kiri Bawah = $225^\\circ$ | Kiri = $270^\\circ$ | Kiri Atas = $315^\\circ$.',
      memoryHook: 'Setiap geser 1 arah jarum kompas = $45^\\circ$.',
    },
    {
      id: 'FC-TIU-F01-04',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Jika tanda tambah (+) diputar sebesar $45^\\circ$, berubah menjadi bentuk apakah?',
      back: 'Tanda silang diagonal (X).',
      memoryHook: '+ diputar 45 derajat = X.',
    },
    {
      id: 'FC-TIU-F01-05',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Apa arti dari simbol CW dan CCW dalam pembahasan figural?',
      back: 'CW = Clockwise (searah jarum jam).\nCCW = Counter-Clockwise (berlawanan arah jarum jam).',
      memoryHook: 'Rotasi $90^\\circ$ CW = Rotasi $270^\\circ$ CCW.',
    },
    {
      id: 'FC-TIU-F01-06',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Sebutkan urutan nama poligon berdasarkan jumlah sisinya dari 3 sampai 8!',
      back: '3: Segitiga (Triangle)\n4: Segiempat (Square/Diamond)\n5: Segilima (Pentagon)\n6: Segienam (Hexagon)\n7: Segitujuh (Heptagon)\n8: Segidelapan (Octagon)',
      memoryHook: 'Tri (3) - Quad (4) - Penta (5) - Hexa (6) - Hepta (7) - Octa (8).',
    },
    {
      id: 'FC-TIU-F01-07',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Apa yang terjadi pada aturan "Pertukaran Lapisan Dalam-Luar" (In-Out Swap)?',
      back: 'Bangun yang semula berada di dalam membesar menjadi bingkai luar, dan bangun terluar mengecil masuk ke dalam.',
      memoryHook: 'Dalam keluar membesar, luar masuk mengecil.',
    },
    {
      id: 'FC-TIU-F01-08',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Ketika suatu elemen berpindah dari sudut kiri atas persegi ke sudut kanan bawah, perpindahan itu setara dengan operasi apa?',
      back: 'Transposisi diagonal menyilang (atau rotasi $180^\\circ$ terhadap titik pusat persegi).',
      memoryHook: 'Kiri atas <-> Kanan bawah = Diagonal menyilang.',
    },
    {
      id: 'FC-TIU-F01-09',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Pada soal pencerminan vertikal (atas $\\leftrightarrow$ bawah), apa yang terjadi pada puncak segitiga yang semula menunjuk ke atas?',
      back: 'Posisi segitiga turun ke bawah DAN puncaknya berbalik menunjuk ke bawah.',
      memoryHook: 'Cermin air di bawah = bentuk ikut terbalik atas-bawah!',
    },
    {
      id: 'FC-TIU-F01-10',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Apa dua jenis variasi dalam aturan "Duplikasi Kiri-Kanan" yang sering mengecoh peserta?',
      back: '1. Translasi sejajar (kedua gambar menghadap arah yang sama).\n2. Simetri cermin (kedua gambar saling bertolak belakang atau saling berhadapan).',
      memoryHook: 'Selalu cek apakah dua gambar kembar itu menghadap sama atau berlawanan!',
    },
    {
      id: 'FC-TIU-F01-11',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Jika sebuah panah menghadap ke kanan ($90^\\circ$) diputar $135^\\circ$ searah jarum jam, ke arah mana ia menunjuk?',
      back: '$90^\\circ + 135^\\circ = 225^\\circ$, yaitu arah diagonal kiri bawah (arah jam 07.30).',
      memoryHook: '90 (kanan) + 90 (bawah) + 45 (kiri bawah) = diagonal kiri bawah.',
    },
    {
      id: 'FC-TIU-F01-12',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Mengapa penting memeriksa warna titik di dalam bangun secara terpisah dari warna bangun utamanya?',
      back: 'Karena pada soal HOTS figural, sering kali bangun utama tidak berubah warna sementara titik di dalamnya mengalami inversi (putih menjadi hitam atau sebaliknya).',
      memoryHook: 'Pisahkan aturan bangun luar dengan aturan titik dalam.',
    },
  ],
};
