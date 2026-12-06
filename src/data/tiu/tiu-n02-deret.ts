import { StudyModule } from '@/types/skd';

export const tiuN02Deret: StudyModule = {
  id: 'TIU-N02',
  category: 'TIU',
  order: 13,
  title: 'Numerik: Deret Angka & Deret Tabel',
  subtitle:
    'Pola 1–3 larik, Fibonacci, deret bertingkat, serta 3 model Deret Tabel terbaru (indeks melompat, kuadrat vertikal, dan matriks 3x3).',
  estimatedMinutes: 60,
  blueprint: [
  {
    "type": "summary",
    "title": "Bagian 1: Mengenal Deret Angka dari Nol, Tujuan Tes SKD, dan Komponennya",
    "content": "Bayangkan Anda mencatat jumlah uang tabungan setiap hari Senin: minggu pertama Rp100.000, minggu kedua Rp150.000, minggu ketiga Rp200.000, dan minggu keempat Rp250.000. Jika seseorang bertanya berapa tabungan Anda pada minggu kelima, Anda bisa langsung menebak Rp300.000 karena Anda melihat ada aturan penambahan yang selalu sama sebesar Rp50.000 setiap minggu. Susunan angka yang memiliki aturan teratur seperti inilah yang disebut **barisan angka** atau **deret angka**.\n\nPada tes Seleksi Kompetensi Dasar (SKD) CPNS bagian Tes Intelegensi Umum (TIU), soal deret angka dan deret tabel menguji dua hal utama: **ketelitian** dan **kecepatan Anda menemukan aturan tersembunyi** di balik sekumpulan angka. Soal tidak menguji hafalan rumus rumit, melainkan kemampuan Anda mengamati apakah angka-angka tersebut bertambah, berkurang, dikali, dibagi, atau melompat dengan aturan tertentu agar Anda dapat menentukan angka yang hilang.\n\nUntuk membaca dan mengerjakan soal dengan tepat, Anda perlu mengenal empat komponen dasar yang selalu muncul: (1) **Suku**, yaitu setiap angka yang berdiri di dalam barisan; (2) **Urutan atau indeks**, yaitu nomor posisi angka dari kiri ke kanan (suku ke-1, suku ke-2, dan seterusnya); (3) **Selisih atau perubahan**, yaitu jarak nilai antara satu angka dan angka lainnya; serta (4) **Tanda titik-titik atau tanda tanya**, yaitu posisi angka yang harus Anda cari jawabannya.",
    "keyPoints": [
      "Barisan angka adalah urutan bilangan yang tersusun menurut aturan perubahan yang tetap atau teratur.",
      "Masalah utama pada soal SKD adalah menemukan aturan perubahan dari angka yang sudah diketahui untuk mengisi angka yang masih kosong.",
      "Empat komponen dasar yang wajib dikenali adalah suku (angkanya), indeks (nomor urut posisinya), perubahan antarangka, dan posisi yang ditanyakan."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Kamus Simbol Matematika pada Deret dan Cara Membacanya",
    "content": "Saat belajar materi deret angka dan deret tabel, Anda akan sering bertemu simbol-simbol matematika singkat. Simbol dibuat untuk meringkas kalimat panjang agar cepat dibaca saat berhitung. Anda tidak perlu menghafalnya sekaligus secara kaku; cukup pahami bentuk simbolnya, artinya, dan cara membacanya dalam kalimat bahasa Indonesia sehari-hari.\n\nPertama, ada simbol posisi dan perubahan: **$U_n$** dibaca \"u ke-n\" atau \"angka pada urutan ke-n\" (huruf $n$ berarti nomor urut, misalnya $U_1$ adalah angka pertama dan $U_4$ adalah angka keempat). Simbol **$\\Delta$** berbentuk segitiga dan dibaca \"delta\" atau \"selisih perubahan\", sehingga $\\Delta U_n$ berarti selisih perubahan nilai angka, sedangkan $\\Delta n$ berarti selisih perubahan nomor urut. Tanda **$\\dots$** (tiga titik) dibaca \"dan seterusnya\", sedangkan tanda panah **$\\to$** dibaca \"menghasilkan\" atau \"berubah menjadi\". Contoh kalimatnya: \"$U_1 = 5 \\to U_2 = 9$\" dibaca \"angka pertama bernilai 5 berubah menjadi angka kedua bernilai 9\".\n\nKedua, ada simbol hitung, pangkat, dan akar: tanda **$+$** (tambah), **$-$** (kurang), **$\\times$** (kali), dan **$\\div$** (bagi). Angka kecil di kanan atas seperti **$a^2$** dibaca \"a pangkat dua\" atau \"a kuadrat\" yang artinya $a \\times a$, sedangkan **$a^3$** dibaca \"a pangkat tiga\" atau \"a kubik\" yang artinya $a \\times a \\times a$. Kebalikannya adalah tanda akar kuadrat **$\\sqrt{x}$** (dibaca \"akar kuadrat dari x\", artinya mencari bilangan positif yang jika dikalikan dirinya sendiri menghasilkan $x$) dan akar pangkat tiga **$\\sqrt[3]{x}$** (dibaca \"akar pangkat tiga dari x\"). Contoh kalimatnya: \"$\\sqrt{144} = 12$\" dibaca \"akar kuadrat dari 144 adalah 12, karena 12 dikali 12 hasilnya 144\".",
    "keyPoints": [
      "$U_n$ dibaca \"u ke-n\", artinya nilai angka pada urutan ke-$n$ (contoh: $U_3$ berarti angka ketiga).",
      "$\\Delta$ dibaca \"delta\", artinya selisih antara nilai akhir dan nilai awal.",
      "$a^2$ dibaca \"a kuadrat\" ($a \\times a$) dan $a^3$ dibaca \"a kubik\" ($a \\times a \\times a$).",
      "$\\sqrt{x}$ dibaca \"akar kuadrat dari x\" dan $\\sqrt[3]{x}$ dibaca \"akar pangkat tiga dari x\".",
      "Tanda $\\to$ dibaca \"menghasilkan\" atau \"berubah menjadi\", dan $\\dots$ dibaca \"dan seterusnya\"."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Pola Satu Larik Dasar (Selisih Tetap dan Rasio Tetap)",
    "content": "Aturan paling dasar dalam deret angka adalah **pola satu larik**, artinya seluruh angka dibaca secara berurutan satu per satu dari kiri ke kanan tanpa melompati posisi mana pun. Pada pola satu larik dasar, hanya ada satu jenis operasi hitung yang selalu berulang dengan angka yang sama persis dari suku pertama hingga akhir.\n\nJenis pertama adalah **selisih tetap** (sering disebut barisan **aritmetika**, yaitu barisan dengan penambahan atau pengurangan yang nilainya selalu sama). Misalnya Anda menyisihkan uang Rp10.000 setiap hari, atau sebaliknya menghabiskan persediaan beras 2 kilogram setiap hari. Cara mendeteksinya sangat mudah: lihat perubahan dari kiri ke kanan; jika angkanya naik atau turun secara perlahan dan jaraknya wajar, hitung selisihnya dengan mengurangi angka kanan oleh angka kiri.\n\nJenis kedua adalah **rasio tetap** (sering disebut barisan **geometri**, yaitu barisan dengan perkalian atau pembagian yang pengali atau pembaginya selalu sama). Misalnya jumlah bakteri yang membelah diri menjadi dua kali lipat setiap jam: $2, 4, 8, 16, 32$. Ciri khas pola rasio tetap adalah angkanya membesar atau mengecil dengan sangat cepat. Jika Anda melihat lonjakan angka yang drastis, langsung uji pembagian antarangka yang berdekatan untuk menemukan angka pengali atau pembagi tetapnya.",
    "keyPoints": [
      "Pola satu larik dibaca berurutan dari kiri ke kanan tanpa melompati angka.",
      "Jika perubahan angka tampak pelan dan merata, periksa penjumlahan ($+$) atau pengurangan ($-$) tetap.",
      "Jika lonjakan angka membesar atau mengecil sangat cepat, periksa perkalian ($\\times$) atau pembagian ($\\div$) tetap."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Deret Bertingkat (Menemukan Pola pada Selisih Lapisan Kedua)",
    "content": "Sering kali saat Anda menghitung selisih antarangka yang bersebelahan, hasilnya ternyata tidak sama. Sebagai contoh, perhatikan barisan $5, 8, 13, 20, 29$. Selisihnya secara berurutan adalah $+3, +5, +7, +9$. Karena angkanya berbeda-beda, peserta pemula sering mengira barisan ini tidak memiliki pola.\n\nAturan untuk kondisi seperti ini disebut **deret bertingkat**. Mengapa aturan ini muncul? Dalam kehidupan sehari-hari, keadaan ini sama seperti tarif pengiriman atau bonus tabungan yang jumlah tambahannya sendiri selalu naik setiap bulan. Pada bulan pertama bertambah 3, bulan kedua bertambah 5, bulan ketiga bertambah 7, dan seterusnya.\n\nCara menyelesaikannya sangat sederhana: jangan berhenti di selisih pertama. Tuliskan hasil selisih pertama di bawah barisan soal, lalu hitung lagi selisih antar-selisih tersebut (disebut **selisih tingkat kedua**). Pada contoh $+3, +5, +7, +9$, selisih tingkat keduanya selalu $+2$. Karena selisih tingkat kedua sudah tetap sebesar $+2$, kita tahu bahwa selisih berikutnya adalah $9 + 2 = +11$, sehingga angka setelah $29$ adalah $29 + 11 = 40$.",
    "keyPoints": [
      "Deret bertingkat digunakan ketika selisih tingkat pertama belum sama, tetapi perubahannya masih teratur.",
      "Langkah 1: Hitung selisih antarangka berurutan dan tulis hasilnya di baris bawah (tingkat pertama).",
      "Langkah 2: Hitung selisih dari angka-angka pada tingkat pertama tersebut hingga ditemukan angka perubahan yang tetap (tingkat kedua).",
      "Langkah 3: Tambahkan perubahan tetap tersebut untuk mendapatkan selisih berikutnya, lalu tambahkan ke suku terakhir pada soal."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Deret Banyak Larik (Membaca Pola Selang-Seling Dua atau Tiga Larik)",
    "content": "Terkadang Anda akan menemui barisan angka yang terlihat naik lalu tiba-tiba turun, kemudian naik lagi dan turun lagi, misalnya $2, 30, 6, 25, 10, 20$. Jika Anda mencoba mencari selisih dari angka pertama ke kedua lalu ketiga, polanya akan tampak kacau karena meloncat dari $+28$ menjadi $-24$, lalu $+19$.\n\nDi balik barisan seperti ini berlaku aturan **deret banyak larik** (dua larik atau tiga larik). Bayangkan ada dua antrean yang berbeda: antrean A berisi angka yang selalu bertambah, sedangkan antrean B berisi angka yang selalu berkurang. Kedua antrean tersebut kemudian digabung secara selang-seling ke dalam satu barisan. Akibatnya, urutan ke-1, ke-3, dan ke-5 milik antrean A, sedangkan urutan ke-2, ke-4, dan ke-6 milik antrean B.\n\nCara mendeteksi deret banyak larik ada dua tanda: jumlah angkanya pada soal biasanya lebih panjang (7 sampai 10 angka), dan nilainya sering naik-turun atau ditanyakan dua angka sekaligus di bagian akhir. Untuk mengerjakannya, tarik garis penghubung yang melompati 1 angka (untuk **dua larik**: urutan ganjil dengan ganjil, urutan genap dengan genap) atau melompati 2 angka (untuk **tiga larik**: urutan ke-1 ke ke-4 ke ke-7, ke-2 ke ke-5 ke ke-8, dan ke-3 ke ke-6 ke ke-9).",
    "keyPoints": [
      "Ciri utama deret banyak larik adalah barisan soal cukup panjang, angkanya naik-turun tidak searah, atau menanyakan dua titik-titik sekaligus.",
      "Pada deret dua larik, pisahkan perhitungan untuk posisi ganjil ($U_1, U_3, U_5, \\dots$) dan posisi genap ($U_2, U_4, U_6, \\dots$).",
      "Pada deret tiga larik, hubungkan setiap angka dengan melompati dua posisi ($U_1 \\to U_4 \\to U_7$, dan seterusnya)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Deret Fibonacci (Suku Baru dari Penjumlahan Suku Sebelumnya)",
    "content": "Setelah memahami pola selisih dan pola melompat, ada satu aturan penting di mana perubahan tidak berasal dari angka luar yang tetap, melainkan berasal dari **penjumlahan angka-angka sebelumnya di dalam barisan itu sendiri**. Pola ini dikenal dengan nama **deret Fibonacci** (diambil dari nama matematikawan Italia yang memperkenalkannya).\n\nDalam aturan Fibonacci dasar, suku ketiga diperoleh dari penjumlahan suku pertama dan suku kedua; suku keempat diperoleh dari penjumlahan suku kedua dan suku ketiga, dan begitu seterusnya. Sebagai ilustrasi, misalkan di hari pertama ada 3 berkas, hari kedua ada 5 berkas, lalu jumlah berkas pada hari-hari berikutnya selalu merupakan gabungan dari dua hari sebelumnya: $3 + 5 = 8$, lalu $5 + 8 = 13$, lalu $8 + 13 = 21$.\n\nPada soal SKD tingkat lanjut, pola ini juga sering muncul dalam bentuk **variasi tiga suku** (disebut **Tribonacci**), yaitu satu angka baru merupakan hasil penjumlahan tiga angka tepat di depannya. Ciri khas yang perlu Anda perhatikan untuk mengenali pola ini adalah dua angka pertama sering bernilai kecil atau mirip (misalnya $1, 1, 2, 3, 5$ atau $2, 3, 5, 8, 13$), dan hasil penjumlahannya selalu terlihat jelas jika Anda menjumlahkan dua atau tiga angka secara berdekatan.",
    "keyPoints": [
      "Deret Fibonacci membentuk suku baru dengan menjumlahkan dua suku tepat di depannya ($U_n = U_{n-1} + U_{n-2}$).",
      "Variasi tiga suku (Tribonacci) membentuk suku baru dengan menjumlahkan tiga suku tepat di depannya ($U_n = U_{n-1} + U_{n-2} + U_{n-3}$).",
      "Curigai pola ini jika dua suku awal cukup kecil dan suku-suku berikutnya selalu tepat sama dengan jumlah dua atau tiga angka di kirinya."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Pola Operasi Campuran (Kombinasi Perkalian dan Penjumlahan)",
    "content": "Bagaimana jika selisih bertingkat tidak menghasilkan angka tetap, dan lonjakan angkanya tampak hampir dua kali lipat tetapi selalu sedikit meleset? Contohnya pada barisan $2, 5, 11, 23, 47$. Jika Anda menguji perkalian $2$, maka $2 \\times 2 = 4$ (kurang $1$ untuk menjadi $5$), lalu $5 \\times 2 = 10$ (kurang $1$ untuk menjadi $11$), dan $11 \\times 2 = 22$ (kurang $1$ untuk menjadi $23$).\n\nPola seperti ini menggunakan aturan **operasi campuran**, yaitu menggabungkan dua jenis operasi hitung pada setiap langkah perpindahan. Pada contoh di atas, aturan tetapnya adalah **dikali $2$, lalu ditambah $1$** ($\\times 2 + 1$). Contoh lain dalam keseharian adalah perhitungan harga barang grosir yang selalu dikali dua lipat lalu ditambah biaya tetap pengiriman.\n\nSelain pola campuran yang sama di setiap langkah (seperti $\\times 2 + 1$ berulang), ada pula pola operasi campuran yang **bergantian** antara dua langkah, misalnya langkah pertama dikali $2$ ($\\times 2$), langkah kedua ditambah $3$ ($+3$), langkah ketiga dikali $2$ lagi, dan langkah keempat ditambah $3$ lagi. Untuk menemukannya dengan cepat, perhatikan angka-angka yang besarannya mendekati kelipatan $2$ atau $3$, lalu hitung sisa selisihnya.",
    "keyPoints": [
      "Operasi campuran menggabungkan perkalian/pembagian dengan penjumlahan/pengurangan dalam satu langkah atau secara bergantian.",
      "Jika suku berikutnya selalu sedikit lebih besar atau sedikit lebih kecil dari kelipatan suku sebelumnya, uji pola seperti $\\times 2 + c$ atau $\\times 2 - c$.",
      "Periksa juga pola bergantian dua operasi, misalnya $\\times 2$, lalu $+3$, lalu $\\times 2$, lalu $+3$ secara berulang."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Modal Kecepatan (Bilangan Kuadrat 1²–30² dan Kubik 1³–12³)",
    "content": "Setelah menguasai pola-pola dasar barisan, Anda memerlukan satu bekal penting agar dapat membaca soal deret dalam hitungan detik: **mengenali bilangan kuadrat dan bilangan kubik secara langsung**. Tanpa hafalan ini, Anda akan membuang banyak waktu mencoba mencari selisih pada barisan seperti $169, 225, 289, 361$, padahal barisan itu hanyalah $13^2, 15^2, 17^2, 19^2$.\n\nDaftar bilangan kuadrat yang wajib akrab di mata Anda adalah $1^2$ sampai $30^2$: $1^2=1$, $2^2=4$, $3^2=9$, $4^2=16$, $5^2=25$, $6^2=36$, $7^2=49$, $8^2=64$, $9^2=81$, $10^2=100$; lanjut ke belasan: $11^2=121$, $12^2=144$, $13^2=169$, $14^2=196$, $15^2=225$, $16^2=256$, $17^2=289$, $18^2=324$, $19^2=361$, $20^2=400$; dan dua puluhan: $21^2=441$, $22^2=484$, $23^2=529$, $24^2=576$, $25^2=625$, $26^2=676$, $27^2=729$, $28^2=784$, $29^2=841$, $30^2=900$.\n\nSelain kuadrat, kenali juga bilangan kubik $1^3$ sampai $12^3$: $1^3=1$, $2^3=8$, $3^3=27$, $4^3=64$, $5^3=125$, $6^3=216$, $7^3=343$, $8^3=512$, $9^3=729$, $10^3=1000$, $11^3=1331$, dan $12^3=1728$. Cara mengingat yang praktis adalah mengaitkannya dengan angka ekor (satuan) dan mengenali **angka berdekatan**, misalnya $12^2=144$ berkebalikan dua digit belakangnya dengan $13^2=169$ dan $14^2=196$, serta $24^2=576$ dan $26^2=676$ sama-sama berakhir dengan $76$.",
    "keyPoints": [
      "Menguasai kuadrat $1^2$–$30^2$ dan kubik $1^3$–$12^3$ membuat pola pangkat langsung terlihat tanpa perlu menghitung selisih bertingkat.",
      "Hafalkan kelompok unik agar cepat: $13^2=169$, $14^2=196$, $21^2=441$, $22^2=484$, $23^2=529$, $24^2=576$, $26^2=676$, $27^2=729$, $28^2=784$, $29^2=841$.",
      "Untuk kubik, perhatikan bilangan kunci: $6^3=216$, $7^3=343$, $8^3=512$, $9^3=729$, $11^3=1331$, dan $12^3=1728$.",
      "Hafalan ini juga otomatis mempercepat soal akar kuadrat ($\\sqrt{\\dots}$) dan akar kubik ($\\sqrt[3]{\\dots}$)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Modal Kecepatan (Pangkat Basis 2, Basis 3, dan Tripel Pythagoras)",
    "content": "Selain kuadrat dan kubik, soal numerik TIU SKD sangat sering memakai bilangan **pangkat berbasis $2$** (angka $2$ dikalikan berulang-ulang) dan **pangkat berbasis $3$** (angka $3$ dikalikan berulang-ulang). Nilai pangkat basis $2$ yang sering muncul adalah $2^1=2$, $2^2=4$, $2^3=8$, $2^4=16$, $2^5=32$, $2^6=64$, $2^7=128$, $2^8=256$, $2^9=512$, dan $2^{10}=1024$. Sedangkan pangkat basis $3$ yang wajib dikenali adalah $3^1=3$, $3^2=9$, $3^3=27$, $3^4=81$, $3^5=243$, dan $3^6=729$.\n\nDi samping deret pangkat, soal numerik cepat juga sering menguji **tripel Pythagoras**, yaitu tiga bilangan bulat yang selalu membentuk sisi-sisi segitiga siku-siku (dua sisi tegak lurus dan satu sisi miring terpanjang, memenuhi aturan $a^2 + b^2 = c^2$). Contoh nyatanya dalam kehidupan sehari-hari adalah menentukan jarak lurus terdekat seseorang yang berjalan ke utara lalu berbelok tegak lurus ke timur, atau panjang tangga yang bersandar pada dinding.\n\nEnam kelompok dasar tripel Pythagoras yang wajib Anda hafal beserta kelipatannya adalah: $(3, 4, 5)$, $(5, 12, 13)$, $(7, 24, 25)$, $(8, 15, 17)$, $(9, 40, 41)$, dan $(20, 21, 29)$. Jika angka di soal terlihat lebih besar, misalnya $10$ dan $24$, cukup bagi keduanya dengan $2$ menjadi $5$ dan $12$, lalu pasangkan dengan $13$, kemudian kalikan kembali dengan $2$ menjadi $26$. Untuk sudut khusus segitiga siku-siku sama kaki ($45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$), perbandingan sisinya selalu tetap yaitu $1 : 1 : \\sqrt{2}$.",
    "keyPoints": [
      "Hafalkan pangkat basis 2 hingga $2^{10}=1024$ dan pangkat basis 3 hingga $3^6=729$ untuk soal pertumbuhan dan persamaan pangkat.",
      "Enam kelompok dasar tripel Pythagoras adalah $(3,4,5)$, $(5,12,13)$, $(7,24,25)$, $(8,15,17)$, $(9,40,41)$, dan $(20,21,29)$.",
      "Seluruh kelipatan tripel Pythagoras juga berlaku, misalnya $(3,4,5) \\times 4 = (12,16,20)$.",
      "Diagonal persegi membentuk sudut $45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$ sehingga panjang diagonalnya selalu $\\text{sisi} \\times \\sqrt{2}$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Deret Tabel Model 1 — Tabel Indeks n Melompat",
    "content": "Dalam format terbaru soal SKD CPNS, deret angka tidak hanya ditulis memanjang ke samping, tetapi juga disajikan dalam bentuk **tabel dua baris**. Baris paling atas berisi huruf **$n$** (nomor urut atau posisi suku), sedangkan baris bawahnya berisi **$U_n$** (nilai angka pada posisi ke-$n$ tersebut). Pada **Model 1 (Tabel Indeks $n$ Melompat)**, angka pada baris $n$ tidak berurutan $1, 2, 3, 4$, melainkan melompat-lompat, misalnya $n = 3, 7, 12, 30$.\n\nMengapa kita tidak boleh langsung menghitung selisih $U_n$ seperti deret biasa? Bayangkan Anda mencatat jumlah halaman buku yang selesai dibaca: pada hari ke-3 selesai 14 halaman, hari ke-7 selesai 30 halaman, dan hari ke-12 selesai 50 halaman. Jarak antara hari ke-3 ke hari ke-7 adalah $4$ hari, sedangkan hari ke-7 ke hari ke-12 adalah $5$ hari. Karena jarak waktunya tidak sama, wajar jika tambahan halamannya berbeda. Kita harus mencari **laju pertambahan per $1$ langkah ($b$)**.\n\nRumus langkah kerjanya sangat jelas: hitung selisih nilai bawah ($\\Delta U_n$), lalu bagi dengan selisih indeks atas ($\\Delta n$), ditulis $b = \\frac{\\Delta U_n}{\\Delta n}$. Setelah angka laju $b$ ditemukan dan terbukti cocok pada kolom lain, untuk mencari $U_n$ yang ditanyakan pada indeks jauh (misalnya $n = 30$), cukup hitung jarak lompatan indeks dari kolom terakhir yang diketahui, kalikan dengan $b$, lalu tambahkan ke nilai $U_n$ kolom terakhir tersebut.",
    "keyPoints": [
      "Model 1 menyajikan tabel baris atas ($n$) yang melompat dengan jarak tidak sama dan baris bawah ($U_n$) yang berubah dengan laju tetap.",
      "Hitung laju perubahan per satu langkah indeks: $b = \\frac{\\Delta U_n}{\\Delta n} = \\frac{U_{\\text{kanan}} - U_{\\text{kiri}}}{n_{\\text{kanan}} - n_{\\text{kiri}}}$.",
      "Uji nilai $b$ ke kolom berikutnya untuk memastikan tabel benar-benar memakai laju tetap.",
      "Hitung nilai yang ditanyakan dengan rumus lompatan: $U_{\\text{target}} = U_{\\text{terakhir}} + (n_{\\text{target}} - n_{\\text{terakhir}}) \\times b$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Deret Tabel Model 2 — Hubungan Vertikal dari Atas ke Bawah",
    "content": "Jika Anda menguji tabel dua baris memakai cara Model 1 (mencari laju tetap $b$) tetapi hasilnya ternyata **berbeda-beda antar-kolom**, berarti tabel tersebut bukan Model 1. Di situlah berlaku **Deret Tabel Model 2**, yaitu **hubungan vertikal** (dari atas ke bawah dalam satu kolom yang sama). Artinya, nilai $U_n$ di baris bawah dihitung langsung dari nilai $n$ di baris atasnya menggunakan aturan yang **non-linear** (pertambahannya tidak lurus merata, melainkan melibatkan kuadrat $n^2$, kubik $n^3$, atau perkalian tertentu).\n\nSebagai gambaran sehari-hari, bayangkan biaya pembuatan lantai keramik persegi: jika panjang sisinya $2$ meter butuh $4$ keramik, sisi $4$ meter butuh $16$ keramik, dan sisi $6$ meter butuh $36$ keramik. Jumlah keramik di baris bawah bergantung langsung pada angka sisi di atasnya lewat rumus kuadrat ($n^2$), ditambah atau dikurangi sejumlah angka tetap (misalnya $U_n = n^2 + 3$ atau $U_n = n^3 - 2$).\n\nCara menemukan polanya sangat praktis: tutup kolom lain dan fokus hanya pada hubungan atas-bawah di kolom pertama, lalu cek apakah aturan yang sama cocok di kolom kedua dan ketiga. Gunakan hafalan bilangan kuadrat dan kubik Anda untuk melihat apakah angka bawah berada tepat di dekat nilai $n^2$ atau $n^3$.",
    "keyPoints": [
      "Gunakan Model 2 jika uji laju tetap Model 1 menghasilkan nilai $b$ yang tidak sama antar-kolom.",
      "Baca setiap kolom secara vertikal dari atas ke bawah: bagaimana angka $n$ berubah menjadi $U_n$.",
      "Pola yang paling sering keluar pada Model 2 adalah $U_n = n^2 \\pm c$ atau $U_n = n^3 \\pm c$.",
      "Pastikan rumus vertikal yang Anda temukan berlaku sama persis untuk semua kolom yang sudah terisi."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Deret Tabel Model 3 — Matriks Angka Antar-Baris dan Antar-Kolom",
    "content": "Selain tabel $n$ dan $U_n$, soal SKD terbaru juga memunculkan **Deret Tabel Model 3** berbentuk **matriks angka** (susunan angka dalam kotak persegi berukuran $3 \\times 3$, yaitu $3$ baris mendatar dan $3$ kolom menurun, atau ukuran $3 \\times 4$). Di dalam matriks ini tidak ada baris $n$ atau $U_n$; seluruh kotak berisi bilangan yang saling berhubungan secara seragam pada setiap baris atau setiap kolom.\n\nBayangkan sebuah tabel catatan penjualan di toko: kolom 1 adalah jumlah kotak terjual, kolom 2 adalah isi per kotak, kolom 3 adalah jumlah barang rusak, dan kolom 4 adalah total barang bagus yang terjual, dengan aturan $(A \\times B) - C = D$. Aturan yang sama berlaku persis untuk baris pertama, baris kedua, dan baris ketiga.\n\nUntuk membaca matriks angka secara sistematis, periksa dulu posisi tanda tanya (`?`). Jika tanda tanya berada di kolom paling kanan, berarti pola bergerak **mendatar dari kiri ke kanan** pada tiap baris. Jika tanda tanya berada di baris paling bawah, periksa pola **menurun dari atas ke bawah** pada tiap kolom. Uji operasi hitung pada baris atau kolom pertama (misalnya penjumlahan, pengurangan, perkalian dua angka pertama lalu ditambah/dikurangi angka ketiga), lalu buktikan pada baris atau kolom kedua sebelum menghitung kotak tanda tanya.",
    "keyPoints": [
      "Matriks angka terdiri atas kotak berukuran $3 \\times 3$ atau $3 \\times 4$ tanpa judul baris $n$ dan $U_n$.",
      "Letak tanda tanya menentukan arah pembacaan awal: di paling kanan berarti baca mendatar per baris; di paling bawah berarti baca menurun per kolom.",
      "Temukan satu rumus operasi (misalnya $(A \\times B) - C = D$ atau $(A + B) \\times 2 = C$) yang berlaku konsisten di semua baris atau kolom lengkap.",
      "Jangan langsung memakai pola pada baris ketiga sebelum membuktikan rumus tersebut benar di baris kesatu dan kedua."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 13: Strategi Soal Tingkat Lanjut (HOTS) dan Jebakan yang Sering Mengecoh",
    "content": "Pada soal SKD tingkat lanjut (HOTS), pembuat soal sering menggabungkan dua konsep yang sudah Anda pelajari sebelumnya ke dalam satu soal, atau menyelipkan jebakan agar peserta yang terburu-buru memilih jawaban pengecoh. Dengan mengenali gabungan pola dan jebakan ini sejak awal, Anda tidak akan mudah tertipu oleh angka-angka yang sekilas tampak meyakinkan.\n\nJebakan pertama terjadi pada **Tabel Model 1 (Indeks $n$ Melompat)**. Peserta yang terburu-buru sering hanya melihat baris bawah $U_n$ dan mengabaikan jarak loncatan di baris atas $n$. Misalnya jika $U_n$ tertulis $11, 20, 38$, peserta langsung menebak selisihnya $+9$ lalu $+18$, sehingga mengira selisih berikutnya $+27$ atau $+36$. Padahal jika baris atasnya $n = 2, 5, 11, 25$, kenaikan $+9$ terjadi dalam $3$ langkah dan $+18$ dalam $6$ langkah, sehingga laju sebenarnya tetap $+3$ per langkah indeks.\n\nSementara itu, bentuk **soal HOTS gabungan** pada deret angka sering menggabungkan pola **banyak larik dengan pola bertingkat atau bilangan kuadrat**. Misalnya larik ganjil memiliki pola bertingkat ($+3, +5, +7$), sedangkan larik genap memiliki pola kuadrat atau bertingkat dengan beda angka lain. Kunci mengalahkan soal HOTS adalah tetap tenang mengikuti alur pemeriksaan berurutan: cek satu larik dulu, jika naik-turun pecah menjadi larik terpisah, dan selalu cocokkan angka-angka besar dengan hafalan kuadrat atau kubik.",
    "keyPoints": [
      "Jebakan terbesar tabel indeks melompat adalah menghitung selisih baris bawah $U_n$ tanpa membagi jarak indeks baris atas $n$.",
      "Jebakan deret angka adalah mengira deret dua larik sebagai satu larik, atau berhenti terlalu cepat tanpa mengecek suku terakhir.",
      "Soal HOTS deret angka sering menggabungkan larik ganda dengan selisih bertingkat atau bilangan kuadrat yang digeser ($n^2 \\pm c$).",
      "Selalu verifikasi aturan yang Anda temukan minimal pada dua langkah perpindahan sebelum menghitung hasil akhir."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 14: Peta Perbandingan Pola Deret Angka dan Deret Tabel",
    "headers": [
      "Jenis Pola atau Model",
      "Ciri Utama yang Terlihat",
      "Langkah Cepat Menyelesaikan",
      "Contoh Kunci"
    ],
    "rows": [
      [
        "Satu Larik Selisih Tetap",
        "Angka naik atau turun perlahan dan jarak antarangka selalu sama",
        "Hitung selisih $U_2 - U_1$, lalu tambahkan ke suku terakhir",
        "$17, 26, 35, 44 \\to +9$"
      ],
      [
        "Satu Larik Rasio Tetap",
        "Angka membesar atau mengecil sangat cepat secara berlipat",
        "Bagi dua suku berdekatan ($U_2 \\div U_1$) untuk mencari pengali/pembagi tetap",
        "$4, 12, 36, 108 \\to \\times 3$"
      ],
      [
        "Deret Bertingkat",
        "Selisih pertama berbeda-beda, namun masih teratur naik atau turun",
        "Hitung selisih tingkat kedua hingga muncul angka perubahan tetap",
        "$5, 8, 13, 20, 29 \\to +3,+5,+7,+9$"
      ],
      [
        "Deret Banyak Larik",
        "Barisan panjang, angka naik-turun tidak searah, atau dua angka ditanyakan",
        "Pisahkan posisi ganjil dan genap (2 larik) atau lompati 2 posisi (3 larik)",
        "$2, 30, 6, 25, 10, 20$"
      ],
      [
        "Deret Fibonacci",
        "Dua angka awal kecil dan suku baru tepat hasil jumlah suku di kirinya",
        "Jumlahkan 2 suku berdekatan (atau 3 suku untuk variasi Tribonacci)",
        "$3, 5, 8, 13, 21, 34$"
      ],
      [
        "Operasi Campuran",
        "Suku berikutnya mendekati kelipatan suku sebelumnya, lalu selisih sedikit",
        "Uji pola $\\times a \\pm c$ berulang atau dua operasi yang bergantian",
        "$2, 5, 11, 23, 47 \\to \\times 2 + 1$"
      ],
      [
        "Pola Kuadrat, Kubik, dan Pangkat",
        "Muncul bilangan khas seperti $169, 225, 343, 512, 729, 1024$",
        "Cocokkan langsung dengan hafalan $1^2$–$30^2$, $1^3$–$12^3$, basis $2$, dan basis $3$",
        "$0, 7, 26, 63, 124 \\to n^3 - 1$"
      ],
      [
        "Tabel Model 1 (Indeks Melompat)",
        "Tabel $n$ dan $U_n$ dengan indeks $n$ melompat tidak sama rata",
        "Hitung laju tetap $b = \\frac{\\Delta U_n}{\\Delta n}$, lalu kalikan jarak lompatan ke target",
        "$n: 3, 7, 12, 30$"
      ],
      [
        "Tabel Model 2 (Vertikal Non-Linear)",
        "Tabel $n$ dan $U_n$ dengan laju $b$ berbeda jika diuji cara Model 1",
        "Baca vertikal atas ke bawah tiap kolom, cek $n^2 \\pm c$ atau $n^3 \\pm c$",
        "$n=4 \\to U_4=19$ ($4^2+3$)"
      ],
      [
        "Tabel Model 3 (Matriks Angka)",
        "Kotak $3 \\times 3$ atau $3 \\times 4$ tanpa label $n$ dan $U_n$",
        "Cek letak `?`, cari satu rumus seragam antar-kolom atau antar-baris",
        "$(5 \\times 4) - 6 = 14$"
      ]
    ]
  }
],
  microDrills: [
    {
      id: 'TIU-N02-MD-01',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Deret 1 Larik Bertingkat',
      stem: 'Tentukan bilangan yang tepat untuk melengkapi deret berikut: $3, 5, 9, 15, 23, \\dots$',
      options: [
        { key: 'A', text: '$30$', optionAnalysis: 'Salah. Penambahan terakhir adalah $+10$, bukan $+7$.' },
        { key: 'B', text: '$31$', optionAnalysis: 'Salah. $23 + 8 = 31$ mengulang beda sebelumnya.' },
        { key: 'C', text: '$33$', optionAnalysis: 'Benar. Selisih bertingkat $+2, +4, +6, +8$, sehingga beda berikutnya adalah $+10$ dan $23 + 10 = 33$.' },
        { key: 'D', text: '$35$', optionAnalysis: 'Salah. $23 + 12 = 35$ melompati pola bilangan genap.' },
        { key: 'E', text: '$37$', optionAnalysis: 'Salah. Tidak sesuai dengan laju pertambahan selisih.' },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung selisih tingkat pertama antarsuku berurutan:\n- $5 - 3 = +2$\n- $9 - 5 = +4$\n- $15 - 9 = +6$\n- $23 - 15 = +8$\nTerlihat selisih tingkat kedua konstan sebesar $+2$. Maka selisih berikutnya adalah $8 + 2 = +10$, sehingga suku selanjutnya adalah $23 + 10 = 33$.',
        fastTrick:
          'Pola selisih bilangan genap berurutan ($+2, +4, +6, +8 \\rightarrow +10$). Langsung jumlahkan $23 + 10 = 33$.',
      },
    },
    {
      id: 'TIU-N02-MD-02',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Deret 2 Larik Selang-Seling',
      stem: 'Tentukan dua bilangan berikutnya pada barisan: $4, 20, 7, 17, 10, 14, \\dots, \\dots$',
      options: [
        { key: 'A', text: '$11$ dan $13$', optionAnalysis: 'Salah. Urutan larik ganjil dan larik genap terbalik.' },
        { key: 'B', text: '$13$ dan $11$', optionAnalysis: 'Benar. Larik ganjil bertambah $+3$ ($4, 7, 10 \\to 13$) dan larik genap berkurang $-3$ ($20, 17, 14 \\to 11$).' },
        { key: 'C', text: '$13$ dan $12$', optionAnalysis: 'Salah. Larik genap berkurang $3$, bukan $2$.' },
        { key: 'D', text: '$14$ dan $11$', optionAnalysis: 'Salah. Larik ganjil bertambah $3$, bukan $4$.' },
        { key: 'E', text: '$15$ dan $10$', optionAnalysis: 'Salah. Tidak sesuai dengan beda masing-masing larik.' },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karena barisan bergerak naik-turun secara bergantian, pisahkan suku berindeks ganjil dan genap:\n- **Larik Ganjil ($U_1, U_3, U_5, U_7$):** $4, 7, 10, \\dots$ memiliki beda konstan $+3$, sehingga $U_7 = 10 + 3 = 13$.\n- **Larik Genap ($U_2, U_4, U_6, U_8$):** $20, 17, 14, \\dots$ memiliki beda konstan $-3$, sehingga $U_8 = 14 - 3 = 11$.',
        fastTrick:
          'Tandai posisi ke-7 milik kelompok pertama ($10 + 3 = 13$) dan posisi ke-8 milik kelompok kedua ($14 - 3 = 11$).',
      },
    },
    {
      id: 'TIU-N02-MD-03',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Deret Fibonacci Dasar',
      stem: 'Bilangan yang tepat untuk melanjutkan deret $2, 3, 5, 8, 13, 21, \\dots$ adalah ....',
      options: [
        { key: 'A', text: '$29$', optionAnalysis: 'Salah. $21 + 8 = 29$ bukan penjumlahan dua suku terakhir.' },
        { key: 'B', text: '$31$', optionAnalysis: 'Salah. Merupakan bilangan prima berikutnya, bukan pola Fibonacci.' },
        { key: 'C', text: '$33$', optionAnalysis: 'Salah. Kurang $1$ dari hasil penjumlahan $13 + 21$.' },
        { key: 'D', text: '$34$', optionAnalysis: 'Benar. Pola Fibonacci ($U_n = U_{n-1} + U_{n-2}$), sehingga $13 + 21 = 34$.' },
        { key: 'E', text: '$35$', optionAnalysis: 'Salah. Lebih $1$ dari hasil penjumlahan yang benar.' },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Barisan rekursif Fibonacci didefinisikan sebagai $U_n = U_{n-1} + U_{n-2}$ untuk $n \\ge 3$:\n- $2 + 3 = 5$\n- $3 + 5 = 8$\n- $5 + 8 = 13$\n- $8 + 13 = 21$\nMaka suku berikutnya adalah $13 + 21 = 34$.',
        fastTrick:
          'Begitu melihat $2, 3, 5, 8, 13$, langsung kenali deret Fibonacci klasik dan jumlahkan dua angka paling kanan ($13 + 21 = 34$).',
      },
    },
    {
      id: 'TIU-N02-MD-04',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Operasi Campuran Periodik',
      stem: 'Nilai yang tepat untuk menggantikan tanda tanya pada deret $3, 6, 5, 10, 9, 18, ?$ adalah ....',
      options: [
        { key: 'A', text: '$17$', optionAnalysis: 'Benar. Pola bergantian $\\times 2$ lalu $- 1$, sehingga setelah $9 \\times 2 = 18$ langkah berikutnya adalah $18 - 1 = 17$.' },
        { key: 'B', text: '$19$', optionAnalysis: 'Salah. Langkah setelah perkalian $2$ adalah pengurangan $1$, bukan penjumlahan $1$.' },
        { key: 'C', text: '$27$', optionAnalysis: 'Salah. Tidak ada pola penambahan $9$.' },
        { key: 'D', text: '$36$', optionAnalysis: 'Salah. Mengulang operasi $\\times 2$ dua kali berturut-turut.' },
        { key: 'E', text: '$16$', optionAnalysis: 'Salah. Pengurangannya adalah $-1$, bukan $-2$.' },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Amati transisi tiap pasangan suku:\n- $3 \\xrightarrow{\\times 2} 6$\n- $6 \\xrightarrow{-1} 5$\n- $5 \\xrightarrow{\\times 2} 10$\n- $10 \\xrightarrow{-1} 9$\n- $9 \\xrightarrow{\\times 2} 18$\nKarena transisi terakhir adalah $\\times 2$, maka transisi berikutnya adalah $-1$, sehingga $18 - 1 = 17$.',
        fastTrick:
          'Kelompokkan berpasangan: $(3, 6), (5, 10), (9, 18)$. Tiap pasangan dikali $2$, lalu turun $1$ untuk memulai pasangan baru ($18 - 1 = 17$).',
      },
    },
    {
      id: 'TIU-N02-MD-05',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Deret Tabel Indeks Dasar',
      stem: 'Perhatikan tabel hubungan posisi suku ($n$) dan nilainya ($U_n$) berikut. Nilai yang tepat untuk mengisi tanda tanya adalah ....',
      tableData: {
        headers: ['$n$', '$1$', '$2$', '$3$', '$4$', '$10$'],
        rows: [['$U_n$', '$5$', '$8$', '$11$', '$14$', '$?$']],
      },
      options: [
        { key: 'A', text: '$17$', optionAnalysis: 'Salah. $17$ adalah nilai untuk $n=5$, padahal kolom terakhir melompat ke $n=10$.' },
        { key: 'B', text: '$27$', optionAnalysis: 'Salah. Lupa menambahkan suku awal saat menghitung $3 \\times 9$.' },
        { key: 'C', text: '$30$', optionAnalysis: 'Salah. Hanya mengalikan $3 \\times 10$ tanpa konstanta $+2$.' },
        { key: 'D', text: '$31$', optionAnalysis: 'Salah. Kesalahan hitung $30 + 1$.' },
        { key: 'E', text: '$32$', optionAnalysis: 'Benar. Rumus umum $U_n = 3n + 2$, sehingga $U_{10} = 3(10) + 2 = 32$.' },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Untuk $n = 1, 2, 3, 4$, nilai $U_n$ berturut-turut adalah $5, 8, 11, 14$ dengan beda konstan $b = 3$. Menggunakan rumus barisan aritmetika $U_n = a + (n - 1)b$:\n$$U_{10} = 5 + (10 - 1) \\times 3 = 5 + 27 = 32$$',
        fastTrick:
          'Langsung lompat dari suku terdekat $U_4 = 14$: selisih indeks $10 - 4 = 6$ langkah, maka $U_{10} = 14 + (6 \\times 3) = 32$.',
        trapWarning:
          'Jangan langsung menjawab $14 + 3 = 17$ tanpa memeriksa baris indeks $n$ di atasnya!',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N02-HOTS-01',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Kubik Tersembunyi (n^3 + 1)',
      stem: 'Tentukan bilangan yang tepat untuk melengkapi deret berikut: $2, 9, 28, 65, 126, \\dots$',
      options: [
        { key: 'A', text: '$189$', optionAnalysis: 'Salah. Penjumlahan selisih tingkat kedua yang keliru.' },
        { key: 'B', text: '$217$', optionAnalysis: 'Benar. Pola $U_n = n^3 + 1$, sehingga untuk $n = 6$ diperoleh $6^3 + 1 = 216 + 1 = 217$.' },
        { key: 'C', text: '$216$', optionAnalysis: 'Salah. $216 = 6^3$, lupa menambahkan konstanta $+1$.' },
        { key: 'D', text: '$215$', optionAnalysis: 'Salah. Pola deret ini adalah $n^3 + 1$, bukan $n^3 - 1$.' },
        { key: 'E', text: '$257$', optionAnalysis: 'Salah. Tidak sesuai dengan pertumbuhan pangkat tiga.' },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Jika diuji dengan selisih bertingkat: tingkat 1 adalah $+7, +19, +37, +61$; tingkat 2 adalah $+12, +18, +24$; tingkat 3 konstan $+6$. Karena tingkat 3 konstan sebesar $6 = 3!$, maka fungsi pembangkitnya adalah polinomial berderajat 3 ($n^3 + c$):\n- $n=1 \\Rightarrow 1^3 + 1 = 2$\n- $n=2 \\Rightarrow 2^3 + 1 = 9$\n- $n=3 \\Rightarrow 3^3 + 1 = 28$\n- $n=4 \\Rightarrow 4^3 + 1 = 65$\n- $n=5 \\Rightarrow 5^3 + 1 = 126$\n- $n=6 \\Rightarrow 6^3 + 1 = 216 + 1 = 217$.',
        fastTrick:
          'Hafalkan bilangan kubik dasar ($1, 8, 27, 64, 125, 216$). Begitu melihat angka-angka yang semuanya tepat $+1$ di atas bilangan kubik, langsung jawab $216 + 1 = 217$.',
      },
    },
    {
      id: 'TIU-N02-HOTS-02',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret 3 Larik Melompat',
      stem: 'Tentukan dua bilangan berikutnya dari barisan: $5, 100, 2, 10, 90, 4, 15, 80, 8, \\dots, \\dots$',
      options: [
        { key: 'A', text: '$16$ dan $20$', optionAnalysis: 'Salah. $16$ adalah lanjutan larik ketiga (posisi ke-12), bukan posisi ke-10 dan ke-11.' },
        { key: 'B', text: '$20$ dan $16$', optionAnalysis: 'Salah. Posisi ke-11 adalah milik larik kedua ($80 - 10 = 70$).' },
        { key: 'C', text: '$20$ dan $70$', optionAnalysis: 'Benar. Posisi ke-10 milik larik pertama ($15 + 5 = 20$) dan posisi ke-11 milik larik kedua ($80 - 10 = 70$).' },
        { key: 'D', text: '$70$ dan $20$', optionAnalysis: 'Salah. Urutan kedua suku terbalik.' },
        { key: 'E', text: '$25$ dan $70$', optionAnalysis: 'Salah. Larik pertama bertambah $+5$, bukan $+10$.' },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Barisan terdiri atas 9 suku yang terbagi menjadi 3 kelompok berulang (3 larik):\n- **Larik 1 ($U_1, U_4, U_7, U_{10}$):** $5, 10, 15 \\xrightarrow{+5} 20$\n- **Larik 2 ($U_2, U_5, U_8, U_{11}$):** $100, 90, 80 \\xrightarrow{-10} 70$\n- **Larik 3 ($U_3, U_6, U_9, U_{12}$):** $2, 4, 8 \\xrightarrow{\\times 2} 16$\nDua titik kosong berada pada posisi $U_{10}$ dan $U_{11}$, yaitu $20$ dan $70$.',
        fastTrick:
          'Kelompokkan per 3 angka: $[5, 100, 2] \\mid [10, 90, 4] \\mid [15, 80, 8]$. Maka blok ke-4 dimulai dengan $20$ dan $70$.',
      },
    },
    {
      id: 'TIU-N02-HOTS-03',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Fibonacci Modifikasi',
      stem: 'Bilangan yang tepat untuk melanjutkan barisan $3, 4, 6, 9, 14, 22, \\dots$ adalah ....',
      options: [
        { key: 'A', text: '$33$', optionAnalysis: 'Salah. Jika menggunakan selisih bertingkat $+1, +2, +3, +5, +8$, selisih berikutnya adalah $+13$ (Fibonacci), bukan $+11$.' },
        { key: 'B', text: '$34$', optionAnalysis: 'Salah. Kurang $1$ dari pola yang sebenarnya.' },
        { key: 'C', text: '$36$', optionAnalysis: 'Salah. $14 + 22 = 36$ lupa dikurangi $1$.' },
        { key: 'D', text: '$35$', optionAnalysis: 'Benar. Pola $U_n = U_{n-1} + U_{n-2} - 1$, sehingga $14 + 22 - 1 = 35$.' },
        { key: 'E', text: '$37$', optionAnalysis: 'Salah. Menggunakan $+1$ alih-alih $-1$.' },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Uji hubungan rekursif dua suku sebelumnya:\n- $3 + 4 - 1 = 6$\n- $4 + 6 - 1 = 9$\n- $6 + 9 - 1 = 14$\n- $9 + 14 - 1 = 22$\nMaka suku berikutnya adalah $14 + 22 - 1 = 35$.\n*(Catatan: Jika dilihat dari selisih antarsuku, bedanya adalah $+1, +2, +3, +5, +8$ yang membentuk deret Fibonacci, sehingga beda berikutnya $+13$ dan $22 + 13 = 35$).*',
        fastTrick:
          'Dua cara sama cepatnya: jumlahkan dua angka terakhir lalu kurangi $1$ ($14 + 22 - 1 = 35$), atau lihat selisihnya yang membentuk Fibonacci ($8 + 5 = 13 \\Rightarrow 22 + 13 = 35$).',
      },
    },
    {
      id: 'TIU-N02-HOTS-04',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Pecahan Dua Pola Terpisah',
      stem: 'Tentukan pecahan yang tepat untuk melengkapi deret berikut: $\\frac{1}{2}, \\frac{3}{5}, \\frac{6}{10}, \\frac{10}{17}, \\frac{15}{26}, \\dots$',
      options: [
        { key: 'A', text: '$\\frac{21}{37}$', optionAnalysis: 'Benar. Pembilang bertambah $+2, +3, +4, +5 \\to +6 = 21$, sedangkan penyebut berpola $n^2 + 1 \\to 6^2 + 1 = 37$.' },
        { key: 'B', text: '$\\frac{20}{37}$', optionAnalysis: 'Salah. Pembilang seharusnya $15 + 6 = 21$, bukan $20$.' },
        { key: 'C', text: '$\\frac{21}{35}$', optionAnalysis: 'Salah. Penyebut bertambah $+3, +5, +7, +9 \\to +11$, sehingga $26 + 11 = 37$.' },
        { key: 'D', text: '$\\frac{21}{36}$', optionAnalysis: 'Salah. $36 = 6^2$, lupa menambahkan $+1$.' },
        { key: 'E', text: '$\\frac{22}{39}$', optionAnalysis: 'Salah. Kesalahan pada perhitungan selisih pembilang dan penyebut.' },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pada deret pecahan, pisahkan analisis pembilang dan penyebut secara independen:\n- **Pembilang:** $1, 3, 6, 10, 15$ memiliki beda $+2, +3, +4, +5$. Beda berikutnya $+6 \\Rightarrow 15 + 6 = 21$.\n- **Penyebut:** $2, 5, 10, 17, 26$ memiliki beda bilangan ganjil $+3, +5, +7, +9$ (atau fungsi $n^2 + 1$). Beda berikutnya $+11 \\Rightarrow 26 + 11 = 37$.\nJadi pecahan berikutnya adalah $\\frac{21}{37}$.',
        fastTrick:
          'Cek pembilang dulu ($15 + 6 = 21$) untuk langsung mengeliminasi opsi B dan E, lalu cek penyebut ($26 + 11 = 37$).',
      },
    },
    {
      id: 'TIU-N02-HOTS-05',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Jebakan Selisih Bilangan Prima',
      stem: 'Nilai yang tepat untuk melanjutkan barisan $11, 13, 16, 21, 28, 39, \\dots$ adalah ....',
      options: [
        { key: 'A', text: '$50$', optionAnalysis: 'Salah. Menganggap selisihnya bilangan ganjil biasa ($+11$ lagi).' },
        { key: 'B', text: '$54$', optionAnalysis: 'Salah. Menganggap selisihnya $+15$, padahal $9$ dan $15$ bukan bilangan prima.' },
        { key: 'C', text: '$56$', optionAnalysis: 'Salah. Menggunakan beda $+17$ dengan melompati bilangan prima $13$.' },
        { key: 'D', text: '$51$', optionAnalysis: 'Salah. Kesalahan penjumlahan $39 + 12$.' },
        { key: 'E', text: '$52$', optionAnalysis: 'Benar. Selisih antarsuku adalah barisan bilangan prima ($+2, +3, +5, +7, +11$), sehingga beda berikutnya $+13$ dan $39 + 13 = 52$.' },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Periksa selisih antarsuku secara teliti:\n- $13 - 11 = +2$\n- $16 - 13 = +3$\n- $21 - 16 = +5$\n- $28 - 21 = +7$\n- $39 - 28 = +11$\nPerhatikan bahwa angka $9$ dilewati setelah $7$! Ini membuktikan polanya bukan bilangan ganjil, melainkan **barisan bilangan prima** ($2, 3, 5, 7, 11, 13, 17, \\dots$). Bilangan prima setelah $11$ adalah $13$, maka $39 + 13 = 52$.',
        trapWarning:
          'Jebakan klasik SKD: selisih $+2, +3, +5, +7$ sering mengecoh peserta menjadi $+9$. Selalu cek suku ke-5 ($28 + 11 = 39$) untuk memastikan apakah $9$ dilewati.',
      },
    },
    {
      id: 'TIU-N02-HOTS-06',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Operasi Campuran Bertumbuh (x n + n)',
      stem: 'Bilangan yang tepat untuk melengkapi deret $1, 2, 6, 21, 88, \\dots$ adalah ....',
      options: [
        { key: 'A', text: '$357$', optionAnalysis: 'Salah. Masih mengalikan dengan $4$, padahal pengalinya naik menjadi $5$.' },
        { key: 'B', text: '$445$', optionAnalysis: 'Benar. Pola $U_{n+1} = U_n \\times n + n$, sehingga $88 \\times 5 + 5 = 440 + 5 = 445$.' },
        { key: 'C', text: '$440$', optionAnalysis: 'Salah. Hanya mengalikan $88 \\times 5$ tanpa menambahkan $5$.' },
        { key: 'D', text: '$444$', optionAnalysis: 'Salah. Menambahkan $4$ alih-alih $5$.' },
        { key: 'E', text: '$534$', optionAnalysis: 'Salah. Mengalikan dengan $6$ terlalu dini.' },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Lonjakan angka yang sangat cepat ($21 \\to 88$) menandakan operasi perkalian:\n- $1 \\times 1 + 1 = 2$\n- $2 \\times 2 + 2 = 6$\n- $6 \\times 3 + 3 = 21$\n- $21 \\times 4 + 4 = 88$\nPola umum pada langkah ke-$k$ adalah dikali $k$ lalu ditambah $k$. Untuk langkah ke-5: $88 \\times 5 + 5 = 440 + 5 = 445$.',
        fastTrick:
          'Lihat digit satuan: $88 \\times 5$ pasti berakhiran $0$, lalu $+ 5$ menghasilkan digit satuan **$5$**. Satu-satunya opsi berakhiran $5$ adalah $445$.',
      },
    },
    {
      id: 'TIU-N02-HOTS-07',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Dua Titik Kosong di Tengah Deret',
      stem: 'Tentukan dua bilangan yang tepat untuk mengisi bagian yang kosong pada barisan: $4, 8, \\dots, 22, 32, \\dots, 58$',
      options: [
        { key: 'A', text: '$12$ dan $42$', optionAnalysis: 'Salah. Jika titik pertama $12$, maka $12 + 10 = 22$, sehingga polanya menjadi $+4, +4, +10$ yang tidak konsisten.' },
        { key: 'B', text: '$15$ dan $45$', optionAnalysis: 'Salah. $15 + 7 = 22$ merusak pola kenaikan selisih genap.' },
        { key: 'C', text: '$14$ dan $44$', optionAnalysis: 'Benar. Selisih bertingkat $+4, +6, +8, +10, +12, +14$ menghubungkan seluruh suku dari $4$ hingga $58$ secara presisi.' },
        { key: 'D', text: '$16$ dan $46$', optionAnalysis: 'Salah. $8 + 8 = 16$, lalu $16 + 6 = 22$ berbalik turun.' },
        { key: 'E', text: '$14$ dan $42$', optionAnalysis: 'Salah. Bilangan pertama benar ($14$), tetapi bilangan kedua seharusnya $32 + 12 = 44$.' },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Gunakan jangkar suku yang berdekatan di tengah ($22$ dan $32$):\n- Selisih $32 - 22 = +10$\n- Selisih awal $8 - 4 = +4$\nAgar transisi dari $+4$ menuju $+10$ terbagi dalam dua langkah yang simetris, bedanya adalah $+6$ dan $+8$:\n- $8 + 6 = 14$, lalu cek $14 + 8 = 22$ (cocok).\n- Lanjutkan setelah $+10$ dengan $+12$: $32 + 12 = 44$, lalu cek $44 + 14 = 58$ (cocok sempurna).',
        fastTrick:
          'Jadikan selisih tengah ($32 - 22 = 10$) dan selisih awal ($8 - 4 = 4$) sebagai patokan untuk langsung menebak kenaikan $+2$ tiap langkah.',
      },
    },
    {
      id: 'TIU-N02-HOTS-08',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Geometri Rasio Negatif',
      stem: 'Bilangan yang tepat untuk melanjutkan barisan $64, -32, 16, -8, 4, -2, \\dots$ adalah ....',
      options: [
        { key: 'A', text: '$1$', optionAnalysis: 'Benar. Barisan geometri dengan rasio $r = -\\frac{1}{2}$, sehingga $-2 \\times \\left(-\\frac{1}{2}\\right) = 1$.' },
        { key: 'B', text: '$-1$', optionAnalysis: 'Salah. Tanda suku bergantian positif-negatif; setelah $-2$ (negatif) harus positif.' },
        { key: 'C', text: '$0$', optionAnalysis: 'Salah. Barisan geometri tidak pernah mencapai nol dari suku tak nol.' },
        { key: 'D', text: '$\\frac{1}{2}$', optionAnalysis: 'Salah. $-2$ dibagi $-2$ menghasilkan $1$, bukan $\\frac{1}{2}$.' },
        { key: 'E', text: '$-\\frac{1}{2}$', optionAnalysis: 'Salah. Baik nilai maupun tandanya keliru.' },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Hitung rasio antarsuku berurutan:\n$$r = \\frac{-32}{64} = \\frac{16}{-32} = \\frac{-8}{16} = -\\frac{1}{2}$$\nMaka suku ketujuh adalah:\n$$U_7 = (-2) \\times \\left(-\\frac{1}{2}\\right) = +1$$',
        fastTrick:
          'Abaikan tanda dulu: tiap langkah dibagi $2$ ($64 \\to 32 \\to 16 \\to 8 \\to 4 \\to 2 \\to 1$). Lalu cek tanda selang-seling ($+, -, +, -, +, -, +$), hasilnya $+1$.',
      },
    },
    {
      id: 'TIU-N02-HOTS-09',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Tabel Model 1A (Indeks n Melompat Linear)',
      stem: 'Perhatikan tabel barisan bilangan berikut. Nilai yang tepat untuk menggantikan tanda tanya pada kolom terakhir adalah ....',
      tableData: {
        headers: ['$n$', '$2$', '$5$', '$9$', '$14$', '$30$'],
        rows: [['$U_n$', '$3$', '$18$', '$38$', '$63$', '$?$']],
      },
      options: [
        { key: 'A', text: '$88$', optionAnalysis: 'Salah. Hanya menambahkan selisih sebelumnya ($63 + 25 = 88$) tanpa memperhatikan lompatan $n$ dari $14$ ke $30$.' },
        { key: 'B', text: '$93$', optionAnalysis: 'Salah. Menambahkan $30$ langsung ke $63$.' },
        { key: 'C', text: '$138$', optionAnalysis: 'Salah. Menghitung $30 \\times 5 - 12$.' },
        { key: 'D', text: '$143$', optionAnalysis: 'Benar. Laju perubahan per indeks konstan $b = 5$, sehingga $U_{30} = 63 + (30 - 14) \\times 5 = 63 + 80 = 143$.' },
        { key: 'E', text: '$150$', optionAnalysis: 'Salah. Hanya menghitung $30 \\times 5$ tanpa konstanta pengurang.' },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Periksa laju perubahan nilai terhadap perubahan indeks $\\left(\\frac{\\Delta U_n}{\\Delta n}\\right)$:\n- Kolom 1 ke 2: $\\frac{18 - 3}{5 - 2} = \\frac{15}{3} = 5$\n- Kolom 2 ke 3: $\\frac{38 - 18}{9 - 5} = \\frac{20}{4} = 5$\n- Kolom 3 ke 4: $\\frac{63 - 38}{14 - 9} = \\frac{25}{5} = 5$\nKarena laju per satu langkah indeks konstan ($b = 5$), persamaan fungsinya adalah $U_n = 5n + c$. Substitusi $n=2, U_2=3 \\Rightarrow 3 = 10 + c \\Rightarrow c = -7$. Maka $U_{30} = 5(30) - 7 = 143$.',
        fastTrick:
          'Begitu tahu bedanya $5$ per langkah indeks, langsung lompat dari kolom terdekat ($n=14, U_{14}=63$): jaraknya $30 - 14 = 16$ langkah, jadi $63 + (16 \\times 5) = 143$.',
        trapWarning:
          'Jangan terkecoh dengan selisih baris bawah ($+15, +20, +25$) lalu menebak $+30$ ($63 + 30 = 93$). Itu jebakan utama soal Deret Tabel!',
      },
    },
    {
      id: 'TIU-N02-HOTS-10',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Tabel Model 1B (Indeks Melompat & Nilai Negatif)',
      stem: 'Diketahui data barisan aritmetika dalam bentuk tabel sebagai berikut. Nilai $U_{50}$ yang tepat adalah ....',
      tableData: {
        headers: ['$n$', '$3$', '$7$', '$12$', '$20$', '$50$'],
        rows: [['$U_n$', '$-5$', '$7$', '$22$', '$46$', '$?$']],
      },
      options: [
        { key: 'A', text: '$130$', optionAnalysis: 'Salah. Kesalahan menghitung $(50 - 20) \\times 3 + 40$.' },
        { key: 'B', text: '$136$', optionAnalysis: 'Benar. Beda per indeks adalah $b = 3$, sehingga $U_{50} = 46 + (50 - 20) \\times 3 = 46 + 90 = 136$.' },
        { key: 'C', text: '$146$', optionAnalysis: 'Salah. Menganggap $b = 3,33$ atau menambah $100$.' },
        { key: 'D', text: '$150$', optionAnalysis: 'Salah. Hanya mengalikan $50 \\times 3$.' },
        { key: 'E', text: '$70$', optionAnalysis: 'Salah. Menambahkan selisih kolom sebelumnya ($+24$) tanpa melihat lompatan $n$ ke $50$.' },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Hitung beda per satu satuan indeks:\n- $\\frac{7 - (-5)}{7 - 3} = \\frac{12}{4} = 3$\n- $\\frac{22 - 7}{12 - 7} = \\frac{15}{5} = 3$\n- $\\frac{46 - 22}{20 - 12} = \\frac{24}{8} = 3$\nRumus umum: $U_n = 3n - 14$. Untuk $n = 50$: $U_{50} = 3(50) - 14 = 150 - 14 = 136$.',
        fastTrick:
          'Lompat langsung dari $n = 20$ ($U_{20} = 46$) ke $n = 50$ ($30$ langkah): $46 + (30 \\times 3) = 46 + 90 = 136$.',
      },
    },
    {
      id: 'TIU-N02-HOTS-11',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Tabel Model 2A (Hubungan Vertikal Kuadrat)',
      stem: 'Perhatikan pola hubungan antara $n$ dan $U_n$ pada tabel berikut. Bilangan yang tepat untuk mengisi tanda tanya adalah ....',
      tableData: {
        headers: ['Suku ke-$n$', '$2$', '$4$', '$7$', '$10$', '$14$'],
        rows: [['Nilai ($U_n$)', '$6$', '$20$', '$56$', '$110$', '$?$']],
      },
      options: [
        { key: 'A', text: '$164$', optionAnalysis: 'Salah. Menambahkan $+54$ secara linear tanpa melihat hubungan kuadrat dengan $n$.' },
        { key: 'B', text: '$196$', optionAnalysis: 'Salah. $196 = 14^2$, lupa menambahkan $14$.' },
        { key: 'C', text: '$210$', optionAnalysis: 'Benar. Pola vertikal $U_n = n(n + 1) = n^2 + n$, sehingga untuk $n = 14$ diperoleh $14 \\times 15 = 210$.' },
        { key: 'D', text: '$224$', optionAnalysis: 'Salah. Menghitung $14 \\times 16$.' },
        { key: 'E', text: '$182$', optionAnalysis: 'Salah. Menghitung $14 \\times 13 = n(n - 1)$.' },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Jika diuji laju linear $\\frac{\\Delta U_n}{\\Delta n}$, hasilnya berubah ($\\frac{14}{2}=7$, $\\frac{36}{3}=12$, $\\frac{54}{3}=18$), artinya polanya bukan linear melainkan **hubungan vertikal langsung** antara $n$ dan $U_n$:\n- $n = 2 \\Rightarrow 2 \\times 3 = 6$\n- $n = 4 \\Rightarrow 4 \\times 5 = 20$\n- $n = 7 \\Rightarrow 7 \\times 8 = 56$\n- $n = 10 \\Rightarrow 10 \\times 11 = 110$\nRumus umumnya adalah $U_n = n(n + 1)$, sehingga untuk $n = 14$: $14 \\times 15 = 210$.',
        fastTrick:
          'Uji langsung kolom mudah $n = 10 \\to 110 = 10 \\times 11$. Langsung terapkan ke $n = 14 \\to 14 \\times 15 = 210$.',
      },
    },
    {
      id: 'TIU-N02-HOTS-12',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Tabel Model 2B (Fungsi Kuadrat 2n^2 - 1)',
      stem: 'Tentukan nilai yang tepat untuk melengkapi tabel barisan non-linear berikut:',
      tableData: {
        headers: ['$n$', '$1$', '$3$', '$5$', '$6$', '$9$'],
        rows: [['$U_n$', '$1$', '$17$', '$49$', '$71$', '$?$']],
      },
      options: [
        { key: 'A', text: '$80$', optionAnalysis: 'Salah. Menggunakan $n^2 - 1$ tanpa faktor pengali $2$.' },
        { key: 'B', text: '$115$', optionAnalysis: 'Salah. Kesalahan ekstrapolasi linear.' },
        { key: 'C', text: '$162$', optionAnalysis: 'Salah. Menghitung $2(9^2) = 162$ tanpa dikurangi $1$.' },
        { key: 'D', text: '$163$', optionAnalysis: 'Salah. Menggunakan $+1$ alih-alih $-1$.' },
        { key: 'E', text: '$161$', optionAnalysis: 'Benar. Pola vertikal $U_n = 2n^2 - 1$, sehingga untuk $n = 9$ diperoleh $2(81) - 1 = 161$.' },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Bandingkan setiap nilai $U_n$ terhadap kuadrat dari $n$ ($n^2$):\n- $n = 1 \\ (n^2=1) \\Rightarrow 2(1) - 1 = 1$\n- $n = 3 \\ (n^2=9) \\Rightarrow 2(9) - 1 = 17$\n- $n = 5 \\ (n^2=25) \\Rightarrow 2(25) - 1 = 49$\n- $n = 6 \\ (n^2=36) \\Rightarrow 2(36) - 1 = 71$\nMaka untuk $n = 9 \\ (n^2=81)$: $U_9 = 2(81) - 1 = 162 - 1 = 161$.',
        fastTrick:
          'Cek kolom $n = 5 \\to 49$ (dekat $2 \\times 25 = 50$) dan $n = 6 \\to 71$ (dekat $2 \\times 36 = 72$). Polanya jelas $2n^2 - 1$.',
      },
    },
    {
      id: 'TIU-N02-HOTS-13',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Tabel Model 3A (Matriks 3x3 Horizontal)',
      stem: 'Perhatikan pola bilangan dalam tabel matriks $3 \\times 3$ berikut. Bilangan yang tepat untuk mengisi tanda tanya adalah ....',
      tableData: {
        headers: ['Kolom 1', 'Kolom 2', 'Kolom 3'],
        rows: [
          ['$4$', '$7$', '$25$'],
          ['$6$', '$5$', '$27$'],
          ['$8$', '$9$', '$?$'],
        ],
      },
      options: [
        { key: 'A', text: '$69$', optionAnalysis: 'Benar. Pola tiap baris adalah $(\\text{Kolom } 1 \\times \\text{Kolom } 2) - 3 = \\text{Kolom } 3$, sehingga $(8 \\times 9) - 3 = 69$.' },
        { key: 'B', text: '$72$', optionAnalysis: 'Salah. Hanya mengalikan $8 \\times 9$ tanpa dikurangi $3$.' },
        { key: 'C', text: '$75$', optionAnalysis: 'Salah. Menambahkan $3$ alih-alih mengurangi $3$.' },
        { key: 'D', text: '$29$', optionAnalysis: 'Salah. Menganggap Kolom 3 bertambah $+2$ ($25, 27, 29$) tanpa relasi dengan Kolom 1 dan 2.' },
        { key: 'E', text: '$66$', optionAnalysis: 'Salah. Mengurangi $6$ alih-alih $3$.' },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pada matriks $3 \\times 3$ tanpa label $n$, uji relasi aritmetika antar-elemen pada setiap baris:\n- **Baris 1:** $(4 \\times 7) - 3 = 28 - 3 = 25$\n- **Baris 2:** $(6 \\times 5) - 3 = 30 - 3 = 27$\nKarena operasi $(\\text{Kolom } 1 \\times \\text{Kolom } 2) - 3$ konsisten pada dua baris pertama, terapkan pada Baris 3:\n- **Baris 3:** $(8 \\times 9) - 3 = 72 - 3 = 69$.',
        fastTrick:
          'Kalikan dua angka di kiri ($4 \\times 7 = 28$, $6 \\times 5 = 30$), lalu lihat selisihnya dengan angka kanan (selalu $-3$).',
      },
    },
    {
      id: 'TIU-N02-HOTS-14',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Tabel Model 3B (Matriks 3x3 Vertikal)',
      stem: 'Tentukan bilangan yang tepat untuk melengkapi sel kosong pada matriks bilangan berikut:',
      tableData: {
        headers: ['A', 'B', 'C'],
        rows: [
          ['$3$', '$5$', '$4$'],
          ['$7$', '$6$', '$9$'],
          ['$22$', '$31$', '$?$'],
        ],
      },
      options: [
        { key: 'A', text: '$35$', optionAnalysis: 'Salah. Menghitung $(4 \\times 9) - 1$, padahal pola kolom adalah $+1$.' },
        { key: 'B', text: '$36$', optionAnalysis: 'Salah. Hanya mengalikan $4 \\times 9$ tanpa menambahkan $1$.' },
        { key: 'C', text: '$40$', optionAnalysis: 'Salah. Menghitung $(4 \\times 9) + 4$.' },
        { key: 'D', text: '$37$', optionAnalysis: 'Benar. Pola vertikal $(\\text{Baris } 1 \\times \\text{Baris } 2) + 1 = \\text{Baris } 3$, sehingga $(4 \\times 9) + 1 = 37$.' },
        { key: 'E', text: '$14$', optionAnalysis: 'Salah. Menjumlahkan $4 + 9 + 1$, tidak berlaku untuk kolom A ($3 + 7 + 1 \\ne 22$).' },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Jika pembacaan mendatar (baris) tidak menghasilkan pola yang konsisten, ubah arah analisis menjadi **vertikal (per kolom)**:\n- **Kolom A:** $(3 \\times 7) + 1 = 21 + 1 = 22$\n- **Kolom B:** $(5 \\times 6) + 1 = 30 + 1 = 31$\nTerapkan aturan yang sama pada Kolom C:\n- **Kolom C:** $(4 \\times 9) + 1 = 36 + 1 = 37$.',
        fastTrick:
          'Angka di baris paling bawah jauh lebih besar daripada dua baris di atasnya—ini sinyal kuat bahwa operasi berlangsung dari **atas ke bawah**.',
      },
    },
    {
      id: 'TIU-N02-HOTS-15',
      moduleId: 'TIU-N02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Deret Tabel Model 3C (Matriks 3x4 Operasi Campuran)',
      stem: 'Perhatikan tabel matriks $3 \\times 4$ berikut. Bilangan yang tepat untuk mengisi tanda tanya adalah ....',
      tableData: {
        headers: ['K1', 'K2', 'K3', 'K4'],
        rows: [
          ['$12$', '$4$', '$5$', '$8$'],
          ['$18$', '$6$', '$7$', '$10$'],
          ['$24$', '$3$', '$4$', '$?$'],
        ],
      },
      options: [
        { key: 'A', text: '$11$', optionAnalysis: 'Salah. Kesalahan hitung $(24 \\div 3) + 3$.' },
        { key: 'B', text: '$12$', optionAnalysis: 'Benar. Pola horizontal $(\\text{K1} \\div \\text{K2}) + \\text{K3} = \\text{K4}$, sehingga $(24 \\div 3) + 4 = 8 + 4 = 12$.' },
        { key: 'C', text: '$14$', optionAnalysis: 'Salah. Menganggap K4 bertambah $+2$ ($8, 10, 12$) lalu menambah lagi.' },
        { key: 'D', text: '$25$', optionAnalysis: 'Salah. Menghitung $24 - 3 + 4$.' },
        { key: 'E', text: '$31$', optionAnalysis: 'Salah. Menjumlahkan $24 + 3 + 4$.' },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Perhatikan bahwa pada setiap baris, bilangan di K1 habis dibagi oleh bilangan di K2:\n- **Baris 1:** $(12 \\div 4) + 5 = 3 + 5 = 8$\n- **Baris 2:** $(18 \\div 6) + 7 = 3 + 7 = 10$\nMaka untuk Baris 3:\n- **Baris 3:** $(24 \\div 3) + 4 = 8 + 4 = 12$.',
        fastTrick:
          'Setiap kali melihat pasangan kolom yang saling habis membagi ($12$ dan $4$, $18$ dan $6$, $24$ dan $3$), langsung uji operasi pembagian terlebih dahulu.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N02-01',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Bagaimana rumus cepat mengerjakan Deret Tabel dengan indeks $n$ yang melompat secara linear?',
      back: '1. Hitung beda per indeks: $b = \\frac{\\Delta U_n}{\\Delta n}$\n2. Lompat langsung dari suku terdekat: $U_{\\text{target}} = U_{\\text{dekat}} + (n_{\\text{target}} - n_{\\text{dekat}}) \\times b$',
      memoryHook: 'Jangan cari U1! Langsung lompat dari suku terdekat yang sudah ada di tabel.',
    },
    {
      id: 'FC-TIU-N02-02',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Apa yang harus dilakukan jika pada Deret Tabel nilai $\\frac{\\Delta U_n}{\\Delta n}$ tidak konstan?',
      back: 'Ubah arah pembacaan menjadi vertikal (dari $n$ atas ke $U_n$ bawah) dan uji pola kuadrat/kubik seperti $U_n = n^2 \\pm k$ atau $U_n = n(n+1)$.',
      memoryHook: 'Horizontal gagal -> Vertikal kuadrat!',
    },
    {
      id: 'FC-TIU-N02-03',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Sebutkan 8 bilangan prima pertama yang sering dijadikan selisih jebakan pada soal deret!',
      back: '$2, 3, 5, 7, 11, 13, 17, 19$',
      memoryHook: 'Ingat: setelah 2, 3, 5, 7 angka berikutnya 11 (angka 9 BUKAN prima!).',
    },
    {
      id: 'FC-TIU-N02-04',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Hafalkan bilangan kubik ($n^3$) dari $1^3$ sampai $7^3$!',
      back: '$1^3=1, \\ 2^3=8, \\ 3^3=27, \\ 4^3=64, \\ 5^3=125, \\ 6^3=216, \\ 7^3=343$',
      memoryHook: '1 - 8 - 27 - 64 - 125 - 216 - 343.',
    },
    {
      id: 'FC-TIU-N02-05',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Apa ciri utama barisan yang harus dipecah menjadi 2 larik atau 3 larik?',
      back: 'Angka bergerak naik-turun secara bergantian atau memiliki dua sub-pola yang bertentangan (misal satu naik pelan, satu turun cepat).',
      memoryHook: 'Naik-turun zig-zag = Pecah larik!',
    },
    {
      id: 'FC-TIU-N02-06',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Tuliskan rumus umum Deret Fibonacci Dasar dan Fibonacci Modifikasi!',
      back: 'Dasar: $U_n = U_{n-1} + U_{n-2}$\nModifikasi: $U_n = U_{n-1} + U_{n-2} \\pm c$',
      memoryHook: 'Jumlahkan dua suku di kirinya (lalu cek apakah ditambah/dikurangi konstanta kecil).',
    },
    {
      id: 'FC-TIU-N02-07',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Bagaimana strategi menyelesaikan soal deret berbentuk pecahan $\\frac{a}{b}, \\frac{c}{d}, \\frac{e}{f}$?',
      back: 'Jangan disamakan penyebutnya! Pisahkan pembilang dan penyebut menjadi dua deret bilangan bulat yang berdiri sendiri.',
      memoryHook: 'Atas urus atas, bawah urus bawah.',
    },
    {
      id: 'FC-TIU-N02-08',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Jika selisih tingkat kedua konstan sebesar $c_2$, bagaimana menentukan koefisien $a$ pada fungsi kuadrat $U_n = an^2 + bn + c$?',
      back: '$2a = c_2 \\Rightarrow a = \\frac{c_2}{2}$',
      memoryHook: 'Turunan kedua $an^2$ adalah $2a$.',
    },
    {
      id: 'FC-TIU-N02-09',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Apa tanda khas soal Matriks Tabel $3 \\times 3$ memiliki pola operasi vertikal (atas ke bawah)?',
      back: 'Angka pada baris paling bawah jauh lebih besar (hasil kali/pangkat) atau jauh lebih kecil (hasil bagi/selisih) dibanding dua baris di atasnya.',
      memoryHook: 'Baris bawah ekstrem = Operasi dari atas ke bawah.',
    },
    {
      id: 'FC-TIU-N02-10',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Bagaimana cara menyederhanakan deret geometri yang tandanya berganti-ganti ($+, -, +, -$)?',
      back: 'Hitung nilai mutlak angkanya terlebih dahulu tanpa tanda negatif, lalu tentukan tanda akhir berdasarkan posisi genap/ganjil.',
      memoryHook: 'Pisahkan besar angka dari tanda plus-minusnya.',
    },
    {
      id: 'FC-TIU-N02-11',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Apa langkah pertama saat menghadapi deret dengan dua titik kosong di tengah ($a, b, \\dots, c, d, \\dots, e$)?',
      back: 'Gunakan pasangan suku berdekatan yang diketahui ($a$ ke $b$, dan $c$ ke $d$) sebagai jangkar untuk menentukan laju selisih.',
      memoryHook: 'Kunci jangkar pasangan yang bersebelahan dulu.',
    },
    {
      id: 'FC-TIU-N02-12',
      moduleId: 'TIU-N02',
      category: 'TIU',
      front: 'Kapan kita harus langsung menguji operasi perkalian bertumbuh ($\\times 1, \\times 2, \\times 3, \\times 4$)?',
      back: 'Ketika selisih antarsuku melonjak secara eksponensial (misal $1, 2, 6, 21, 88$) dalam 4–5 langkah saja.',
      memoryHook: 'Lonjakan 4x lipat dalam sekali langkah = Uji perkalian bertumbuh.',
    },
  ],
};
