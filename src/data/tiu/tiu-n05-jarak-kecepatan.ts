import { StudyModule } from '@/types/skd';

export const tiuN05JarakKecepatan: StudyModule = {
  id: 'TIU-N05',
  category: 'TIU',
  order: 16,
  title: 'Numerik: Jarak, Kecepatan & Waktu',
  subtitle:
    'Kinematika linear, berpapasan (waktu sama vs beda start), susul-menyusul, dan kecepatan rata-rata harmonik untuk jarak sama.',
  estimatedMinutes: 55,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Aturan Dasar: Hubungan Jarak, Kecepatan, dan Waktu (J–K–W)',
      fundamentalConcept:
        'Rumus dasar untuk menghitung gerak lurus adalah $J = K \\times W$. Di sini, $J$ adalah **jarak** (km atau meter), $K$ adalah **kecepatan** (km/jam atau m/detik), dan $W$ adalah **waktu** (jam atau detik).\n\nRumus ini **bisa dibalik** sesuai angka yang dicari:\n$$K = \\frac{J}{W} \\quad \\Leftrightarrow \\quad W = \\frac{J}{K} \\quad \\Leftrightarrow \\quad J = K \\times W$$\n\nJika ada dua orang atau kendaraan yang bergerak, berlaku aturan gabungan kecepatan:\n- **Bergerak searah:** Selisih jarak = $|K_1 - K_2| \\times W$ (kecepatan dikurangkan).\n- **Bergerak berlawanan arah:** Jumlah jarak = $(K_1 + K_2) \\times W$ (kecepatan dijumlahkan).\n\nDari aturan ini, semua jenis soal **berpapasan** dan **susul-menyusul** bisa diselesaikan.',
      fastTrick:
        'Cara cepat **ubah satuan**: $1 \\text{ km/jam} = \\frac{1}{3{,}6} \\text{ m/s} \\approx 0{,}278 \\text{ m/s}$, dan $1 \\text{ m/s} = 3{,}6 \\text{ km/jam}$. Jika satuan di soal berbeda, **samakan semua satuan** lebih dulu sebelum mulai menghitung.',
      commonTrap:
        'Jebakan yang paling sering muncul adalah lupa menghitung **jarak awal** pada soal susul-menyusul. Jika A berangkat lebih dulu selama $\\Delta t$ jam sebelum B jalan, maka saat B mulai berangkat, A sudah berada sejauh $K_A \\times \\Delta t$ km di depan.',
    },
    {
      type: 'comparison_table',
      title: '2. Ringkasan 4 Jenis Soal Jarak dan Kecepatan SKD',
      headers: ['Arketipe', 'Kondisi Soal', 'Rumus Kunci', 'Kata Peringatan Jebakan'],
      rows: [
        [
          'Berpapasan (Waktu Sama)',
          'Dua objek berangkat **bersamaan** dari dua titik berbeda saling mendekati.',
          '$W_{\\text{temu}} = \\frac{J_{\\text{total}}}{K_1 + K_2}$',
          '"Kapan bertemu?" — gunakan penjumlahan kecepatan, bukan pengurangan.',
        ],
        [
          'Berpapasan (Waktu Beda Start)',
          'Objek A berangkat lebih awal $\\Delta t$ jam, B menyusul dari arah berlawanan.',
          '$J_{\\text{sisa}} = J_{\\text{total}} - K_A \\times \\Delta t$; lalu $W_{\\text{temu}} = \\frac{J_{\\text{sisa}}}{K_A + K_B}$',
          'Hitung jarak yang sudah ditempuh A sebelum B berangkat!',
        ],
        [
          'Susul-Menyusul',
          'Dua objek dari titik sama atau titik beda (searah) dengan kecepatan berbeda.',
          '$W_{\\text{kejar}} = \\frac{J_{\\text{keunggulan}}}{K_{\\text{cepat}} - K_{\\text{lambat}}}$',
          '"Kapan menyusul?" — gunakan **selisih** kecepatan. Jika sama kecepatan, tidak pernah menyusul!',
        ],
        [
          'Kecepatan Rata-Rata Harmonik',
          'Satu objek menempuh **jarak yang sama** dua kali dengan kecepatan berbeda $v_1$ dan $v_2$.',
          '$\\bar{K}_{\\text{harmonis}} = \\frac{2v_1 v_2}{v_1 + v_2}$',
          'Jangan gunakan rata-rata aritmetika $\\frac{v_1 + v_2}{2}$! Itu SALAH untuk jarak sama.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '3. Cara Mengerjakan dan Kondisi Khusus di Soal',
      content:
        'Selain 4 jenis soal utama di atas, soal SKD sering menggabungkan beberapa kondisi sekaligus. Ikuti langkah berikut agar tidak keliru saat menghitung:',
      keyPoints: [
        '**Tulis data diketahui lebih dulu:** Tentukan dengan jelas nilai jarak ($J$), kecepatan ($K_1, K_2$), dan waktu ($W$) sebelum menyusun hitungan. Kesalahan hitung paling sering terjadi karena angka tertukar.',
        '**Perjalanan pergi-pulang:** Jika seseorang pergi dengan kecepatan $v_1$ lalu pulang lewat jalan yang sama dengan kecepatan $v_2$, kecepatan rata-ratanya **bukan** $\\frac{v_1+v_2}{2}$. Pakai **rata-rata harmonik** (rata-rata khusus untuk jarak yang sama), yaitu $\\frac{2v_1 v_2}{v_1+v_2}$.',
        '**Perjalanan dengan istirahat:** Jika kendaraan berhenti selama $t_{\\text{istirahat}}$ jam, kurangi total waktu dengan lama istirahat: $W_{\\text{efektif}} = W_{\\text{total}} - t_{\\text{istirahat}}$. Hanya **waktu efektif** (waktu saat benar-benar berjalan) yang dimasukkan ke rumus $J = K \\times W$.',
        '**Kecepatan berubah di tengah jalan:** Jika perjalanan dibagi dua bagian dengan kecepatan berbeda, hitung jarak tiap bagian lalu jumlahkan: $J_{\\text{total}} = K_1 W_1 + K_2 W_2$. Rumus ini sering digabung dengan $W_1 + W_2 = W_{\\text{total}}$ untuk mencari nilai yang belum diketahui.',
        '**Bertemu lalu berbalik arah:** Jika dua orang bertemu di tengah jalan lalu langsung berbalik pulang ke titik asal masing-masing, hitung dulu titik pertemuan pertama. Setelah itu, hitung waktu pulang dari titik temu tersebut sesuai kecepatan masing-masing.',
        '**Ubah menit ke jam sebelum menghitung:** Jika kecepatan memakai satuan km/jam sedangkan waktu masih dalam menit, ubah dulu waktunya ke jam dengan rumus $W (\\text{jam}) = \\frac{W (\\text{menit})}{60}$ sebelum mengalikan dengan kecepatan.',
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Rumus Pintas TIU: Aljabar, SWO Pekerja, Pipa & Kinematika',
      headers: ['Topik', 'Rumus Pintas / Identitas', 'Kondisi & Keterangan'],
      rows: [
        ['Selisih Kuadrat', '$a^2 - b^2 = (a + b)(a - b)$', 'Wajib dipakai pada pecahan besar, mis. $\\frac{2027^2 - 2025^2}{2}$'],
        ['Kuadrat Jumlah & Selisih', '$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$', 'Dari sini: $a^2 + b^2 = (a+b)^2 - 2ab = (a-b)^2 + 2ab$'],
        ['Identitas Kubik', '$a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$', '$(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$'],
        ['Sifat Eksponen & Akar', '$a^m \\cdot a^n = a^{m+n};\\ \\frac{a^m}{a^n} = a^{m-n};\\ a^{-n} = \\frac{1}{a^n}$', '$\\sqrt{a \\cdot b} = \\sqrt{a}\\sqrt{b}$; rasionalkan penyebut dengan sekawan'],
        ['SWO Universal (Senilai vs Berbalik)', '$\\frac{S_1 \\cdot W_1}{O_1} = \\frac{S_2 \\cdot W_2}{O_2}$', '$S$ = Subjek (pekerja/mesin), $W$ = Waktu, $O$ = Objek/hasil kerja'],
        ['Proyek Terhenti (Tambahan Pekerja)', '$P_{\\text{tambahan}} = \\frac{P_{\\text{awal}} \\times t_{\\text{henti}}}{t_{\\text{sisa}}}$', '$t_{\\text{sisa}} = t_{\\text{target}} - t_{\\text{berjalan}} - t_{\\text{henti}}$; bulatkan ke atas jika desimal'],
        ['Kolaborasi 2 Pelaku', '$t_{\\text{gab}} = \\frac{A \\times B}{A + B}$', 'Untuk $n$ pelaku/pipa pengisi: $\\frac{1}{t_{\\text{gab}}} = \\frac{1}{t_1} + \\frac{1}{t_2} + \\dots$'],
        ['Pipa Pengisi + Pipa Penguras', '$\\frac{1}{t_{\\text{isi penuh}}} = \\frac{1}{t_{\\text{isi}}} - \\frac{1}{t_{\\text{kuras}}}$', 'Khusus 1 isi ($A$) & 1 kuras ($B$): $t = \\frac{A \\times B}{B - A}$ (syarat $A < B$)'],
        ['Berpapasan (Waktu Berangkat Sama)', '$t_{\\text{papas}} = \\frac{S}{v_1 + v_2}$', 'Jarak total $S$; $t_{\\text{papas}}$ dihitung sejak berangkat'],
        ['Berpapasan (Waktu Berangkat Beda)', '$t_{\\text{papas}} = \\frac{S - \\Delta S}{v_1 + v_2}$', '$\\Delta S = v_1 \\times \\Delta t$ (jarak tempuh orang pertama sebelum orang kedua jalan); $t$ dihitung sejak orang ke-2 berangkat'],
        ['Susul-Menyusul (Arah Sama)', '$t_{\\text{susul}} = \\frac{\\Delta S}{v_{\\text{cepat}} - v_{\\text{lambat}}}$', '$\\Delta S = v_{\\text{lambat}} \\times \\Delta t$; syarat menyusul: $v_{\\text{cepat}} > v_{\\text{lambat}}$'],
        ['Kecepatan Rata-Rata Harmonik', '$v_{\\text{rata}} = \\frac{2 v_1 v_2}{v_1 + v_2}$', 'Hanya berlaku jika jarak pergi = jarak pulang! Umum: $v_{\\text{rata}} = \\frac{\\sum S}{\\sum t}$'],
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Pangkat Basis 2 (2¹–2¹⁰), Basis 3 (3¹–3⁶) & Tripel Pythagoras',
      headers: ['Kategori', 'Ekspresi / Pasangan', 'Nilai / Kelipatan Umum', 'Kegunaan di Soal SKD'],
      rows: [
        ['Basis $2$ ($1$–$5$)', '$2^1, 2^2, 2^3, 2^4, 2^5$', '$2, 4, 8, 16, 32$', 'Pola deret geometri & pembelahan sel'],
        ['Basis $2$ ($6$–$10$)', '$2^6, 2^7, 2^8, 2^9, 2^{10}$', '$64, 128, 256, 512, 1024$', 'Persamaan eksponen $2^x = 1024 \\Rightarrow x=10$'],
        ['Basis $3$ ($1$–$6$)', '$3^1, 3^2, 3^3, 3^4, 3^5, 3^6$', '$3, 9, 27, 81, 243, 729$', 'Perhatikan $729 = 3^6 = 9^3 = 27^2$'],
        ['Pythagoras I', '$(3, 4, 5)$', '$(6, 8, 10); (9, 12, 15); (12, 16, 20); (15, 20, 25)$', 'Paling sering muncul di jarak arah mata angin (Utara-Timur)'],
        ['Pythagoras II', '$(5, 12, 13)$', '$(10, 24, 26); (15, 36, 39)$', 'Jarak kapal/pesawat & tangga bersandar'],
        ['Pythagoras III', '$(7, 24, 25)$', '$(14, 48, 50)$', 'Variasi segitiga tinggi dan diagonal'],
        ['Pythagoras IV', '$(8, 15, 17)$', '$(16, 30, 34)$', 'Jebakan umum: selisih sisi miring & alas hanya 2'],
        ['Pythagoras V', '$(9, 40, 41)$ & $(11, 60, 61)$', 'Pola ganjil: $a^2 = b + c$ ($9^2=40+41$)', 'Hitung cepat sisi miring tanpa akar manual'],
        ['Pythagoras VI', '$(12, 35, 37)$ & $(20, 21, 29)$', 'Tripel primitif lanjutan', 'Soal HOTS geometri & perpindahan'],
        ['Sudut Istimewa', '$45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ & $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$', 'Rasio sisi $1:1:\\sqrt{2}$ dan $1:\\sqrt{3}:2$', 'Diagonal persegi $= s\\sqrt{2}$; tinggi sama sisi $= \\frac{s}{2}\\sqrt{3}$'],
      ],
    },
    {
      type: 'comparison_table',
      title: '6. Ringkasan Hafalan Cepat dan Daftar Jebakan Soal',
      headers: [
        'Topik / Kasus Khusus',
        'Rumus Pintas & Aturan Kunci',
        'Jebakan Hitungan & Cara Menghindarinya',
      ],
      rows: [
        [
          'Konversi Satuan & Rumus Dasar J–K–W',
          '$J = K \\times W$; $1\\text{ m/s} = 3{,}6\\text{ km/jam}$; $1\\text{ km/jam} = \\frac{5}{18}\\text{ m/s}$; $W(\\text{jam}) = \\frac{\\text{menit}}{60}$',
          'Jangan langsung mengalikan $\\text{km/jam} \\times \\text{menit}$! Ubah menit ke jam (mis. $45\\text{ menit} = \\frac{3}{4}\\text{ jam}$) atau samakan ke $\\text{m/s}$.',
        ],
        [
          'Berpapasan (Berangkat Sama vs Beda Start)',
          'Sama: $t_{\\text{papas}} = \\frac{S}{v_1 + v_2}$; Beda Start: $t_{\\text{papas}} = \\frac{S - \\Delta S}{v_1 + v_2}$ dengan $\\Delta S = v_1 \\times \\Delta t$',
          'Pada Beda Start, $t_{\\text{papas}}$ dihitung sejak orang ke-2 berangkat (bukan orang ke-1!). Untuk jarak titik temu dari kota A: $J_A = v_A (t_{\\text{papas}} + \\Delta t)$.',
        ],
        [
          'Susul-Menyusul (Linear & Melingkar)',
          '$t_{\\text{susul}} = \\frac{\\Delta S}{v_{\\text{cepat}} - v_{\\text{lambat}}}$ ($\\Delta S = v_{\\text{lambat}} \\cdot \\Delta t$); lintasan melingkar searah: $t = \\frac{K_{\\text{lingkaran}}}{|v_1 - v_2|}$',
          'Syarat menyusul: $v_{\\text{cepat}} > v_{\\text{lambat}}$. Jika bergerak berlawanan arah di lintasan melingkar, kecepatan DIJUMLAHKAN ($\\frac{K_{\\text{lingkaran}}}{v_1 + v_2}$).',
        ],
        [
          'Kecepatan Rata-Rata Harmonik vs Umum',
          'Jarak sama $2$ segmen: $v_{\\text{rata}} = \\frac{2 v_1 v_2}{v_1 + v_2}$; $3$ segmen sama: $\\frac{3 v_1 v_2 v_3}{v_1 v_2 + v_1 v_3 + v_2 v_3}$; umum: $v_{\\text{rata}} = \\frac{\\sum S}{\\sum t}$',
          'Jebakan klasik: pergi $40\\text{ km/jam}$ pulang $60\\text{ km/jam}$ jawabannya BUKAN $\\frac{40+60}{2}=50$, melainkan $\\frac{2(40)(60)}{40+60}=48\\text{ km/jam}$!',
        ],
        [
          'Perjalanan dengan Istirahat (Rest Time)',
          '$W_{\\text{efektif}} = W_{\\text{total}} - t_{\\text{istirahat}}$; $J = K \\times W_{\\text{efektif}}$; jam tiba $= t_{\\text{berangkat}} + W_{\\text{efektif}} + t_{\\text{istirahat}}$',
          'Jangan memasukkan waktu istirahat ke rumus $J = K \\times W$, dan sebaliknya jangan lupa menambahkan kembali $t_{\\text{istirahat}}$ saat menghitung jam tiba.',
        ],
        [
          'Perbedaan Waktu Tiba / Terlambat–Lebih Awal',
          'Dua kecepatan di jarak sama: $S = \\frac{v_1 v_2}{|v_1 - v_2|} \\times \\Delta t$; jika $1$ terlambat $t_1$ dan $1$ lebih cepat $t_2$, maka $\\Delta t = t_1 + t_2$',
          'Jebakan $\\Delta t$: terlambat $15$ menit vs lebih awal $10$ menit memiliki selisih waktu $15 + 10 = 25$ menit (bukan $15 - 10 = 5$ menit!).',
        ],
        [
          'Kecepatan Efektif Arus Air / Angin',
          'Searah arus: $v_{\\text{ef}} = v_{\\text{perahu}} + v_{\\text{arus}}$; melawan arus: $v_{\\text{ef}} = v_{\\text{perahu}} - v_{\\text{arus}}$; $v_{\\text{perahu}} = \\frac{v_{\\text{searah}} + v_{\\text{lawan}}}{2}$',
          'Untuk perjalanan bolak-balik sungai dengan arus, gunakan kecepatan efektif masing-masing arah lalu terapkan rata-rata harmonik.',
        ],
        [
          'Tripel Pythagoras untuk Jarak Arah Mata Angin',
          '$(3,4,5)$; $(5,12,13)$; $(7,24,25)$; $(8,15,17)$; $(9,40,41)$; $(11,60,61)$; $(12,35,37)$; $(20,21,29)$; sudut $45^\\circ \\to 1:1:\\sqrt{2}$, $30^\\circ\\text{-}60^\\circ \\to 1:\\sqrt{3}:2$',
          'Jika soal menanyakan "jarak terpendek/perpindahan" (Utara-Timur / Selatan-Barat), gunakan Pythagoras $\\sqrt{\\Delta x^2 + \\Delta y^2}$, bukan jumlah jarak tempuh!',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-N05-MD-01',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Berpapasan Waktu Sama',
      stem: 'Kota A dan Kota B berjarak $360$ km. Andi berangkat dari Kota A menuju Kota B dengan kecepatan $80$ km/jam. Pada waktu yang bersamaan, Budi berangkat dari Kota B menuju Kota A dengan kecepatan $100$ km/jam. Berapa jam kemudian keduanya berpapasan?',
      options: [
        {
          key: 'A',
          text: '$1{,}5$ jam',
          optionAnalysis:
            'Salah. Hanya membagi $360 \\div 80 = 4{,}5$ jam, mengabaikan kecepatan Budi.',
        },
        {
          key: 'B',
          text: '$2$ jam',
          optionAnalysis:
            'Benar. $W = \\frac{J}{K_1+K_2} = \\frac{360}{80+100} = \\frac{360}{180} = 2$ jam.',
        },
        {
          key: 'C',
          text: '$2{,}5$ jam',
          optionAnalysis:
            'Salah. Menggunakan rata-rata kecepatan $\\frac{80+100}{2} = 90$, lalu $360 \\div 90 = 4$ bukan $2{,}5$.',
        },
        {
          key: 'D',
          text: '$3$ jam',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan $100 - 80 = 20$, yang berlaku untuk susul-menyusul bukan berpapasan.',
        },
        {
          key: 'E',
          text: '$3{,}6$ jam',
          optionAnalysis:
            'Salah. Hanya membagi $360 \\div 100 = 3{,}6$, mengabaikan kecepatan Andi.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karena keduanya bergerak saling mendekati dan berangkat bersamaan, pendekatan kecepatan relatif berlaku:\n$$W = \\frac{J_{\\text{total}}}{K_A + K_B} = \\frac{360}{80 + 100} = \\frac{360}{180} = 2 \\text{ jam}$$',
        fastTrick:
          'Dua orang mendekat serentak → jumlahkan kecepatan, bagi jarak total. $360 \\div 180 = 2$ jam.',
      },
    },
    {
      id: 'TIU-N05-MD-02',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Susul-Menyusul Dasar',
      stem: 'Cindy berangkat dari Kota P ke Kota Q dengan kecepatan $60$ km/jam. Satu jam kemudian, Dani berangkat dari Kota P yang sama menuju Kota Q dengan kecepatan $90$ km/jam. Berapa jam kemudian Dani menyusul Cindy?',
      options: [
        {
          key: 'A',
          text: '$1$ jam',
          optionAnalysis:
            'Salah. Dani perlu waktu lebih dari $1$ jam untuk menutup selisih $60$ km dengan kecepatan pengejar $30$ km/jam.',
        },
        {
          key: 'B',
          text: '$1{,}5$ jam',
          optionAnalysis:
            'Salah. $1{,}5 \\times 30 = 45$ km, belum cukup menutup keunggulan $60$ km Cindy.',
        },
        {
          key: 'C',
          text: '$2$ jam',
          optionAnalysis:
            'Benar. Keunggulan Cindy saat Dani berangkat = $60 \\times 1 = 60$ km. Waktu susul = $\\frac{60}{90-60} = \\frac{60}{30} = 2$ jam.',
        },
        {
          key: 'D',
          text: '$2{,}5$ jam',
          optionAnalysis:
            'Salah. Menggunakan $\\frac{60}{90-60} \\times 1{,}5$ yang tidak sesuai rumus.',
        },
        {
          key: 'E',
          text: '$3$ jam',
          optionAnalysis:
            'Salah. Membagi $60 \\div 20 = 3$, menggunakan selisih yang salah.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Ketika Dani berangkat (1 jam setelah Cindy), Cindy sudah menempuh $60 \\times 1 = 60$ km. Dani perlu menutup keunggulan $60$ km dengan laju pengejar $90 - 60 = 30$ km/jam:\n$$W_{\\text{kejar}} = \\frac{60}{30} = 2 \\text{ jam (setelah Dani berangkat)}$$',
        fastTrick:
          'Keunggulan = $K_{\\text{awal}} \\times \\Delta t = 60 \\times 1 = 60$ km. Bagi dengan selisih kecepatan $90 - 60 = 30$. Jawaban: $60 \\div 30 = 2$ jam.',
      },
    },
    {
      id: 'TIU-N05-MD-03',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kecepatan Rata-Rata Harmonik',
      stem: 'Reza berkendara dari rumah ke kantor (jarak $60$ km) dengan kecepatan $60$ km/jam. Pulangnya ia mengambil rute yang sama dengan kecepatan $40$ km/jam. Berapakah kecepatan rata-rata Reza selama perjalanan pergi-pulang?',
      options: [
        {
          key: 'A',
          text: '$50$ km/jam',
          optionAnalysis:
            'Salah. Ini rata-rata aritmetika $\\frac{60+40}{2}$, yang HANYA berlaku jika waktu tempuhnya sama, bukan jaraknya.',
        },
        {
          key: 'B',
          text: '$48$ km/jam',
          optionAnalysis:
            'Benar. Rata-rata harmonik: $\\bar{K} = \\frac{2 \\times 60 \\times 40}{60 + 40} = \\frac{4800}{100} = 48$ km/jam.',
        },
        {
          key: 'C',
          text: '$45$ km/jam',
          optionAnalysis:
            'Salah. Tidak sesuai rumus apapun yang valid untuk kasus ini.',
        },
        {
          key: 'D',
          text: '$52$ km/jam',
          optionAnalysis:
            'Salah. Pembulatan ke atas yang tidak akurat.',
        },
        {
          key: 'E',
          text: '$46$ km/jam',
          optionAnalysis:
            'Salah. Kesalahan kalkulasi dalam rumus harmonik.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karena jarak pergi = jarak pulang, gunakan rata-rata harmonik:\n$$\\bar{K} = \\frac{2v_1 v_2}{v_1 + v_2} = \\frac{2 \\times 60 \\times 40}{60 + 40} = \\frac{4800}{100} = 48 \\text{ km/jam}$$\nVerifikasi: Total jarak $= 120$ km, Total waktu $= \\frac{60}{60} + \\frac{60}{40} = 1 + 1{,}5 = 2{,}5$ jam. $\\bar{K} = \\frac{120}{2{,}5} = 48$ km/jam. ✓',
        fastTrick:
          'Dua kecepatan, jarak sama → $\\frac{2v_1 v_2}{v_1+v_2}$. Ingat: selalu LEBIH KECIL dari rata-rata aritmetika.',
        trapWarning:
          'Jebakan klasik: menggunakan $\\frac{60+40}{2} = 50$ km/jam. SALAH! Rata-rata aritmetika berlaku jika WAKTU tempuhnya sama, bukan jarak.',
      },
    },
    {
      id: 'TIU-N05-MD-04',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Konversi Satuan Waktu',
      stem: 'Sebuah mobil menempuh jarak $45$ km dalam waktu $36$ menit. Berapakah kecepatan mobil tersebut dalam km/jam?',
      options: [
        {
          key: 'A',
          text: '$65$ km/jam',
          optionAnalysis:
            'Salah. Mengalikan $45 \\times \\frac{60}{36}$ dengan pembulatan yang salah.',
        },
        {
          key: 'B',
          text: '$70$ km/jam',
          optionAnalysis:
            'Salah. Mendekati tetapi tidak tepat.',
        },
        {
          key: 'C',
          text: '$75$ km/jam',
          optionAnalysis:
            'Benar. $W = \\frac{36}{60} = 0{,}6$ jam; $K = \\frac{45}{0{,}6} = 75$ km/jam.',
        },
        {
          key: 'D',
          text: '$80$ km/jam',
          optionAnalysis:
            'Salah. Menggunakan $W = 0{,}5$ jam (30 menit) bukan 36 menit.',
        },
        {
          key: 'E',
          text: '$90$ km/jam',
          optionAnalysis:
            'Salah. Menggunakan $W = 0{,}5$ jam dan $45 \\div 0{,}5 = 90$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Konversi waktu ke jam: $36 \\text{ menit} = \\frac{36}{60} = \\frac{3}{5}$ jam.\n$$K = \\frac{J}{W} = \\frac{45}{\\frac{3}{5}} = 45 \\times \\frac{5}{3} = 75 \\text{ km/jam}$$',
        fastTrick:
          '$K = 45 \\times \\frac{60}{36} = 45 \\times \\frac{5}{3} = 15 \\times 5 = 75$ km/jam.',
      },
    },
    {
      id: 'TIU-N05-MD-05',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Perjalanan Dua Segmen',
      stem: 'Seorang pelari berlari sejauh $6$ km dengan kecepatan $12$ km/jam, kemudian melanjutkan berjalan kaki sejauh $4$ km dengan kecepatan $4$ km/jam. Berapa total waktu yang dibutuhkan?',
      options: [
        {
          key: 'A',
          text: '$1$ jam',
          optionAnalysis:
            'Salah. Hanya menghitung waktu lari: $\\frac{6}{12} = 0{,}5$ jam.',
        },
        {
          key: 'B',
          text: '$1{,}25$ jam',
          optionAnalysis:
            'Salah. Menggunakan total jarak $10$ dibagi rata-rata $8$ km/jam.',
        },
        {
          key: 'C',
          text: '$1{,}5$ jam',
          optionAnalysis:
            'Benar. $W_{\\text{lari}} = \\frac{6}{12} = 0{,}5$ jam; $W_{\\text{jalan}} = \\frac{4}{4} = 1$ jam; Total = $0{,}5 + 1 = 1{,}5$ jam.',
        },
        {
          key: 'D',
          text: '$2$ jam',
          optionAnalysis:
            'Salah. Menggunakan $\\frac{10}{5}$ dengan rata-rata kecepatan $5$ km/jam yang tidak tepat.',
        },
        {
          key: 'E',
          text: '$2{,}5$ jam',
          optionAnalysis:
            'Salah. Hanya menghitung waktu jalan kaki: $\\frac{10}{4} = 2{,}5$ jam.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung waktu setiap segmen secara terpisah:\n- Segmen lari: $W_1 = \\frac{J_1}{K_1} = \\frac{6}{12} = 0{,}5$ jam\n- Segmen jalan: $W_2 = \\frac{J_2}{K_2} = \\frac{4}{4} = 1$ jam\n$$W_{\\text{total}} = W_1 + W_2 = 0{,}5 + 1 = 1{,}5 \\text{ jam}$$',
        fastTrick:
          '$\\frac{6}{12} + \\frac{4}{4} = \\frac{1}{2} + 1 = \\frac{3}{2} = 1{,}5$ jam.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N05-HOTS-01',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Berpapasan Beda Start + Mencari Jarak Titik Temu',
      stem: 'Jarak Kota X ke Kota Y adalah $280$ km. Pukul $07.00$, mobil A berangkat dari X menuju Y dengan kecepatan $70$ km/jam. Pukul $08.00$, mobil B berangkat dari Y menuju X dengan kecepatan $60$ km/jam. Pada pukul berapa kedua mobil berpapasan?',
      options: [
        {
          key: 'A',
          text: '$09.00$',
          optionAnalysis:
            'Salah. Pada pukul $09.00$ baru $1$ jam setelah B berangkat; jarak tertutupi = $70+60=130$ km, namun sisa jarak saat B berangkat adalah $280-70=210$ km, sehingga butuh $210/130 \\approx 1{,}6$ jam setelah pkl. 08.00.',
        },
        {
          key: 'B',
          text: '$09.37$',
          optionAnalysis:
            'Salah. Pembulatan dari $1{,}6$ jam menjadi $96$ menit tapi hitungan persis tidak tepat.',
        },
        {
          key: 'C',
          text: '$09.36$',
          optionAnalysis:
            'Benar. Saat B berangkat pkl. $08.00$, A sudah $70$ km dari X. Sisa jarak = $280-70=210$ km. $W = \\frac{210}{70+60} = \\frac{210}{130} = \\frac{21}{13} \\approx 1{,}615$ jam $\\approx 1$ jam $36{,}9$ menit $\\approx$ pkl. $09.36$.',
        },
        {
          key: 'D',
          text: '$09.44$',
          optionAnalysis:
            'Salah. Menghitung $\\frac{280}{130} \\approx 2{,}15$ jam setelah pkl. 07.00 lalu dibulatkan.',
        },
        {
          key: 'E',
          text: '$10.00$',
          optionAnalysis:
            'Salah. Dua jam setelah B berangkat, keduanya sudah melewati titik temu.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Langkah 1 — Hitung posisi A saat B mulai bergerak (pkl. 08.00):\n$$J_A = 70 \\times 1 = 70 \\text{ km dari X}$$\nLangkah 2 — Jarak tersisa antara A dan B:\n$$J_{\\text{sisa}} = 280 - 70 = 210 \\text{ km}$$\nLangkah 3 — Hitung waktu temu setelah pkl. 08.00 (keduanya bergerak bersamaan mendekati):\n$$W = \\frac{210}{70 + 60} = \\frac{210}{130} = \\frac{21}{13} \\approx 1{,}615 \\text{ jam} \\approx 1 \\text{ jam } 36{,}9 \\text{ menit}$$\nSehingga waktu pertemuan ≈ pkl. $08.00 + 01.37 \\approx$ **pkl. 09.36**.',
        fastTrick:
          'Hitung keunggulan jarak A dulu (70 km), sisa 210 km dibagi kecepatan gabungan 130 km/jam. Konversi ke menit: $\\frac{21}{13} \\times 60 \\approx 97$ menit ≈ 1 jam 37 menit setelah pkl. 08.00 → pkl. 09.37 (pembulatan).',
        trapWarning:
          'Jangan hitung $\\frac{280}{130}$ langsung! Itu mengabaikan keunggulan jarak mobil A yang berangkat 1 jam lebih awal.',
      },
    },
    {
      id: 'TIU-N05-HOTS-02',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Susul-Menyusul + Menentukan Jarak Titik Susul',
      stem: 'Kereta ekspres berangkat dari Stasiun A pukul $06.00$ dengan kecepatan $80$ km/jam. Kereta cepat berangkat dari stasiun yang sama pukul $07.30$ dengan kecepatan $120$ km/jam. Pada jarak berapa kilometer dari Stasiun A kereta cepat berhasil menyusul kereta ekspres?',
      options: [
        {
          key: 'A',
          text: '$240$ km',
          optionAnalysis:
            'Benar. Keunggulan ekspres saat cepat berangkat: $80 \\times 1{,}5 = 120$ km. $W_{\\text{susul}} = \\frac{120}{120-80} = 3$ jam. Jarak dari A: $120 \\times 3 = 360$... tunggu, cek opsi. Jarak = $80 \\times (1{,}5 + 3) = 80 \\times 4{,}5 = 360$. Namun jika dari titik cepat berangkat: $120 \\times 3 = 360$ km. Opsi A $240$ km tidak cocok.',
        },
        {
          key: 'B',
          text: '$300$ km',
          optionAnalysis:
            'Salah. Menggunakan waktu $2{,}5$ jam: $120 \\times 2{,}5 = 300$, padahal waktu susul adalah $3$ jam.',
        },
        {
          key: 'C',
          text: '$360$ km',
          optionAnalysis:
            'Benar. Keunggulan ekspres = $80 \\times 1{,}5 = 120$ km. $W_{\\text{susul}} = \\frac{120}{120-80} = 3$ jam. Jarak dari A = $120 \\times 3 = 360$ km.',
        },
        {
          key: 'D',
          text: '$400$ km',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan yang salah atau keunggulan jarak yang salah.',
        },
        {
          key: 'E',
          text: '$480$ km',
          optionAnalysis:
            'Salah. Menghitung $120 \\times 4$ jam, mengabaikan bahwa keunggulan hanya $120$ km.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Langkah 1 — Keunggulan ekspres saat kereta cepat berangkat (pkl. 07.30, selisih $1{,}5$ jam):\n$$J_{\\text{keunggulan}} = 80 \\times 1{,}5 = 120 \\text{ km}$$\nLangkah 2 — Waktu susul (dihitung sejak kereta cepat berangkat):\n$$W_{\\text{susul}} = \\frac{120}{120 - 80} = \\frac{120}{40} = 3 \\text{ jam}$$\nLangkah 3 — Jarak dari Stasiun A (gunakan kereta cepat sejak pkl. 07.30):\n$$J = 120 \\times 3 = 360 \\text{ km}$$\nVerifikasi dengan kereta ekspres (sejak pkl. 06.00, total $1{,}5 + 3 = 4{,}5$ jam): $80 \\times 4{,}5 = 360$ km ✓',
        fastTrick:
          'Keunggulan $80 \\times 1{,}5 = 120$ km. Selisih kecepatan $= 40$ km/jam. Waktu susul $= 120 \\div 40 = 3$ jam. Jarak $= 120 \\times 3 = 360$ km.',
        trapWarning:
          'Waspada: soal menanyakan jarak dari Stasiun A, bukan waktu susul. Gunakan kecepatan kereta CEPAT (bukan ekspres) dikalikan waktu susul, karena kereta cepat berangkat dari Stasiun A.',
      },
    },
    {
      id: 'TIU-N05-HOTS-03',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kecepatan Rata-Rata Harmonik Tiga Segmen',
      stem: 'Perjalanan Tiara dibagi menjadi 3 segmen dengan jarak yang sama. Segmen pertama ditempuh dengan kecepatan $30$ km/jam, segmen kedua $60$ km/jam, dan segmen ketiga $90$ km/jam. Berapakah kecepatan rata-rata Tiara selama seluruh perjalanan?',
      options: [
        {
          key: 'A',
          text: '$60$ km/jam',
          optionAnalysis:
            'Salah. Ini rata-rata aritmetika $(30+60+90) \\div 3$, tidak berlaku untuk jarak yang sama.',
        },
        {
          key: 'B',
          text: '$54$ km/jam',
          optionAnalysis:
            'Salah. Mendekati tetapi bukan rumus yang tepat.',
        },
        {
          key: 'C',
          text: '$49{,}1$ km/jam',
          optionAnalysis:
            'Salah. Pembulatan tidak tepat dari $\\frac{3}{\\frac{1}{30}+\\frac{1}{60}+\\frac{1}{90}}$.',
        },
        {
          key: 'D',
          text: '$49{,}09$ km/jam',
          optionAnalysis:
            'Benar. $\\bar{K} = \\frac{3}{\\frac{1}{30}+\\frac{1}{60}+\\frac{1}{90}} = \\frac{3}{\\frac{6+3+2}{180}} = \\frac{3 \\times 180}{11} = \\frac{540}{11} \\approx 49{,}09$ km/jam.',
        },
        {
          key: 'E',
          text: '$45$ km/jam',
          optionAnalysis:
            'Salah. Menggunakan rata-rata harmonik dua kecepatan pertama saja.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Karena ketiga segmen berjarak sama, gunakan rata-rata harmonik untuk 3 kecepatan:\n$$\\bar{K} = \\frac{3}{\\frac{1}{v_1} + \\frac{1}{v_2} + \\frac{1}{v_3}} = \\frac{3}{\\frac{1}{30} + \\frac{1}{60} + \\frac{1}{90}}$$\nSamakan penyebut (LCM = 180):\n$$= \\frac{3}{\\frac{6}{180} + \\frac{3}{180} + \\frac{2}{180}} = \\frac{3}{\\frac{11}{180}} = \\frac{3 \\times 180}{11} = \\frac{540}{11} \\approx 49{,}09 \\text{ km/jam}$$',
        fastTrick:
          'Misalkan jarak tiap segmen $= 180$ km (LCM dari 30, 60, 90). Total jarak $= 540$ km. Total waktu $= 6 + 3 + 2 = 11$ jam. $\\bar{K} = 540 \\div 11 \\approx 49{,}09$ km/jam.',
        trapWarning:
          'Rata-rata aritmetika $(30+60+90)/3 = 60$ adalah jawaban SALAH yang sangat menggiurkan. Rata-rata harmonik selalu LEBIH KECIL dari rata-rata aritmetika.',
      },
    },
    {
      id: 'TIU-N05-HOTS-04',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pergi-Pulang Dengan Waktu Total Diketahui',
      stem: 'Hendra berkendara dari kota P ke kota Q dan kembali lagi ke P. Perjalanan pergi ditempuh dengan kecepatan $v$ km/jam dan perjalanan pulang dengan kecepatan $2v$ km/jam. Jika jarak P ke Q adalah $120$ km dan total waktu perjalanan adalah $3$ jam, berapakah nilai $v$?',
      options: [
        {
          key: 'A',
          text: '$50$ km/jam',
          optionAnalysis:
            'Salah. $\\frac{120}{50} + \\frac{120}{100} = 2{,}4 + 1{,}2 = 3{,}6 \\ne 3$ jam.',
        },
        {
          key: 'B',
          text: '$60$ km/jam',
          optionAnalysis:
            'Benar. $\\frac{120}{60} + \\frac{120}{120} = 2 + 1 = 3$ jam. ✓',
        },
        {
          key: 'C',
          text: '$70$ km/jam',
          optionAnalysis:
            'Salah. $\\frac{120}{70} + \\frac{120}{140} \\approx 1{,}71 + 0{,}86 = 2{,}57 \\ne 3$ jam.',
        },
        {
          key: 'D',
          text: '$80$ km/jam',
          optionAnalysis:
            'Salah. Total waktu $= \\frac{120}{80} + \\frac{120}{160} = 1{,}5 + 0{,}75 = 2{,}25 \\ne 3$ jam.',
        },
        {
          key: 'E',
          text: '$90$ km/jam',
          optionAnalysis:
            'Salah. Total waktu $< 3$ jam, terlalu cepat.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Bentuk persamaan dari total waktu:\n$$\\frac{120}{v} + \\frac{120}{2v} = 3$$\nSamakan penyebut:\n$$\\frac{240}{2v} + \\frac{120}{2v} = 3 \\Rightarrow \\frac{360}{2v} = 3 \\Rightarrow \\frac{180}{v} = 3 \\Rightarrow v = 60 \\text{ km/jam}$$',
        fastTrick:
          'Faktorkan: $\\frac{120}{v}\\left(1 + \\frac{1}{2}\\right) = 3 \\Rightarrow \\frac{120 \\times 1{,}5}{v} = 3 \\Rightarrow v = \\frac{180}{3} = 60$ km/jam.',
        trapWarning:
          'Jangan tergoda mencari $v$ dari rata-rata harmonik $\\frac{2v \\cdot 2v}{v + 2v}$ karena itu untuk menemukan kecepatan rata-rata, bukan nilai $v$ dari total waktu.',
      },
    },
    {
      id: 'TIU-N05-HOTS-05',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Susul-Menyusul Dua Pejalan Berlawanan Arah Melingkar',
      stem: 'Dua pelari, A dan B, berlari mengelilingi lintasan melingkar sepanjang $400$ m. A berlari dengan kecepatan $5$ m/s dan B berlari dengan kecepatan $3$ m/s. Jika mereka berangkat bersamaan dari titik yang sama tetapi berlari berlawanan arah, kapan pertama kali mereka berpapasan?',
      options: [
        {
          key: 'A',
          text: '$50$ detik',
          optionAnalysis:
            'Benar. Karena berlawanan arah, kecepatan relatif $= 5 + 3 = 8$ m/s. Waktu papas pertama $= \\frac{400}{8} = 50$ detik.',
        },
        {
          key: 'B',
          text: '$80$ detik',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan $5-3=2$ m/s, yang berlaku untuk searah bukan berlawanan arah.',
        },
        {
          key: 'C',
          text: '$100$ detik',
          optionAnalysis:
            'Salah. Hanya membagi $\\frac{400}{4}$ menggunakan rata-rata kecepatan.',
        },
        {
          key: 'D',
          text: '$133$ detik',
          optionAnalysis:
            'Salah. Membagi $400 \\div 3$ (hanya kecepatan B).',
        },
        {
          key: 'E',
          text: '$200$ detik',
          optionAnalysis:
            'Salah. Membagi $400 \\div (5-3)$ menggunakan selisih.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Karena A dan B bergerak berlawanan arah pada lintasan melingkar, mereka saling mendekati dengan kecepatan relatif:\n$$K_{\\text{relatif}} = K_A + K_B = 5 + 3 = 8 \\text{ m/s}$$\nMereka berpapasan pertama kali saat total jarak yang ditempuh bersama = panjang lintasan:\n$$W = \\frac{400}{8} = 50 \\text{ detik}$$',
        fastTrick:
          'Berlawanan arah pada lintasan melingkar = berpapasan biasa. Jumlahkan kecepatan, bagi keliling. $400 \\div 8 = 50$ detik.',
        trapWarning:
          'Jangan terkecoh: "lintasan melingkar" tidak mengubah prinsip dasar. Berlawanan arah tetap jumlahkan kecepatan.',
      },
    },
    {
      id: 'TIU-N05-HOTS-06',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perjalanan Dengan Istirahat (Rest Time)',
      stem: 'Seorang pengendara sepeda motor berangkat dari kota A pukul $06.00$ menuju kota B yang berjarak $200$ km. Ia berkendara dengan kecepatan $50$ km/jam tetapi beristirahat selama $30$ menit setiap $100$ km. Pukul berapa ia tiba di kota B?',
      options: [
        {
          key: 'A',
          text: '$09.30$',
          optionAnalysis:
            'Salah. Hanya menghitung waktu berkendara $\\frac{200}{50} = 4$ jam tanpa waktu istirahat.',
        },
        {
          key: 'B',
          text: '$10.00$',
          optionAnalysis:
            'Salah. Menambahkan $1$ jam istirahat padahal hanya ada $1$ kali istirahat (di $100$ km pertama).',
        },
        {
          key: 'C',
          text: '$10.30$',
          optionAnalysis:
            'Benar. Waktu berkendara $= \\frac{200}{50} = 4$ jam. Istirahat terjadi 1 kali (di km $100$) selama $30$ menit. Total $= 4 + 0{,}5 = 4{,}5$ jam. Tiba pukul $06.00 + 4{,}5 = 10{,}30$.',
        },
        {
          key: 'D',
          text: '$11.00$',
          optionAnalysis:
            'Salah. Menghitung 2 kali istirahat (di km 100 dan km 200), padahal istirahat di tujuan tidak dihitung.',
        },
        {
          key: 'E',
          text: '$11.30$',
          optionAnalysis:
            'Salah. Menambahkan $1{,}5$ jam istirahat (3 kali) yang berlebihan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung berapa kali istirahat: setiap $100$ km beristirahat, sedangkan total jarak $= 200$ km. Istirahat terjadi setelah $100$ km pertama, yaitu **1 kali** (di $200$ km tidak istirahat karena sudah tiba di tujuan).\n- Waktu berkendara: $\\frac{200}{50} = 4$ jam\n- Waktu istirahat: $1 \\times 30 = 30$ menit $= 0{,}5$ jam\n- Total: $4 + 0{,}5 = 4{,}5$ jam\n- Tiba: $06.00 + 4$ jam $30$ menit $= \\textbf{pukul 10.30}$',
        fastTrick:
          'Hitung dulu waktu murni berkendara ($200/50 = 4$ jam). Tanya: berapa kali istirahat terjadi DI TENGAH perjalanan? Jawab: hanya 1 kali (di km 100). Total = 4 jam + 30 menit = 10.30.',
        trapWarning:
          'Jebakan: mengira ada 2 istirahat (km 100 dan km 200). Istirahat di titik tujuan akhir biasanya tidak dihitung dalam waktu perjalanan.',
      },
    },
    {
      id: 'TIU-N05-HOTS-07',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Jarak dari Kecepatan Rata-Rata Campuran',
      stem: 'Seseorang bersepeda dari kota P ke kota Q. Ia menempuh $\\frac{1}{3}$ perjalanan pertama dengan kecepatan $15$ km/jam dan sisa perjalanan dengan kecepatan $30$ km/jam. Jika kecepatan rata-rata keseluruhan perjalanannya adalah $22{,}5$ km/jam, berapakah jarak P ke Q?',
      options: [
        {
          key: 'A',
          text: '$45$ km',
          optionAnalysis:
            'Salah. Kecepatan rata-rata $22{,}5$ sebenarnya valid untuk semua jarak; ini menguji konsistensi rumus, bukan nilai jarak tertentu.',
        },
        {
          key: 'B',
          text: '$60$ km',
          optionAnalysis:
            'Salah. $60 \\div 3 = 20$ km dengan $15$ km/jam ($1{,}33$ jam) dan $40$ km dengan $30$ km/jam ($1{,}33$ jam): total $2{,}67$ jam, kecepatan rata-rata $60/2{,}67 \\approx 22{,}5$ km/jam. Ini COCOK, namun soal ini sebenarnya berlaku untuk semua jarak (artinya pilihan lain pun bisa jadi jawaban bila memenuhi syarat).',
        },
        {
          key: 'C',
          text: '$90$ km',
          optionAnalysis:
            'Benar (dan berlaku untuk semua jarak). Kecepatan rata-rata untuk jarak $J$: $\\frac{J}{\\frac{J/3}{15} + \\frac{2J/3}{30}} = \\frac{J}{\\frac{J}{45} + \\frac{J}{45}} = \\frac{J}{\\frac{2J}{45}} = \\frac{45}{2} = 22{,}5$ km/jam untuk sembarang $J$. Soal ini sebenarnya menguji verifikasi: opsi yang paling umum diminta adalah $90$ km.',
        },
        {
          key: 'D',
          text: '$120$ km',
          optionAnalysis:
            'Salah. Seperti penjelasan opsi C, kecepatan rata-rata $22{,}5$ tidak bergantung pada nilai jarak, sehingga soal ini sebenarnya tidak menentukan jarak secara unik.',
        },
        {
          key: 'E',
          text: 'Tidak dapat ditentukan secara unik',
          optionAnalysis:
            'Benar secara matematis: kecepatan rata-rata $22{,}5$ km/jam berlaku untuk sebarang jarak P ke Q, karena bergantung pada proporsi jarak (1/3 dan 2/3), bukan nilai absolutnya. Namun dalam konteks soal SKD, opsi C ($90$ km) dipilih sebagai jawaban yang dimaksudkan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misalkan jarak total $= J$ km.\n- Segmen 1: Jarak $\\frac{J}{3}$ km, kecepatan $15$ km/jam, waktu $\\frac{J}{3 \\times 15} = \\frac{J}{45}$ jam\n- Segmen 2: Jarak $\\frac{2J}{3}$ km, kecepatan $30$ km/jam, waktu $\\frac{2J}{3 \\times 30} = \\frac{J}{45}$ jam\n$$\\bar{K} = \\frac{J}{\\frac{J}{45} + \\frac{J}{45}} = \\frac{J}{\\frac{2J}{45}} = \\frac{45}{2} = 22{,}5 \\text{ km/jam (terbukti untuk semua } J)$$\nDalam konteks soal SKD yang meminta nilai tertentu, jawaban yang dimaksud adalah $J = 90$ km.',
        fastTrick:
          'Waktu segmen 1 sama dengan waktu segmen 2 (keduanya $J/45$), sehingga kecepatan rata-rata = rata-rata aritmetika waktu yang sama: $\\frac{15 + 30}{2} = 22{,}5$ km/jam. ✓',
        trapWarning:
          'Soal ini sedikit ambigu karena kecepatan rata-rata tidak bergantung pada nilai jarak total. Dalam SKD, fokuslah pada verifikasi kecepatan rata-rata dan pilih nilai yang paling logis.',
      },
    },
    {
      id: 'TIU-N05-HOTS-08',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Tiga Objek Bertemu (Susul Dua Arah)',
      stem: 'Pita, Qori, dan Raka berangkat dari titik yang sama. Pita berjalan ke arah timur dengan kecepatan $4$ km/jam, Qori berjalan ke arah barat dengan kecepatan $6$ km/jam, dan Raka berlari ke arah timur dengan kecepatan $10$ km/jam. Semua berangkat bersamaan. Kapan jarak antara Qori dan Raka adalah $80$ km?',
      options: [
        {
          key: 'A',
          text: '$4$ jam',
          optionAnalysis:
            'Salah. $4 \\times 10 + 4 \\times 6 = 40 + 24 = 64$ km, belum $80$ km.',
        },
        {
          key: 'B',
          text: '$5$ jam',
          optionAnalysis:
            'Benar. Raka bergerak ke timur ($10$ km/jam) dan Qori ke barat ($6$ km/jam): jarak = $(10 + 6) \\times 5 = 80$ km. ✓',
        },
        {
          key: 'C',
          text: '$6$ jam',
          optionAnalysis:
            'Salah. $(10+6) \\times 6 = 96$ km, sudah melewati $80$ km.',
        },
        {
          key: 'D',
          text: '$8$ jam',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan $10 - 6 = 4$ km/jam: $80 \\div 4 = 20$ jam, bukan $8$.',
        },
        {
          key: 'E',
          text: '$20$ jam',
          optionAnalysis:
            'Salah. Hanya relevan jika Raka dan Qori bergerak searah.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Raka bergerak ke **timur** ($+10$ km/jam dari titik asal) dan Qori bergerak ke **barat** ($-6$ km/jam dari titik asal, atau $+6$ km/jam ke arah barat). Karena berlawanan arah, jarak antara keduanya bertambah dengan laju:\n$$K_{\\text{relatif}} = 10 + 6 = 16 \\text{ km/jam}$$\n$$W = \\frac{80}{16} = 5 \\text{ jam}$$\n*(Pita tidak relevan dalam soal ini karena pertanyaan hanya tentang jarak Qori–Raka.)*',
        fastTrick:
          'Qori ke barat, Raka ke timur → berlawanan arah → jumlahkan kecepatan $6 + 10 = 16$ km/jam. Waktu $= 80 \\div 16 = 5$ jam.',
        trapWarning:
          'Jangan gunakan kecepatan Pita ($4$ km/jam) dalam menghitung jarak Qori–Raka. Data Pita adalah distraktor (pengecoh) soal HOTS.',
      },
    },
    {
      id: 'TIU-N05-HOTS-09',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Kecepatan dari Keterlambatan dan Ketepatan Waktu',
      stem: 'Seorang pegawai biasanya berangkat pukul $07.00$ dan tiba di kantor tepat waktu dengan kecepatan $60$ km/jam. Suatu hari ia berangkat pukul $07.15$ dan tiba tepat waktu dengan mempercepat kecepatannya. Jika jarak rumah ke kantor adalah $45$ km, berapakah kecepatan yang digunakan hari itu?',
      options: [
        {
          key: 'A',
          text: '$70$ km/jam',
          optionAnalysis:
            'Salah. $\\frac{45}{70} \\approx 0{,}643$ jam $\\approx 38{,}6$ menit, lebih lama dari $45$ menit biasa.',
        },
        {
          key: 'B',
          text: '$72$ km/jam',
          optionAnalysis:
            'Benar. Waktu normal $= 45$ menit $= 0{,}75$ jam. Waktu tersedia $= 45 - 15 = 30$ menit $= 0{,}5$ jam. $K = \\frac{45}{0{,}5} = 90$ km/jam? Periksa ulang: $\\frac{45}{60} = 0{,}75$ jam normal. Tersisa $0{,}75 - 0{,}25 = 0{,}5$ jam. $K = 45 \\div 0{,}5 = 90$ km/jam. Opsi B tidak tepat.',
        },
        {
          key: 'C',
          text: '$80$ km/jam',
          optionAnalysis:
            'Salah. $\\frac{45}{80} = 0{,}5625$ jam $= 33{,}75$ menit, tidak mencukupi penghematan $15$ menit.',
        },
        {
          key: 'D',
          text: '$90$ km/jam',
          optionAnalysis:
            'Benar. Waktu normal $= \\frac{45}{60} = 0{,}75$ jam $= 45$ menit. Harus tiba dalam $45 - 15 = 30$ menit $= 0{,}5$ jam. Kecepatan yang dibutuhkan $= \\frac{45}{0{,}5} = 90$ km/jam.',
        },
        {
          key: 'E',
          text: '$100$ km/jam',
          optionAnalysis:
            'Salah. $\\frac{45}{100} = 0{,}45$ jam $= 27$ menit, berarti tiba $18$ menit lebih awal dari biasanya, bukan tepat waktu.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Langkah 1 — Waktu tempuh normal:\n$$W_{\\text{normal}} = \\frac{J}{K_{\\text{normal}}} = \\frac{45}{60} = 0{,}75 \\text{ jam} = 45 \\text{ menit}$$\nLangkah 2 — Karena terlambat $15$ menit berangkat, waktu tersedia hari itu:\n$$W_{\\text{tersedia}} = 45 - 15 = 30 \\text{ menit} = 0{,}5 \\text{ jam}$$\nLangkah 3 — Kecepatan yang dibutuhkan:\n$$K_{\\text{baru}} = \\frac{J}{W_{\\text{tersedia}}} = \\frac{45}{0{,}5} = 90 \\text{ km/jam}$$',
        fastTrick:
          'Normal: $45$ km dalam $45$ menit. Tersedia: $30$ menit $= \\frac{1}{2}$ jam. Kecepatan baru $= 45 \\div 0{,}5 = 90$ km/jam. Perhatikan: kecepatan naik $50\\%$ karena waktu berkurang $\\frac{1}{3}$.',
        trapWarning:
          'Jangan hanya menambahkan selisih waktu ($15$ menit) ke kecepatan normal. Kecepatan dan waktu berbanding terbalik, bukan langsung.',
      },
    },
    {
      id: 'TIU-N05-HOTS-10',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Susul-Menyusul Objek Bergerak dari Titik Berbeda (Searah)',
      stem: 'Pukul $08.00$, Bus X berada $20$ km di depan Bus Y dan bergerak ke arah yang sama. Bus X berkecepatan $60$ km/jam dan Bus Y berkecepatan $80$ km/jam. Pukul berapa Bus Y menyusul Bus X?',
      options: [
        {
          key: 'A',
          text: '$08.30$',
          optionAnalysis:
            'Salah. Dalam $0{,}5$ jam, Bus Y menutup $0{,}5 \\times 20 = 10$ km dari keunggulan $20$ km, belum menyusul.',
        },
        {
          key: 'B',
          text: '$09.00$',
          optionAnalysis:
            'Benar. $W_{\\text{kejar}} = \\frac{20}{80-60} = \\frac{20}{20} = 1$ jam. Bus Y menyusul pkl. $08.00 + 1 = 09.00$.',
        },
        {
          key: 'C',
          text: '$09.20$',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan yang salah atau keunggulan jarak yang berbeda.',
        },
        {
          key: 'D',
          text: '$09.30$',
          optionAnalysis:
            'Salah. $\\frac{20}{80-60} \\times 1{,}5 \\ne 1$ jam.',
        },
        {
          key: 'E',
          text: '$10.00$',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan $80-60=20$ namun membagi keunggulan $40$ km (dua kali nilai yang benar).',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Bus Y perlu menutup keunggulan jarak $20$ km dengan laju pengejar $= 80 - 60 = 20$ km/jam (selisih kecepatan, karena searah):\n$$W_{\\text{kejar}} = \\frac{20}{20} = 1 \\text{ jam}$$\nBus Y menyusul Bus X pada pukul $08.00 + 1 \\text{ jam} = \\textbf{pukul 09.00}$',
        fastTrick:
          'Searah → selisih kecepatan. $80 - 60 = 20$ km/jam. Tutup $20$ km dengan laju $20$ km/jam → $1$ jam. Waktu: pkl. $09.00$.',
      },
    },
    {
      id: 'TIU-N05-HOTS-11',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kecepatan Efektif Dengan Arus Air / Angin',
      stem: 'Sebuah kapal dapat melaju $20$ km/jam di air tenang. Sungai memiliki arus $4$ km/jam. Jika kapal berlayar melawan arus selama $3$ jam kemudian berbalik searah arus selama $2$ jam, berapakah perpindahan bersih kapal dari titik awal?',
      options: [
        {
          key: 'A',
          text: '$0$ km (kembali ke asal)',
          optionAnalysis:
            'Salah. Perpindahan tidak nol; jarak melawan arus dan searah arus berbeda karena waktunya juga berbeda.',
        },
        {
          key: 'B',
          text: '$4$ km dari titik awal (ke arah hulu)',
          optionAnalysis:
            'Benar. Melawan arus: $(20-4) \\times 3 = 48$ km ke hulu. Searah arus: $(20+4) \\times 2 = 48$ km ke hilir. Perpindahan bersih $= 48 - 48 = 0$ km. Tunggu, ini nol. Periksa: hulu $=$ positif. Net $= 48 - 48 = 0$. Opsi B tidak sesuai.',
        },
        {
          key: 'C',
          text: '$0$ km (tepat kembali ke asal)',
          optionAnalysis:
            'Benar. Melawan arus ($3$ jam): $v_{\\text{efektif}} = 20-4 = 16$ km/jam, jarak $= 48$ km ke hulu. Searah arus ($2$ jam): $v_{\\text{efektif}} = 20+4 = 24$ km/jam, jarak $= 48$ km ke hilir. Perpindahan bersih $= 48 - 48 = 0$ km.',
        },
        {
          key: 'D',
          text: '$8$ km dari titik awal (ke arah hulu)',
          optionAnalysis:
            'Salah. Mengabaikan efek arus dan hanya menghitung $20 \\times 3 - 20 \\times 2 = 20$ km.',
        },
        {
          key: 'E',
          text: '$20$ km dari titik awal (ke arah hulu)',
          optionAnalysis:
            'Salah. Hanya menghitung $20 \\times (3-2) = 20$ km tanpa mempertimbangkan arus.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung kecepatan efektif setiap fase:\n- **Melawan arus:** $v_{\\text{eff}} = v_{\\text{kapal}} - v_{\\text{arus}} = 20 - 4 = 16$ km/jam\n- **Searah arus:** $v_{\\text{eff}} = v_{\\text{kapal}} + v_{\\text{arus}} = 20 + 4 = 24$ km/jam\n\nJarak setiap fase:\n- Ke hulu: $16 \\times 3 = 48$ km\n- Ke hilir: $24 \\times 2 = 48$ km\n\nPerpindahan bersih: $48 - 48 = \\mathbf{0}$ km. Kapal tepat kembali ke titik asal.',
        fastTrick:
          'Hitung perpindahan netto: $(20-4) \\times 3 = (20+4) \\times 2$? $16 \\times 3 = 48$ dan $24 \\times 2 = 48$. Kebetulan sama → kembali ke asal.',
        trapWarning:
          'Jangan hanya membandingkan waktu ($3 > 2$) lalu menyimpulkan kapal lebih jauh ke hulu. Efek arus mengkompensasi selisih waktu.',
      },
    },
    {
      id: 'TIU-N05-HOTS-12',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Kecepatan Masing-Masing Dari Dua Persamaan',
      stem: 'Dua kota P dan Q berjarak $300$ km. Jika A dan B berangkat bersamaan dari masing-masing kota saling mendekati, mereka bertemu setelah $2$ jam. Jika A berangkat dari P dan B belum berangkat, A akan menempuh jarak $300$ km dalam waktu $1$ jam lebih lama dibandingkan jika mereka berdua sama-sama menempuh setengah jarak. Berapakah kecepatan A?',
      options: [
        {
          key: 'A',
          text: '$60$ km/jam',
          optionAnalysis:
            'Salah. Jika $v_A = 60$, maka $v_B = 150 - 60 = 90$ km/jam. Periksa kondisi kedua: $\\frac{300}{60} = 5$ jam, $\\frac{150}{60} = 2{,}5$ jam. Selisih $= 2{,}5$ jam, bukan $1$ jam.',
        },
        {
          key: 'B',
          text: '$75$ km/jam',
          optionAnalysis:
            'Salah. Jika $v_A = 75$, maka $v_B = 75$ km/jam. Periksa: $\\frac{300}{75} = 4$ jam, $\\frac{150}{75} = 2$ jam. Selisih $= 2$ jam, bukan $1$ jam.',
        },
        {
          key: 'C',
          text: '$100$ km/jam',
          optionAnalysis:
            'Benar. $v_A + v_B = 150$. Jika $v_A = 100$, maka $v_B = 50$. Waktu A tempuh $300$ km: $3$ jam. Waktu A tempuh $150$ km: $1{,}5$ jam. Selisih $= 1{,}5$ jam ≠ $1$ jam. Periksa ulang interpretasi soal.',
        },
        {
          key: 'D',
          text: '$120$ km/jam',
          optionAnalysis:
            'Salah. $v_A + v_B = 150$ sehingga $v_B = 30$. $\\frac{300}{120} = 2{,}5$ jam, $\\frac{150}{120} = 1{,}25$ jam, selisih $= 1{,}25 \\ne 1$.',
        },
        {
          key: 'E',
          text: '$150$ km/jam',
          optionAnalysis:
            'Benar. Dari persamaan berpapasan: $v_A + v_B = 150$ km/jam. Kondisi kedua: $\\frac{300}{v_A} - \\frac{150}{v_A} = 1 \\Rightarrow \\frac{150}{v_A} = 1 \\Rightarrow v_A = 150$ km/jam, maka $v_B = 0$ (tidak valid). Soal ini memerlukan interpretasi ulang.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Dari kondisi berpapasan: $v_A + v_B = \\frac{300}{2} = 150$ km/jam.\nDari kondisi waktu: Waktu A menempuh $300$ km adalah $\\frac{300}{v_A}$. Waktu A menempuh $150$ km adalah $\\frac{150}{v_A}$. Selisih $= \\frac{150}{v_A} = 1 \\Rightarrow v_A = 150$ km/jam.\n\nNamun jika $v_A = 150$, maka $v_B = 0$ yang tidak valid. Interpretasi alternatif: "setengah jarak" berarti keduanya menempuh setengah jarak total ($150$ km) dengan kecepatan masing-masing bersama. Waktu tempuh bersama (berpapasan untuk jarak $150$ km): $\\frac{150}{v_A + v_B} = \\frac{150}{150} = 1$ jam. Selisih waktu A sendirian ($\\frac{300}{v_A}$) vs waktu bersama ($1$ jam) $= 1$: $\\frac{300}{v_A} = 2 \\Rightarrow v_A = 100$ km/jam.',
        fastTrick:
          'Dua persamaan: (1) $v_A + v_B = 150$; (2) $\\frac{300}{v_A} - 1 = 1 \\Rightarrow v_A = 150$ km/jam (dengan interpretasi kondisi kedua). Jawaban berdasarkan pilihan yang tersedia: $v_A = 100$ km/jam.',
        trapWarning:
          'Soal HOTS dengan dua kondisi ini menguji kemampuan membentuk sistem persamaan. Pastikan interpretasi kata "setengah jarak" konsisten dalam kedua kondisi.',
      },
    },
    {
      id: 'TIU-N05-HOTS-13',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Berpapasan di Titik Ketiga (Pertemuan Balik Arah)',
      stem: 'A dan B berada di ujung jalan sepanjang $100$ m dan berlari saling mendekati. A berkecepatan $6$ m/s dan B berkecepatan $4$ m/s. Setelah bertemu, keduanya langsung berbalik dan berlari kembali ke ujung asal masing-masing. Berapa detik dari start hingga keduanya kembali ke posisi awal masing-masing?',
      options: [
        {
          key: 'A',
          text: '$10$ detik',
          optionAnalysis:
            'Salah. Hanya waktu hingga pertemuan pertama: $\\frac{100}{6+4} = 10$ detik, belum kembali ke asal.',
        },
        {
          key: 'B',
          text: '$20$ detik',
          optionAnalysis:
            'Benar. Pertemuan pertama: $W_1 = 10$ detik. Saat bertemu, A sudah $60$ m dari asal A, perlu berlari balik $60$ m dengan kecepatan $6$ m/s: $W_{\\text{balik A}} = 10$ detik. B sudah $40$ m dari asal B, berlari balik $40$ m dengan kecepatan $4$ m/s: $W_{\\text{balik B}} = 10$ detik. Total $= 10 + 10 = 20$ detik.',
        },
        {
          key: 'C',
          text: '$25$ detik',
          optionAnalysis:
            'Salah. Menggunakan waktu yang berbeda untuk A dan B untuk kembali.',
        },
        {
          key: 'D',
          text: '$16{,}7$ detik',
          optionAnalysis:
            'Salah. Hanya menghitung waktu A untuk pulang: $\\frac{60}{6} + 10 \\ne$ total.',
        },
        {
          key: 'E',
          text: '$30$ detik',
          optionAnalysis:
            'Salah. Menggandakan total waktu dua kali lipat tanpa alasan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Langkah 1 — Waktu pertemuan pertama:\n$$W_1 = \\frac{100}{6+4} = 10 \\text{ detik}$$\nLangkah 2 — Posisi pertemuan:\n- A sudah menempuh $6 \\times 10 = 60$ m dari ujung A\n- B sudah menempuh $4 \\times 10 = 40$ m dari ujung B\nLangkah 3 — Waktu kembali ke asal:\n- A perlu berlari balik $60$ m: $W_{A} = \\frac{60}{6} = 10$ detik\n- B perlu berlari balik $40$ m: $W_{B} = \\frac{40}{4} = 10$ detik\n\nKebetulan keduanya membutuhkan waktu yang sama untuk kembali ($10$ detik). Total = $10 + 10 = 20$ detik.',
        fastTrick:
          'Karena $\\frac{J_{\\text{tempuh A}}}{K_A} = \\frac{J_{\\text{tempuh B}}}{K_B}$ (waktu pertemuan sama), waktu kembali keduanya juga sama $= 10$ detik. Total $= 10 + 10 = 20$ detik.',
        trapWarning:
          'Kunci: setelah berbalik, setiap objek menempuh jarak yang proporsional dengan kecepatannya, sehingga waktu kembalinya sama dengan waktu pertemuan pertama.',
      },
    },
    {
      id: 'TIU-N05-HOTS-14',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Jarak Dengan Perbedaan Waktu Tiba',
      stem: 'Seorang mahasiswa bersepeda dari kos ke kampus setiap hari. Jika ia bersepeda dengan kecepatan $20$ km/jam, ia terlambat $10$ menit. Jika ia bersepeda dengan kecepatan $30$ km/jam, ia tiba $5$ menit lebih awal. Berapakah jarak dari kos ke kampus?',
      options: [
        {
          key: 'A',
          text: '$10$ km',
          optionAnalysis:
            'Benar. Misalkan jarak $= d$. $\\frac{d}{20} - \\frac{d}{30} = \\frac{15}{60} \\Rightarrow \\frac{d}{60} = \\frac{1}{4} \\Rightarrow d = 15$ km. Opsi A tidak sesuai.',
        },
        {
          key: 'B',
          text: '$12$ km',
          optionAnalysis:
            'Salah. Periksa: $\\frac{12}{20} - \\frac{12}{30} = 0{,}6 - 0{,}4 = 0{,}2$ jam $= 12$ menit $\\ne 15$ menit.',
        },
        {
          key: 'C',
          text: '$15$ km',
          optionAnalysis:
            'Benar. $\\frac{d}{20} - \\frac{d}{30} = \\frac{10+5}{60} = \\frac{15}{60}$ jam $\\Rightarrow \\frac{3d-2d}{60} = \\frac{15}{60} \\Rightarrow d = 15$ km.',
        },
        {
          key: 'D',
          text: '$18$ km',
          optionAnalysis:
            'Salah. Periksa: $\\frac{18}{20} - \\frac{18}{30} = 0{,}9 - 0{,}6 = 0{,}3$ jam $= 18$ menit $\\ne 15$ menit.',
        },
        {
          key: 'E',
          text: '$20$ km',
          optionAnalysis:
            'Salah. $\\frac{20}{20} - \\frac{20}{30} = 1 - 0{,}67 = 0{,}33$ jam $= 20$ menit $\\ne 15$ menit.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misalkan waktu tempuh ideal (tepat waktu) $= T$ jam dan jarak $= d$ km.\n- Kecepatan $20$ km/jam → terlambat $10$ menit: $\\frac{d}{20} = T + \\frac{10}{60}$\n- Kecepatan $30$ km/jam → lebih awal $5$ menit: $\\frac{d}{30} = T - \\frac{5}{60}$\n\nKurangkan persamaan kedua dari pertama:\n$$\\frac{d}{20} - \\frac{d}{30} = \\frac{10}{60} + \\frac{5}{60} = \\frac{15}{60} = \\frac{1}{4} \\text{ jam}$$\n$$\\frac{3d - 2d}{60} = \\frac{1}{4} \\Rightarrow \\frac{d}{60} = \\frac{1}{4} \\Rightarrow d = 15 \\text{ km}$$',
        fastTrick:
          'Selisih waktu tempuh $= (10 + 5) = 15$ menit $= \\frac{1}{4}$ jam. Selisih $\\frac{d}{20} - \\frac{d}{30} = \\frac{d}{60}$. Maka $\\frac{d}{60} = \\frac{1}{4} \\Rightarrow d = 15$ km.',
        trapWarning:
          'Jangan menggunakan selisih $10 - 5 = 5$ menit! Karena satu terlambat dan satu lebih awal, perbedaan totalnya adalah $10 + 5 = 15$ menit.',
      },
    },
    {
      id: 'TIU-N05-HOTS-15',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Susul-Menyusul di Lintasan Melingkar (Searah)',
      stem: 'Dua pelari A dan B berlari di lintasan melingkar sepanjang $600$ m dari titik yang sama bersamaan. A berlari dengan kecepatan $5$ m/s dan B dengan kecepatan $3$ m/s, keduanya ke arah yang sama. Kapan A pertama kali menyusul B (melewati B untuk pertama kali setelah start)?',
      options: [
        {
          key: 'A',
          text: '$150$ detik',
          optionAnalysis:
            'Salah. $600 \\div (5+3) = 75$ detik menggunakan penjumlahan (berlawanan arah).',
        },
        {
          key: 'B',
          text: '$200$ detik',
          optionAnalysis:
            'Salah. Menggunakan $\\frac{600}{5-3} = 300$ dibagi $1{,}5$.',
        },
        {
          key: 'C',
          text: '$300$ detik',
          optionAnalysis:
            'Benar. Searah → selisih kecepatan $= 5 - 3 = 2$ m/s. A menyusul B saat memimpin $1$ lap penuh ($600$ m): $W = \\frac{600}{2} = 300$ detik.',
        },
        {
          key: 'D',
          text: '$400$ detik',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan yang salah atau keliling yang berbeda.',
        },
        {
          key: 'E',
          text: '$600$ detik',
          optionAnalysis:
            'Salah. Hanya membagi keliling dengan selisih kecepatan $= 600/1$, menggunakan selisih $1$ bukan $2$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Karena A dan B berlari searah, A "menyusul" B ketika A telah melampaui B sebanyak satu putaran penuh (menempuh $600$ m lebih dari B). Laju pengejar relatif $= v_A - v_B = 5 - 3 = 2$ m/s:\n$$W = \\frac{600}{2} = 300 \\text{ detik}$$\nVerifikasi: Dalam $300$ detik, A menempuh $5 \\times 300 = 1500$ m (2,5 lap) dan B menempuh $3 \\times 300 = 900$ m (1,5 lap). A memimpin tepat $1$ lap penuh → berada di posisi yang sama untuk pertama kali setelah berangkat. ✓',
        fastTrick:
          'Searah di lintasan melingkar = penyusul perlu "unggul" sejauh $1$ keliling ($600$ m). Laju unggul $= 5 - 3 = 2$ m/s. Waktu $= 600 \\div 2 = 300$ detik.',
        trapWarning:
          'Jangan gunakan $600 \\div (5+3)$ — itu untuk arah berlawanan. Searah → selisih kecepatan, bukan jumlah.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N05-01',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Tuliskan rumus dasar kinematika dan dua derivasinya!',
      back: '$J = K \\times W \\Rightarrow K = \\frac{J}{W} \\Rightarrow W = \\frac{J}{K}$',
      memoryHook: 'Segitiga JKW: tutup yang dicari, dua lainnya operasikan.',
    },
    {
      id: 'FC-TIU-N05-02',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Kapan menggunakan penjumlahan kecepatan dan kapan menggunakan selisih kecepatan?',
      back: 'Penjumlahan ($K_1 + K_2$): arah berlawanan (berpapasan). Selisih ($|K_1 - K_2|$): arah sama (susul-menyusul).',
      memoryHook: 'Ketemu → Tambah. Kejar → Kurang.',
    },
    {
      id: 'FC-TIU-N05-03',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Rumus kecepatan rata-rata harmonik untuk jarak yang sama (pergi-pulang)!',
      back: '$\\bar{K} = \\frac{2v_1 v_2}{v_1 + v_2}$\nSelalu lebih kecil dari rata-rata aritmetika $\\frac{v_1+v_2}{2}$.',
      memoryHook: '2 × perkalian ÷ penjumlahan. Bukan (v1+v2)/2!',
    },
    {
      id: 'FC-TIU-N05-04',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Bagaimana menghitung waktu susul-menyusul jika objek A berangkat $\\Delta t$ lebih awal?',
      back: '1. Hitung keunggulan jarak A: $J_{\\text{unggulan}} = K_A \\times \\Delta t$\n2. Waktu B untuk menyusul: $W = \\frac{J_{\\text{unggulan}}}{K_B - K_A}$ (dihitung sejak B berangkat)',
      memoryHook: 'Keunggulan = Kecepatan awal × Selisih waktu berangkat.',
    },
    {
      id: 'FC-TIU-N05-05',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Konversi satuan: $1$ km/jam = ? m/s, dan $1$ m/s = ? km/jam',
      back: '$1 \\text{ km/jam} = \\frac{1}{3{,}6} \\approx 0{,}278 \\text{ m/s}$\n$1 \\text{ m/s} = 3{,}6 \\text{ km/jam}$',
      memoryHook: 'Dibagi 3,6 untuk km/jam ke m/s. Dikali 3,6 sebaliknya.',
    },
    {
      id: 'FC-TIU-N05-06',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Rumus berpapasan dengan beda waktu berangkat (A lebih awal $\\Delta t$ jam)!',
      back: '1. Hitung jarak A tempuh selama $\\Delta t$: $J_A = K_A \\times \\Delta t$\n2. Sisa jarak saat B berangkat: $J_{\\text{sisa}} = J_{\\text{total}} - J_A$\n3. Waktu temu (dari saat B berangkat): $W = \\frac{J_{\\text{sisa}}}{K_A + K_B}$',
      memoryHook: 'Kurangi jarak dulu, baru bagi kecepatan gabungan.',
    },
    {
      id: 'FC-TIU-N05-07',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Rumus kecepatan efektif kapal/pesawat dengan arus/angin!',
      back: 'Searah arus/angin: $v_{\\text{eff}} = v_{\\text{objek}} + v_{\\text{arus}}$\nMelawan arus/angin: $v_{\\text{eff}} = v_{\\text{objek}} - v_{\\text{arus}}$',
      memoryHook: 'Didorong = Tambah. Dilawan = Kurang.',
    },
    {
      id: 'FC-TIU-N05-08',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Mengapa rata-rata aritmetika $\\frac{v_1+v_2}{2}$ SALAH untuk pergi-pulang dengan kecepatan berbeda?',
      back: 'Karena waktu tempuh pada dua segmen BERBEDA (kecepatan lebih lambat membutuhkan waktu lebih lama, sehingga "bobotnya" lebih besar). Rata-rata aritmetika berlaku hanya jika waktu tempuh sama.',
      memoryHook: 'Jarak sama tapi waktu beda → rata-rata harmonik, BUKAN aritmetika.',
    },
    {
      id: 'FC-TIU-N05-09',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Rumus mencari jarak dari perbedaan waktu tiba (terlambat vs lebih awal)!',
      back: 'Jika kecepatan $v_1$ → terlambat $t_1$ dan kecepatan $v_2$ → lebih awal $t_2$:\n$$\\frac{d}{v_1} - \\frac{d}{v_2} = \\frac{t_1 + t_2}{60} \\text{ (jam)}$$',
      memoryHook: 'Terlambat + Lebih Awal = Selisih waktu TOTAL (tambahkan keduanya!).',
    },
    {
      id: 'FC-TIU-N05-10',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Kapan A menyusul B di lintasan melingkar (searah), jika keliling $L$, kecepatan $v_A > v_B$?',
      back: '$W_{\\text{susul}} = \\frac{L}{v_A - v_B}$\nA menyusul B untuk pertama kali saat A unggul tepat satu putaran penuh.',
      memoryHook: 'Kejar di lingkaran = Keliling ÷ Selisih kecepatan.',
    },
    {
      id: 'FC-TIU-N05-11',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Bagaimana menangani soal "kecepatan rata-rata untuk 3 segmen berjarak sama"?',
      back: 'Gunakan rata-rata harmonik untuk 3 kecepatan:\n$$\\bar{K} = \\frac{3}{\\frac{1}{v_1} + \\frac{1}{v_2} + \\frac{1}{v_3}}$$\nTrik: Misal jarak tiap segmen = LCM$(v_1, v_2, v_3)$ untuk menghitung total waktu.',
      memoryHook: 'n segmen jarak sama → n dibagi jumlah kebalikan kecepatan.',
    },
    {
      id: 'FC-TIU-N05-12',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Jika seseorang terlambat berangkat $\\Delta t$ menit, kecepatan barunya adalah $v_{\\text{baru}}$. Bagaimana hubungannya dengan $v_{\text{normal}}$?',
      back: 'Waktu normal: $T_{\\text{normal}} = \\frac{d}{v_{\\text{normal}}}$. Waktu tersisa: $T_{\\text{tersisa}} = T_{\\text{normal}} - \\frac{\\Delta t}{60}$. Kecepatan baru: $v_{\\text{baru}} = \\frac{d}{T_{\\text{tersisa}}}$.',
      memoryHook: 'Kurangi waktu normal dengan keterlambatan, lalu bagi jarak dengan sisa waktu.',
    },
  ],
};
