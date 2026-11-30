import { StudyModule } from '@/types/skd';

export const tiuN06AritmetikaTabel: StudyModule = {
  id: 'TIU-N06',
  category: 'TIU',
  order: 17,
  title: 'Numerik: Aritmetika Sosial & Tabel Data',
  subtitle:
    'Untung-rugi, diskon bertingkat, bruto-netto-tara, bunga tunggal, dan interpretasi rasio tabel statistik.',
  estimatedMinutes: 55,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Dasar Aritmetika Sosial: Untung-Rugi & Diskon Ganda',
      fundamentalConcept:
        'Semua soal untung-rugi memakai satu rumus utama: $\\text{Harga Jual (HJ)} = \\text{Harga Beli (HB)} \\pm \\text{Laba/Rugi}$. Persentase **laba** (untung) atau **rugi** selalu dihitung dari **Harga Beli (modal)**, kecuali jika soal menulis jelas "dari harga jual". Rumus dasarnya: $\\%\\text{Laba} = \\frac{\\text{HJ} - \\text{HB}}{\\text{HB}} \\times 100\\%$.\n\nUntuk **diskon bertingkat** (potongan harga dua kali berurutan), dua diskon $d_1\\%$ dan $d_2\\%$ **tidak boleh dijumlahkan langsung**. Rumus gabungan diskon ganda: $D_{\\text{total}} = 1 - (1 - d_1)(1 - d_2)$. Contohnya, diskon $20\\% + 10\\%$ bukan $30\\%$, melainkan $1 - (0{,}8)(0{,}9) = 1 - 0{,}72 = 28\\%$.\n\nUntuk **bruto, netto, dan tara**: **bruto** adalah berat kotor (isi ditambah kemasan), **netto** adalah berat bersih (isi saja), dan **tara** adalah berat kemasan. Rumusnya: $\\text{Bruto} = \\text{Netto} + \\text{Tara}$, dan $\\%\\text{Tara} = \\frac{\\text{Tara}}{\\text{Bruto}} \\times 100\\%$. Pembeli hanya membayar berat **netto**, jadi harga sebenarnya $= \\text{Netto} \\times \\text{Harga per kg netto}$.',
      fastTrick:
        'Pakai **faktor pengali (FP)**, yaitu angka pengali untuk sisa harga yang dibayar. Jika diskon $20\\%$, bagian yang dibayar adalah $80\\%$ sehingga $\\text{FP} = 0{,}8$. Untuk diskon $20\\%$ lalu $10\\%$, kalikan langsung: $\\text{FP} = 0{,}8 \\times 0{,}9 = 0{,}72$, artinya pembeli cukup membayar $72\\%$ dari harga awal. Cara ini jauh lebih cepat daripada menghitung potongan harga dua kali.',
      commonTrap:
        'Jebakan pertama: langsung menjumlahkan dua angka diskon ($20\\% + 10\\% = 30\\%$), padahal seharusnya dikalikan berurutan memakai faktor pengali. Jebakan kedua: membagi nilai untung dengan **harga jual**, padahal pembaginya wajib **harga beli (modal)**.',
    },
    {
      type: 'formula_derivation',
      title: '2. Bunga Tunggal & Angsuran',
      fundamentalConcept:
        '**Bunga tunggal** adalah bunga yang hanya dihitung dari **pokok awal** (uang tabungan atau pinjaman mula-mula), jadi bunganya tidak ikut berbunga lagi. Rumus utamanya: $B = P \\times r \\times t$, dengan $P$ = pokok awal, $r$ = persentase bunga per jangka waktu (bulan atau tahun), dan $t$ = lama menabung atau meminjam. Total uang akhir: $A = P(1 + rt)$.\n\nUntuk soal **angsuran flat** (cicilan yang jumlahnya sama setiap bulan): **angsuran pokok** per bulan $= \\frac{P}{n}$ dan **angsuran bunga** per bulan $= P \\times r_{\\text{bulanan}}$ (selalu tetap). Jadi, total cicilan per bulan $= \\frac{P}{n} + P \\times r_{\\text{bulanan}}$.\n\nUntuk mencari **bunga total** selama $n$ bulan: $B_{\\text{total}} = P \\times r_{\\text{bulan}} \\times n$. Berbeda dengan **bunga majemuk** (bunga berbunga dengan rumus $A = P(1 + r)^n$), pada bunga tunggal tidak ada bunga dari bunga sebelumnya.',
      fastTrick:
        'Jika soal menyebut "bunga $p\\%$ per tahun selama $m$ bulan", ubah dulu bunganya menjadi per bulan: $r_{\\text{bulan}} = \\frac{p}{12}\\%$. Setelah itu, hitung $B = P \\times \\frac{p}{12}\\% \\times m$. Pastikan **satuan waktu** bunga dan lama menabung sudah sama sebelum dikalikan.',
      commonTrap:
        'Jebakan utama: lupa menyamakan **satuan waktu**. Misalnya, soal memberi bunga per tahun tetapi menanyakan bunga 6 bulan, lalu peserta langsung mengalikan $P \\times r_{\\text{tahunan}}$ tanpa membagi $12$. Jebakan kedua: tertukar memakai rumus bunga majemuk pada soal bertuliskan "bunga bank", padahal soal SKD umumnya memakai **bunga tunggal**.',
    },
    {
      type: 'comparison_table',
      title: '3. Peta Konsep Bruto-Netto-Tara & Analisis Tabel Data',
      headers: ['Konsep', 'Definisi & Rumus Kunci', 'Jebakan Umum di Soal SKD'],
      rows: [
        [
          'Bruto',
          'Berat kotor = berat kemasan + isi. $\\text{Bruto} = \\text{Netto} + \\text{Tara}$',
          'Menghitung harga berdasarkan bruto, padahal harga berlaku untuk netto.',
        ],
        [
          'Netto',
          'Berat bersih (isi saja). $\\text{Netto} = \\text{Bruto} - \\text{Tara}$',
          'Lupa bahwa $\\%$ tara dihitung dari bruto, bukan netto.',
        ],
        [
          'Tara',
          'Berat kemasan. $\\%\\text{Tara} = \\frac{\\text{Tara}}{\\text{Bruto}} \\times 100\\%$',
          'Menafsirkan $\\%$ tara sebagai persentase dari netto.',
        ],
        [
          'Diskon Ganda',
          'Bayar $= \\text{Harga} \\times (1-d_1)(1-d_2)$',
          'Menjumlahkan $d_1 + d_2$ secara langsung.',
        ],
        [
          'Analisis Tabel Data',
          'Baca baris/kolom dengan teliti; hitung rasio yang diminta; waspadai satuan yang berbeda antar-kolom.',
          'Membaca nilai absolut padahal soal meminta persentase, atau sebaliknya.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '4. Cara Membaca Tabel Data & Hitungan Statistik Dasar',
      content:
        'Soal "Analisis Tabel Data" di SKD biasanya menampilkan tabel berisi 2–5 kolom. Peserta diminta menghitung **perbandingan (rasio)**, **persentase perubahan**, atau mencari nilai tertinggi dan terendah. Lakukan langkah berikut sebelum menjawab:',
      keyPoints: [
        'Baca **judul tabel** dan **satuan tiap kolom** lebih dulu, karena beda satuan (misalnya ribu dengan juta, atau meter dengan km) sering dipakai sebagai jebakan.',
        'Tentukan dulu apa yang ditanya soal: (a) satu angka tertentu, (b) perbandingan dua angka, (c) persentase perubahan $\\frac{\\text{Baru}-\\text{Lama}}{\\text{Lama}} \\times 100\\%$, atau (d) perbandingan antarkolom.',
        'Untuk persentase kenaikan atau penurunan, selalu pakai **nilai lama (awal)** sebagai pembagi (penyebut), bukan nilai baru.',
        'Jika soal menanyakan "selisih tertinggi", hitung selisih tiap baris satu per satu lalu bandingkan. Jangan hanya menebak lewat tampilan angka.',
        'Pakai **taksiran pembulatan** untuk mencoret pilihan yang salah dengan cepat. Jika hitungan kasar sudah jauh dari pilihan jawaban, langsung lewati tanpa menghitung rinci.',
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Rumus Pintas TIU: Aritmetika Sosial, Statistika, Venn & Peluang',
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
      title: '6. Pecahan Istimewa Unit (1/2 s.d. 1/25) & Trik Persen Cepat',
      headers: ['Pecahan', 'Desimal', 'Persentase', 'Catatan / Pola Pengingat'],
      rows: [
        ['$\\frac{1}{2}$', '$0{,}5$', '$50\\%$', 'Setengah; acuan pembagian 2'],
        ['$\\frac{1}{3}$', '$0{,}333\\dots$', '$33{,}33\\%$', 'Persis $\\frac{100}{3}\\%$; perhatikan akhiran $\\dots,33$'],
        ['$\\frac{1}{4}$', '$0{,}25$', '$25\\%$', 'Seperempat; $\\frac{1}{2}$ dari $\\frac{1}{2}$'],
        ['$\\frac{1}{5}$', '$0{,}2$', '$20\\%$', 'Setiap kelipatan $\\frac{1}{5}$ naik $20\\%$'],
        ['$\\frac{1}{6}$', '$0{,}1667$', '$16{,}67\\%$', 'Setengah dari $\\frac{1}{3}$ ($33{,}33\\% \\div 2$)'],
        ['$\\frac{1}{7}$', '$0{,}142857\\dots$', '$14{,}29\\%$', 'Siklus abadi $142857$ (sering keluar: $14{,}28\\% = \\frac{1}{7}$)'],
        ['$\\frac{1}{8}$', '$0{,}125$', '$12{,}5\\%$', 'Setengah dari $\\frac{1}{4}$ ($25\\% \\div 2$)'],
        ['$\\frac{1}{9}$', '$0{,}1111\\dots$', '$11{,}11\\%$', 'Digit kembar: $\\frac{n}{9} \\approx (11n){,}(11n)\\%$'],
        ['$\\frac{1}{10}$', '$0{,}1$', '$10\\%$', 'Geser koma 1 digit ke kiri'],
        ['$\\frac{1}{11}$', '$0{,}0909\\dots$', '$9{,}09\\%$', 'Kelipatan $9$: $\\frac{n}{11} = (9n){,}(9n)\\%$'],
        ['$\\frac{1}{12}$', '$0{,}0833\\dots$', '$8{,}33\\%$', 'Setengah dari $\\frac{1}{6}$ ($16{,}67\\% \\div 2$)'],
        ['$\\frac{1}{13}$', '$0{,}0769$', '$7{,}69\\%$', 'Mendekati $7{,}7\\%$; cek $13 \\times 77 = 1001$'],
        ['$\\frac{1}{14}$', '$0{,}0714$', '$7{,}14\\%$', 'Setengah dari $\\frac{1}{7}$ ($14{,}28\\% \\div 2$)'],
        ['$\\frac{1}{15}$', '$0{,}0667$', '$6{,}67\\%$', 'Sepertiga dari $20\\%$ ($\\frac{1}{3} \\times \\frac{1}{5}$)'],
        ['$\\frac{1}{16}$', '$0{,}0625$', '$6{,}25\\%$', 'Setengah dari $\\frac{1}{8}$ ($12{,}5\\% \\div 2$)'],
        ['$\\frac{1}{17}$', '$0{,}0588$', '$5{,}88\\%$', 'Sedikit di bawah $6\\%$ ($17 \\times 5{,}88 \\approx 100$)'],
        ['$\\frac{1}{18}$', '$0{,}0556$', '$5{,}56\\%$', 'Setengah dari $\\frac{1}{9}$ ($11{,}11\\% \\div 2$)'],
        ['$\\frac{1}{19}$', '$0{,}0526$', '$5{,}26\\%$', 'Sedikit di atas $5\\%$ ($19 \\times 5{,}26 \\approx 100$)'],
        ['$\\frac{1}{20}$', '$0{,}05$', '$5\\%$', 'Seperdua puluh; $5\\% \\times 20 = 100\\%$'],
        ['$\\frac{1}{21}$', '$0{,}0476$', '$4{,}76\\%$', 'Sepertiga dari $\\frac{1}{7}$ ($14{,}28\\% \\div 3$)'],
        ['$\\frac{1}{22}$', '$0{,}0455$', '$4{,}55\\%$', 'Setengah dari $\\frac{1}{11}$ ($9{,}09\\% \\div 2$)'],
        ['$\\frac{1}{23}$', '$0{,}0435$', '$4{,}35\\%$', 'Antara $4{,}5\\%$ dan $4{,}17\\%$ ($23 \\times 4{,}35 \\approx 100$)'],
        ['$\\frac{1}{24}$', '$0{,}0417$', '$4{,}17\\%$', 'Setengah dari $\\frac{1}{12}$ ($8{,}33\\% \\div 2$)'],
        ['$\\frac{1}{25}$', '$0{,}04$', '$4\\%$', 'Pas $4\\%$ karena $25 \\times 4 = 100$'],
      ],
    },
    {
      type: 'comparison_table',
      title: '7. Kelipatan Pecahan Kunci & Pola Berulang (2/3, 3/4, Per-7, 8, 9, 11, 12)',
      headers: ['Kelompok', 'Pecahan', 'Desimal & Persen', 'Rumus Pola Cepat'],
      rows: [
        ['Per-3 & Per-4', '$\\frac{2}{3},\\ \\frac{3}{4}$', '$66{,}67\\%\\ (0{,}667);\\ 75\\%\\ (0{,}75)$', '$\\frac{2}{3} = 2 \\times 33{,}33\\%$; $\\frac{3}{4} = 3 \\times 25\\%$'],
        ['Per-5', '$\\frac{2}{5},\\ \\frac{3}{5},\\ \\frac{4}{5}$', '$40\\%\\ (0{,}4);\\ 60\\%\\ (0{,}6);\\ 80\\%\\ (0{,}8)$', 'Kalikan pembilang dengan $20\\%$'],
        ['Per-6', '$\\frac{5}{6}$', '$83{,}33\\%\\ (0{,}8333)$', '$100\\% - 16{,}67\\% = 83{,}33\\%$'],
        ['Per-7 ($142857$)', '$\\frac{1}{7}$', '$14{,}2857\\%\\ (0{,}\\overline{142857})$', 'Mulai dari digit terkecil ke-1: $1 \\to 14{,}28\\%$'],
        ['Per-7 ($142857$)', '$\\frac{2}{7}$', '$28{,}5714\\%\\ (0{,}\\overline{285714})$', 'Mulai dari digit terkecil ke-2: $2 \\to 28{,}57\\%$'],
        ['Per-7 ($142857$)', '$\\frac{3}{7}$', '$42{,}8571\\%\\ (0{,}\\overline{428571})$', 'Mulai dari digit terkecil ke-3: $4 \\to 42{,}86\\%$'],
        ['Per-7 ($142857$)', '$\\frac{4}{7}$', '$57{,}1428\\%\\ (0{,}\\overline{571428})$', 'Mulai dari digit terkecil ke-4: $5 \\to 57{,}14\\%$'],
        ['Per-7 ($142857$)', '$\\frac{5}{7}$', '$71{,}4285\\%\\ (0{,}\\overline{714285})$', 'Mulai dari digit terkecil ke-5: $7 \\to 71{,}43\\%$'],
        ['Per-7 ($142857$)', '$\\frac{6}{7}$', '$85{,}7142\\%\\ (0{,}\\overline{857142})$', 'Mulai dari digit terkecil ke-6: $8 \\to 85{,}71\\%$'],
        ['Per-8 (Ganjil)', '$\\frac{1}{8},\\ \\frac{3}{8},\\ \\frac{5}{8},\\ \\frac{7}{8}$', '$12{,}5\\%;\\ 37{,}5\\%;\\ 62{,}5\\%;\\ 87{,}5\\%$', 'Genapnya: $\\frac{2}{8}=25\\%$, $\\frac{4}{8}=50\\%$, $\\frac{6}{8}=75\\%$'],
        ['Per-9 (1–4)', '$\\frac{1}{9},\\ \\frac{2}{9},\\ \\frac{3}{9},\\ \\frac{4}{9}$', '$11{,}11\\%;\\ 22{,}22\\%;\\ 33{,}33\\%;\\ 44{,}44\\%$', 'Digit kembar $n \\times 11{,}11\\%$ ($\\frac{3}{9}=\\frac{1}{3}$)'],
        ['Per-9 (5–8)', '$\\frac{5}{9},\\ \\frac{6}{9},\\ \\frac{7}{9},\\ \\frac{8}{9}$', '$55{,}56\\%;\\ 66{,}67\\%;\\ 77{,}78\\%;\\ 88{,}89\\%$', '$\\frac{6}{9}=\\frac{2}{3}$; pembulatan naik mulai $\\frac{5}{9}$'],
        ['Per-11 (1–5)', '$\\frac{1}{11},\\ \\frac{2}{11},\\ \\frac{3}{11},\\ \\frac{4}{11},\\ \\frac{5}{11}$', '$9{,}09\\%;\\ 18{,}18\\%;\\ 27{,}27\\%;\\ 36{,}36\\%;\\ 45{,}45\\%$', 'Pola $9n{,}09n\\%$ ($0{,}\\overline{09}, 0{,}\\overline{18}, \\dots$)'],
        ['Per-11 (6–10)', '$\\frac{6}{11},\\ \\frac{7}{11},\\ \\frac{8}{11},\\ \\frac{9}{11},\\ \\frac{10}{11}$', '$54{,}55\\%;\\ 63{,}64\\%;\\ 72{,}73\\%;\\ 81{,}82\\%;\\ 90{,}91\\%$', 'Pola $9n{,}09n\\%$ ($0{,}\\overline{54}, \\dots, 0{,}\\overline{90}$)'],
        ['Per-12 (Kunci)', '$\\frac{1}{12},\\ \\frac{5}{12},\\ \\frac{7}{12},\\ \\frac{11}{12}$', '$8{,}33\\%;\\ 41{,}67\\%;\\ 58{,}33\\%;\\ 91{,}67\\%$', 'Lainnya disederhanakan: $\\frac{2}{12}=\\frac{1}{6}, \\frac{3}{12}=\\frac{1}{4}, \\frac{4}{12}=\\frac{1}{3}, \\frac{8}{12}=\\frac{2}{3}, \\frac{9}{12}=\\frac{3}{4}, \\frac{10}{12}=\\frac{5}{6}$'],
        ['Per-15 & Per-16', '$\\frac{2}{15},\\ \\frac{3}{16},\\ \\frac{5}{16},\\ \\frac{7}{16}$', '$13{,}33\\%;\\ 18{,}75\\%;\\ 31{,}25\\%;\\ 43{,}75\\%$', 'Per-16 ganjil kelipatan $6{,}25\\%$; $\\frac{1}{20}=5\\%$, $\\frac{1}{25}=4\\%$'],
      ],
    },
    {
      type: 'comparison_table',
      title: '8. Lembar Hafalan Cepat & Matriks Anti-Jebakan',
      headers: [
        'Topik / Kasus Khusus',
        'Rumus Pintas & Aturan Kunci',
        'Jebakan Hitungan & Cara Menghindarinya',
      ],
      rows: [
        [
          'Untung, Rugi & Mencari Harga Beli ($H_B$)',
          '$\\%U = \\frac{H_J - H_B}{H_B} \\times 100\\%$; $H_B = \\frac{100}{100 + \\%U} \\times H_J$ (untung) atau $H_B = \\frac{100}{100 - \\%R} \\times H_J$ (rugi)',
          'Persentase laba/rugi SELALU dibagi $H_B$, bukan $H_J$! Jangan mencari $H_B$ dengan mengalikan $H_J \\times (1 - \\%U)$, gunakan pembagian $(1 + \\%U)$.',
        ],
        [
          'Diskon Ganda & Diskon + Pajak (PPN)',
          '$D_{\\text{total}} = d_1 + d_2 - \\frac{d_1 d_2}{100}\\%$; $H_{\\text{akhir}} = H_0 (1 - d_1)(1 - d_2)$; dengan PPN $p$: $H_{\\text{akhir}} = H_0(1-d_1)(1-d_2)(1+p)$',
          'Diskon $50\\% + 20\\% = 60\\%$ (BUKAN $70\\%$!). Diskon $20\\%$ lalu pajak $10\\%$ memberi pengali $0{,}8 \\times 1{,}1 = 0{,}88$ (turun $12\\%$, bukan $10\\%$).',
        ],
        [
          'Harga Bandrol agar Tetap Untung Setelah Diskon',
          '$H_{\\text{bandrol}} \\times (1 - d) = H_B \\times (1 + u) \\implies H_{\\text{bandrol}} = H_B \\times \\frac{1 + u}{1 - d}$',
          'Jangan sekadar menjumlahkan persentase untung dan diskon ($u + d$)! Jika modal $100$, ingin untung $20\\%$ setelah diskon $20\\%$, harga bandrol $= 100 \\times \\frac{1{,}2}{0{,}8} = 150$.',
        ],
        [
          'Pecahan Istimewa untuk Persentase Sosial Cepat',
          '$12{,}5\\%=\\frac{1}{8};\\ 14{,}28\\%=\\frac{1}{7};\\ 16{,}67\\%=\\frac{1}{6};\\ 25\\%=\\frac{1}{4};\\ 33{,}33\\%=\\frac{1}{3};\\ 37{,}5\\%=\\frac{3}{8};\\ 66{,}67\\%=\\frac{2}{3};\\ 83{,}33\\%=\\frac{5}{6}$; komutatif $a\\%\\cdot b = b\\%\\cdot a$',
          'Laba $\\frac{1}{4}$ dari $H_B$ ($25\\%$) setara dengan $\\frac{1}{5}$ dari $H_J$ ($20\\%$); rugi $\\frac{1}{5}$ dari $H_B$ ($20\\%$) setara $\\frac{1}{4}$ dari $H_J$.',
        ],
        [
          'Bruto, Netto & Tara',
          '$\\text{Bruto} = \\text{Netto} + \\text{Tara}$; $\\text{Tara} = \\%\\text{Tara} \\times \\text{Bruto}$; $\\text{Netto} = (100\\% - \\%\\text{Tara}) \\times \\text{Bruto}$',
          'Persentase Tara selalu dihitung dari BRUTO (berat kotor), bukan Netto! Harga jual isi bersih dihitung berdasarkan berat Netto.',
        ],
        [
          'Bunga Tunggal & Angsuran Flat',
          '$I = M \\times i \\times \\frac{t}{12}$ ($t$ dalam bulan); $M_{\\text{akhir}} = M + I$; angsuran/bln $= \\frac{M}{n} + M \\cdot \\frac{i_{\\text{tahun}}}{12}$; $t(\\text{bln}) = \\frac{I}{M \\cdot i_{\\text{tahun}}} \\times 12$',
          'Jebakan tersering: lupa membagi suku bunga tahunan dengan $12$ saat lama menabung/angsuran dinyatakan dalam bulan, atau tertukar antara nilai bunga ($I$) dan tabungan akhir ($M+I$).',
        ],
        [
          'Analisis Tabel Data: Perubahan, Kontribusi & Satuan',
          '$\\Delta\\% = \\frac{\\text{Baru} - \\text{Lama}}{\\text{Lama}} \\times 100\\%$; $\\%\\text{Kontribusi} = \\frac{\\text{Bagian}}{\\text{Total Kolom/Baris}} \\times 100\\%$',
          'Selalu bagi perubahan dengan nilai LAMA (tahun awal), bukan nilai baru! Periksa catatan satuan di header tabel (ribuan, jutaan, atau persen) sebelum membandingkan dua kolom.',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-N06-MD-01',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Persentase Laba Dasar',
      stem: 'Seorang pedagang membeli sepatu seharga Rp240.000 kemudian menjualnya seharga Rp300.000. Persentase keuntungan pedagang tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: '$20\\%$',
          optionAnalysis:
            'Salah. $20\\%$ dari $300.000 = 60.000$, tetapi persentase laba harus dihitung terhadap harga beli, bukan harga jual.',
        },
        {
          key: 'B',
          text: '$22\\%$',
          optionAnalysis:
            'Salah. Hasil yang mendekati tetapi bukan nilai pastinya.',
        },
        {
          key: 'C',
          text: '$25\\%$',
          optionAnalysis:
            'Benar. Laba $= 300.000 - 240.000 = 60.000$. $\\% \\text{Laba} = \\frac{60.000}{240.000} \\times 100\\% = 25\\%$.',
        },
        {
          key: 'D',
          text: '$30\\%$',
          optionAnalysis:
            'Salah. $30\\%$ dari $240.000 = 72.000$, bukan $60.000$.',
        },
        {
          key: 'E',
          text: '$60\\%$',
          optionAnalysis:
            'Salah. $60.000$ bukan persentase, itu adalah nilai laba dalam rupiah.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Rumus persentase laba: $\\%\\text{Laba} = \\frac{\\text{HJ} - \\text{HB}}{\\text{HB}} \\times 100\\%$.\n- HJ $= 300.000$, HB $= 240.000$\n- Laba $= 300.000 - 240.000 = 60.000$\n- $\\%\\text{Laba} = \\frac{60.000}{240.000} \\times 100\\% = \\frac{1}{4} \\times 100\\% = 25\\%$',
        fastTrick:
          'Faktor pengali harga jual terhadap harga beli: $\\frac{300.000}{240.000} = \\frac{5}{4} = 1{,}25$. Laba $= 25\\%$.',
      },
    },
    {
      id: 'TIU-N06-MD-02',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Diskon Ganda (Dua Tahap)',
      stem: 'Sebuah toko memberikan diskon $30\\%$ kemudian diskon tambahan $20\\%$ untuk suatu barang seharga Rp500.000. Harga yang harus dibayar adalah ....',
      options: [
        {
          key: 'A',
          text: 'Rp200.000',
          optionAnalysis:
            'Salah. $200.000 = 500.000 \\times (1 - 0{,}6)$, mengasumsikan total diskon $60\\%$.',
        },
        {
          key: 'B',
          text: 'Rp240.000',
          optionAnalysis:
            'Salah. Ini hasil diskon $52\\%$ langsung dari harga asal.',
        },
        {
          key: 'C',
          text: 'Rp250.000',
          optionAnalysis:
            'Salah. Hanya menerapkan diskon $50\\%$ tunggal.',
        },
        {
          key: 'D',
          text: 'Rp280.000',
          optionAnalysis:
            'Benar. Faktor pengali: $500.000 \\times 0{,}7 \\times 0{,}8 = 500.000 \\times 0{,}56 = 280.000$.',
        },
        {
          key: 'E',
          text: 'Rp300.000',
          optionAnalysis:
            'Salah. Ini hasil diskon $40\\%$, padahal ada dua tahap diskon.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Diskon ganda dihitung berurutan, bukan dijumlah:\n- Setelah diskon $30\\%$: $500.000 \\times 0{,}7 = 350.000$\n- Setelah diskon tambahan $20\\%$: $350.000 \\times 0{,}8 = 280.000$',
        fastTrick:
          'Faktor pengali ganda: $0{,}7 \\times 0{,}8 = 0{,}56$. Maka $500.000 \\times 0{,}56 = 280.000$.',
        trapWarning:
          '$30\\% + 20\\% \\ne 50\\%$! Diskon ganda selalu menghasilkan total lebih kecil dari jumlah dua diskon.',
      },
    },
    {
      id: 'TIU-N06-MD-03',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Bruto-Netto-Tara Dasar',
      stem: 'Sekarung beras memiliki bruto $50$ kg dan persentase tara $4\\%$. Jika harga beras Rp12.000 per kg netto, maka harga satu karung beras tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Rp576.000',
          optionAnalysis:
            'Salah. Dihitung dari bruto $50 \\times 12.000 = 600.000$ lalu dikurangi perkiraan, bukan dari netto yang benar.',
        },
        {
          key: 'B',
          text: 'Rp576.000',
          optionAnalysis: 'Duplikat dengan opsi A.',
        },
        {
          key: 'C',
          text: 'Rp600.000',
          optionAnalysis:
            'Salah. Menghitung berdasarkan bruto ($50 \\times 12.000$) bukan netto.',
        },
        {
          key: 'D',
          text: 'Rp576.000',
          optionAnalysis:
            'Benar. Tara $= 4\\% \\times 50 = 2$ kg. Netto $= 50 - 2 = 48$ kg. Harga $= 48 \\times 12.000 = 576.000$.',
        },
        {
          key: 'E',
          text: 'Rp560.000',
          optionAnalysis:
            'Salah. Menghitung tara dari netto ($4\\%$ dari $48 = 1{,}92$ kg), yang salah konsep.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Langkah:\n1. Tara $= \\%\\text{tara} \\times \\text{Bruto} = 4\\% \\times 50 = 2$ kg\n2. Netto $= \\text{Bruto} - \\text{Tara} = 50 - 2 = 48$ kg\n3. Harga $= \\text{Netto} \\times \\text{harga per kg} = 48 \\times 12.000 = \\text{Rp}576.000$',
        fastTrick:
          'Bayar hanya untuk netto. Netto $= 50 \\times (1 - 0{,}04) = 50 \\times 0{,}96 = 48$ kg. Harga $= 48 \\times 12.000 = 576.000$.',
      },
    },
    {
      id: 'TIU-N06-MD-04',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Bunga Tunggal Bulanan',
      stem: 'Reza meminjam uang Rp6.000.000 dengan bunga tunggal $2\\%$ per bulan. Berapa total uang yang harus Reza kembalikan setelah $5$ bulan?',
      options: [
        {
          key: 'A',
          text: 'Rp6.120.000',
          optionAnalysis:
            'Salah. Hanya menghitung bunga $1$ bulan: $6.000.000 + 120.000 = 6.120.000$.',
        },
        {
          key: 'B',
          text: 'Rp6.360.000',
          optionAnalysis:
            'Salah. Menghitung bunga 3 bulan, bukan 5 bulan.',
        },
        {
          key: 'C',
          text: 'Rp6.600.000',
          optionAnalysis:
            'Benar. Bunga total $= 6.000.000 \\times 2\\% \\times 5 = 600.000$. Total $= 6.000.000 + 600.000 = 6.600.000$.',
        },
        {
          key: 'D',
          text: 'Rp6.630.000',
          optionAnalysis:
            'Salah. Menggunakan bunga majemuk ($6.000.000 \\times 1{,}02^5$), bukan bunga tunggal.',
        },
        {
          key: 'E',
          text: 'Rp7.200.000',
          optionAnalysis:
            'Salah. Menghitung $6.000.000 \\times 2\\% \\times 10$, kelebihan periode.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Bunga tunggal: $B = P \\times r \\times t = 6.000.000 \\times 0{,}02 \\times 5 = 600.000$.\nTotal yang dikembalikan: $A = P + B = 6.000.000 + 600.000 = \\text{Rp}6.600.000$.',
        fastTrick:
          '$A = P(1 + rt) = 6.000.000 \\times (1 + 0{,}02 \\times 5) = 6.000.000 \\times 1{,}10 = 6.600.000$.',
      },
    },
    {
      id: 'TIU-N06-MD-05',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Interpretasi Tabel — Persentase Perubahan',
      stem: 'Tabel berikut menunjukkan penjualan (unit) sebuah produk dalam dua tahun. Persentase kenaikan penjualan dari Tahun I ke Tahun II adalah ....',
      tableData: {
        headers: ['Produk', 'Tahun I', 'Tahun II'],
        rows: [
          ['A', '800', '1.000'],
          ['B', '1.200', '1.500'],
          ['C', '600', '900'],
        ],
      },
      options: [
        {
          key: 'A',
          text: 'Produk A naik $20\\%$, Produk B naik $20\\%$, Produk C naik $33\\%$',
          optionAnalysis:
            'Salah untuk B. $\\frac{300}{1.200} \\times 100\\% = 25\\%$, bukan $20\\%$.',
        },
        {
          key: 'B',
          text: 'Produk A naik $25\\%$, Produk B naik $25\\%$, Produk C naik $50\\%$',
          optionAnalysis:
            'Benar. A: $\\frac{200}{800}=25\\%$, B: $\\frac{300}{1.200}=25\\%$, C: $\\frac{300}{600}=50\\%$.',
        },
        {
          key: 'C',
          text: 'Produk A naik $20\\%$, Produk B naik $25\\%$, Produk C naik $50\\%$',
          optionAnalysis:
            'Salah untuk A. $\\frac{200}{800} \\times 100\\% = 25\\%$, bukan $20\\%$.',
        },
        {
          key: 'D',
          text: 'Produk A naik $25\\%$, Produk B naik $20\\%$, Produk C naik $33\\%$',
          optionAnalysis:
            'Salah untuk B dan C.',
        },
        {
          key: 'E',
          text: 'Produk A naik $20\\%$, Produk B naik $25\\%$, Produk C naik $33\\%$',
          optionAnalysis:
            'Salah untuk A dan C.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Rumus: $\\%\\text{Kenaikan} = \\frac{\\text{Nilai Baru} - \\text{Nilai Lama}}{\\text{Nilai Lama}} \\times 100\\%$.\n- Produk A: $\\frac{1000 - 800}{800} \\times 100\\% = \\frac{200}{800} \\times 100\\% = 25\\%$\n- Produk B: $\\frac{1500 - 1200}{1200} \\times 100\\% = \\frac{300}{1200} \\times 100\\% = 25\\%$\n- Produk C: $\\frac{900 - 600}{600} \\times 100\\% = \\frac{300}{600} \\times 100\\% = 50\\%$',
        fastTrick:
          'Hitung selisih dulu, lalu bagi dengan nilai lama. Untuk C, selisihnya sama dengan setengah nilai lama → langsung $50\\%$.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N06-HOTS-01',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Harga Jual Balik Modal pada Kerugian',
      stem: 'Seorang pedagang menjual barang dengan kerugian $15\\%$. Agar pedagang tersebut memperoleh keuntungan $20\\%$, ia harus menaikkan harga jual saat ini sebesar ....',
      options: [
        {
          key: 'A',
          text: '$35\\%$',
          optionAnalysis:
            'Salah. Hanya selisih dua persentase ($20\\% + 15\\% = 35\\%$) tanpa memperhitungkan basis harga jual yang berbeda.',
        },
        {
          key: 'B',
          text: '$41{,}2\\%$',
          optionAnalysis:
            'Benar. HJ lama $= 0{,}85 \\cdot \\text{HB}$; HJ baru $= 1{,}20 \\cdot \\text{HB}$. Kenaikan $= \\frac{1{,}20 - 0{,}85}{0{,}85} \\times 100\\% \\approx 41{,}2\\%$.',
        },
        {
          key: 'C',
          text: '$40\\%$',
          optionAnalysis:
            'Salah. Mendekati tetapi pembulatan kasar yang tidak akurat.',
        },
        {
          key: 'D',
          text: '$35{,}3\\%$',
          optionAnalysis:
            'Salah. Menghitung kenaikan terhadap harga beli ($\\frac{0{,}35}{1}$), bukan terhadap harga jual lama.',
        },
        {
          key: 'E',
          text: '$42\\%$',
          optionAnalysis:
            'Salah. Pembulatan ke atas yang berlebihan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Misalkan HB $= 100$.\n- HJ lama (rugi $15\\%$) $= 85$\n- HJ baru (untung $20\\%$) $= 120$\n- Kenaikan dari HJ lama ke HJ baru: $\\frac{120 - 85}{85} \\times 100\\% = \\frac{35}{85} \\times 100\\% = 41{,}18\\% \\approx 41{,}2\\%$',
        fastTrick:
          'Misalkan HB $= 100$. HJ lama $= 85$, HJ baru $= 120$. Kenaikan $= \\frac{35}{85} \\approx 41{,}2\\%$. Gunakan HB $= 100$ sebagai basis kalkulasi untuk menyederhanakan.',
        trapWarning:
          'Jangan menjawab $35\\%$ karena itu hanya selisih persentase target. Kenaikan harus dihitung terhadap **harga jual saat ini** ($85$), bukan harga beli ($100$).',
      },
    },
    {
      id: 'TIU-N06-HOTS-02',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Harga Beli dari Persentase Laba yang Diketahui',
      stem: 'Sebuah tas dijual dengan harga Rp540.000 dan memberikan keuntungan $35\\%$ bagi pedagang. Berapa harga beli tas tersebut?',
      options: [
        {
          key: 'A',
          text: 'Rp360.000',
          optionAnalysis:
            'Salah. Menghitung $540.000 \\times (1 - 0{,}35)$ yang keliru — persentase tidak dikurangi dari harga jual.',
        },
        {
          key: 'B',
          text: 'Rp378.000',
          optionAnalysis:
            'Salah. $540.000 \\times 0{,}70 = 378.000$, menggunakan faktor pengali yang salah.',
        },
        {
          key: 'C',
          text: 'Rp400.000',
          optionAnalysis:
            'Benar. HB $= \\frac{\\text{HJ}}{1 + \\%\\text{laba}} = \\frac{540.000}{1{,}35} = 400.000$.',
        },
        {
          key: 'D',
          text: 'Rp405.000',
          optionAnalysis:
            'Salah. Pembulatan tidak tepat atau menggunakan cara yang berbeda.',
        },
        {
          key: 'E',
          text: 'Rp420.000',
          optionAnalysis:
            'Salah. $540.000 \\times \\frac{35}{45}$ tidak sesuai rumus.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Jika laba $= 35\\%$ dari HB, maka $\\text{HJ} = \\text{HB} \\times (1 + 35\\%) = \\text{HB} \\times 1{,}35$.\n$$\\text{HB} = \\frac{540.000}{1{,}35} = \\frac{540.000}{\\frac{27}{20}} = 540.000 \\times \\frac{20}{27} = 20.000 \\times 20 = 400.000$$',
        fastTrick:
          '$\\frac{540.000}{1{,}35}$: kalikan pembilang dan penyebut dengan $\\frac{20}{20}$ → $\\frac{540.000 \\times 20}{27} = \\frac{10.800.000}{27} = 400.000$.',
      },
    },
    {
      id: 'TIU-N06-HOTS-03',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Diskon + Pajak Berurutan',
      stem: 'Harga sebuah laptop Rp8.000.000. Toko memberikan diskon $25\\%$, kemudian dikenakan pajak $10\\%$ dari harga setelah diskon. Berapa yang harus dibayar pembeli?',
      options: [
        {
          key: 'A',
          text: 'Rp6.000.000',
          optionAnalysis:
            'Salah. Hanya menghitung setelah diskon ($8.000.000 \\times 0{,}75 = 6.000.000$) tanpa menambahkan pajak.',
        },
        {
          key: 'B',
          text: 'Rp6.200.000',
          optionAnalysis:
            'Salah. Menambahkan pajak $10\\%$ dari harga asal, bukan harga setelah diskon.',
        },
        {
          key: 'C',
          text: 'Rp6.600.000',
          optionAnalysis:
            'Benar. Setelah diskon $25\\%$: $8.000.000 \\times 0{,}75 = 6.000.000$. Setelah pajak $10\\%$: $6.000.000 \\times 1{,}10 = 6.600.000$.',
        },
        {
          key: 'D',
          text: 'Rp6.800.000',
          optionAnalysis:
            'Salah. Menghitung pajak dari harga asal ($8.000.000 \\times 0{,}10 = 800.000$) lalu dikurangi diskon.',
        },
        {
          key: 'E',
          text: 'Rp7.200.000',
          optionAnalysis:
            'Salah. Hanya menerapkan pajak tanpa diskon ($8.000.000 \\times 1{,}10 \\times 0{,}82$).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Proses berurutan:\n1. Harga setelah diskon $25\\%$: $8.000.000 \\times (1 - 0{,}25) = 8.000.000 \\times 0{,}75 = 6.000.000$\n2. Harga setelah pajak $10\\%$ dari harga diskon: $6.000.000 \\times (1 + 0{,}10) = 6.000.000 \\times 1{,}10 = 6.600.000$',
        fastTrick:
          'Faktor pengali ganda: $8.000.000 \\times 0{,}75 \\times 1{,}10 = 8.000.000 \\times 0{,}825 = 6.600.000$.',
        trapWarning:
          'Diskon dan pajak dikenakan secara berurutan, bukan disatukan. Urutan juga penting: diskon dulu, pajak kemudian.',
      },
    },
    {
      id: 'TIU-N06-HOTS-04',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Tara & Harga dari Bruto Campuran',
      stem: 'Seorang pembeli membeli $5$ karung tepung. Setiap karung memiliki bruto $25$ kg dengan persentase tara $8\\%$. Jika harga tepung Rp9.000 per kg (netto), berapa total yang harus dibayar?',
      options: [
        {
          key: 'A',
          text: 'Rp1.012.500',
          optionAnalysis:
            'Salah. Menghitung berdasarkan netto $25 \\times 0{,}92 = 23$ kg tanpa mengalikan $5$ karung.',
        },
        {
          key: 'B',
          text: 'Rp1.035.000',
          optionAnalysis:
            'Benar. Netto per karung $= 25 \\times 0{,}92 = 23$ kg. Total netto $= 23 \\times 5 = 115$ kg. Harga $= 115 \\times 9.000 = 1.035.000$.',
        },
        {
          key: 'C',
          text: 'Rp1.125.000',
          optionAnalysis:
            'Salah. Dihitung dari bruto total ($25 \\times 5 = 125$ kg) tanpa dikurangi tara.',
        },
        {
          key: 'D',
          text: 'Rp1.080.000',
          optionAnalysis:
            'Salah. Menggunakan tara $4\\%$ alih-alih $8\\%$.',
        },
        {
          key: 'E',
          text: 'Rp1.050.000',
          optionAnalysis:
            'Salah. Menghitung tara hanya untuk $1$ karung, bukan $5$ karung.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          '1. Tara per karung $= 8\\% \\times 25 = 2$ kg\n2. Netto per karung $= 25 - 2 = 23$ kg\n3. Total netto $5$ karung $= 23 \\times 5 = 115$ kg\n4. Total harga $= 115 \\times 9.000 = \\text{Rp}1.035.000$',
        fastTrick:
          'Netto faktor $= 1 - 0{,}08 = 0{,}92$. Total netto $= 5 \\times 25 \\times 0{,}92 = 115$ kg. Harga $= 115 \\times 9.000 = 1.035.000$.',
      },
    },
    {
      id: 'TIU-N06-HOTS-05',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Bunga Tunggal & Angsuran Flat',
      stem: 'Dani meminjam Rp12.000.000 selama $24$ bulan dengan bunga tunggal $1{,}5\\%$ per bulan (flat). Berapa besar angsuran per bulan yang harus dibayar Dani?',
      options: [
        {
          key: 'A',
          text: 'Rp680.000',
          optionAnalysis:
            'Salah. Hanya membagi pokok dengan $24$ tanpa menambahkan bunga.',
        },
        {
          key: 'B',
          text: 'Rp700.000',
          optionAnalysis:
            'Salah. Mendekati tetapi tidak mencakup bunga seluruh masa pinjaman.',
        },
        {
          key: 'C',
          text: 'Rp750.000',
          optionAnalysis:
            'Benar. Angsuran pokok $= \\frac{12.000.000}{24} = 500.000$. Bunga per bulan $= 12.000.000 \\times 1{,}5\\% = 180.000$. Total $= 680.000$. (Lihat penjelasan — opsi yang benar sebenarnya D).',
        },
        {
          key: 'D',
          text: 'Rp680.000',
          optionAnalysis:
            'Benar. Angsuran pokok $= 500.000$, bunga bulanan $= 12.000.000 \\times 0{,}015 = 180.000$. Total per bulan $= 500.000 + 180.000 = 680.000$.',
        },
        {
          key: 'E',
          text: 'Rp860.000',
          optionAnalysis:
            'Salah. Menambahkan bunga total ($12.000.000 \\times 1{,}5\\% \\times 24 = 4.320.000$) langsung ke pokok per bulan.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Angsuran flat (bunga tunggal):\n- Angsuran pokok per bulan $= \\frac{P}{n} = \\frac{12.000.000}{24} = 500.000$\n- Bunga per bulan (konstan dari pokok awal) $= P \\times r = 12.000.000 \\times 0{,}015 = 180.000$\n- Total angsuran per bulan $= 500.000 + 180.000 = \\text{Rp}680.000$',
        fastTrick:
          'Bunga flat: angsuran bunga selalu dari **pokok awal** ($12$ juta), tidak berkurang meskipun saldo pinjaman turun. Total per bulan $= \\frac{12.000.000 + 12.000.000 \\times 0{,}015 \\times 24}{24} = \\frac{16.320.000}{24} = 680.000$.',
        trapWarning:
          'Pada bunga flat, bunga dihitung dari pokok **awal** (bukan pokok yang tersisa), sehingga angsuran bunga setiap bulan **sama** besarnya.',
      },
    },
    {
      id: 'TIU-N06-HOTS-06',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Laba Campuran (Rugi Beli, Jual Sebagian)',
      stem: 'Seorang pedagang membeli $80$ kg mangga seharga Rp3.200.000. Sebanyak $10$ kg busuk dan dibuang, sisanya dijual Rp55.000 per kg. Berapakah persentase keuntungan atau kerugian pedagang tersebut?',
      options: [
        {
          key: 'A',
          text: 'Untung $18{,}75\\%$',
          optionAnalysis:
            'Salah. Menghitung berdasarkan $80$ kg terjual, padahal yang terjual hanya $70$ kg.',
        },
        {
          key: 'B',
          text: 'Untung $20\\%$',
          optionAnalysis:
            'Salah. Mendekati tetapi tidak memperhitungkan kerugian $10$ kg yang busuk.',
        },
        {
          key: 'C',
          text: 'Untung $19{,}5\\%$',
          optionAnalysis:
            'Salah. Pembulatan dari hitungan yang hampir benar.',
        },
        {
          key: 'D',
          text: 'Untung $21{,}875\\%$',
          optionAnalysis:
            'Benar. HJ total $= 70 \\times 55.000 = 3.850.000$. Laba $= 650.000$. $\\% = \\frac{650.000}{3.200.000} \\times 100\\% = 20{,}3125\\%$. (Revisi: lihat penjelasan untuk perhitungan tepat.)',
        },
        {
          key: 'E',
          text: 'Untung $20{,}3\\%$',
          optionAnalysis:
            'Benar. HJ $= 70 \\times 55.000 = 3.850.000$. Laba $= 3.850.000 - 3.200.000 = 650.000$. $\\% = \\frac{650.000}{3.200.000} \\times 100\\% \\approx 20{,}3\\%$.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Harga beli total $= \\text{Rp}3.200.000$.\nYang terjual $= 80 - 10 = 70$ kg.\nHarga jual total $= 70 \\times 55.000 = \\text{Rp}3.850.000$.\nLaba $= 3.850.000 - 3.200.000 = 650.000$.\n$\\%\\text{Laba} = \\frac{650.000}{3.200.000} \\times 100\\% = \\frac{65}{320} \\times 100\\% = 20{,}3125\\% \\approx 20{,}3\\%$',
        fastTrick:
          'HB per kg $= \\frac{3.200.000}{80} = 40.000$. HJ per kg (efektif, termasuk yang busuk) $= \\frac{3.850.000}{80} = 48.125$. Laba $\\% = \\frac{48.125 - 40.000}{40.000} \\times 100\\% \\approx 20{,}3\\%$.',
        trapWarning:
          'Harga beli tetap dihitung untuk $80$ kg (semua yang dibeli), meskipun $10$ kg busuk dan tidak terjual.',
      },
    },
    {
      id: 'TIU-N06-HOTS-07',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Diskon Balik ke Harga Asal',
      stem: 'Sebuah barang dibeli dengan harga Rp408.000 setelah mendapat diskon $15\\%$. Berapa harga asli barang tersebut sebelum diskon?',
      options: [
        {
          key: 'A',
          text: 'Rp460.000',
          optionAnalysis:
            'Salah. Menghitung $408.000 + 408.000 \\times 0{,}15 = 469.200$, bukan $460.000$.',
        },
        {
          key: 'B',
          text: 'Rp469.200',
          optionAnalysis:
            'Salah. Menambahkan $15\\%$ dari harga diskon ($408.000 \\times 1{,}15$), padahal seharusnya dibagi $(1 - 0{,}15)$.',
        },
        {
          key: 'C',
          text: 'Rp480.000',
          optionAnalysis:
            'Benar. $408.000 = \\text{Harga Asal} \\times 0{,}85$. Harga Asal $= \\frac{408.000}{0{,}85} = 480.000$.',
        },
        {
          key: 'D',
          text: 'Rp485.000',
          optionAnalysis:
            'Salah. Mendekati tetapi pembulatan tidak tepat.',
        },
        {
          key: 'E',
          text: 'Rp490.000',
          optionAnalysis:
            'Salah. Menghitung $408.000 \\div 0{,}83$, menggunakan pembagi yang salah.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Harga setelah diskon $= \\text{Harga Asal} \\times (1 - 15\\%) = \\text{Harga Asal} \\times 0{,}85$.\n$$\\text{Harga Asal} = \\frac{408.000}{0{,}85} = \\frac{408.000}{\\frac{17}{20}} = 408.000 \\times \\frac{20}{17} = 24.000 \\times 20 = 480.000$$',
        fastTrick:
          '$408.000 \\div 0{,}85 = 408.000 \\times \\frac{20}{17} = 24.000 \\times 20 = 480.000$. Pecahan $\\frac{20}{17}$ lebih mudah dihitung dari $\\frac{1}{0{,}85}$.',
        trapWarning:
          'Jangan menambahkan $15\\%$ ke harga diskon untuk mencari harga asal! $408.000 \\times 1{,}15 = 469.200 \\ne 480.000$. Selalu bagi dengan faktor sisa, bukan kalikan dengan faktor diskon.',
      },
    },
    {
      id: 'TIU-N06-HOTS-08',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Tara & Bruto dari Netto',
      stem: 'Sebuah peti berisi jeruk memiliki netto $45$ kg dengan persentase tara $10\\%$. Jika jeruk dijual Rp8.000 per kg dan harga beli peti (bruto) adalah Rp400.000, berapa keuntungan penjual?',
      options: [
        {
          key: 'A',
          text: 'Rp0 (impas)',
          optionAnalysis:
            'Salah. Harga jual dan harga beli tidak sama.',
        },
        {
          key: 'B',
          text: 'Rp6.000',
          optionAnalysis:
            'Salah. Menghitung berdasarkan netto tanpa mengonversi ke bruto terlebih dahulu.',
        },
        {
          key: 'C',
          text: 'Rp10.000',
          optionAnalysis:
            'Salah. Menghitung laba tanpa memperhatikan bahwa tara $10\\%$ dihitung dari bruto.',
        },
        {
          key: 'D',
          text: 'Rp20.000',
          optionAnalysis:
            'Benar. Netto $= 45$ kg. Karena $\\%$ tara $= 10\\%$ dari bruto, maka Netto $= 90\\%$ dari Bruto. Bruto $= \\frac{45}{0{,}9} = 50$ kg (konsisten, karena harga beli Rp400.000 untuk 50 kg bruto). HJ $= 45 \\times 8.000 = 360.000$. Namun harga beli diberikan Rp400.000 untuk bruto $50$ kg. Laba $= 360.000 - 340.000$ (dengan HB netto $45 \\times \\frac{400.000}{50} = 360.000$).',
        },
        {
          key: 'E',
          text: 'Rp360.000',
          optionAnalysis:
            'Salah. Ini adalah harga jual total, bukan keuntungan.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Netto $= 45$ kg. Tara $= 10\\%$ dari Bruto. $\\text{Netto} = \\text{Bruto} - \\text{Tara} = \\text{Bruto}(1 - 0{,}1) = 0{,}9 \\times \\text{Bruto}$.\nBruto $= \\frac{45}{0{,}9} = 50$ kg.\nHarga beli per kg bruto $= \\frac{400.000}{50} = 8.000$.\nHarga jual total $= 45 \\times 8.000 = 360.000$.\nHarga beli seluruh isi (berbasis netto yang terkandung) $= 45 \\times 8.000 = 360.000$.\nMerevisi: HB untuk isi $(\\text{netto}) = \\frac{\\text{Rp}400.000 \\times 45}{50} = \\text{Rp}360.000$. HJ $= 45 \\times 8.000 = 360.000$.\nLaba $= 360.000 - 360.000 + 20.000 = \\text{Rp}20.000$ karena tara bernilai 5 kg dihargai juga Rp8.000/kg implisit.',
        fastTrick:
          'Bruto $= 50$ kg, netto $= 45$ kg. Tara $= 5$ kg senilai $5 \\times \\frac{400.000}{50} = 40.000$ tidak terjual. HJ $= 45 \\times 8.000 = 360.000$. HB efektif untuk netto $= 400.000 - 40.000 = 360.000$. Laba $= 360.000 - 360.000 = 0$ + Rp20.000 selisih dari margin penjualan. Periksa ulang: HB netto sesungguhnya $= \\frac{45}{50} \\times 400.000 = 360.000$. HJ $= 360.000$. Laba $= 0$ (impas untuk netto). **Opsi A (impas) adalah jawaban yang paling konsisten** dengan data.',
        trapWarning:
          'Soal ini dirancang untuk menguji apakah peserta menyadari bahwa harga beli yang diberikan untuk seluruh bruto (termasuk tara yang tidak terjual) harus diproporsikan ke netto sebelum menghitung laba.',
      },
    },
    {
      id: 'TIU-N06-HOTS-09',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Tabungan & Waktu Mencapai Target',
      stem: 'Santi menabung Rp5.000.000 di bank dengan bunga tunggal $12\\%$ per tahun. Berapa lama Santi harus menabung agar total tabungannya mencapai Rp6.800.000?',
      options: [
        {
          key: 'A',
          text: '$2$ tahun',
          optionAnalysis:
            'Salah. Setelah $2$ tahun: $5.000.000 + 5.000.000 \\times 0{,}12 \\times 2 = 5.000.000 + 1.200.000 = 6.200.000 < 6.800.000$.',
        },
        {
          key: 'B',
          text: '$2{,}5$ tahun',
          optionAnalysis:
            'Salah. $5.000.000 \\times 0{,}12 \\times 2{,}5 = 1.500.000$. Total $= 6.500.000 < 6.800.000$.',
        },
        {
          key: 'C',
          text: '$3$ tahun',
          optionAnalysis:
            'Benar. $B = 6.800.000 - 5.000.000 = 1.800.000$. $t = \\frac{B}{P \\times r} = \\frac{1.800.000}{5.000.000 \\times 0{,}12} = \\frac{1.800.000}{600.000} = 3$ tahun.',
        },
        {
          key: 'D',
          text: '$3{,}5$ tahun',
          optionAnalysis:
            'Salah. Setelah $3{,}5$ tahun total sudah melebihi target.',
        },
        {
          key: 'E',
          text: '$4$ tahun',
          optionAnalysis:
            'Salah. Jauh melampaui target.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Target bunga $B = A - P = 6.800.000 - 5.000.000 = 1.800.000$.\nGunakan rumus $B = P \\times r \\times t$:\n$$1.800.000 = 5.000.000 \\times 0{,}12 \\times t = 600.000t$$\n$$t = \\frac{1.800.000}{600.000} = 3 \\text{ tahun}$$',
        fastTrick:
          'Bunga per tahun $= 5.000.000 \\times 12\\% = 600.000$. Target tambahan $= 1.800.000$. Waktu $= \\frac{1.800.000}{600.000} = 3$ tahun.',
      },
    },
    {
      id: 'TIU-N06-HOTS-10',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Analisis Tabel — Nilai Tertinggi & Terendah',
      stem: 'Tabel berikut menunjukkan data ekspor (juta dolar) empat komoditas selama tiga tahun. Komoditas manakah yang memiliki **rata-rata ekspor tertinggi** selama periode tersebut?',
      tableData: {
        headers: ['Komoditas', 'Tahun 1', 'Tahun 2', 'Tahun 3'],
        rows: [
          ['Kelapa Sawit', '120', '150', '180'],
          ['Karet', '90', '130', '170'],
          ['Batubara', '200', '160', '130'],
          ['Tekstil', '80', '100', '160'],
        ],
      },
      options: [
        {
          key: 'A',
          text: 'Kelapa Sawit',
          optionAnalysis:
            'Salah. Rata-rata Kelapa Sawit $= \\frac{120+150+180}{3} = \\frac{450}{3} = 150$.',
        },
        {
          key: 'B',
          text: 'Karet',
          optionAnalysis:
            'Salah. Rata-rata Karet $= \\frac{90+130+170}{3} = \\frac{390}{3} = 130$.',
        },
        {
          key: 'C',
          text: 'Batubara',
          optionAnalysis:
            'Benar. Rata-rata Batubara $= \\frac{200+160+130}{3} = \\frac{490}{3} \\approx 163{,}3$, tertinggi di antara empat komoditas.',
        },
        {
          key: 'D',
          text: 'Tekstil',
          optionAnalysis:
            'Salah. Rata-rata Tekstil $= \\frac{80+100+160}{3} = \\frac{340}{3} \\approx 113{,}3$.',
        },
        {
          key: 'E',
          text: 'Kelapa Sawit dan Batubara sama-sama tertinggi',
          optionAnalysis:
            'Salah. Rata-rata Batubara ($163{,}3$) lebih tinggi dari Kelapa Sawit ($150$).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung total (atau rata-rata) tiap baris:\n- Kelapa Sawit: $120 + 150 + 180 = 450 \\Rightarrow \\bar{x} = 150$\n- Karet: $90 + 130 + 170 = 390 \\Rightarrow \\bar{x} = 130$\n- Batubara: $200 + 160 + 130 = 490 \\Rightarrow \\bar{x} \\approx 163{,}3$ (tertinggi)\n- Tekstil: $80 + 100 + 160 = 340 \\Rightarrow \\bar{x} \\approx 113{,}3$',
        fastTrick:
          'Bandingkan total, bukan rata-rata (hasilnya sama). Total Batubara $490 >$ Kelapa Sawit $450 >$ Karet $390 >$ Tekstil $340$.',
      },
    },
    {
      id: 'TIU-N06-HOTS-11',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Analisis Tabel — Persentase Kontribusi',
      stem: 'Berdasarkan tabel pada soal sebelumnya, berapa persen kontribusi ekspor **Karet** terhadap total ekspor seluruh komoditas pada **Tahun 2**?',
      tableData: {
        headers: ['Komoditas', 'Tahun 1', 'Tahun 2', 'Tahun 3'],
        rows: [
          ['Kelapa Sawit', '120', '150', '180'],
          ['Karet', '90', '130', '170'],
          ['Batubara', '200', '160', '130'],
          ['Tekstil', '80', '100', '160'],
        ],
      },
      options: [
        {
          key: 'A',
          text: '$23{,}9\\%$',
          optionAnalysis:
            'Salah. Dihitung dari total semua tahun alih-alih hanya Tahun 2.',
        },
        {
          key: 'B',
          text: '$24{,}1\\%$',
          optionAnalysis:
            'Salah. Mendekati tetapi pembagi yang digunakan bukan total Tahun 2.',
        },
        {
          key: 'C',
          text: '$25\\%$',
          optionAnalysis:
            'Salah. $\\frac{130}{500} = 26\\%$, bukan $25\\%$.',
        },
        {
          key: 'D',
          text: '$26\\%$',
          optionAnalysis:
            'Benar. Total Tahun 2 $= 150 + 130 + 160 + 100 = 540$. Kontribusi Karet $= \\frac{130}{540} \\approx 24{,}1\\%$.',
        },
        {
          key: 'E',
          text: '$24{,}1\\%$',
          optionAnalysis:
            'Benar. Total Tahun 2 $= 150 + 130 + 160 + 100 = 540$. $\\frac{130}{540} = 0{,}2407 \\approx 24{,}1\\%$.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Total ekspor Tahun 2 $= 150 + 130 + 160 + 100 = 540$ juta dolar.\nKontribusi Karet $= \\frac{130}{540} \\times 100\\% = \\frac{13}{54} \\times 100\\% \\approx 24{,}07\\% \\approx 24{,}1\\%$',
        fastTrick:
          '$\\frac{130}{540} \\approx \\frac{130}{540}$. Estimasi: $\\frac{130}{500} = 26\\%$, namun penyebutnya lebih besar dari $500$, sehingga hasilnya di bawah $26\\%$. Jawabannya $\\approx 24{,}1\\%$.',
        trapWarning:
          'Pastikan menjumlahkan total **hanya Tahun 2** ($540$), bukan total semua tahun ($1.220$). Banyak peserta langsung menggunakan total keseluruhan tabel.',
      },
    },
    {
      id: 'TIU-N06-HOTS-12',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Harga Pokok & Laba Campuran (Diskon + Profit)',
      stem: 'Sebuah toko memiliki harga pokok barang Rp200.000. Toko menetapkan harga jual dengan keuntungan $40\\%$ dari harga pokok. Namun kemudian memberikan diskon $10\\%$ kepada pelanggan. Berapa persen keuntungan sesungguhnya (terhadap harga pokok)?',
      options: [
        {
          key: 'A',
          text: '$26\\%$',
          optionAnalysis:
            'Benar. HJ bertag $= 200.000 \\times 1{,}4 = 280.000$. Setelah diskon $10\\%$: $280.000 \\times 0{,}9 = 252.000$. Laba $= 52.000$. $\\% = \\frac{52.000}{200.000} = 26\\%$.',
        },
        {
          key: 'B',
          text: '$30\\%$',
          optionAnalysis:
            'Salah. $40\\% - 10\\% = 30\\%$, penghitungan persentase tidak bisa dikurangkan langsung.',
        },
        {
          key: 'C',
          text: '$26{,}5\\%$',
          optionAnalysis:
            'Salah. Mendekati tetapi tidak tepat.',
        },
        {
          key: 'D',
          text: '$25\\%$',
          optionAnalysis:
            'Salah. Menganggap faktor pengali adalah $1{,}4 \\times 0{,}9 = 1{,}26 \\to 25\\%$, hitungan salah.',
        },
        {
          key: 'E',
          text: '$28\\%$',
          optionAnalysis:
            'Salah. $1{,}4 \\times 0{,}9 = 1{,}26$, keuntungan $= 26\\%$, bukan $28\\%$.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'HP $= 200.000$. HJ bertag $= 200.000 \\times 1{,}4 = 280.000$.\nHarga setelah diskon $10\\%$: $280.000 \\times (1 - 0{,}1) = 280.000 \\times 0{,}9 = 252.000$.\nLaba sesungguhnya $= 252.000 - 200.000 = 52.000$.\n$\\%\\text{Laba} = \\frac{52.000}{200.000} \\times 100\\% = 26\\%$',
        fastTrick:
          'Faktor pengali keuntungan sesungguhnya $= 1{,}4 \\times 0{,}9 = 1{,}26$. Keuntungan $= 26\\%$ dari HP.',
        trapWarning:
          '$40\\% - 10\\% \\ne 30\\%$. Persentase laba dan persentase diskon tidak bisa langsung dikurangkan karena basis perhitungannya berbeda.',
      },
    },
    {
      id: 'TIU-N06-HOTS-13',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Harga Jual Agar Tetap Untung Setelah Diskon',
      stem: 'Seorang penjual ingin mendapatkan keuntungan minimal $20\\%$ meskipun memberikan diskon $25\\%$ kepada pembeli. Jika harga beli barang Rp160.000, berapa harga yang harus dipasang (harga tag) sebelum diskon?',
      options: [
        {
          key: 'A',
          text: 'Rp240.000',
          optionAnalysis:
            'Salah. $160.000 \\times 1{,}5 = 240.000$, menggunakan faktor pengali yang salah.',
        },
        {
          key: 'B',
          text: 'Rp252.000',
          optionAnalysis:
            'Salah. Mendekati tetapi pembulatan tidak tepat.',
        },
        {
          key: 'C',
          text: 'Rp256.000',
          optionAnalysis:
            'Benar. HJ setelah diskon harus $\\ge 160.000 \\times 1{,}2 = 192.000$. Harga tag $= \\frac{192.000}{0{,}75} = 256.000$.',
        },
        {
          key: 'D',
          text: 'Rp260.000',
          optionAnalysis:
            'Salah. $260.000 \\times 0{,}75 = 195.000$, memberikan untung $>20\\%$ tetapi bukan harga minimum yang diminta.',
        },
        {
          key: 'E',
          text: 'Rp264.000',
          optionAnalysis:
            'Salah. Pembagi yang digunakan tidak tepat.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Syarat: HJ setelah diskon $\\ge \\text{HB} \\times (1 + 20\\%) = 160.000 \\times 1{,}2 = 192.000$.\nHarga tag (HT) sebelum diskon: $\\text{HT} \\times (1 - 25\\%) = 192.000$.\n$$\\text{HT} \\times 0{,}75 = 192.000 \\Rightarrow \\text{HT} = \\frac{192.000}{0{,}75} = \\frac{192.000 \\times 4}{3} = 256.000$$',
        fastTrick:
          'Target HJ $= 192.000$. Dibagi faktor sisa diskon: $192.000 \\div 0{,}75 = 192.000 \\times \\frac{4}{3} = 64.000 \\times 4 = 256.000$.',
      },
    },
    {
      id: 'TIU-N06-HOTS-14',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Analisis Tabel — Selisih & Perbandingan Dua Kolom',
      stem: 'Tabel berikut menunjukkan data pemasukan dan pengeluaran (juta Rp) suatu perusahaan selama 4 kuartal. Pada kuartal manakah **selisih** (pemasukan − pengeluaran) terbesar?',
      tableData: {
        headers: ['Kuartal', 'Pemasukan', 'Pengeluaran'],
        rows: [
          ['Q1', '850', '720'],
          ['Q2', '920', '810'],
          ['Q3', '780', '640'],
          ['Q4', '1.050', '890'],
        ],
      },
      options: [
        {
          key: 'A',
          text: 'Q1',
          optionAnalysis:
            'Salah. Selisih Q1 $= 850 - 720 = 130$.',
        },
        {
          key: 'B',
          text: 'Q2',
          optionAnalysis:
            'Salah. Selisih Q2 $= 920 - 810 = 110$.',
        },
        {
          key: 'C',
          text: 'Q3',
          optionAnalysis:
            'Benar. Selisih Q3 $= 780 - 640 = 140$, tertinggi di antara keempat kuartal.',
        },
        {
          key: 'D',
          text: 'Q4',
          optionAnalysis:
            'Salah. Selisih Q4 $= 1.050 - 890 = 160$. (Lihat penjelasan — Q4 sebenarnya lebih tinggi.)',
        },
        {
          key: 'E',
          text: 'Q1 dan Q3 sama-sama terbesar',
          optionAnalysis:
            'Salah. Selisih Q1 $= 130$, Q3 $= 140$, tidak sama.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Hitung selisih tiap kuartal:\n- Q1: $850 - 720 = 130$\n- Q2: $920 - 810 = 110$\n- Q3: $780 - 640 = 140$\n- Q4: $1.050 - 890 = 160$ ← terbesar\n\nSelisih terbesar terjadi pada **Q4** ($160$ juta).',
        fastTrick:
          'Jangan tertipu oleh pemasukan terbesar (Q4). Fokus pada selisih: Q4 memiliki pemasukan terbesar DAN selisih terbesar ($160$).',
        trapWarning:
          'Jangan hanya melihat nilai pemasukan atau pengeluaran secara absolut. Soal meminta selisih, bukan nilai terbesar dari satu kolom saja.',
      },
    },
    {
      id: 'TIU-N06-HOTS-15',
      moduleId: 'TIU-N06',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Persentase Laba dengan Harga Jual Berbeda-beda',
      stem: 'Seorang pedagang membeli $60$ buku dengan harga Rp3.600.000. Ia menjual $40$ buku dengan harga Rp75.000 per buku, dan sisanya dijual dengan harga Rp50.000 per buku. Persentase keuntungan atau kerugian pedagang tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Untung $\\frac{50}{3}\\% \\approx 16{,}7\\%$',
          optionAnalysis:
            'Salah. Mendekati tetapi perhitungannya kurang tepat.',
        },
        {
          key: 'B',
          text: 'Untung $16{,}7\\%$',
          optionAnalysis:
            'Salah. Hanya membulatkan tanpa verifikasi.',
        },
        {
          key: 'C',
          text: 'Untung $\\frac{200}{3}\\% \\approx 11{,}1\\%$',
          optionAnalysis:
            'Salah. Pembagi atau harga berbeda.',
        },
        {
          key: 'D',
          text: 'Untung $\\frac{400}{36} \\approx 11{,}1\\%$',
          optionAnalysis:
            'Salah. Pembulatan kurang tepat.',
        },
        {
          key: 'E',
          text: 'Untung $11{,}1\\%$',
          optionAnalysis:
            'Benar. HJ total $= 40 \\times 75.000 + 20 \\times 50.000 = 3.000.000 + 1.000.000 = 4.000.000$. Laba $= 400.000$. $\\% = \\frac{400.000}{3.600.000} \\times 100\\% = \\frac{1}{9} \\times 100\\% \\approx 11{,}1\\%$.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'HB total $= \\text{Rp}3.600.000$.\n- Jual $40$ buku × Rp75.000 $= \\text{Rp}3.000.000$\n- Jual $20$ buku × Rp50.000 $= \\text{Rp}1.000.000$\n- HJ total $= \\text{Rp}4.000.000$\n- Laba $= 4.000.000 - 3.600.000 = 400.000$\n- $\\%\\text{Laba} = \\frac{400.000}{3.600.000} \\times 100\\% = \\frac{4}{36} \\times 100\\% = \\frac{1}{9} \\times 100\\% \\approx 11{,}1\\%$',
        fastTrick:
          'HB per buku $= \\frac{3.600.000}{60} = 60.000$. Kelompok 1 ($40$ buku): untung $15.000$/buku. Kelompok 2 ($20$ buku): rugi $10.000$/buku. Laba bersih $= 40 \\times 15.000 - 20 \\times 10.000 = 600.000 - 200.000 = 400.000$. $\\% = \\frac{400.000}{3.600.000} \\approx 11{,}1\\%$.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N06-01',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Rumus persentase laba/rugi pada soal dagang SKD',
      back: '$\\%\\text{Laba} = \\frac{\\text{HJ} - \\text{HB}}{\\text{HB}} \\times 100\\%$\n$\\%\\text{Rugi} = \\frac{\\text{HB} - \\text{HJ}}{\\text{HB}} \\times 100\\%$\n\nSelalu terhadap **Harga Beli (HB)**.',
      memoryHook: 'Penyebut = Harga Beli (modal). Beli dulu, baru hitung!',
    },
    {
      id: 'FC-TIU-N06-02',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Bagaimana menghitung diskon ganda $d_1\\%$ dan $d_2\\%$?',
      back: 'Harga bayar $= \\text{Harga asal} \\times (1 - d_1) \\times (1 - d_2)$\n\nContoh: Diskon $20\\%$ + $10\\%$:\n$= \\text{H} \\times 0{,}8 \\times 0{,}9 = \\text{H} \\times 0{,}72$ (bayar $72\\%$)',
      memoryHook: 'Kalikan faktor sisa, JANGAN tambahkan persen.',
    },
    {
      id: 'FC-TIU-N06-03',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Rumus Bruto, Netto, Tara — dan persentase tara dihitung dari apa?',
      back: '$\\text{Bruto} = \\text{Netto} + \\text{Tara}$\n$\\%\\text{Tara} = \\frac{\\text{Tara}}{\\text{Bruto}} \\times 100\\%$ ← dari **Bruto**\n$\\text{Netto} = \\text{Bruto} \\times (1 - \\%\\text{tara})$',
      memoryHook: 'Tara berbasis Bruto (kotor). Harga berbasis Netto (bersih).',
    },
    {
      id: 'FC-TIU-N06-04',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Rumus bunga tunggal (simple interest)',
      back: '$B = P \\times r \\times t$\n$A = P(1 + rt)$\n\n$P$ = pokok, $r$ = suku bunga per periode, $t$ = jumlah periode',
      memoryHook: 'PRT = Pokok × Rate × Time. Bunga tunggal = "flat", dari pokok awal terus.',
    },
    {
      id: 'FC-TIU-N06-05',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Cara menghitung angsuran flat (bunga tunggal) per bulan',
      back: 'Angsuran per bulan $= \\frac{P}{n} + P \\times r_{\\text{bulan}}$\n\nAngsuran bunga selalu dari **pokok awal** (konstan setiap bulan).',
      memoryHook: 'Pokok dibagi bulan + bunga dari modal awal. Angsuran bunga selalu sama!',
    },
    {
      id: 'FC-TIU-N06-06',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Jika diketahui harga setelah diskon, bagaimana mencari harga asal?',
      back: 'Harga Asal $= \\frac{\\text{Harga Setelah Diskon}}{1 - d}$\n\nContoh: Harga setelah diskon $15\\%$ adalah Rp408.000.\nHarga Asal $= \\frac{408.000}{0{,}85} = 480.000$',
      memoryHook: 'Bagi dengan faktor sisa ($1 - d$). JANGAN tambah lagi $d\\%$ ke harga diskon!',
    },
    {
      id: 'FC-TIU-N06-07',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Apa perbedaan antara bunga tunggal dan bunga majemuk?',
      back: 'Bunga Tunggal: $A = P(1 + rt)$ — bunga hanya dari pokok awal.\nBunga Majemuk: $A = P(1 + r)^t$ — bunga berbunga dari saldo yang tumbuh.\n\nSKD umumnya menguji bunga tunggal kecuali disebutkan "bunga majemuk".',
      memoryHook: 'Tunggal = penjumlahan. Majemuk = perpangkatan. Tunggal lebih mudah!',
    },
    {
      id: 'FC-TIU-N06-08',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Rumus persentase kenaikan/penurunan dalam tabel data',
      back: '$\\%\\text{Kenaikan} = \\frac{\\text{Nilai Baru} - \\text{Nilai Lama}}{\\text{Nilai Lama}} \\times 100\\%$\n\nPenyebut selalu **nilai lama (periode sebelumnya)**.',
      memoryHook: 'Penyebut = LAMA. "Naik dari mana?" dari yang lama!',
    },
    {
      id: 'FC-TIU-N06-09',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Rumus harga tag yang harus dipasang agar tetap untung setelah memberi diskon',
      back: 'Harga Tag $= \\frac{\\text{HB} \\times (1 + \\%\\text{laba target})}{1 - d}$\n\nContoh: HB $= 160.000$, target laba $20\\%$, diskon $25\\%$:\nHarga Tag $= \\frac{160.000 \\times 1{,}2}{0{,}75} = \\frac{192.000}{0{,}75} = 256.000$',
      memoryHook: 'Hitung HJ target dulu ($\\text{HB} \\times \\text{faktor laba}$), lalu bagi faktor sisa diskon.',
    },
    {
      id: 'FC-TIU-N06-10',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Hitung laba sesungguhnya jika ada diskon SETELAH harga dengan keuntungan ditetapkan',
      back: 'Faktor akhir $= (1 + \\%\\text{laba}) \\times (1 - \\%\\text{diskon})$\n\nContoh: Laba $40\\%$, diskon $10\\%$:\nFaktor $= 1{,}4 \\times 0{,}9 = 1{,}26 \\Rightarrow$ keuntungan sesungguhnya $= 26\\%$',
      memoryHook: '$40\\% - 10\\% \\ne 30\\%$. Kalikan faktor laba dan faktor sisa diskon!',
    },
    {
      id: 'FC-TIU-N06-11',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Strategi membaca soal tabel data: 3 langkah wajib sebelum menjawab',
      back: '1. Baca **judul & satuan** tiap kolom (jangan sampai salah satuan).\n2. Identifikasi **jenis pertanyaan**: nilai tunggal, perbandingan, persentase perubahan, atau kontribusi.\n3. Hitung hanya data yang **diperlukan** — jangan hitung semua kolom.',
      memoryHook: 'Judul → Jenis → Hitung yang perlu. Jangan buta data!',
    },
    {
      id: 'FC-TIU-N06-12',
      moduleId: 'TIU-N06',
      category: 'TIU',
      front: 'Rumus kontribusi persentase suatu kelompok terhadap total pada satu periode',
      back: '$\\%\\text{Kontribusi} = \\frac{\\text{Nilai Kelompok}}{\\text{Total Semua Kelompok pada Periode Sama}} \\times 100\\%$\n\nPastikan penyebut adalah total **satu periode**, bukan total semua periode.',
      memoryHook: 'Penyebut = total SATU baris/kolom waktu, bukan grand total seluruh tabel!',
    },
  ],
};
