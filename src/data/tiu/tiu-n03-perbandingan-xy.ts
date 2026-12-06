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
    "type": "summary",
    "title": "Bagian 1: Mengenal Masalah Perbandingan X vs Y dan Kecukupan Data dari Nol",
    "content": "Dalam kehidupan sehari-hari, kita sering membandingkan dua nilai dan menilai kecukupan informasi sebelum mengambil keputusan. Sebagai contoh, saat berbelanja di toko, kamu ingin tahu apakah harga dua buku tulis lebih mahal daripada harga tiga pensil, atau apakah petunjuk harga satu barang sudah cukup untuk menebak total belanjaanmu. Pada ujian TIU SKD CPNS, kemampuan membandingkan dua besaran dan memeriksa kelengkapan petunjuk itulah yang diuji secara matematis.\n\nSecara khusus, modul ini membahas dua bentuk soal utama yang sering keluar. Bentuk pertama adalah **Perbandingan Kuantitatif ($X$ vs $Y$)**, yaitu soal yang meminta kamu menentukan apakah nilai $X$ lebih besar, lebih kecil, sama dengan, atau tidak bisa dipastikan hubungannya terhadap nilai $Y$. Bentuk kedua adalah **Kecukupan Data** (dalam bahasa Inggris disebut *Data Sufficiency*), yaitu soal yang tidak selalu menuntut kamu menghitung hasil akhir sampai tuntas, melainkan menguji apakah dua informasi tambahan yang diberikan sudah cukup untuk menjawab pertanyaan dengan satu jawaban pasti.\n\nUntuk mengerjakan kedua bentuk soal tersebut dari nol, kamu perlu mengenal empat komponen dasar yang selalu muncul. Komponen tersebut adalah **angka pasti** (bilangan tetap seperti $5$ atau $12$), **huruf peubah atau variabel** (huruf seperti $x$, $y$, $p$, atau $m$ yang mewakili suatu angka yang belum diketahui), **syarat batas** (aturan pembatas nilai huruf, misalnya harus positif atau bilangan bulat), serta **tanda hubung** seperti tanda sama dengan ($=$) yang dibaca \"sama dengan\" dan tanda tidak sama dengan ($\\neq$) yang dibaca \"tidak sama dengan\" (contohnya $c \\neq 0$ berarti nilai $c$ bukan nol).",
    "keyPoints": [
      "Soal Perbandingan $X$ vs $Y$ meminta penentuan hubungan pasti antara nilai kelompok $X$ dan nilai kelompok $Y$.",
      "Soal Kecukupan Data menguji apakah pernyataan (1) dan (2) mampu menghasilkan tepat satu jawaban pasti, bukan menebak-nebak angka secara acak.",
      "Huruf peubah (variabel) seperti $x$, $y$, $m$, atau $p$ adalah wadah kosong yang nilainya harus mengikuti syarat yang tertulis di soal.",
      "Simbol $=$ (dua garis mendatar sejajar) berarti nilainya persis setara, sedangkan $\\neq$ (tanda sama dengan yang dicoret miring) dibaca \"tidak sama dengan\", contohnya $4 \\neq 5$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Kamus Simbol Perbandingan, Pangkat, Akar, Nilai Mutlak, dan Persen",
    "content": "Banyak peserta gagal menjawab soal perbandingan bukan karena salah berhitung, melainkan karena keliru membaca simbol matematika. Jika kamu belum terbiasa dengan tanda matematika, bayangkan setiap simbol sebagai singkatan dari satu kalimat bahasa Indonesia yang utuh. Membaca simbol menjadi kalimat sehari-hari akan membuat otakmu langsung paham maksud syarat soal tanpa merasa terintimidasi.\n\nPertama, kenali empat tanda pertidaksamaan. Tanda $>$ berbentuk ujung runcing menghadap ke kanan dan mulut terbuka di sebelah kiri, artinya nilai di kiri **lebih besar dari** nilai di kanan (contoh: $x > 2$ dibaca \"nilai $x$ lebih besar dari $2$\", seperti umur lebih dari $2$ tahun). Sebaliknya, tanda $<$ berbentuk ujung runcing menghadap ke kiri, artinya nilai di kiri **lebih kecil dari** nilai di kanan (contoh: $x < 0$ dibaca \"nilai $x$ lebih kecil dari $0$\", artinya negatif). Jika ada garis datar di bawahnya, yaitu $\\geq$ dan $\\leq$, maka angka batasnya ikut terbawa: $\\geq$ dibaca **lebih besar dari atau sama dengan** (minimal sebesar angka itu), sedangkan $\\leq$ dibaca **lebih kecil dari atau sama dengan** (maksimal sebesar angka itu).\n\nKedua, kenali simbol operasi cepat yang sering muncul di soal $X$ vs $Y$. Simbol pangkat dua seperti $x^2$ (angka $2$ kecil di kanan atas) dibaca \"$x$ kuadrat\", artinya $x$ dikalikan dengan dirinya sendiri ($x \\times x$, contoh $5^2 = 5 \\times 5 = 25$). Simbol pangkat tiga seperti $x^3$ dibaca \"$x$ pangkat tiga\" atau \"$x$ kubik\", artinya perkalian berulang tiga kali ($x \\times x \\times x$). Simbol $\\sqrt{x}$ berbentuk huruf $V$ berekor panjang di atas dibaca \"akar kuadrat dari $x$\", yang menanyakan bilangan positif berapa yang jika dikuadratkan menjadi $x$ (contoh $\\sqrt{36} = 6$ karena $6 \\times 6 = 36$). Simbol $|x|$ berupa dua garis tegak mengapit huruf dibaca \"nilai mutlak dari $x$\", artinya jarak angka ke nol sehingga hasilnya selalu positif atau nol (contoh $|-6| = 6$). Terakhir, simbol $\\%$ (dua lingkaran kecil dipisah garis miring) dibaca \"persen\", yang artinya \"per seratus\" (contoh $50\\% = \\frac{50}{100}$).",
    "keyPoints": [
      "Simbol $>$ dibaca \"lebih besar dari\" (angka di kiri lebih banyak), contoh $10 > 7$; simbol $<$ dibaca \"lebih kecil dari\", contoh $-3 < 2$.",
      "Simbol $\\geq$ dibaca \"lebih besar dari atau sama dengan\" (contoh $m \\geq 5$ berarti $m$ boleh $5, 6, 7$, dst.); simbol $\\leq$ dibaca \"lebih kecil dari atau sama dengan\" (contoh $k \\leq 3$ berarti $k$ boleh $3, 2, 1$, dst.).",
      "Simbol $x^2$ artinya $x \\times x$, simbol $x^3$ artinya $x \\times x \\times x$, dan simbol $\\sqrt{x}$ mencari bilangan non-negatif yang jika dikuadratkan hasilnya $x$.",
      "Simbol $|x|$ (nilai mutlak) selalu mengubah bilangan negatif menjadi positif, misalnya $|-9| = 9$, dan simbol $\\%$ berarti dibagi $100$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Aturan Dasar Pertidaksamaan dan Metode Selisih (X - Y)",
    "content": "Saat mengerjakan soal perbandingan $X$ vs $Y$ yang berbentuk aljabar seperti $4m - 3$ dan $3m - 1$, kamu sering kali tidak perlu menebak satu per satu nilai hurufnya. Ada aturan dasar pertidaksamaan yang berlaku tetap untuk semua bilangan nyata. Prinsipnya mirip timbangan dua lengan: jika kedua sisi timbangan ditambah atau dikurangi beban yang sama, sisi yang awalnya lebih berat akan tetap lebih berat.\n\nAturan pertama adalah penjumlahan, pengurangan, dan pengalian atau pembagian dengan **bilangan positif**. Jika kamu menambah kedua sisi dengan angka yang sama, mengurangi dengan angka yang sama, atau mengalikan dan membagi kedua sisi dengan bilangan positif (misalnya dikali $c^2$ saat $c \\neq 0$, karena hasil kuadrat bilangan bukan nol pasti positif), maka **arah tanda pertidaksamaan tetap sama**. Namun, aturan berbalik terjadi saat kamu mengalikan atau membagi kedua sisi dengan **bilangan negatif** (misalnya $r < 0$): arah tanda pertidaksamaan **wajib dibalik** dari $<$ menjadi $>$, atau sebaliknya. Mengapa demikian? Ambil contoh nyata: $2 < 5$ itu benar, tetapi jika keduanya dikali $-1$, hasilnya menjadi $-2$ dan $-5$, padahal di garis bilangan posisi $-2$ lebih besar dari $-5$ ($-2 > -5$).\n\nSelain mengolah kedua ruas, cara paling aman untuk membandingkan $X$ dan $Y$ yang memuat huruf yang sama adalah **Metode Selisih ($X - Y$)**. Caranya, kurangkan bentuk $X$ dengan bentuk $Y$, lalu cek tandanya berdasarkan syarat soal. Jika hasil $X - Y$ pasti lebih besar dari nol ($> 0$), maka pasti $X > Y$. Jika hasil $X - Y$ pasti lebih kecil dari nol ($< 0$), maka pasti $X < Y$. Jika hasilnya nol ($= 0$), maka $X = Y$.",
    "keyPoints": [
      "Operasi tambah ($+$) dan kurang ($-$) dengan bilangan apa pun di kedua ruas tidak pernah membalik tanda pertidaksamaan.",
      "Operasi kali ($\\times$) dan bagi ($\\div$) dengan bilangan positif ($> 0$) mempertahankan tanda; operasi kali/bagi dengan bilangan negatif ($< 0$) membalik arah tanda ($<$ menjadi $>$, dan $>$ menjadi $<$).",
      "Jika sebuah huruf dikuadratkan dengan syarat bukan nol ($c \\neq 0$), maka $c^2$ pasti positif ($c^2 > 0$), sehingga mengalikan pertidaksamaan dengan $c^2$ tidak mengubah arah tanda.",
      "Metode Selisih: hitung $X - Y$. Jika hasilnya positif ($> 0$) maka $X > Y$; jika negatif ($< 0$) maka $X < Y$; jika bisa positif dan bisa negatif maka jawabannya E (tidak pasti)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Teknik Memilih Angka Uji Saat Batasan Variabel Masih Longgar",
    "content": "Tidak semua soal $X$ vs $Y$ bisa disederhanakan hanya dengan menghitung selisih $X - Y$, terutama jika soal membandingkan pangkat yang berbeda seperti $x^3$ dengan $x^2$, atau jika syarat variabelnya sangat longgar. Dalam kondisi seperti itu, senjata paling cepat dan akurat adalah **Teknik Uji Angka**. Bayangkan kamu menjadi detektif yang mencoba mencari apakah ada dua angka berbeda yang memberi kesimpulan berbeda.\n\nMengapa banyak peserta terjebak saat menguji angka? Karena mereka hanya memasukkan satu atau dua angka bulat positif yang nyaman seperti $x = 2$ dan $x = 3$. Padahal, dunia bilangan terbagi menjadi beberapa wilayah yang perilakunya berbeda jauh: bilangan negatif besar ($-2$), pecahan negatif ($-0{,}5$), angka nol ($0$), pecahan di antara nol dan satu ($0{,}5$), angka satu ($1$), dan bilangan di atas satu ($2$). Jika syarat soal tidak membatasi nilai $x$ (berlaku untuk semua bilangan nyata), atau hanya menyebut \"$x > 0$\" atau \"$x$ bilangan bulat\", kamu wajib menguji titik-titik kritis dari wilayah yang diizinkan oleh syarat soal.\n\nAturan pengambilan keputusannya sangat tegas dan sederhana. Begitu kamu menemukan **dua angka uji yang menghasilkan hubungan berlawanan**—misalnya pada angka pertama $X > Y$, tetapi pada angka kedua $X < Y$ atau $X = Y$—kamu boleh langsung berhenti menghitung dan memilih opsi **E (Hubungan $X$ dan $Y$ tidak pasti)**. Sebaliknya, jika syarat soal cukup ketat dan semua titik perwakilan di zona tersebut konsisten memberi arah yang sama, barulah kamu memilih jawaban pasti.",
    "keyPoints": [
      "Jika tidak ada batasan nilai $x$ (semua bilangan nyata), uji perwakilan dari semua wilayah: $x = -2$, $x = -0{,}5$, $x = 0$, $x = 0{,}5$, $x = 1$, dan $x = 2$.",
      "Jika syarat hanya menyebut $x > 0$ (positif), jangan hanya uji $x = 2$; wajib uji juga bilangan pecahan $x = 0{,}5$ (atau $0{,}1$) dan batas $x = 1$.",
      "Jika syarat menyebut $x$ adalah bilangan bulat (boleh negatif, nol, atau positif), uji titik kritis $x = -1$, $x = 0$, $x = 1$, dan $x = 2$.",
      "Satu saja ketidakkonsistenan hasil antar-angka uji (misalnya sekali $X > Y$ dan sekali $X = Y$) sudah cukup membuktikan bahwa hubungan $X$ dan $Y$ tidak pasti (opsi E)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Perilaku Khusus Zona Pecahan (0 < x < 1) Melawan Zona Di Atas Satu (x > 1) dan Negatif (x < 0)",
    "content": "Dalam kehidupan sehari-hari, kita terbiasa menganggap bahwa mengalikan atau memangkatkan suatu angka pasti membuatnya semakin besar. Anggapan ini hanya benar jika angka asalnya lebih besar dari $1$. Ketika berhadapan dengan bilangan pecahan di antara $0$ dan $1$—ditulis $0 < x < 1$ dan dibaca \"$x$ di antara nol dan satu\", seperti $0{,}5$ atau $\\frac{1}{4}$—aturan alam perkalian justru bekerja terbalik.\n\nMengapa demikian? Mengalikan suatu angka dengan setengah ($0{,}5$) sama artinya dengan memotong nilainya menjadi separuh. Jadi jika $x = 0{,}25$, maka $x^2 = 0{,}25 \\times 0{,}25 = 0{,}0625$ (semakin mengecil), dan $x^3 = 0{,}015625$ (jauh lebih kecil lagi). Sebaliknya, mengambil akar kuadrat di zona ini justru memperbesar nilainya: $\\sqrt{0{,}25} = 0{,}5$, karena $0{,}5 \\times 0{,}5 = 0{,}25$. Oleh karena itu, pada wilayah $0 < x < 1$, berlaku urutan tetap dari terkecil ke terbesar: $x^3 < x^2 < x < \\sqrt{x} < 1$.\n\nBandingkan dengan wilayah bilangan di atas satu ($x > 1$), misalnya $x = 4$. Di sini urutan normal berlaku: $\\sqrt{x} < x < x^2 < x^3$ (contoh: $\\sqrt{4} = 2 < 4 < 16 < 64$). Sementara itu, pada wilayah bilangan negatif ($x < 0$), ada satu jebakan akar kuadrat yang sangat terkenal di soal CPNS: nilai $\\sqrt{x^2}$ **bukan** $x$, melainkan $|x|$ (nilai mutlak $x$). Contohnya, jika $x = -5$, maka $x^2 = 25$ dan $\\sqrt{25} = 5$ (bernilai positif), sedangkan $x = -5$ (bernilai negatif), sehingga $\\sqrt{x^2}$ pasti lebih besar dari $x$.",
    "keyPoints": [
      "Pada zona pecahan $0 < x < 1$ (contoh uji $x = 0{,}25$ atau $0{,}5$), pangkat tinggi justru paling kecil: $x^3 < x^2 < x < \\sqrt{x} < 1$.",
      "Pada zona bilangan di atas satu $x > 1$ (contoh uji $x = 4$), pangkat tinggi paling besar: $\\sqrt{x} < x < x^2 < x^3$.",
      "Pada zona negatif $x < 0$, pangkat genap ($x^2, x^4$) selalu menghasilkan bilangan positif, sedangkan pangkat ganjil ($x^3, x^5$) tetap menghasilkan bilangan negatif.",
      "Hafalkan aturan penting: $\\sqrt{x^2} = |x|$ selalu bernilai $\\geq 0$. Jika diketahui $x < 0$, maka $\\sqrt{x^2}$ bernilai positif sehingga pasti lebih besar dari $x$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Mengenal Format Soal Kecukupan Data (Data Sufficiency) dan Cara Mengujinya",
    "content": "Soal Kecukupan Data memiliki bentuk yang sangat berbeda dari soal matematika biasa. Di awal soal, kamu diberi satu pertanyaan utama—misalnya \"Berapakah nilai $x$?\"—lalu di bawahnya disediakan dua petunjuk terpisah yang diberi label **(1)** dan **(2)**. Tugasmu bukan sekadar mencari angkanya, melainkan menilai petunjuk mana yang benar-benar dibutuhkan untuk menemukan jawaban tunggal yang pasti.\n\nKelima pilihan jawaban (A sampai E) pada soal Kecukupan Data selalu memiliki arti baku yang sama: **A** berarti pernyataan (1) saja sudah cukup, **B** berarti pernyataan (2) saja sudah cukup, **C** berarti harus memakai (1) dan (2) secara bersama-sama baru cukup, **D** berarti masing-masing pernyataan berdiri sendiri saja sudah cukup, dan **E** berarti meski sudah digabung keduanya tetap belum cukup. Bayangkan kamu seorang hakim yang menilai dua saksi: apakah kesaksian Saksi 1 saja sudah membuktikan kasusnya, atau Saksi 2 saja, atau keduanya harus digabung.\n\nAgar tidak pernah tertukar antara opsi A, B, C, dan D, kamu wajib mengikuti **Prosedur Uji Tiga Langkah Secara Berurutan**. Langkah pertama: uji pernyataan (1) sendirian dan tutup atau lupakan dulu pernyataan (2) sepenuhnya. Langkah kedua: lupakan pernyataan (1) dan uji pernyataan (2) sendirian. Jika salah satu atau keduanya sudah cukup saat berdiri sendiri, jawabannya langsung A, B, atau D—tidak perlu digabung. Hanya jika keduanya sama-sama gagal saat diuji sendirian, barulah kamu masuk ke Langkah ketiga, yaitu menggabungkan (1) dan (2) sekaligus.",
    "keyPoints": [
      "Langkah 1: Tutup pernyataan (2), uji apakah pernyataan (1) sendirian sudah memberi tepat satu jawaban pasti.",
      "Langkah 2: Tutup pernyataan (1), uji apakah pernyataan (2) sendirian sudah memberi tepat satu jawaban pasti.",
      "Jika hanya (1) cukup -> pilih A; jika hanya (2) cukup -> pilih B; jika (1) saja cukup DAN (2) saja juga cukup -> pilih D.",
      "Langkah 3 (hanya dilakukan jika (1) gagal dan (2) gagal): gabungkan (1) dan (2). Jika gabungan menghasilkan satu jawaban pasti -> pilih C; jika tetap tidak pasti -> pilih E."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Jebakan Kecukupan Data: Solusi Ganda, Pertanyaan Ya/Tidak, dan Persamaan Kelipatan",
    "content": "Setelah memahami urutan pengujian Kecukupan Data, kamu perlu mengenali tiga jebakan terbesar yang paling sering menjatuhkan peserta. Kesalahan terjadi karena peserta mengira setiap persamaan yang bisa dihitung otomatis berarti \"cukup\", padahal kata \"cukup\" di Kecukupan Data punya syarat ketat: jawabannya harus **tunggal dan pasti**.\n\nJebakan pertama terjadi pada pertanyaan bertipe **Nilai Pasti** (seperti \"Berapakah nilai $p$?\"). Jika sebuah pernyataan menghasilkan **lebih dari satu kemungkinan jawaban**—misalnya persamaan kuadrat $(p - 3)(p - 4) = 0$ yang menghasilkan $p = 3$ atau $p = 4$—maka pernyataan itu **belum cukup**, karena nilai $p$ belum tunggal. Sebaliknya, hati-hati pada soal yang menanyakan bentuk gabungan seperti \"Berapa nilai $2a + b$?\". Terkadang kamu tidak perlu mencari $a$ dan $b$ satu per satu; jika pernyataan (1) menyebut $4a + 2b = 26$, cukup bagi kedua sisi dengan $2$ untuk langsung mendapat $2a + b = 13$ (satu nilai pasti, berarti cukup!).\n\nJebakan kedua adalah **persamaan kelipatan (identik)** saat menggabungkan dua pernyataan linear dua variabel (persamaan dengan dua huruf peubah, misalnya $x$ dan $y$). Secara umum, mencari dua huruf butuh dua persamaan yang berbeda. Namun, jika persamaan kedua ternyata hanya hasil perkalian dari persamaan pertama—misalnya (1) $2x + 3y = 19$ dan (2) $4x + 6y = 38$ (hanya dikali $2$)—maka kedua petunjuk itu sebenarnya menyampaikan info yang persis sama sehingga tetap tidak cukup. Jebakan ketiga muncul pada pertanyaan **Ya/Tidak** (seperti \"Apakah $m$ bilangan genap?\"). Di tipe ini, jawaban **\"Pasti Ya\"** maupun **\"Pasti Tidak\"** sama-sama berstatus **CUKUP**. Pernyataan baru dianggap tidak cukup jika jawabannya masih mengambang (\"Bisa Ya, Bisa Tidak\").",
    "keyPoints": [
      "Pada pertanyaan \"Berapakah nilai ...?\", jika masih ada 2 pilihan angka (misalnya $p = 3$ atau $p = 4$), maka pernyataan tersebut BELUM CUKUP.",
      "Selalu cek apakah target soal (misalnya $2a + b$) bisa didapat langsung dengan membagi atau mengalikan satu persamaan (misalnya $4a + 2b = 26$ dibagi $2$).",
      "Waspadai persamaan kelipatan: periksa perbandingan koefisien $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$. Jika sama persis, kedua pernyataan identik dan tidak memberi info baru.",
      "Pada pertanyaan \"Apakah ...?\" (Ya/Tidak), jawaban \"Pasti Ya\" bernilai CUKUP dan jawaban \"Pasti Tidak\" juga bernilai CUKUP; hanya kondisi \"Bisa Ya, Bisa Tidak\" yang tidak cukup."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Mengubah Persen ke Pecahan Dasar (1/2 sampai 1/25) dan Trik Tukar Posisi Persen",
    "content": "Dalam soal perbandingan $X$ vs $Y$ maupun hitungan cepat SKD CPNS, angka persen berdesimal seperti $14{,}28\\% \\times 147$ atau $6{,}25\\% \\times 176$ sengaja dibuat agar peserta yang menghitung dengan perkalian susun biasa kehabisan waktu. Rahasia mengerjakannya dalam lima detik adalah mengubah angka persen tersebut kembali ke bentuk **pecahan dasar (pecahan ber-pembilang 1)** dari $\\frac{1}{2}$ sampai $\\frac{1}{25}$.\n\nMengapa cara ini sangat ampuh? Karena angka pengali di soal SKD hampir selalu merupakan kelipatan dari penyebut pecahan tersebut, misalnya $147$ habis dibagi $7$, atau $176$ habis dibagi $16$. Kamu pun tidak perlu menghafal ke-24 pecahan secara terpisah. Gunakan **prinsip membagi dua secara berantai**: jika kamu hafal $\\frac{1}{3} = 33{,}33\\%$, maka setengahnya pasti $\\frac{1}{6} = 16{,}67\\%$, setengahnya lagi $\\frac{1}{12} = 8{,}33\\%$, dan setengahnya lagi $\\frac{1}{24} = 4{,}17\\%$. Pola serupa berlaku untuk jalur empat ($\\frac{1}{4} = 25\\% \\rightarrow \\frac{1}{8} = 12{,}5\\% \\rightarrow \\frac{1}{16} = 6{,}25\\%$), jalur tujuh ($\\frac{1}{7} = 14{,}28\\% \\rightarrow \\frac{1}{14} = 7{,}14\\%$), jalur sembilan ($\\frac{1}{9} = 11{,}11\\% \\rightarrow \\frac{1}{18} = 5{,}56\\%$), dan jalur sebelas ($\\frac{1}{11} = 9{,}09\\% \\rightarrow \\frac{1}{22} = 4{,}55\\%$). Untuk $\\frac{1}{10}$ ($10\\%$), $\\frac{1}{20}$ ($5\\%$), dan $\\frac{1}{25}$ ($4\\%$), angkanya bulat sehingga sangat mudah diingat.\n\nSelain mengubah ke pecahan dasar, ada satu trik penting bernama **sifat pertukaran posisi persen (sifat komutatif)**: $a\\%$ dari $b$ selalu sama nilainya dengan $b\\%$ dari $a$. Contoh nyatanya, menghitung $28\\%$ dari $75$ terasa sulit, tetapi jika ditukar menjadi $75\\%$ dari $28$, kita langsung tahu $75\\% = \\frac{3}{4}$, sehingga $\\frac{3}{4} \\times 28 = 21$.",
    "keyPoints": [
      "Jalur genap mudah: $\\frac{1}{2} = 50\\%$, $\\frac{1}{4} = 25\\%$, $\\frac{1}{8} = 12{,}5\\%$, $\\frac{1}{16} = 6{,}25\\%$, $\\frac{1}{5} = 20\\%$, $\\frac{1}{10} = 10\\%$, $\\frac{1}{20} = 5\\%$, $\\frac{1}{25} = 4\\%$.",
      "Jalur kelipatan tiga: $\\frac{1}{3} = 33{,}33\\%$, $\\frac{1}{6} = 16{,}67\\%$, $\\frac{1}{12} = 8{,}33\\%$, $\\frac{1}{24} = 4{,}17\\%$, serta $\\frac{1}{15} = 6{,}67\\%$.",
      "Jalur angka kembar & berulang: $\\frac{1}{9} = 11{,}11\\%$, $\\frac{1}{18} = 5{,}56\\%$, $\\frac{1}{11} = 9{,}09\\%$, $\\frac{1}{22} = 4{,}55\\%$, $\\frac{1}{7} = 14{,}28\\%$, $\\frac{1}{14} = 7{,}14\\%$, $\\frac{1}{21} = 4{,}76\\%$.",
      "Jalur prima jarang (ingat angka depan): $\\frac{1}{13} = 7{,}69\\%$, $\\frac{1}{17} = 5{,}88\\%$, $\\frac{1}{19} = 5{,}26\\%$, $\\frac{1}{23} = 4{,}35\\%$.",
      "Trik Komutatif Persen: $a\\% \\times b = b\\% \\times a$ (tukar posisi agar angka persen menjadi pecahan istimewa seperti $25\\%, 50\\%, 75\\%$, atau $20\\%$)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Kelipatan Pecahan Penting (Per-3, 4, 5, 6) dan Siklus Ajaib 142857 (Per-7)",
    "content": "Setelah menguasai pecahan dasar dengan pembilang $1$, langkah berikutnya adalah mengenali kelipatannya dengan pembilang $2, 3, 4, 5$, dan $6$. Dalam soal SKD, pembuat soal sering menampilkan bentuk persen seperti $66{,}67\\%$ atau $83{,}33\\%$, bahkan bentuk panjang enam digit seperti $57{,}1428\\%$. Jika kamu tahu cara membentuknya dari pecahan dasar, kamu tidak perlu menghafal semuanya secara membabi buta.\n\nUntuk kelipatan per-$3$, per-$4$, per-$5$, dan per-$6$, cukup kalikan nilai dasarnya atau kurangkan dari $100\\%$. Sebagai contoh: $\\frac{2}{3} = 2 \\times 33{,}33\\% = 66{,}67\\%$; $\\frac{3}{4} = 75\\%$; kelipatan per-$5$ tinggal mengalikan $20\\%$ ($\\frac{2}{5} = 40\\%$, $\\frac{3}{5} = 60\\%$, $\\frac{4}{5} = 80\\%$); sedangkan $\\frac{5}{6}$ cukup dihitung sebagai $100\\% - \\frac{1}{6} = 100\\% - 16{,}67\\% = 83{,}33\\%$.\n\nAdapun untuk kelipatan per-$7$ ($\\frac{1}{7}$ sampai $\\frac{6}{7}$), terdapat pola angka berulang yang sangat rapi, yaitu urutan enam digit **142857**. Setiap kelipatan per-$7$ memakai keenam digit yang persis sama, hanya titik mulainya yang bergeser mengikuti urutan besarnya digit dari terkecil ke terbesar. Urutkan digit `1, 4, 2, 8, 5, 7` dari yang paling kecil: ke-1 adalah `1`, ke-2 adalah `2`, ke-3 adalah `4`, ke-4 adalah `5`, ke-5 adalah `7`, dan ke-6 adalah `8`. Jadi $\\frac{1}{7}$ dimulai dari digit terkecil ke-1 (`14,2857%`), $\\frac{2}{7}$ dari digit terkecil ke-2 (`28,5714%`), $\\frac{3}{7}$ dari `4` (`42,8571%`), $\\frac{4}{7}$ dari `5` (`57,1428%`), $\\frac{5}{7}$ dari `7` (`71,4285%`), dan $\\frac{6}{7}$ dari `8` (`85,7142%`).",
    "keyPoints": [
      "Per-3, Per-4, Per-5, dan Per-6: $\\frac{2}{3} = 66{,}67\\%$; $\\frac{3}{4} = 75\\%$; $\\frac{3}{5} = 60\\%$; $\\frac{4}{5} = 80\\%$; $\\frac{5}{6} = 83{,}33\\%$.",
      "Kunci Per-7 menggunakan siklus berulang $142857$ yang diputar searah tanpa mengubah urutan angka.",
      "Cara cepat membaca persen Per-7: lihat angka paling depan (urutan digit dari kecil ke besar: $1, 2, 4, 5, 7, 8$) untuk menentukan pembilangnya ($\\frac{1}{7}$ mulai $14$, $\\frac{2}{7}$ mulai $28$, $\\frac{3}{7}$ mulai $42$, $\\frac{4}{7}$ mulai $57$, $\\frac{5}{7}$ mulai $71$, $\\frac{6}{7}$ mulai $85$).",
      "Jika koma digeser dan angkanya masih bagian dari $142857$, kamu cukup membagi bilangan pengalinya dengan $7$ lalu kalikan dengan pembilangnya."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Pola Kelipatan Cepat Per-8, Per-9, Per-11, Per-12, dan Per-16",
    "content": "Kelompok pecahan berulang berikutnya yang paling sering muncul di soal TIU adalah per-$8$, per-$9$, per-$11$, per-$12$, dan per-$16$. Sekilas bentuk persennya tampak rumit seperti $63{,}64\\%$ atau $58{,}33\\%$, tetapi keempat kelompok ini sebenarnya memiliki pola angka yang sangat mudah dikenali dalam satu detik.\n\nPertama, kelompok **per-$8$** berpatokan pada kelipatan ganjil dari $12{,}5\\%$: $\\frac{1}{8} = 12{,}5\\%$, $\\frac{3}{8} = 37{,}5\\%$, $\\frac{5}{8} = 62{,}5\\%$, $\\frac{7}{8} = 87{,}5\\%$, dan bahkan untuk persen di atas $100\\%$ seperti $\\frac{9}{8} = 112{,}5\\%$. Kedua, kelompok **per-$9$** sangat khas karena selalu membentuk **angka kembar** di bagian depan: $\\frac{1}{9} = 11{,}11\\%$, $\\frac{2}{9} = 22{,}22\\%$, $\\frac{4}{9} = 44{,}44\\%$, $\\frac{5}{9} = 55{,}56\\%$ (pembulatan dari $55{,}555...$), $\\frac{7}{9} = 77{,}78\\%$, dan $\\frac{8}{9} = 88{,}89\\%$.\n\nKetiga, kelompok **per-$11$** memakai **kelipatan angka $9$ yang berulang dua kali**: $\\frac{1}{11} = 9{,}09\\%$, $\\frac{2}{11} = 18{,}18\\%$, $\\frac{3}{11} = 27{,}27\\%$, $\\frac{4}{11} = 36{,}36\\%$, $\\frac{5}{11} = 45{,}45\\%$, $\\frac{6}{11} = 54{,}55\\%$, $\\frac{7}{11} = 63{,}64\\%$, $\\frac{8}{11} = 72{,}73\\%$, dan $\\frac{9}{11} = 81{,}82\\%$. Cukup bagi dua digit pertamanya dengan $9$ untuk langsung tahu pembilangnya (contoh: $63{,}64\\%$ berawalan $63$, karena $63 \\div 9 = 7$, maka nilainya pasti $\\frac{7}{11}$). Keempat, untuk **per-$12$** hafalkan dua angka kunci ganjil: $\\frac{5}{12} = 41{,}67\\%$ dan $\\frac{7}{12} = 58{,}33\\%$ (sedangkan $\\frac{11}{12} = 91{,}67\\%$). Untuk **per-$16$**, gunakan kelipatan $6{,}25\\%$: $\\frac{3}{16} = 18{,}75\\%$ dan $\\frac{5}{16} = 31{,}25\\%$.",
    "keyPoints": [
      "Per-8 (kelipatan ganjil $12{,}5\\%$): $\\frac{3}{8} = 37{,}5\\%$, $\\frac{5}{8} = 62{,}5\\%$, $\\frac{7}{8} = 87{,}5\\%$, $\\frac{9}{8} = 112{,}5\\%$.",
      "Per-9 (digit kembar $11{,}11\\%$): angka depan menunjukkan pembilangnya, misalnya $22{,}22\\% = \\frac{2}{9}$, $55{,}56\\% = \\frac{5}{9}$, $77{,}78\\% = \\frac{7}{9}$.",
      "Per-11 (kelipatan $9$ berulang): bagi angka depan dengan $9$ untuk mencari pembilang, misalnya $27{,}27\\% = \\frac{3}{11}$, $45{,}45\\% = \\frac{5}{11}$, $63{,}64\\% = \\frac{7}{11}$, $81{,}82\\% = \\frac{9}{11}$.",
      "Per-12 & Per-16 kunci: $\\frac{5}{12} = 41{,}67\\%$, $\\frac{7}{12} = 58{,}33\\%$, $\\frac{3}{16} = 18{,}75\\%$, dan $\\frac{5}{16} = 31{,}25\\%$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Daftar Bilangan Kuadrat (1^2–30^2) dan Kubik (1^3–12^3) untuk Perbandingan Cepat",
    "content": "Dalam soal perbandingan $X$ vs $Y$, sering muncul bentuk pangkat dua dan pangkat tiga yang harus dibandingkan secara langsung dalam hitungan detik, seperti membandingkan $24^2 - 14^2$ dengan $4^3 \\times 6$, atau $12^3 - 11^3$ dengan $400$. Jika kamu masih menghitung $24 \\times 24$ atau $12 \\times 12 \\times 12$ dengan cara perkalian bersusun di kertas buram, waktu ujianmu akan tersita sangat banyak.\n\nMenguasai daftar kuadrat $1^2$ sampai $30^2$ dan kubik $1^3$ sampai $12^3$ sangat membantu mempercepat langkahmu. Untuk bilangan kuadrat $1^2$ sampai $10^2$ tentu sudah sangat akrab ($1$ sampai $100$). Untuk $11^2$ sampai $20^2$, kamu hanya perlu mengingat sepuluh pasang angka dari $121$ hingga $400$. Sedangkan untuk $21^2$ sampai $30^2$, perhatikan bahwa angka satuannya selalu simetris dengan pasangan $11$ sampai $19$ (misalnya $21^2 = 441$ berakhiran $1$ seperti $11^2 = 121$; $25^2 = 625$ berakhiran $25$ seperti $15^2 = 225$; dan $29^2 = 841$ berakhiran $41$ seperti $21^2$).\n\nSementara itu, daftar pangkat tiga (kubik) dari $1^3$ sampai $12^3$ jumlahnya hanya dua belas bilangan sehingga sangat ringan untuk dihafal bertahap. Perhatikan juga keunikan angka satuan pada bilangan kubik: selain pasangan $2\\leftrightarrow 8$ ($2^3=8$, $8^3=512$) dan $3\\leftrightarrow 7$ ($3^3=27$, $7^3=343$), angka satuan hasil pangkat tiga selalu sama dengan angka dasarnya (misalnya $4^3 = 64$, $5^3 = 125$, $6^3 = 216$, $9^3 = 729$).",
    "keyPoints": [
      "Kuadrat $1^2$–$10^2$: $1, 4, 9, 16, 25, 36, 49, 64, 81, 100$.",
      "Kuadrat $11^2$–$20^2$: $121, 144, 169, 196, 225, 256, 289, 324, 361, 400$.",
      "Kuadrat $21^2$–$30^2$: $441, 484, 529, 576, 625, 676, 729, 784, 841, 900$.",
      "Kubik $1^3$–$12^3$: $1, 8, 27, 64, 125, 216, 343, 512, 729, 1000, 1331, 1728$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Trik Identitas Selisih Kuadrat (a^2 - b^2) untuk Soal Angka Besar",
    "content": "Bagaimana jika soal CPNS menampilkan angka kuadrat raksasa di luar daftar hafalan $1^2$ sampai $30^2$, misalnya $2028^2 - 2024^2$? Tentu saja soal tersebut bukan dibuat untuk menyuruhmu mengalikan ribuan dengan ribuan secara manual. Pembuat soal sedang menguji apakah kamu mengenal rumus pintar **Selisih Dua Kuadrat**, yaitu $a^2 - b^2 = (a + b)(a - b)$.\n\nMengapa rumus ini selalu benar untuk bilangan apa pun? Jika kamu mengalikan $(a + b)$ dengan $(a - b)$ satu per satu, hasilnya adalah $a^2 - ab + ab - b^2$. Bagian tengah $-ab$ dan $+ab$ saling meniadakan menjadi nol, sehingga yang tersisa persis hanya $a^2 - b^2$. Dengan mengubah pengurangan kuadrat menjadi perkalian antara \"jumlah kedua angka\" dan \"selisih kedua angka\", hitungan raksasa berubah menjadi penjumlahan dan pengurangan biasa yang sangat ringan.\n\nMari lihat contoh penerapannya pada $2028^2 - 2024^2$. Cukup jumlahkan keduanya ($2028 + 2024 = 4052$) lalu kalikan dengan selisihnya ($2028 - 2024 = 4$), sehingga menjadi $4052 \\times 4$. Bahkan jika soal membagi hasil itu dengan $4$, angka $4$ di atas dan di bawah langsung saling mencoret sehingga jawabannya seketika terlihat: $4052$. Rumus yang sama juga sangat cepat dipakai untuk angka ratusan seperti $105^2 - 95^2 = (105 + 95)(105 - 95) = 200 \\times 10 = 2000$.",
    "keyPoints": [
      "Rumus Selisih Dua Kuadrat: $a^2 - b^2 = (a + b) \\times (a - b)$.",
      "Langkah 1: Jumlahkan kedua bilangan dasar ($a + b$); Langkah 2: Kurangkan kedua bilangan dasar ($a - b$); Langkah 3: Kalikan kedua hasil tersebut.",
      "Sangat efektif untuk soal bertahun besar seperti $2028^2 - 2024^2$ atau angka yang berdekatan dengan kelipatan $100$ seperti $105^2 - 95^2$.",
      "Jika soal berbentuk pecahan seperti $\\frac{a^2 - b^2}{a - b}$, hasilnya langsung menjadi $a + b$ tanpa perlu mengalikan apa pun."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 13: Aturan Pergeseran Pecahan Mendekati Angka Satu (Regresi ke Tengah)",
    "content": "Salah satu soal HOTS (soal penalaran tingkat lanjut) di bagian Perbandingan $X$ vs $Y$ adalah membandingkan dua pecahan ketika pembilang (angka atas) dan penyebut (angka bawah) sama-sama ditambah dengan bilangan positif yang sama, misalnya membandingkan $\\frac{7}{11}$ dengan $\\frac{7 + 15}{11 + 15}$. Banyak peserta mencoba melakukan perkalian silang dengan angka besar atau membagi desimal yang memakan waktu lama, padahal aturan pergeseran pecahan bisa menentukan jawabannya dalam tiga detik.\n\nPrinsip dasarnya sangat mudah dibayangkan dalam kehidupan sehari-hari. Anggaplah sebuah pecahan adalah rasio nilai ujianmu atau perbandingan campuran sirup dan air. Jika kamu mulai dari pecahan yang nilainya **kurang dari $1$** (artinya angka atas lebih kecil dari angka bawah, seperti $\\frac{7}{11}$), lalu bagian atas dan bagian bawah sama-sama ditambah angka positif yang sama besar (misalnya $+15$), maka kedua angka itu menjadi lebih seimbang perbandingannya sehingga nilai pecahannya **naik mendekati angka $1$**. Artinya, pecahan baru menjadi **lebih besar** daripada pecahan awal ($\\frac{7}{11} < \\frac{22}{26}$).\n\nSebaliknya, bagaimana jika pecahan awalnya sudah **lebih besar dari $1$** (angka atas lebih besar dari angka bawah, misalnya $\\frac{13}{9}$)? Ketika bagian atas dan bagian bawah sama-sama ditambah angka positif yang sama (misalnya $+20$), perbedaan relatif antara atas dan bawah semakin mengecil sehingga nilai pecahannya **turun mendekati angka $1$**. Akibatnya, pecahan baru justru menjadi **lebih kecil** daripada pecahan awal ($\\frac{13}{9} > \\frac{33}{29}$). Satu kalimat kuncinya: menambah atas dan bawah dengan angka positif yang sama selalu menarik nilai pecahan **mendekati angka $1$**.",
    "keyPoints": [
      "Syarat berlaku: pembilang dan penyebut sama-sama ditambah dengan bilangan positif yang sama ($+k$, dengan $k > 0$) dan pecahan awal bernilai positif.",
      "Jika pecahan awal $< 1$ (atas $<$ bawah, contoh $\\frac{7}{11}$), hasil penambahannya akan NAIK mendekati $1$, sehingga pecahan baru lebih besar.",
      "Jika pecahan awal $> 1$ (atas $>$ bawah, contoh $\\frac{13}{9}$), hasil penambahannya akan TURUN mendekati $1$, sehingga pecahan baru lebih kecil.",
      "Jika pecahan awal tepat $= 1$ (atas $=$ bawah), nilainya tidak berubah dan tetap sama dengan $1$."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 14: Peta Rangkuman Aturan Cepat & Daftar Jebakan yang Sering Mengecoh Peserta",
    "headers": [
      "Topik Materi",
      "Aturan Kunci & Rumus Cepat",
      "Jebakan yang Wajib Dihindari"
    ],
    "rows": [
      [
        "Pertidaksamaan Dasar",
        "Tambah/kurang & kali/bagi bilangan positif mempertahankan tanda; metode selisih $X - Y$ cek tanda positif/negatif.",
        "Lupa membalik tanda ($<$ menjadi $>$) saat mengalikan atau membagi kedua ruas dengan bilangan negatif."
      ],
      [
        "Angka Uji & Zona Bilangan",
        "Uji $-2, -0{,}5, 0, 0{,}5, 1, 2$ jika syarat longgar. Zona $0 < x < 1$: $x^3 < x^2 < x < \\sqrt{x}$. Zona $x > 1$: $\\sqrt{x} < x < x^2$.",
        "Hanya menguji bilangan bulat positif seperti $x = 2$, padahal soal mengizinkan pecahan $0 < x < 1$, angka $0$, atau negatif."
      ],
      [
        "Akar Kuadrat & Nilai Mutlak",
        "Hasil $\\sqrt{x^2} = |x|$ selalu $\\geq 0$. Jika $x < 0$, maka $\\sqrt{x^2} = -x > 0 > x$.",
        "Menganggap $\\sqrt{x^2}$ selalu sama dengan $x$ saat $x$ bernilai negatif."
      ],
      [
        "Kecukupan Data (DS)",
        "Uji (1) saja -> tutup (1), uji (2) saja -> baru gabungkan jika keduanya gagal. Cukup berarti tepat satu jawaban pasti.",
        "Menganggap persamaan kuadrat berakar dua ($p=3$ atau $4$) sudah cukup, atau tertipu dua persamaan kelipatan identik."
      ],
      [
        "Pecahan, Persen & Komutatif",
        "Ubah persen ke $\\frac{1}{2}$–$\\frac{1}{25}$; hafal siklus $142857$ (per-7), digit kembar (per-9), kelipatan $9$ (per-11); $a\\% \\times b = b\\% \\times a$.",
        "Menghitung perkalian desimal persen secara bersusun dan lupa membalik posisi persen agar menjadi pecahan mudah."
      ],
      [
        "Kuadrat, Kubik & Selisih Kuadrat",
        "Hafal $1^2$–$30^2$ dan $1^3$–$12^3$; gunakan identitas $a^2 - b^2 = (a+b)(a-b)$ untuk bilangan besar.",
        "Menghitung kuadrat angka ribuan secara manual padahal selisihnya kecil dan bisa difaktorkan."
      ],
      [
        "Pergeseran Pecahan (+k)",
        "Menambah atas & bawah dengan $+k$ positif menarik pecahan mendekati $1$: $< 1$ menjadi naik, $> 1$ menjadi turun.",
        "Mengira menambah pembilang dan penyebut dengan angka yang sama tidak mengubah nilai atau selalu membuat pecahan membesar."
      ]
    ]
  }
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
