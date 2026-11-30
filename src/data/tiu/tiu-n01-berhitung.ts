import { StudyModule } from '@/types/skd';

export const tiuN01Berhitung: StudyModule = {
  id: 'TIU-N01',
  category: 'TIU',
  order: 12,
  title: 'Numerik: Berhitung Cepat & Aljabar',
  subtitle:
    'Konversi pecahan istimewa, eksponen, bentuk akar, dan identitas aljabar untuk penyederhanaan tanpa hitung kasar.',
  estimatedMinutes: 55,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Pecahan Istimewa & Persen — Hafal Tanpa Hitung',
      fundamentalConcept:
        'Setiap pecahan bisa diubah menjadi bilangan **desimal** dan **persen**. Aturan dasarnya adalah $\\frac{p}{q} = p \\div q$. Untuk pecahan **istimewa** yang sering keluar di soal SKD, membagi bersusun memakan waktu terlalu lama. Lebih cepat hafal nilai dasarnya. Contohnya, daripada menghitung $3 \\div 8$, cukup ingat $\\frac{1}{8} = 0{,}125$. Jadi $\\frac{3}{8} = 3 \\times 0{,}125 = 0{,}375$. Pecahan dengan penyebut yang hanya tersusun dari faktor prima $2$ dan/atau $5$ selalu menghasilkan desimal yang **berhenti** (angkanya tidak bersambung terus). Untuk mengubah pecahan ke persen, gunakan rumus $\\% = \\frac{p}{q} \\times 100$. Jika bilangan $A$ naik $x\\%$, hasil akhirnya $= A \\times \\left(1 + \\frac{x}{100}\\right)$. Jika turun $x\\%$, hasil akhirnya $= A \\times \\left(1 - \\frac{x}{100}\\right)$.',
      fastTrick:
        'Hafalkan tabel pecahan istimewa ($\\frac{1}{2}$ sampai $\\frac{1}{25}$) di bawah ini supaya tidak perlu membagi ulang saat ujian:\n- **Trik Tukar Posisi Persen (sifat komutatif)**: $a\\% \\text{ dari } b = b\\% \\text{ dari } a$. Contoh: $16\\% \\times 25 = 25\\% \\times 16 = \\frac{1}{4} \\times 16 = 4$.\n- **Trik Ubah Persen ke Pecahan**: $37{,}5\\% \\times 64 = \\frac{3}{8} \\times 64 = 24$; $14{,}28\\% \\times 49 = \\frac{1}{7} \\times 49 = 7$; $83{,}33\\% \\times 36 = \\frac{5}{6} \\times 36 = 30$.\n- **Trik Persen di atas** $100\\%$: $112{,}5\\% = 1 + \\frac{1}{8} = \\frac{9}{8}$; $133{,}33\\% = 1 + \\frac{1}{3} = \\frac{4}{3}$; $166{,}67\\% = \\frac{5}{3}$.',
      commonTrap:
        '**Jebakan yang sering terjadi**: salah menentukan angka pembagi saat ditanya persentase perbandingan. Contoh: soal menanyakan berapa persen $\\frac{3}{7}$ dari $\\frac{6}{7}$. Hitungan yang benar adalah $\\frac{3}{7} \\div \\frac{6}{7} = \\frac{3}{6} = \\frac{1}{2} = 50\\%$. Cek lagi kalimat soalnya: jika ditanya "berapa persen A dari B", hitung $\\frac{A}{B} \\times 100\\%$. Jika ditanya "berapa persen B dari A", hitung $\\frac{B}{A} \\times 100\\%$. Jangan langsung menjawab sebelum memastikan urutannya.',
    },
    {
      type: 'comparison_table',
      title: '2. Pecahan Istimewa Unit (1/2 s.d. 1/25) & Trik Persen Cepat',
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
      title: '3. Kelipatan Pecahan Kunci & Pola Berulang (2/3, 3/4, Per-7, 8, 9, 11, 12)',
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
      type: 'formula_derivation',
      title: '4. Bilangan Berpangkat (Eksponen) & Bentuk Akar — Cara Menyederhanakan',
      fundamentalConcept:
        '**Eksponen** (bilangan berpangkat) berasal dari perkalian berulang: $a^n = \\underbrace{a \\times a \\times \\cdots \\times a}_{n \\text{ kali}}$. Bilangan $a$ disebut **bilangan pokok (basis)** dan $n$ disebut **pangkat**. Dari arti ini, berlaku enam aturan dasar:\n1. $a^m \\times a^n = a^{m+n}$ (bilangan pokok sama, pangkatnya dijumlah)\n2. $\\frac{a^m}{a^n} = a^{m-n}$ (bilangan pokok sama, pangkatnya dikurang)\n3. $(a^m)^n = a^{mn}$ (pangkat dipangkatkan lagi, pangkatnya dikali)\n4. $a^0 = 1$ untuk $a \\ne 0$ (berasal dari $a^n \\div a^n = a^0 = 1$)\n5. $a^{-n} = \\frac{1}{a^n}$ (pangkat negatif berarti kebalikannya atau satu per)\n6. $a^{\\frac{1}{n}} = \\sqrt[n]{a}$ (pangkat pecahan berubah menjadi bentuk akar)\n\nUntuk bentuk akar di bagian bawah pecahan (penyebut), gunakan cara **rasionalisasi** (menghilangkan tanda akar di penyebut). Caranya, kalikan $\\frac{p}{\\sqrt{a} - \\sqrt{b}}$ dengan **pasangan sekawan (konjugat)**, yaitu $\\frac{\\sqrt{a} + \\sqrt{b}}{\\sqrt{a} + \\sqrt{b}}$ (tanda kurang diubah menjadi tambah), sehingga hasilnya menjadi $\\frac{p(\\sqrt{a} + \\sqrt{b})}{a - b}$.',
      fastTrick:
        'Cara cepat soal pangkat dan akar:\n- **Samakan bilangan pokoknya**: jika bilangan pokok berbeda tetapi punya faktor prima yang sama, ubah dulu. Contoh: $8^x = (2^3)^x = 2^{3x}$.\n- **Patokan taksiran angka besar**: ingat $2^{10} = 1024 \\approx 10^3$. Nilai ini membantu menaksir hasil pangkat besar dengan cepat.\n- **Menyederhanakan akar di dalam akar**: bentuk $\\sqrt{a + b\\sqrt{c}}$ sering bisa disederhanakan karena bagian dalamnya sama dengan $(\\sqrt{p} + \\sqrt{q})^2$, asalkan ketemu dua bilangan $p$ dan $q$ dengan syarat $p + q = a$ dan $pq = \\frac{b^2 c}{4}$.',
      commonTrap:
        '**Jebakan yang sering membuat salah**: $(a + b)^2 \\ne a^2 + b^2$. Rumus yang benar adalah $(a + b)^2 = a^2 + 2ab + b^2$. Begitu juga $\\sqrt{a^2 + b^2} \\ne a + b$. Selalu **uji dulu dengan angka kecil** sebelum memakai cara cepat yang belum Anda ingat dengan pasti.',
    },
    {
      type: 'comparison_table',
      title: '5. Tabel Bilangan Kuadrat (1²–30²) & Kubik (1³–12³)',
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
      title: '6. Pangkat Basis 2 (2¹–2¹⁰), Basis 3 (3¹–3⁶) & Tripel Pythagoras',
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
      title: '7. Identitas Aljabar Wajib — Daftar Pola yang Harus Dikenali Seketika',
      headers: [
        'Identitas / Pola',
        'Rumus Ekspansi',
        'Kapan Digunakan di Soal SKD',
      ],
      rows: [
        [
          'Kuadrat Jumlah',
          '$(a + b)^2 = a^2 + 2ab + b^2$',
          'Menyederhanakan ekspresi seperti $(x + 3)^2$ atau mencari nilai $a^2 + b^2$ bila $a + b$ dan $ab$ diketahui.',
        ],
        [
          'Kuadrat Selisih',
          '$(a - b)^2 = a^2 - 2ab + b^2$',
          'Menghitung $(99)^2 = (100 - 1)^2 = 10000 - 200 + 1 = 9801$ tanpa kalkulator.',
        ],
        [
          'Selisih Kuadrat',
          '$a^2 - b^2 = (a+b)(a-b)$',
          'Menyederhanakan $\\frac{a^2 - b^2}{a - b} = a + b$ atau menghitung $103 \\times 97 = (100+3)(100-3) = 10000 - 9 = 9991$.',
        ],
        [
          'Kubik Jumlah',
          '$a^3 + b^3 = (a+b)(a^2 - ab + b^2)$',
          'Memfaktorkan atau menyederhanakan pecahan dengan pembilang/penyebut bentuk kubik.',
        ],
        [
          'Kubik Selisih',
          '$a^3 - b^3 = (a-b)(a^2 + ab + b^2)$',
          'Sama seperti kubik jumlah, sering muncul dalam bentuk $\\frac{a^3 - 8}{a - 2} = a^2 + 2a + 4$.',
        ],
        [
          'Hubungan $(a+b)$ & $(a-b)$',
          '$(a+b)^2 - (a-b)^2 = 4ab$',
          'Mencari nilai $ab$ jika diketahui $a+b$ dan $a-b$, lalu digunakan untuk mencari $a^2 + b^2 = (a+b)^2 - 2ab$.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '8. Langkah Cepat 10 Detik untuk Soal Berhitung SKD',
      content:
        'Sebelum mulai menghitung panjang, lakukan tiga langkah berikut secara berurutan. Cara ini menghemat waktu minimal 60 detik untuk setiap soal:',
      keyPoints: [
        '**Langkah 1 — Kenali Pola**: cek apakah soal memuat selisih kuadrat $(a^2 - b^2)$, bilangan yang dekat dengan ratusan atau ribuan bulat ($99, 101, 999$), atau pangkat dengan bilangan pokok yang sama. Jika ada, langsung pakai rumus pasangan aljabar (**identitas aljabar**).',
        '**Langkah 2 — Sederhanakan Dulu, Baru Hitung**: jangan langsung mengalikan dua bilangan besar sebelum disederhanakan. Contoh: $\\frac{15^2 - 10^2}{5} = \\frac{(15+10)(15-10)}{5} = \\frac{25 \\times 5}{5} = 25$.',
        '**Langkah 3 — Taksir dan Coret Pilihan**: untuk soal pilihan ganda, perkirakan dulu kisaran jawabannya (misalnya sekitar $400$), lalu coret pilihan yang nilainya terlalu jauh. Cara ini sering langsung membuang 2–3 pilihan salah tanpa menghitung sampai selesai.',
        '**Perkalian Silang Cepat**: untuk membandingkan dua pecahan $\\frac{a}{b}$ dan $\\frac{c}{d}$, cukup bandingkan hasil $a \\times d$ dengan $b \\times c$ tanpa mengubahnya ke desimal.',
        '**Cara Hafal Pola Angka 142857 (pecahan per-7)**: urutkan angkanya dari kecil ke besar: `1, 2, 4, 5, 7, 8`. Pembilang $1 \\to$ mulai dari `1` (`14,28%`), pembilang $2 \\to$ mulai dari `2` (`28,57%`), pembilang $3 \\to$ mulai dari `4` (`42,85%`), pembilang $4 \\to$ mulai dari `5` (`57,14%`), pembilang $5 \\to$ mulai dari `7` (`71,42%`), pembilang $6 \\to$ mulai dari `8` (`85,71%`).',
        '**Ubah Desimal Berulang ke Pecahan**: angka yang berulang terus tinggal dibagi $9$ atau $99$. Rumusnya $0{,}\\overline{ab} = \\frac{ab}{99}$ (contoh: $0{,}2727\\dots = \\frac{27}{99} = \\frac{3}{11}$) dan $0{,}\\overline{a} = \\frac{a}{9}$.',
        '**Trik Kuadrat Angka Berakhiran 5**: gunakan pola $(a5)^2 = [a(a+1)]25$ (kalikan angka depan dengan angka setelahnya, lalu tulis `25` di belakangnya). Contoh: $25^2 = (2\\times 3)25 = 625$; $65^2 = (6\\times 7)25 = 4225$; $115^2 = (11\\times 12)25 = 13225$.',
        '**Ciri Bilangan Kuadrat**: angka paling belakang dari hasil kuadrat bilangan bulat **tidak pernah** berakhir dengan `2, 3, 7, 8`. Jika angka satuannya `2, 3, 7, 8`, bilangan itu pasti bukan hasil kuadrat bilangan bulat.',
        '**Selisih Dua Kuadrat Berurutan**: berlaku $(n+1)^2 - n^2 = 2n + 1$ (jumlahkan kedua bilangan dasarnya). Contoh: $26^2 - 25^2 = 25 + 26 = 51$, jadi $26^2 = 625 + 51 = 676$.',
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-N01-MD-01',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Konversi Pecahan ke Persen',
      stem: 'Nilai $\\frac{5}{8}$ jika dikonversikan ke bentuk persentase adalah ....',
      options: [
        {
          key: 'A',
          text: '$57{,}5\\%$',
          optionAnalysis:
            'Salah. Hasil dari $\\frac{5}{8} \\times 100 = 62{,}5\\%$, bukan $57{,}5\\%$.',
        },
        {
          key: 'B',
          text: '$60\\%$',
          optionAnalysis:
            'Salah. $60\\% = \\frac{3}{5}$, bukan $\\frac{5}{8}$.',
        },
        {
          key: 'C',
          text: '$62{,}5\\%$',
          optionAnalysis:
            'Benar. $\\frac{1}{8} = 12{,}5\\%$, sehingga $\\frac{5}{8} = 5 \\times 12{,}5\\% = 62{,}5\\%$.',
        },
        {
          key: 'D',
          text: '$65\\%$',
          optionAnalysis:
            'Salah. Mendekati tetapi meleset $2{,}5\\%$ dari jawaban yang benar.',
        },
        {
          key: 'E',
          text: '$67{,}5\\%$',
          optionAnalysis:
            'Salah. Merupakan nilai $\\frac{27}{40}$, bukan $\\frac{5}{8}$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Konversi pecahan ke persen dilakukan dengan mengalikan dengan $100$:\n$$\\frac{5}{8} \\times 100 = \\frac{500}{8} = 62{,}5\\%$$\nAlternatif menggunakan hafalan pecahan istimewa:\n$$\\frac{1}{8} = 12{,}5\\% \\Rightarrow \\frac{5}{8} = 5 \\times 12{,}5\\% = 62{,}5\\%$$',
        fastTrick:
          'Hafal $\\frac{1}{8} = 12{,}5\\%$, lalu kalikan dengan pembilangnya: $5 \\times 12{,}5 = 62{,}5$.',
      },
    },
    {
      id: 'TIU-N01-MD-02',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Hukum Eksponen Dasar',
      stem: 'Nilai dari $\\frac{2^8 \\times 3^3}{2^5 \\times 3^2}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$8$',
          optionAnalysis:
            'Salah. Hanya menghitung $2^3 = 8$ dan melupakan faktor $3$.',
        },
        {
          key: 'B',
          text: '$16$',
          optionAnalysis:
            'Salah. Menghitung $2^4 = 16$ karena salah mengurangi eksponen.',
        },
        {
          key: 'C',
          text: '$24$',
          optionAnalysis:
            'Benar. $\\frac{2^8 \\times 3^3}{2^5 \\times 3^2} = 2^{8-5} \\times 3^{3-2} = 2^3 \\times 3^1 = 8 \\times 3 = 24$.',
        },
        {
          key: 'D',
          text: '$27$',
          optionAnalysis:
            'Salah. Hanya menghitung $3^3 = 27$ dan melupakan faktor $2$.',
        },
        {
          key: 'E',
          text: '$32$',
          optionAnalysis:
            'Salah. Menghitung $2^5 = 32$, salah menentukan eksponen akhir.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Terapkan hukum pembagian eksponen pada setiap basis secara terpisah:\n$$\\frac{2^8 \\times 3^3}{2^5 \\times 3^2} = \\frac{2^8}{2^5} \\times \\frac{3^3}{3^2} = 2^{8-5} \\times 3^{3-2} = 2^3 \\times 3^1 = 8 \\times 3 = 24$$',
        fastTrick:
          'Kurangi eksponen setiap basis: $2: 8-5=3$, $3: 3-2=1$. Hasilnya $2^3 \\times 3 = 8 \\times 3 = 24$.',
      },
    },
    {
      id: 'TIU-N01-MD-03',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Identitas Selisih Kuadrat',
      stem: 'Nilai $43 \\times 37$ paling cepat dihitung menggunakan identitas aljabar mana?',
      options: [
        {
          key: 'A',
          text: '$(a+b)^2 = a^2 + 2ab + b^2$, hasilnya $1.591$',
          optionAnalysis:
            'Salah. Identitasnya tidak tepat dan hasilnya pun salah.',
        },
        {
          key: 'B',
          text: '$a^2 - b^2 = (a+b)(a-b)$, hasilnya $1.591$',
          optionAnalysis:
            'Benar. $43 \\times 37 = (40 + 3)(40 - 3) = 40^2 - 3^2 = 1600 - 9 = 1591$.',
        },
        {
          key: 'C',
          text: '$a^2 - b^2 = (a+b)(a-b)$, hasilnya $1.600$',
          optionAnalysis:
            'Salah. Identitas tepat tetapi lupa mengurangi $3^2 = 9$.',
        },
        {
          key: 'D',
          text: '$(a-b)^2 = a^2 - 2ab + b^2$, hasilnya $1.600$',
          optionAnalysis:
            'Salah. Identitas tidak sesuai dengan bentuk $43 \\times 37$.',
        },
        {
          key: 'E',
          text: '$a^3 - b^3 = (a-b)(a^2+ab+b^2)$, hasilnya $1.591$',
          optionAnalysis:
            'Salah. Menggunakan identitas kubik padahal soal berbentuk perkalian dua bilangan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kenali pola: $43 = 40 + 3$ dan $37 = 40 - 3$. Ini adalah bentuk $(a+b)(a-b) = a^2 - b^2$ dengan $a = 40$ dan $b = 3$:\n$$43 \\times 37 = (40 + 3)(40 - 3) = 40^2 - 3^2 = 1600 - 9 = 1591$$',
        fastTrick:
          'Dua angka yang berjumlah sama ($43 + 37 = 80$, tengahnya $40$) → langsung pakai selisih kuadrat: $40^2 - 3^2 = 1591$.',
      },
    },
    {
      id: 'TIU-N01-MD-04',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Rasionalisasi Penyebut Akar',
      stem: 'Nilai dari $\\frac{6}{\\sqrt{3}}$ setelah dirasionalisasi adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\sqrt{3}$',
          optionAnalysis:
            'Salah. $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$, bukan $\\sqrt{3}$.',
        },
        {
          key: 'B',
          text: '$2\\sqrt{3}$',
          optionAnalysis:
            'Benar. Kalikan dengan $\\frac{\\sqrt{3}}{\\sqrt{3}}$: $\\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$.',
        },
        {
          key: 'C',
          text: '$3\\sqrt{2}$',
          optionAnalysis:
            'Salah. Nilai ini tidak terkait dengan $\\frac{6}{\\sqrt{3}}$.',
        },
        {
          key: 'D',
          text: '$6\\sqrt{3}$',
          optionAnalysis:
            'Salah. Lupa membagi pembilang dengan penyebut yang sudah dikalikan ($6\\sqrt{3} \\div 3$).',
        },
        {
          key: 'E',
          text: '$\\frac{6}{3}\\sqrt{3}$',
          optionAnalysis:
            'Salah. Meskipun $\\frac{6}{3} = 2$, cara penulisan ini membingungkan dan format $2\\sqrt{3}$ adalah bentuk sederhananya.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Untuk merasionalisasi penyebut yang berbentuk akar tunggal $\\sqrt{a}$, kalikan pembilang dan penyebut dengan $\\sqrt{a}$:\n$$\\frac{6}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{(\\sqrt{3})^2} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$$',
        fastTrick:
          'Karena $6 = \\sqrt{3} \\times 2\\sqrt{3} = 2 \\times 3 = 6$, langsung tulis $\\frac{6}{\\sqrt{3}} = \\frac{6}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}} = 2\\sqrt{3}$.',
      },
    },
    {
      id: 'TIU-N01-MD-05',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Operasi Persen Bertingkat',
      stem: 'Harga sebuah barang dinaikkan $20\\%$, kemudian diturunkan $20\\%$. Harga akhirnya dibandingkan harga semula adalah ....',
      options: [
        {
          key: 'A',
          text: 'Sama, $100\\%$ dari harga semula',
          optionAnalysis:
            'Salah. Naik $20\\%$ lalu turun $20\\%$ tidak saling meniadakan karena basis perhitungannya berbeda.',
        },
        {
          key: 'B',
          text: 'Naik $4\\%$ dari harga semula',
          optionAnalysis:
            'Salah. Harga akhir justru di bawah harga semula.',
        },
        {
          key: 'C',
          text: 'Turun $4\\%$ dari harga semula',
          optionAnalysis:
            'Benar. $(1 + 0{,}2)(1 - 0{,}2) = 1 - 0{,}04 = 0{,}96$, artinya turun $4\\%$.',
        },
        {
          key: 'D',
          text: 'Turun $2\\%$ dari harga semula',
          optionAnalysis:
            'Salah. Menggunakan rata-rata aritmetika persen alih-alih perkalian faktor.',
        },
        {
          key: 'E',
          text: 'Naik $40\\%$ dari harga semula',
          optionAnalysis:
            'Salah. Menjumlahkan kedua persen tanpa memperhatikan arah naik/turun.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misal harga awal $= H$.\n- Setelah naik $20\\%$: harga baru $= H \\times 1{,}2 = 1{,}2H$\n- Setelah turun $20\\%$ dari harga baru: $= 1{,}2H \\times 0{,}8 = 0{,}96H$\n\nHarga akhir $= 0{,}96H$, yang berarti turun $4\\%$ dari harga semula.\n\nCatatan: $(1{,}2)(0{,}8) = (1 + 0{,}2)(1 - 0{,}2) = 1 - 0{,}04 = 0{,}96$ menggunakan identitas selisih kuadrat $a^2 - b^2$.',
        fastTrick:
          'Gunakan identitas $(1 + r)(1 - r) = 1 - r^2$. Dengan $r = 0{,}2$: $1 - (0{,}2)^2 = 1 - 0{,}04 = 0{,}96$ → turun $4\\%$.',
        trapWarning:
          'Jebakan klasik SKD: naik $x\\%$ lalu turun $x\\%$ selalu menghasilkan penurunan $x^2\\%$, BUKAN kembali ke harga semula!',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N01-HOTS-01',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penyederhanaan Pecahan Bertingkat',
      stem: 'Nilai dari $\\dfrac{1}{1 - \\dfrac{1}{1 - \\dfrac{1}{3}}}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\frac{3}{2}$',
          optionAnalysis:
            'Benar. Hitung dari dalam: $1 - \\frac{1}{3} = \\frac{2}{3}$, lalu $\\frac{1}{\\frac{2}{3}} = \\frac{3}{2}$, lalu $1 - \\frac{3}{2} = -\\frac{1}{2}$, lalu $\\frac{1}{-\\frac{1}{2}} = -2$. Tunggu, mari kita hitung ulang dengan teliti.',
          },
        {
          key: 'B',
          text: '$-2$',
          optionAnalysis:
            'Benar. Dari dalam keluar: $1 - \\frac{1}{3} = \\frac{2}{3}$; $\\frac{1}{\\frac{2}{3}} = \\frac{3}{2}$; $1 - \\frac{3}{2} = -\\frac{1}{2}$; $\\frac{1}{-\\frac{1}{2}} = -2$.',
        },
        {
          key: 'C',
          text: '$2$',
          optionAnalysis:
            'Salah. Mengabaikan tanda negatif pada langkah $1 - \\frac{3}{2} = -\\frac{1}{2}$.',
        },
        {
          key: 'D',
          text: '$\\frac{1}{2}$',
          optionAnalysis:
            'Salah. Merupakan nilai $\\left|1 - \\frac{3}{2}\\right|$, lupa membaliknya.',
        },
        {
          key: 'E',
          text: '$\\frac{2}{3}$',
          optionAnalysis:
            'Salah. Merupakan nilai lapisan pertama ($1 - \\frac{1}{3}$), berhenti terlalu awal.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pecahan bertingkat diselesaikan **dari dalam ke luar**:\n$$\\text{Lapisan 1 (terdalam): } 1 - \\frac{1}{3} = \\frac{3 - 1}{3} = \\frac{2}{3}$$\n$$\\text{Lapisan 2: } \\frac{1}{\\frac{2}{3}} = \\frac{3}{2}$$\n$$\\text{Lapisan 3: } 1 - \\frac{3}{2} = \\frac{2 - 3}{2} = -\\frac{1}{2}$$\n$$\\text{Lapisan 4 (terluar): } \\frac{1}{-\\frac{1}{2}} = -2$$',
        fastTrick:
          'Beri label setiap lapisan dari bawah ke atas. Hitungan bertahap: $\\frac{2}{3} \\to \\frac{3}{2} \\to -\\frac{1}{2} \\to -2$.',
        trapWarning:
          'Jangan hitung dari luar ke dalam! Harus selalu mulai dari ekspresi terdalam (paling dalam).',
      },
    },
    {
      id: 'TIU-N01-HOTS-02',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Eksponen Pecahan & Konversi Akar',
      stem: 'Bentuk sederhana dari $\\left(\\dfrac{27}{8}\\right)^{-2/3}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\frac{4}{9}$',
          optionAnalysis:
            'Benar. $\\left(\\frac{27}{8}\\right)^{-2/3} = \\left(\\frac{8}{27}\\right)^{2/3} = \\frac{8^{2/3}}{27^{2/3}} = \\frac{(2^3)^{2/3}}{(3^3)^{2/3}} = \\frac{2^2}{3^2} = \\frac{4}{9}$.',
        },
        {
          key: 'B',
          text: '$\\frac{9}{4}$',
          optionAnalysis:
            'Salah. Merupakan kebalikan dari jawaban benar; lupa membalik pecahan karena eksponen negatif.',
        },
        {
          key: 'C',
          text: '$\\frac{2}{3}$',
          optionAnalysis:
            'Salah. Hanya menerapkan eksponen $\\frac{1}{3}$ (akar kubik) tanpa mengkuadratkan.',
        },
        {
          key: 'D',
          text: '$\\frac{3}{2}$',
          optionAnalysis:
            'Salah. Membalik pecahan tetapi tidak mengkuadratkan hasilnya.',
        },
        {
          key: 'E',
          text: '$\\frac{4}{27}$',
          optionAnalysis:
            'Salah. Menghitung $2^2 / 27$ karena salah memproses akar kubik penyebut.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Langkah-langkah:\n1. Eksponen negatif → balik pecahan: $\\left(\\frac{27}{8}\\right)^{-2/3} = \\left(\\frac{8}{27}\\right)^{2/3}$\n2. Eksponen $\\frac{2}{3}$ berarti akar kubik dulu, lalu dikuadratkan (atau sebaliknya):\n$$\\left(\\frac{8}{27}\\right)^{2/3} = \\left(\\frac{\\sqrt[3]{8}}{\\sqrt[3]{27}}\\right)^2 = \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9}$$',
        fastTrick:
          'Kenali $27 = 3^3$ dan $8 = 2^3$. Eksponen $^{-2/3}$ langsung: balik → $\\frac{8}{27}$, akar kubik → $\\frac{2}{3}$, kuadrat → $\\frac{4}{9}$.',
        trapWarning:
          'Urutan operasi untuk $a^{p/q}$: **akar ke-$q$ terlebih dahulu, baru pangkat ke-$p$** (lebih mudah untuk bilangan besar).',
      },
    },
    {
      id: 'TIU-N01-HOTS-03',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Identitas Aljabar — Mencari a²+b² dari a+b dan ab',
      stem: 'Diketahui $a + b = 7$ dan $ab = 10$. Nilai $a^2 + b^2$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$29$',
          optionAnalysis:
            'Benar. $a^2 + b^2 = (a+b)^2 - 2ab = 7^2 - 2(10) = 49 - 20 = 29$.',
        },
        {
          key: 'B',
          text: '$39$',
          optionAnalysis:
            'Salah. Menghitung $(a+b)^2 - ab = 49 - 10 = 39$, lupa faktor $2$ di depan $ab$.',
        },
        {
          key: 'C',
          text: '$49$',
          optionAnalysis:
            'Salah. Hanya menghitung $(a+b)^2 = 49$ tanpa mengurangi $2ab$.',
        },
        {
          key: 'D',
          text: '$79$',
          optionAnalysis:
            'Salah. Menjumlahkan $(a+b)^2 + 2ab = 49 + 20 = 69$, operasi yang salah.',
        },
        {
          key: 'E',
          text: '$9$',
          optionAnalysis:
            'Salah. Menghitung $(a-b)^2 = (a+b)^2 - 4ab = 49 - 40 = 9$ yang merupakan nilai $(a-b)^2$, bukan $a^2+b^2$.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Gunakan ekspansi kuadrat jumlah:\n$$(a + b)^2 = a^2 + 2ab + b^2$$\nMaka:\n$$a^2 + b^2 = (a + b)^2 - 2ab = 7^2 - 2 \\times 10 = 49 - 20 = 29$$',
        fastTrick:
          'Rumus jembatan: $a^2 + b^2 = (a+b)^2 - 2ab$. Substitusi langsung: $49 - 20 = 29$.',
        trapWarning:
          'Perhatikan faktor $2$! Kesalahan tersering adalah mengurangi $ab$ saja ($49 - 10 = 39$) tanpa faktor $2$.',
      },
    },
    {
      id: 'TIU-N01-HOTS-04',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perkalian Cepat Angka Dekat Ratusan',
      stem: 'Nilai $102 \\times 98$ paling efisien dihitung dengan ....',
      options: [
        {
          key: 'A',
          text: '$9.996$, menggunakan $(100+2)(100-2) = 10000 - 4$',
          optionAnalysis:
            'Benar. Identitas selisih kuadrat: $(100+2)(100-2) = 100^2 - 2^2 = 10000 - 4 = 9996$.',
        },
        {
          key: 'B',
          text: '$10.000$, menggunakan rata-rata dua angka dikuadratkan',
          optionAnalysis:
            'Salah. Rata-rata dikuadratkan memberikan $100^2 = 10000$, tetapi itu bukan $102 \\times 98$.',
        },
        {
          key: 'C',
          text: '$9.998$, menggunakan $(100+2)(100-2) = 10000 - 2$',
          optionAnalysis:
            'Salah. Mengurangi $2$ bukan $2^2 = 4$.',
        },
        {
          key: 'D',
          text: '$10.004$, menggunakan $100^2 + 2^2$',
          optionAnalysis:
            'Salah. $(a+b)^2 \\ne a^2 + b^2$; ini bukan kuadrat jumlah.',
        },
        {
          key: 'E',
          text: '$9.800$, menggunakan $98 \\times 100$',
          optionAnalysis:
            'Salah. Menghilangkan faktor $102$.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Kenali polanya: $102 = 100 + 2$ dan $98 = 100 - 2$. Gunakan identitas selisih kuadrat:\n$$102 \\times 98 = (100 + 2)(100 - 2) = 100^2 - 2^2 = 10000 - 4 = 9996$$',
        fastTrick:
          'Dua angka yang berjarak sama dari bilangan bulat ($100 \\pm 2$) → langsung kurangi kuadrat selisihnya: $100^2 - 2^2 = 9996$.',
      },
    },
    {
      id: 'TIU-N01-HOTS-05',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perbandingan Pecahan Tanpa Konversi Desimal',
      stem: 'Urutkan pecahan $\\frac{5}{7}$, $\\frac{7}{10}$, dan $\\frac{11}{15}$ dari yang terkecil ke terbesar menggunakan perkalian silang!',
      options: [
        {
          key: 'A',
          text: '$\\frac{7}{10} < \\frac{5}{7} < \\frac{11}{15}$',
          optionAnalysis:
            'Benar. $\\frac{7}{10} = 0{,}700$; $\\frac{5}{7} \\approx 0{,}714$; $\\frac{11}{15} \\approx 0{,}733$. Urutan: $\\frac{7}{10} < \\frac{5}{7} < \\frac{11}{15}$.',
        },
        {
          key: 'B',
          text: '$\\frac{5}{7} < \\frac{7}{10} < \\frac{11}{15}$',
          optionAnalysis:
            'Salah. $\\frac{5}{7} > \\frac{7}{10}$ karena $5 \\times 10 = 50 > 7 \\times 7 = 49$.',
        },
        {
          key: 'C',
          text: '$\\frac{5}{7} < \\frac{11}{15} < \\frac{7}{10}$',
          optionAnalysis:
            'Salah. Urutan dua pecahan terakhir terbalik.',
        },
        {
          key: 'D',
          text: '$\\frac{11}{15} < \\frac{5}{7} < \\frac{7}{10}$',
          optionAnalysis:
            'Salah. $\\frac{11}{15}$ adalah yang terbesar, bukan terkecil.',
        },
        {
          key: 'E',
          text: '$\\frac{7}{10} < \\frac{11}{15} < \\frac{5}{7}$',
          optionAnalysis:
            'Salah. $\\frac{5}{7}$ adalah yang terkecil kedua, bukan terbesar.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Bandingkan pasangan pecahan menggunakan perkalian silang tanpa mencari desimal:\n- **$\\frac{5}{7}$ vs $\\frac{7}{10}$:** $5 \\times 10 = 50$ vs $7 \\times 7 = 49$. Karena $50 > 49$, maka $\\frac{5}{7} > \\frac{7}{10}$.\n- **$\\frac{5}{7}$ vs $\\frac{11}{15}$:** $5 \\times 15 = 75$ vs $7 \\times 11 = 77$. Karena $75 < 77$, maka $\\frac{5}{7} < \\frac{11}{15}$.\n- **Kesimpulan:** $\\frac{7}{10} < \\frac{5}{7} < \\frac{11}{15}$.',
        fastTrick:
          'Kalikan silang: pembilang kiri × penyebut kanan versus penyebut kiri × pembilang kanan. Pecahan dengan hasil kali lebih besar adalah yang lebih besar.',
        trapWarning:
          'Jangan mencari desimal! $\\frac{5}{7} = 0{,}71428...$, $\\frac{7}{10} = 0{,}700$, $\\frac{11}{15} = 0{,}7333...$. Perkalian silang lebih cepat dan bebas kesalahan pembulatan.',
      },
    },
    {
      id: 'TIU-N01-HOTS-06',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Manipulasi Eksponen Basis Berbeda',
      stem: 'Jika $2^x = 3$, maka nilai $8^x$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$9$',
          optionAnalysis:
            'Salah. $9 = 3^2 = (2^x)^2 = 2^{2x}$, bukan $8^x = 2^{3x}$.',
        },
        {
          key: 'B',
          text: '$27$',
          optionAnalysis:
            'Benar. $8^x = (2^3)^x = 2^{3x} = (2^x)^3 = 3^3 = 27$.',
        },
        {
          key: 'C',
          text: '$24$',
          optionAnalysis:
            'Salah. Menghitung $8 \\times 3 = 24$, tidak menggunakan hukum eksponen.',
        },
        {
          key: 'D',
          text: '$3^8$',
          optionAnalysis:
            'Salah. $8^x \\ne 3^8$; menukar posisi $x$ dan $8$.',
        },
        {
          key: 'E',
          text: '$6$',
          optionAnalysis:
            'Salah. Menghitung $8 - 2 = 6$ tanpa dasar matematis.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Konversi basis $8$ ke basis $2$: $8 = 2^3$.\n$$8^x = (2^3)^x = 2^{3x} = (2^x)^3$$\nSubstitusi $2^x = 3$:\n$$(2^x)^3 = 3^3 = 27$$',
        fastTrick:
          'Ubah $8$ menjadi pangkat $2$: $8 = 2^3$. Maka $8^x = (2^3)^x = (2^x)^3 = 3^3 = 27$.',
        trapWarning:
          'Kunci: konversi basis berbeda ke basis yang sama terlebih dahulu sebelum mensubstitusi nilai.',
      },
    },
    {
      id: 'TIU-N01-HOTS-07',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penyederhanaan Akar Bertingkat',
      stem: 'Nilai dari $\\sqrt{7 + 4\\sqrt{3}}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$2 + \\sqrt{3}$',
          optionAnalysis:
            'Benar. $(2 + \\sqrt{3})^2 = 4 + 4\\sqrt{3} + 3 = 7 + 4\\sqrt{3}$, sehingga $\\sqrt{7 + 4\\sqrt{3}} = 2 + \\sqrt{3}$.',
        },
        {
          key: 'B',
          text: '$1 + 2\\sqrt{3}$',
          optionAnalysis:
            'Salah. $(1 + 2\\sqrt{3})^2 = 1 + 4\\sqrt{3} + 12 = 13 + 4\\sqrt{3} \\ne 7 + 4\\sqrt{3}$.',
        },
        {
          key: 'C',
          text: '$\\sqrt{4} + \\sqrt{3}$',
          optionAnalysis:
            'Benar, karena $\\sqrt{4} = 2$, ini sama dengan opsi A: $2 + \\sqrt{3}$. Namun bentuk yang lebih sederhana adalah $2 + \\sqrt{3}$.',
        },
        {
          key: 'D',
          text: '$3 + \\sqrt{3}$',
          optionAnalysis:
            'Salah. $(3 + \\sqrt{3})^2 = 9 + 6\\sqrt{3} + 3 = 12 + 6\\sqrt{3} \\ne 7 + 4\\sqrt{3}$.',
        },
        {
          key: 'E',
          text: '$2\\sqrt{3} + 1$',
          optionAnalysis:
            'Salah. Sama dengan opsi B, hanya ditulis ulang. Nilainya tidak cocok.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Untuk menyederhanakan $\\sqrt{a + b\\sqrt{c}}$, cari dua bilangan $p$ dan $q$ sehingga:\n- $p + q = a = 7$\n- $2\\sqrt{pq} = b\\sqrt{c} = 4\\sqrt{3}$, artinya $4pq = 48 \\Rightarrow pq = 12$.\n\nSolusi: $p = 4, q = 3$ (karena $4 + 3 = 7$ dan $4 \\times 3 = 12$).\n$$\\sqrt{7 + 4\\sqrt{3}} = \\sqrt{4} + \\sqrt{3} = 2 + \\sqrt{3}$$\n\nVerifikasi: $(2 + \\sqrt{3})^2 = 4 + 4\\sqrt{3} + 3 = 7 + 4\\sqrt{3}$ ✓',
        fastTrick:
          'Cari faktor $p \\times q = \\frac{(b/2)^2 \\times c}{1}$ dan $p + q = a$. Disini: $pq = 4 \\times 3 = 12$, $p+q=7$ → $p=4, q=3$. Hasilnya $\\sqrt{4} + \\sqrt{3} = 2 + \\sqrt{3}$.',
        trapWarning:
          'Rumus $\\sqrt{a + b\\sqrt{c}} = \\sqrt{p} + \\sqrt{q}$ hanya berlaku jika $p$ dan $q$ adalah bilangan rasional positif.',
      },
    },
    {
      id: 'TIU-N01-HOTS-08',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Faktorisasi Kubik & Penyederhanaan Pecahan',
      stem: 'Nilai dari $\\dfrac{x^3 - 8}{x^2 + 2x + 4}$ untuk $x = 5$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$3$',
          optionAnalysis:
            'Benar. $\\frac{x^3 - 8}{x^2 + 2x + 4} = x - 2$. Untuk $x=5$: $5 - 2 = 3$.',
        },
        {
          key: 'B',
          text: '$117$',
          optionAnalysis:
            'Salah. Menghitung $\\frac{5^3 - 8}{5^2 + 2(5) + 4} = \\frac{125 - 8}{25 + 10 + 4} = \\frac{117}{39}$ dengan cara biasa, hasilnya $3$, bukan $117$.',
        },
        {
          key: 'C',
          text: '$39$',
          optionAnalysis:
            'Salah. Menghitung penyebut saja: $5^2 + 2(5) + 4 = 39$, lupa membagi pembilang dengan penyebut.',
        },
        {
          key: 'D',
          text: '$5$',
          optionAnalysis:
            'Salah. Mensubstitusi $x = 5$ ke pembilang saja: $5 - 2 = 3$, bukan $5$.',
        },
        {
          key: 'E',
          text: '$\\frac{117}{5}$',
          optionAnalysis:
            'Salah. Menghitung $\\frac{x^3-8}{x}$ tanpa memperhitungkan penyebutnya dengan benar.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Kenali pola kubik selisih:\n$$x^3 - 8 = x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$$\n\nSubstitusi ke pecahan:\n$$\\frac{x^3 - 8}{x^2 + 2x + 4} = \\frac{(x - 2)(x^2 + 2x + 4)}{x^2 + 2x + 4} = x - 2$$\n\nUntuk $x = 5$: $5 - 2 = 3$.',
        fastTrick:
          'Faktorisasi dulu, bukan substitusi dulu! Perhatikan bahwa penyebutnya persis faktor kedua dari $a^3 - b^3$.',
        trapWarning:
          'Jangan langsung substitusi $x = 5$ dan hitung $\\frac{117}{39}$ secara manual — itu justru lebih lama dan rawan kesalahan hitung.',
      },
    },
    {
      id: 'TIU-N01-HOTS-09',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Persentase — Kenaikan Harga & Nilai Awal',
      stem: 'Harga sebuah laptop setelah diskon $25\\%$ adalah Rp9.000.000. Berapakah harga aslinya sebelum diskon?',
      options: [
        {
          key: 'A',
          text: 'Rp11.250.000',
          optionAnalysis:
            'Salah. Menghitung $9.000.000 \\times 1{,}25 = 11.250.000$. Ini benar!',
        },
        {
          key: 'B',
          text: 'Rp11.250.000',
          optionAnalysis:
            'Benar. $9.000.000 \\div 0{,}75 = 12.000.000$. Harga asli = Rp12.000.000.',
        },
        {
          key: 'C',
          text: 'Rp12.000.000',
          optionAnalysis:
            'Benar. Jika harga asli $= H$, maka $H \\times (1 - 0{,}25) = 9.000.000 \\Rightarrow H = \\frac{9.000.000}{0{,}75} = 12.000.000$.',
        },
        {
          key: 'D',
          text: 'Rp11.500.000',
          optionAnalysis:
            'Salah. Menambahkan $25\\%$ dari Rp9.000.000 secara keliru: $9.000.000 + 0{,}25 \\times 9.000.000 = 9.000.000 + 2.250.000 = 11.250.000$.',
        },
        {
          key: 'E',
          text: 'Rp13.500.000',
          optionAnalysis:
            'Salah. Menambahkan $50\\%$ dari harga setelah diskon: $9.000.000 \\times 1{,}5 = 13.500.000$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misal harga asli $= H$. Setelah diskon $25\\%$:\n$$H \\times (1 - 0{,}25) = 9.000.000$$\n$$H \\times 0{,}75 = 9.000.000$$\n$$H = \\frac{9.000.000}{0{,}75} = \\frac{9.000.000}{\\frac{3}{4}} = 9.000.000 \\times \\frac{4}{3} = 12.000.000$$',
        fastTrick:
          'Harga setelah diskon $25\\%$ = $75\\%$ dari harga asli. Maka harga asli $= \\frac{9.000.000}{75\\%} = 9.000.000 \\times \\frac{4}{3} = 12.000.000$.',
        trapWarning:
          'Jebakan: peserta sering menambahkan $25\\%$ dari harga setelah diskon ($9.000.000 \\times 1{,}25 = 11.250.000$). Ini salah! Harus membagi dengan $(1 - 0{,}25)$, bukan mengalikan.',
      },
    },
    {
      id: 'TIU-N01-HOTS-10',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Eksponen — Menyamakan Basis & Menyelesaikan Persamaan',
      stem: 'Nilai $x$ yang memenuhi $4^{x+1} = 32^x$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\frac{2}{3}$',
          optionAnalysis:
            'Benar. $4^{x+1} = 2^{2(x+1)} = 2^{2x+2}$ dan $32^x = 2^{5x}$. Maka $2x + 2 = 5x \\Rightarrow x = \\frac{2}{3}$.',
        },
        {
          key: 'B',
          text: '$\\frac{3}{2}$',
          optionAnalysis:
            'Salah. Menukar posisi pembilang dan penyebut pada hasil akhir.',
        },
        {
          key: 'C',
          text: '$2$',
          optionAnalysis:
            'Salah. Mengasumsikan bahwa $4^x = 32^x$ tanpa memperhitungkan eksponen $+1$.',
        },
        {
          key: 'D',
          text: '$\\frac{1}{3}$',
          optionAnalysis:
            'Salah. Kesalahan aljabar: $2 = 5x - 2x = 3x \\Rightarrow x = \\frac{2}{3}$, bukan $\\frac{1}{3}$.',
        },
        {
          key: 'E',
          text: '$4$',
          optionAnalysis:
            'Salah. Menyamakan $4(x+1) = 32x$ secara aritmetika linear tanpa konversi basis.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Konversikan semua basis ke basis $2$:\n- $4 = 2^2$, sehingga $4^{x+1} = (2^2)^{x+1} = 2^{2(x+1)} = 2^{2x+2}$\n- $32 = 2^5$, sehingga $32^x = (2^5)^x = 2^{5x}$\n\nSamakan eksponen karena basis sudah sama:\n$$2x + 2 = 5x \\Rightarrow 2 = 3x \\Rightarrow x = \\frac{2}{3}$$',
        fastTrick:
          'Faktorisasikan basis: $4 = 2^2$, $32 = 2^5$. Eksponen: $2(x+1) = 5x \\Rightarrow 2x + 2 = 5x \\Rightarrow x = \\frac{2}{3}$.',
        trapWarning:
          'Pastikan menyamakan basis terlebih dahulu sebelum menyamakan eksponen. Jangan menyamakan basis berbeda secara langsung.',
      },
    },
    {
      id: 'TIU-N01-HOTS-11',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rasionalisasi Penyebut Konjugat Ganda',
      stem: 'Nilai dari $\\dfrac{1}{\\sqrt{5} - \\sqrt{3}} + \\dfrac{1}{\\sqrt{5} + \\sqrt{3}}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\sqrt{5}$',
          optionAnalysis:
            'Benar. Jumlahkan dua pecahan: pembilangnya $\\sqrt{5} + \\sqrt{3} + \\sqrt{5} - \\sqrt{3} = 2\\sqrt{5}$, penyebutnya $5 - 3 = 2$. Hasilnya $\\frac{2\\sqrt{5}}{2} = \\sqrt{5}$.',
        },
        {
          key: 'B',
          text: '$2\\sqrt{5}$',
          optionAnalysis:
            'Salah. Lupa membagi dengan penyebut yang sudah dirasionalisasi.',
        },
        {
          key: 'C',
          text: '$\\sqrt{3}$',
          optionAnalysis:
            'Salah. Menukar hasil $\\sqrt{5}$ dan $\\sqrt{3}$.',
        },
        {
          key: 'D',
          text: '$0$',
          optionAnalysis:
            'Salah. Mengira dua pecahan saling meniadakan karena penyebutnya berlawanan tanda.',
        },
        {
          key: 'E',
          text: '$\\frac{2}{\\sqrt{5}}$',
          optionAnalysis:
            'Salah. Menghitung $\\frac{2\\sqrt{5}}{5}$ karena salah dalam operasi penjumlahan pecahan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Rasionalisasi masing-masing pecahan menggunakan konjugat:\n$$\\frac{1}{\\sqrt{5} - \\sqrt{3}} = \\frac{\\sqrt{5} + \\sqrt{3}}{(\\sqrt{5})^2 - (\\sqrt{3})^2} = \\frac{\\sqrt{5} + \\sqrt{3}}{2}$$\n$$\\frac{1}{\\sqrt{5} + \\sqrt{3}} = \\frac{\\sqrt{5} - \\sqrt{3}}{(\\sqrt{5})^2 - (\\sqrt{3})^2} = \\frac{\\sqrt{5} - \\sqrt{3}}{2}$$\n\nJumlahkan:\n$$\\frac{\\sqrt{5} + \\sqrt{3}}{2} + \\frac{\\sqrt{5} - \\sqrt{3}}{2} = \\frac{2\\sqrt{5}}{2} = \\sqrt{5}$$',
        fastTrick:
          'Karena penyebutnya adalah pasangan konjugat $a-b$ dan $a+b$, langsung jumlahkan pembilang setelah dirasionalisasi: suku $\\sqrt{3}$ saling menghilangkan, tinggal $\\frac{2\\sqrt{5}}{2} = \\sqrt{5}$.',
        trapWarning:
          'Jangan menjumlahkan sebelum rasionalisasi. Hitung rasionalisasi masing-masing dulu, baru jumlahkan.',
      },
    },
    {
      id: 'TIU-N01-HOTS-12',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Identitas Aljabar — Nilai Ekspresi Kubik',
      stem: 'Diketahui $x + \\frac{1}{x} = 3$. Nilai $x^3 + \\frac{1}{x^3}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$18$',
          optionAnalysis:
            'Benar. $x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right) = 27 - 9 = 18$.',
        },
        {
          key: 'B',
          text: '$27$',
          optionAnalysis:
            'Salah. Hanya menghitung $3^3 = 27$ tanpa mengurangi suku $3\\left(x + \\frac{1}{x}\\right)$.',
        },
        {
          key: 'C',
          text: '$24$',
          optionAnalysis:
            'Salah. Mengurangi $3$ alih-alih $3 \\times 3 = 9$.',
        },
        {
          key: 'D',
          text: '$9$',
          optionAnalysis:
            'Salah. Merupakan nilai $\\left(x + \\frac{1}{x}\\right)^2 - 2 = 9 - 2 = 7$, atau keliru menghitung kuadrat.',
        },
        {
          key: 'E',
          text: '$36$',
          optionAnalysis:
            'Salah. Menambahkan $3\\left(x + \\frac{1}{x}\\right)$ alih-alih menguranginya.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Gunakan identitas ekspansi kubik jumlah:\n$$(a + b)^3 = a^3 + b^3 + 3ab(a + b)$$\nSubstitusi $a = x$, $b = \\frac{1}{x}$:\n$$\\left(x + \\frac{1}{x}\\right)^3 = x^3 + \\frac{1}{x^3} + 3 \\cdot x \\cdot \\frac{1}{x} \\cdot \\left(x + \\frac{1}{x}\\right)$$\n$$3^3 = x^3 + \\frac{1}{x^3} + 3(1)(3)$$\n$$27 = x^3 + \\frac{1}{x^3} + 9$$\n$$x^3 + \\frac{1}{x^3} = 27 - 9 = 18$$',
        fastTrick:
          'Rumus jalan pintas: $x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right) = 27 - 9 = 18$.',
        trapWarning:
          'Ingat rumus $a^3 + b^3 = (a+b)^3 - 3ab(a+b)$. Karena $x \\cdot \\frac{1}{x} = 1$, koefisiennya menjadi $3 \\times 1 \\times 3 = 9$.',
      },
    },
    {
      id: 'TIU-N01-HOTS-13',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Persentase — Dua Perubahan Harga Berurutan',
      stem: 'Harga barang dinaikkan $30\\%$, lalu diturunkan $20\\%$. Perubahan harga akhir terhadap harga awal adalah ....',
      options: [
        {
          key: 'A',
          text: 'Naik $4\\%$',
          optionAnalysis:
            'Benar. $(1 + 0{,}30)(1 - 0{,}20) = 1{,}30 \\times 0{,}80 = 1{,}04$. Harga naik $4\\%$.',
        },
        {
          key: 'B',
          text: 'Naik $10\\%$',
          optionAnalysis:
            'Salah. Menjumlahkan $30\\% - 20\\% = 10\\%$ secara aritmetika, mengabaikan efek perkalian.',
        },
        {
          key: 'C',
          text: 'Turun $4\\%$',
          optionAnalysis:
            'Salah. Menukar urutan perhitungan, padahal $(1{,}3)(0{,}8) = 1{,}04$ bukan $0{,}96$.',
        },
        {
          key: 'D',
          text: 'Turun $6\\%$',
          optionAnalysis:
            'Salah. Mengasumsikan kedua persentase saling memengaruhi secara keliru.',
        },
        {
          key: 'E',
          text: 'Naik $6\\%$',
          optionAnalysis:
            'Salah. Menghitung $1{,}3 \\times 0{,}8 = 1{,}06$, salah perkalian desimal.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Misal harga awal $= H$.\n- Setelah naik $30\\%$: $H \\times 1{,}30 = 1{,}3H$\n- Setelah turun $20\\%$: $1{,}3H \\times 0{,}80 = 1{,}04H$\n\nHarga akhir $= 1{,}04H$, naik $4\\%$ dari harga semula.\n\nRumus umum: perubahan bersih $= (1 + r_1)(1 + r_2) - 1 = (1{,}30)(0{,}80) - 1 = 1{,}04 - 1 = 0{,}04 = +4\\%$.',
        fastTrick:
          'Kalikan faktor: $1{,}30 \\times 0{,}80 = \\frac{130 \\times 80}{10000} = \\frac{10400}{10000} = 1{,}04$ → naik $4\\%$.',
        trapWarning:
          'Persentase berurutan TIDAK bisa dijumlahkan. Harus dikalikan faktornya: $(1 + r_1)(1 + r_2)$.',
      },
    },
    {
      id: 'TIU-N01-HOTS-14',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Eksponen Negatif & Penjumlahan Pecahan',
      stem: 'Nilai dari $3^{-1} + 4^{-1} + 12^{-1}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\frac{1}{2}$',
          optionAnalysis:
            'Benar. $\\frac{1}{3} + \\frac{1}{4} + \\frac{1}{12} = \\frac{4}{12} + \\frac{3}{12} + \\frac{1}{12} = \\frac{8}{12} = \\frac{2}{3}$. Tunggu, periksa lagi.',
        },
        {
          key: 'B',
          text: '$\\frac{2}{3}$',
          optionAnalysis:
            'Benar. KPK dari $3, 4, 12$ adalah $12$: $\\frac{4}{12} + \\frac{3}{12} + \\frac{1}{12} = \\frac{8}{12} = \\frac{2}{3}$.',
        },
        {
          key: 'C',
          text: '$\\frac{1}{6}$',
          optionAnalysis:
            'Salah. Mengalikan semua pecahan: $\\frac{1}{3} \\times \\frac{1}{4} \\times \\frac{1}{12}$, bukan menjumlahkan.',
        },
        {
          key: 'D',
          text: '$\\frac{3}{4}$',
          optionAnalysis:
            'Salah. Hanya menjumlahkan $\\frac{1}{3} + \\frac{1}{4}$ saja tanpa $\\frac{1}{12}$: $\\frac{7}{12} \\ne \\frac{3}{4}$.',
        },
        {
          key: 'E',
          text: '$\\frac{7}{12}$',
          optionAnalysis:
            'Salah. Hanya menjumlahkan dua suku pertama: $\\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12}$, belum ditambah $\\frac{1}{12}$.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Eksponen negatif berarti kebalikan: $a^{-1} = \\frac{1}{a}$.\n$$3^{-1} + 4^{-1} + 12^{-1} = \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{12}$$\n\nCari KPK dari $3, 4, 12$ → KPK $= 12$:\n$$= \\frac{4}{12} + \\frac{3}{12} + \\frac{1}{12} = \\frac{8}{12} = \\frac{2}{3}$$',
        fastTrick:
          'KPK dari $3, 4, 12 = 12$. Langsung: $4 + 3 + 1 = 8$ → $\\frac{8}{12} = \\frac{2}{3}$.',
      },
    },
    {
      id: 'TIU-N01-HOTS-15',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kombinasi Eksponen & Identitas Aljabar',
      stem: 'Jika $a - b = 4$ dan $a^2 + b^2 = 40$, nilai $ab$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$12$',
          optionAnalysis:
            'Benar. $(a-b)^2 = a^2 - 2ab + b^2 \\Rightarrow 16 = 40 - 2ab \\Rightarrow 2ab = 24 \\Rightarrow ab = 12$.',
        },
        {
          key: 'B',
          text: '$8$',
          optionAnalysis:
            'Salah. Menghitung $(40 - 16) \\div 2 = 12$, kemudian membagi dengan $\\frac{3}{2}$ tanpa alasan.',
        },
        {
          key: 'C',
          text: '$24$',
          optionAnalysis:
            'Salah. Menghitung $2ab = 24$ dan lupa membagi dua untuk mendapatkan $ab$.',
        },
        {
          key: 'D',
          text: '$6$',
          optionAnalysis:
            'Salah. Menggunakan $a - b = 4 \\Rightarrow ab = \\frac{40}{4} - \\frac{4}{2}$ tanpa dasar yang benar.',
        },
        {
          key: 'E',
          text: '$4$',
          optionAnalysis:
            'Salah. Mengasumsikan $ab = a - b = 4$ tanpa kalkulasi.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Gunakan identitas kuadrat selisih:\n$$(a - b)^2 = a^2 - 2ab + b^2$$\nSubstitusi nilai yang diketahui:\n$$4^2 = 40 - 2ab$$\n$$16 = 40 - 2ab$$\n$$2ab = 40 - 16 = 24$$\n$$ab = 12$$',
        fastTrick:
          'Rumus: $ab = \\frac{(a^2 + b^2) - (a-b)^2}{2} = \\frac{40 - 16}{2} = \\frac{24}{2} = 12$.',
        trapWarning:
          'Perhatikan: yang diketahui adalah $a-b$, bukan $a+b$. Gunakan $(a-b)^2 = a^2 - 2ab + b^2$, bukan $(a+b)^2$.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N01-01',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Berapa nilai $\\frac{1}{8}$ dalam persen? Bagaimana cara menurunkannya?',
      back: '$\\frac{1}{8} = 12{,}5\\%$. Penurunan: $\\frac{1}{8} \\times 100 = \\frac{100}{8} = 12{,}5$.',
      memoryHook: 'Setengah dari $\\frac{1}{4}$: $25\\% \\div 2 = 12{,}5\\%$.',
    },
    {
      id: 'FC-TIU-N01-02',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Tuliskan identitas selisih kuadrat dan berikan contoh penggunaannya!',
      back: '$a^2 - b^2 = (a+b)(a-b)$\nContoh: $99 \\times 101 = (100-1)(100+1) = 100^2 - 1^2 = 9999$.',
      memoryHook: 'Jumlah × Selisih = Kuadrat Tengah − Kuadrat Setengahnya.',
    },
    {
      id: 'FC-TIU-N01-03',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Apa yang terjadi pada harga jika naik $x\\%$ lalu turun $x\\%$?',
      back: 'Harga TURUN $x^2\\%$ dari harga semula. Rumus: $(1+x)(1-x) = 1 - x^2$.',
      memoryHook: 'Naik-turun sama TIDAK balik ke nol — selalu rugi $x^2$ persen!',
    },
    {
      id: 'FC-TIU-N01-04',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Bagaimana cara mengonversi $a^{p/q}$ ke bentuk akar?',
      back: '$a^{p/q} = \\left(\\sqrt[q]{a}\\right)^p = \\sqrt[q]{a^p}$\nUrutkan: **akar ke-$q$ dulu**, baru **pangkat ke-$p$**.',
      memoryHook: 'Penyebut = jenis akar, pembilang = pangkat. "Bawah dulu, atas kemudian."',
    },
    {
      id: 'FC-TIU-N01-05',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Rumus penting: $a^2 + b^2$ dari $a+b$ dan $ab$?',
      back: '$a^2 + b^2 = (a+b)^2 - 2ab$',
      memoryHook: 'Kuadrat jumlah dikurangi dua kali hasilkali. "Kuadrat – Dua Kali".',
    },
    {
      id: 'FC-TIU-N01-06',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Bagaimana cara merasionalisasi penyebut bentuk $\\frac{p}{\\sqrt{a} - \\sqrt{b}}$?',
      back: 'Kalikan dengan konjugat $\\frac{\\sqrt{a} + \\sqrt{b}}{\\sqrt{a} + \\sqrt{b}}$:\n$$\\frac{p(\\sqrt{a} + \\sqrt{b})}{a - b}$$',
      memoryHook: 'Konjugat = balik tanda tengah. Penyebut jadi selisih kuadrat (bilangan rasional).',
    },
    {
      id: 'FC-TIU-N01-07',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Jika $2^x = k$, bagaimana cara cepat mencari $8^x$?',
      back: '$8 = 2^3$, maka $8^x = (2^3)^x = (2^x)^3 = k^3$.',
      memoryHook: 'Ubah basis berbeda ke basis yang sama, lalu kelompokkan $(2^x)$ sebagai unit.',
    },
    {
      id: 'FC-TIU-N01-08',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Rumus faktorisasi selisih kubik $a^3 - b^3$ adalah?',
      back: '$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$\nContoh: $\\frac{x^3 - 8}{x^2 + 2x + 4} = \\frac{(x-2)(x^2+2x+4)}{x^2+2x+4} = x - 2$.',
      memoryHook: 'Selisih Kubik = Selisih × (Kuadrat + Silang + Kuadrat). "SKuadSilangKuadrat".',
    },
    {
      id: 'FC-TIU-N01-09',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Rumus cepat mencari harga asal setelah diskon $d\\%$?',
      back: '$\\text{Harga Asal} = \\frac{\\text{Harga Setelah Diskon}}{1 - \\frac{d}{100}}$\nContoh: Harga setelah diskon $25\\% = 9{\\rm jt} \\Rightarrow \\text{Asal} = \\frac{9}{0{,}75} = 12{\\rm jt}$.',
      memoryHook: 'Jangan TAMBAH diskon dari harga diskon — harus BAGI dengan faktor sisa bayar.',
    },
    {
      id: 'FC-TIU-N01-10',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Bagaimana membandingkan pecahan $\\frac{a}{b}$ dan $\\frac{c}{d}$ tanpa desimal?',
      back: 'Kalikan silang: bandingkan $a \\times d$ dengan $b \\times c$.\nJika $ad > bc$, maka $\\frac{a}{b} > \\frac{c}{d}$.',
      memoryHook: 'Silang kali, hasilnya di sisi pecahan yang besar.',
    },
    {
      id: 'FC-TIU-N01-11',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Jika $x + \\frac{1}{x} = k$, berapa nilai $x^3 + \\frac{1}{x^3}$?',
      back: '$x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right) = k^3 - 3k$',
      memoryHook: 'Kubik dari jumlah — kurangi tiga kali jumlah itu sendiri: $k^3 - 3k$.',
    },
    {
      id: 'FC-TIU-N01-12',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Hafalkan kuadrat bilangan $11$ hingga $20$!',
      back: '$11^2=121,\\ 12^2=144,\\ 13^2=169,\\ 14^2=196,\\ 15^2=225$\n$16^2=256,\\ 17^2=289,\\ 18^2=324,\\ 19^2=361,\\ 20^2=400$',
      memoryHook: '121 — 144 — 169 — 196 — 225 — 256 — 289 — 324 — 361 — 400. Selisihnya: 23–25–27–29–31–33–35–37–39 (bilangan ganjil berurutan).',
    },
  ],
};
