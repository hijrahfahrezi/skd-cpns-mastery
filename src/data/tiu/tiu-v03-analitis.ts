import { StudyModule } from '@/types/skd';

export const tiuV03Analitis: StudyModule = {
  id: 'TIU-V03',
  category: 'TIU',
  order: 11,
  title: 'Verbal: Penalaran Analitis',
  subtitle:
    'Strategi matriks eliminasi untuk urutan posisi duduk sejajar/melingkar, jadwal, dan kombinasi syarat.',
  estimatedMinutes: 60,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Dasar Penalaran Analitis: Mengurangi Kemungkinan & Tabel Coret',
      fundamentalConcept:
        'Soal penalaran analitis meminta kita mencari susunan yang memenuhi semua syarat. Jika ada $n$ orang atau benda untuk $n$ tempat, jumlah awal susunannya ada $n!$ **permutasi** (susunan berurutan). Misalnya untuk $n = 6$, ada $6! = 720$ kemungkinan. Untuk susunan melingkar (**permutasi siklis**), rumusnya adalah $(n - 1)!$. Setiap syarat di soal langsung mengurangi banyak kemungkinan lewat dua cara: (1) **Urutan sebagian** ($A \\prec B$, artinya $A$ harus sebelum $B$), yang langsung membuang semua susunan dengan $B$ di depan $A$; dan (2) **Syarat jika-maka** atau **implikasi** ($p \\Rightarrow q$), yang harus langsung dipasangkan dengan **kontraposisi** ($\\neg q \\Rightarrow \\neg p$, artinya jika bukan $q$, maka bukan $p$) agar tidak ada kesimpulan yang terlewat.',
      fastTrick:
        'Gunakan aturan **Isi Posisi Pasti Lebih Dulu**. Selalu gambar bagan sederhana sebelum membaca pilihan jawaban: buat garis kosong ($\\_ \\ \\_ \\ \\_ \\ \\_ \\ \\_$) untuk urutan sebaris, lingkaran bernomor jam untuk meja bundar, atau tabel baris-kolom jika ada $\\ge 2$ jenis keterangan. Masukkan syarat mulai dari yang pilihannya paling sedikit: (1) **posisi pasti** seperti "di ujung" atau "di kursi 4", (2) **pasangan bersebelahan** seperti "tepat di sebelah", lalu (3) **syarat larangan** seperti "tidak bersebelahan".',
      commonTrap:
        'Ada dua kesalahan yang paling sering mengecoh peserta: (1) **Arah kiri dan kanan berubah** pada dua baris yang berhadapan atau meja bundar. Saat orang menghadap ke tengah meja atau saling berhadapan, arah "kanan" dan "kiri" mereka berlawanan dengan arah pandangan kita di kertas; (2) **Menambah syarat sendiri**, misalnya menganggap "$A$ lebih tinggi daripada $B$" berarti "$A$ tepat di atas $B$", padahal masih boleh ada orang atau benda lain di antara keduanya.',
    },
    {
      type: 'comparison_table',
      title: '2. 5 Jenis Soal Penalaran Analitis dan Cara Menggambarnya',
      headers: [
        'Arketipe Soal',
        'Ciri Struktur & Ruang Solusi',
        'Instrumen Visual & Kunci Eksekusi',
      ],
      rows: [
        [
          'Urutan Linear & Peringkat',
          'Relasi transitif ($A > B > C$), antrean, atau posisi kursi 1 baris bernomor $1 \\dots n$.',
          'Gunakan garis bilangan atau tanda ketidaksamaan bertingkat ($<$ / $>$). Pisahkan blok terikat ($[AB]$) sebelum disisipkan ke slot kosong.',
        ],
        [
          'Duduk Berhadapan (2 Baris / Meja Persegi Panjang)',
          'Dua baris saling berhadapan ($2 \\times k$) atau meja persegi panjang dengan ujung kepala meja.',
          'Gambar 2 baris paralel dengan panah arah hadap! Ingat: menghadap Selatan berarti kanan = Barat, sedangkan menghadap Utara berarti kanan = Timur.',
        ],
        [
          'Meja Bundar (Permutasi Siklis)',
          'Posisi melingkar tanpa ujung dengan jumlah kursi genap/ganjil ($n = 6$ atau $n = 8$).',
          'Gambar lingkaran dengan $n$ titik jam. Kunci orang pertama di posisi jam 6 (menghadap pusat): **kanan = berlawanan jarum jam**, **kiri = searah jarum jam**.',
        ],
        [
          'Penjadwalan & Alokasi Ruang',
          'Pemetaan aktivitas ke slot hari/jam atau orang ke kamar berkapasitas terbatas.',
          'Gunakan tabel slot waktu/kamar. Cek prasyarat DAG ($A \\prec B$), jarak antar-slot ($B = A + k$), dan aturan *cooldown* (tidak berturut-turut).',
        ],
        [
          'Matriks Atribut & Seleksi Tim Bersyarat',
          'Pencocokan $\\ge 3$ atribut (orang–divisi–kota) atau pemilihan sub-tim dengan syarat jika-maka.',
          'Buat tabel eliminasi tanda centang ($\\checkmark$) dan silang ($\\times$). Untuk seleksi tim, simbolkan semua syarat ke panah $\\Rightarrow$ beserta kontraposisinya.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '3. Arti Kata Kunci Penting agar Tidak Salah Baca',
      headers: [
        'Frasa pada Soal',
        'Makna Logis yang Benar',
        'Jebakan Penafsiran yang Harus Dihindari',
      ],
      rows: [
        [
          '"$A$ di antara $B$ dan $C$"',
          'Urutan bisa $B - \\dots - A - \\dots - C$ atau $C - \\dots - A - \\dots - B$ (tidak harus bersebelahan).',
          'Menganggap $A, B, C$ wajib menempel bertiga (itu hanya berlaku jika ada kata **"tepat di antara"**).',
        ],
        [
          '"$A$ tepat di sebelah kanan $B$" (meja bundar menghadap pusat)',
          'Jika $B$ duduk di jam 6 menghadap ke tengah, $A$ berada di jam 4/5 (berlawanan arah jarum jam).',
          'Menggunakan perspektif pengamat dari atas kertas (menyamakan kanan dengan arah Timur terus-menerus).',
        ],
        [
          '"$A$ dan $B$ duduk berhadapan" (meja bundar $n$ kursi genap)',
          'Jarak indeks keduanya tepat $\\frac{n}{2}$ kursi ($+3$ untuk 6 kursi, $+4$ untuk 8 kursi).',
          'Menempatkan pasangan berhadapan pada jarak $2$ kursi di meja 6 kursi (hanya berlaku jika $n=4$).',
        ],
        [
          '"$A$ dipilih hanya jika $B$ dipilih"',
          'Implikasi $A \\Rightarrow B$ ($B$ syarat perlu; jika $B$ tidak dipilih, $A$ pasti tidak dipilih).',
          'Membalik arah panah menjadi $B \\Rightarrow A$ (jika $B$ dipilih, $A$ belum tentu wajib dipilih).',
        ],
        [
          '"Maksimal $k$ orang" / "Tidak bersamaan"',
          '$\\neg(A \\land B)$ mengizinkan **keduanya tidak dipilih** ($0$), atau hanya salah satu ($1$).',
          'Menganggap harus memilih tepat satu di antara keduanya ($A \\oplus B$).',
        ],
      ],
    },
    {
      type: 'summary',
      title: '4. 4 Langkah Cepat dan Jelas Mengerjakan Soal',
      content:
        'Saat mengerjakan soal analitis yang punya 5–6 syarat berurutan dengan waktu sekitar 50 detik per soal, ikuti urutan langkah berikut:',
      keyPoints: [
        '**Langkah 1 — Isi posisi pasti lebih dulu:** Tulis syarat yang tempatnya sudah jelas lebih dulu (misalnya: U di urutan ke-4, D di lantai 5, atau A berhadapan dengan C).',
        '**Langkah 2 — Gabungkan pasangan yang bersebelahan:** Satukan pasangan yang harus duduk atau antre bersebelahan atau punya selisih urutan tetap (misalnya: M2 = M1 + 2 atau pasangan berurutan [VW]).',
        '**Langkah 3 — Tulis kemungkinan secukupnya (paling banyak 2–3 pilihan):** Jika posisi belum pasti semua, tulis semua kemungkinan susunan secara singkat, lalu coret yang melanggar syarat larangan ("tidak boleh di ujung" atau "tidak bersebelahan").',
        '**Langkah 4 — Cek kebalikan syarat dan jenis pertanyaan:** Pastikan pilihan jawabanmu tidak melanggar **kontraposisi** (kebalikan syarat jika-maka: $\\neg q \\Rightarrow \\neg p$). Periksa juga apakah soal menanyakan pernyataan yang **PASTI BENAR**, **MUNGKIN BENAR**, atau **PASTI SALAH**.',
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Matriks Penalaran Analitis & Transformasi Figural',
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
      title: '6. Ringkasan Hafalan Cepat dan Cara Coret 15 Detik',
      headers: [
        'Tipe Kendala Analitis',
        'Aturan Matriks & Posisi Kunci',
        'Protokol Eliminasi Cepat & Anti-Jebakan',
      ],
      rows: [
        [
          'Urutan Linear ($1 \\dots n$ & Ranking)',
          'Gunakan tanda `>` atau slot bernomor; kunci **jangkar absolut** (ujung/tengah/nomor pasti) lalu ikat blok menempel ($[AB]$).',
          'Frasa "$A$ di antara $B$ dan $C$" atau "$A$ di depan $B$" TIDAK wajib menempel kecuali ada kata **"tepat/langsung"**.',
        ],
        [
          'Meja Bundar (Permutasi Siklis)',
          'Gambar lingkaran berindeks jam; posisi **berhadapan** pada $n$ kursi genap berselisih tepat $\\frac{n}{2}$ ($+3$ untuk 6 kursi, $+4$ untuk 8 kursi).',
          'Kiri/kanan dihitung dari **perspektif orang yang menghadap pusat meja** (dari jam 6: kanan = berlawanan jarum jam, kiri = searah jarum jam).',
        ],
        [
          'Duduk Berhadapan ($2 \\times k$ Baris)',
          'Gambar 2 baris paralel lengkap dengan panah arah hadap (Utara vs Selatan) sebelum menempatkan satu pun nama.',
          'Penghuni yang menghadap Selatan memiliki arah kanan = Barat (berlawanan dengan baris yang menghadap Utara).',
        ],
        [
          'Jadwal & Penugasan Kombinasi',
          'Buat matriks baris $\\times$ kolom; beri tanda $\\checkmark$ untuk pasti dan $\\times$ untuk larangan mutlak.',
          'Eksekusi **premis negatif** lebih dulu ("bukan Senin", "tidak boleh satu tim") untuk mencoret kandidat terbanyak dalam $<10$ detik.',
        ],
        [
          'Syarat Implikasi & Pengecualian Tim',
          'Ubah "$A$ hanya jika $B$" $\\equiv A \\Rightarrow B$ dan langsung tulis kontraposisinya ($\\neg B \\Rightarrow \\neg A$); "tidak bersamaan" $\\equiv \\neg(A \\land B)$.',
          '"Tidak bersamaan" mengizinkan **keduanya tidak dipilih** ($0$); coret opsi yang memaksa salah satu wajib hadir tanpa premis pendukung.',
        ],
        [
          'Verifikasi Kalimat Tanya HOTS',
          'Pisahkan target pertanyaan: **PASTI BENAR** (wajib di semua cabang) vs **MUNGKIN BENAR** (cukup 1 cabang sah) vs **PASTI SALAH**.',
          'Jangan berhenti di cabang pertama! Jika pertanyaan menanyakan kondisi PASTI BENAR, uji apakah ada konfigurasi sah lain yang menggugurkan opsi.',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-V03-MD-01',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Urutan Peringkat Nilai Transitif',
      stem: 'Lima peserta seleksi—Andi, Budi, Citra, Dodi, dan Eka—memperoleh nilai SKD yang berbeda. Nilai Andi lebih tinggi daripada Budi, tetapi lebih rendah daripada Citra. Nilai Dodi lebih tinggi daripada Citra, sedangkan nilai Eka berada di antara nilai Budi dan Andi. Peserta yang memperoleh nilai tertinggi kedua dan keempat berturut-turut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Andi dan Budi',
          optionAnalysis: 'Salah. Andi menempati peringkat ketiga dan Budi peringkat kelima (terendah).',
        },
        {
          key: 'B',
          text: 'Citra dan Eka',
          optionAnalysis:
            'Benar. Urutan dari tertinggi ke terendah adalah Dodi > Citra > Andi > Eka > Budi, sehingga peringkat ke-2 adalah Citra dan ke-4 adalah Eka.',
        },
        {
          key: 'C',
          text: 'Citra dan Budi',
          optionAnalysis: 'Salah. Peringkat kedua benar Citra, tetapi Budi berada di peringkat kelima.',
        },
        {
          key: 'D',
          text: 'Dodi dan Andi',
          optionAnalysis: 'Salah. Dodi adalah peringkat pertama (tertinggi), bukan kedua.',
        },
        {
          key: 'E',
          text: 'Andi dan Eka',
          optionAnalysis: 'Salah. Andi berada di peringkat ketiga, di bawah Citra.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Ubah setiap pernyataan perbandingan menjadi pertidaksamaan transitif:\n1. Nilai Andi lebih tinggi daripada Budi dan lebih rendah daripada Citra: $\\text{Budi} < \\text{Andi} < \\text{Citra}$.\n2. Nilai Dodi lebih tinggi daripada Citra: $\\text{Citra} < \\text{Dodi}$.\n3. Nilai Eka di antara Budi dan Andi: $\\text{Budi} < \\text{Eka} < \\text{Andi}$.\n\nGabungkan seluruh rantai pertidaksamaan dari tertinggi ke terendah:\n$$\\text{Dodi} > \\text{Citra} > \\text{Andi} > \\text{Eka} > \\text{Budi}$$\nMaka peringkat tertinggi ke-2 adalah **Citra** dan peringkat ke-4 adalah **Eka**.',
        fastTrick:
          'Letakkan jangkar tengah `Andi` terlebih dahulu, taruh `Citra` dan `Dodi` di atasnya, lalu sisipkan `Eka` di antara `Andi` dan `Budi`. Langsung terbaca posisi 2 = Citra dan posisi 4 = Eka.',
      },
    },
    {
      id: 'TIU-V03-MD-02',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kursi Sejajar 1 Baris',
      stem: 'Lima staf—P, Q, R, S, dan T—duduk pada lima kursi sejajar bernomor $1$ sampai $5$ dari kiri ke kanan. P duduk di kursi nomor $2$. R duduk tepat di sebelah kanan P. Q tidak duduk di kursi ujung mana pun, sedangkan T duduk di sebelah kiri P. Siapakah yang duduk di kursi nomor $5$?',
      options: [
        { key: 'A', text: 'P', optionAnalysis: 'Salah. P sudah ditetapkan duduk di kursi nomor 2.' },
        {
          key: 'B',
          text: 'Q',
          optionAnalysis: 'Salah. Q bukan di ujung (bukan 1 atau 5), sehingga Q menempati kursi nomor 4.',
        },
        { key: 'C', text: 'R', optionAnalysis: 'Salah. R berada tepat di kanan P, yakni kursi nomor 3.' },
        {
          key: 'D',
          text: 'S',
          optionAnalysis:
            'Benar. Susunan kursi 1 sampai 5 adalah T, P, R, Q, S, sehingga kursi nomor 5 ditempati oleh S.',
        },
        { key: 'E', text: 'T', optionAnalysis: 'Salah. T duduk di kiri P, yakni kursi nomor 1.' },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Isi kerangka 5 slot kursi $[1, 2, 3, 4, 5]$ secara bertahap:\n1. Jangkar: $P = 2$.\n2. R tepat di sebelah kanan P $\\Rightarrow R = 3$.\n3. T di sebelah kiri P (satu-satunya kursi tersisa di kiri 2 adalah 1) $\\Rightarrow T = 1$.\n4. Tersisa kursi $4$ dan $5$ untuk Q dan S. Karena Q tidak duduk di ujung (bukan $1$ atau $5$), maka $Q = 4$.\n5. Kursi terakhir $5$ wajib ditempati oleh **S**.\nSusunan lengkap: $T(1) - P(2) - R(3) - Q(4) - S(5)$.',
        fastTrick:
          'Setelah 1, 2, 3 terisi ($T, P, R$), tersisa kursi 4 dan 5 (ujung). Karena Q dilarang di ujung, Q otomatis di 4 dan S pasti di 5.',
      },
    },
    {
      id: 'TIU-V03-MD-03',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Meja Bundar 6 Kursi Dasar',
      stem: 'Enam anggota rapat—F, G, H, I, J, dan K—duduk mengelilingi meja bundar dengan enam kursi berjarak sama menghadap ke pusat meja. F duduk tepat berhadapan dengan I. G duduk tepat di sebelah kanan F, sedangkan H duduk tepat di sebelah kanan I. Jika J duduk tepat di antara F dan H, siapakah yang duduk tepat berhadapan dengan J?',
      options: [
        { key: 'A', text: 'F', optionAnalysis: 'Salah. F berhadapan dengan I dan duduk di sebelah J.' },
        { key: 'B', text: 'G', optionAnalysis: 'Salah. G duduk tepat di sebelah kanan F, sehingga berhadapan dengan H.' },
        { key: 'C', text: 'H', optionAnalysis: 'Salah. H duduk di sebelah kanan I dan berhadapan dengan G.' },
        { key: 'D', text: 'I', optionAnalysis: 'Salah. I duduk berhadapan dengan F.' },
        {
          key: 'E',
          text: 'K',
          optionAnalysis:
            'Benar. Urutan melingkar searah jarum jam adalah I, K, G, F, J, H; maka yang berhadapan dengan J adalah K.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Beri nomor kursi $1$ sampai $6$ searah jarum jam (posisi $1$ di atas/jam 12, posisi $4$ di bawah/jam 6). Ketika duduk menghadap ke pusat meja, arah "kanan" adalah berlawanan arah jarum jam:\n1. Letakkan $F = 4$, maka yang berhadapan dengannya adalah $I = 1$.\n2. $G$ tepat di kanan $F$ (berlawanan jarum jam dari 4) $\\Rightarrow G = 3$.\n3. $H$ tepat di kanan $I$ (berlawanan jarum jam dari 1) $\\Rightarrow H = 6$.\n4. $J$ tepat di antara $F(4)$ dan $H(6)$ $\\Rightarrow J = 5$.\n5. Satu-satunya kursi tersisa adalah $2$ untuk **K**.\nKarena pada meja 6 kursi posisi berhadapan berselisih $3$ langkah, pasangan yang berhadapan dengan $J(5)$ adalah posisi $2$, yaitu **K**.',
        fastTrick:
          'F–I berhadapan, G dan H sama-sama di "sebelah kanan" pasangan berhadapan tersebut sehingga G–H otomatis saling berhadapan juga. Maka 2 orang tersisa (J dan K) pasti saling berhadapan.',
      },
    },
    {
      id: 'TIU-V03-MD-04',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penjadwalan Mingguan Sederhana',
      stem: 'Lima mata pelajaran—Matematika, Bahasa Indonesia, IPA, IPS, dan Bahasa Inggris—dijadwalkan tepat satu pelajaran setiap hari dari Senin hingga Jumat. Matematika dijadwalkan pada hari Rabu. IPA dijadwalkan tepat satu hari sebelum Bahasa Inggris. IPS dijadwalkan lebih awal daripada Matematika, tetapi bukan pada hari Senin. Pelajaran yang dijadwalkan pada hari Senin dan Jumat berturut-turut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Bahasa Indonesia dan Bahasa Inggris',
          optionAnalysis:
            'Benar. Jadwal Senin–Jumat adalah Bahasa Indonesia, IPS, Matematika, IPA, Bahasa Inggris.',
        },
        {
          key: 'B',
          text: 'IPS dan Bahasa Inggris',
          optionAnalysis: 'Salah. IPS secara eksplisit dilarang pada hari Senin, sehingga IPS pada hari Selasa.',
        },
        {
          key: 'C',
          text: 'Bahasa Indonesia dan IPA',
          optionAnalysis: 'Salah. IPA harus tepat satu hari sebelum Bahasa Inggris, sehingga IPA di Kamis dan Bahasa Inggris di Jumat.',
        },
        {
          key: 'D',
          text: 'IPA dan Bahasa Indonesia',
          optionAnalysis: 'Salah. Tidak ada slot dua hari berurutan untuk IPA–Bahasa Inggris jika IPA di Senin.',
        },
        {
          key: 'E',
          text: 'Bahasa Inggris dan IPS',
          optionAnalysis: 'Salah. IPS harus sebelum Matematika (Rabu).',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Buat tabel 5 hari (Senin, Selasa, Rabu, Kamis, Jumat):\n1. Jangkar: Rabu = Matematika.\n2. IPS sebelum Rabu ($\\text{Senin}$ atau $\\text{Selasa}$) dan bukan Senin $\\Rightarrow$ **Selasa = IPS**.\n3. Tersisa slot Senin, Kamis, Jumat. Blok terikat $[\\text{IPA}, \\text{Bahasa Inggris}]$ membutuhkan 2 hari berurutan, sehingga hanya bisa menempati **Kamis = IPA** dan **Jumat = Bahasa Inggris**.\n4. Slot tersisa **Senin = Bahasa Indonesia**.\nJadi hari Senin dan Jumat berturut-turut diisi oleh **Bahasa Indonesia** dan **Bahasa Inggris**.',
        fastTrick:
          'Kunci Rabu = Matematika dan Selasa = IPS. Blok 2 hari berurutan (IPA–Inggris) otomatis jatuh di Kamis–Jumat, menyisakan Senin untuk Bahasa Indonesia.',
      },
    },
    {
      id: 'TIU-V03-MD-05',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Seleksi Tim Implikasi Dasar',
      stem: 'Dari enam kandidat auditor—K, L, M, N, O, dan P—akan dipilih tepat $3$ orang untuk membentuk tim pemeriksaan. Aturan pembentukannya adalah: (1) Jika K dipilih, maka L harus dipilih; (2) Jika L dipilih, maka M tidak boleh dipilih; (3) Jika N tidak dipilih, maka P juga tidak boleh dipilih; (4) N dan O tidak dapat dipilih bersamaan. Jika M dipastikan masuk dalam tim pemeriksaan, siapa sajakah anggota tim yang terbentuk?',
      options: [
        {
          key: 'A',
          text: 'M, N, dan O',
          optionAnalysis: 'Salah. Melanggar syarat (4) karena N dan O tidak boleh dipilih bersamaan.',
        },
        {
          key: 'B',
          text: 'M, O, dan P',
          optionAnalysis: 'Salah. Jika N tidak dipilih, syarat (3) melarang P ikut dipilih.',
        },
        {
          key: 'C',
          text: 'M, N, dan P',
          optionAnalysis:
            'Benar. M memaksa L dan K gugur lewat kontraposisi; dari sisa {N, O, P}, syarat (3) dan (4) secara unik memaksa terpilihnya N dan P.',
        },
        {
          key: 'D',
          text: 'K, M, dan N',
          optionAnalysis: 'Salah. Jika K dipilih, L harus ikut (syarat 1), yang bertentangan dengan terpilihnya M (syarat 2).',
        },
        {
          key: 'E',
          text: 'L, M, dan P',
          optionAnalysis: 'Salah. Syarat (2) melarang L dan M dipilih bersamaan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Simbolkan aturan beserta kontraposisinya:\n1. $K \\Rightarrow L$ (kontraposisi: $\\neg L \\Rightarrow \\neg K$)\n2. $L \\Rightarrow \\neg M$ (kontraposisi: $M \\Rightarrow \\neg L$)\n3. $\\neg N \\Rightarrow \\neg P$ (kontraposisi: $P \\Rightarrow N$)\n4. $\\neg(N \\land O)$\n\nKarena **M dipilih**:\n- Dari kontraposisi (2), $M \\Rightarrow \\neg L$ (L gugur).\n- Dari kontraposisi (1), $\\neg L \\Rightarrow \\neg K$ (K gugur).\n- Untuk mengisi $2$ kursi tersisa, kandidat yang tersisa hanya $\\{N, O, P\\}$.\n- Kemungkinan pasangan 2 orang dari $\\{N, O, P\\}$:\n  - $\\{N, O\\}$ melanggar syarat (4).\n  - $\\{O, P\\}$ melanggar syarat (3) karena $\\neg N \\Rightarrow \\neg P$.\n  - $\\{N, P\\}$ memenuhi seluruh syarat!\nJadi anggota tim yang terbentuk adalah **M, N, dan P**.',
        fastTrick:
          'Eliminasi langsung opsi yang melanggar aturan: D ada K+M (batal), E ada L+M (batal), A ada N+O (batal), B ada P tanpa N (batal). Tersisa hanya C.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-V03-HOTS-01',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Urutan Bertingkat dengan Selisih & Rata-Rata Numerik',
      stem: 'Enam peserta ujian—A, B, C, D, E, dan F—memperoleh nilai yang berbeda dengan ketentuan: (1) Nilai B adalah $74$, dan nilai E tepat $4$ poin lebih tinggi daripada B; (2) Nilai C tepat $6$ poin lebih tinggi daripada A, sedangkan nilai F adalah rata-rata dari nilai A dan C; (3) Rata-rata nilai A dan E adalah $80$; (4) Nilai D lebih tinggi daripada nilai C, dan selisih nilai tertinggi dengan nilai terendah di antara keenam peserta adalah $18$ poin. Berapakah selisih antara nilai D dan nilai F?',
      options: [
        {
          key: 'A',
          text: '$5$ poin',
          optionAnalysis: 'Salah. $5$ poin adalah selisih jika nilai D diasumsikan $90$, padahal jangkauan $18$ dari $74$ menghasilkan $92$.',
        },
        {
          key: 'B',
          text: '$6$ poin',
          optionAnalysis: 'Salah. $6$ poin adalah selisih antara nilai C dan nilai A ($88 - 82$).',
        },
        {
          key: 'C',
          text: '$7$ poin',
          optionAnalysis:
            'Benar. Didapat $B=74, E=78, A=82, F=85, C=88, D=92$, sehingga $D - F = 92 - 85 = 7$ poin.',
        },
        {
          key: 'D',
          text: '$8$ poin',
          optionAnalysis: 'Salah. Kesalahan menentukan rata-rata A dan E sebagai $A = 81$.',
        },
        {
          key: 'E',
          text: '$10$ poin',
          optionAnalysis: 'Salah. $10$ poin adalah selisih antara nilai D dan nilai A ($92 - 82$).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Ubah setiap informasi menjadi nilai dan urutan eksplisit:\n1. Dari syarat (1): $B = 74$ dan $E = 74 + 4 = 78$.\n2. Dari syarat (3): $\\frac{A + E}{2} = 80 \\Rightarrow A + 78 = 160 \\Rightarrow A = 82$.\n3. Dari syarat (2): $C = A + 6 = 82 + 6 = 88$, dan $F = \\frac{A + C}{2} = \\frac{82 + 88}{2} = 85$.\n4. Dari syarat (4): Urutan sementara adalah $B(74) < E(78) < A(82) < F(85) < C(88) < D$, sehingga nilai terendah pasti $B = 74$ dan nilai tertinggi pasti $D$. Karena jangkauannya $18$, maka $D = 74 + 18 = 92$.\n\nJadi selisih nilai D dan F adalah $D - F = 92 - 85 = 7$ poin.',
        fastTrick:
          'Tentukan titik tengah nilai $A$ dari rata-rata $(A+E)/2 = 80$ dengan $E = 78$, sehingga $A$ langsung simetris di $82$ ($+2$ dari $80$, sementara $E$ di $-2$). Lalu $F = A + 3 = 85$ dan $D = 74 + 18 = 92$.',
      },
    },
    {
      id: 'TIU-V03-HOTS-02',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kursi Sejajar dengan Kursi Kosong & Blok Terikat',
      stem: 'Enam pegawai—P, Q, R, S, T, dan U—menempati deretan $7$ kursi bernomor $1$ sampai $7$ dari kiri ke kanan (ada $1$ kursi kosong). Kursi kosong berada tepat di tengah deretan. P dan Q duduk berdampingan di sisi kiri kursi kosong. R duduk di kursi paling ujung kanan. S duduk tepat di antara kursi kosong dan U. Selain itu, P tidak duduk bersebelahan dengan T, sedangkan Q duduk tepat di sebelah kanan T. Pegawai yang duduk di kursi nomor $2$ dan nomor $5$ berturut-turut adalah ....',
      options: [
        {
          key: 'A',
          text: 'P dan S',
          optionAnalysis: 'Salah. P duduk di kursi nomor 3, bukan nomor 2.',
        },
        {
          key: 'B',
          text: 'Q dan S',
          optionAnalysis:
            'Benar. Susunan lengkap kursi 1–7 adalah T, Q, P, Kosong, S, U, R, sehingga kursi 2 = Q dan kursi 5 = S.',
        },
        {
          key: 'C',
          text: 'Q dan U',
          optionAnalysis: 'Salah. U duduk di kursi nomor 6 karena S duduk di antara kursi kosong (4) dan U.',
        },
        {
          key: 'D',
          text: 'T dan S',
          optionAnalysis: 'Salah. T duduk di kursi nomor 1.',
        },
        {
          key: 'E',
          text: 'P dan U',
          optionAnalysis: 'Salah. P di kursi 3 dan U di kursi 6.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pecah deretan $7$ kursi menjadi sisi kiri $\\{1, 2, 3\\}$, jangkar tengah $(4)$, dan sisi kanan $\\{5, 6, 7\\}$:\n1. Kursi kosong berada di tengah $\\Rightarrow \\text{Kosong} = 4$.\n2. R di paling ujung kanan $\\Rightarrow R = 7$.\n3. S tepat di antara kursi kosong $(4)$ dan U di sisi kanan $\\Rightarrow S = 5$ dan $U = 6$.\n4. Sisi kiri $\\{1, 2, 3\\}$ diisi oleh $\\{P, Q, T\\}$. Karena P dan Q berdampingan dan Q tepat di sebelah kanan T (membentuk pasangan $T - Q$), satu-satunya susunan yang mungkin adalah $1 = T$, $2 = Q$, $3 = P$.\n   *(Verifikasi syarat negatif: P di 3 tidak bersebelahan dengan T di 1 — terpenuhi)*.\n\nMaka kursi nomor $2$ ditempati **Q** dan kursi nomor $5$ ditempati **S**.',
        fastTrick:
          'Pada 3 kursi kiri, blok berurutan $T-Q$ harus menempel dengan $P$ tanpa $P$ menyentuh $T$, maka urutannya wajib $T-Q-P$ (kursi 1–2–3).',
        trapWarning:
          'Hati-hati pada frasa "Q tepat di sebelah kanan T" dan "P tidak bersebelahan dengan T"; urutan $P-Q-T$ salah karena menempatkan Q di sebelah kiri T.',
      },
    },
    {
      id: 'TIU-V03-HOTS-03',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Dua Baris Berhadapan (Orientasi Berlawanan)',
      stem: 'Delapan peserta diskusi duduk saling berhadapan pada dua baris kursi (posisi $1$ hingga $4$ dari Barat ke Timur). Baris Utara (menghadap Selatan) ditempati oleh A, B, C, dan D. Baris Selatan (menghadap Utara) ditempati oleh P, Q, R, dan S. Di Baris Utara, A duduk tepat di sebelah kiri B, sedangkan C duduk di salah satu kursi ujung. Di Baris Selatan, R duduk tepat di antara Q dan P dengan P berada di sebelah kanan R. Selain itu, P duduk tepat berhadapan dengan D, dan D bukan duduk di kursi ujung. Siapakah yang duduk tepat berhadapan dengan S dan siapakah yang duduk tepat di sebelah kanan A?',
      options: [
        {
          key: 'A',
          text: 'C dan D',
          optionAnalysis:
            'Salah. Ini adalah jebakan orientasi! Karena A menghadap ke Selatan, sebelah kanan A adalah ke arah Barat (B), bukan Timur (D).',
        },
        {
          key: 'B',
          text: 'C dan B',
          optionAnalysis:
            'Benar. Baris Utara (1–4): B, A, D, C; Baris Selatan (1–4): Q, R, P, S. S(4) berhadapan dengan C(4), dan kanan A(2) adalah B(1).',
        },
        {
          key: 'C',
          text: 'B dan D',
          optionAnalysis: 'Salah. B di posisi 1 berhadapan dengan Q, bukan S.',
        },
        {
          key: 'D',
          text: 'A dan B',
          optionAnalysis: 'Salah. A di posisi 2 berhadapan dengan R.',
        },
        {
          key: 'E',
          text: 'D dan C',
          optionAnalysis: 'Salah. D berhadapan dengan P dan tidak bersebelahan langsung dengan C di sebelah kanan A.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Tetapkan arah mata angin konsisten: indeks $1, 2, 3, 4$ bergerak dari Barat ke Timur.\n- **Baris Selatan (menghadap Utara):** sebelah kanan = arah Timur ($+1$).\n  R tepat di antara Q dan P dengan P di kanan R $\\Rightarrow$ blok $(Q, R, P)$ berurutan ke Timur, yaitu $(1, 2, 3)$ atau $(2, 3, 4)$. Artinya $P \\in \\{3, 4\\}$.\n- **Hubungan D dan P:** P berhadapan dengan D, dan D bukan di kursi ujung ($1$ atau $4$) $\\Rightarrow D \\in \\{2, 3\\}$, sehingga $P \\in \\{2, 3\\}$.\n  Irisan $P \\in \\{3, 4\\}$ dan $P \\in \\{2, 3\\}$ memaksa **$P = 3$** dan **$D = 3$**! Maka Baris Selatan terkunci tunggal: $1=Q, \\ 2=R, \\ 3=P, \\ 4=S$.\n- **Baris Utara (menghadap Selatan):** sebelah kanan = arah Barat ($-1$), sedangkan sebelah kiri = arah Timur ($+1$). Karena $D = 3$, kursi tersisa adalah $\\{1, 2, 4\\}$. A tepat di kiri B berarti $\\text{posisi}(A) = \\text{posisi}(B) + 1$, yang hanya mungkin diisi pasangan berurutan $(1, 2)$: **$B = 1$**, **$A = 2$**, dan **$C = 4$**.\n\nDengan demikian, yang berhadapan dengan $S(4)$ adalah **C**, dan di sebelah kanan $A(2)$ (ke arah Barat / posisi $1$) adalah **B**.',
        trapWarning:
          'Saat peserta di Baris Utara menghadap Selatan, kanan dan kiri mereka berlawanan dengan kanan dan kiri pengamat yang melihat diagram dari Utara!',
      },
    },
    {
      id: 'TIU-V03-HOTS-04',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Meja Bundar 6 Kursi dengan Anti-Adjacency',
      stem: 'Enam diplomat—K, L, M, N, O, dan P—duduk mengelilingi meja bundar $6$ kursi dengan jarak sama dan menghadap ke pusat meja. K duduk tepat berhadapan dengan N. M duduk tepat di sebelah kanan K, sedangkan O duduk tepat di sebelah kiri N. Jika L tidak boleh duduk bersebelahan dengan K maupun M, siapakah yang duduk tepat berhadapan dengan L dan di antara siapa sajakah P duduk?',
      options: [
        {
          key: 'A',
          text: 'M; di antara K dan L',
          optionAnalysis:
            'Benar. Urutan searah jarum jam: K, P, L, N, O, M. L berhadapan dengan M, dan P duduk di antara K dan L.',
        },
        {
          key: 'B',
          text: 'O; di antara K dan L',
          optionAnalysis: 'Salah. O duduk di antara M dan N, berhadapan dengan P.',
        },
        {
          key: 'C',
          text: 'M; di antara N dan O',
          optionAnalysis: 'Salah. P tidak berada di antara N dan O.',
        },
        {
          key: 'D',
          text: 'P; di antara K dan M',
          optionAnalysis: 'Salah. L tidak boleh bersebelahan dengan K maupun M.',
        },
        {
          key: 'E',
          text: 'O; di antara M dan N',
          optionAnalysis: 'Salah. Posisi tersebut ditempati oleh O sendiri.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Beri label kursi $1$ sampai $6$ searah jarum jam (menghadap pusat meja: kanan = berlawanan arah jarum jam, kiri = searah jarum jam):\n1. Tempatkan $K = 1$, maka pasangan berhadapannya adalah $N = 4$.\n2. $M$ tepat di sebelah kanan $K$ (berlawanan jarum jam dari $1$) $\\Rightarrow M = 6$.\n3. $O$ tepat di sebelah kiri $N$ (searah jarum jam dari $4$) $\\Rightarrow O = 5$.\n4. Tersisa kursi $2$ dan $3$ untuk L dan P. Karena L tidak boleh bersebelahan dengan $K(1)$ maupun $M(6)$, L tidak dapat menempati kursi $2$. Maka **$L = 3$** dan **$P = 2$**.\n\nPada susunan melingkar $1:K, \\ 2:P, \\ 3:L, \\ 4:N, \\ 5:O, \\ 6:M$, yang berhadapan dengan $L(3)$ adalah **$M(6)$**, dan $P(2)$ duduk tepat di antara **K dan L**.',
        fastTrick:
          'Begitu $K(1), N(4), M(6), O(5)$ terkunci di separuh kiri meja, kedua kursi kosong ($2$ dan $3$) berada di separuh kanan. Kursi $2$ menempel dengan $K(1)$, sehingga $L$ terpaksa terdorong ke kursi $3$ (berhadapan dengan $M$).',
      },
    },
    {
      id: 'TIU-V03-HOTS-05',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Meja Bundar 8 Kursi Selang-Seling',
      stem: 'Empat pria (A, B, C, D) dan empat wanita (W, X, Y, Z) duduk mengelilingi meja bundar $8$ kursi menghadap pusat meja dengan aturan pria dan wanita selalu duduk berselang-seling. A duduk berhadapan dengan C. W duduk tepat di antara A dan B, dengan B berada di sebelah kiri W. X duduk tepat berhadapan dengan Z, dan X tidak duduk bersebelahan dengan A. Siapakah yang duduk tepat di antara B dan C, serta siapa yang duduk berhadapan dengan W?',
      options: [
        {
          key: 'A',
          text: 'Z dan Y',
          optionAnalysis: 'Salah. Z bersebelahan dengan A karena X menolak bersebelahan dengan A.',
        },
        {
          key: 'B',
          text: 'X dan Z',
          optionAnalysis: 'Salah. Pasangan berhadapan dengan W adalah Y, bukan Z.',
        },
        {
          key: 'C',
          text: 'X dan Y',
          optionAnalysis:
            'Benar. Urutan searah jarum jam: A, W, B, X, C, Y, D, Z. Di antara B dan C adalah X, dan yang berhadapan dengan W adalah Y.',
        },
        {
          key: 'D',
          text: 'Y dan X',
          optionAnalysis: 'Salah. Urutan kedua posisi terbalik; Y berada di antara C dan D.',
        },
        {
          key: 'E',
          text: 'Z dan X',
          optionAnalysis: 'Salah. Baik posisi antara B–C maupun pasangan berhadapan dengan W keliru.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Beri nomor kursi $1$ sampai $8$ searah jarum jam. Karena pria dan wanita berselang-seling, tempatkan seluruh pria pada kursi ganjil $\\{1, 3, 5, 7\\}$ dan wanita pada kursi genap $\\{2, 4, 6, 8\\}$:\n1. Kunci $A = 1$, maka pasangan berhadapannya ($+4$ kursi) adalah $C = 5$.\n2. W di antara A dan B dengan B di sebelah kiri W (menghadap pusat meja, kiri = searah jarum jam). Jika $W = 2$, maka sebelah kirinya adalah $3 = B$ (sah). *(Jika $W = 8$, sebelah kirinya adalah $1 = A$, bukan B)*. Maka **$W = 2$** dan **$B = 3$**.\n3. Kursi pria tersisa adalah $7$, sehingga $D = 7$.\n4. Kursi wanita tersisa adalah $\\{4, 6, 8\\}$. Karena X dan Z harus berhadapan ($+4$ kursi), satu-satunya pasangan berhadapan di $\\{4, 6, 8\\}$ adalah $(4, 8)$, sehingga wanita sisa **$Y = 6$** (berhadapan dengan $W = 2$).\n5. Karena X tidak boleh bersebelahan dengan $A(1)$, maka $X \\ne 8$, sehingga **$X = 4$** dan **$Z = 8$**.\n\nJadi di antara $B(3)$ dan $C(5)$ duduk **X**, dan yang berhadapan dengan $W(2)$ adalah **Y**.',
        fastTrick:
          'Pada meja $8$ kursi selang-seling, pasangan berhadapan selalu memiliki selisih $4$ nomor kursi dan berjenis kelamin sama. Karena $W(2)$ sudah terisi, posisi $6$ otomatis bukan $X$ atau $Z$ melainkan $Y$.',
      },
    },
    {
      id: 'TIU-V03-HOTS-06',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Meja Persegi Panjang dengan Ujung Meja',
      stem: 'Enam manajer—A, D, F, G, H, dan K—duduk mengelilingi sebuah meja rapat persegi panjang menghadap ke tengah meja. Tersedia $2$ kursi di sisi Utara ($N_1$ di Barat, $N_2$ di Timur), $2$ kursi di sisi Selatan ($S_1$ di Barat, $S_2$ di Timur), $1$ kursi di ujung Barat ($B$), dan $1$ kursi di ujung Timur ($T$). A dan G duduk di kedua ujung meja, dengan A berada di ujung Barat ($B$). D duduk tepat di sebelah kiri A. F duduk tepat di sebelah kanan G. Jika H tidak duduk berhadapan langsung dengan D, pernyataan manakah yang PASTI BENAR?',
      options: [
        {
          key: 'A',
          text: 'F dan H duduk saling berhadapan di sisi panjang meja',
          optionAnalysis:
            'Benar. Posisi kursi adalah B=A, T=G, N1=D, N2=F, S1=K, S2=H; maka F(N2) dan H(S2) duduk tepat berhadapan.',
        },
        {
          key: 'B',
          text: 'K duduk tepat di sebelah kanan G',
          optionAnalysis: 'Salah. Karena G di ujung Timur menghadap Barat, sebelah kanan G adalah N2 (ditempati F).',
        },
        {
          key: 'C',
          text: 'D dan H duduk di sisi panjang yang sama',
          optionAnalysis: 'Salah. D duduk di sisi Utara (N1), sedangkan H duduk di sisi Selatan (S2).',
        },
        {
          key: 'D',
          text: 'K duduk tepat di sebelah kiri A',
          optionAnalysis: 'Salah. Sebelah kiri A (menghadap Timur) adalah sisi Utara N1 (D), sedangkan K di sisi Selatan S1 (sebelah kanan A).',
        },
        {
          key: 'E',
          text: 'F duduk berhadapan langsung dengan K',
          optionAnalysis: 'Salah. K duduk di S1 berhadapan langsung dengan D(N1).',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Perhatikan arah hadap masing-masing ujung meja:\n1. $A$ di ujung Barat ($B$) menghadap ke **Timur**: sebelah kirinya adalah sisi Utara ($N_1$) dan sebelah kanannya adalah sisi Selatan ($S_1$). Karena D tepat di kiri A $\\Rightarrow N_1 = D$.\n2. $G$ di ujung Timur ($T$) menghadap ke **Barat**: sebelah kanannya adalah sisi Utara ($N_2$) dan sebelah kirinya adalah sisi Selatan ($S_2$). Karena F tepat di kanan G $\\Rightarrow N_2 = F$.\n3. Kursi tersisa adalah $S_1$ dan $S_2$ untuk H dan K. Karena H tidak berhadapan langsung dengan $D(N_1)$, maka $H \\ne S_1$, sehingga **$S_2 = H$** dan **$S_1 = K$**.\n\nDengan demikian $F(N_2)$ dan $H(S_2)$ sama-sama berada di belahan Timur sisi panjang dan duduk saling berhadapan.',
        trapWarning:
          'Orang yang duduk di ujung Barat (menghadap Timur) dan ujung Timur (menghadap Barat) memiliki sisi Utara di arah berlawanan: Utara adalah kiri bagi penghadap Timur, tetapi kanan bagi penghadap Barat!',
      },
    },
    {
      id: 'TIU-V03-HOTS-07',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks Eliminasi 3 Atribut (5x3 Logic Grid)',
      stem: 'Lima CPNS—Adi, Bela, Ciko, Dina, dan Eka—ditempatkan pada $5$ divisi berbeda (Keuangan, Hukum, IT, Humas, SDM) di $5$ kota berbeda (Medan, Bandung, Surabaya, Makassar, Jayapura). Diketahui: (1) Pegawai divisi IT ditempatkan di Bandung; (2) Bela bertugas di divisi Hukum, tetapi tidak ditempatkan di Surabaya maupun Makassar; (3) Eka ditempatkan di Makassar, namun bukan dari divisi Keuangan maupun Humas; (4) Pegawai divisi Keuangan ditempatkan di Jayapura, sedangkan Dina bertugas di divisi Humas; (5) Ciko tidak ditempatkan di Bandung, sedangkan Adi ditempatkan di Pulau Jawa. Divisi tempat Eka bertugas dan kota penempatan Ciko berturut-turut adalah ....',
      options: [
        {
          key: 'A',
          text: 'SDM dan Bandung',
          optionAnalysis: 'Salah. Ciko tidak ditempatkan di Bandung (Bandung adalah Adi).',
        },
        {
          key: 'B',
          text: 'Hukum dan Jayapura',
          optionAnalysis: 'Salah. Divisi Hukum dipegang oleh Bela di Medan.',
        },
        {
          key: 'C',
          text: 'SDM dan Jayapura',
          optionAnalysis:
            'Benar. Pemetaan lengkap: Adi (IT–Bandung), Bela (Hukum–Medan), Ciko (Keuangan–Jayapura), Dina (Humas–Surabaya), Eka (SDM–Makassar).',
        },
        {
          key: 'D',
          text: 'Keuangan dan Makassar',
          optionAnalysis: 'Salah. Syarat (3) melarang Eka di Keuangan, dan syarat (4) mengunci Keuangan di Jayapura.',
        },
        {
          key: 'E',
          text: 'IT dan Medan',
          optionAnalysis: 'Salah. Divisi IT ditempatkan di Bandung (syarat 1).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Susun matriks pencocokan $5 \\times 3$ (Orang – Divisi – Kota):\n1. Pasangan terkunci dari syarat (1) dan (4): **IT–Bandung**, **Keuangan–Jayapura**, dan **Dina = Humas**.\n2. Dari syarat (2): **Bela = Hukum**. Kota untuk Hukum tidak mungkin Bandung (IT), Jayapura (Keuangan), Surabaya, maupun Makassar $\\Rightarrow$ **Bela = Hukum = Medan**.\n3. Dari syarat (3): **Eka = Makassar**. Karena Hukum (Bela), Humas (Dina), IT (Bandung), dan Keuangan (Jayapura) bukan di Makassar, satu-satunya divisi tersisa adalah **SDM** $\\Rightarrow$ **Eka = SDM = Makassar**.\n4. Kota tersisa untuk **Dina (Humas)** hanyalah **Surabaya**.\n5. Tersisa pasangan **IT–Bandung** dan **Keuangan–Jayapura** untuk Adi dan Ciko. Karena Ciko $\\ne$ Bandung (dan Adi di Pulau Jawa = Bandung), maka **Adi = IT = Bandung** dan **Ciko = Keuangan = Jayapura**.',
        fastTrick:
          'Langsung eliminasi kota yang sudah terikat ke divisi tetap (Bandung = IT, Jayapura = Keuangan). Sisa kota bebas langsung mengunci Bela = Medan dan Eka = SDM.',
      },
    },
    {
      id: 'TIU-V03-HOTS-08',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penjadwalan Prasyarat DAG & Jarak Eksak',
      stem: 'Enam modul pelatihan—M1, M2, M3, M4, M5, dan M6—dijadwalkan tepat satu modul per hari dari Senin hingga Sabtu. Modul M2 harus dilaksanakan tepat $2$ hari setelah M1. Modul M4 harus dilaksanakan lebih awal daripada M3, tetapi lebih lambat daripada M5. Modul M6 dijadwalkan pada hari Jumat dan modul M3 dijadwalkan pada hari Sabtu. Jika M5 tidak dilaksanakan pada hari Senin, modul apa sajakah yang dilaksanakan pada hari Selasa dan Kamis berturut-turut?',
      options: [
        {
          key: 'A',
          text: 'M1 dan M2',
          optionAnalysis: 'Salah. Jika M1 di Selasa dan M2 di Kamis, maka M5 terpaksa mengisi hari Senin (melanggar syarat).',
        },
        {
          key: 'B',
          text: 'M5 dan M4',
          optionAnalysis:
            'Benar. Jadwal Senin–Sabtu adalah M1, M5, M2, M4, M6, M3, sehingga Selasa = M5 dan Kamis = M4.',
        },
        {
          key: 'C',
          text: 'M4 dan M5',
          optionAnalysis: 'Salah. M4 harus dilaksanakan setelah M5 ($M5 < M4 < M3$).',
        },
        {
          key: 'D',
          text: 'M5 dan M2',
          optionAnalysis: 'Salah. Jarak M1 ke M2 harus 2 hari; tidak ada slot Senin–Rabu jika M2 di Kamis dan M5 di Selasa.',
        },
        {
          key: 'E',
          text: 'M1 dan M4',
          optionAnalysis: 'Salah. M1 dilaksanakan pada hari Senin.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Representasikan Senin hingga Sabtu sebagai hari $1$ sampai $6$:\n1. Jangkar tetap: $M6 = 5$ (Jumat) dan $M3 = 6$ (Sabtu).\n2. Tersisa hari $\\{1, 2, 3, 4\\}$ untuk $\\{M1, M2, M4, M5\\}$.\n3. Karena $M2 = M1 + 2$, pasangan $(M1, M2)$ pada $\\{1, 2, 3, 4\\}$ hanya memiliki dua kemungkinan:\n   - **Cabang 1:** $(M1, M2) = (2, 4)$. Tersisa hari $1$ dan $3$ untuk $M5 < M4$, sehingga $M5 = 1$ (Senin) — **gagal** karena syarat melarang M5 di hari Senin.\n   - **Cabang 2:** $(M1, M2) = (1, 3)$. Tersisa hari $2$ dan $4$ untuk $M5 < M4$, sehingga **$M5 = 2$ (Selasa)** dan **$M4 = 4$ (Kamis)** — **sah**!\n\nMaka jadwal hari Selasa adalah **M5** dan hari Kamis adalah **M4**.',
        fastTrick:
          'Uji langsung 2 posisi $(M1, M2)$ yang muat di Senin–Kamis: $(1,3)$ atau $(2,4)$. Karena $M5$ tidak boleh di Senin, $M1$ harus mengambil Senin sehingga $(M1, M2) = (1, 3)$ dan $(M5, M4) = (2, 4)$.',
      },
    },
    {
      id: 'TIU-V03-HOTS-09',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Jadwal Shift Piket Berulang dengan Cooldown',
      stem: 'Empat petugas keamanan—Arif, Bagas, Candra, dan Dedi—menjaga pos selama $7$ hari (Senin hingga Minggu) dengan tepat $1$ petugas per hari. Setiap petugas mendapat jadwal minimal $1$ hari dan maksimal $2$ hari dalam seminggu, serta tidak ada petugas yang boleh bertugas $2$ hari berturut-turut. Arif hanya berjaga pada hari Senin dan Kamis. Candra berjaga tepat $1$ hari, yaitu satu hari setelah jadwal kedua Arif. Jika Dedi bertugas pada hari Minggu dan tidak bertugas pada hari Selasa, siapakah yang bertugas pada hari Rabu dan Sabtu berturut-turut?',
      options: [
        {
          key: 'A',
          text: 'Bagas dan Dedi',
          optionAnalysis: 'Salah. Jika Dedi di hari Sabtu, Dedi bertugas di Sabtu dan Minggu berturut-turut (melanggar aturan jeda).',
        },
        {
          key: 'B',
          text: 'Dedi dan Bagas',
          optionAnalysis:
            'Benar. Jadwal Senin–Minggu adalah Arif, Bagas, Dedi, Arif, Candra, Bagas, Dedi, sehingga Rabu = Dedi dan Sabtu = Bagas.',
        },
        {
          key: 'C',
          text: 'Bagas dan Candra',
          optionAnalysis: 'Salah. Candra hanya berjaga 1 hari, yaitu pada hari Jumat.',
        },
        {
          key: 'D',
          text: 'Dedi dan Candra',
          optionAnalysis: 'Salah. Jumat diisi oleh Candra, sedangkan Sabtu harus diisi oleh Bagas.',
        },
        {
          key: 'E',
          text: 'Arif dan Bagas',
          optionAnalysis: 'Salah. Arif hanya berjaga pada hari Senin dan Kamis.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Isi kerangka 7 hari $(1=\\text{Sen}, \\ 2=\\text{Sel}, \\ 3=\\text{Rab}, \\ 4=\\text{Kam}, \\ 5=\\text{Jum}, \\ 6=\\text{Sab}, \\ 7=\\text{Min})$:\n1. Arif hanya di Senin dan Kamis: $1 = \\text{Arif}$, $4 = \\text{Arif}$ (kuota Arif selesai).\n2. Candra tepat 1 hari setelah jadwal kedua Arif: $5 = \\text{Candra}$ (kuota Candra selesai).\n3. Tersisa $3$ slot kosong: **Selasa ($2$), Rabu ($3$), dan Sabtu ($6$)**, karena Minggu ($7$) sudah diisi oleh **Dedi**.\n4. Karena sisa $3$ slot itu hanya boleh diisi oleh Bagas dan Dedi (masing-masing maksimal $2$ hari total), maka dari $3$ slot sisa tersebut, Bagas wajib mengisi $2$ slot dan Dedi wajib mengisi $1$ slot lagi.\n5. Dedi tidak bertugas di Selasa ($2$) dan tidak boleh di Sabtu ($6$) karena bersebelahan dengan Minggu ($7$). Maka satu-satunya slot sah untuk Dedi adalah **Rabu ($3$)**.\n6. Dua slot tersisa (**Selasa dan Sabtu**) diisi oleh **Bagas** (juga memenuhi aturan tidak berturut-turut).\n\nJadi petugas hari Rabu dan Sabtu berturut-turut adalah **Dedi dan Bagas**.',
        fastTrick:
          'Sisa hari kosong tinggal Selasa, Rabu, Sabtu. Karena Dedi sudah jaga di Minggu, Dedi otomatis terlarang di Sabtu (bersebelahan) dan Selasa (syarat soal), sehingga Dedi wajib di Rabu dan Bagas wajib di Selasa & Sabtu.',
      },
    },
    {
      id: 'TIU-V03-HOTS-10',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Seleksi Tim dengan Bikondisional & Kontraposisi',
      stem: 'Dari $7$ pegawai—tiga analis ($A_1, A_2, A_3$) dan empat programmer ($P_1, P_2, P_3, P_4$)—akan dipilih tepat $4$ orang untuk tim proyek khusus dengan syarat: (1) $A_1$ dan $P_1$ harus dipilih bersama atau tidak dipilih sama sekali ($A_1 \\iff P_1$); (2) Jika $A_2$ dipilih, maka $P_2$ tidak boleh dipilih; (3) Jika $P_2$ dipilih, maka $P_3$ tidak boleh dipilih; (4) $A_1$ dan $A_3$ tidak boleh dipilih bersamaan. Jika $P_2$ dipastikan masuk dalam tim, siapa sajakah keempat anggota tim yang PASTI terbentuk?',
      options: [
        {
          key: 'A',
          text: '$A_1, P_1, P_2, \\text{ dan } P_4$',
          optionAnalysis:
            'Benar. $P_2$ menggugurkan $A_2$ dan $P_3$; dari sisa 4 kandidat $\\{A_1, P_1, A_3, P_4\\}$ butuh 3 orang, dan syarat (1) serta (4) memaksa $A_3$ gugur sehingga terpilih $A_1, P_1, P_2, P_4$.',
        },
        {
          key: 'B',
          text: '$A_3, P_1, P_2, \\text{ dan } P_4$',
          optionAnalysis: 'Salah. Syarat (1) melarang $P_1$ dipilih tanpa $A_1$.',
        },
        {
          key: 'C',
          text: '$A_1, A_3, P_2, \\text{ dan } P_4$',
          optionAnalysis: 'Salah. Melanggar syarat (1) ($A_1$ tanpa $P_1$) dan syarat (4) ($A_1$ bersama $A_3$).',
        },
        {
          key: 'D',
          text: '$A_1, P_1, P_2, \\text{ dan } P_3$',
          optionAnalysis: 'Salah. Melanggar syarat (3) karena $P_2$ dan $P_3$ tidak boleh bersama.',
        },
        {
          key: 'E',
          text: '$A_2, P_1, P_2, \\text{ dan } P_4$',
          optionAnalysis: 'Salah. Melanggar syarat (2) karena $A_2$ dan $P_2$ tidak boleh bersama.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Terapkan implikasi dan kontraposisi dari premis awal **$P_2$ dipilih**:\n1. Dari kontraposisi syarat (2): $P_2 \\Rightarrow \\neg A_2$ ($A_2$ gugur).\n2. Dari syarat (3): $P_2 \\Rightarrow \\neg P_3$ ($P_3$ gugur).\n3. Karena dibutuhkan $4$ orang dan $P_2$ sudah terpilih, kita perlu memilih $3$ orang lagi dari $4$ kandidat tersisa: $\\{A_1, P_1, A_3, P_4\\}$ (berarti tepat $1$ orang dari keempatnya harus gugur).\n4. Jika $A_1$ yang digugurkan, maka oleh syarat (1) $P_1$ juga wajib gugur, sehingga tersisa hanya $\\{A_3, P_4\\}$ ($2$ orang, tidak cukup untuk mengisi $3$ kursi!). Oleh karena itu, **$A_1$ dan $P_1$ wajib dipilih bersama**.\n5. Karena $A_1$ terpilih, syarat (4) memaksa **$A_3$ gugur**, sehingga slot terakhir wajib diisi oleh **$P_4$**.\n\nAnggota tim yang pasti terbentuk adalah **$A_1, P_1, P_2, \\text{ dan } P_4$**.',
        fastTrick:
          'Begitu $P_2$ masuk, $A_2$ dan $P_3$ tereliminasi, menyisakan 4 kandidat untuk 3 kursi. Karena $(A_1, P_1)$ adalah paket kembar 2 orang dan tidak boleh bersama $A_3$, maka $A_3$ harus dibuang dan paket $(A_1, P_1) + P_4$ langsung masuk.',
      },
    },
    {
      id: 'TIU-V03-HOTS-11',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Alokasi Kamar Berkapasitas & Konflik (Graph Coloring)',
      stem: 'Enam peserta pelatihan—F, G, H, I, J, dan K—ditempatkan ke dalam $3$ kamar yang masing-masing berkapasitas tepat $2$ orang: Mawar, Melati, dan Anggrek. Syarat penempatannya adalah: (1) F dan G tidak mau sekamar; (2) H harus sekamar dengan I; (3) J ditempatkan di kamar Anggrek; (4) F dan K tidak boleh ditempatkan di kamar Mawar; (5) G tidak mau sekamar dengan J. Siapakah yang menempati kamar Melati dan siapakah teman sekamar J?',
      options: [
        {
          key: 'A',
          text: 'Kamar Melati ditempati F dan K; teman sekamar J adalah G',
          optionAnalysis: 'Salah. Syarat (5) melarang G sekamar dengan J di Anggrek.',
        },
        {
          key: 'B',
          text: 'Kamar Melati ditempati G dan K; teman sekamar J adalah F',
          optionAnalysis:
            'Benar. Mawar = {H, I}, Melati = {G, K}, Anggrek = {F, J}; semua syarat terpenuhi secara tunggal.',
        },
        {
          key: 'C',
          text: 'Kamar Melati ditempati H dan I; teman sekamar J adalah K',
          optionAnalysis: 'Salah. Jika Melati = {H, I}, maka Mawar hanya dapat diisi G seorang diri karena F dan K dilarang di Mawar.',
        },
        {
          key: 'D',
          text: 'Kamar Melati ditempati F dan G; teman sekamar J adalah K',
          optionAnalysis: 'Salah. Syarat (1) melarang F dan G sekamar.',
        },
        {
          key: 'E',
          text: 'Kamar Melati ditempati G dan K; teman sekamar J adalah H',
          optionAnalysis: 'Salah. H dan I berpasangan sehingga tidak bisa masuk ke Anggrek yang sudah ditempati J.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Gunakan metode kapasitas dan eliminasi kamar:\n1. Kamar Anggrek sudah berisi $J$, sehingga hanya tersisa $1$ tempat. Karena pasangan terikat $\\{H, I\\}$ membutuhkan $2$ tempat di kamar yang sama, $\\{H, I\\}$ tidak bisa masuk Anggrek.\n2. Periksa kamar Mawar (kapasitas $2$): J sudah di Anggrek, sedangkan F dan K dilarang masuk Mawar. Jadi penghuni yang mungkin masuk Mawar hanya $\\{G, H, I\\}$. Karena H dan I tidak boleh dipisah, pasangan yang mengisi Mawar wajib **$Mawar = \\{H, I\\}$**!\n3. Tersisa kamar Melati ($2$ tempat) dan $1$ tempat di Anggrek untuk $\\{F, G, K\\}$.\n4. Karena G menolak sekamar dengan $J$ (Anggrek), maka **G masuk ke Melati**.\n5. Karena F menolak sekamar dengan G (Melati), maka **F masuk ke Anggrek** menjadi teman sekamar J.\n6. Peserta terakhir **K masuk ke Melati** bersama G.\n\nJadi kamar Melati ditempati oleh **G dan K**, dan teman sekamar J adalah **F**.',
        fastTrick:
          'Lihat kamar Mawar yang paling banyak larangannya: F, K, J tertutup dari Mawar, memaksa pasangan kembar {H, I} mengisi Mawar secara otomatis.',
      },
    },
    {
      id: 'TIU-V03-HOTS-12',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Optimasi Rute Kunjungan Multi-Titik Berarah',
      stem: 'Seorang kurir logistik harus mengantarkan paket dari Gudang Pusat (G) ke seluruh $5$ kantor cabang—P, Q, R, S, dan T—masing-masing tepat satu kali, lalu mengakhiri pengantaran di cabang T. Jalur satu arah yang tersedia beserta jaraknya adalah: G ke P ($4\\text{ km}$) atau Q ($6\\text{ km}$); P ke R ($3\\text{ km}$) atau S ($5\\text{ km}$); Q ke S ($2\\text{ km}$) atau T ($4\\text{ km}$); R ke Q ($3\\text{ km}$) atau T ($6\\text{ km}$); S ke R ($2\\text{ km}$) atau T ($5\\text{ km}$); serta T ke P ($4\\text{ km}$) atau Q ($3\\text{ km}$). Rute terpendek yang dapat ditempuh kurir beserta total jaraknya adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\text{G} \\to \\text{P} \\to \\text{R} \\to \\text{Q} \\to \\text{S} \\to \\text{T}$ ($17\\text{ km}$)',
          optionAnalysis:
            'Benar. Melintasi seluruh 5 cabang tepat satu kali, berakhir di T, dengan total jarak $4 + 3 + 3 + 2 + 5 = 17\\text{ km}$.',
        },
        {
          key: 'B',
          text: '$\\text{G} \\to \\text{P} \\to \\text{S} \\to \\text{R} \\to \\text{Q} \\to \\text{T}$ ($18\\text{ km}$)',
          optionAnalysis: 'Salah. Rute ini valid ($4 + 5 + 2 + 3 + 4 = 18\\text{ km}$), tetapi $1\\text{ km}$ lebih jauh daripada opsi A.',
        },
        {
          key: 'C',
          text: '$\\text{G} \\to \\text{P} \\to \\text{R} \\to \\text{T} \\to \\text{Q} \\to \\text{S}$ ($18\\text{ km}$)',
          optionAnalysis: 'Salah. Tidak berakhir di cabang T sebagaimana diwajibkan soal.',
        },
        {
          key: 'D',
          text: '$\\text{G} \\to \\text{Q} \\to \\text{S} \\to \\text{R} \\to \\text{T} \\to \\text{P}$ ($20\\text{ km}$)',
          optionAnalysis: 'Salah. Tidak berakhir di T dan jaraknya $20\\text{ km}$.',
        },
        {
          key: 'E',
          text: '$\\text{G} \\to \\text{Q} \\to \\text{S} \\to \\text{T} \\to \\text{P} \\to \\text{R}$ ($20\\text{ km}$)',
          optionAnalysis: 'Salah. Tidak berakhir di cabang T.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Telusuri seluruh lintasan berarah dari G yang mengunjungi seluruh $\\{P, Q, R, S, T\\}$ dan **berakhir di T**:\n1. Jika berangkat melalui $G \\to Q$: satu-satunya jalan masuk ke cabang P adalah dari $T$ ($T \\to P$). Namun karena T adalah titik tujuan akhir, T tidak dapat digunakan sebagai batu loncatan sebelum mengunjungi P. Jadi seluruh rute dari $G \\to Q$ yang berakhir di T **gagal** mengunjungi P.\n2. Maka kurir wajib memulai dari $G \\to P$ ($4\\text{ km}$), dengan dua cabang valid menuju T terakhir:\n   - **Rute 1:** $G \\xrightarrow{4} P \\xrightarrow{3} R \\xrightarrow{3} Q \\xrightarrow{2} S \\xrightarrow{5} T = 17\\text{ km}$.\n     *(Catatan: dari R tidak bisa langsung ke T karena Q dan S belum dikunjungi)*.\n   - **Rute 2:** $G \\xrightarrow{4} P \\xrightarrow{5} S \\xrightarrow{2} R \\xrightarrow{3} Q \\xrightarrow{4} T = 18\\text{ km}$.\n\nRute terpendek adalah **$G \\to P \\to R \\to Q \\to S \\to T$** dengan total jarak **$17\\text{ km}$**.',
        fastTrick:
          'Periksa syarat akhir "berakhir di T": karena jalan menuju P hanya ada dari G dan T, P wajib dikunjungi tepat setelah G ($G \\to P$), langsung memangkas separuh pohon pencarian.',
      },
    },
    {
      id: 'TIU-V03-HOTS-13',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Analisis Ketidakpastian & Pernyataan Penentu Tunggal',
      stem: 'Enam peserta wawancara—U, V, W, X, Y, dan Z—dipanggil secara berurutan dari urutan ke-$1$ hingga ke-$6$. Diketahui: (1) V dipanggil tepat sebelum W; (2) X dipanggil lebih awal daripada Y, tetapi lebih lambat daripada Z; (3) U dipanggil pada urutan ke-$4$. Pernyataan tambahan manakah yang **CUKUP** untuk menentukan urutan seluruh keenam peserta secara tunggal?',
      options: [
        {
          key: 'A',
          text: 'X dipanggil setelah U',
          optionAnalysis:
            'Salah. Masih menyisakan dua urutan yang sah, yakni (V, W, Z, U, X, Y) dan (Z, V, W, U, X, Y).',
        },
        {
          key: 'B',
          text: 'Y dipanggil pada urutan terakhir',
          optionAnalysis:
            'Salah. Masih menyisakan dua urutan yang sah, yakni (V, W, Z, U, X, Y) dan (Z, V, W, U, X, Y).',
        },
        {
          key: 'C',
          text: 'Z dipanggil pada urutan pertama',
          optionAnalysis:
            'Salah. Masih menyisakan dua urutan yang sah, yakni (Z, V, W, U, X, Y) dan (Z, X, Y, U, V, W).',
        },
        {
          key: 'D',
          text: 'W dipanggil setelah Z',
          optionAnalysis:
            'Salah. Masih menyisakan dua urutan yang sah, yakni (Z, V, W, U, X, Y) dan (Z, X, Y, U, V, W).',
        },
        {
          key: 'E',
          text: 'W dipanggil sebelum Z',
          optionAnalysis:
            'Benar. Dari tiga skenario yang sah, hanya (V, W, Z, U, X, Y) yang menempatkan W lebih awal daripada Z.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Petakan seluruh skenario yang memenuhi kondisi dasar ($U = 4$, blok berurutan $[VW]$, serta urutan relatif $Z < X < Y$):\nKarena $U = 4$, slot yang tersedia terbagi menjadi $\\{1, 2, 3\\}$ dan $\\{5, 6\\}$, sehingga blok $[VW]$ hanya memiliki $3$ kemungkinan posisi:\n- **Skenario 1** ($[VW]$ di $1,2$): $\\mathbf{V, W, Z, U, X, Y}$\n- **Skenario 2** ($[VW]$ di $2,3$): $\\mathbf{Z, V, W, U, X, Y}$\n- **Skenario 3** ($[VW]$ di $5,6$): $\\mathbf{Z, X, Y, U, V, W}$\n\nUji kelima pernyataan tambahan terhadap ketiga skenario:\n- Opsi A ($X > U$) benar pada Skenario 1 dan 2 (belum tunggal).\n- Opsi B ($Y = 6$) benar pada Skenario 1 dan 2 (belum tunggal).\n- Opsi C ($Z = 1$) benar pada Skenario 2 dan 3 (belum tunggal).\n- Opsi D ($W > Z$) benar pada Skenario 2 dan 3 (belum tunggal).\n- Opsi E ($W < Z$) **hanya benar pada Skenario 1**, sehingga mengunci seluruh urutan secara tunggal!',
        fastTrick:
          'Daftar semua posisi blok terikat $[VW]$ di sekitar jangkar $U=4$ ($12, 23, 56$), lalu cari opsi yang hanya muncul di tepat $1$ dari $3$ skenario tersebut.',
      },
    },
    {
      id: 'TIU-V03-HOTS-14',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Transformasi Urutan Setelah Pertukaran Beruntun',
      stem: 'Lima berkas proyek—A, B, C, D, dan E—disusun dalam rak berurutan dari tingkat $1$ (paling bawah) hingga tingkat $5$ (paling atas). Pada kondisi awal: berkas A tepat satu tingkat di atas B; berkas C tidak berada di tingkat $1$ maupun tingkat $5$; berkas D berada di tingkat paling atas; berkas E tepat di bawah C; dan berkas B berada di tingkat yang lebih rendah daripada E. Selanjutnya dilakukan dua pertukaran posisi berurutan: pertama, berkas A ditukar posisinya dengan berkas C; kedua, berkas D ditukar posisinya dengan berkas yang saat itu berada tepat di atas berkas B. Setelah kedua pertukaran selesai, berkas apakah yang berada di tingkat $2$ dan tingkat $5$ berturut-turut?',
      options: [
        {
          key: 'A',
          text: 'C dan D',
          optionAnalysis: 'Salah. Itu adalah posisi tingkat 2 dan 5 setelah pertukaran pertama, sebelum pertukaran kedua dilakukan.',
        },
        {
          key: 'B',
          text: 'D dan C',
          optionAnalysis:
            'Benar. Awal: (1:B, 2:A, 3:E, 4:C, 5:D) -> Tukar 1 (A<->C): (1:B, 2:C, 3:E, 4:A, 5:D) -> Tukar 2 (D<->C): (1:B, 2:D, 3:E, 4:A, 5:C).',
        },
        {
          key: 'C',
          text: 'A dan C',
          optionAnalysis: 'Salah. Berkas A berada di tingkat 4 setelah pertukaran pertama dan tidak terlibat di pertukaran kedua.',
        },
        {
          key: 'D',
          text: 'D dan A',
          optionAnalysis: 'Salah. Yang ditukar dengan D adalah berkas di atas B (yakni C di tingkat 2), bukan A.',
        },
        {
          key: 'E',
          text: 'E dan C',
          optionAnalysis: 'Salah. Berkas E tetap berada di tingkat 3 selama kedua pertukaran berlangsung.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Tentukan susunan awal tingkat $1$ sampai $5$ terlebih dahulu:\n1. Jangkar: $5 = D$.\n2. Dua blok berurutan naik: $[B, A]$ dan $[E, C]$ harus mengisi $\\{1, 2, 3, 4\\}$.\n3. Karena $B < E$, maka blok $[B, A]$ wajib berada di bawah $[E, C]$, sehingga kondisi awal terkunci: **$1:B, \\ 2:A, \\ 3:E, \\ 4:C, \\ 5:D$** (cek: $C = 4$ bukan di $1$ atau $5$, sah).\n\nEksekusi pertukaran secara bertahap (*stateful*):\n- **Pertukaran 1 ($A \\leftrightarrow C$):**\n  Susunan menjadi **$1:B, \\ 2:C, \\ 3:E, \\ 4:A, \\ 5:D$**.\n- **Pertukaran 2 ($D \\leftrightarrow$ berkas tepat di atas $B$ saat itu):**\n  Saat itu, berkas yang berada tepat di atas $B(1)$ adalah **$C(2)$**. Tukar $D(5)$ dengan $C(2)$:\n  Susunan akhir menjadi **$1:B, \\ 2:D, \\ 3:E, \\ 4:A, \\ 5:C$**.\n\nJadi berkas di tingkat $2$ adalah **D** dan di tingkat $5$ adalah **C**.',
        trapWarning:
          'Jangan merujuk posisi awal saat melakukan pertukaran kedua! Frasa "yang **saat itu** berada tepat di atas B" merujuk pada keadaan setelah pertukaran pertama (C, bukan A).',
      },
    },
    {
      id: 'TIU-V03-HOTS-15',
      moduleId: 'TIU-V03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Optimasi Anggaran dengan Syarat Kompatibilitas',
      stem: 'Sebuah instansi akan membeli tepat $3$ modul aplikasi dengan total anggaran tepat **Rp15 juta** dari $6$ pilihan berikut: P (Rp4 juta), Q (Rp5 juta), R (Rp6 juta), S (Rp7 juta), T (Rp3 juta), dan U (Rp2 juta). Syarat kompatibilitas sistemnya adalah: (1) Jika modul P dibeli, maka modul T juga harus dibeli; (2) Modul Q dan modul S tidak boleh dibeli bersamaan; (3) Jika modul S dibeli, maka modul R juga harus dibeli. Kombinasi $3$ modul manakah yang memenuhi anggaran dan seluruh syarat tersebut?',
      options: [
        {
          key: 'A',
          text: 'P, Q, dan R',
          optionAnalysis: 'Salah. Total harga Rp15 juta, tetapi melanggar syarat (1) karena membeli P tanpa T.',
        },
        {
          key: 'B',
          text: 'Q, S, dan T',
          optionAnalysis: 'Salah. Total harga Rp15 juta, tetapi melanggar syarat (2) dan (3).',
        },
        {
          key: 'C',
          text: 'R, S, dan U',
          optionAnalysis:
            'Benar. Total harga $6 + 7 + 2 = 15$ juta; tidak membeli P, Q, maupun T, dan membeli S bersama R sehingga semua syarat terpenuhi.',
        },
        {
          key: 'D',
          text: 'P, S, dan U',
          optionAnalysis: 'Salah. Total harganya hanya $4 + 7 + 2 = 13$ juta dan melanggar syarat (1) serta (3).',
        },
        {
          key: 'E',
          text: 'Q, R, dan T',
          optionAnalysis: 'Salah. Total harganya hanya $5 + 6 + 3 = 14$ juta.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Langkah 1 — Cari seluruh kombinasi $3$ modul dari harga $\\{2, 3, 4, 5, 6, 7\\}$ yang berjumlah tepat $15$:\n- Menggunakan $7$ ($S$): butuh dua angka berjumlah $8$, yakni $(6, 2) \\Rightarrow \\{R, S, U\\}$ dan $(5, 3) \\Rightarrow \\{Q, S, T\\}$.\n- Tanpa $7$ ($S$): jumlah maksimal 3 bilangan terbesar adalah $6 + 5 + 4 = 15 \\Rightarrow \\{P, Q, R\\}$.\nJadi hanya ada **3 kandidat kombinasi**: $\\{P, Q, R\\}$, $\\{Q, S, T\\}$, dan $\\{R, S, U\\}$.\n\nLangkah 2 — Saring dengan syarat kompatibilitas:\n- $\\{P, Q, R\\}$ gugur oleh syarat (1) karena $P$ dibeli tanpa $T$.\n- $\\{Q, S, T\\}$ gugur oleh syarat (2) ($Q$ bersama $S$) dan syarat (3) ($S$ tanpa $R$).\n- **$\\{R, S, U\\}$** memenuhi syarat (1) (tidak ada $P$), syarat (2) (tidak ada $Q$), dan syarat (3) ($S$ bersama $R$).\n\nJadi kombinasi yang valid adalah **R, S, dan U**.',
        fastTrick:
          'Hitung dulu penjumlahan tiap opsi untuk mencoret yang bukan $15$ juta (D dan E langsung gugur), lalu uji 3 syarat logika pada 3 opsi tersisa.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-V03-01',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Apa prinsip "Anchor-First" dalam mengerjakan soal Penalaran Analitis?',
      back: 'Selalu masukkan syarat yang paling pasti/terkunci posisinya terlebih dahulu (posisi bernomor tetap atau di ujung), baru blok terikat, lalu syarat negatif.',
      memoryHook: 'Kunci jangkar absolut -> gabung blok -> saring larangan.',
    },
    {
      id: 'FC-TIU-V03-02',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Bagaimana arah "sebelah kanan" dan "sebelah kiri" pada meja bundar saat peserta menghadap ke pusat meja?',
      back: 'Sebelah kanan = berlawanan arah jarum jam (CCW); sebelah kiri = searah jarum jam (CW).',
      memoryHook: 'Bayangkan duduk di jam 6 menghadap ke tengah: kananmu di jam 4 (mundur), kirimu di jam 8 (maju).',
    },
    {
      id: 'FC-TIU-V03-03',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Pada meja bundar berjumlah $n$ kursi genap, bagaimana menentukan pasangan yang duduk saling berhadapan?',
      back: 'Tambahkan $\\frac{n}{2}$ dari nomor kursinya (selisih $3$ langkah pada 6 kursi, atau $4$ langkah pada 8 kursi).',
      memoryHook: 'Setengah putaran = $\\frac{n}{2}$ kursi.',
    },
    {
      id: 'FC-TIU-V03-04',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Apa perbedaan krusial antara "A di antara B dan C" dengan "A tepat di antara B dan C"?',
      back: '"Di antara" tidak mewajibkan B–A–C bersebelahan (boleh ada selang orang lain), sedangkan "tepat di antara" mengunci B, A, C menempel berurutan.',
      memoryHook: 'Tanpa kata "tepat", boleh ada penyusup di tengah!',
    },
    {
      id: 'FC-TIU-V03-05',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Pada dua baris duduk yang saling berhadapan (Utara menghadap Selatan, Selatan menghadap Utara), bagaimana arah kanannya?',
      back: 'Arah kanannya saling berlawanan: bagi penghadap Utara, kanan = Timur; bagi penghadap Selatan, kanan = Barat.',
      memoryHook: 'Berhadapan = kanan dan kiri terbalik arah mata anginnya.',
    },
    {
      id: 'FC-TIU-V03-06',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Apa arti logis dari kalimat syarat seleksi "$A$ dipilih hanya jika $B$ dipilih"?',
      back: 'Implikasi $A \\Rightarrow B$ (dengan kontraposisi $\\neg B \\Rightarrow \\neg A$), bukan $B \\Rightarrow A$.',
      memoryHook: '"Hanya jika B" = B adalah syarat perlu (di ujung kanan panah).',
    },
    {
      id: 'FC-TIU-V03-07',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Apa arti syarat "$A$ dan $B$ tidak boleh dipilih bersamaan" pada pemilihan tim?',
      back: '$\\neg(A \\land B)$: boleh memilih $A$ saja, $B$ saja, atau **keduanya tidak dipilih** ($0$); yang dilarang hanya memilih keduanya sekaligus.',
      memoryHook: 'Maksimal 1 orang, boleh 0!',
    },
    {
      id: 'FC-TIU-V03-08',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Bagaimana teknik tercepat memecahkan soal pencocokan $\\ge 3$ atribut (Orang–Divisi–Kota)?',
      back: 'Buat tabel baris-kolom dan catat pasangan atribut tetap terlebih dahulu (misal IT = Bandung), lalu eliminasi kolom kota yang sudah terpakai.',
      memoryHook: 'Ikat pasangan tetap dulu, baru tempelkan nama orangnya.',
    },
    {
      id: 'FC-TIU-V03-09',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Apa jebakan tersering pada soal urutan dengan kalimat "$A$ lebih tinggi dari $B$" atau "$A$ di atas $B$"?',
      back: 'Menganggap $A$ **tepat** satu tingkat di atas $B$, padahal secara logis bisa berjarak $1, 2$, atau lebih tingkat.',
      memoryHook: 'Lebih tinggi $\\ne$ tepat di atas.',
    },
    {
      id: 'FC-TIU-V03-10',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Bagaimana strategi menyelesaikan soal "pernyataan tambahan manakah yang CUKUP untuk menentukan urutan secara tunggal"?',
      back: 'Daftar semua cabang skenario yang sah dari syarat awal (biasanya 2–4 skenario), lalu pilih opsi yang hanya benar di tepat $1$ skenario.',
      memoryHook: 'Tunggal = opsi hanya lolos di 1 cabang skenario.',
    },
    {
      id: 'FC-TIU-V03-11',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Pada soal pertukaran posisi beruntun (*swap*), apa kesalahan yang wajib dihindari pada langkah ke-2?',
      back: 'Jangan membaca posisi relatif dari susunan awal! Selalu perbarui diagram susunan setelah pertukaran ke-1 sebelum mengeksekusi pertukaran ke-2.',
      memoryHook: 'Satu swap = satu diagram baru (*stateful tracking*).',
    },
    {
      id: 'FC-TIU-V03-12',
      moduleId: 'TIU-V03',
      category: 'TIU',
      front: 'Bagaimana cara memangkas waktu saat mengerjakan soal optimasi kombinasi anggaran + syarat kompatibilitas?',
      back: 'Cari dulu seluruh kombinasi yang memenuhi syarat angka/anggaran (atau eliminasi opsi yang jumlahnya salah), baru saring dengan syarat logika.',
      memoryHook: 'Saring angka dulu -> baru saring logika.',
    },
  ],
};
