import { StudyModule } from '@/types/skd';

export const tiuN03PerbandinganXy: StudyModule = {
  id: 'TIU-N03',
  category: 'TIU',
  order: 14,
  title: 'Numerik: Perbandingan X vs Y & Kecukupan Data',
  subtitle:
    'Sifat pertidaksamaan, uji titik domain bilangan, serta format Kecukupan Data (Data Sufficiency) 2 pernyataan.',
  estimatedMinutes: 60,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Aturan Dasar Perbandingan X dan Y: Sifat Pertidaksamaan',
      fundamentalConcept:
        '**Perbandingan Kuantitatif** adalah jenis soal untuk menentukan hubungan besar kecil antara nilai X dan nilai Y. Anda tidak selalu harus menghitung angka pastinya. Aturan dasarnya memakai sifat pertidaksamaan **bilangan real** ($\\mathbb{R}$, yaitu semua angka positif, negatif, nol, dan pecahan):\n\n**Sifat 1 — Berurutan (Transitif):** Jika $a > b$ dan $b > c$, maka pasti $a > c$.\n\n**Sifat 2 — Tambah dan Kurang:** Jika $a > b$, maka $a + c > b + c$ berlaku untuk **semua** angka $c \\in \\mathbb{R}$ (positif, negatif, maupun nol).\n\n**Sifat 3 — Perkalian (sangat penting!):** Jika $a > b$, maka:\n- $ac > bc$ hanya berlaku jika $c > 0$ (dikali angka positif, tanda tetap)\n- $ac < bc$ jika $c < 0$ **(dikali angka negatif, tanda BERBALIK)**\n- $ac = bc$ jika $c = 0$\n\n**Sifat 4 — Pangkat:** Jika $a > b \\geq 0$, maka $a^n > b^n$ untuk pangkat $n > 0$. Jika tanda positif atau negatifnya belum jelas, uji langsung dengan angka tertentu.\n\n**Sifat 5 — Akar:** Jika $a > b \\geq 0$, maka $\\sqrt{a} > \\sqrt{b}$. Aturan akar ini **tidak berlaku** jika angka di dalam akar bernilai negatif.',
      fastTrick:
        'Cara cepat 3 langkah untuk soal Perbandingan Kuantitatif:\n1. **Sederhanakan** nilai X dan Y secara bersamaan (tambah atau kurangi kedua sisi dengan angka yang sama).\n2. **Hitung selisihnya** ($X - Y$ atau $Y - X$). Jika hasilnya selalu positif, selalu negatif, atau selalu nol, hubungannya **sudah pasti**.\n3. **Uji dengan angka contoh.** Jika langkah 1 dan 2 belum memberi hasil pasti, masukkan angka positif kecil ($0{,}1$), angka negatif ($-1$), dan nol ($0$). Jika hasilnya berubah-ubah, pilih **"Tidak Dapat Ditentukan"**.',
      commonTrap:
        'Kesalahan yang paling sering terjadi adalah **menganggap $x > 0$**, padahal soal tidak menyebutkan syarat itu. Contoh: soal hanya meminta membandingkan $X: x^2$ dan $Y: x$ tanpa batas nilai $x$. Jawabannya BUKAN selalu "$X > Y$". Untuk $x = -1$, hasilnya $x^2 = 1 > -1 = x$ ($X$ lebih besar). Namun untuk $x = 0{,}5$, hasilnya $x^2 = 0{,}25 < 0{,}5 = x$ ($Y$ lebih besar). Jadi, jawabannya adalah **Tidak Dapat Ditentukan**.',
    },
    {
      type: 'comparison_table',
      title: '2. Daftar Angka Uji Berdasarkan Syarat Variabel',
      headers: ['Kondisi Variabel', 'Titik Uji Wajib', 'Alasan Matematis'],
      rows: [
        [
          'Tidak ada batasan (semua bilangan real)',
          '$x = -2,\\ x = 0,\\ x = 0{,}5,\\ x = 2$',
          'Mencakup negatif besar, nol, pecahan $0 < x < 1$, dan positif besar — keempat zona memiliki perilaku berbeda untuk operasi pangkat dan akar.',
        ],
        [
          'Dinyatakan $x > 0$ (positif)',
          '$x = 0{,}1,\\ x = 1,\\ x = 100$',
          'Pecahan $(0 < x < 1)$ bersifat "terbalik" untuk pangkat ($x^2 < x$) versus bilangan besar ($x^2 > x$).',
        ],
        [
          'Dinyatakan $x$ bilangan bulat',
          '$x = -1,\\ x = 0,\\ x = 1,\\ x = 2$',
          'Nol dan $1$ adalah titik kritis di mana banyak operasi menghasilkan nilai identik (mis. $1^n = 1$, $0^n = 0$).',
        ],
        [
          'Dinyatakan $0 < x < 1$',
          '$x = 0{,}5,\\ x = 0{,}1,\\ x = 0{,}99$',
          'Di zona ini berlaku: $x^2 < x < \\sqrt{x} < 1$. Hirarki ini adalah kunci menjawab banyak soal QC tanpa kalkulasi.',
        ],
        [
          'Dinyatakan $x > 1$',
          '$x = 1{,}5,\\ x = 2,\\ x = 10$',
          'Di zona ini berlaku kebalikannya: $\\sqrt{x} < x < x^2$.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '3. Panduan Soal Kecukupan Data (Data Sufficiency)',
      content:
        'Soal **Kecukupan Data** (**Data Sufficiency**) adalah jenis soal SKD yang tidak meminta Anda mencari hasil akhir hitungan. Soal ini hanya bertanya apakah informasi yang diberikan **sudah cukup untuk menjawab pertanyaan**. Pola pilihan jawabannya selalu tetap:',
      keyPoints: [
        '**A** — Pernyataan (1) **SAJA cukup**, tetapi pernyataan (2) saja **TIDAK cukup**.',
        '**B** — Pernyataan (2) **SAJA cukup**, tetapi pernyataan (1) saja **TIDAK cukup**.',
        '**C** — **KEDUA** pernyataan harus digabung agar cukup, tetapi jika dipakai sendiri-sendiri **tidak cukup**.',
        '**D** — **MASING-MASING** pernyataan saja (pakai (1) saja atau (2) saja) **sudah cukup**.',
        '**E** — Pernyataan (1) dan (2) digabungkan pun tetap **TIDAK cukup** untuk menjawab pertanyaan.',
        '**Cara menjawab pertanyaan Ya/Tidak:** Untuk pertanyaan seperti "Apakah $x > 5$?", suatu pernyataan dianggap **CUKUP** jika jawabannya selalu pasti, yaitu selalu "Ya" atau selalu "Tidak". Jika jawabannya kadang "Ya" dan kadang "Tidak", pernyataan itu **TIDAK CUKUP**.',
        '**Cara menjawab pertanyaan Nilai Pasti:** Untuk pertanyaan "Berapa nilai $x$?", suatu pernyataan dianggap **CUKUP** jika hanya menghasilkan **tepat satu nilai** $x$. Jika masih ada dua kemungkinan nilai atau lebih, pernyataan itu **TIDAK CUKUP**.',
        '**Urutan pemeriksaan wajib:** Pertama, periksa pernyataan (1) secara **terpisah** (anggap pernyataan (2) tidak ada). Kedua, periksa pernyataan (2) secara **terpisah** (anggap pernyataan (1) tidak ada). Ketiga, barulah gabungkan keduanya jika masing-masing belum cukup.',
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Pecahan Dasar (1/2 sampai 1/25) & Cara Hitung Persen Cepat',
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
      title: '5. Kelipatan Pecahan Penting & Pola Angka Berulang (2/3, 3/4, Per-7, 8, 9, 11, 12)',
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
      title: '6. Tabel Bilangan Kuadrat (1²–30²) & Kubik (1³–12³)',
      headers: ['Basis ($n$)', 'Kuadrat ($n^2$)', 'Basis ($n$)', 'Kuadrat ($n^2$) & Kubik ($n^3$)'],
      rows: [
        ['$1$ / $11$', '$1^2 = 1$ ; $11^2 = 121$', '$21$ / $1^3$', '$21^2 = 441$ ; $1^3 = 1$'],
        ['$2$ / $12$', '$2^2 = 4$ ; $12^2 = 144$', '$22$ / $2^3$', '$22^2 = 484$ ; $2^3 = 8$'],
        ['$3$ / $13$', '$3^2 = 9$ ; $13^2 = 169$', '$23$ / $3^3$', '$23^2 = 529$ ; $3^3 = 27$'],
        ['$4$ / $14$', '$4^2 = 16$ ; $14^2 = 196$', '$24$ / $4^3$', '$24^2 = 576$ ; $4^3 = 64$'],
        ['$5$ / $15$', '$5^2 = 25$ ; $15^2 = 225$', '$25$ / $5^3$', '$25^2 = 625$ ; $5^3 = 125$'],
        ['$6$ / $16$', '$6^2 = 36$ ; $16^2 = 256$', '$26$ / $6^3$', '$26^2 = 676$ ; $6^3 = 216$'],
        ['$7$ / $17$', '$7^2 = 49$ ; $17^2 = 289$', '$27$ / $7^3$', '$27^2 = 729$ ; $7^3 = 343$'],
        ['$8$ / $18$', '$8^2 = 64$ ; $18^2 = 324$', '$28$ / $8^3$', '$28^2 = 784$ ; $8^3 = 512$'],
        ['$9$ / $19$', '$9^2 = 81$ ; $19^2 = 361$', '$29$ / $9^3$', '$29^2 = 841$ ; $9^3 = 729$'],
        ['$10$ / $20$', '$10^2 = 100$ ; $20^2 = 400$', '$30$ / $10^3$', '$30^2 = 900$ ; $10^3 = 1000$'],
        ['$11^3$', '$11^3 = 1331$ (simetris Pascal)', '$12^3$', '$12^3 = 1728$ (1 lusin kubik)'],
      ],
    },
    {
      type: 'comparison_table',
      title: '7. Ringkasan Hafalan Cepat & Daftar Kesalahan yang Perlu Dihindari',
      headers: [
        'Topik / Kasus Khusus',
        'Rumus Pintas & Aturan Kunci',
        'Jebakan Hitungan & Cara Menghindarinya',
      ],
      rows: [
        [
          'Pecahan Istimewa Unit ($\\frac{1}{2}$ s.d. $\\frac{1}{25}$)',
          '$\\frac{1}{3}=33{,}33\\%;\\ \\frac{1}{6}=16{,}67\\%;\\ \\frac{1}{7}=14{,}29\\%;\\ \\frac{1}{8}=12{,}5\\%;\\ \\frac{1}{9}=11{,}11\\%;\\ \\frac{1}{11}=9{,}09\\%;\\ \\frac{1}{12}=8{,}33\\%;\\ \\frac{1}{16}=6{,}25\\%;\\ \\frac{1}{20}=5\\%;\\ \\frac{1}{25}=4\\%$',
          'Jangan mengalikan desimal panjang secara manual! Konversi persen ke pecahan unit atau kelipatannya ($37{,}5\\%=\\frac{3}{8}$, $83{,}33\\%=\\frac{5}{6}$, $112{,}5\\%=\\frac{9}{8}$).',
        ],
        [
          'Trik Komutatif & Dekomposisi Persen',
          '$a\\% \\text{ dari } b = b\\% \\text{ dari } a$; siklus per-7 ($142857$): $\\frac{1}{7}=14{,}28\\%,\\ \\frac{2}{7}=28{,}57\\%,\\ \\frac{3}{7}=42{,}86\\%,\\ \\frac{4}{7}=57{,}14\\%,\\ \\frac{5}{7}=71{,}43\\%,\\ \\frac{6}{7}=85{,}71\\%$',
          'Tukar arah persen bila angka lebih ramah (mis. $16\\% \\times 25 = 25\\% \\times 16 = 4$); untuk desimal berulang, gunakan $0{,}\\overline{a}=\\frac{a}{9}$ dan $0{,}\\overline{ab}=\\frac{ab}{99}$.',
        ],
        [
          'Identitas Aljabar untuk X vs Y',
          '$a^2 - b^2 = (a+b)(a-b)$; $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$; $a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$',
          'Jebakan fatal: mengira $(a+b)^2 = a^2 + b^2$ atau $\\sqrt{a^2+b^2} = a+b$. Selalu pakai selisih kuadrat untuk angka besar seperti $2027^2 - 2025^2$.',
        ],
        [
          'Bilangan Kuadrat ($1^2$–$30^2$), Kubik ($1^3$–$12^3$) & Akar',
          'Akhiran $5$: $(a5)^2 = [a(a+1)]25$; selisih berurutan: $(n+1)^2 - n^2 = 2n+1$; nilai mutlak akar: $\\sqrt{x^2} = |x|$',
          'Digit satuan kuadrat sempurna TIDAK PERNAH berakhir pada $2, 3, 7, 8$. Jebakan QC: $\\sqrt{x^2}$ bernilai $-x$ saat $x < 0$ (bukan selalu $x$!).',
        ],
        [
          'Pertidaksamaan & Perkalian/Pembagian Variabel',
          'Jika $a > b$ dan $c < 0 \\implies ac < bc$ (tanda BERBALIK); uji selisih $X - Y$ terlebih dahulu',
          'Jangan mengalikan/membagi silang pertidaksamaan dengan variabel $x$ jika tanda $x$ belum pasti positif, karena $x$ bisa negatif atau nol.',
        ],
        [
          'Zona Domain Bilangan ($0 < x < 1$ vs $x > 1$ vs $x < 0$)',
          '$0 < x < 1$: $x^3 < x^2 < x < \\sqrt{x} < 1$; $x > 1$: $\\sqrt{x} < x < x^2 < x^3$; selalu uji titik $\\{-2, -0{,}5, 0, 0{,}5, 1, 2\\}$',
          'Asumsi implisit $x > 0$ atau $x$ bilangan bulat adalah jebakan tersering; $x^2 > x$ bisa dipenuhi oleh $x = -1$ maupun $x = 2$, namun gagal di $x = 0{,}5$.',
        ],
        [
          'Regresi ke Tengah pada Perbandingan Pecahan',
          'Untuk $a, b, k > 0$: jika $\\frac{a}{b} < 1$ maka $\\frac{a+k}{b+k} > \\frac{a}{b}$; jika $\\frac{a}{b} > 1$ maka $\\frac{a+k}{b+k} < \\frac{a}{b}$',
          'Menambah pembilang dan penyebut dengan bilangan positif sama $k$ selalu menarik pecahan mendekati $1$ (bukan mempertahankan nilainya).',
        ],
        [
          'Kecukupan Data (DS): Nilai Pasti vs Yes/No & PLDV',
          'Nilai Pasti: harus tepat $1$ nilai unik; Yes/No: pasti Ya ATAU pasti Tidak = Cukup; $2$ PLDV unik jika $\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}$',
          'Selalu uji Pernyataan (1) terisolasi lalu Pernyataan (2) terisolasi sebelum menggabung (1)+(2). Hati-hati persamaan kuadrat $x^2 = 9$ memberi 2 nilai ($\\pm 3$), sehingga TIDAK cukup!',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-N03-MD-01',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'QC Dasar — Penyederhanaan Linear',
      stem: 'Diketahui $p > 0$. Bandingkan nilai berikut:\n\n$X: 3p + 7$\n\n$Y: 2p + 10$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Benar. Kurangi $2p + 7$ dari keduanya: $X - Y = p - 3$. Karena $p > 0$, kita tidak bisa pastikan $p > 3$ atau $p < 3$. Tunggu — ini perlu peninjauan lebih lanjut.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Salah. Hanya benar jika $p < 3$, tidak berlaku untuk semua $p > 0$.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Salah. $X = Y$ hanya ketika $p = 3$, bukan kondisi yang selalu terpenuhi.',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Benar. Jika $p = 1$: $X = 10, Y = 12 \\Rightarrow X < Y$. Jika $p = 5$: $X = 22, Y = 20 \\Rightarrow X > Y$. Hubungannya bergantung pada nilai $p$.',
        },
        {
          key: 'E',
          text: '$X \\geq Y$',
          optionAnalysis:
            'Salah. Tidak ada informasi yang menjamin $X \\geq Y$ selalu terpenuhi.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Kurangi keduanya: $X - Y = (3p + 7) - (2p + 10) = p - 3$.\n- Jika $p > 3$: $p - 3 > 0 \\Rightarrow X > Y$\n- Jika $p = 3$: $p - 3 = 0 \\Rightarrow X = Y$\n- Jika $0 < p < 3$: $p - 3 < 0 \\Rightarrow X < Y$\nKarena soal hanya menyatakan $p > 0$ (tidak ada batasan lebih lanjut), hubungannya tidak dapat ditentukan secara pasti.',
        fastTrick:
          'Hitung $X - Y = p - 3$. Tanda selisih ini berubah tergantung $p$, langsung simpulkan: Tidak Dapat Ditentukan.',
        trapWarning:
          'Jebakan: Langsung menyederhanakan $3p > 2p$ sehingga "X menang" — ini mengabaikan bahwa konstanta $+7$ vs $+10$ dapat mengubah hubungan.',
      },
    },
    {
      id: 'TIU-N03-MD-02',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'QC Dasar — Pecahan 0 < x < 1',
      stem: 'Diketahui $0 < x < 1$. Bandingkan:\n\n$X: x^3$\n\n$Y: x^2$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Salah. Untuk pecahan antara 0 dan 1, memangkatkan ke eksponen lebih tinggi menghasilkan nilai lebih kecil.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Benar. Di zona $0 < x < 1$, berlaku $x^3 < x^2 < x < 1$. Karena $0 < x < 1$, mengalikan $x^2$ dengan $x < 1$ menghasilkan $x^3 < x^2$.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Salah. $x^3 = x^2$ hanya pada $x = 0$ atau $x = 1$, keduanya tidak termasuk di zona terbuka $(0, 1)$.',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Salah. Hubungannya definitif: selalu $X < Y$ untuk semua $x \\in (0, 1)$.',
        },
        {
          key: 'E',
          text: '$X \\leq Y$',
          optionAnalysis:
            'Hampir benar tetapi kurang presisi. Karena di zona $(0, 1)$ selalu $X < Y$ (tidak pernah $=$), pilihan B lebih tepat.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karena $0 < x < 1$, kita tahu $x < 1$. Kalikan kedua sisi pertidaksamaan $x^2 > 0$ dengan $x$ (positif, tidak ada perubahan tanda):\n$$x^2 \\cdot x \\Rightarrow x^3$$\nKarena kita mengalikan $x^2$ dengan nilai $x$ yang kurang dari 1, hasilnya lebih kecil:\n$$x^3 = x^2 \\cdot x < x^2 \\cdot 1 = x^2$$\nMaka $X = x^3 < x^2 = Y$.',
        fastTrick:
          'Hafal hirarki zona $(0,1)$: $x^n < \\ldots < x^3 < x^2 < x < \\sqrt{x} < 1$. Eksponen lebih besar = nilai lebih kecil.',
      },
    },
    {
      id: 'TIU-N03-MD-03',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'QC Dasar — Perkalian Tanda Tidak Diketahui',
      stem: 'Diketahui $a > b$ dan $c < 0$. Bandingkan:\n\n$X: ac$\n\n$Y: bc$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Salah. Mengalikan dengan $c < 0$ membalik tanda pertidaksamaan.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Benar. Karena $a > b$ dan $c < 0$, mengalikan kedua sisi dengan bilangan negatif membalik arah pertidaksamaan: $ac < bc$.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Salah. $X = Y$ hanya jika $c = 0$, tetapi soal menyatakan $c < 0$.',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Salah. Dengan ketentuan $a > b$ (pasti) dan $c < 0$ (pasti), hasilnya definitif: $X < Y$.',
        },
        {
          key: 'E',
          text: '$X \\geq Y$',
          optionAnalysis:
            'Salah. Ini kebalikan dari fakta yang berlaku saat $c < 0$.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Diberikan: $a > b$ dan $c < 0$.\n\nDari Sifat Perkalian Pertidaksamaan: mengalikan kedua sisi pertidaksamaan dengan bilangan **negatif** membalik arah relasi:\n$$a > b \\xrightarrow{\\times c,\\ c<0} ac < bc$$\n\nMaka $X = ac < bc = Y$.',
        fastTrick:
          'Ingat hukum besi: **kalikan bilangan negatif → balik tanda**. $a > b$ dan $c < 0$ → langsung $ac < bc$.',
      },
    },
    {
      id: 'TIU-N03-MD-04',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kecukupan Data — Nilai Pasti (Satu Persamaan)',
      stem: 'Berapa nilai $x$?\n\n(1) $2x + 5 = 13$\n(2) $x^2 = 16$',
      options: [
        {
          key: 'A',
          text: 'Pernyataan (1) SAJA cukup, (2) tidak cukup',
          optionAnalysis:
            'Benar. Pernyataan (1) memberikan tepat satu nilai: $x = 4$. Pernyataan (2) menghasilkan dua nilai ($x = 4$ atau $x = -4$), sehingga tidak cukup untuk menentukan nilai pasti $x$.',
        },
        {
          key: 'B',
          text: 'Pernyataan (2) SAJA cukup, (1) tidak cukup',
          optionAnalysis:
            'Salah. Pernyataan (2) menghasilkan dua solusi ($\\pm 4$), tidak cukup. Pernyataan (1) memberikan solusi tunggal.',
        },
        {
          key: 'C',
          text: 'KEDUA pernyataan bersama-sama cukup, masing-masing tidak',
          optionAnalysis:
            'Salah. Pernyataan (1) sudah cukup secara mandiri.',
        },
        {
          key: 'D',
          text: 'MASING-MASING pernyataan sudah cukup',
          optionAnalysis:
            'Salah. Pernyataan (2) saja menghasilkan $x = \\pm 4$, belum cukup tanpa informasi tambahan.',
        },
        {
          key: 'E',
          text: 'KEDUA pernyataan bersama-sama TIDAK cukup',
          optionAnalysis:
            'Salah. Pernyataan (1) sudah mencukupi secara tunggal.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          '**Evaluasi (1) secara isolasi:** $2x + 5 = 13 \\Rightarrow 2x = 8 \\Rightarrow x = 4$. Satu nilai pasti → CUKUP.\n\n**Evaluasi (2) secara isolasi:** $x^2 = 16 \\Rightarrow x = 4$ atau $x = -4$. Dua nilai → TIDAK CUKUP.\n\nKarena (1) cukup dan (2) tidak cukup → Jawaban **A**.',
        fastTrick:
          'Persamaan linear derajat 1 (satu variabel) selalu menghasilkan tepat satu solusi = selalu CUKUP. Persamaan kuadrat biasanya menghasilkan dua solusi = perlu dicek tanda atau batasan tambahan.',
      },
    },
    {
      id: 'TIU-N03-MD-05',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kecukupan Data — Pertanyaan Yes/No',
      stem: 'Apakah $n$ habis dibagi $6$?\n\n(1) $n$ habis dibagi $3$\n(2) $n$ habis dibagi $2$',
      options: [
        {
          key: 'A',
          text: 'Pernyataan (1) SAJA cukup, (2) tidak cukup',
          optionAnalysis:
            'Salah. $n = 3$ habis dibagi $3$ tetapi tidak habis dibagi $6$. Pernyataan (1) tidak menjamin $n$ habis dibagi $6$.',
        },
        {
          key: 'B',
          text: 'Pernyataan (2) SAJA cukup, (1) tidak cukup',
          optionAnalysis:
            'Salah. $n = 2$ habis dibagi $2$ tetapi tidak habis dibagi $6$. Pernyataan (2) juga tidak cukup secara mandiri.',
        },
        {
          key: 'C',
          text: 'KEDUA pernyataan bersama-sama cukup, masing-masing tidak',
          optionAnalysis:
            'Benar. Jika $n$ habis dibagi $2$ DAN $3$, maka $n$ habis dibagi $\\text{lcm}(2, 3) = 6$. Masing-masing tidak cukup, tetapi gabungan keduanya cukup.',
        },
        {
          key: 'D',
          text: 'MASING-MASING pernyataan sudah cukup',
          optionAnalysis:
            'Salah. Seperti dijelaskan, masing-masing pernyataan tidak menjamin keterbagian dengan $6$.',
        },
        {
          key: 'E',
          text: 'KEDUA pernyataan bersama-sama TIDAK cukup',
          optionAnalysis:
            'Salah. Kombinasi habis dibagi $2$ dan habis dibagi $3$ menjamin habis dibagi $6$ (karena $\\gcd(2, 3) = 1$).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          '**Evaluasi (1) isolasi:** $n = 3$ memenuhi (1) tetapi $3 \\div 6$ tidak habis → (1) tidak cukup, bisa "Ya" atau "Tidak".\n\n**Evaluasi (2) isolasi:** $n = 2$ memenuhi (2) tetapi $2 \\div 6$ tidak habis → (2) tidak cukup.\n\n**Gabungan (1) + (2):** $n$ habis dibagi $2$ dan $3$. Karena $\\gcd(2, 3) = 1$ (relatif prima), maka $n$ habis dibagi $2 \\times 3 = 6$. → CUKUP. Jawaban **C**.',
        fastTrick:
          'Faktorisasi $6 = 2 \\times 3$. Dua faktor prima berbeda. Butuh kedua pernyataan secara bersamaan untuk menjamin keterbagian.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N03-HOTS-01',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'QC — Pangkat Genap Variabel Bebas Tanda',
      stem: 'Tidak ada informasi tambahan mengenai $m$. Bandingkan:\n\n$X: m^4 + 1$\n\n$Y: m^2 + 1$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Salah. Untuk $m = 0{,}5$: $X = 0{,}0625 + 1 = 1{,}0625$ dan $Y = 0{,}25 + 1 = 1{,}25$. Jadi $X < Y$.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Salah. Untuk $m = 2$: $X = 16 + 1 = 17$ dan $Y = 4 + 1 = 5$. Jadi $X > Y$.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Salah. $X = Y$ hanya ketika $m^4 = m^2$, yaitu $m = 0, \\pm 1$. Tidak selalu berlaku.',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Benar. Hubungan $X$ vs $Y$ bergantung apakah $|m| > 1$, $|m| = 1$, atau $|m| < 1$. Tidak ada informasi batasan $m$, sehingga tidak dapat ditentukan.',
        },
        {
          key: 'E',
          text: '$X \\geq Y$',
          optionAnalysis:
            'Salah. Sudah dibuktikan untuk $m = 0{,}5$ bahwa $X < Y$.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Hitung $X - Y = m^4 - m^2 = m^2(m^2 - 1) = m^2(m-1)(m+1)$.\n\nKarena $m^2 \\geq 0$ selalu, tanda selisih ditentukan oleh $(m^2 - 1)$:\n- Jika $|m| > 1$: $m^2 - 1 > 0 \\Rightarrow X - Y > 0 \\Rightarrow X > Y$\n- Jika $|m| = 1$: $m^2 - 1 = 0 \\Rightarrow X = Y$\n- Jika $|m| < 1$: $m^2 - 1 < 0 \\Rightarrow X - Y < 0 \\Rightarrow X < Y$\n\nTanpa batasan $m$, tidak dapat ditentukan.',
        fastTrick:
          'Faktorkan $m^4 - m^2 = m^2(m^2 - 1)$. Tanda bergantung pada $m^2 - 1$, yang positif di luar $(-1, 1)$ dan negatif di dalam.',
        trapWarning:
          'Jebakan: Karena eksponen genap ($m^4, m^2$) keduanya selalu $\\geq 0$, peserta cenderung mengira $m^4 \\geq m^2$ selalu. SALAH untuk $|m| < 1$.',
      },
    },
    {
      id: 'TIU-N03-HOTS-02',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'QC — Akar Kuadrat vs Linear Positif',
      stem: 'Diketahui $x > 1$. Bandingkan:\n\n$X: \\sqrt{x + 1}$\n\n$Y: \\sqrt{x} + \\frac{1}{2\\sqrt{x}}$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Salah. Uji $x = 4$: $X = \\sqrt{5} \\approx 2{,}236$, $Y = 2 + \\frac{1}{4} = 2{,}25$. Jadi $X < Y$.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Benar. $Y = \\sqrt{x} + \\frac{1}{2\\sqrt{x}}$ adalah aproksimasi Taylor pertama dari $\\sqrt{x+1}$, dan aproksimasi ini selalu sedikit lebih besar dari nilai sebenarnya untuk $x > 1$.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Salah. Kesetaraan berlaku hanya di titik limit ($x \\to \\infty$), bukan untuk nilai $x$ terhingga.',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Salah. Hubungannya definitif $X < Y$ untuk semua $x > 1$, dapat dibuktikan melalui ketidaksamaan AM-GM.',
        },
        {
          key: 'E',
          text: '$X \\leq Y$',
          optionAnalysis:
            'Hampir benar tetapi kurang presisi karena keduanya tidak pernah sama untuk $x > 1$ berhingga. Pilihan B ($X < Y$) lebih tepat.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kuadratkan kedua sisi untuk membandingkan (keduanya positif, sehingga aman):\n$$X^2 = x + 1$$\n$$Y^2 = \\left(\\sqrt{x} + \\frac{1}{2\\sqrt{x}}\\right)^2 = x + 1 + \\frac{1}{4x}$$\n\nKarena $Y^2 = X^2 + \\frac{1}{4x}$ dan $\\frac{1}{4x} > 0$ untuk $x > 1$, maka:\n$$Y^2 > X^2 \\Rightarrow Y > X \\Rightarrow X < Y$$',
        fastTrick:
          'Kuadratkan keduanya. $Y^2 - X^2 = \\frac{1}{4x} > 0$ untuk $x > 1$. Langsung $X < Y$.',
        trapWarning:
          'Jangan coba menghitung nilai desimal secara langsung di soal ini — gunakan teknik kuadratkan dan bandingkan.',
      },
    },
    {
      id: 'TIU-N03-HOTS-03',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'QC — Pecahan Kompleks dengan Variabel Pembilang & Penyebut',
      stem: 'Diketahui $a > b > 0$. Bandingkan:\n\n$X: \\dfrac{a}{b}$\n\n$Y: \\dfrac{a + 5}{b + 5}$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Benar. Karena $a > b > 0$, menambahkan $5$ ke pembilang dan penyebut yang tidak seimbang akan memperkecil rasionya menuju $1$. Secara aljabar, $X - Y = \\frac{5(a - b)}{b(b + 5)} > 0$.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Salah. Membuktikan sebaliknya: uji $a = 10, b = 2$: $X = 5$, $Y = \\frac{15}{7} \\approx 2{,}14$. Jelas $X > Y$.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Salah. $X = Y$ hanya jika $a = b$, tetapi soal menyatakan $a > b$.',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Salah. Dengan $a > b > 0$, hubungannya definitif: selalu $X > Y$.',
        },
        {
          key: 'E',
          text: '$X \\geq Y$',
          optionAnalysis:
            'Kurang tepat. Karena $a > b$ (bukan $a \\geq b$), selalu $X > Y$ (tidak mungkin sama), sehingga pilihan A lebih presisi.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Hitung $X - Y$:\n$$X - Y = \\frac{a}{b} - \\frac{a + 5}{b + 5} = \\frac{a(b + 5) - b(a + 5)}{b(b + 5)}$$\n$$= \\frac{ab + 5a - ab - 5b}{b(b + 5)} = \\frac{5(a - b)}{b(b + 5)}$$\n\nKarena $a > b > 0$:\n- Pembilang: $5(a - b) > 0$\n- Penyebut: $b(b + 5) > 0$\n\nMaka $X - Y > 0 \\Rightarrow X > Y$.',
        fastTrick:
          'Prinsip "regresif ke tengah": menambahkan bilangan yang sama ke pembilang dan penyebut suatu pecahan $>1$ akan **memperkecil** pecahan tersebut (mendekati 1). Karena $\\frac{a}{b} > 1$, maka $\\frac{a+5}{b+5} < \\frac{a}{b}$.',
        trapWarning:
          'Jebakan: Menyangka penambahan konstanta di atas dan bawah tidak mengubah rasio (seperti mengalikan). Sebenarnya $\\frac{a+k}{b+k} \\neq \\frac{a}{b}$ kecuali $a = b$.',
      },
    },
    {
      id: 'TIU-N03-HOTS-04',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'QC — Bilangan Bulat Negatif vs Pecahan',
      stem: 'Diketahui $n$ adalah bilangan bulat negatif. Bandingkan:\n\n$X: n^2 + n$\n\n$Y: 0$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Salah. Untuk $n = -1$: $X = 1 + (-1) = 0$. Jadi $X = Y$, bukan $X > Y$.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Salah. Untuk $n = -1$: $X = 0$. Untuk $n = -100$: $X = 10000 - 100 = 9900 > 0$.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Salah. $X = 0$ hanya ketika $n = 0$ atau $n = -1$. Untuk bilangan bulat negatif $n \\leq -2$, $X > 0$.',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Benar. Untuk $n = -1$: $X = 0 = Y$. Untuk $n = -2$: $X = 4 - 2 = 2 > Y$. Hubungannya bergantung pada nilai $n$.',
        },
        {
          key: 'E',
          text: '$X \\geq Y$',
          optionAnalysis:
            'Hampir diterima, tetapi pilihan ini tidak sepenuhnya tepat karena soal meminta hubungan definitif, bukan rentang.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Faktorkan: $X = n^2 + n = n(n + 1)$.\n\nIni adalah hasil kali dua bilangan bulat berurutan: $n$ dan $n + 1$.\n\n- Jika $n = -1$: $n(n+1) = (-1)(0) = 0 = Y$\n- Jika $n = -2$: $n(n+1) = (-2)(-1) = 2 > Y$\n- Jika $n = -3$: $n(n+1) = (-3)(-2) = 6 > Y$\n\nUntuk $n \\leq -2$: dua bilangan negatif dikalikan → hasil positif → $X > Y$.\nUntuk $n = -1$: $X = 0 = Y$.\n\nKarena hasilnya berbeda-beda, hubungannya Tidak Dapat Ditentukan.',
        fastTrick:
          'Faktorkan $n(n+1)$. Dua bilangan berurutan di zona negatif: jika $n = -1$, hasilnya $0$; jika $n \\leq -2$, hasilnya positif. Ambiguitas = Tidak Dapat Ditentukan.',
        trapWarning:
          'Jebakan: Langsung menyimpulkan $n^2 > 0$ dan $n < 0$ sehingga "tidak jelas tanda $X$". Padahal factoring $n(n+1)$ langsung menunjukkan kasus per kasus.',
      },
    },
    {
      id: 'TIU-N03-HOTS-05',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'QC — Perbandingan Rata-Rata vs Nilai Spesifik',
      stem: 'Rata-rata lima bilangan bulat positif berbeda adalah $12$. Bandingkan:\n\n$X:$ Nilai terbesar di antara lima bilangan tersebut\n\n$Y: 20$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Salah. Contoh: $\\{10, 11, 12, 13, 14\\}$ memiliki rata-rata $12$ dan nilai terbesar $14 < 20$.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Salah. Contoh: $\\{1, 2, 3, 4, 50\\}$ memiliki rata-rata $12$ dan nilai terbesar $50 > 20$.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Salah. Nilai terbesar bisa bervariasi, tidak harus $20$.',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Benar. Total kelima bilangan adalah $60$. Nilai terbesar bisa kurang dari, sama dengan, atau lebih besar dari $20$, tergantung distribusi keempat bilangan lainnya.',
        },
        {
          key: 'E',
          text: '$X \\geq Y$',
          optionAnalysis:
            'Salah. Sudah dibuktikan dengan contoh $\\{10, 11, 12, 13, 14\\}$ bahwa nilai terbesar bisa $< 20$.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Total kelima bilangan: $5 \\times 12 = 60$.\n\n**Contoh 1 (X < Y):** $\\{10, 11, 12, 13, 14\\}$ — rata-rata $= 12$, nilai terbesar $= 14 < 20$.\n\n**Contoh 2 (X = Y):** $\\{8, 9, 10, 13, 20\\}$ — rata-rata $= 12$, nilai terbesar $= 20 = Y$.\n\n**Contoh 3 (X > Y):** $\\{1, 2, 3, 15, 39\\}$ — rata-rata $= 12$, nilai terbesar $= 39 > 20$.\n\nKetiga relasi mungkin terjadi → Tidak Dapat Ditentukan.',
        fastTrick:
          'Untuk membuktikan "Tidak Dapat Ditentukan", cukup temukan satu contoh di mana $X < Y$ dan satu contoh di mana $X > Y$. Tidak perlu mencari semua kemungkinan.',
        trapWarning:
          'Jebakan: Berpikir bahwa "nilai terbesar dari rata-rata $12$ pasti ≥ $12$, dan $12 < 20$, jadi X < Y". Ini mengabaikan kebebasan distribusi bilangan.',
      },
    },
    {
      id: 'TIU-N03-HOTS-06',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'DS — Dua Persamaan Linear Dua Variabel',
      stem: 'Berapa nilai $x + y$?\n\n(1) $3x + 2y = 18$\n(2) $x - y = 1$',
      options: [
        {
          key: 'A',
          text: 'Pernyataan (1) SAJA cukup, (2) tidak cukup',
          optionAnalysis:
            'Salah. Pernyataan (1) saja memiliki tak terhingga solusi $(x, y)$ sehingga $x + y$ tidak tentu.',
        },
        {
          key: 'B',
          text: 'Pernyataan (2) SAJA cukup, (1) tidak cukup',
          optionAnalysis:
            'Salah. Pernyataan (2) saja juga memiliki tak terhingga solusi.',
        },
        {
          key: 'C',
          text: 'KEDUA pernyataan bersama-sama cukup, masing-masing tidak',
          optionAnalysis:
            'Benar. Dua persamaan linear dengan dua variabel berbeda dapat diselesaikan secara unik: $x = 4, y = 3$, sehingga $x + y = 7$.',
        },
        {
          key: 'D',
          text: 'MASING-MASING pernyataan sudah cukup',
          optionAnalysis:
            'Salah. Masing-masing persamaan saja tidak cukup menentukan nilai $x + y$.',
        },
        {
          key: 'E',
          text: 'KEDUA pernyataan bersama-sama TIDAK cukup',
          optionAnalysis:
            'Salah. Gabungan dua persamaan linear independent dengan dua variabel selalu memberikan solusi unik.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          '**Evaluasi (1) isolasi:** $3x + 2y = 18$ → tak terhingga solusi (misal $(6, 0)$, $(4, 3)$) → tidak cukup.\n\n**Evaluasi (2) isolasi:** $x - y = 1$ → tak terhingga solusi → tidak cukup.\n\n**Gabungan:** Sistem $\\begin{cases} 3x + 2y = 18 \\\\ x - y = 1 \\end{cases}$. Dari (2): $x = y + 1$. Substitusi ke (1): $3(y+1) + 2y = 18 \\Rightarrow 5y = 15 \\Rightarrow y = 3, x = 4$. Maka $x + y = 7$. → CUKUP. Jawaban **C**.',
        fastTrick:
          'Dua persamaan linear, dua variabel, koefisien tidak proporsional → sistem konsisten dengan solusi unik → gabungan cukup.',
      },
    },
    {
      id: 'TIU-N03-HOTS-07',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'DS — Keterbagian & Faktor Prima',
      stem: 'Apakah bilangan bulat positif $k$ habis dibagi $24$?\n\n(1) $k$ habis dibagi $8$\n(2) $k$ habis dibagi $6$',
      options: [
        {
          key: 'A',
          text: 'Pernyataan (1) SAJA cukup, (2) tidak cukup',
          optionAnalysis:
            'Salah. $k = 8$ habis dibagi $8$ tetapi tidak habis dibagi $24$.',
        },
        {
          key: 'B',
          text: 'Pernyataan (2) SAJA cukup, (1) tidak cukup',
          optionAnalysis:
            'Salah. $k = 6$ habis dibagi $6$ tetapi tidak habis dibagi $24$.',
        },
        {
          key: 'C',
          text: 'KEDUA pernyataan bersama-sama cukup, masing-masing tidak',
          optionAnalysis:
            'Salah. $\\text{lcm}(8, 6) = 24$, jadi jika habis dibagi $8$ dan $6$, belum tentu habis dibagi $24$ — perlu dicek dengan uji: $k = 24$ memenuhi, $k = 48$ memenuhi, namun perlu analisis lebih hati-hati. Sebenarnya $\\text{lcm}(8,6) = 24$, sehingga ya, kombinasi mencukupi.',
        },
        {
          key: 'D',
          text: 'MASING-MASING pernyataan sudah cukup',
          optionAnalysis:
            'Salah. Masing-masing pernyataan tidak menjamin keterbagian dengan $24$.',
        },
        {
          key: 'E',
          text: 'KEDUA pernyataan bersama-sama TIDAK cukup',
          optionAnalysis:
            'Salah. Kombinasi keduanya cukup karena $\\text{lcm}(8, 6) = 24$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          '$24 = 2^3 \\times 3$.\n\n**Evaluasi (1) isolasi:** $8 = 2^3$. $k$ habis dibagi $8$ artinya $2^3 \\mid k$. Namun $3 \\mid k$ belum terjamin (contoh: $k = 8$). → Tidak cukup.\n\n**Evaluasi (2) isolasi:** $6 = 2 \\times 3$. $k$ habis dibagi $6$ artinya $2 \\mid k$ dan $3 \\mid k$. Namun $2^3 \\mid k$ belum terjamin (contoh: $k = 6$). → Tidak cukup.\n\n**Gabungan:** $k$ habis dibagi $8 = 2^3$ dan habis dibagi $6 = 2 \\times 3$. Maka $2^3 \\mid k$ dan $3 \\mid k$. Ini berarti $2^3 \\times 3 = 24 \\mid k$. → CUKUP. Jawaban **C**.',
        fastTrick:
          'Hitung $\\text{lcm}(8, 6) = 24$. Jika $k$ habis dibagi $\\text{lcm}(8, 6)$, berarti $k$ habis dibagi $24$. Jawaban C.',
        trapWarning:
          'Jebakan: Menyangka $8 + 6 = 14 \\neq 24$ sehingga "tidak cukup". Pakai $\\text{lcm}$, bukan penjumlahan!',
      },
    },
    {
      id: 'TIU-N03-HOTS-08',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'DS — Pertidaksamaan & Nilai Absolut',
      stem: 'Apakah $|x - 3| < 2$?\n\n(1) $x > 1$\n(2) $x < 5$',
      options: [
        {
          key: 'A',
          text: 'Pernyataan (1) SAJA cukup, (2) tidak cukup',
          optionAnalysis:
            'Salah. $x = 100$ memenuhi (1) tetapi $|100 - 3| = 97 \\not< 2$.',
        },
        {
          key: 'B',
          text: 'Pernyataan (2) SAJA cukup, (1) tidak cukup',
          optionAnalysis:
            'Salah. $x = -100$ memenuhi (2) tetapi $|-100 - 3| = 103 \\not< 2$.',
        },
        {
          key: 'C',
          text: 'KEDUA pernyataan bersama-sama cukup, masing-masing tidak',
          optionAnalysis:
            'Salah. Gabungan (1) dan (2) memberikan $1 < x < 5$, tetapi pertanyaannya $|x-3| < 2 \\Leftrightarrow 1 < x < 5$. Ini berarti gabungan tepat menentukan jawabannya "Ya" selalu.',
        },
        {
          key: 'D',
          text: 'MASING-MASING pernyataan sudah cukup',
          optionAnalysis:
            'Salah. Sudah dibuktikan masing-masing tidak cukup.',
        },
        {
          key: 'E',
          text: 'KEDUA pernyataan bersama-sama TIDAK cukup',
          optionAnalysis:
            'Salah. Gabungan $1 < x < 5$ identik dengan $|x - 3| < 2$, sehingga selalu "Ya".',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Konversi nilai absolut: $|x - 3| < 2 \\Leftrightarrow -2 < x - 3 < 2 \\Leftrightarrow 1 < x < 5$.\n\nSoal sebenarnya: "Apakah $1 < x < 5$?"\n\n**Evaluasi (1) isolasi:** $x > 1$. Contoh $x = 100$: $1 < 100 < 5$? Tidak. → Tidak cukup.\n\n**Evaluasi (2) isolasi:** $x < 5$. Contoh $x = -10$: $1 < -10 < 5$? Tidak. → Tidak cukup.\n\n**Gabungan:** $x > 1$ DAN $x < 5$ → $1 < x < 5$ → $|x - 3| < 2$ selalu "Ya". → CUKUP. Jawaban **C**.',
        fastTrick:
          'Konversi $|x-3| < 2$ menjadi $1 < x < 5$. Lalu cek apakah dua pernyataan bersama memberikan tepat zona tersebut.',
      },
    },
    {
      id: 'TIU-N03-HOTS-09',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'QC — Perbandingan dengan Eksponen Pecahan',
      stem: 'Diketahui $k > 0$ dan $k \\neq 1$. Bandingkan:\n\n$X: k^{1/3}$\n\n$Y: k^{1/2}$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Salah. Untuk $k = 4$: $X = \\sqrt[3]{4} \\approx 1{,}587$ dan $Y = 2$. Jadi $X < Y$.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Salah. Untuk $k = 0{,}25$: $X = \\sqrt[3]{0{,}25} \\approx 0{,}63$ dan $Y = 0{,}5$. Jadi $X > Y$.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Salah. $X = Y$ hanya jika $k^{1/3} = k^{1/2}$, yaitu $k = 1$, tetapi soal mengecualikan $k = 1$.',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Benar. Untuk $k > 1$: $k^{1/3} < k^{1/2}$ (X < Y). Untuk $0 < k < 1$: $k^{1/3} > k^{1/2}$ (X > Y). Hubungannya bergantung apakah $k > 1$ atau $k < 1$.',
        },
        {
          key: 'E',
          text: '$X \\geq Y$',
          optionAnalysis:
            'Salah. Sudah dibuktikan $X < Y$ untuk $k > 1$.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Bandingkan eksponen: $\\frac{1}{3}$ vs $\\frac{1}{2}$. Karena $\\frac{1}{3} < \\frac{1}{2}$:\n- Jika $k > 1$: fungsi $k^t$ meningkat terhadap $t$, maka $k^{1/3} < k^{1/2}$ → $X < Y$.\n- Jika $0 < k < 1$: fungsi $k^t$ menurun terhadap $t$, maka $k^{1/3} > k^{1/2}$ → $X > Y$.\n\nTanpa batasan pasti apakah $k > 1$ atau $k < 1$, hubungannya Tidak Dapat Ditentukan.',
        fastTrick:
          'Prinsip: untuk $k > 1$ eksponen lebih besar menghasilkan nilai lebih besar; untuk $0 < k < 1$ eksponen lebih besar menghasilkan nilai lebih kecil. Tidak ada batasan $k$ → Tidak Dapat Ditentukan.',
        trapWarning:
          'Jebakan: "Penyebut $3 > 2$ maka $k^{1/3} < k^{1/2}$". Ini hanya benar untuk $k > 1$!',
      },
    },
    {
      id: 'TIU-N03-HOTS-10',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'DS — Keliling & Luas Bangun Datar',
      stem: 'Berapa luas persegi panjang ABCD?\n\n(1) Keliling persegi panjang adalah $28$ cm\n(2) Panjangnya $3$ cm lebih besar daripada lebarnya',
      options: [
        {
          key: 'A',
          text: 'Pernyataan (1) SAJA cukup, (2) tidak cukup',
          optionAnalysis:
            'Salah. Keliling $28$ cm memberikan $p + l = 14$, tetapi masih tak terhingga pasangan $(p, l)$ yang mungkin.',
        },
        {
          key: 'B',
          text: 'Pernyataan (2) SAJA cukup, (1) tidak cukup',
          optionAnalysis:
            'Salah. $p = l + 3$ saja masih tak terhingga kemungkinan.',
        },
        {
          key: 'C',
          text: 'KEDUA pernyataan bersama-sama cukup, masing-masing tidak',
          optionAnalysis:
            'Benar. Dari (1): $p + l = 14$. Dari (2): $p = l + 3$. Substitusi: $l + 3 + l = 14 \\Rightarrow l = 5{,}5$ cm, $p = 8{,}5$ cm. Luas $= 8{,}5 \\times 5{,}5 = 46{,}75$ cm².',
        },
        {
          key: 'D',
          text: 'MASING-MASING pernyataan sudah cukup',
          optionAnalysis:
            'Salah. Seperti dijelaskan, masing-masing tidak cukup.',
        },
        {
          key: 'E',
          text: 'KEDUA pernyataan bersama-sama TIDAK cukup',
          optionAnalysis:
            'Salah. Dua persamaan linear dua variabel → solusi unik → luas tertentu.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          '**Evaluasi (1) isolasi:** $2(p + l) = 28 \\Rightarrow p + l = 14$. Ini satu persamaan, dua variabel → tak terhingga solusi → tidak cukup.\n\n**Evaluasi (2) isolasi:** $p - l = 3$. Juga satu persamaan, dua variabel → tidak cukup.\n\n**Gabungan:**\n$$\\begin{cases} p + l = 14 \\\\ p - l = 3 \\end{cases}$$\nJumlahkan: $2p = 17 \\Rightarrow p = 8{,}5$; $l = 14 - 8{,}5 = 5{,}5$.\nLuas $= 8{,}5 \\times 5{,}5 = 46{,}75$ cm². → CUKUP. Jawaban **C**.',
        fastTrick:
          'Dua persamaan linear berbeda (bukan kelipatan satu sama lain) dengan dua variabel pasti menghasilkan solusi unik → gabungan cukup.',
      },
    },
    {
      id: 'TIU-N03-HOTS-11',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'DS — Persamaan Kuadrat Akar Positif',
      stem: 'Berapakah nilai $y$, jika $y$ merupakan bilangan positif?\n\n(1) $y^2 - 5y + 6 = 0$\n(2) $y < 3$',
      options: [
        {
          key: 'A',
          text: 'Pernyataan (1) SAJA cukup, (2) tidak cukup',
          optionAnalysis:
            'Salah. Pernyataan (1) memberikan $y = 2$ atau $y = 3$, dua nilai → tidak cukup secara mandiri.',
        },
        {
          key: 'B',
          text: 'Pernyataan (2) SAJA cukup, (1) tidak cukup',
          optionAnalysis:
            'Salah. $y < 3$ dan $y > 0$ masih banyak kemungkinan.',
        },
        {
          key: 'C',
          text: 'KEDUA pernyataan bersama-sama cukup, masing-masing tidak',
          optionAnalysis:
            'Benar. Dari (1): $y = 2$ atau $y = 3$. Dari (2): $y < 3$. Kombinasi: $y = 2$ satu-satunya solusi.',
        },
        {
          key: 'D',
          text: 'MASING-MASING pernyataan sudah cukup',
          optionAnalysis:
            'Salah. Masing-masing tidak cukup seperti dianalisis.',
        },
        {
          key: 'E',
          text: 'KEDUA pernyataan bersama-sama TIDAK cukup',
          optionAnalysis:
            'Salah. Kombinasi keduanya memberikan tepat $y = 2$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          '**Evaluasi (1) isolasi:** $y^2 - 5y + 6 = (y - 2)(y - 3) = 0 \\Rightarrow y = 2$ atau $y = 3$. Keduanya positif. → Dua nilai → tidak cukup.\n\n**Evaluasi (2) isolasi:** $y < 3$ dan $y > 0$ → tak terhingga solusi → tidak cukup.\n\n**Gabungan:** $y \\in \\{2, 3\\}$ dari (1) dan $y < 3$ dari (2). Irisan: $y = 2$ (satu nilai pasti). → CUKUP. Jawaban **C**.',
        fastTrick:
          'Faktorkan persamaan kuadrat dahulu. Jika ada dua akar, pernyataan kedua berfungsi sebagai "penyaring" untuk memilih akar yang tepat.',
      },
    },
    {
      id: 'TIU-N03-HOTS-12',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'QC — Penjumlahan Pecahan Bertingkat',
      stem: 'Bandingkan:\n\n$X: \\dfrac{1}{1 \\times 2} + \\dfrac{1}{2 \\times 3} + \\dfrac{1}{3 \\times 4} + \\ldots + \\dfrac{1}{9 \\times 10}$\n\n$Y: \\dfrac{9}{10}$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Salah. Deret ini menggunakan dekomposisi pecahan parsial dan hasilnya persis $\\frac{9}{10}$.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Salah. $X$ tidak lebih kecil dari $Y$, keduanya sama.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Benar. Dengan dekomposisi parsial $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$, deret tersebut teleskopik dan hasilnya $1 - \\frac{1}{10} = \\frac{9}{10} = Y$.',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Salah. Nilainya dapat dihitung dengan pasti menggunakan dekomposisi pecahan parsial.',
        },
        {
          key: 'E',
          text: '$X \\geq Y$',
          optionAnalysis:
            'Kurang tepat. Jawabannya bukan $\\geq$ melainkan tepat $=$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Gunakan dekomposisi pecahan parsial: $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.\n\nDeret menjadi:\n$$X = \\left(\\frac{1}{1} - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\ldots + \\left(\\frac{1}{9} - \\frac{1}{10}\\right)$$\n\nSemua suku tengah saling menghilangkan (deret teleskopik):\n$$X = 1 - \\frac{1}{10} = \\frac{9}{10} = Y$$\n\nMaka $X = Y$.',
        fastTrick:
          'Rumus teleskopik langsung: $\\sum_{k=1}^{n} \\frac{1}{k(k+1)} = 1 - \\frac{1}{n+1} = \\frac{n}{n+1}$. Untuk $n = 9$: $\\frac{9}{10}$.',
        trapWarning:
          'Jebakan: Mencoba menjumlahkan semua suku satu per satu (memakan waktu). Kenali pola teleskopik untuk langsung menyimpulkan $X = Y$.',
      },
    },
    {
      id: 'TIU-N03-HOTS-13',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'DS — Rata-Rata Kelompok Gabungan',
      stem: 'Berapa rata-rata nilai ujian seluruh siswa di kelas A dan kelas B yang digabung?\n\n(1) Rata-rata kelas A adalah $75$ dan rata-rata kelas B adalah $80$\n(2) Jumlah siswa kelas A adalah $20$ orang dan kelas B adalah $30$ orang',
      options: [
        {
          key: 'A',
          text: 'Pernyataan (1) SAJA cukup, (2) tidak cukup',
          optionAnalysis:
            'Salah. Tanpa mengetahui jumlah siswa masing-masing kelas, kita tidak tahu bobot masing-masing rata-rata.',
        },
        {
          key: 'B',
          text: 'Pernyataan (2) SAJA cukup, (1) tidak cukup',
          optionAnalysis:
            'Salah. Tanpa mengetahui rata-rata masing-masing kelas, kita tidak bisa menghitung total nilai.',
        },
        {
          key: 'C',
          text: 'KEDUA pernyataan bersama-sama cukup, masing-masing tidak',
          optionAnalysis:
            'Benar. Rata-rata gabungan $= \\frac{20 \\times 75 + 30 \\times 80}{20 + 30} = \\frac{1500 + 2400}{50} = \\frac{3900}{50} = 78$.',
        },
        {
          key: 'D',
          text: 'MASING-MASING pernyataan sudah cukup',
          optionAnalysis:
            'Salah. Seperti dijelaskan, masing-masing tidak cukup.',
        },
        {
          key: 'E',
          text: 'KEDUA pernyataan bersama-sama TIDAK cukup',
          optionAnalysis:
            'Salah. Dua pernyataan memberikan semua informasi yang dibutuhkan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          '**Evaluasi (1) isolasi:** Rata-rata A = $75$, rata-rata B = $80$. Tanpa jumlah siswa, tidak bisa hitung rata-rata gabungan berbobot → tidak cukup.\n\n**Evaluasi (2) isolasi:** $n_A = 20$, $n_B = 30$. Tanpa nilai rata-rata, tidak bisa menghitung total nilai → tidak cukup.\n\n**Gabungan:**\n$$\\bar{x}_{\\text{gabungan}} = \\frac{n_A \\cdot \\bar{x}_A + n_B \\cdot \\bar{x}_B}{n_A + n_B} = \\frac{20(75) + 30(80)}{50} = \\frac{3900}{50} = 78$$\n→ CUKUP. Jawaban **C**.',
        fastTrick:
          'Rata-rata gabungan = rata-rata berbobot. Butuh KEDUA: rata-rata masing-masing DAN jumlah masing-masing. Ini format klasik DS.',
        trapWarning:
          'Jebakan: Langsung merata-rata dua nilai $\\frac{75 + 80}{2} = 77{,}5$. Ini salah karena jumlah siswa berbeda (bobot tidak sama).',
      },
    },
    {
      id: 'TIU-N03-HOTS-14',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'QC — Bilangan Campuran & Urutan Besar',
      stem: 'Diketahui $p, q, r$ adalah bilangan bulat positif dengan $p < q < r$ dan $p + q + r = 30$. Bandingkan:\n\n$X: r$\n\n$Y: 11$',
      options: [
        {
          key: 'A',
          text: '$X > Y$',
          optionAnalysis:
            'Benar. Karena $p < q < r$ dan total $= 30$, nilai terbesar $r$ selalu $> 10$. Dapat dibuktikan $r \\geq 11$ dan untuk $r = 11$ perlu $p + q = 19$ dengan $p < q < 11$ — cek: $p = 9, q = 10$ memenuhi. Namun bisa juga $r = 12, 13, \\ldots$. Jadi ada kemungkinan $r = 11$ (sama) atau $r > 11$.',
        },
        {
          key: 'B',
          text: '$X < Y$',
          optionAnalysis:
            'Salah. $r$ tidak mungkin $< 11$ karena jika $r \\leq 10$, maka $p + q + r \\leq 7 + 9 + 10 = 26 < 30$.',
        },
        {
          key: 'C',
          text: '$X = Y$',
          optionAnalysis:
            'Salah. $r = 11$ dimungkinkan (contoh: $9 + 10 + 11 = 30$), tetapi $r$ bisa lebih besar (contoh: $1 + 2 + 27 = 30$).',
        },
        {
          key: 'D',
          text: 'Tidak Dapat Ditentukan',
          optionAnalysis:
            'Salah. Dapat dibuktikan $r \\geq 11$ selalu. Perlu cek apakah $r$ bisa $= 11$ dan $> 11$ untuk memastikan apakah $X \\geq Y$ atau $X > Y$.',
        },
        {
          key: 'E',
          text: '$X \\geq Y$',
          optionAnalysis:
            'Benar (lebih tepat dari A). $r$ bisa sama dengan $11$ (contoh: $9, 10, 11$) atau lebih besar (contoh: $1, 2, 27$). Maka $X \\geq Y$ selalu.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Karena $p < q < r$ dan ketiganya bilangan bulat positif berbeda:\n$$p \\geq 1,\\ q \\geq 2,\\ r \\geq 3$$\nUntuk memaksimalkan $p + q$ (meminimalkan $r$), dengan $p < q < r$:\n$$p + q \\leq (r-2) + (r-1) = 2r - 3$$\nMaka: $p + q + r = 30 \\Rightarrow r + (2r - 3) \\geq 30 \\Rightarrow 3r \\geq 33 \\Rightarrow r \\geq 11$.\n\nJadi $r \\geq 11$, artinya $X \\geq Y = 11$. Karena $r$ bisa tepat $11$ ($p=9, q=10, r=11$) maupun $> 11$, hubungannya adalah $X \\geq Y$.',
        fastTrick:
          'Minimum $r$: saat $p, q, r$ sedekat mungkin. Total $30$, tiga bilangan urut naik: minimum mendekati $10$. Pakai $9 + 10 + 11 = 30$ → $r_{\\min} = 11 = Y$. Jadi $r \\geq 11$.',
        trapWarning:
          'Jebakan: Menjawab "$X > Y$" karena "sebagian besar kasus $r > 11$". Tapi ada kasus tepat $r = 11$, sehingga jawaban yang tepat adalah $X \\geq Y$.',
      },
    },
    {
      id: 'TIU-N03-HOTS-15',
      moduleId: 'TIU-N03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'DS — Topik Campuran: Waktu Kerja & Kecukupan Data',
      stem: 'Berapa lama waktu yang dibutuhkan Ani seorang diri untuk menyelesaikan suatu pekerjaan?\n\n(1) Ani dan Budi bersama-sama dapat menyelesaikan pekerjaan itu dalam $6$ hari\n(2) Budi seorang diri membutuhkan $10$ hari untuk menyelesaikan pekerjaan yang sama',
      options: [
        {
          key: 'A',
          text: 'Pernyataan (1) SAJA cukup, (2) tidak cukup',
          optionAnalysis:
            'Salah. Tanpa mengetahui kecepatan kerja Budi, kita tidak bisa menentukan kecepatan kerja Ani.',
        },
        {
          key: 'B',
          text: 'Pernyataan (2) SAJA cukup, (1) tidak cukup',
          optionAnalysis:
            'Salah. Tanpa mengetahui kecepatan kerja gabungan atau kecepatan kerja Ani secara langsung, tidak bisa ditentukan.',
        },
        {
          key: 'C',
          text: 'KEDUA pernyataan bersama-sama cukup, masing-masing tidak',
          optionAnalysis:
            'Benar. Dari (1): laju gabungan $= \\frac{1}{6}$ pekerjaan/hari. Dari (2): laju Budi $= \\frac{1}{10}$. Laju Ani $= \\frac{1}{6} - \\frac{1}{10} = \\frac{1}{15}$. Waktu Ani $= 15$ hari.',
        },
        {
          key: 'D',
          text: 'MASING-MASING pernyataan sudah cukup',
          optionAnalysis:
            'Salah. Masing-masing tidak cukup.',
        },
        {
          key: 'E',
          text: 'KEDUA pernyataan bersama-sama TIDAK cukup',
          optionAnalysis:
            'Salah. Kombinasi keduanya cukup untuk menentukan waktu Ani secara tepat.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          '**Evaluasi (1) isolasi:** Laju gabungan Ani + Budi $= \\frac{1}{6}$. Belum tahu laju Budi → tidak bisa pisahkan → tidak cukup.\n\n**Evaluasi (2) isolasi:** Laju Budi $= \\frac{1}{10}$. Belum tahu kecepatan gabungan → tidak bisa hitung Ani → tidak cukup.\n\n**Gabungan:**\n$$\\text{Laju Ani} = \\frac{1}{6} - \\frac{1}{10} = \\frac{5}{30} - \\frac{3}{30} = \\frac{2}{30} = \\frac{1}{15}$$\nWaktu Ani $= 15$ hari. → CUKUP. Jawaban **C**.',
        fastTrick:
          'Formula laju: $\\frac{1}{t_{\\text{Ani}}} = \\frac{1}{t_{\\text{gabungan}}} - \\frac{1}{t_{\\text{Budi}}} = \\frac{1}{6} - \\frac{1}{10} = \\frac{1}{15}$. Butuh kedua pernyataan.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N03-01',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Apa yang terjadi pada tanda pertidaksamaan saat kedua sisi dikalikan dengan bilangan NEGATIF?',
      back: 'Tanda pertidaksamaan **berbalik arah**. Jika $a > b$ dan $c < 0$, maka $ac < bc$.',
      memoryHook: 'KALI NEGATIF = BALIK TANDA. Ini hukum besi pertidaksamaan!',
    },
    {
      id: 'FC-TIU-N03-02',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Sebutkan hirarki nilai untuk variabel di zona $0 < x < 1$!',
      back: '$x^n < \\ldots < x^3 < x^2 < x < \\sqrt[3]{x} < \\sqrt{x} < 1$\n\n(Eksponen lebih besar → nilai lebih kecil)',
      memoryHook: 'Di zona pecahan, pangkat lebih tinggi = nilai lebih kecil. Kebalikan dari bilangan $> 1$!',
    },
    {
      id: 'FC-TIU-N03-03',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Kapan kita perlu menggunakan "uji titik" pada soal QC?',
      back: 'Ketika setelah disederhanakan, tanda selisih $X - Y$ masih bergantung pada nilai variabel (tidak selalu positif, negatif, atau nol). Uji nilai-nilai ujung domain.',
      memoryHook: 'Selisih tanda berubah? Uji titik! Test: negatif, nol, pecahan, positif besar.',
    },
    {
      id: 'FC-TIU-N03-04',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Hafal 5 pilihan jawaban format Kecukupan Data (DS) dari A sampai E!',
      back: 'A: (1) saja cukup\nB: (2) saja cukup\nC: Keduanya bersama cukup, masing-masing tidak\nD: Masing-masing saja cukup\nE: Keduanya bersama pun tidak cukup',
      memoryHook: 'A=1, B=2, C=12 bersama, D=1 dan 2, E=0. Urutan logis dari "satu pernyataan" ke "tidak ada yang cukup".',
    },
    {
      id: 'FC-TIU-N03-05',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Apa aturan evaluasi pernyataan DS yang wajib diikuti?',
      back: '1. Evaluasi pernyataan (1) secara **isolasi** (pura-pura tidak tahu (2))\n2. Evaluasi pernyataan (2) secara **isolasi** (pura-pura tidak tahu (1))\n3. Baru gabungkan (1) + (2) jika masing-masing tidak cukup',
      memoryHook: 'Isolasi dulu, gabung belakangan. Jangan campurkan informasi!',
    },
    {
      id: 'FC-TIU-N03-06',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Kapan sebuah pernyataan DS dikatakan CUKUP untuk pertanyaan Yes/No?',
      back: 'Pernyataan CUKUP jika menghasilkan jawaban yang **konsisten**: selalu "Ya" ATAU selalu "Tidak". Pernyataan TIDAK CUKUP jika jawabannya bisa "Ya" untuk sebagian kasus dan "Tidak" untuk kasus lain.',
      memoryHook: '"Tidak Tahu" = Tidak Cukup. "Pasti Ya" atau "Pasti Tidak" = Cukup.',
    },
    {
      id: 'FC-TIU-N03-07',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Bagaimana menentukan apakah dua persamaan linear memberikan solusi unik?',
      back: 'Dua persamaan linear dua variabel memiliki solusi unik jika dan hanya jika koefisiennya **tidak proporsional** (tidak saling kelipatan). Jika proporsional, sistem tidak konsisten atau tak terhingga solusi.',
      memoryHook: 'Proporsional = sejajar (tak terhingga atau tidak ada). Tidak proporsional = berpotongan (unik).',
    },
    {
      id: 'FC-TIU-N03-08',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Rumus rata-rata berbobot untuk dua kelompok yang digabungkan!',
      back: '$$\\bar{x}_{\\text{gabungan}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$$\n\ndi mana $n_1, n_2$ adalah jumlah anggota dan $\\bar{x}_1, \\bar{x}_2$ adalah rata-rata masing-masing.',
      memoryHook: 'Total nilai gabungan dibagi total anggota. Bukan rata-rata dari dua rata-rata!',
    },
    {
      id: 'FC-TIU-N03-09',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Prinsip "regresif ke tengah" pada perbandingan pecahan: kapan $\\frac{a+k}{b+k} < \\frac{a}{b}$?',
      back: 'Jika $\\frac{a}{b} > 1$ (artinya $a > b > 0$), maka menambahkan $k > 0$ ke pembilang dan penyebut akan **memperkecil** pecahan: $\\frac{a+k}{b+k} < \\frac{a}{b}$.',
      memoryHook: 'Pecahan besar + konstanta = mengecil menuju 1. Pecahan kecil + konstanta = membesar menuju 1.',
    },
    {
      id: 'FC-TIU-N03-10',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Rumus deret teleskopik $\\sum_{k=1}^{n} \\frac{1}{k(k+1)}$?',
      back: '$$\\sum_{k=1}^{n} \\frac{1}{k(k+1)} = 1 - \\frac{1}{n+1} = \\frac{n}{n+1}$$\n\nDekomposisi: $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$',
      memoryHook: 'Pecahan parsial → deret teleskopik → semua suku tengah hilang → tinggal ujung kiri dikurang ujung kanan.',
    },
    {
      id: 'FC-TIU-N03-11',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Bagaimana perilaku $k^t$ sebagai fungsi eksponen $t$ untuk $k > 1$ vs $0 < k < 1$?',
      back: '- Jika $k > 1$: $k^t$ **meningkat** seiring $t$ membesar (eksponen lebih besar → nilai lebih besar)\n- Jika $0 < k < 1$: $k^t$ **menurun** seiring $t$ membesar (eksponen lebih besar → nilai lebih kecil)',
      memoryHook: 'Di atas 1, eksponen besar = nilai besar. Di bawah 1, eksponen besar = nilai kecil. Berlawanan arah!',
    },
    {
      id: 'FC-TIU-N03-12',
      moduleId: 'TIU-N03',
      category: 'TIU',
      front: 'Rumus laju kerja dan cara menghitung waktu Ani seorang diri jika diketahui laju gabungan dan laju Budi!',
      back: '$$\\frac{1}{t_{\\text{Ani}}} = \\frac{1}{t_{\\text{gabungan}}} - \\frac{1}{t_{\\text{Budi}}}$$\n\nLaju kerja selalu DIJUMLAHKAN, waktu pengerjaan TIDAK langsung dijumlahkan.',
      memoryHook: 'Laju (kecepatan) dijumlah, waktu tidak. Gunakan $\\frac{1}{t}$ sebagai unit laju.',
    },
  ],
};
