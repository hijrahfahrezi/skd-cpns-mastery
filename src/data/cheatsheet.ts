import { CategoryType } from '@/types/skd';

export interface CheatSheetSection {
  id: string;
  category: CategoryType;
  title: string;
  subtitle: string;
  badge?: string;
  moduleIds: string[];
  headers: string[];
  /** Indeks kolom (0-based) yang disembunyikan saat Mode Uji Hafalan (Active Recall) aktif */
  recallColumnIndices: number[];
  rows: string[][];
  tips?: string[];
}

export const CHEAT_SHEET_SECTIONS: CheatSheetSection[] = [
  // =========================================================================
  // 1. TIU — PECAHAN ISTIMEWA UNIT (1/2 s.d. 1/25) & TRIK KONVERSI PERSEN
  // =========================================================================
  {
    id: 'pecahan-istimewa-dasar',
    category: 'TIU',
    title: 'Pecahan Istimewa Unit ($\\frac{1}{2}$ s.d. $\\frac{1}{25}$) & Trik Persen Cepat',
    subtitle:
      'Hafalan wajib konversi pecahan satuan ke desimal dan persentase untuk memotong waktu hitung soal TIU berhitung & perbandingan X vs Y.',
    badge: 'Wajib Hafal',
    moduleIds: ['TIU-N01', 'TIU-N03', 'TIU-N06'],
    headers: ['Pecahan', 'Desimal', 'Persentase', 'Catatan / Pola Pengingat'],
    recallColumnIndices: [1, 2],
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
    tips: [
      'Trik Komutatif Persen: $a\\% \\text{ dari } b = b\\% \\text{ dari } a$. Contoh: $16\\% \\times 25 = 25\\% \\times 16 = \\frac{1}{4} \\times 16 = 4$.',
      'Trik Dekomposisi Persen: $37{,}5\\% \\times 64 = \\frac{3}{8} \\times 64 = 24$; $14{,}28\\% \\times 49 = \\frac{1}{7} \\times 49 = 7$; $83{,}33\\% \\times 36 = \\frac{5}{6} \\times 36 = 30$.',
      'Trik Persen di atas $100\\%$: $112{,}5\\% = 1 + \\frac{1}{8} = \\frac{9}{8}$; $133{,}33\\% = 1 + \\frac{1}{3} = \\frac{4}{3}$; $166{,}67\\% = \\frac{5}{3}$.',
    ],
  },

  // =========================================================================
  // 2. TIU — KELIPATAN PECAHAN KUNCI & POLA BERULANG (142857, PER-8, 9, 11, 12)
  // =========================================================================
  {
    id: 'pecahan-istimewa-kelipatan',
    category: 'TIU',
    title: 'Kelipatan Pecahan Kunci & Pola Berulang ($\\frac{2}{3}, \\frac{3}{4}, \\text{Per-}7, 8, 9, 11, 12$)',
    subtitle:
      'Pola rotasi digit 142857 pada per-tujuh serta seluruh kelipatan per-lima, per-enam, per-delapan, per-sembilan, per-sebelas, per-dua belas, dan per-enam belas.',
    badge: 'Pola 142857',
    moduleIds: ['TIU-N01', 'TIU-N03', 'TIU-N06'],
    headers: ['Kelompok', 'Pecahan', 'Desimal & Persen', 'Rumus Pola Cepat'],
    recallColumnIndices: [2],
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
    tips: [
      'Jembatan Keledai Siklus 142857: Urutkan digit `1, 2, 4, 5, 7, 8`. Pembilang $1 \\to$ mulai `1` (`14,28%`), pembilang $2 \\to$ mulai `2` (`28,57%`), pembilang $3 \\to$ mulai `4` (`42,85%`), pembilang $4 \\to$ mulai `5` (`57,14%`), pembilang $5 \\to$ mulai `7` (`71,42%`), pembilang $6 \\to$ mulai `8` (`85,71%`).',
      'Konversi desimal berulang ke pecahan: $0{,}\\overline{ab} = \\frac{ab}{99}$ (contoh $0{,}2727\\dots = \\frac{27}{99} = \\frac{3}{11}$) dan $0{,}\\overline{a} = \\frac{a}{9}$.',
    ],
  },

  // =========================================================================
  // 3. TIU — BILANGAN KUADRAT (1²-30²) & KUBIK (1³-12³)
  // =========================================================================
  {
    id: 'bilangan-kuadrat-kubik',
    category: 'TIU',
    title: 'Tabel Bilangan Kuadrat ($1^2$–$30^2$) & Kubik ($1^3$–$12^3$)',
    subtitle:
      'Referensi super cepat untuk pola deret angka, deret tabel kuadrat, penarikan akar kuadrat/kubik, dan selisih kuadrat.',
    badge: '1²–30² & 1³–12³',
    moduleIds: ['TIU-N01', 'TIU-N02', 'TIU-N03'],
    headers: ['Basis ($n$)', 'Kuadrat ($n^2$)', 'Basis ($n$)', 'Kuadrat ($n^2$) & Kubik ($n^3$)'],
    recallColumnIndices: [1, 3],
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
    tips: [
      'Trik Kuadrat Berakhiran 5: $(a5)^2 = [a(a+1)]25$. Contoh: $25^2 = (2\\times 3)25 = 625$; $65^2 = (6\\times 7)25 = 4225$; $115^2 = (11\\times 12)25 = 13225$.',
      'Ciri Bilangan Kuadrat Sempurna: digit satuannya TIDAK PERNAH berakhir pada `2, 3, 7, 8`. Jika ujungnya `2, 3, 7, 8`, pasti bukan bilangan kuadrat!',
      'Pola Selisih Kuadrat Berurutan: $(n+1)^2 - n^2 = 2n + 1$. Contoh: $26^2 - 25^2 = 25 + 26 = 51 \\Rightarrow 26^2 = 625 + 51 = 676$.',
    ],
  },

  // =========================================================================
  // 4. TIU — PANGKAT BASIS 2 & 3 + TRIPEL PYTHAGORAS
  // =========================================================================
  {
    id: 'pangkat-pythagoras',
    category: 'TIU',
    title: 'Pangkat Basis 2 ($2^1$–$2^{10}$), Basis 3 ($3^1$–$3^6$) & Tripel Pythagoras',
    subtitle:
      'Kunci untuk soal eksponen, pertumbuhan eksponensial, deret geometri, dan soal jarak/geometri segitiga siku-siku.',
    badge: 'Eksponen & Geometri',
    moduleIds: ['TIU-N01', 'TIU-N02', 'TIU-N05'],
    headers: ['Kategori', 'Ekspresi / Pasangan', 'Nilai / Kelipatan Umum', 'Kegunaan di Soal SKD'],
    recallColumnIndices: [2],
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
    tips: [
      'Pembentukan Tripel Pythagoras dari bilangan ganjil $a$: kuadratkan $a$, lalu bagi dua mendekati bilangan bulat berurutan. Contoh $a=7 \\Rightarrow 49 = 24 + 25 \\Rightarrow (7, 24, 25)$.',
      'Untuk bilangan genap $a = 2k$: $b = k^2 - 1$ dan $c = k^2 + 1$. Contoh $a = 8 (k=4) \\Rightarrow (8, 15, 17)$; $a = 12 (k=6) \\Rightarrow (12, 35, 37)$.',
    ],
  },

  // =========================================================================
  // 5. TIU — RUMUS PINTAS NUMERIK (ALJABAR, SWO, KOLABORASI, KINEMATIKA)
  // =========================================================================
  {
    id: 'rumus-tiu-aljabar-rasio-gerak',
    category: 'TIU',
    title: 'Rumus Pintas TIU: Aljabar, SWO Pekerja, Pipa & Kinematika',
    subtitle:
      'Kumpulan identitas aljabar, rasio pekerja (Subjek-Waktu-Objek), proyek terhenti, kolaborasi/pipa kuras, serta berpapasan & susul-menyusul.',
    badge: 'Trik Hitung Cepat',
    moduleIds: ['TIU-N01', 'TIU-N03', 'TIU-N04', 'TIU-N05'],
    headers: ['Topik', 'Rumus Pintas / Identitas', 'Kondisi & Keterangan'],
    recallColumnIndices: [1],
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
    tips: [
      'Jebakan Kecepatan Rata-Rata: Jika pergi $40\\text{ km/jam}$ dan pulang $60\\text{ km/jam}$ dengan jarak sama, jawabannya BUKAN $\\frac{40+60}{2}=50$, melainkan $\\frac{2(40)(60)}{40+60} = 48\\text{ km/jam}$!',
      'Pada soal Proyek Terhenti, pastikan $t_{\\text{sisa}}$ sudah dikurangi masa kerja yang sudah berjalan DAN hari libur/berhenti.',
    ],
  },

  // =========================================================================
  // 6. TIU — ARITMETIKA SOSIAL, STATISTIKA, HIMPUNAN & PELUANG
  // =========================================================================
  {
    id: 'rumus-tiu-sosial-statistika-peluang',
    category: 'TIU',
    title: 'Rumus Pintas TIU: Aritmetika Sosial, Statistika, Venn & Peluang',
    subtitle:
      'Diskon bertingkat, untung/rugi, bunga tunggal, rata-rata gabungan (trik jungkat-jungkit), diagram Venn 2–3 himpunan, dan kombinatorika.',
    badge: 'Sosial & Peluang',
    moduleIds: ['TIU-N06', 'TIU-N07'],
    headers: ['Topik', 'Rumus Pintas', 'Catatan & Anti-Jebakan'],
    recallColumnIndices: [1],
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
    tips: [
      'Bedakan Permutasi vs Kombinasi dalam 2 detik: jika menukar posisi A dan B menghasilkan kasus berbeda (mis. Ketua vs Wakil, juara 1 vs 2), pakai **Permutasi**. Jika sama saja (mis. memilih 3 panitia, bersalaman), pakai **Kombinasi**.',
      'Pada soal peluang "paling sedikit 1 berhasil/muncul", hitung lewat komplemen: $1 - P(\\text{semua gagal})$ jauh lebih cepat.',
    ],
  },

  // =========================================================================
  // 7. TIU — HUKUM LOGIKA, SILOGISME, EKUIVALENSI & KUANTOR
  // =========================================================================
  {
    id: 'logika-silogisme',
    category: 'TIU',
    title: 'Hukum Logika, Ekuivalensi, Negasi Implikasi & Kuantor',
    subtitle:
      'Aturan penarikan kesimpulan sah, bentuk ekuivalen kontraposisi/disjungsi, ingkaran kuantor (semua vs sebagian), dan deteksi kesesatan logika.',
    badge: 'Logika Proposisi',
    moduleIds: ['TIU-V01', 'TIU-V02'],
    headers: ['Kaidah / Bentuk Logika', 'Notasi Formal & Ekuivalensi / Simpulan', 'Contoh Aplikasi & Jebakan'],
    recallColumnIndices: [1],
    rows: [
      ['Modus Ponens (Sah)', '$(p \\Rightarrow q) \\land p \\implies q$', 'Jika rajin belajar ($p$), lulus SKD ($q$). Budi rajin ($p$). Simpulan: Budi lulus SKD ($q$).'],
      ['Modus Tollens (Sah)', '$(p \\Rightarrow q) \\land \\neg q \\implies \\neg p$', 'Jika hujan, jalan basah. Jalan TIDAK basah ($\\neg q$). Simpulan: TIDAK hujan ($\\neg p$).'],
      ['Silogisme Hipotetis (Sah)', '$(p \\Rightarrow q) \\land (q \\Rightarrow r) \\implies (p \\Rightarrow r)$', 'Jika $A$ maka $B$, jika $B$ maka $C \\implies$ Jika $A$ maka $C$ (dan kontraposisinya $\\neg C \\Rightarrow \\neg A$).'],
      ['Silogisme Disjungtif', '$(p \\lor q) \\land \\neg p \\implies q$', 'Pilih ikut diklat atau mutasi. Tidak ikut diklat $\\implies$ mutasi.'],
      ['Ekuivalensi Implikasi (Kontraposisi & Disjungsi)', '$p \\Rightarrow q \\equiv \\neg q \\Rightarrow \\neg p \\equiv \\neg p \\lor q$', '"Jika lulus maka syukuran" $\\equiv$ "Jika tidak syukuran maka tidak lulus" $\\equiv$ "Tidak lulus ATAU syukuran".'],
      ['Negasi Implikasi (Ingkaran "Jika–Maka")', '$\\neg(p \\Rightarrow q) \\equiv p \\land \\neg q$', 'Jebakan! Negasi implikasi BUKAN implikasi lagi, melainkan DAN ($p$ terjadi TETAPI $q$ tidak terjadi).'],
      ['Hukum De Morgan', '$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$ ; $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$', 'Negasi "dan" berubah menjadi "atau"; negasi "atau" berubah menjadi "dan".'],
      ['Negasi Kuantor Universal ("Semua")', '$\\neg(\\forall x,\\, P(x)) \\equiv \\exists x,\\, \\neg P(x)$', 'Ingkaran "Semua ASN disiplin" adalah "Ada/Beberapa ASN yang tidak disiplin" (BUKAN "Semua ASN tidak disiplin").'],
      ['Negasi Kuantor Eksistensial ("Ada/Sebagian")', '$\\neg(\\exists x,\\, P(x)) \\equiv \\forall x,\\, \\neg P(x)$', 'Ingkaran "Beberapa peserta terlambat" adalah "Semua peserta tidak terlambat".'],
      ['Silogisme Kuantor ($\\text{Semua} + \\text{Sebagian}$)', '$(\\forall x, A \\to B) \\land (\\exists x, C \\land A) \\implies \\exists x, C \\land B$', 'Jika 1 premis memuat "Sebagian/Ada", kesimpulan wajib memuat "Sebagian/Ada/Sementara" (tidak boleh "Semua").'],
      ['Kesesatan: Affirming Consequent (TIDAK SAH)', '$(p \\Rightarrow q) \\land q \\not\\implies p$', 'Jika hujan, jalan basah. Jalan basah ($q$). TIDAK BISA disimpulkan hujan!'],
      ['Kesesatan: Denying Antecedent (TIDAK SAH)', '$(p \\Rightarrow q) \\land \\neg p \\not\\implies \\neg q$', 'Jika hujan, jalan basah. Tidak hujan ($\\neg p$). TIDAK BISA disimpulkan jalan tidak basah!'],
    ],
    tips: [
      'Kata "Sementara", "Sebagian", dan "Ada" dalam TIU bermakna sama: $\\exists$ (minimal 1 anggota, tidak berarti "sebagian lainnya pasti tidak").',
      'Klasifikasi Analogi Kata (`TIU-V01`): cek urutan arah relasi (Kiri $\\to$ Kanan harus sama dengan Kiri $\\to$ Kanan), jenis kata (benda/kerja/sifat), dan spesifik-umumnya.',
    ],
  },

  // =========================================================================
  // 8. TIU — MATRIKS PENALARAN ANALITIS & TRANSFORMASI FIGURAL
  // =========================================================================
  {
    id: 'analitis-figural',
    category: 'TIU',
    title: 'Matriks Penalaran Analitis & Transformasi Figural',
    subtitle:
      'Protokol pemecahan soal posisi duduk/jadwal serta daftar cek transformasi gambar (analogi, ketidaksamaan rotasi vs refleksi, serial & matriks 3x3).',
    badge: 'Analitis & Figural',
    moduleIds: ['TIU-V03', 'TIU-F01', 'TIU-F02', 'TIU-F03'],
    headers: ['Tipe Soal', 'Aturan / Strategi Inti', 'Ciri & Jebakan Umum'],
    recallColumnIndices: [1],
    rows: [
      ['Urutan Linear (Antrean/Ranking)', 'Gunakan tanda `>` atau slot bernomor $1\\dots n$; kunci dulu syarat mutlak (ujung/tengah/berjarak tepat).', 'Jangan mengasumsikan "A di depan B" berarti tepat di sebelahnya kecuali ada kata "tepat/langsung".'],
      ['Meja Bundar (Siklis)', 'Gambar lingkaran dengan slot bernomor searah jam; "berhadapan" pada $n$ kursi genap = selisih posisi $n/2$.', 'Kiri/kanan dilihat dari perspektif orang yang **menghadap ke pusat meja**, bukan dari mata pembaca!'],
      ['Jadwal & Penugasan Kombinasi', 'Buat matriks baris $\\times$ kolom; beri tanda $\\checkmark$ untuk pasti dan $\\times$ untuk larangan.', 'Mulai dari premis negatif ("tidak boleh bersama", "bukan hari Senin") untuk mencoret kandidat cepat.'],
      ['Figural: Analogi ($A : B = C : D$)', 'Audit 4 parameter: (1) Rotasi sudut, (2) Refleksi cermin, (3) Perubahan jumlah sisi/titik, (4) Inversi warna/arsiran.', 'Sering ada aturan gabungan: rotasi $90^\\circ$ CW + inversi arsiran (hitam $\\leftrightarrow$ putih).'],
      ['Figural: Ketidaksamaan (Rotasi vs Refleksi)', 'Bangun hasil **rotasi** murni tetap kongruen orientasinya (urutan jarum jam elemen sama); hasil **refleksi** membalik orientasi kiri-kanan.', 'Gunakan metode "jalan searah jarum jam" dari ujung panah/titik: jika urutan titik-arsiran berbalik, itulah cerminan (anomali)!'],
      ['Figural: Serial (Lanjutan Gambar)', 'Lacak tiap elemen secara terpisah (elemen 1 gerak $+45^\\circ$ CW, elemen 2 gerak $+90^\\circ$ CCW atau lompat sudut).', 'Waspadai pola rotasi bertambah bertingkat: $+45^\\circ, +90^\\circ, +135^\\circ, +180^\\circ$.'],
      ['Figural: Matriks $3 \\times 3$', 'Cek baris demi baris atau kolom demi kolom untuk 3 hukum: (1) Penjumlahan elemen, (2) Pengurangan, (3) **XOR** (sama hilang, beda tetap).', 'Hukum XOR paling sering muncul di HOTS: garis/titik yang muncul di sel 1 dan sel 2 akan **hilang** di sel 3!'],
    ],
    tips: [
      'Pada Matriks $3 \\times 3$, jika setiap baris memuat 3 bentuk, 3 warna, dan 3 jumlah yang tepat muncul sekali masing-masing, gunakan aturan **Sudoku/Latin Square** untuk menebak sel `?` dalam $<10$ detik.',
    ],
  },

  // =========================================================================
  // 9. TWK — KATALOG UNDANG-UNDANG & REGULASI LANGGANAN TWK
  // =========================================================================
  {
    id: 'katalog-uu-twk',
    category: 'TWK',
    title: 'Katalog Undang-Undang & Regulasi Langganan TWK',
    subtitle:
      'Daftar regulasi yang paling sering diuji pada soal TWK SKD beserta pasal kunci, hierarki peraturan perundang-undangan, dan angka pentingnya.',
    badge: 'Regulasi Inti TWK',
    moduleIds: ['TWK-01', 'TWK-02', 'TWK-03', 'TWK-06', 'TWK-07'],
    headers: ['Regulasi / UU', 'Substansi & Ketentuan Wajib Hafal', 'Poin Kunci / Jebakan Soal'],
    recallColumnIndices: [1],
    rows: [
      [
        'UU No. 24 Tahun 2009',
        'Bendera (Merah Putih rasio $2:3$, ukuran lapangan $200\\times 300\\text{ cm}$, ruangan $100\\times 150\\text{ cm}$, mobil $30\\times 45\\text{ cm}$, meja $10\\times 15\\text{ cm}$), Bahasa Indonesia (wajib dalam perjanjian, rambu, nama gedung, karya ilmiah), Lambang Negara (Garuda Pancasila, 17 bulu sayap, 8 ekor, 19 pangkal ekor, 45 leher), Lagu Kebangsaan Indonesia Raya (ciptaan W.R. Supratman, 3 stanza).',
        'Bendera setengah tiang dinaikkan penuh dulu lalu diturunkan ke tengah; saat menurunkan, dinaikkan penuh dulu baru diturunkan. Saat lagu kebangsaan berkumandang wajib berdiri tegak sikap sempurna.',
      ],
      [
        'UU No. 3 Tahun 2002',
        'Pertahanan Negara: menganut sistem pertahanan semesta (**Sishankamrata**) yang melibatkan seluruh warga negara, wilayah, dan sumber daya nasional secara dini, terpadu, terarah, dan berlanjut. Terdiri dari **Komponen Utama** (TNI), **Komponen Cadangan**, dan **Komponen Pendukung**.',
        'TNI = pertahanan negara (ancaman militer & bersenjata); Polri = keamanan & ketertiban masyarakat (harkamtibmas & penegakan hukum).',
      ],
      [
        'UU No. 23 Tahun 2019',
        'Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (PSDN): mengatur Bela Negara (Pasal 6–7: pendidikan kewarganegaraan, pelatihan dasar kemiliteran wajib, pengabdian prajurit TNI, pengabdian sesuai profesi), pembentukan **Komcad** (sukarela, usia 18–35 tahun, masa latsarmil 3 bulan), Komduk, serta mobilisasi/demobilisasi.',
        'Jebakan: keikutsertaan dalam Komcad bersifat **sukarela** (bukan wajib militer bagi seluruh rakyat), sedangkan Bela Negara adalah hak sekaligus kewajiban seluruh WNI.',
      ],
      [
        'UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001',
        'Pemberantasan Tindak Pidana Korupsi (Tipikor): mengelompokkan **30 bentuk tindak pidana korupsi** menjadi **7 kategori utama** (kerugian keuangan negara, suap-menyuap, penggelapan dalam jabatan, pemerasan, perbuatan curang, benturan kepentingan dalam pengadaan, dan gratifikasi).',
        'Gratifikasi (Pasal 12B) dianggap suap bila berhubungan dengan jabatan dan berlawanan dengan kewajiban, KECUALI penerima melapor ke KPK paling lambat **30 hari kerja** sejak diterima!',
      ],
      [
        'UU No. 23 Tahun 2014',
        'Pemerintahan Daerah: membagi urusan pemerintahan menjadi **Absolut** (6 urusan mutlak pusat: Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter & fiskal nasional, Agama), **Konkuren** (Wajib Pelayanan Dasar, Wajib Non-Dasar, dan Pilihan), dan **Pemerintahan Umum** (kewenangan Presiden di daerah).',
        'Jebakan hafalan 6 Urusan Absolut: jembatan keledai **PO-PER-KA-YUS-MON-A** (Politik LN, Pertahanan, Keamanan, Yustisi, Moneter/Fiskal, Agama). Pendidikan & Kesehatan masuk Urusan Konkuren Wajib Pelayanan Dasar!',
      ],
      [
        'UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022',
        'Pembentukan Peraturan Perundang-undangan: **Pasal 2** menegaskan Pancasila sebagai sumber segala sumber hukum negara. **Pasal 7 ayat (1)** menetapkan hierarki: (1) UUD NRI 1945, (2) Ketetapan MPR, (3) UU / Perppu, (4) Peraturan Pemerintah (PP), (5) Peraturan Presiden (Perpres), (6) Perda Provinsi, (7) Perda Kabupaten/Kota.',
        'Asas *Lex Superior Derogat Legi Inferiori* (peraturan lebih tinggi mengalahkan yang lebih rendah). Perpres sejajar? Tidak—Perpres di atas Perda Provinsi!',
      ],
    ],
    tips: [
      'Bedakan Suap vs Gratifikasi vs Pemerasan: **Suap** = ada kesepakatan transaksional (*meeting of minds*) aktif-pasif; **Pemerasan** = pejabat memaksa/mengancam meminta sesuatu; **Gratifikasi** = pemberian luas tanpa kesepakatan awal (tapi wajib lapor 30 hari kerja ke KPK).',
      'Pada hierarki UU No. 12/2011, peraturan setingkat menteri (Permen), Peraturan KPU, Peraturan BI, dll. diakui kekuatan hukumnya (Pasal 8) sepanjang diperintahkan peraturan lebih tinggi atau berdasarkan kewenangan.',
    ],
  },

  // =========================================================================
  // 10. TWK — MATRIKS PASAL KUNCI UUD 1945 (PASAL 1–37)
  // =========================================================================
  {
    id: 'pasal-kunci-uud1945',
    category: 'TWK',
    title: 'Matriks Lengkap Pasal Kunci UUD 1945 (Pasal 1–37 + Aturan Tambahan)',
    subtitle:
      'Cakupan menyeluruh seluruh bab dan pasal Batang Tubuh UUD NRI Tahun 1945 hasil Amandemen I–IV untuk penguasaan soal ketatanegaraan.',
    badge: 'Pasal 1–37',
    moduleIds: ['TWK-05', 'TWK-03', 'TWK-06', 'TWK-07'],
    headers: ['Pasal / Bab', 'Pokok Pengaturan & Ayat Kunci', 'Status Amandemen'],
    recallColumnIndices: [1],
    rows: [
      ['Pasal 1 (Ayat 1–3)', '(1) Negara kesatuan berbentuk Republik; (2) Kedaulatan di tangan rakyat & dilaksanakan menurut UUD; (3) Negara hukum (*rechtstaat*).', 'Ayat 2 (III), Ayat 3 (III)'],
      ['Pasal 2–3', 'MPR: terdiri dari anggota DPR + DPD; bersidang sedikitnya 1x dalam 5 tahun di ibu kota; wewenang: mengubah & menetapkan UUD, melantik Presiden/Wapres, memberhentikan Presiden/Wapres menurut UUD.', 'Pasal 2 (IV), Pasal 3 (III)'],
      ['Pasal 4–5', 'Presiden memegang kekuasaan pemerintahan menurut UUD, dibantu 1 Wapres; berhak mengajukan RUU kepada DPR dan menetapkan PP untuk menjalankan UU.', 'Pasal 5 (I)'],
      ['Pasal 6 & 6A', 'Syarat calon Presiden/Wapres (WNI sejak lahir, tidak pernah menerima kewarganegaraan lain karena kehendaknya sendiri); **6A**: dipilih langsung dalam 1 pasangan oleh rakyat; syarat menang $>50\\%$ total suara & $\\ge 20\\%$ di $>\\frac{1}{2}$ jumlah provinsi.', 'Pasal 6 (III), 6A (III & IV)'],
      ['Pasal 7 & 7A–7C', '**7**: Masa jabatan 5 tahun & sesudahnya dapat dipilih kembali hanya untuk **1 kali masa jabatan**; **7A–7B**: Pemakzulan (DPR usul $\\to$ MK putus $\\le 90$ hari $\\to$ MPR sidang $\\le 30$ hari); **7C**: Presiden TIDAK dapat membekukan/membubarkan DPR.', '7 (I), 7A–7C (III)'],
      ['Pasal 8–9', '**8**: Pengisian kekosongan Presiden/Wapres (jika keduanya berhalangan tetap: Menlu, Mendagri, Menhan bersama-sama pelaksana tugas hingga MPR memilih $\\le 30$ hari); **9**: Sumpah/janji Presiden & Wapres.', '8 (III & IV), 9 (I)'],
      ['Pasal 10–12', '**10**: Presiden pemegang kekuasaan tertinggi atas AD, AL, AU; **11**: Menyatakan perang, damai, & perjanjian internasional dengan persetujuan DPR; **12**: Menyatakan keadaan bahaya.', '11 (III)'],
      ['Pasal 13–15', '**13**: Mengangkat & menerima duta/konsul (dengan **pertimbangan DPR**); **14**: Grasi & rehabilitasi (pertimbangan **MA**); Amnesti & abolisi (pertimbangan **DPR**); **15**: Gelar, tanda jasa, kehormatan.', '13–15 (I)'],
      ['Pasal 16–17', '**16**: Presiden membentuk dewan pertimbangan (DPA dihapus); **17**: Menteri negara diangkat/diberhentikan Presiden; pembentukan/pengubahan/pembubaran kementerian diatur UU.', '16 (IV), 17 (I & III)'],
      ['Pasal 18, 18A, 18B', 'Pemerintahan Daerah: NKRI dibagi atas provinsi & kab/kota; otonomi seluas-luasnya kecuali urusan pemerintah pusat; mengakui satuan pemda bersifat khusus/istimewa & kesatuan masyarakat hukum adat.', 'II'],
      ['Pasal 19–22B', 'DPR: dipilih lewat pemilu, bersidang min. 1x setahun; **20**: Pemegang kekuasaan membentuk UU; RUU disetujui bersama namun tidak disahkan Presiden $\\le 30$ hari sah jadi UU; **20A**: Fungsi legislasi, anggaran, pengawasan + hak interpelasi, angket, menyatakan pendapat; **22**: Perppu (hal ihwal kegentingan memaksa); **22A–22B**: Tata cara pembentukan UU & pemberhentian anggota DPR.', '19–21 (I & II), 22A–22B (II)'],
      ['Pasal 22C–22D', 'DPD: dipilih dari setiap provinsi (jumlah sama, total $\\le \\frac{1}{3}$ jumlah anggota DPR); berhak mengajukan & ikut membahas RUU terkait otda, pusat-daerah, pemekaran, SDA, perimbangan keuangan, serta memberi pertimbangan APBN/pajak/pendidikan/agama.', 'III'],
      ['Pasal 22E', 'Pemilihan Umum: Luber Jurdil setiap 5 tahun sekali untuk memilih DPR, DPD, Presiden/Wapres, dan DPRD; diselenggarakan oleh **KPU** yang bersifat nasional, tetap, dan mandiri.', 'III'],
      ['Pasal 23 & 23A–23G', '**23**: APBN ditetapkan tiap tahun dengan UU (jika DPR menolak RAPBN, pakai APBN tahun lalu); **23A**: Pajak & pungutan memaksa diatur UU; **23B**: Mata uang; **23C**: Keuangan negara; **23D**: Bank sentral independen; **23E–23G**: BPK memeriksa pengelolaan & tanggung jawab keuangan negara (hasil diserahkan ke DPR, DPD, DPRD).', '23–23D (III & IV), 23E–23G (III)'],
      ['Pasal 24 & 24A–24C', 'Kekuasaan Kehakiman: merdeka untuk menegakkan hukum & keadilan; dilakukan oleh **MA** (menguji peraturan di bawah UU terhadap UU, kasasi) & **MK** (menguji UU terhadap UUD, sengketa kewenangan lembaga negara, pembubaran parpol, sengketa hasil pemilu, putus pendapat DPR pemakzulan); **24B**: Komisi Yudisial (mengusulkan hakim agung, menjaga kehormatan hakim).', 'III & IV'],
      ['Pasal 25 & 25A', '**25**: Syarat menjadi dan diberhentikan sebagai hakim ditetapkan UU; **25A**: NKRI adalah sebuah negara kepulauan yang berciri Nusantara dengan wilayah yang batas-batas dan hak-haknya ditetapkan UU.', '25A (II)'],
      ['Pasal 26–27', '**26**: Warga negara (orang Indonesia asli & bangsa lain yang disahkan UU) & penduduk; **27(1)**: Persamaan di depan hukum & pemerintahan; **27(2)**: Hak pekerjaan & penghidupan layak; **27(3)**: Hak & kewajiban upaya pembelaan negara.', '26 (II), 27(3) (II)'],
      ['Pasal 28 & 28A–28J', '**28**: Kemerdekaan berserikat & berkumpul, mengeluarkan pikiran; **28A–28J**: Katalog HAM lengkap (hak hidup **28A**, keluarga **28B**, pengembangan diri **28C**, kepastian hukum & kesamaan **28D**, agama/ekspresi **28E**, informasi **28F**, rasa aman **28G**, kesehatan/lingkungan/jaminan sosial **28H**, hak non-derogable **28I(1)**, pembatasan HAM via UU **28J(2)**).', '28A–28J (II)'],
      ['Pasal 29', '(1) Negara berdasar atas Ketuhanan Yang Maha Esa; (2) Negara menjamin kemerdekaan tiap-tiap penduduk untuk memeluk agamanya masing-masing dan beribadat menurut agama dan kepercayaannya itu.', 'Tidak diamandemen'],
      ['Pasal 30', '(1) Hak & kewajiban warga negara dalam usaha pertahanan dan keamanan negara; (2) **Sishankamrata** (TNI & Polri kekuatan utama, rakyat kekuatan pendukung); (3) TNI mempertahankan, melindungi, memelihara keutuhan; (4) Polri menjaga kamtibmas & menegakkan hukum.', 'II'],
      ['Pasal 31–32', '**31**: Hak & wajib belajar pendidikan dasar dibiayai pemerintah, anggaran pendidikan minimal **20%** dari APBN & APBD, memajukan IPTEK; **32**: Negara memajukan kebudayaan nasional di tengah peradaban dunia & menghormati bahasa daerah.', 'IV'],
      ['Pasal 33–34', '**33**: Perekonomian disusun berdasar asas kekeluargaan, cabang produksi penting & bumi-air-kekayaan alam dikuasai negara untuk sebesar-besar kemakmuran rakyat; prinsip demokrasi ekonomi berkelanjutan; **34**: Fakir miskin & anak terlantar dipelihara negara, sistem jaminan sosial, fasilitas pelayanan kesehatan & umum.', 'IV'],
      ['Pasal 35–36C', '**35**: Bendera Merah Putih; **36**: Bahasa Indonesia; **36A**: Lambang Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika; **36B**: Lagu Kebangsaan Indonesia Raya; **36C**: Ketentuan lanjut diatur UU.', '36A–36C (II)'],
      ['Pasal 37 + Aturan Peralihan & Tambahan', '**37**: Perubahan UUD (usul min. $1/3$ anggota MPR, sidang dihadiri min. $2/3$, putusan disetujui min. $50\\% + 1$ seluruh anggota MPR; **khusus bentuk NKRI tidak dapat dilakukan perubahan**). Aturan Peralihan I–III & Aturan Tambahan I–II.', 'IV'],
    ],
    tips: [
      'Jembatan Keledai Pertimbangan Pasal 14: **MA** untuk **G**rasi & **R**ehabilitasi (`MA-GR`); **DPR** untuk **A**mnesti & **A**bolisi (`DPR-AA`).',
      'Pasal yang **TIDAK PERNAH DIAMANDEMEN** (selain Pembukaan): Pasal 4, 10, 12, 22, 25, 29, 35, dan 36.',
    ],
  },

  // =========================================================================
  // 11. TWK — RINCIAN 4 KALI AMANDEMEN UUD 1945 (1999–2002)
  // =========================================================================
  {
    id: 'amandemen-uud1945',
    category: 'TWK',
    title: 'Rincian 4 Kali Amandemen UUD 1945 (1999–2002)',
    subtitle:
      'Tanggal pengesahan tiap tahap oleh MPR, pasal yang diamandemen, serta pergeseran besar struktur ketatanegaraan Indonesia.',
    badge: 'Amandemen I–IV',
    moduleIds: ['TWK-05'],
    headers: ['Tahap & Tanggal Pengesahan', 'Pasal yang Diubah / Ditambah', 'Terobosan Ketatanegaraan Utama'],
    recallColumnIndices: [1, 2],
    rows: [
      [
        'Amandemen I (19 Oktober 1999)',
        '9 Pasal: **5(1), 7, 9, 13, 14, 15, 17(2)&(3), 20, 21**',
        'Mengakhiri kekuasaan absolut Presiden (*executive heavy*): membatasi masa jabatan Presiden maks. 2 periode (Pasal 7) dan menggeser kekuasaan membentuk UU dari Presiden ke **DPR** (Pasal 20).',
      ],
      [
        'Amandemen II (18 Agustus 2000)',
        '27 Pasal (dalam 7 Bab): **18, 18A, 18B, 19, 20(5), 20A, 22A, 22B, 25A, 26(2)&(3), 27(3), 28A–28J, 30, 36A, 36B, 36C**',
        'Memperkuat otonomi daerah, mengukuhkan **NKRI negara kepulauan (25A)**, memasukkan katalog lengkap **HAM (28A–28J)**, memisahkan peran TNI vs Polri (30), serta mengesahkan identitas negara (36A–C).',
      ],
      [
        'Amandemen III (9 November 2001)',
        '23 Pasal: **1(2)&(3), 3(1)(3)(4), 6(1)&(2), 6A, 7A, 7B, 7C, 8(1)&(2), 11(2)&(3), 17(4), 22C, 22D, 22E, 23, 23A, 23C, 23E–23G, 24(1)&(2), 24A, 24B, 24C**',
        'Menegaskan Indonesia negara hukum (1 ayat 3), mencabut status MPR sebagai lembaga tertinggi, menetapkan **Pilpres langsung (6A)**, mekanisme pemakzulan (7A–B), serta melahirkan **DPD, MK, KY, dan BPK** independen.',
      ],
      [
        'Amandemen IV (10 Agustus 2002)',
        '13 Pasal + Aturan Peralihan (I–III) & Aturan Tambahan (I–II): **2(1), 6A(4), 8(3), 11(1), 16, 23B, 23D, 24(3), 31, 32, 33, 34, 37**',
        'Menghapus **DPA** (Pasal 16), menetapkan pilpres putaran II (6A ayat 4), mewajibkan anggaran pendidikan **min. 20% (31)**, mengukuhkan Bank Sentral (23D), perekonomian & jaminan sosial (33–34), serta menghapus Penjelasan resmi UUD.',
      ],
    ],
    tips: [
      'Ringkasan Fokus Amandemen I–IV: **I = Presiden & DPR** (1999); **II = Daerah, HAM, TNI/Polri** (2000); **III = Lembaga Baru & Pilpres Langsung** (2001); **IV = Hapus DPA, Pendidikan 20%, Ekonomi & Aturan** (2002).',
      'Jumlah naskah setelah Amandemen IV: **21 Bab, 73 Pasal, 170 Ayat**, 3 Pasal Aturan Peralihan, dan 2 Pasal Aturan Tambahan (sebelumnya 16 Bab, 37 Pasal, 49 Ayat).',
    ],
  },

  // =========================================================================
  // 12. TWK — 45 BUTIR PENGAMALAN PANCASILA (TAP MPR NO. I/MPR/2003)
  // =========================================================================
  {
    id: 'butir-pancasila-45',
    category: 'TWK',
    title: '45 Butir Pengamalan Pancasila (Tap MPR No. I/MPR/2003)',
    subtitle:
      'Daftar lengkap seluruh 45 butir sila 1–5 beserta kata kunci pembeda untuk menjawab soal kasus implementasi Pancasila yang sering tumpang tindih.',
    badge: '45 Butir Lengkap',
    moduleIds: ['TWK-04'],
    headers: ['Sila (Jumlah Butir)', 'Daftar Butir Pengamalan Lengkap', 'Kata Kunci Pembeda Utama'],
    recallColumnIndices: [1],
    rows: [
      [
        'Sila 1: Ketuhanan Yang Maha Esa (7 Butir)',
        '1. Bangsa Indonesia menyatakan kepercayaannya dan ketakwaannya terhadap Tuhan YME. 2. Percaya & takwa sesuai agama/kepercayaan masing-masing menurut dasar kemanusiaan yang adil & beradab. 3. Mengembangkan sikap hormat-menghormati & bekerja sama antar-pemeluk agama/kepercayaan berbeda. 4. Membina kerukunan hidup di antara sesama umat beragama. 5. Agama & kepercayaan adalah masalah yang menyangkut hubungan pribadi manusia dengan Tuhan YME. 6. Mengembangkan sikap saling menghormati kebebasan menjalankan ibadah sesuai agama/kepercayaannya. 7. Tidak memaksakan suatu agama dan kepercayaan kepada orang lain.',
        '**Hubungan vertikal Tuhan, toleransi beribadah, kerukunan antarumat beragama, tidak memaksa agama.**',
      ],
      [
        'Sila 2: Kemanusiaan yang Adil dan Beradab (10 Butir)',
        '1. Mengakui & memperlakukan manusia sesuai harkat & martabatnya sebagai makhluk Tuhan YME. 2. Mengakui persamaan derajat, persamaan hak, & kewajiban asasi tiap manusia tanpa membedakan suku, keturunan, agama, jenis kelamin, kedudukan sosial, warna kulit, dsb. 3. Mengembangkan sikap saling mencintai sesama manusia. 4. Mengembangkan sikap saling tenggang rasa & tepa selira. 5. Mengembangkan sikap tidak semena-mena terhadap orang lain. 6. Menjunjung tinggi nilai-nilai kemanusiaan. 7. Gemar melakukan kegiatan kemanusiaan (baksos, donor darah, bencana). 8. Berani membela kebenaran dan keadilan. 9. Merasa dirinya sebagai bagian dari seluruh umat manusia. 10. Mengembangkan sikap hormat-menghormati & bekerja sama dengan bangsa lain.',
        '**HAM, kesetaraan derajat, anti-diskriminasi, empati/tepa selira, donasi/bantuan kemanusiaan, kerja sama antarbangsa.**',
      ],
      [
        'Sila 3: Persatuan Indonesia (7 Butir)',
        '1. Mampu menempatkan persatuan, kesatuan, serta kepentingan dan keselamatan bangsa & negara di atas kepentingan pribadi dan golongan. 2. Sanggup dan rela berkorban untuk kepentingan negara dan bangsa apabila diperlukan. 3. Mengembangkan rasa cinta kepada tanah air dan bangsa. 4. Mengembangkan rasa kebanggaan berkebangsaan dan bertanah air Indonesia. 5. Memelihara ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial. 6. Mengembangkan persatuan Indonesia atas dasar Bhinneka Tunggal Ika. 7. Memajukan pergaulan demi persatuan dan kesatuan bangsa.',
        '**Rela berkorban, cinta tanah air (beli produk lokal/UMKM), Bhinneka Tunggal Ika, kepentingan bangsa di atas pribadi/golongan, ketertiban dunia.**',
      ],
      [
        'Sila 4: Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan (10 Butir)',
        '1. Sebagai warga negara & warga masyarakat, tiap manusia Indonesia mempunyai kedudukan, hak, dan kewajiban yang sama. 2. Tidak boleh memaksakan kehendak kepada orang lain. 3. Mengutamakan musyawarah dalam mengambil keputusan untuk kepentingan bersama. 4. Musyawarah untuk mencapai mufakat diliputi semangat kekeluargaan. 5. Menghormati dan menjunjung tinggi setiap keputusan musyawarah. 6. Dengan iktikad baik & rasa tanggung jawab menerima & melaksanakan hasil keputusan musyawarah. 7. Di dalam musyawarah diutamakan kepentingan bersama di atas kepentingan pribadi/golongan. 8. Musyawarah dilakukan dengan akal sehat & sesuai hati nurani yang luhur. 9. Keputusan harus dapat dipertanggungjawabkan secara moral kepada Tuhan YME, menjunjung harkat martabat manusia, nilai kebenaran & keadilan, serta mengutamakan persatuan/kesatuan. 10. Memberikan kepercayaan kepada wakil-wakil yang dipercayai untuk melaksanakan permusyawaratan.',
        '**Musyawarah mufakat, pemilu/demokrasi, tidak memaksakan kehendak (pendapat), menerima & melaksanakan hasil rapat meski beda suara.**',
      ],
      [
        'Sila 5: Keadilan Sosial bagi Seluruh Rakyat Indonesia (11 Butir)',
        '1. Mengembangkan perbuatan luhur yang mencerminkan sikap & suasana kekeluargaan dan kegotongroyongan. 2. Mengembangkan sikap adil terhadap sesama. 3. Menjaga keseimbangan antara hak dan kewajiban. 4. Menghormati hak orang lain. 5. Suka memberi pertolongan kepada orang lain agar dapat berdiri sendiri (pemberdayaan). 6. Tidak menggunakan hak milik untuk usaha bersifat pemerasan terhadap orang lain. 7. Tidak menggunakan hak milik untuk hal-hal bersifat pemborosan & gaya hidup mewah (*hedonisme*). 8. Tidak menggunakan hak milik untuk hal-hal yang bertentangan dengan/merugikan kepentingan umum. 9. Suka bekerja keras. 10. Suka menghargai hasil karya orang lain yang bermanfaat bagi kemajuan & kesejahteraan bersama (anti-plagiat/apresiasi). 11. Suka melakukan kegiatan dalam rangka mewujudkan kemajuan yang merata & berkeadilan sosial.',
        '**Anti-hedonisme/pemborosan, kerja keras, menghargai karya orang lain, keseimbangan hak-kewajiban, tidak merugikan fasilitas umum, pemberdayaan ekonomi/gotong royong.**',
      ],
    ],
    tips: [
      'Jebakan Klasik Sila 2 vs Sila 5: Memberi bantuan korban bencana alam / empati kemanusiaan = **Sila 2**; Memberi pertolongan modal/pelatihan agar orang lain bisa **mandiri** atau mengantre tertib demi hak orang lain / tidak bergaya hidup mewah = **Sila 5**.',
      'Jebakan Klasik Sila 2 vs Sila 3: Bekerja sama dengan bangsa lain (kesetaraan antarumat manusia) = **Sila 2**; Memelihara ketertiban dunia (pasukan perdamaian Garuda) & bangga produk dalam negeri = **Sila 3**.',
    ],
  },

  // =========================================================================
  // 13. TWK — KRONOLOGI SEJARAH KEBANGSAAN INDONESIA
  // =========================================================================
  {
    id: 'kronologi-sejarah-kebangsaan',
    category: 'TWK',
    title: 'Kronologi Sejarah Kebangsaan Indonesia (1901–1998)',
    subtitle:
      'Tonggak pergerakan nasional, perumusan kemerdekaan, diplomasi mempertahankan kedaulatan, hingga era Reformasi.',
    badge: 'Sejarah Nasional',
    moduleIds: ['TWK-08', 'TWK-04', 'TWK-06'],
    headers: ['Tanggal / Periode', 'Peristiwa & Tokoh Kunci', 'Makna / Dampak Kebangsaan'],
    recallColumnIndices: [1, 2],
    rows: [
      ['1901', 'Politik Etis (Van Deventer — *Trias Van Deventer*)', 'Irigasi, Edukasi, Emigrasi/Transmigrasi; melahirkan kaum terpelajar bumiputera penggerak kesadaran nasional.'],
      ['20 Mei 1908', 'Berdirinya **Budi Utomo** (Dr. Soetomo, gagasan dr. Wahidin Sudirohusodo)', 'Organisasi modern pertama di Indonesia; diperingati sebagai **Hari Kebangkitan Nasional**.'],
      ['1911 / 1912', '**Sarekat Islam** (Samanhudi $\\to$ H.O.S. Tjokroaminoto) & **Indische Partij** (Tiga Serangkai: Douwes Dekker, Cipto Mangunkusumo, Suwardi Suryaningrat)', 'SI berbasis massa ekonomi-keagamaan; IP adalah partai politik pertama yang secara tegas menuntut **kemerdekaan Hindia Belanda**.'],
      ['1922 / 1925', '**Perhimpunan Indonesia** di Belanda (Moh. Hatta, Nazir Pamontjak) — *Manifesto Politik 1925*', 'Mempopulerkan istilah **"Indonesia"** di kancah internasional dan menanamkan asas non-kooperasi & kemandirian.'],
      ['28 Oktober 1928', '**Kongres Pemuda II — Sumpah Pemuda** (Ketua: Soegondo Djojopoespito; lagu *Indonesia Raya* oleh W.R. Supratman)', 'Ikrar satu tanah air, satu bangsa, satu bahasa persatuan Indonesia; melebur organisasi kedaerahan (*Jong Java*, *Jong Sumatranen Bond*, dll.).'],
      ['1 Maret – 7 Agustus 1945', '**BPUPKI** (*Dokuritsu Junbi Cosakai*, Ketua dr. Radjiman Wedyodiningrat): Sidang I (29 Mei–1 Juni) & Sidang II (10–17 Juli); **PPKI** dibentuk 7 Agustus (Ketua Ir. Soekarno)', 'Merumuskan dasar negara (Pancasila 1 Juni), Piagam Jakarta (22 Juni), serta rancangan UUD negara merdeka.'],
      ['16–18 Agustus 1945', 'Peristiwa Rengasdengklok (16 Ags), Proklamasi Kemerdekaan (17 Ags), & Sidang PPKI I (18 Ags)', 'Mengesahkan UUD 1945 & Pancasila final, memilih Soekarno-Hatta sebagai Presiden & Wapres, membentuk KNIP sementara.'],
      ['25 Maret 1947', '**Perjanjian Linggarjati** (Sutan Sjahrir vs Schermerhorn)', 'Belanda mengakui *de facto* wilayah RI atas **Jawa, Madura, dan Sumatra**; rencana negara serikat RIS.'],
      ['17 Januari 1948', '**Perjanjian Renville** (Amir Sjarifuddin vs Abdulkadir Widjojoatmodjo)', 'Wilayah RI menyempit hanya Yogyakarta & sebagian Jawa/Sumatra di balik **Garis Van Mook**; memicu Agresi Militer Belanda II & PDRI (Sjafruddin Prawiranegara di Bukittinggi).'],
      ['7 Mei 1949', '**Perjanjian Roem–Royen** (Moh. Roem vs Herman van Royen)', 'Penghentian tembak-menembak, pengembalian pemerintahan RI ke Yogyakarta, dan kesepakatan menggelar KMB.'],
      ['2 Nov – 27 Des 1949', '**Konferensi Meja Bundar (KMB)** di Den Haag & Penyerahan Kedaulatan', 'Belanda mengakui kedaulatan **RIS** secara penuh kecuali **Irian Barat** yang ditunda 1 tahun; Indonesia kembali ke NKRI pada 17 Agustus 1950.'],
      ['13 Desember 1957', '**Deklarasi Djuanda** (PM Djuanda Kartawidjaja)', 'Menetapkan laut di antara pulau-pulau Indonesia sebagai perairan pedalaman pemersatu (asas Negara Kepulauan), diakui dunia lewat **UNCLOS 1982**.'],
      ['5 Juli 1959', '**Dekrit Presiden 5 Juli 1959**', 'Membubarkan Konstituante, memberlakukan kembali **UUD 1945**, dan tidak berlakunya UUDS 1950.'],
      ['1961–1966 & 1998', 'Trikora (1961, pembebasan Irian Barat), Supersemar (11 Maret 1966), hingga **Reformasi (21 Mei 1998)**', 'Era Reformasi mengakhiri Orde Baru dan melahirkan Amandemen UUD 1945, KPK, otonomi daerah, serta kebebasan pers & pemilu langsung.'],
    ],
    tips: [
      'Urutan 4 Perundingan Diplomasi 1947–1949: **LI-RE-RO-K** (**Li**nggarjati 1947 $\\to$ **Re**nville 1948 $\\to$ **Ro**em-Royen Mei 1949 $\\to$ **K**MB Nov 1949).',
      'Jangan tertukar: Pemerintah Darurat Republik Indonesia (**PDRI**) dibentuk pada 19 Desember 1948 di Bukittinggi oleh **Sjafruddin Prawiranegara** setelah Agresi Militer II menangkap Soekarno-Hatta.',
    ],
  },

  // =========================================================================
  // 14. TKP — REGULASI ASN, BERAKHLAK, PELAYANAN PUBLIK, PDP, DISIPLIN & SKB 11 K/L
  // =========================================================================
  {
    id: 'regulasi-asn-tkp',
    category: 'TKP',
    title: 'Katalog Regulasi ASN, BerAKHLAK, PDP, Disiplin PNS & SKB Radikalisme',
    subtitle:
      'Landasan normatif TKP terbaru yang menjadi patokan resmi penyusunan skenario dilema birokrasi dan skor tertinggi (Skor 5).',
    badge: 'Landasan Hukum ASN',
    moduleIds: ['TKP-01', 'TKP-02', 'TKP-03', 'TKP-04', 'TKP-05', 'TKP-06'],
    headers: ['Regulasi / Kerangka', 'Poin Inti & Ketentuan Teknis', 'Implikasi Pilihan Skor 5 di TKP'],
    recallColumnIndices: [1],
    rows: [
      [
        'UU No. 20 Tahun 2023 (UU ASN)',
        'Menggantikan UU No. 5/2014. Pegawai ASN terdiri dari **PNS & PPPK** dengan hak & kewajiban setara berbasis **Sistem Merit**. Menegaskan netralitas ASN dari politik praktis, transformasi digital manajemen ASN, pengembangan kompetensi berkelanjutan (*learning organization*), dan nilai dasar **BerAKHLAK**.',
        'Selalu pilih opsi yang menjunjung **profesionalitas, netralitas, sistem merit, dan peningkatan kompetensi** tanpa diskriminasi status PNS/PPPK.',
      ],
      [
        'Core Values ASN **BerAKHLAK**',
        '**Ber**orientasi Pelayanan, **A**kuntabel, **K**ompeten, **H**armonis, **L**oyal, **A**daptif, **K**olaboratif. *Employer Branding*: **"Bangga Melayani Bangsa"**.',
        'Jadikan 7 kata kunci BerAKHLAK sebagai kompas saat memilih tindakan: melayani prima, jujur transparan, mau belajar, menghargai perbedaan, setia Pancasila/NKRI, inovatif teknologi, dan sinergis lintas tim.',
      ],
      [
        'UU No. 25 Tahun 2009 (Pelayanan Publik)',
        'Mengatur **12 asas pelayanan publik** (kepentingan umum, kepastian hukum, kesamaan hak, keseimbangan hak & kewajiban, keprofesionalan, partisipatif, persamaan perlakuan/tidak diskriminatif, keterbukaan, akuntabilitas, fasilitas & perlakuan khusus kelompok rentan, ketepatan waktu, kecepatan/kemudahan/keterjangkauan). Wajib ada **Standar Pelayanan** & **Maklumat Pelayanan**.',
        'Prioritaskan kelompok rentan (lansia, disabilitas, ibu hamil) sesuai SOP, selesaikan keluhan masyarakat hingga tuntas secara sopan, dan tolak pungli/jalur cepat ilegal.',
      ],
      [
        'UU No. 27 Tahun 2022 (Pelindungan Data Pribadi / PDP)',
        'Memisahkan **Data Pribadi Umum** (nama, jenis kelamin, kewarganegaraan, agama, status perkawinan) dan **Data Pribadi Spesifik** (kesehatan, biometrik, genetika, catatan kejahatan, data anak, keuangan pribadi). Pemrosesan wajib atas **persetujuan sah eksplisit**, prinsip minimalisasi, akurasi, kerahasiaan, dan pemberitahuan kebocoran maks. $3 \\times 24$ jam.',
        'Pada soal TIK (`TKP-04`), jangan pernah membagikan data warga/dokumen internal melalui kanal tidak aman atau akun pribadi; wajib jaga enkripsi, otorisasi akses, dan privasi.',
      ],
      [
        'PP No. 94 Tahun 2021 (Disiplin PNS)',
        'Tingkat hukuman disiplin: **Ringan** (teguran lisan, tertulis, pernyataan tidak puas); **Sedang** (pemotongan tukin $25\\%$ selama 6, 9, atau 12 bulan); **Berat** (penurunan jabatan setingkat 12 bulan, pembebasan dari jabatan menjadi pelaksana 12 bulan, pemberhentian dengan hormat tidak atas permintaan sendiri). Bolos kerja kumulatif: **3 hari** (teguran lisan), **4–6 hari** (tertulis), **7–10 hari** (tidak puas), **11–20 hari** (sedang), **28 hari kumulatif / 10 hari kerja berturut-turut** tanpa alasan $\\to$ **pemberhentian**!',
        'Menolak titip absen, menjaga jam kerja, menolak gratifikasi/konflik kepentingan, serta menaati atasan yang sah selama tidak melanggar hukum.',
      ],
      [
        'SKB 11 Kementerian/Lembaga (Penanganan Radikalisme ASN)',
        'Ditandatangani 11 K/L (2019) untuk menangani paham intoleransi & radikalisme di lingkungan ASN. Melarang ASN menyebarkan ujaran kebencian terhadap Pancasila/UUD 1945/NKRI/Bhinneka, konten hoaks/provokasi SARA di medsos, atau bergabung dalam organisasi terlarang. Pelaporan dapat melalui atasan berwenang / portal **aduanasn.id**.',
        'Jika rekan menyebarkan konten intoleran/radikal: **tabayyun/verifikasi & edukasi persuasif** terlebih dahulu dengan tetap menjaga keharmonisan, namun jika terindikasi terorganisir/membahayakan, **laporkan berjenjang lewat mekanisme resmi** (bukan main hakim sendiri atau diam saja!).',
      ],
    ],
    tips: [
      'Pada semua soal TKP, aturan emasnya: **Jangan pernah menabrak SOP demi "cepat" atau "kasihan"**, tetapi berikan solusi alternatif yang tetap **memudahkan warga/rekan secara legal dan proaktif**.',
    ],
  },

  // =========================================================================
  // 15. TKP — KAMUS SKOR 5 VS JEBAKAN SKOR 4 PER ASPEK TKP
  // =========================================================================
  {
    id: 'kamus-skor5-vs-skor4-tkp',
    category: 'TKP',
    title: 'Kamus Skor 5 vs Jebakan Skor 4 pada 6 Aspek TKP',
    subtitle:
      'Cara membedakan opsi bernilai sempurna (Skor 5) dari opsi yang tampak baik namun hanya bernilai 4 di seluruh sub-materi TKP.',
    badge: 'Kalibrasi Skor 5',
    moduleIds: ['TKP-01', 'TKP-02', 'TKP-03', 'TKP-04', 'TKP-05', 'TKP-06'],
    headers: ['Aspek TKP', 'Pola Jawaban SKOR 5 (Optimal & Tuntas)', 'Jebakan SKOR 4 (Tampak Baik tapi Kurang Lengkap)'],
    recallColumnIndices: [1, 2],
    rows: [
      [
        '1. Pelayanan Publik (`TKP-01`)',
        'Mendengarkan keluhan dengan empati, **langsung membantu/memberi solusi konkret** sesuai SOP hingga tuntas, atau menyediakan fasilitas/jalur khusus kelompok rentan secara tertib.',
        'Bersikap ramah dan meminta maaf saja lalu mengarahkan pemohon membaca papan pengumuman / melempar ke loket lain tanpa memastikan masalahnya tertangani.',
      ],
      [
        '2. Jejaring Kerja (`TKP-02`)',
        'Membuka komunikasi aktif lintas unit, **mendiskusikan perbedaan secara konstruktif**, menyelaraskan peran, dan mendahulukan keberhasilan target tim bersama.',
        'Menghindari konflik dengan diam/mengalah pasif atau bekerja sendirian menyelesaikan bagian orang lain tanpa komunikasi agar cepat selesai.',
      ],
      [
        '3. Sosial Budaya (`TKP-03`)',
        'Menghargai dan **berpartisipasi aktif secara proporsional** dalam adaptasi adat/budaya lokal, memediasi gesekan secara inklusif tanpa mengorbankan prinsip netralitas ASN.',
        'Menghormati keberagaman secara pasif (sekadar tidak mengganggu) tetapi menjaga jarak atau enggan membaur dengan lingkungan baru.',
      ],
      [
        '4. TIK & Digitalisasi (`TKP-04`)',
        'Mengadopsi sistem digital baru, **mempelajarinya cepat sekaligus membimbing rekan yang gagap teknologi**, serta menerapkan keamanan & kerahasiaan data (PDP).',
        'Menggunakan sistem digital hanya untuk pekerjaan pribadi dan menyuruh rekan yang kesulitan untuk membaca buku panduan sendiri atau meminta bantuan tim IT terus-menerus.',
      ],
      [
        '5. Profesionalisme (`TKP-05`)',
        'Menjaga **integritas & tanggung jawab utama** di bawah tekanan/tenggat waktu, menyusun skala prioritas kerja, menolak gratifikasi/intervensi dengan tegas namun santun.',
        'Mengeluhkan beban kerja terlebih dahulu baru mengerjakan, atau menunda tugas utama demi membantu hal sekunder yang kurang mendesak.',
      ],
      [
        '6. Anti Radikalisme (`TKP-06`)',
        'Proaktif **verifikasi fakta (saring sebelum sharing)**, memberi pemahaman moderat/berbasis Pancasila secara dialogis, serta **melaporkan indikasi ancaman serius ke jalur resmi/atasan**.',
        'Langsung keluar dari grup tanpa meluruskan hoaks/provokasi atau hanya menghapus pesan tanpa melakukan edukasi maupun pelaporan saat ada indikasi bahaya nyata.',
      ],
    ],
    tips: [
      'Formula Cepat Kalibrasi TKP: **Skor 5 = Proaktif + Solusi Tuntas + Sesuai SOP + Merangkul/Memberdayakan Orang Lain**. Jika opsi hanya pasif ("diam/menunggu"), menghakimi ("memarahi"), atau melempar tanggung jawab secara halus ("suruh baca sendiri"), skornya turun ke 4 atau 3.',
    ],
  },
];

export function getCheatSheetSectionsForModule(moduleId: string): CheatSheetSection[] {
  const normalized = moduleId.toUpperCase();
  return CHEAT_SHEET_SECTIONS.filter((sec) =>
    sec.moduleIds.some((id) => id.toUpperCase() === normalized)
  );
}

export function getPrimaryCheatSheetAnchor(moduleId: string): string | null {
  const matches = getCheatSheetSectionsForModule(moduleId);
  return matches.length > 0 ? matches[0].id : null;
}
