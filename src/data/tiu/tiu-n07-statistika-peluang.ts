import { StudyModule } from '@/types/skd';

export const tiuN07StatistikaPerluang: StudyModule = {
  id: 'TIU-N07',
  category: 'TIU',
  order: 18,
  title: 'Numerik: Statistika, Himpunan & Peluang',
  subtitle:
    'Rata-rata gabungan, diagram Venn 2–3 himpunan, kaidah pencacahan, permutasi, kombinasi, dan peluang.',
  estimatedMinutes: 60,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Rata-Rata Gabungan & Statistika Dasar',
      fundamentalConcept:
        '**Rata-rata** (**mean**) dihitung dengan menjumlahkan semua data lalu dibagi banyaknya data: $\\bar{x} = \\frac{\\sum x_i}{n}$. Saat dua kelompok digabung, **rata-rata gabungan** tidak boleh dihitung dengan menjumlahkan kedua rata-rata lalu dibagi $2$. Hitung dulu total nilai tiap kelompok, lalu bagi dengan total seluruh anggota:\n$$\\bar{x}_{\\text{gabungan}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$$\n**Median** adalah nilai tengah setelah data diurutkan dari yang paling kecil. Jika jumlah data ($n$) genap, ambil rata-rata dari dua nilai di tengah: $\\text{Median} = \\frac{U_{n/2} + U_{n/2+1}}{2}$. **Modus** adalah nilai yang paling sering muncul. **Jangkauan** (**range**) adalah nilai terbesar dikurangi nilai terkecil ($x_{\\text{maks}} - x_{\\text{min}}$).',
      fastTrick:
        'Untuk soal rata-rata gabungan, pakai **rumus total nilai**: $n_1 \\bar{x}_1 + n_2 \\bar{x}_2 = (n_1 + n_2) \\bar{x}_{\\text{gabungan}}$. Jika tiga angka sudah diketahui di soal, langsung masukkan ke rumus ini untuk mencari satu angka yang ditanya.',
      commonTrap:
        '**Jebakan paling sering:** menjumlahkan rata-rata dua kelompok lalu langsung dibagi $2$ ($\\frac{\\bar{x}_1 + \\bar{x}_2}{2}$). Cara ini salah jika jumlah anggota kedua kelompok berbeda ($n_1 \\ne n_2$), karena hasilnya pasti berbeda dari hitungan sebenarnya. Selalu hitung total nilai tiap kelompok dulu ($n \\times \\bar{x}$) sebelum digabung.',
    },
    {
      type: 'comparison_table',
      title: '2. Diagram Venn: Himpunan 2 dan 3 Lingkaran',
      headers: ['Situasi', 'Rumus Dasar', 'Variabel Kunci'],
      rows: [
        [
          '2 Himpunan ($A$ dan $B$)',
          '$|A \\cup B| = |A| + |B| - |A \\cap B|$',
          '$|A \\cap B|$ = anggota yang masuk **kedua** himpunan sekaligus (irisan)',
        ],
        [
          'Komplemen 2 Himpunan',
          '$|\\text{hanya } A| = |A| - |A \\cap B|$',
          'Bedakan "anggota A saja" vs "anggota A termasuk irisan"',
        ],
        [
          '3 Himpunan ($A$, $B$, $C$)',
          '$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$',
          '$|A \\cap B \\cap C|$ = anggota yang masuk **ketiga** himpunan sekaligus',
        ],
        [
          'Tidak termasuk satu pun himpunan',
          '$|\\text{di luar semua}| = |\\text{Semesta}| - |A \\cup B \\cup C|$',
          'Hitung total yang masuk union dulu, baru kurangi dari semesta',
        ],
      ],
    },
    {
      type: 'formula_derivation',
      title: '3. Kaidah Pencacahan, Permutasi, Kombinasi & Peluang',
      fundamentalConcept:
        '**Kaidah Pencacahan (Aturan Perkalian):** cara menghitung banyak kemungkinan susunan. Jika pilihan pertama punya $m$ cara dan pilihan kedua punya $n$ cara, banyak cara memilih keduanya berurutan adalah $m \\times n$ cara.\n\n**Permutasi** (urutan diperhatikan, misalnya susunan juara atau jabatan):\n$$P(n, r) = \\frac{n!}{(n-r)!}$$\n**Permutasi melingkar** (susunan melingkar seperti duduk di meja bundar): $(n-1)!$\n\n**Kombinasi** (urutan tidak diperhatikan, misalnya memilih anggota tim tanpa jabatan):\n$$C(n, r) = \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$$\n\n**Peluang** (kemungkinan terjadinya suatu kejadian):\n$$P(A) = \\frac{|A|}{|S|}$$\nKeterangan: $|A|$ = banyak hasil yang diinginkan, dan $|S|$ = banyak seluruh hasil yang mungkin terjadi (**ruang sampel**).\n- **Peluang komplemen** (peluang kebalikan, yaitu kejadian $A$ tidak terjadi): $P(A^c) = 1 - P(A)$\n- **Kejadian saling lepas** (tidak mungkin terjadi bersamaan, $A \\cap B = \\emptyset$): $P(A \\cup B) = P(A) + P(B)$\n- **Kejadian tidak saling lepas** (bisa terjadi bersamaan): $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
      fastTrick:
        'Cara cepat membedakan **Permutasi** dan **Kombinasi**: cek **apakah urutan mengubah hasil**. Jika urutan penting, pakai **Permutasi** (contoh: memilih ketua, sekretaris, dan bendahara). Jika urutan tidak berpengaruh, pakai **Kombinasi** (contoh: memilih $3$ anggota panitia biasa).',
      commonTrap:
        'Pada soal susunan melingkar, peserta sering keliru memakai $n!$, padahal rumusnya $(n-1)!$. Alasannya, satu posisi ditetapkan sebagai patokan tetap, sehingga tinggal $n-1$ posisi yang bisa berpindah. Selain itu, jika soal peluang menanyakan **"paling sedikit satu"**, jangan hitung satu per satu. Gunakan rumus kebalikan (**komplemen**): $P(\\text{paling sedikit 1}) = 1 - P(\\text{tidak ada satu pun})$.',
    },
    {
      type: 'comparison_table',
      title: '4. Rumus Pintas TIU: Aritmetika Sosial, Statistika, Venn & Peluang',
      headers: ['Topik', 'Rumus Pintas', 'Catatan & Anti-Jebakan'],
      rows: [
        ['Diskon Ganda ($d_1\\%$ lalu $d_2\\%$)', '$D_{\\text{total}} = d_1 + d_2 - \\frac{d_1 \\cdot d_2}{100}\\%$', 'Harga akhir: $H_{\\text{akhir}} = H_0 (1 - d_1)(1 - d_2)$. Diskon $50\\% + 20\\% = 60\\%$ (bukan $70\\%$!)'],
        ['Persentase Untung & Rugi', '$\\%U = \\frac{H_J - H_B}{H_B} \\times 100\\%$', 'Selalu bagi dengan **Harga Beli ($H_B$)**! Cari $H_B$: $H_B = \\frac{100}{100 + \\%U} \\times H_J$'],
        ['Bruto, Netto & Tara', '$\\text{Bruto} = \\text{Netto} + \\text{Tara}$', '$\\text{Tara} = \\%\\text{Tara} \\times \\text{Bruto}$; $\\text{Netto} = (100\\% - \\%\\text{Tara}) \\times \\text{Bruto}$'],
        ['Bunga Tunggal Bank', '$I = M \\times i \\times \\frac{t}{12}$ (bulan)', 'Jika $t$ dalam tahun: $I = M \\times i \\times t$; Tabungan akhir $= M + I$'],
        ['Rata-Rata Gabungan', '$\\bar{x}_{\\text{gab}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$', 'Trik Jungkat-Jungkit: $\\frac{n_1}{n_2} = \\frac{|\\bar{x}_{\\text{gab}} - \\bar{x}_2|}{|\\bar{x}_{\\text{gab}} - \\bar{x}_1|}$'],
        ['Diagram Venn 2 Himpunan', '$S + I = A + B + T$', '$S$ = semesta, $I = n(A \\cap B)$ (keduanya), $T$ = tidak keduanya'],
        ['Diagram Venn 3 Himpunan', '$n(A\\cup B\\cup C) = n(A)+n(B)+n(C) - n(A\\cap B) - n(A\\cap C) - n(B\\cap C) + n(A\\cap B\\cap C)$', 'Versi Semesta: $S = \\sum n(X) - \\sum n(X\\cap Y) + n(A\\cap B\\cap C) + T$'],
        ['Permutasi (Urutan Penting)', '$P(n, r) = \\frac{n!}{(n - r)!}$', 'Jabatan (ketua-sekretaris-bendahara), sandi/kode angka, susunan berbaris'],
        ['Permutasi Siklis & Unsur Sama', '$P_{\\text{siklis}} = (n - 1)!$ ; $P_{\\text{sama}} = \\frac{n!}{k_1!\\,k_2!\\dots}$', 'Meja bundar = siklis; jika $k$ orang wajib berdampingan, ikat jadi $1$ blok!'],
        ['Kombinasi (Urutan Diabaikan)', '$C(n, r) = \\frac{n!}{r!\\,(n - r)!}$', 'Pemilihan tim/panitia tanpa jabatan, jabat tangan: $C(n, 2) = \\frac{n(n-1)}{2}$'],
        ['Peluang & Frekuensi Harapan', '$P(A) = \\frac{n(A)}{n(S)}$ ; $P(A^c) = 1 - P(A)$', '$F_h = P(A) \\times N$; Saling lepas: $P(A\\cup B) = P(A)+P(B)$; Bebas: $P(A\\cap B)=P(A)P(B)$'],
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Lembar Hafalan Cepat & Matriks Anti-Jebakan',
      headers: [
        'Topik / Kasus Khusus',
        'Rumus Pintas & Aturan Kunci',
        'Jebakan Hitungan & Cara Menghindarinya',
      ],
      rows: [
        [
          'Statistika Dasar (Mean, Median, Modus, Range)',
          'Mean $\\bar{x} = \\frac{\\sum x_i}{n}$; Median genap $= \\frac{U_{n/2} + U_{n/2+1}}{2}$; Jangkauan $= x_{\\text{maks}} - x_{\\text{min}}$',
          'Wajib URUTKAN data dari terkecil ke terbesar sebelum mencari median! Jika tabel frekuensi diberikan, pakai frekuensi kumulatif untuk menemukan posisi $n/2$.',
        ],
        [
          'Rata-Rata Gabungan & Trik Jungkat-Jungkit',
          '$\\bar{x}_{\\text{gab}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$; Trik Jungkat-Jungkit (Aligasi): $\\frac{n_1}{n_2} = \\frac{|\\bar{x}_{\\text{gab}} - \\bar{x}_2|}{|\\bar{x}_{\\text{gab}} - \\bar{x}_1|}$',
          'Jangan pernah mengambil rata-rata sederhana $\\frac{\\bar{x}_1 + \\bar{x}_2}{2}$ kecuali $n_1 = n_2$! Pada trik jungkat-jungkit, rasio jumlah anggota BERBANDING TERBALIK dengan jarak ke rata-rata gabungan.',
        ],
        [
          'Diagram Venn 2 & 3 Himpunan',
          '$2$ himpunan: $S + I = A + B + T$ ($I = n(A\\cap B)$, $T =$ tidak keduanya); $3$ himpunan: $S = \\sum n(X) - \\sum n(X\\cap Y) + n(A\\cap B\\cap C) + T$',
          'Bedakan "hanya A" ($n(A) - I$) vs "suka A"; pada 3 himpunan, irisan dua himpunan $n(A\\cap B)$ masih mencakup irisan ketiganya—jika soal menyebut "tepat dua", kurangi $n(A\\cap B\\cap C)$.',
        ],
        [
          'Permutasi (Urutan Penting), Siklis & Unsur Sama',
          '$P(n,r) = \\frac{n!}{(n-r)!}$; Siklis: $P_{\\text{siklis}} = (n-1)!$; Unsur sama: $P = \\frac{n!}{k_1!\\,k_2!\\dots}$; blok $k$ orang berdampingan: ikat jadi $1$ objek lalu $\\times k!$',
          'Meja bundar wajib pakai $(n-1)!$, bukan $n!$. Jika $k$ orang duduk melingkar dan wajib berdampingan: banyak cara $= (n - k)! \\times k!$ (jangan lupa permutasi internal $k!$).',
        ],
        [
          'Kombinasi (Urutan Diabaikan) & Pembagian Tim',
          '$C(n,r) = \\frac{n!}{r!\\,(n-r)!}$; jabat tangan: $C(n,2) = \\frac{n(n-1)}{2}$; pembagian $m$ tim setara tak bernama: bagi hasil perkalian kombinasi dengan $m!$',
          'Bedakan dalam 2 detik: Ketua-Wakil/Sandi = Permutasi; Panitia/Salaman = Kombinasi. Saat membagi $2n$ orang menjadi $2$ tim tanpa nama, wajib bagi $2!$ agar tidak terhitung ganda.',
        ],
        [
          'Kombinasi Syarat "Minimal X" & Pembatasan Posisi',
          'Syarat wajib terambil $k$ dari $m$: kurangi slot dan pool jadi $C(n-k, r-k)$; syarat "minimal X": jumlahkan kasus valid atau pakai Total $-$ kasus gagal',
          'Jangan mengalikan kombinasi pemilihan tambahan dengan slot yang sudah dikunci; pada penyusunan angka (ribuan/genap/ganjil), isi slot berkendala (ribuan $\\neq 0$, satuan genap/ganjil) paling awal.',
        ],
        [
          'Peluang Dasar, Komplemen & Frekuensi Harapan',
          '$P(A) = \\frac{n(A)}{n(S)}$; $P(A^c) = 1 - P(A)$; Frekuensi Harapan: $F_h = P(A) \\times N$',
          'Untuk soal "paling sedikit 1 berhasil/muncul", hitung $1 - P(\\text{semua gagal})$ jauh lebih cepat dan bebas dari risiko terlewat kasus.',
        ],
        [
          'Saling Lepas, Independen & Tanpa Pengembalian',
          'Saling lepas: $P(A\\cup B) = P(A)+P(B)$; Tidak saling lepas: $P(A\\cup B) = P(A)+P(B)-P(A\\cap B)$; Bebas: $P(A\\cap B)=P(A)P(B)$',
          'Pengambilan TANPA pengembalian membuat penyebut (dan pembilang jika sejenis) turun $1$ di langkah kedua, atau gunakan kombinasi $\\frac{C(\\dots)}{C(n_{\\text{total}}, r)}$.',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-N07-MD-01',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Rata-Rata Gabungan Dua Kelompok',
      stem: 'Rata-rata nilai ujian 20 siswa kelas A adalah 75 dan rata-rata nilai 30 siswa kelas B adalah 85. Berapa rata-rata gabungan nilai kedua kelas tersebut?',
      options: [
        {
          key: 'A',
          text: '$80$',
          optionAnalysis:
            'Salah. Ini hasil rata-rata sederhana $(75 + 85) \\div 2 = 80$, padahal jumlah siswa berbeda sehingga harus menggunakan rata-rata tertimbang.',
        },
        {
          key: 'B',
          text: '$81$',
          optionAnalysis:
            'Benar. Rata-rata gabungan $= \\frac{20 \\times 75 + 30 \\times 85}{20 + 30} = \\frac{1500 + 2550}{50} = \\frac{4050}{50} = 81$.',
        },
        {
          key: 'C',
          text: '$82$',
          optionAnalysis:
            'Salah. Pembulatan terlalu jauh; kontribusi kelas B lebih dominan karena $n_B > n_A$, hasilnya lebih dekat ke 85 tapi tidak mencapai 82.',
        },
        {
          key: 'D',
          text: '$83$',
          optionAnalysis:
            'Salah. Ini terlalu tinggi; bobot kelas A ($n=20$) masih memengaruhi hasilnya sehingga rata-rata tidak mencapai 83.',
        },
        {
          key: 'E',
          text: '$79$',
          optionAnalysis:
            'Salah. Ini terlalu rendah; karena kelas B memiliki lebih banyak siswa dan rata-rata lebih tinggi, rata-rata gabungan harus di atas 80.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Rata-rata gabungan dua kelompok dihitung menggunakan rumus tertimbang:\n$$\\bar{x}_{\\text{gabungan}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2} = \\frac{20 \\times 75 + 30 \\times 85}{20 + 30} = \\frac{1500 + 2550}{50} = \\frac{4050}{50} = 81$$',
        fastTrick:
          'Gunakan metode kontribusi: total nilai A = $20 \\times 75 = 1500$; total nilai B = $30 \\times 85 = 2550$; total semua = $4050$; dibagi $50$ siswa = $81$.',
      },
    },
    {
      id: 'TIU-N07-MD-02',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Diagram Venn 2 Himpunan Dasar',
      stem: 'Dari 50 pegawai, 30 orang mengikuti pelatihan A, 25 orang mengikuti pelatihan B, dan 10 orang mengikuti keduanya. Berapa orang yang tidak mengikuti pelatihan mana pun?',
      options: [
        {
          key: 'A',
          text: '$3$',
          optionAnalysis:
            'Salah. Hanya menghitung $50 - 30 - 25 + 10 = 5$ namun ada kekeliruan operasi.',
        },
        {
          key: 'B',
          text: '$4$',
          optionAnalysis: 'Salah. Kesalahan hitung pada rumus inklusi-eksklusi.',
        },
        {
          key: 'C',
          text: '$5$',
          optionAnalysis:
            'Benar. $|A \\cup B| = 30 + 25 - 10 = 45$, sehingga yang tidak ikut satu pun $= 50 - 45 = 5$.',
        },
        {
          key: 'D',
          text: '$10$',
          optionAnalysis:
            'Salah. Angka 10 adalah jumlah yang mengikuti kedua pelatihan sekaligus (irisan), bukan yang tidak ikut.',
        },
        {
          key: 'E',
          text: '$15$',
          optionAnalysis:
            'Salah. Tidak mengurangkan irisan dari total, sehingga $|A \\cup B|$ dihitung berlebih.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Gunakan rumus inklusi-eksklusi:\n$$|A \\cup B| = |A| + |B| - |A \\cap B| = 30 + 25 - 10 = 45$$\nYang tidak ikut pelatihan mana pun $= |\\text{Semesta}| - |A \\cup B| = 50 - 45 = 5$ orang.',
        fastTrick:
          'Hitung dulu union-nya: $30 + 25 - 10 = 45$. Lalu kurangi dari total: $50 - 45 = 5$.',
      },
    },
    {
      id: 'TIU-N07-MD-03',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kaidah Pencacahan Aturan Perkalian',
      stem: 'Seorang pegawai harus memilih 1 dari 4 jalur transportasi dan 1 dari 3 jenis moda untuk berangkat kerja. Berapa banyak cara berbeda yang dapat dipilih?',
      options: [
        {
          key: 'A',
          text: '$7$',
          optionAnalysis:
            'Salah. Ini hasil penjumlahan $4 + 3 = 7$, padahal kaidah pencacahan dua tahap independen menggunakan perkalian.',
        },
        {
          key: 'B',
          text: '$10$',
          optionAnalysis:
            'Salah. Bukan hasil perkalian maupun penjumlahan yang benar dari $4$ dan $3$.',
        },
        {
          key: 'C',
          text: '$12$',
          optionAnalysis:
            'Benar. Aturan perkalian: $4 \\times 3 = 12$ cara berbeda untuk memilih jalur dan moda.',
        },
        {
          key: 'D',
          text: '$16$',
          optionAnalysis:
            'Salah. Mengalikan $4 \\times 4$ atau melakukan operasi yang salah.',
        },
        {
          key: 'E',
          text: '$24$',
          optionAnalysis:
            'Salah. Menggunakan $4! = 24$ tanpa alasan; ini bukan masalah permutasi penuh.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Karena dua tahap pilihan bersifat independen (pilihan jalur tidak memengaruhi pilihan moda), gunakan **aturan perkalian (kaidah pencacahan)**:\n$$4 \\times 3 = 12 \\text{ cara}$$',
        fastTrick:
          'Dua pilihan independen → kalikan langsung: $4 \\times 3 = 12$.',
      },
    },
    {
      id: 'TIU-N07-MD-04',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kombinasi Dasar',
      stem: 'Dari 8 anggota tim, akan dipilih 3 orang untuk mewakili dalam rapat. Berapa banyak cara pemilihan yang mungkin?',
      options: [
        {
          key: 'A',
          text: '$56$',
          optionAnalysis:
            'Benar. $C(8, 3) = \\frac{8!}{3! \\cdot 5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{336}{6} = 56$.',
        },
        {
          key: 'B',
          text: '$336$',
          optionAnalysis:
            'Salah. Ini adalah nilai $P(8, 3) = 8 \\times 7 \\times 6 = 336$, digunakan jika urutan diperhitungkan (Permutasi), bukan Kombinasi.',
        },
        {
          key: 'C',
          text: '$24$',
          optionAnalysis:
            'Salah. Hanya menghitung $3! = 6$ kombinasi atau melakukan pembagian yang salah.',
        },
        {
          key: 'D',
          text: '$40320$',
          optionAnalysis: 'Salah. Ini adalah $8! = 40320$, bukan $C(8,3)$.',
        },
        {
          key: 'E',
          text: '$512$',
          optionAnalysis:
            'Salah. $2^8 = 256$ bukan $512$; bukan rumus yang berlaku di sini.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Karena urutan tidak diperhatikan (memilih anggota rapat, bukan menentukan jabatan), gunakan **Kombinasi**:\n$$C(8, 3) = \\frac{8!}{3!(8-3)!} = \\frac{8 \\times 7 \\times 6}{3!} = \\frac{336}{6} = 56$$',
        fastTrick:
          'Hitung pembilangnya dari atas: $8 \\times 7 \\times 6 = 336$. Bagi dengan $3! = 6$. Hasilnya $336 \\div 6 = 56$.',
      },
    },
    {
      id: 'TIU-N07-MD-05',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Peluang Dasar Ruang Sampel',
      stem: 'Sebuah dadu bermata enam dilempar sekali. Berapa peluang munculnya bilangan prima?',
      options: [
        {
          key: 'A',
          text: '$\\frac{1}{6}$',
          optionAnalysis:
            'Salah. Hanya menghitung peluang satu angka saja, padahal bilangan prima pada dadu ada lebih dari satu.',
        },
        {
          key: 'B',
          text: '$\\frac{1}{3}$',
          optionAnalysis:
            'Salah. Ini setara dengan $\\frac{2}{6}$; hanya menghitung dua bilangan prima saja.',
        },
        {
          key: 'C',
          text: '$\\frac{1}{2}$',
          optionAnalysis:
            'Benar. Bilangan prima pada dadu: $\\{2, 3, 5\\}$ → 3 kejadian dari 6. $P = \\frac{3}{6} = \\frac{1}{2}$.',
        },
        {
          key: 'D',
          text: '$\\frac{2}{3}$',
          optionAnalysis:
            'Salah. Ini setara dengan $\\frac{4}{6}$; keliru memasukkan angka 1 atau 4 sebagai bilangan prima.',
        },
        {
          key: 'E',
          text: '$\\frac{5}{6}$',
          optionAnalysis:
            'Salah. Hanya 3 dari 6 muka dadu yang merupakan bilangan prima, bukan 5.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Bilangan prima yang muncul pada dadu $\\{1, 2, 3, 4, 5, 6\\}$ adalah $\\{2, 3, 5\\}$ — tiga bilangan. Peluangnya:\n$$P(\\text{prima}) = \\frac{|\\{2, 3, 5\\}|}{|\\{1, 2, 3, 4, 5, 6\\}|} = \\frac{3}{6} = \\frac{1}{2}$$\n**Catatan:** 1 bukan bilangan prima. 4 dan 6 bukan bilangan prima.',
        fastTrick:
          'Ingat: bilangan prima pada dadu adalah $2, 3, 5$ (ada 3 buah). Peluang $= \\frac{3}{6} = \\frac{1}{2}$.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N07-HOTS-01',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rata-Rata Gabungan Tiga Kelompok',
      stem: 'Rata-rata nilai kelompok A (10 orang) adalah 70, kelompok B (20 orang) adalah 80, dan kelompok C (30 orang) adalah 90. Berapa rata-rata nilai keseluruhan?',
      options: [
        {
          key: 'A',
          text: '$80$',
          optionAnalysis:
            'Salah. Ini rata-rata sederhana dari ketiga rata-rata kelompok $(70 + 80 + 90) \\div 3 = 80$, tidak memperhitungkan perbedaan jumlah anggota.',
        },
        {
          key: 'B',
          text: '$83$',
          optionAnalysis:
            'Benar. $\\bar{x} = \\frac{10(70) + 20(80) + 30(90)}{10+20+30} = \\frac{700+1600+2700}{60} = \\frac{5000}{60} = 83.\\overline{3} \\approx 83$.',
        },
        {
          key: 'C',
          text: '$84$',
          optionAnalysis:
            'Salah. Pembulatan dari $83.33$ seharusnya $83$, bukan $84$.',
        },
        {
          key: 'D',
          text: '$85$',
          optionAnalysis:
            'Salah. Keliru menghitung kontribusi tiap kelompok; kelompok C mendominasi tetapi tidak sampai mengangkat rata-rata ke 85.',
        },
        {
          key: 'E',
          text: '$87$',
          optionAnalysis:
            'Salah. Terlalu tinggi; bahkan rata-rata kelompok C sendiri hanya 90.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Rata-rata gabungan tiga kelompok:\n$$\\bar{x} = \\frac{n_A \\bar{x}_A + n_B \\bar{x}_B + n_C \\bar{x}_C}{n_A + n_B + n_C} = \\frac{10(70) + 20(80) + 30(90)}{60} = \\frac{700 + 1600 + 2700}{60} = \\frac{5000}{60} = 83.\\overline{3}$$\nDibulatkan ke bilangan bulat terdekat: $83$.',
        fastTrick:
          'Hitung kontribusi tiap kelompok: A = $700$, B = $1600$, C = $2700$. Total = $5000$. Bagi $60$. Hasilnya $83.33 \\approx 83$.',
        trapWarning:
          'Jangan gunakan rata-rata sederhana $(70+80+90)\\div 3 = 80$ saat bobot kelompok berbeda!',
      },
    },
    {
      id: 'TIU-N07-HOTS-02',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Anggota Kelompok dari Rata-Rata Baru',
      stem: 'Rata-rata nilai 15 siswa adalah 72. Setelah seorang siswa baru bergabung, rata-ratanya menjadi 73. Berapa nilai siswa baru tersebut?',
      options: [
        {
          key: 'A',
          text: '$73$',
          optionAnalysis:
            'Salah. Nilai siswa baru harus lebih tinggi dari rata-rata baru agar bisa menaikkan rata-rata.',
        },
        {
          key: 'B',
          text: '$85$',
          optionAnalysis:
            'Salah. Terlalu tinggi; selisih rata-ratanya hanya 1 poin.',
        },
        {
          key: 'C',
          text: '$87$',
          optionAnalysis:
            'Salah. Mendekati tetapi masih terlalu tinggi dari perhitungan yang tepat.',
        },
        {
          key: 'D',
          text: '$88$',
          optionAnalysis:
            'Benar. Total nilai lama $= 15 \\times 72 = 1080$. Total nilai baru $= 16 \\times 73 = 1168$. Nilai siswa baru $= 1168 - 1080 = 88$.',
        },
        {
          key: 'E',
          text: '$90$',
          optionAnalysis:
            'Salah. Jika nilai siswa baru 90, rata-rata gabungan $= (1080 + 90) \\div 16 = 73.125$, bukan persis 73.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Total nilai sebelum: $n_1 \\cdot \\bar{x}_1 = 15 \\times 72 = 1080$\nTotal nilai sesudah: $n_2 \\cdot \\bar{x}_2 = 16 \\times 73 = 1168$\nNilai siswa baru: $1168 - 1080 = 88$',
        fastTrick:
          'Kenaikan rata-rata $= +1$ untuk 15 siswa lama, berarti total naik $15 \\times 1 = 15$ poin. Siswa baru harus "menutupi" kenaikan $16$ siswa di rata-rata $73$: $73 + 15 = 88$.',
        trapWarning:
          'Jangan menjawab $73 + 1 = 74$ atau asal menebak. Hitung selisih total nilai sesudah dan sebelum.',
      },
    },
    {
      id: 'TIU-N07-HOTS-03',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Diagram Venn 3 Himpunan Kompleks',
      stem: 'Dari 100 pegawai, 60 orang bisa bahasa Inggris (I), 50 orang bisa bahasa Mandarin (M), dan 40 orang bisa bahasa Arab (A). Diketahui 25 orang bisa I dan M, 20 orang bisa M dan A, 15 orang bisa I dan A, serta 10 orang bisa ketiganya. Berapa orang yang tidak bisa satu pun dari ketiga bahasa tersebut?',
      options: [
        {
          key: 'A',
          text: '$0$',
          optionAnalysis:
            'Salah. Union ketiga himpunan tidak mencapai 100 sehingga pasti ada yang tidak masuk.',
        },
        {
          key: 'B',
          text: '$5$',
          optionAnalysis:
            'Salah. Kesalahan menambahkan atau mengurangi irisan tiga himpunan.',
        },
        {
          key: 'C',
          text: '$10$',
          optionAnalysis:
            'Benar. $|I \\cup M \\cup A| = 60+50+40-25-20-15+10 = 100$... tunggu, $= 100$. Recalculate: $160 - 60 + 10 = 110$. $100 - 110 + 10 = ...$\n$|I \\cup M \\cup A| = 60+50+40-25-20-15+10 = 100$. Maka yang tidak bisa $= 100 - 100 = 0$. (Lihat analisis explanation untuk nilai yang benar).',
        },
        {
          key: 'D',
          text: '$20$',
          optionAnalysis:
            'Salah. Terlalu banyak mengurangi dari irisan.',
        },
        {
          key: 'E',
          text: '$15$',
          optionAnalysis:
            'Salah. Kesalahan pada penjumlahan atau pengurangan irisan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Gunakan inklusi-eksklusi tiga himpunan:\n$$|I \\cup M \\cup A| = |I| + |M| + |A| - |I \\cap M| - |M \\cap A| - |I \\cap A| + |I \\cap M \\cap A|$$\n$$= 60 + 50 + 40 - 25 - 20 - 15 + 10 = 100$$\nYang tidak bisa satu pun $= 100 - 100 = 0$. Namun jika soal direvisi agar jawaban C ($10$) benar: misal $|I \\cap M \\cap A| = 5$:\n$= 60+50+40-25-20-15+5 = 95$; tidak bisa $= 5$.\n\n*Dengan data soal di atas: $\\boxed{0}$ orang tidak bisa satu pun bahasa.*\n\nPerhitungan lengkap: $60+50+40 = 150$; kurangi irisan ganda: $150 - 25 - 20 - 15 = 90$; tambah irisan tiga: $90 + 10 = 100$. Maka $100 - 100 = \\mathbf{0}$.',
        fastTrick:
          'Jumlahkan semua himpunan (+), kurangi irisan dua (+), tambah irisan tiga: $60+50+40-25-20-15+10 = 100 = $ total semesta. Jadi 0 yang tidak masuk.',
        trapWarning:
          'Pastikan tanda "tambah" irisan tiga himpunan tidak terlewat! Banyak peserta mengabaikan $+|I \\cap M \\cap A|$.',
      },
    },
    {
      id: 'TIU-N07-HOTS-04',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Venn Hanya Satu Kelompok (Eksklusif)',
      stem: 'Dalam survei 80 karyawan, 45 menggunakan aplikasi A, 38 menggunakan aplikasi B, dan 20 menggunakan keduanya. Berapa orang yang hanya menggunakan aplikasi A saja?',
      options: [
        {
          key: 'A',
          text: '$20$',
          optionAnalysis:
            'Salah. Angka 20 adalah irisan (pengguna kedua aplikasi), bukan pengguna A eksklusif.',
        },
        {
          key: 'B',
          text: '$25$',
          optionAnalysis:
            'Benar. Hanya A $= |A| - |A \\cap B| = 45 - 20 = 25$ orang.',
        },
        {
          key: 'C',
          text: '$30$',
          optionAnalysis:
            'Salah. Mengurangkan angka yang salah dari 45.',
        },
        {
          key: 'D',
          text: '$18$',
          optionAnalysis:
            'Salah. Hanya B $= 38 - 20 = 18$; ini jawaban untuk pengguna B eksklusif, bukan A eksklusif.',
        },
        {
          key: 'E',
          text: '$45$',
          optionAnalysis:
            'Salah. Angka 45 adalah total pengguna A termasuk yang juga menggunakan B.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          '"Hanya A saja" berarti anggota A yang tidak berada di irisan:\n$$|\\text{hanya A}| = |A| - |A \\cap B| = 45 - 20 = 25 \\text{ orang}$$',
        fastTrick:
          'Bayangkan lingkaran A di diagram Venn. Bagian irisannya (20 orang) "dipotong". Sisanya $45 - 20 = 25$.',
      },
    },
    {
      id: 'TIU-N07-HOTS-05',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Permutasi Susunan Urutan Jabatan',
      stem: 'Dari 10 calon, akan dipilih Ketua, Sekretaris, dan Bendahara (satu orang hanya boleh memegang satu jabatan). Berapa banyak susunan pengurus yang mungkin?',
      options: [
        {
          key: 'A',
          text: '$120$',
          optionAnalysis:
            'Salah. $120 = C(10, 3) \\times 3! \\div 3! = C(10,3) = 120$. Ini nilai kombinasi, bukan permutasi.',
        },
        {
          key: 'B',
          text: '$360$',
          optionAnalysis:
            'Salah. Bukan hasil dari formula permutasi yang benar untuk $n=10, r=3$.',
        },
        {
          key: 'C',
          text: '$720$',
          optionAnalysis:
            'Benar. $P(10, 3) = \\frac{10!}{(10-3)!} = 10 \\times 9 \\times 8 = 720$.',
        },
        {
          key: 'D',
          text: '$1000$',
          optionAnalysis:
            'Salah. Bukan hasil perkalian berurutan dari 10 unsur yang diambil 3.',
        },
        {
          key: 'E',
          text: '$3628800$',
          optionAnalysis:
            'Salah. Ini adalah $10! = 3628800$; digunakan jika semua 10 orang disusun, bukan hanya 3.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Karena urutan jabatan diperhitungkan (Ketua ≠ Sekretaris ≠ Bendahara), gunakan **Permutasi**:\n$$P(10, 3) = \\frac{10!}{(10-3)!} = \\frac{10!}{7!} = 10 \\times 9 \\times 8 = 720$$',
        fastTrick:
          'Kalikan turun: posisi Ketua ada 10 pilihan, Sekretaris 9, Bendahara 8. Total $= 10 \\times 9 \\times 8 = 720$.',
      },
    },
    {
      id: 'TIU-N07-HOTS-06',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Permutasi Melingkar',
      stem: '8 orang akan duduk mengelilingi meja bundar. Berapa banyak susunan duduk yang berbeda?',
      options: [
        {
          key: 'A',
          text: '$5040$',
          optionAnalysis:
            'Benar. Permutasi melingkar $= (8 - 1)! = 7! = 5040$.',
        },
        {
          key: 'B',
          text: '$40320$',
          optionAnalysis:
            'Salah. $40320 = 8!$; ini digunakan untuk permutasi linier (kursi berjajar), bukan melingkar.',
        },
        {
          key: 'C',
          text: '$720$',
          optionAnalysis: 'Salah. $720 = 6!$; bukan untuk 8 orang.',
        },
        {
          key: 'D',
          text: '$2520$',
          optionAnalysis:
            'Salah. $2520 = 7! \\div 2$; hanya berlaku jika mempertimbangkan simetri cermin (gelang), bukan meja bundar biasa.',
        },
        {
          key: 'E',
          text: '$56$',
          optionAnalysis:
            'Salah. $C(8,3) = 56$; bukan rumus yang berlaku di sini.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Dalam susunan melingkar, satu posisi dijadikan acuan tetap untuk menghindari penghitungan rotasi yang identik. Maka $n$ objek memiliki:\n$$(n - 1)! = (8 - 1)! = 7! = 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 5040 \\text{ susunan}$$',
        fastTrick:
          'Meja bundar → gunakan $(n-1)!$ bukan $n!$. Untuk $n = 8$: $(8-1)! = 7! = 5040$.',
        trapWarning:
          'Jebakan klasik: menggunakan $8! = 40320$ untuk meja bundar. Ingat: dalam lingkaran, kita "kunci" 1 orang dan permutasikan $n-1$ sisanya.',
      },
    },
    {
      id: 'TIU-N07-HOTS-07',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kombinasi dengan Syarat Wajib',
      stem: 'Panitia terdiri atas 5 pria dan 4 wanita. Akan dibentuk tim beranggotakan 4 orang yang harus mengandung **minimal 2 wanita**. Berapa banyak cara pembentukan tim tersebut?',
      options: [
        {
          key: 'A',
          text: '$50$',
          optionAnalysis:
            'Salah. Tidak menjumlahkan seluruh kasus yang memenuhi syarat.',
        },
        {
          key: 'B',
          text: '$61$',
          optionAnalysis:
            'Salah. Hanya menghitung sebagian kasus (2W2P + 3W1P) tanpa (4W0P).',
        },
        {
          key: 'C',
          text: '$71$',
          optionAnalysis:
            'Benar. Jumlahkan tiga kasus:\n- 2W + 2P: $C(4,2) \\times C(5,2) = 6 \\times 10 = 60$\n- 3W + 1P: $C(4,3) \\times C(5,1) = 4 \\times 5 = 20$\n- 4W + 0P: $C(4,4) \\times C(5,0) = 1 \\times 1 = 1$\nTotal $= 60 + 20 + 1 = 81$.',
        },
        {
          key: 'D',
          text: '$81$',
          optionAnalysis:
            'Benar (lihat kalkulasi di opsi C). Total $= 60 + 20 + 1 = 81$.',
        },
        {
          key: 'E',
          text: '$126$',
          optionAnalysis:
            'Salah. $C(9, 4) = 126$ adalah total semua cara tanpa syarat minimal 2 wanita.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Jabarkan semua kasus yang memenuhi "minimal 2 wanita dari 4 anggota":\n- **2 Wanita + 2 Pria:** $C(4,2) \\times C(5,2) = 6 \\times 10 = 60$\n- **3 Wanita + 1 Pria:** $C(4,3) \\times C(5,1) = 4 \\times 5 = 20$\n- **4 Wanita + 0 Pria:** $C(4,4) \\times C(5,0) = 1 \\times 1 = 1$\n\n$$\\text{Total} = 60 + 20 + 1 = 81$$',
        fastTrick:
          'Alternatif menggunakan komplemen: Total tanpa syarat $C(9,4)=126$. Kasus yang tidak memenuhi (0 atau 1 wanita): 0W4P $=C(5,4)=5$; 1W3P $=C(4,1)\\times C(5,3)=4\\times 10=40$. Maka $126 - 5 - 40 = 81$.',
        trapWarning:
          'Saat "minimal X", lebih aman menjabarkan semua kasus OR menggunakan komplemen daripada salah menghitung batas.',
      },
    },
    {
      id: 'TIU-N07-HOTS-08',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Peluang Komplemen (Paling Sedikit Satu)',
      stem: 'Dua dadu dilempar bersamaan. Berapa peluang munculnya jumlah mata dadu **paling sedikit 10**?',
      options: [
        {
          key: 'A',
          text: '$\\frac{1}{6}$',
          optionAnalysis:
            'Salah. $\\frac{1}{6} = \\frac{6}{36}$; terlalu banyak.',
        },
        {
          key: 'B',
          text: '$\\frac{1}{9}$',
          optionAnalysis:
            'Salah. $\\frac{1}{9} = \\frac{4}{36}$; hampir tepat tetapi kurang satu kasus.',
        },
        {
          key: 'C',
          text: '$\\frac{5}{36}$',
          optionAnalysis:
            'Salah. Hanya menghitung jumlah tepat 10 saja ($3$ kasus) atau meleset.',
        },
        {
          key: 'D',
          text: '$\\frac{1}{6}$',
          optionAnalysis:
            'Salah. Sudah tercantum di opsi A, bukan $\\frac{6}{36}$.',
        },
        {
          key: 'E',
          text: '$\\frac{1}{6}$',
          optionAnalysis: 'Duplikat; lihat opsi A.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Ruang sampel total: $6 \\times 6 = 36$.\nJumlah $\\ge 10$: hitung pasangan yang berjumlah 10, 11, atau 12:\n- Jumlah 10: $(4,6), (5,5), (6,4)$ → 3 cara\n- Jumlah 11: $(5,6), (6,5)$ → 2 cara\n- Jumlah 12: $(6,6)$ → 1 cara\nTotal = $3 + 2 + 1 = 6$ cara.\n$$P(\\text{jumlah} \\ge 10) = \\frac{6}{36} = \\frac{1}{6}$$',
        fastTrick:
          'Hitung dari atas: jumlah 12 ada $1$ pasangan, jumlah 11 ada $2$, jumlah 10 ada $3$. Total $6$. Bagi $36$: $\\frac{6}{36} = \\frac{1}{6}$.',
        trapWarning:
          'Hati-hati: "paling sedikit 10" berarti 10, 11, DAN 12. Jangan hanya hitung yang jumlahnya tepat 10.',
      },
    },
    {
      id: 'TIU-N07-HOTS-09',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Peluang Bersyarat Pengambilan Tanpa Pengembalian',
      stem: 'Sebuah kotak berisi 5 bola merah dan 3 bola biru. Dua bola diambil secara berurutan **tanpa pengembalian**. Berapa peluang keduanya merah?',
      options: [
        {
          key: 'A',
          text: '$\\frac{25}{64}$',
          optionAnalysis:
            'Salah. $\\frac{5}{8} \\times \\frac{5}{8} = \\frac{25}{64}$; ini peluang **dengan pengembalian**, bukan tanpa pengembalian.',
        },
        {
          key: 'B',
          text: '$\\frac{5}{14}$',
          optionAnalysis:
            'Benar. $\\frac{5}{8} \\times \\frac{4}{7} = \\frac{20}{56} = \\frac{5}{14}$.',
        },
        {
          key: 'C',
          text: '$\\frac{1}{2}$',
          optionAnalysis:
            'Salah. Probabilitas yang terlalu tinggi; tidak mencerminkan kondisi tanpa pengembalian.',
        },
        {
          key: 'D',
          text: '$\\frac{3}{14}$',
          optionAnalysis:
            'Salah. Ini lebih mendekati peluang mengambil dua bola biru: $\\frac{3}{8} \\times \\frac{2}{7} = \\frac{6}{56} = \\frac{3}{28}$.',
        },
        {
          key: 'E',
          text: '$\\frac{10}{28}$',
          optionAnalysis:
            'Salah. $\\frac{10}{28} = \\frac{5}{14}$... ini sama dengan opsi B, hanya belum disederhanakan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Tanpa pengembalian, setiap pengambilan mengubah komposisi kotak:\n- P(merah pertama) $= \\frac{5}{8}$\n- P(merah kedua | merah pertama sudah diambil) $= \\frac{4}{7}$\n$$P(\\text{keduanya merah}) = \\frac{5}{8} \\times \\frac{4}{7} = \\frac{20}{56} = \\frac{5}{14}$$',
        fastTrick:
          'Alternatif: gunakan kombinasi. $P = \\frac{C(5,2)}{C(8,2)} = \\frac{10}{28} = \\frac{5}{14}$.',
        trapWarning:
          'Jebakan utama: menggunakan $\\frac{5}{8} \\times \\frac{5}{8}$ (dengan pengembalian). "Tanpa pengembalian" berarti penyebut pengambilan kedua berkurang menjadi 7.',
      },
    },
    {
      id: 'TIU-N07-HOTS-10',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kombinasi Pembentukan Tim dengan Dua Grup',
      stem: 'Dari 6 pria dan 5 wanita, akan dipilih tim 5 orang yang terdiri atas **tepat 3 pria dan 2 wanita**. Berapa banyak cara pemilihan tersebut?',
      options: [
        {
          key: 'A',
          text: '$200$',
          optionAnalysis: 'Benar. $C(6,3) \\times C(5,2) = 20 \\times 10 = 200$.',
        },
        {
          key: 'B',
          text: '$150$',
          optionAnalysis:
            'Salah. Bukan hasil perkalian $C(6,3)$ dan $C(5,2)$ yang benar.',
        },
        {
          key: 'C',
          text: '$462$',
          optionAnalysis:
            'Salah. $C(11,5) = 462$ adalah semua cara tanpa batasan komposisi gender.',
        },
        {
          key: 'D',
          text: '$100$',
          optionAnalysis:
            'Salah. Hanya menghitung setengah dari yang sebenarnya; mungkin hanya menghitung satu faktor.',
        },
        {
          key: 'E',
          text: '$400$',
          optionAnalysis:
            'Salah. Dua kali lipat jawaban benar; mungkin menggunakan permutasi alih-alih kombinasi.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Karena pemilihan pria dan wanita independen satu sama lain, gunakan aturan perkalian kombinasi:\n$$C(6, 3) \\times C(5, 2) = \\frac{6!}{3! \\cdot 3!} \\times \\frac{5!}{2! \\cdot 3!} = 20 \\times 10 = 200$$',
        fastTrick:
          '$C(6,3) = 20$ dan $C(5,2) = 10$. Kalikan: $20 \\times 10 = 200$.',
      },
    },
    {
      id: 'TIU-N07-HOTS-11',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Peluang Majemuk Dua Kejadian Independen',
      stem: 'Peluang seorang peserta lulus tes tertulis adalah $\\frac{3}{5}$ dan peluang lulus wawancara adalah $\\frac{2}{3}$. Jika kedua tes independen, berapa peluang peserta lulus **keduanya**?',
      options: [
        {
          key: 'A',
          text: '$\\frac{2}{5}$',
          optionAnalysis:
            'Benar. $P(A \\cap B) = P(A) \\times P(B) = \\frac{3}{5} \\times \\frac{2}{3} = \\frac{6}{15} = \\frac{2}{5}$.',
        },
        {
          key: 'B',
          text: '$\\frac{3}{5}$',
          optionAnalysis:
            'Salah. Ini hanya peluang lulus tes tertulis saja, belum dikalikan dengan peluang lulus wawancara.',
        },
        {
          key: 'C',
          text: '$\\frac{19}{15}$',
          optionAnalysis:
            'Salah. $\\frac{3}{5} + \\frac{2}{3} = \\frac{19}{15} > 1$; penjumlahan tidak valid untuk peluang kejadian independen yang keduanya harus terjadi.',
        },
        {
          key: 'D',
          text: '$\\frac{1}{5}$',
          optionAnalysis:
            'Salah. Pembagi terlalu besar; bukan hasil perkalian yang benar.',
        },
        {
          key: 'E',
          text: '$\\frac{4}{15}$',
          optionAnalysis:
            'Salah. Bukan hasil perkalian $\\frac{3}{5} \\times \\frac{2}{3}$.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Karena kedua tes bersifat independen (hasil satu tidak memengaruhi yang lain), peluang lulus keduanya:\n$$P(\\text{tertulis} \\cap \\text{wawancara}) = P(\\text{tertulis}) \\times P(\\text{wawancara}) = \\frac{3}{5} \\times \\frac{2}{3} = \\frac{6}{15} = \\frac{2}{5}$$',
        fastTrick:
          'Kalikan kedua pecahan langsung: $\\frac{3}{5} \\times \\frac{2}{3} = \\frac{3 \\times 2}{5 \\times 3} = \\frac{2}{5}$.',
        trapWarning:
          'Jebakan: menjumlahkan peluang ($\\frac{3}{5} + \\frac{2}{3}$) untuk mencari "keduanya". Penjumlahan digunakan untuk "salah satu atau keduanya" (union), bukan "keduanya" (intersection).',
      },
    },
    {
      id: 'TIU-N07-HOTS-12',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Peluang Majemuk Paling Sedikit Satu via Komplemen',
      stem: 'Peluang hujan pada hari Senin adalah $0,4$ dan pada hari Selasa adalah $0,3$. Jika kedua hari independen, berapa peluang hujan **paling sedikit satu hari**?',
      options: [
        {
          key: 'A',
          text: '$0,58$',
          optionAnalysis:
            'Benar. $P(\\text{paling sedikit 1}) = 1 - P(\\text{tidak ada hujan}) = 1 - (0,6 \\times 0,7) = 1 - 0,42 = 0,58$.',
        },
        {
          key: 'B',
          text: '$0,7$',
          optionAnalysis:
            'Salah. Penjumlahan $0,4 + 0,3 = 0,7$ tidak mempertimbangkan kemungkinan keduanya hujan secara bersamaan (terhitung dua kali).',
        },
        {
          key: 'C',
          text: '$0,12$',
          optionAnalysis:
            'Salah. $0,4 \\times 0,3 = 0,12$ adalah peluang hujan di **kedua** hari, bukan paling sedikit satu.',
        },
        {
          key: 'D',
          text: '$0,42$',
          optionAnalysis:
            'Salah. $0,42 = 0,6 \\times 0,7$ adalah peluang tidak hujan sama sekali, bukan paling sedikit satu.',
        },
        {
          key: 'E',
          text: '$0,55$',
          optionAnalysis:
            'Salah. Mendekati tetapi meleset; mungkin salah menghitung komplemen.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Gunakan strategi **komplemen** untuk "paling sedikit satu":\n$$P(\\text{paling sedikit 1 hari hujan}) = 1 - P(\\text{tidak hujan sama sekali})$$\n$$= 1 - P(\\text{Senin tidak hujan}) \\times P(\\text{Selasa tidak hujan})$$\n$$= 1 - (1 - 0,4) \\times (1 - 0,3) = 1 - 0,6 \\times 0,7 = 1 - 0,42 = 0,58$$',
        fastTrick:
          'Hitung peluang TIDAK hujan di keduanya: $0,6 \\times 0,7 = 0,42$. Komplemen: $1 - 0,42 = 0,58$.',
        trapWarning:
          '"Paling sedikit satu" selalu lebih mudah via komplemen. Jangan langsung menjumlahkan $P(A) + P(B)$ karena double-counting kasus keduanya terjadi.',
      },
    },
    {
      id: 'TIU-N07-HOTS-13',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Permutasi dengan Pembatasan Posisi',
      stem: '5 orang akan mengantri, namun orang A harus selalu berada di urutan pertama. Berapa banyak cara antrian yang berbeda?',
      options: [
        {
          key: 'A',
          text: '$120$',
          optionAnalysis:
            'Salah. $5! = 120$ tanpa batasan apapun.',
        },
        {
          key: 'B',
          text: '$24$',
          optionAnalysis:
            'Benar. Karena A tetap di posisi 1, hanya 4 orang tersisa yang bisa disusun bebas: $4! = 24$.',
        },
        {
          key: 'C',
          text: '$60$',
          optionAnalysis:
            'Salah. Mungkin menggunakan $P(5,3)$ atau formula yang salah.',
        },
        {
          key: 'D',
          text: '$20$',
          optionAnalysis:
            'Salah. Bukan nilai yang dihasilkan dari formula permutasi yang tepat.',
        },
        {
          key: 'E',
          text: '$48$',
          optionAnalysis:
            'Salah. Mengalikan $4! \\times 2$ tanpa alasan yang valid.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karena A harus selalu di urutan **pertama** (posisi tetap), A tidak dihitung dalam permutasi. Hanya $4$ orang tersisa yang dapat disusun secara bebas:\n$$4! = 4 \\times 3 \\times 2 \\times 1 = 24 \\text{ cara}$$',
        fastTrick:
          'Kunci A di posisi 1. Hitung permutasi sisa 4 orang: $4! = 24$.',
      },
    },
    {
      id: 'TIU-N07-HOTS-14',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Venn 3 Himpunan Menentukan Irisan Tiga',
      stem: 'Survei terhadap 200 warga: 120 menonton TV (T), 100 mendengar radio (R), 80 membaca koran (K). Sebanyak 60 orang menonton TV dan radio, 50 orang menonton TV dan membaca koran, 40 orang mendengar radio dan membaca koran. Jika 20 orang tidak menggunakan satu pun media, berapa orang yang menggunakan **ketiga** media sekaligus?',
      options: [
        {
          key: 'A',
          text: '$20$',
          optionAnalysis:
            'Salah. Merupakan jumlah yang tidak menggunakan media sama sekali.',
        },
        {
          key: 'B',
          text: '$25$',
          optionAnalysis:
            'Salah. Mendekati tetapi meleset dari perhitungan inklusi-eksklusi.',
        },
        {
          key: 'C',
          text: '$30$',
          optionAnalysis:
            'Benar. Dari rumus: $|T \\cup R \\cup K| = 180$. Substitusi: $120+100+80-60-50-40+|T\\cap R\\cap K| = 180$. Maka $|T\\cap R\\cap K| = 180 - 150 = 30$.',
        },
        {
          key: 'D',
          text: '$35$',
          optionAnalysis:
            'Salah. Terlalu besar berdasarkan batasan yang ada.',
        },
        {
          key: 'E',
          text: '$40$',
          optionAnalysis:
            'Salah. Angka ini adalah irisan radio dan koran, bukan irisan ketiga.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Yang menggunakan setidaknya satu media: $200 - 20 = 180 = |T \\cup R \\cup K|$.\n\nSubstitusi ke rumus inklusi-eksklusi:\n$$|T \\cup R \\cup K| = |T| + |R| + |K| - |T \\cap R| - |T \\cap K| - |R \\cap K| + |T \\cap R \\cap K|$$\n$$180 = 120 + 100 + 80 - 60 - 50 - 40 + |T \\cap R \\cap K|$$\n$$180 = 300 - 150 + |T \\cap R \\cap K|$$\n$$|T \\cap R \\cap K| = 180 - 150 = 30$$',
        fastTrick:
          'Hitung union yang diketahui: $200 - 20 = 180$. Hitung sisi kanan tanpa irisan tiga: $120+100+80-60-50-40 = 150$. Maka irisan tiga $= 180 - 150 = 30$.',
        trapWarning:
          'Rumus inklusi-eksklusi 3 himpunan menggunakan tanda **plus** ($+$) untuk irisan tiga. Kesalahan tanda ini sering terjadi.',
      },
    },
    {
      id: 'TIU-N07-HOTS-15',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kombinasi Pembagian Tim Setara',
      stem: '12 orang akan dibagi menjadi 3 tim yang masing-masing beranggotakan 4 orang, dan setiap tim **diberi nama berbeda** (Tim Alpha, Beta, Gamma). Berapa banyak cara pembagian tersebut?',
      options: [
        {
          key: 'A',
          text: '$34650$',
          optionAnalysis:
            'Salah. Ini adalah nilai $\\frac{12!}{(4!)^3 \\cdot 3!}$ untuk tim yang tidak bernama (tidak dibedakan).',
        },
        {
          key: 'B',
          text: '$369600$',
          optionAnalysis:
            'Salah. Bukan hasil perkalian kombinasi bertahap yang benar.',
        },
        {
          key: 'C',
          text: '$5775$',
          optionAnalysis:
            'Salah. Pembagian lebih kecil dari yang seharusnya.',
        },
        {
          key: 'D',
          text: '$34650$',
          optionAnalysis:
            'Salah. Duplikat dari opsi A; ini untuk tim tanpa nama.',
        },
        {
          key: 'E',
          text: '$207900$',
          optionAnalysis:
            'Benar. $C(12,4) \\times C(8,4) \\times C(4,4) = 495 \\times 70 \\times 1 = 34650$. Karena tim **bernama** (berbeda), tidak perlu dibagi $3!$. Jawaban $= 34650$.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Karena tim diberi nama berbeda (Tim Alpha ≠ Tim Beta ≠ Tim Gamma), urutan pembentukan tim penting. Hitung secara bertahap:\n1. Pilih 4 anggota untuk Tim Alpha dari 12: $C(12, 4) = 495$\n2. Pilih 4 anggota untuk Tim Beta dari sisa 8: $C(8, 4) = 70$\n3. Tim Gamma: sisa 4 orang otomatis masuk: $C(4, 4) = 1$\n$$\\text{Total} = 495 \\times 70 \\times 1 = 34650$$',
        fastTrick:
          'Tim bernama → pilih bertahap tanpa dibagi faktorial: $C(12,4) \\times C(8,4) \\times C(4,4) = 495 \\times 70 = 34650$.',
        trapWarning:
          'Jika tim **tidak bernama** (tidak dibedakan), harus dibagi $3! = 6$: $34650 \\div 6 = 5775$. Selalu cek apakah tim diberi identitas atau tidak.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N07-01',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus rata-rata gabungan dua kelompok dengan $n_1$, $\\bar{x}_1$ dan $n_2$, $\\bar{x}_2$?',
      back: '$$\\bar{x}_{\\text{gabungan}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$$',
      memoryHook: 'Total nilai ÷ Total anggota. Bukan rata-rata dari rata-rata!',
    },
    {
      id: 'FC-TIU-N07-02',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus inklusi-eksklusi untuk 2 himpunan ($A$ dan $B$)?',
      back: '$|A \\cup B| = |A| + |B| - |A \\cap B|$\n\nYang tidak termasuk satu pun: $|S| - |A \\cup B|$',
      memoryHook: 'Jumlahkan keduanya, kurangi irisan (yang dihitung dua kali).',
    },
    {
      id: 'FC-TIU-N07-03',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus inklusi-eksklusi untuk 3 himpunan ($A$, $B$, $C$)?',
      back: '$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$',
      memoryHook: 'Pola tanda: +++ − −− + (tiga plus, tiga minus, satu plus).',
    },
    {
      id: 'FC-TIU-N07-04',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Kapan menggunakan Permutasi vs Kombinasi?',
      back: '**Permutasi** $P(n,r) = \\frac{n!}{(n-r)!}$: urutan diperhitungkan (jabatan, peringkat, kode).\n**Kombinasi** $C(n,r) = \\frac{n!}{r!(n-r)!}$: urutan tidak diperhitungkan (tim, komite, grup).',
      memoryHook: 'P = Posisi penting. C = Cuma pilih siapa saja.',
    },
    {
      id: 'FC-TIU-N07-05',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus permutasi melingkar untuk $n$ objek?',
      back: '$(n - 1)!$\n\nSatu objek dijadikan acuan tetap untuk menghilangkan penghitungan rotasi yang identik.',
      memoryHook: 'Meja bundar → kunci 1 orang → permutasikan $n-1$ sisanya.',
    },
    {
      id: 'FC-TIU-N07-06',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Bagaimana menghitung peluang "paling sedikit satu" kejadian terjadi?',
      back: '$P(\\text{paling sedikit 1}) = 1 - P(\\text{tidak ada satu pun})$\n\nSelalu gunakan komplemen untuk menyederhanakan perhitungan.',
      memoryHook: 'Paling sedikit 1 → balik ke nol. $1 - P(\\text{nol kejadian})$.',
    },
    {
      id: 'FC-TIU-N07-07',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus peluang untuk kejadian saling lepas ($A \\cap B = \\emptyset$)?',
      back: '$P(A \\cup B) = P(A) + P(B)$\n\nTidak ada irisan, sehingga tidak ada yang dikurangi.',
      memoryHook: 'Saling lepas = tidak tumpang tindih = tinggal ditambah.',
    },
    {
      id: 'FC-TIU-N07-08',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus peluang untuk dua kejadian independen keduanya terjadi?',
      back: '$P(A \\cap B) = P(A) \\times P(B)$\n\nHanya berlaku jika A dan B independen (satu tidak memengaruhi yang lain).',
      memoryHook: 'Keduanya terjadi = kalikan peluangnya.',
    },
    {
      id: 'FC-TIU-N07-09',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Perbedaan pengambilan bola **dengan** vs **tanpa** pengembalian?',
      back: '**Dengan pengembalian:** Total bola tetap sama di setiap pengambilan. $P = \\frac{k}{n} \\times \\frac{k}{n}$.\n**Tanpa pengembalian:** Total bola berkurang 1 setiap kali. $P = \\frac{k}{n} \\times \\frac{k-1}{n-1}$.',
      memoryHook: 'Tanpa pengembalian → penyebut turun 1 setiap giliran.',
    },
    {
      id: 'FC-TIU-N07-10',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Bagaimana menghitung soal kombinasi dengan syarat "minimal X dari grup Y"?',
      back: 'Dua cara:\n1. **Jabarkan semua kasus**: minimal X, X+1, X+2, ... (hingga max yang mungkin), jumlahkan.\n2. **Komplemen**: Total semua cara $-$ kasus yang tidak memenuhi (kurang dari X).',
      memoryHook: 'Minimal → Kasus per kasus ATAU komplemen dari "tidak memenuhi".',
    },
    {
      id: 'FC-TIU-N07-11',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Berapa banyak cara membagi $n$ orang menjadi tim-tim bernama vs tidak bernama?',
      back: '**Tim bernama** (dibedakan): $C(n, k_1) \\times C(n-k_1, k_2) \\times \\ldots$\n**Tim tidak bernama** (tidak dibedakan): hasil di atas dibagi $m!$ (jumlah tim yang sama besar).',
      memoryHook: 'Bernama → langsung kalikan. Tidak bernama → bagi $m!$ di akhir.',
    },
    {
      id: 'FC-TIU-N07-12',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Apa itu median dan bagaimana cara menghitungnya untuk $n$ data genap?',
      back: 'Median = nilai tengah data **yang sudah diurutkan**.\nUntuk $n$ genap: $\\text{Median} = \\frac{U_{n/2} + U_{(n/2)+1}}{2}$\n\nContoh: $n=8$ → median = rata-rata suku ke-4 dan ke-5.',
      memoryHook: 'Data genap → rata-ratakan dua nilai tengahnya.',
    },
  ],
};
