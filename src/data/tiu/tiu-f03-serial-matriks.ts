import { StudyModule } from '@/types/skd';

export const tiuF03SerialMatriks: StudyModule = {
  id: 'TIU-F03',
  category: 'TIU',
  order: 21,
  title: 'Figural: Serial & Matriks 3x3',
  subtitle:
    'Membedah deret progresi berjenjang (rotasi, translasi, paritas) dan operasi baris/kolom matriks 3x3 (overlay, XOR, irisan, Sudoku atribut, dan aljabar elemen) via SVG parametrik.',
  estimatedMinutes: 50,
  blueprint: [
  {
    "type": "summary",
    "title": "Bagian 1: Mengenal Soal Gambar Beruntun dan Kotak 3x3 dari Nol",
    "content": "Dalam kehidupan sehari-hari, kita sering melihat gambar atau benda yang berubah secara teratur dari satu tahap ke tahap berikutnya. Bayangkan Anda melihat empat foto jam dinding yang diambil setiap tiga jam sekali, atau melihat ubin lantai di teras rumah yang disusun dengan pola warna selang-seling. Dari gambar pertama hingga gambar keempat, perubahan yang terjadi tidak acak, melainkan mengikuti satu aturan yang pasti sehingga kita bisa menebak gambar kelima tanpa perlu melihatnya terlebih dahulu.\n\nPada ujian Seleksi Kompetensi Dasar (SKD) Calon Pegawai Negeri Sipil (CPNS), kemampuan melihat keteraturan gambar tersebut diuji melalui dua jenis soal utama, yaitu deret gambar beruntun (serial) dan tabel kotak berukuran 3 baris kali 3 kolom (matriks 3x3). Soal-soal ini tidak menguji kemampuan menggambar atau berhitung rumit, melainkan menguji ketelitian Anda dalam menemukan aturan perubahan tersembunyi di balik gambar yang tampak sederhana.\n\nAgar tidak bingung saat melihat soal penuh simbol, Anda hanya perlu mengenali lima unsur dasar pembentuk gambar, yaitu: (1) bentuk bangun (seperti lingkaran, persegi, segitiga, atau garis), (2) warna isi (putih, abu-abu, atau hitam), (3) letak atau posisi benda di dalam kotak, (4) arah hadap (atas, kanan, bawah, kiri), dan (5) jumlah benda di dalam kotak. Semua soal gambar tersulit sekali pun hanyalah gabungan dari perubahan lima unsur dasar ini.",
    "keyPoints": [
      "**Konsep dasar:** Setiap gambar berikutnya selalu lahir dari aturan perubahan yang teratur, bukan perubahan acak.",
      "**Dua bentuk soal utama:** Deret gambar beruntun ke samping (menentukan kotak keempat atau kelima) dan tabel kotak 3x3 (menentukan isi kotak bertanda tanya `?`).",
      "**Lima unsur dasar yang wajib diamati:** Bentuk bangun, warna isi, letak di dalam kotak, arah hadap, dan jumlah benda.",
      "**Cara kerja dari nol:** Jangan menebak keseluruhan gambar sekaligus; pisahkan pengamatan menjadi satu unsur demi satu unsur."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Kamus Simbol & Aturan Tunggal Putaran Tetap pada Deret Gambar",
    "content": "Sebelum masuk ke aturan deret gambar, mari kita pahami simbol-simbol yang sering muncul pada pembahasan soal agar Anda bisa membacanya dengan lancar. Pertama, rumus **$G_n = T_n(G_{n-1})$**: huruf **$G$** berarti Gambar, huruf kecil **$_n$** berarti urutan ke berapa, dan **$T_n$** berarti aturan perubahan pada langkah ke-n. Kalimat sehari-harinya adalah: **\"Gambar urutan baru selalu didapat dengan menerapkan aturan perubahan pada gambar tepat sebelumnya.\"** Kedua, simbol panah kanan **$\\to$** (dibaca: **\"berubah menjadi\"** atau **\"lalu berpindah ke\"**), misalnya `1 -> 2 -> 3` dibaca **\"satu berubah menjadi dua, lalu menjadi tiga\"**. Ketiga, simbol lingkaran kecil di atas angka **$^\\circ$** (dibaca: **\"derajat\"**), yang menyatakan besarnya putaran sudut, misalnya **$90^\\circ$** berarti seperempat putaran penuh (seperti arah jarum jam dari angka 12 ke angka 3).\n\nUntuk arah putaran, dikenal dua istilah arah yang sangat sering dipakai dalam soal gambar. Arah **searah jarum jam** (sering disingkat **CW**, dari bahasa Inggris *clockwise*) berarti arah putaran yang sama dengan bergeraknya jarum jam dinding, yaitu dari atas ke kanan, lalu ke bawah, lalu ke kiri, lalu kembali ke atas. Sebaliknya, arah **berlawanan arah jarum jam** (sering disingkat **CCW**, dari bahasa Inggris *counter-clockwise*) berarti arah putaran kebalikan dari jarum jam, yaitu dari atas ke kiri, lalu ke bawah, lalu ke kanan.\n\nPada pola paling dasar, aturan perubahan bekerja secara tetap (konstan) pada setiap langkah. Contoh sehari-harinya adalah kincir angin mainan yang berputar seperempat putaran tiap satu detik sembari Anda menambahkan satu kelereng ke dalam mangkuk setiap detik. Karena putaran dan penambahan jumlahnya selalu sama di setiap langkah, gambar berikutnya dapat dipastikan dengan sangat mudah.",
    "keyPoints": [
      "**Kamus simbol `$G_n = T_n(G_{n-1})$`:** Dibaca \"gambar ke-$n$ adalah hasil aturan perubahan pada gambar sebelumnya\".",
      "**Kamus simbol `$\\to$`:** Dibaca \"berubah menjadi\" atau \"dilanjutkan ke\", contoh: `atas -> kanan -> bawah`.",
      "**Kamus simbol `$^\\circ$`:** Dibaca \"derajat\" untuk ukuran sudut putaran; `$90^\\circ$` artinya seperempat putaran, `$180^\\circ$` artinya setengah putaran (berbalik arah), dan `$360^\\circ$` artinya satu putaran penuh kembali ke titik awal.",
      "**Aturan putaran tetap:** Amati apakah benda berputar searah jarum jam (**CW**) atau berlawanan arah jarum jam (**CCW**) dengan besar sudut yang sama di tiap kotak."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Deret Gambar Pergeseran Letak dan Pola Bergantian Dua Tahap",
    "content": "Selain berputar di tempat, sebuah benda di dalam kotak juga sering berpindah posisi dari satu sudut ke sudut lain atau dari satu sisi ke sisi lain. Aturan pergeseran posisi ini disebut **translasi** (artinya pergeseran tempat tanpa mengubah bentuk bendanya). Bayangkan seorang penjaga malam yang berjalan mengelilingi empat sudut pos jaga: mulai dari sudut kiri atas, lalu pindah ke kanan atas, ke kanan bawah, ke kiri bawah, dan pada langkah kelima kembali lagi ke sudut kiri atas.\n\nAturan berikutnya yang sering mendampingi pergeseran tempat adalah **pola bergantian dua tahap** (sering disebut pola **paritas** atau pola ganjil-genap). Contoh nyatanya dalam kehidupan sehari-hari adalah lampu kedip atau langkah kaki kiri dan kanan saat berjalan: langkah pertama kaki kiri, langkah kedua kaki kanan, langkah ketiga kaki kiri lagi, dan seterusnya.\n\nMengapa aturan dua tahap ini penting dikenali? Karena pada soal deret gambar, bentuk atau warna benda sering kali hanya bolak-balik antara dua wujud saja, misalnya lingkaran hitam lalu segitiga putih, kemudian lingkaran hitam lagi. Jadi, gambar pada urutan ganjil (kotak ke-1, ke-3, dan ke-5) pasti memiliki bentuk yang sama, sedangkan urutan genap (kotak ke-2 dan ke-4) memiliki bentuk pasangannya.",
    "keyPoints": [
      "**Pergeseran letak (translasi):** Benda berpindah menyusuri empat sudut kotak atau sepanjang satu sisi (kiri, tengah, kanan) secara teratur.",
      "**Pola bergantian dua tahap (paritas):** Ciri benda berulang pada urutan ganjil (1, 3, 5) dan berulang pada urutan genap (2, 4, 6).",
      "**Gabungan dua aturan:** Sering kali letak benda bergeser satu langkah demi satu langkah, sementara bentuk atau warnanya bergantian setiap langkah."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Deret Gambar Lompatan Bertingkat dan Gerak Ganda Berlawanan Arah",
    "content": "Jika pada Bagian 2 besar putarannya selalu sama di setiap langkah, pada tingkat menengah besar putaran atau pergeserannya bisa **bertambah secara bertingkat**. Bayangkan Anda memutar keran air: putaran pertama hanya sedikit ($45^\\circ$), putaran kedua dua kali lipat lebih besar ($90^\\circ$), putaran ketiga lebih besar lagi ($135^\\circ$), dan putaran keempat menjadi setengah lingkaran penuh ($180^\\circ$). Polanya bukan angka tetap, melainkan selisih yang membesar secara teratur.\n\nPada perhitungan sudut putaran, Anda juga akan menemukan simbol tiga garis mendatar **$\\equiv$** (dibaca: **\"setara dengan\"** atau **\"menunjuk arah yang sama dengan\"**). Simbol ini dipakai saat jumlah putaran melewati satu lingkaran penuh ($360^\\circ$). Sebagai contoh, kalimat matematika `$450^\\circ \\equiv 90^\\circ$` dibaca: **\"Putaran 450 derajat menunjuk arah yang sama persis dengan sudut 90 derajat\"**, karena $450^\\circ$ dikurangi satu putaran penuh ($360^\\circ$) bersisa $90^\\circ$.\n\nSelain lompatan bertingkat, soal deret gambar juga sering menaruh **dua benda berbeda** di dalam satu kotak yang bergerak **berlawanan arah**. Misalnya, satu titik hitam bergerak mengelilingi sudut kotak searah jarum jam (**CW**), sedangkan tanda tambah (`+`) bergerak mengelilingi sudut kotak berlawanan arah jarum jam (**CCW**). Jika Anda melihat kedua benda sekaligus, mata akan mudah tertipu. Cara menyelesaikannya adalah melacak satu benda sampai tuntas ke kotak kelima, baru melacak benda kedua secara terpisah.",
    "keyPoints": [
      "**Lompatan bertingkat:** Perubahan sudut atau jarak bertambah besar tiap langkah, misalnya `$+45^\\circ$`, lalu `$+90^\\circ$`, lalu `$+135^\\circ$`, dan berikutnya `$+180^\\circ$`.",
      "**Kamus simbol `$\\equiv$`:** Dibaca \"setara dengan\" atau \"sama arahnya dengan\"; kurangi `$360^\\circ$` jika total sudut melebihi satu putaran penuh.",
      "**Gerak ganda berlawanan arah:** Lacak benda pertama sendirian (misalnya hanya mengikuti jalur **CW**), lalu lacak benda kedua sendirian (mengikuti jalur **CCW**)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Deret Gambar Pertukaran Lapisan (Dalam ke Luar) dan Siklus Warna",
    "content": "Tidak semua deret gambar berupa benda yang berputar atau bergeser. Ada jenis soal yang bentuknya bertumpuk seperti dua lapisan: ada **bangun bingkai luar** (berukuran besar) dan **bangun isi dalam** (berukuran kecil di tengahnya). Contoh sederhananya seperti kotak kado bersusun (boneka matryoshka atau kotak makanan yang saling dimasukkan): ketika kotak paling luar dibuka, bagian yang tadinya berada di dalam kini tampil menjadi wadah utama di luar.\n\nPada aturan **pertukaran lapisan (dalam ke luar)**, bangun kecil yang berada di bagian dalam pada kotak ke-1 akan membesar dan berubah peran menjadi **bingkai luar** pada kotak ke-2. Warna aslinya bisa tetap terbawa saat ia membesar ke luar, atau mengikuti siklus warna sendiri. Sementara itu, di bagian dalamnya muncul bangun baru yang mengikuti urutan bentuk tertentu (misalnya lingkaran, persegi, segitiga, lalu kembali ke lingkaran).\n\nBersamaan dengan perpindahan lapisan, warna isi bangun biasanya mengikuti **siklus warna tiga tahap** yang berulang terus-menerus: **putih $\\to$ abu-abu $\\to$ hitam $\\to$ putih $\\to$ abu-abu**. Mengapa aturan ini sangat menguntungkan peserta ujian? Karena dengan melihat bangun bagian dalam pada kotak tepat sebelumnya saja, Anda sudah langsung tahu bentuk bingkai luar pada kotak jawaban yang dicari.",
    "keyPoints": [
      "**Aturan dalam ke luar:** Bangun kecil di bagian dalam kotak sebelumnya membesar menjadi bingkai luar pada kotak berikutnya.",
      "**Bawaan sifat asli:** Perhatikan apakah warna bangun dalam ikut terbawa saat membesar menjadi bingkai luar.",
      "**Siklus warna berulang:** Warna isi sering berputar dalam urutan tiga tahap (**putih $\\to$ abu-abu $\\to$ hitam**) secara berulang.",
      "**Siklus bentuk:** Jika bangun dalam berganti-ganti, cek urutan bentuk dari kotak 1 sampai kotak 3 (misalnya lingkaran, persegi, segitiga)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Mengenal Kotak Matriks 3x3 — Aturan Gabungan dan Irisan",
    "content": "Sekarang kita beralih ke jenis soal kedua, yaitu **matriks 3x3** (kotak besar yang berisi 3 baris mendatar dan 3 kolom menurun, sehingga ada 9 kotak kecil dan kotak kanan bawah berisi tanda tanya `?`). Cara membacanya paling umum adalah dari kiri ke kanan pada setiap baris: **Kolom 1 digabung atau dibandingkan dengan Kolom 2 untuk menghasilkan Kolom 3**. Baris 1 dan Baris 2 bertugas sebagai contoh pembuktian aturan, sedangkan Baris 3 adalah tempat Anda menerapkan aturan yang sama untuk mencari isi kotak `?`.\n\nPada kelompok soal penggabungan visual, ada dua simbol operasi himpunan yang wajib Anda hafal artinya. Pertama, simbol lengkung menghadap ke atas **$\\cup$** (disebut **Gabungan** atau dalam soal gambar disebut **Overlay**; dibaca: **\"digabung semua menjadi satu\"**). Contoh sehari-harinya adalah dua lembar plastik bening yang masing-masing bergambar garis berbeda: jika kedua plastik itu ditumpuk menjadi satu, seluruh garis dari plastik pertama dan plastik kedua akan terlihat semuanya di Kolom 3.\n\nKedua, simbol lengkung menghadap ke bawah **$\\cap$** (disebut **Irisan**; dibaca: **\"diambil bagian yang sama-sama ada di keduanya saja\"**). Contoh nyatanya adalah mencari hari libur bersama dua orang teman: jika Andi hanya bisa hari Senin dan Selasa, sedangkan Budi hanya bisa hari Selasa dan Rabu, maka hari yang bisa dihadiri bersama hanyalah hari **Selasa**. Begitu pula pada kotak matriks: hanya garis atau petak yang sama-sama muncul di Kolom 1 dan Kolom 2 yang akan dipertahankan di Kolom 3.",
    "keyPoints": [
      "**Cara baca matriks 3x3:** Baca per baris dari kiri ke kanan (Kolom 1 + Kolom 2 menghasilkan Kolom 3). Uji aturan pada Baris 1 dan Baris 2, lalu terapkan pada Baris 3.",
      "**Kamus simbol `$\\cup$` (Gabungan / Overlay):** Dibaca \"gabungkan semua\". Semua garis atau titik dari Kolom 1 dan Kolom 2 tampil bersama di Kolom 3.",
      "**Kamus simbol `$\\cap$` (Irisan):** Dibaca \"ambil yang sama saja\". Hanya garis atau petak yang muncul sekaligus di Kolom 1 dan Kolom 2 yang bertahan di Kolom 3."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Aturan Saling Menghilangkan pada Kotak 3x3 (Simbol XOR)",
    "content": "Selain aturan gabungan dan irisan, ada satu lagi aturan visual pada matriks 3x3 yang paling sering keluar dan sering mengecoh peserta, yaitu aturan **saling menghilangkan jika kembar** (dalam istilah komputer disebut **XOR** dan ditulis dengan simbol tambah di dalam lingkaran **$\\oplus$**). Cara membaca simbol **$\\oplus$** dalam kalimat sehari-hari adalah: **\"Yang kembar di kedua kotak saling menghapus hingga hilang, sedangkan yang hanya ada di satu kotak tetap bertahan.\"**\n\nBayangkan aturan ini seperti dua buah saklar lampu tangga untuk satu lampu yang sama, atau seperti sepasang sepatu yang salah tempat: jika di Kolom 1 ada garis atas dan di Kolom 2 juga ada garis atas di tempat yang sama, keduanya bertabrakan dan saling meniadakan sehingga di Kolom 3 garis atas itu hilang (menjadi kosong/putih). Sebaliknya, jika garis kanan hanya ada di Kolom 1 tetapi tidak ada di Kolom 2, garis kanan tersebut tidak punya lawan tabrakan sehingga tetap muncul di Kolom 3.\n\nMengapa peserta sering salah membedakan aturan **$\\oplus$** (saling menghilangkan) dengan aturan **$\\cup$** (gabungan)? Karena jika di Baris 1 kebetulan Kolom 1 dan Kolom 2 tidak memiliki bagian yang bertumpuk, hasil kedua aturan itu akan terlihat sama persis! Oleh karena itu, Anda wajib memeriksa Baris 2 untuk melihat apa yang terjadi pada bagian yang bertumpuk di posisi yang sama.",
    "keyPoints": [
      "**Kamus simbol `$\\oplus$` (XOR / Saling Menghilangkan):** Dibaca \"jika sama-sama ada menjadi hilang; jika hanya ada di salah satu tetap muncul\".",
      "**Pengecekan petak hitam/putih:** Hitam + Hitam = Putih (hilang); Putih + Putih = Putih; Hitam + Putih = Hitam (bertahan).",
      "**Aturan wajib:** Selalu periksa Baris 1 dan Baris 2 bersama-sama pada posisi garis atau petak yang bertumpuk agar tidak tertukar dengan aturan gabungan (`$\\cup$`)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Aturan Sudoku pada Kotak 3x3 (Wajib Lengkap Tiap Baris dan Kolom)",
    "content": "Jenis aturan matriks 3x3 berikutnya tidak menggabungkan gambar Kolom 1 dan Kolom 2 seperti tumpukan plastik, melainkan menyebarkan koleksi gambar secara merata ke seluruh kotak. Aturan ini dikenal sebagai **aturan Sudoku** (mengikuti prinsip permainan teka-teki angka Jepang, di mana tidak boleh ada unsur yang kembar pada satu baris atau satu kolom).\n\nBayangkan Anda menyusun tiga jenis buah (apel, jeruk, mangga) ke dalam tiga kotak makan siang untuk tiga hari berbeda tanpa boleh ada buah yang sama di satu kotak atau di satu hari. Pada soal matriks 3x3, setiap baris mendatar dan setiap kolom menurun **wajib memuat tepat satu kali kemunculan** dari setiap pilihan ciri yang tersedia. Jika di soal ada 3 bentuk (lingkaran, persegi, segitiga) dan 3 warna (putih, abu-abu, hitam), maka di setiap baris harus ada ketiga bentuk itu dan ketiga warna itu masing-masing satu kali.\n\nPada soal tingkat lanjut, aturan Sudoku ini bisa memuat **tiga ciri sekaligus** (3-variabel), misalnya bentuk bangun, warna isi, dan jumlah titik atau simbol di dalamnya. Cara termudah mengerjakannya adalah membuat daftar cepat ciri apa saja yang sudah muncul pada Baris 3 dan Kolom 3, lalu mengambil ciri yang belum muncul sama sekali.",
    "keyPoints": [
      "**Prinsip dasar aturan Sudoku:** Setiap baris dan setiap kolom berisi koleksi ciri yang lengkap (masing-masing muncul tepat 1 kali, tanpa pengulangan).",
      "**Cek multi-ciri satu per satu:** Pada soal 3-variabel, periksa bentuk dulu, lalu warna, lalu jumlah titik atau simbol kecil.",
      "**Keunggulan cara ini:** Anda tidak perlu menebak perubahan gerak; cukup cari unsur yang \"hilang\" dari daftar pada Baris 3."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Aturan Hitungan Angka (Aljabar) pada Kotak 3x3",
    "content": "Terkadang gambar pada matriks 3x3 tidak sedang berputar, tidak ditumpuk, dan tidak pula memakai aturan Sudoku. Ciri yang berubah hanyalah **jumlah benda** di dalam setiap kotak, seperti jumlah titik hitam, jumlah garis, atau jumlah sudut bangun. Pola seperti ini menggunakan **aturan hitungan angka sederhana** (aljabar elemen) antar-kolom.\n\nContoh paling mudahnya adalah menimbang buah atau menghitung kelereng: jika kotak pertama berisi 5 kelereng dan kotak kedua berisi 2 kelereng, lalu kotak ketiga berisi 3 kelereng, maka aturan yang berlaku pada baris tersebut adalah **Kolom 1 dikurangi Kolom 2 sama dengan Kolom 3** (`5 - 2 = 3`). Bisa juga aturannya berupa penjumlahan (`Kolom 1 + Kolom 2 = Kolom 3`) atau total jumlah benda di setiap baris selalu sama (misalnya tiap baris jumlah titiknya selalu 10).\n\nMengapa penting mengenali aturan hitungan angka ini? Karena peserta sering terpaku mencari arah putaran atau letak titik di dalam kotak, padahal letak titiknya acak dan yang dihitung hanyalah **banyaknya titik**. Begitu Anda menghitung jumlah bendanya di Baris 1 dan Baris 2, pola pengurangan atau penjumlahannya langsung terlihat dalam hitungan detik.",
    "keyPoints": [
      "**Kapan dicurigai sebagai pola hitungan:** Bentuk bendanya sama semua (misalnya semuanya titik hitam), hanya jumlahnya saja yang berbeda-beda di tiap kotak.",
      "**Operasi yang umum:** Penjumlahan (`Kolom 1 + Kolom 2 = Kolom 3`), pengurangan (`Kolom 1 - Kolom 2 = Kolom 3`), atau total baris konstan.",
      "**Langkah cepat:** Tulis angka jumlah benda di atas setiap kotak pada Baris 1, Baris 2, dan Baris 3, lalu temukan hubungan antar-angkanya."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Trik Coret Jawaban 15–20 Detik — Kunci Satu Ciri Utama",
    "content": "Dalam ujian SKD CPNS yang dibatasi waktu ketat, Anda tidak disarankan membuang 1 menit hanya untuk menganalisis seluruh bagian gambar satu per satu secara lengkap sebelum melirik pilihan jawaban A sampai E. Trik paling efektif agar bisa selesai dalam 15 hingga 20 detik adalah **teknik kunci satu ciri utama untuk mencoret pilihan yang salah (eliminasi)**.\n\nBayangkan Anda sedang mencari satu orang teman di tengah kerumunan ratusan orang yang memakai baju warna-warni. Jika Anda tahu teman Anda memakai jaket merah, Anda cukup melirik siapa saja yang berjaket merah, tanpa perlu mengecek sepatu dan topi semua orang di ruangan itu. Pada soal gambar pun demikian: pilih satu unsur yang paling cepat dan paling pasti terlihat (misalnya jumlah sisi bangun luar yang bertambah +1, atau arah panah utama).\n\nSetelah Anda mendapatkan kepastian satu unsur tersebut, langsung coret pilihan jawaban yang tidak sesuai. Sering kali, hanya dengan mengecek satu unsur saja, 2 atau 3 pilihan jawaban langsung gugur! Setelah itu, cek unsur kedua **hanya pada pilihan yang tersisa** untuk menentukan satu jawaban benar yang pasti.",
    "keyPoints": [
      "**Langkah 1 (Kunci unsur tercepat):** Pilih satu ciri yang paling mencolok (jumlah sisi, arah panah utama, atau bingkai luar).",
      "**Langkah 2 (Coret pilihan salah):** Segera gugurkan opsi A–E yang tidak memiliki ciri tersebut.",
      "**Langkah 3 (Selesaikan dengan unsur kedua):** Bandingkan pilihan yang masih tersisa menggunakan ciri kedua (warna atau posisi titik) hingga tersisa satu jawaban."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Pengembangan Pola Gambar — Analogi Berpasangan dan Pencerminan",
    "content": "Setelah menguasai aturan gerak dan matriks, dua jenis soal gambar lain yang memakai prinsip perubahan serupa adalah **analogi gambar berpasangan** dan **ketidaksamaan gambar (putaran vs pencerminan)**. Pada soal analogi gambar, Anda akan menjumpai penulisan simbol **$A : B = C : D$**. Cara membaca simbol tersebut dalam kalimat sehari-hari adalah: **\"Perubahan dari gambar A menjadi gambar B berlaku sama persis untuk mengubah gambar C menjadi gambar D.\"** Jadi, tugas Anda adalah mendata perubahan yang terjadi dari gambar pertama ke gambar kedua (misalnya diputar $90^\\circ$ searah jarum jam dan warnanya dibalik dari hitam menjadi putih), lalu menerapkan daftar perubahan yang sama pada gambar ketiga.\n\nSementara itu, pada soal **ketidaksamaan gambar**, disajikan lima pilihan gambar (A sampai E). Empat gambar sebenarnya merupakan **bangun yang sama persis, hanya diputar posisinya** di atas meja (rotasi), sedangkan satu gambar yang berbeda adalah hasil **pencerminan** (dibalik seperti bayangan di kaca atau seperti kaus yang dibalik bagian dalamnya ke luar).\n\nBagaimana cara membedakan putaran dengan pencerminan tanpa memutar kertas soal? Gunakan **metode telusur belokan**: berjalanlah di atas garis bangun dari satu ujung tertentu (misalnya dari ujung pendek menuju ujung panjang), lalu catat apakah di sudut siku garis itu berbelok ke **kanan** atau ke **kiri**, serta di sisi mana titik penanda berada. Bangun yang hanya diputar **tidak akan pernah mengubah belokan kanan menjadi belokan kiri**, sedangkan pencerminan selalu membalikkan arah belokan tersebut.",
    "keyPoints": [
      "**Kamus simbol `$A : B = C : D$`:** Dibaca \"perubahan dari A ke B sama dengan perubahan dari C ke D\".",
      "**Trik soal analogi:** Catat semua perubahan dari gambar 1 ke gambar 2 (arah putaran, perubahan warna, perubahan ukuran), lalu terapkan ke gambar 3.",
      "**Putaran (rotasi) vs Pencerminan (refleksi):** Memutar benda datar di atas meja tidak mengubah arah belokan kiri/kanan; hanya pencerminan yang membalik belokan kanan menjadi kiri."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Penerapan Pola Aturan Posisi pada Soal Cerita Lurus dan Meja Melingkar",
    "content": "Prinsip mengunci posisi dan membaca arah putaran seperti pada soal gambar ternyata juga sangat berguna untuk memecahkan soal cerita **penalaran analitis** yang sering muncul berdampingan dengan soal gambar. Pada soal cerita urutan lurus (seperti antrean loket atau peringkat lomba), kunci pertamanya adalah menuliskan kotak bernomor urut `1 - 2 - 3 - 4 - 5`, lalu masukkan nama yang posisinya sudah pasti terlebih dahulu sebagai jangkar.\n\nPada soal cerita posisi duduk di **meja bundar** (susunan melingkar/siklis), aturannya mirip dengan putaran sudut pada lingkaran gambar. Jika ada $n$ kursi yang disusun melingkar berjarak sama (dengan $n$ bilangan genap, misalnya 6 kursi), maka dua orang yang duduk **tepat berhadapan** selalu memiliki selisih nomor kursi sebesar **$n / 2$** (untuk 6 kursi, selisihnya $6 / 2 = 3$, sehingga kursi 1 berhadapan dengan kursi 4, kursi 2 dengan kursi 5, dan kursi 3 dengan kursi 6).\n\nDengan menggambar sketsa lingkaran sederhana dan menempatkan kursi berhadapan terlebih dahulu, soal cerita panjang yang tampak membingungkan berubah menjadi sangat visual dan mudah dipecahkan layaknya membaca denah gambar.",
    "keyPoints": [
      "**Urutan lurus (antrean):** Buat deretan slot nomor 1 sampai selesai, isi syarat yang sudah pasti dulu, baru tempatkan syarat relatif (\"di depan\", \"tepat di belakang\", \"tidak bersebelahan\").",
      "**Meja bundar (siklis) dengan `$n$` kursi genap:** Dua kursi yang berhadapan selalu berselisih `$n / 2$` nomor (jika 6 kursi, selisihnya 3 nomor).",
      "**Visualisasi cepat:** Menggambar garis bantu berhadapan pada sketsa lingkaran mencegah kesalahan menentukan siapa di sebelah kiri atau kanan."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 13: Pola Jadwal Bergilir Tanpa Pengulangan (Mirip Aturan Sudoku)",
    "content": "Selain antrean lurus dan meja melingkar, ada satu lagi jenis soal cerita yang aturannya sama persis dengan aturan **Sudoku pada matriks 3x3**, yaitu soal **jadwal tugas atau piket bergilir tanpa pengulangan**. Bayangkan tiga orang pegawai harus bergantian menjaga tiga pos tugas selama tiga hari (Senin, Selasa, Rabu) dengan syarat tidak seorang pun boleh memegang tugas yang sama dua kali, dan pada setiap hari ketiga pos tugas itu harus terisi semua.\n\nMengapa cara menyelesaikannya sama dengan matriks 3x3 Sudoku? Karena jika Anda menggambar tabel 3x3 (barisnya adalah Hari Senin–Rabu, dan kolomnya adalah Nama Pegawai), maka setiap baris hari harus berisi ketiga tugas yang berbeda, dan setiap kolom nama pegawai juga harus berisi ketiga tugas yang berbeda tanpa ada yang kembar!\n\nDengan mengubah kalimat soal cerita menjadi tabel 3x3 sederhana, Anda tinggal mengisi satu per satu bagian yang kosong menggunakan aturan kelengkapan baris dan kolom persis seperti mengerjakan soal gambar matriks Sudoku di Bagian 8.",
    "keyPoints": [
      "**Ubah cerita ke tabel:** Jadikan hari sebagai baris dan nama orang sebagai kolom (atau sebaliknya).",
      "**Aturan tidak mengulang:** Setiap nama tidak boleh mendapat tugas yang sama di baris berbeda, dan setiap hari tidak boleh ada dua orang mengerjakan tugas yang sama.",
      "**Pengisian bertahap:** Isi informasi yang diketahui di hari pertama, lalu coret tugas yang sudah dipakai untuk menentukan tugas hari kedua dan ketiga."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 14: Peta Rangkuman Lengkap Pola Gambar & Jebakan yang Sering Mengecoh",
    "headers": [
      "Jenis Pola & Simbol",
      "Aturan Utama & Cara Kerja",
      "Jebakan yang Sering Mengecoh Peserta"
    ],
    "rows": [
      [
        "Deret Putaran Tetap & Bertingkat (`$G_n = T_n(G_{n-1})$`, `$^\\circ$`, `$\\equiv$`)",
        "Sudut putaran bisa tetap (`$+90^\\circ$`) atau membesar bertingkat (`$+45^\\circ, +90^\\circ, +135^\\circ, +180^\\circ$`) searah jarum jam (**CW**) atau berlawanan (**CCW**).",
        "Mengira putaran selalu tetap padahal selisihnya membesar; lupa mengurangi `$360^\\circ$` saat sudut melewati satu putaran penuh."
      ],
      [
        "Deret Gerak Ganda & Paritas",
        "Dua benda bergerak berlawanan arah (**CW** vs **CCW**), atau bentuk/posisi bolak-balik pada urutan ganjil-genap.",
        "Melacak kedua benda sekaligus sehingga mata tertukar arah putarannya; tidak memisahkan pengamatan tiap unsur."
      ],
      [
        "Deret Lapisan Dalam-Luar & Siklus Warna",
        "Bangun kecil di dalam membesar menjadi bingkai luar kotak berikutnya; warna berulang dalam siklus (putih `$\\to$` abu-abu `$\\to$` hitam).",
        "Hanya mengecek perubahan bentuk luar tanpa menyadari bahwa bentuk luar yang baru berasal dari bangun dalam kotak sebelumnya."
      ],
      [
        "Matriks 3x3: Gabungan (`$\\cup$`) vs Irisan (`$\\cap$`)",
        "Gabungan (`$\\cup$`) menampilkan semua unsur dari Kolom 1 dan Kolom 2; Irisan (`$\\cap$`) hanya mempertahankan unsur yang muncul di keduanya.",
        "Tertukar antara `$\\cup$` dan `$\\cap$` karena terburu-buru melihat gambar tanpa menghitung jumlah garis atau petak yang bertambah/berkurang."
      ],
      [
        "Matriks 3x3: Saling Menghilangkan (`$\\oplus$` / XOR)",
        "Unsur yang muncul kembar di Kolom 1 dan Kolom 2 saling menghilangkan menjadi kosong/putih; yang hanya muncul di satu sel tetap ada.",
        "**Jebakan paling sering:** Pada Baris 1 sering kali belum ada unsur yang bertumpuk sehingga tampak seperti Gabungan (`$\\cup$`). Wajib cek Baris 2!"
      ],
      [
        "Matriks 3x3: Aturan Sudoku & Hitungan Angka",
        "Sudoku mewajibkan tiap baris/kolom lengkap semua ciri tanpa kembar; Aljabar memakai hitung tambah/kurang jumlah benda (`Kolom 1 - Kolom 2 = Kolom 3`).",
        "Mencoba memutar atau menumpuk gambar padahal soal hanya menuntut kelengkapan daftar ciri atau pengurangan jumlah titik."
      ],
      [
        "Analogi (`$A:B=C:D$`), Pencerminan & Analitis",
        "Terapkan perubahan A ke B untuk C ke D; bedakan putaran vs pencerminan lewat arah belokan kiri/kanan; gunakan sketsa posisi atau tabel.",
        "Mengira gambar hasil pencerminan adalah hasil putaran karena bentuk luarnya tampak mirip; lupa aturan selisih `$n/2$` pada meja bundar."
      ]
    ]
  }
],
  microDrills: [
    {
      id: 'TIU-F03-MD-01',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Serial Rotasi Konstan 90 Derajat CW',
      stem: 'Tentukan gambar yang paling tepat untuk melengkapi serial berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 0, fill: 'none' }],
          },
          {
            label: '2',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'none' }],
          },
          {
            label: '3',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 180, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Mengarah ke atas ($0^\\circ$), ini akan melompati arah kiri.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Mengarah ke kanan ($90^\\circ$), sama dengan panel 2.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Arah benar ke kiri, tetapi isian berubah menjadi hitam penuh (`solid`).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Panah berotasi konstan $+90^\\circ$ searah jarum jam: atas $\\to$ kanan $\\to$ bawah $\\to$ kiri ($270^\\circ$) dengan isian tetap putih.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 225, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Sudut $225^\\circ$ (kiri bawah) hanya berputar $45^\\circ$ dari panel 3.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Arah panah bertambah secara konstan sebesar $\\Delta\\theta = +90^\\circ$ searah jarum jam pada setiap langkah: $0^\\circ$ (atas) $\\to$ $90^\\circ$ (kanan) $\\to$ $180^\\circ$ (bawah) $\\to$ $270^\\circ$ (kiri), tanpa perubahan warna isian (`none`).',
        fastTrick: 'Urutan arah jarum jam: Atas $\\to$ Kanan $\\to$ Bawah $\\to$ **Kiri** (Opsi D).',
      },
    },
    {
      id: 'TIU-F03-MD-02',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Serial Translasi Sudut Persegi (CW)',
      stem: 'Pilihlah gambar lanjutan yang tepat untuk deret gambar berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Lingkaran hitam berpindah satu sudut searah jarum jam: kiri atas $\\to$ kanan atas $\\to$ kanan bawah $\\to$ kiri bawah.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kembali ke sudut kiri atas akan melompati sudut kiri bawah.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 32, y: 68, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi benar di kiri bawah, tetapi lingkaran berubah menjadi putih.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 50, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lingkaran berada di tengah sisi bawah, bukan di sudut kiri bawah.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'square', x: 32, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bentuk elemen kecil berubah menjadi persegi.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Lingkaran hitam kecil bertranslasi mengelilingi empat sudut bagian dalam persegi sebesar satu langkah searah jarum jam: Kiri Atas $\\to$ Kanan Atas $\\to$ Kanan Bawah $\\to$ **Kiri Bawah** (Opsi A).',
      },
    },
    {
      id: 'TIU-F03-MD-03',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Serial Penambahan Jumlah Sisi Poligon (+1)',
      stem: 'Tentukan gambar berikutnya yang sesuai dengan pola urutan bangun berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [{ shape: 'triangle', x: 50, y: 54, size: 58, fill: 'none' }],
          },
          {
            label: '2',
            elements: [{ shape: 'square', x: 50, y: 50, size: 52, fill: 'none' }],
          },
          {
            label: '3',
            elements: [{ shape: 'pentagon', x: 50, y: 52, size: 58, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'diamond', x: 50, y: 50, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Belah ketupat hanya memiliki 4 sisi.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 58, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi benar (6), tetapi warnanya berubah menjadi hitam penuh.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Jumlah sisi bertambah $+1$ setiap langkah: $3 \\to 4 \\to 5 \\to 6$ sisi (segienam putih).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'circle', x: 50, y: 50, size: 56, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Lingkaran tidak termasuk poligon bersisi lurus $n=6$.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'star', x: 50, y: 52, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Bintang adalah poligon non-konveks dengan 10 sisi luar.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung jumlah sisi poligon pada tiap panel: $n_1 = 3$ (segitiga), $n_2 = 4$ (persegi), $n_3 = 5$ (segilima). Dengan aturan progresi linear $n_k = n_{k-1} + 1$, panel ke-4 harus memiliki $n_4 = 6$ sisi, yaitu **segienam** berwarna putih (Opsi C).',
      },
    },
    {
      id: 'TIU-F03-MD-04',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Matriks 3x3 Hukum Sudoku Bentuk & Isian Baris',
      stem: 'Pilihlah gambar yang paling tepat untuk mengisi kotak bertanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          { elements: [{ shape: 'triangle', x: 50, y: 54, size: 56, fill: 'none' }] },
          { elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'none' }] },
          { elements: [{ shape: 'circle', x: 50, y: 50, size: 52, fill: 'none' }] },
          { elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'gray' }] },
          { elements: [{ shape: 'circle', x: 50, y: 50, size: 52, fill: 'gray' }] },
          { elements: [{ shape: 'triangle', x: 50, y: 54, size: 56, fill: 'gray' }] },
          { elements: [{ shape: 'circle', x: 50, y: 50, size: 52, fill: 'solid' }] },
          { elements: [{ shape: 'triangle', x: 50, y: 54, size: 56, fill: 'solid' }] },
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
          optionAnalysis: 'Salah. Bentuk persegi benar, tetapi seluruh sel Baris 3 berwarna hitam penuh (`solid`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar. Memenuhi Hukum Sudoku bentuk (melengkapi segitiga dan lingkaran di Baris 3 serta segitiga dan lingkaran di Kolom 3) dengan isian hitam penuh konsisten Baris 3.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. Warna abu-abu adalah ciri Baris 2, bukan Baris 3.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 54, size: 56, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Segitiga sudah muncul di Baris 3 Kolom 2 dan Baris 2 Kolom 3.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'circle', x: 50, y: 50, size: 52, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Lingkaran sudah muncul di Baris 3 Kolom 1 dan Baris 1 Kolom 3.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Dua aturan bekerja pada matriks $3\\times 3$ ini:\n1. **Hukum Sudoku Bentuk:** setiap baris dan kolom wajib memuat tepat satu `{segitiga, persegi, lingkaran}`. Di Baris 3 baru ada lingkaran dan segitiga, sehingga sel `?` wajib berupa **persegi** (sesuai pula dengan Kolom 3 yang sudah memuat lingkaran dan segitiga).\n2. **Aturan Isian per Baris:** Baris 1 semuanya putih (`none`), Baris 2 semuanya abu-abu (`gray`), dan Baris 3 semuanya hitam (`solid`). Jadi jawabannya adalah **persegi hitam penuh** (Opsi B).',
      },
    },
    {
      id: 'TIU-F03-MD-05',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Matriks 3x3 Operator Overlay / Gabungan',
      stem: 'Tentukan gambar yang paling tepat untuk mengisi posisi tanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
              { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
              { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
              { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
              { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
              { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lingkaran kiri bawah dari Kolom 1 hilang.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Sudut kiri atas tidak muncul di Baris 3 Kolom 1 maupun Kolom 2.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 32, y: 32, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kedua titik kanan dari Kolom 2 tidak tergabung.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini akan menjadi hasil irisan ($C_1 \\cap C_2$), padahal aturan baris adalah gabungan ($C_1 \\cup C_2$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 68, y: 32, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 68, y: 68, size: 14, fill: 'solid' },
                  { shape: 'circle', x: 32, y: 68, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Gabungan (overlay) antara titik kiri bawah (Kolom 1) dan dua titik di sisi kanan (Kolom 2) menghasilkan tiga titik sudut.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Pada setiap baris berlaku operasi **Overlay (Gabungan Himpunan)**: $M_{i,3} = M_{i,1} \\cup M_{i,2}$.\n- Baris 1: $\\{\\text{Kiri Atas}\\} \\cup \\{\\text{Kanan Bawah}\\} = \\{\\text{Kiri Atas, Kanan Bawah}\\}$.\n- Baris 2: $\\{\\text{Kanan Atas, Kiri Bawah}\\} \\cup \\{\\text{Kiri Atas}\\} = \\{\\text{Kiri Atas, Kanan Atas, Kiri Bawah}\\}$.\n- Baris 3: $\\{\\text{Kiri Bawah}\\} \\cup \\{\\text{Kanan Atas, Kanan Bawah}\\} = \\{\\text{Kanan Atas, Kanan Bawah, Kiri Bawah}\\}$ (Opsi E).',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-F03-HOTS-01',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Progresi Sudut Bertingkat (+45, +90, +135, +180)',
      stem: 'Tentukan gambar kelima yang paling tepat untuk melanjutkan deret rotasi berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 0, fill: 'solid' }],
          },
          {
            label: '2',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 45, fill: 'solid' }],
          },
          {
            label: '3',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 135, fill: 'solid' }],
          },
          {
            label: '4',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'solid' }],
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
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 0, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Mengarah ke atas ($0^\\circ$) hanya berputar $+90^\\circ$ dari panel 4.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 45, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Arah $45^\\circ$ (kanan atas) hanya bertambah $+135^\\circ$ dari panel 4.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar. Sudut rotasi bertambah bertingkat $+45^\\circ, +90^\\circ, +135^\\circ, +180^\\circ$ sehingga $270^\\circ + 180^\\circ = 450^\\circ \\equiv 90^\\circ$ (mengarah ke kanan).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 180, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Mengarah ke bawah ($180^\\circ$) setara rotasi $-90^\\circ$ atau $+270^\\circ$.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 315, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Arah $315^\\circ$ (kiri atas) hanya berputar $+45^\\circ$ dari panel 4.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Catat posisi sudut arah panah searah jarum jam (CW):\n- Panel 1: $0^\\circ$ (atas)\n- Panel 2: $45^\\circ$ (kanan atas) $\\implies \\Delta_1 = +45^\\circ$\n- Panel 3: $135^\\circ$ (kanan bawah) $\\implies \\Delta_2 = +90^\\circ$\n- Panel 4: $270^\\circ$ (kiri) $\\implies \\Delta_3 = +135^\\circ$\n\nSelisih sudut membentuk deret aritmetika bertambah $45^\\circ$ tiap langkah, sehingga $\\Delta_4 = +180^\\circ$. Maka $\\theta_5 = (270^\\circ + 180^\\circ) \\bmod 360^\\circ = 90^\\circ$ (mengarah ke **kanan**, Opsi C).',
        fastTrick: 'Rotasi $+180^\\circ$ langsung membalik arah panah panel 4 (dari kiri menjadi **kanan**).',
      },
    },
    {
      id: 'TIU-F03-HOTS-02',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Gerak Ganda Berlawanan Arah (CW vs CCW) + Alternasi Warna',
      stem: 'Tentukan gambar yang paling tepat untuk melengkapi urutan serial berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 0, fill: 'none' },
              { shape: 'circle', x: 26, y: 26, size: 12, fill: 'solid' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 270, fill: 'none' },
              { shape: 'circle', x: 74, y: 26, size: 12, fill: 'none' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 180, fill: 'none' },
              { shape: 'circle', x: 74, y: 74, size: 12, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 90, fill: 'none' },
                  { shape: 'circle', x: 26, y: 74, size: 12, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi lingkaran dan arah panah benar, tetapi warna lingkaran seharusnya berganti menjadi putih (`none`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 270, fill: 'none' },
                  { shape: 'circle', x: 26, y: 74, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah di tengah menghadap ke kiri (berputar searah jarum jam dari bawah), padahal panah berputar berlawanan jarum jam.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 90, fill: 'none' },
                  { shape: 'circle', x: 26, y: 74, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Panah berputar $90^\\circ$ CCW menghadap kanan, sedangkan lingkaran berpindah CW ke kiri bawah dan berwarna putih.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 90, fill: 'none' },
                  { shape: 'circle', x: 26, y: 26, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lingkaran berada di kiri atas (melompati kiri bawah).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 30, rotation: 90, fill: 'solid' },
                  { shape: 'circle', x: 26, y: 74, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah berubah menjadi hitam penuh, padahal panah selalu putih.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pecah menjadi dua lintasan independen:\n1. **Panah Tengah:** berotasi **$90^\\circ$ berlawanan jarum jam (CCW)** dengan warna tetap putih: atas ($0^\\circ$) $\\to$ kiri ($270^\\circ$) $\\to$ bawah ($180^\\circ$) $\\to$ **kanan ($90^\\circ$)**.\n2. **Lingkaran Sudut:** berpindah satu sudut **searah jarum jam (CW)** (kiri atas $\\to$ kanan atas $\\to$ kanan bawah $\\to$ **kiri bawah**) sambil bergantian warna `solid` $\\to$ `none` $\\to$ `solid` $\\to$ **`none`**.\nKombinasi keduanya adalah Opsi C.',
        trapWarning: 'Jangan mengasumsikan semua elemen berputar ke arah yang sama; panah bergerak CCW sedangkan titik bergerak CW.',
      },
    },
    {
      id: 'TIU-F03-HOTS-03',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Deret Fibonacci Titik & Kontras Bingkai',
      stem: 'Pilihlah gambar kelima yang paling tepat melanjutkan deret gambar berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 70,
                fill: 'none',
                dots: [{ x: 0, y: 0, filled: true }],
              },
            ],
          },
          {
            label: '2',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 70,
                fill: 'gray',
                dots: [{ x: 0, y: 0, filled: false }],
              },
            ],
          },
          {
            label: '3',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 70,
                fill: 'none',
                dots: [
                  { x: -12, y: -12, filled: true },
                  { x: 12, y: 12, filled: true },
                ],
              },
            ],
          },
          {
            label: '4',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 70,
                fill: 'gray',
                dots: [
                  { x: -14, y: -14, filled: false },
                  { x: 0, y: 0, filled: false },
                  { x: 14, y: 14, filled: false },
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
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 70,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -14, filled: true },
                      { x: 14, y: -14, filled: true },
                      { x: -14, y: 14, filled: true },
                      { x: 14, y: 14, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik hanya 4 (progresi $+1$ biasa), padahal pola jumlah titik adalah deret Fibonacci $1, 1, 2, 3, 5$.',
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
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 70,
                    fill: 'gray',
                    dots: [
                      { x: -14, y: -14, filled: true },
                      { x: 14, y: -14, filled: true },
                      { x: 0, y: 0, filled: true },
                      { x: -14, y: 14, filled: true },
                      { x: 14, y: 14, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik benar 5 (hitam), tetapi warna persegi luar seharusnya kembali putih (`none`).',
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
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 70,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -14, filled: false },
                      { x: 14, y: -14, filled: false },
                      { x: 0, y: 0, filled: false },
                      { x: -14, y: 14, filled: false },
                      { x: 14, y: 14, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik pada panel ganjil (1, 3, 5) berwarna hitam (`filled`), bukan putih.',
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
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 70,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -14, filled: true },
                      { x: 14, y: -14, filled: true },
                      { x: 0, y: 0, filled: true },
                      { x: -14, y: 14, filled: true },
                      { x: 14, y: 14, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Memuat $2 + 3 = 5$ titik hitam di dalam persegi putih.',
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
                    size: 70,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -14, filled: true },
                      { x: 0, y: -14, filled: true },
                      { x: 14, y: -14, filled: true },
                      { x: -14, y: 14, filled: true },
                      { x: 0, y: 14, filled: true },
                      { x: 14, y: 14, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Memuat 6 titik ($3\\times 2$).',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Terdapat dua pola serentak:\n1. **Deret Fibonacci pada Jumlah Titik:** $1, 1, 2, 3, \\dots$ di mana $a_n = a_{n-1} + a_{n-2}$. Panel ke-5 memiliki $2 + 3 = 5$ titik.\n2. **Alternasi Kontras Bingkai-Titik:** pada panel ganjil (1, 3, 5) bingkai putih dengan titik hitam; pada panel genap (2, 4) bingkai abu-abu dengan titik putih. Maka panel ke-5 adalah **persegi putih dengan 5 titik hitam** (Opsi D).',
      },
    },
    {
      id: 'TIU-F03-HOTS-04',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Komposisi 3 Aturan: Poligon +1 Sisi, Rotasi Panah, Siklus Isian',
      stem: 'Tentukan gambar keempat yang melengkapi serial komposisi berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'triangle', x: 50, y: 54, size: 78, fill: 'none' },
              { shape: 'arrow', x: 50, y: 58, size: 22, rotation: 0, fill: 'none' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 22, rotation: 90, fill: 'gray' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'pentagon', x: 50, y: 52, size: 74, fill: 'none' },
              { shape: 'arrow', x: 50, y: 52, size: 22, rotation: 180, fill: 'solid' },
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
                  { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 22, rotation: 270, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah masih hitam penuh, padahal siklus 3 warna (`none -> gray -> solid -> none`) mengembalikan warna panah menjadi putih.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 22, rotation: 270, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Poligon menjadi segienam (6 sisi), panah berputar $+90^\\circ$ CW menghadap kiri ($270^\\circ$), dan siklus isian kembali ke putih (`none`).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 22, rotation: 90, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah menghadap ke kanan ($90^\\circ$), bukan ke kiri ($270^\\circ$).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 52, size: 74, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 52, size: 22, rotation: 270, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bangun luar masih segilima (5 sisi), belum bertambah menjadi segienam.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'gray' },
                  { shape: 'arrow', x: 50, y: 50, size: 22, rotation: 270, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Siklus warna berlaku pada panah di dalam, bukan pada poligon luar.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Urai tiga parameter secara terpisah:\n1. **Poligon Luar ($+1$ sisi):** segitiga ($3$) $\\to$ persegi ($4$) $\\to$ segilima ($5$) $\\to$ **segienam ($6$)**.\n2. **Rotasi Panah Dalam ($+90^\\circ$ CW):** atas ($0^\\circ$) $\\to$ kanan ($90^\\circ$) $\\to$ bawah ($180^\\circ$) $\\to$ **kiri ($270^\\circ$)**.\n3. **Siklus Warna Panah (Periode 3):** putih (`none`) $\\to$ abu-abu (`gray`) $\\to$ hitam (`solid`) $\\to$ **putih (`none`)**.\nHasil akhirnya adalah Opsi B.',
      },
    },
    {
      id: 'TIU-F03-HOTS-05',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Lintasan 8-Titik Keliling (+3 Langkah) & Refleksi Vertikal',
      stem: 'Pilihlah gambar keempat yang paling tepat melanjutkan pola serial berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 0, fill: 'none' },
              { shape: 'diamond', x: 50, y: 24, size: 14, fill: 'solid' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 180, fill: 'none' },
              { shape: 'diamond', x: 74, y: 74, size: 14, fill: 'solid' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
              { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 0, fill: 'none' },
              { shape: 'diamond', x: 24, y: 50, size: 14, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 180, fill: 'none' },
                  { shape: 'diamond', x: 74, y: 26, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Belah ketupat melompat $+3$ titik keliling CW dari Tengah Kiri ke Kanan Atas, sementara segitiga di pusat terbalik menghadap bawah.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 0, fill: 'none' },
                  { shape: 'diamond', x: 74, y: 26, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi belah ketupat benar di kanan atas, tetapi segitiga seharusnya menghadap ke bawah ($180^\\circ$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 180, fill: 'none' },
                  { shape: 'diamond', x: 76, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Belah ketupat melompat $+4$ titik ke Tengah Kanan, bukan $+3$ titik.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 180, fill: 'none' },
                  { shape: 'diamond', x: 26, y: 26, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kiri atas hanya berjarak $+1$ langkah CW dari Tengah Kiri.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 76, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 50, size: 22, rotation: 180, fill: 'solid' },
                  { shape: 'diamond', x: 74, y: 26, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Warna segitiga dan belah ketupat tertukar.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Beri indeks 8 titik keliling persegi searah jarum jam: $0=$ Tengah Atas, $1=$ Kanan Atas, $2=$ Tengah Kanan, $3=$ Kanan Bawah, $4=$ Tengah Bawah, $5=$ Kiri Bawah, $6=$ Tengah Kiri, $7=$ Kiri Atas.\n- Posisi belah ketupat hitam bergerak dengan aturan $(p + 3) \\bmod 8$: $0 \\to 3 \\to 6 \\to (6+3)\\bmod 8 = 1$ (**Kanan Atas**).\n- Segitiga di pusat mengalami refleksi vertikal bergantian: atas ($0^\\circ$) $\\to$ bawah ($180^\\circ$) $\\to$ atas ($0^\\circ$) $\\to$ **bawah ($180^\\circ$)**.',
        fastTrick: 'Pada lintasan 8 titik, lompat $+3$ searah jarum jam selalu tepat satu titik sebelum posisi berseberangan ($+4$).',
      },
    },
    {
      id: 'TIU-F03-HOTS-06',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Pertukaran Lapisan Berantai 3-Bangun & Alternasi Arsiran',
      stem: 'Tentukan gambar keempat yang paling tepat untuk melanjutkan pola lapisan bersarang berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 80, fill: 'none' },
              { shape: 'square', x: 50, y: 50, size: 46, fill: 'gray' },
              { shape: 'hexagon', x: 50, y: 50, size: 22, fill: 'solid' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'hexagon', x: 50, y: 50, size: 82, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 46, fill: 'striped' },
              { shape: 'square', x: 50, y: 50, size: 20, fill: 'solid' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none' },
              { shape: 'hexagon', x: 50, y: 50, size: 46, fill: 'gray' },
              { shape: 'circle', x: 50, y: 50, size: 20, fill: 'solid' },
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
                  { shape: 'circle', x: 50, y: 50, size: 80, fill: 'none' },
                  { shape: 'square', x: 50, y: 50, size: 46, fill: 'gray' },
                  { shape: 'hexagon', x: 50, y: 50, size: 22, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Urutan bangun benar, tetapi isian lapisan tengah pada panel genap (2, 4) seharusnya bergaris miring (`striped`), bukan abu-abu.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 82, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 46, fill: 'striped' },
                  { shape: 'square', x: 50, y: 50, size: 20, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini mengulang susunan bangun pada panel 2.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 80, fill: 'none' },
                  { shape: 'hexagon', x: 50, y: 50, size: 46, fill: 'striped' },
                  { shape: 'square', x: 50, y: 50, size: 20, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lapisan tengah dan dalam tertukar; persegi dari luar harus masuk ke lapisan tengah.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 80, fill: 'none' },
                  { shape: 'square', x: 50, y: 50, size: 46, fill: 'striped' },
                  { shape: 'hexagon', x: 50, y: 50, size: 22, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Lingkaran terdalam keluar menjadi bingkai terluar (putih), persegi masuk ke tengah (arsir miring), dan segienam masuk ke inti (hitam penuh).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 80, fill: 'none' },
                  { shape: 'square', x: 50, y: 50, size: 46, fill: 'striped' },
                  { shape: 'hexagon', x: 50, y: 50, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bangun inti terdalam selalu berwarna hitam penuh (`solid`), bukan putih.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Amati pergeseran lapisan $(\\text{Luar}, \\text{Tengah}, \\text{Dalam}) \\to (\\text{Dalam}, \\text{Luar}, \\text{Tengah})$:\n- Panel 1: `(Lingkaran, Persegi, Segienam)`\n- Panel 2: `(Segienam, Lingkaran, Persegi)`\n- Panel 3: `(Persegi, Segienam, Lingkaran)`\n- Panel 4: `(Lingkaran, Persegi, Segienam)`.\nSementara itu, isian lapisan tengah bergantian `gray` (panel 1) $\\to$ `striped` (panel 2) $\\to$ `gray` (panel 3) $\\to$ **`striped`** (panel 4), sedangkan luar selalu putih dan inti selalu hitam (Opsi D).',
      },
    },
    {
      id: 'TIU-F03-HOTS-07',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Serial Migrasi Elemen Dalam-ke-Luar & Inversi Warna Titik',
      stem: 'Tentukan gambar keempat yang paling tepat melengkapi perubahan posisi titik berikut:',
      figural: {
        kind: 'sequence',
        panels: [
          {
            label: '1',
            elements: [
              { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
              { shape: 'circle', x: 42, y: 44, size: 8, fill: 'solid' },
              { shape: 'circle', x: 58, y: 44, size: 8, fill: 'solid' },
              { shape: 'circle', x: 58, y: 58, size: 8, fill: 'solid' },
              { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
            ],
          },
          {
            label: '2',
            elements: [
              { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
              { shape: 'circle', x: 58, y: 44, size: 8, fill: 'solid' },
              { shape: 'circle', x: 58, y: 58, size: 8, fill: 'solid' },
              { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
              { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
            ],
          },
          {
            label: '3',
            elements: [
              { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
              { shape: 'circle', x: 58, y: 58, size: 8, fill: 'solid' },
              { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
              { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
              { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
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
                  { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
                  { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
                  { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 82, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik di dalam (1) dan di luar (3) tepat, tetapi titik ketiga di luar seharusnya berubah menjadi putih.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
                  { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 82, size: 8, fill: 'none' },
                  { shape: 'circle', x: 18, y: 82, size: 8, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Semua 4 titik sudah keluar, ini merupakan kondisi panel ke-5.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
                  { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
                  { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 18, y: 82, size: 8, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik luar ketiga berada di kiri bawah, melompati sudut kanan bawah pada urutan CW.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
                  { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
                  { shape: 'circle', x: 58, y: 58, size: 8, fill: 'solid' },
                  { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 82, size: 8, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Total titik menjadi 5 (2 di dalam + 3 di luar), padahal jumlah total titik selalu 4.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' },
                  { shape: 'circle', x: 42, y: 58, size: 8, fill: 'solid' },
                  { shape: 'circle', x: 18, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 18, size: 8, fill: 'none' },
                  { shape: 'circle', x: 82, y: 82, size: 8, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Tersisa 1 titik hitam di dalam (kiri bawah) dan 3 titik putih di sudut luar (kiri atas, kanan atas, kanan bawah).',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Total elemen kecil selalu konstan $4$ buah. Pada setiap langkah, tepat **1 titik bermigrasi dari dalam segilima ke sudut luar panel** mengikuti urutan searah jarum jam (kiri atas $\\to$ kanan atas $\\to$ kanan bawah) sambil **berubah warna** dari hitam (`solid`) menjadi putih (`none`).\n- Panel 1: 4 dalam, 0 luar\n- Panel 2: 3 dalam, 1 luar\n- Panel 3: 2 dalam, 2 luar\n- Panel 4: **1 dalam (hitam kiri bawah), 3 luar (putih di kiri atas, kanan atas, kanan bawah)** (Opsi E).',
      },
    },
    {
      id: 'TIU-F03-HOTS-08',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Operator XOR / Selisih Simetris',
      stem: 'Tentukan gambar yang paling tepat mengisi kotak tanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
              { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
              { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
              { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
              { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
              { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
              { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini hasil Overlay ($C_1 \\cup C_2$) di mana titik kiri tidak dibatalkan.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 50, size: 13, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Posisi Kiri muncul di C1 dan C2 sehingga saling meniadakan (XOR), sementara Atas, Kanan, Bawah, dan Pusat bertahan.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 24, y: 50, size: 13, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini adalah hasil Irisan ($C_1 \\cap C_2$), berkebalikan dengan aturan XOR.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 76, y: 50, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik Pusat hanya muncul di C2 sehingga seharusnya ikut bertahan.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 78, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'circle', x: 50, y: 24, size: 13, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 76, size: 13, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik Kanan dan Pusat dihilangkan secara keliru.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Setiap baris menerapkan operator **XOR (Selisih Simetris)**: $M_{i,3} = M_{i,1} \\oplus M_{i,2}$ (posisi yang ada di kedua sel saling meniadakan; posisi yang hanya muncul sekali bertahan).\n- Baris 1: `Atas` muncul di C1 & C2 $\\to$ hilang. Sisa: `{Kiri, Kanan, Pusat}`.\n- Baris 2: `Bawah` dan `Pusat` muncul di C1 & C2 $\\to$ hilang. Sisa: `{Atas, Kanan}`.\n- Baris 3: hanya `Kiri` yang muncul di C1 & C2 $\\to$ hilang. Sisa: `{Atas, Kanan, Bawah, Pusat}` (Opsi B).',
      },
    },
    {
      id: 'TIU-F03-HOTS-09',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Operator Irisan / Intersection',
      stem: 'Tentukan gambar yang paling tepat mengisi kotak tanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 70, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 70, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
              { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 70, y: 70, size: 14, fill: 'solid' },
              { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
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
                  { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Hanya posisi Kanan Atas dan Kiri Bawah yang muncul sekaligus di Baris 3 Kolom 1 dan Kolom 2.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 70, y: 70, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini adalah hasil XOR ($C_1 \\oplus C_2$), bukan Irisan.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Elemen pusat tidak ada di Kolom 2, sehingga tidak lolos irisan.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'diamond', x: 30, y: 30, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 70, y: 70, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 30, y: 70, size: 14, fill: 'solid' },
                  { shape: 'diamond', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini hasil Overlay ($C_1 \\cup C_2$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 82, fill: 'none', strokeWidth: 1.5 },
                  { shape: 'diamond', x: 70, y: 30, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi Kiri Bawah juga dimiliki keduanya sehingga harus ikut bertahan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Setiap baris menerapkan operator **Irisan / Intersection ($M_{i,3} = M_{i,1} \\cap M_{i,2}$)**: hanya belah ketupat yang posisinya **sama-sama hadir** di Kolom 1 dan Kolom 2 yang dipertahankan di Kolom 3.\n- Baris 1: irisan menghasilkan `{Kanan Atas, Pusat}`.\n- Baris 2: irisan menghasilkan `{Kiri Atas, Kiri Bawah}`.\n- Baris 3: C1 punya `{Kanan Atas, Kiri Bawah, Pusat}` dan C2 punya `{Kiri Atas, Kanan Atas, Kanan Bawah, Kiri Bawah}`. Irisan keduanya adalah **`{Kanan Atas, Kiri Bawah}`** (Opsi A).',
      },
    },
    {
      id: 'TIU-F03-HOTS-10',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Hukum Sudoku 3-Variabel Ortogonal',
      stem: 'Pilihlah gambar yang paling tepat mengisi bagian bertanda tanya berdasarkan pola distribusi atribut pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'triangle', x: 50, y: 54, size: 76, fill: 'none' },
              { shape: 'circle', x: 50, y: 58, size: 22, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'diamond', x: 50, y: 50, size: 24, fill: 'gray' },
            ],
          },
          {
            elements: [
              { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
              { shape: 'star', x: 50, y: 50, size: 24, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'star', x: 50, y: 50, size: 24, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 22, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'triangle', x: 50, y: 54, size: 76, fill: 'none' },
              { shape: 'diamond', x: 50, y: 58, size: 24, fill: 'gray' },
            ],
          },
          {
            elements: [
              { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
              { shape: 'diamond', x: 50, y: 50, size: 24, fill: 'gray' },
            ],
          },
          {
            elements: [
              { shape: 'triangle', x: 50, y: 54, size: 76, fill: 'none' },
              { shape: 'star', x: 50, y: 58, size: 24, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 22, fill: 'gray' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lingkaran dalam tidak boleh abu-abu karena abu-abu sudah ada di Baris 3 Kolom 1 dan Kolom 3 Baris 2.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'diamond', x: 50, y: 50, size: 24, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Belah ketupat sudah muncul di Baris 3 Kolom 1 dan Baris 2 Kolom 3.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 74, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Segienam luar sudah ada di Baris 3 Kolom 1 dan Baris 1 Kolom 3.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Melengkapi tiga atribut Sudoku sekaligus pada Baris 3 & Kolom 3: bingkai luar Persegi, bangun dalam Lingkaran, dan isian Putih (`none`).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 22, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Isian hitam penuh (`solid`) sudah digunakan di Baris 3 Kolom 2 dan Baris 1 Kolom 3.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Matriks ini mengikuti **Hukum Sudoku 3-Variabel** pada setiap baris maupun kolom:\n1. **Bingkai Luar:** `{Segitiga, Persegi, Segienam}`. Baris 3 sudah memiliki Segienam & Segitiga $\\implies$ wajib **Persegi**.\n2. **Bangun Dalam:** `{Lingkaran, Belah Ketupat, Bintang}`. Baris 3 sudah memiliki Belah Ketupat & Bintang $\\implies$ wajib **Lingkaran**.\n3. **Isian Bangun Dalam:** `{Putih, Abu-abu, Hitam}`. Baris 3 sudah memiliki Abu-abu & Hitam $\\implies$ wajib **Putih (`none`)**.\nHanya Opsi D yang memenuhi ketiganya.',
      },
    },
    {
      id: 'TIU-F03-HOTS-11',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Rotasi Dual-Sumbu (+90 Horizontal, +45 Vertikal) & Sudoku Isian',
      stem: 'Tentukan gambar yang paling tepat mengisi kotak bertanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 0, fill: 'none' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'gray' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 180, fill: 'solid' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 45, fill: 'gray' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 135, fill: 'solid' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 225, fill: 'none' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'solid' }] },
          { elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 180, fill: 'none' }] },
          { label: '?', isQuestionMark: true, elements: [] },
        ],
      },
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Arah rotasi benar ke kiri ($270^\\circ$), tetapi warna putih sudah dipakai di Baris 3 Kolom 2.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 315, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. Warna abu-abu benar, tetapi sudut $315^\\circ$ (kiri atas) keliru (+135 dari $180^\\circ$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'gray' }] }],
          },
          optionAnalysis: 'Benar. Panah berputar $+90^\\circ$ CW dari $180^\\circ$ ke $270^\\circ$ (kiri) dan melengkapi distribusi warna abu-abu.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 270, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Warna hitam sudah muncul di Baris 3 Kolom 1 dan Baris 1 Kolom 3.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 56, rotation: 90, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. Panah mengarah ke kanan ($90^\\circ$), berlawanan arah dengan hasil $+90^\\circ$ dari bawah.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pola dua dimensi berlaku secara simultan:\n1. **Sudut Panah:** bergeser ke kanan (antar-kolom) bertambah **$+90^\\circ$ CW**; bergeser ke bawah (antar-baris) bertambah **$+45^\\circ$ CW**. Pada Baris 3: $90^\\circ \\to 180^\\circ \\to \\mathbf{270^\\circ}$ (konsisten pula dengan Kolom 3: $180^\\circ \\to 225^\\circ \\to \\mathbf{270^\\circ}$).\n2. **Isian Warna (Sudoku):** tiap baris dan kolom memuat `{none, gray, solid}`. Pada Baris 3 sudah ada `solid` dan `none`, maka sel `?` wajib berwarna **`gray`** (Opsi C).',
      },
    },
    {
      id: 'TIU-F03-HOTS-12',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Aljabar Titik Bertanda (Hitam +1 vs Putih -1)',
      stem: 'Tentukan gambar yang paling tepat mengisi kotak bertanda tanya berdasarkan operasi kuantitatif titik pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'circle', x: 25, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 50, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 75, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 50, y: 62, size: 12, fill: 'solid' },
            ],
          },
          {
            elements: [{ shape: 'circle', x: 50, y: 50, size: 12, fill: 'none' }],
          },
          {
            elements: [
              { shape: 'circle', x: 25, y: 50, size: 12, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 12, fill: 'solid' },
              { shape: 'circle', x: 75, y: 50, size: 12, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 38, y: 50, size: 12, fill: 'solid' },
              { shape: 'circle', x: 62, y: 50, size: 12, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 25, y: 38, size: 12, fill: 'none' },
              { shape: 'circle', x: 50, y: 38, size: 12, fill: 'none' },
              { shape: 'circle', x: 75, y: 38, size: 12, fill: 'none' },
              { shape: 'circle', x: 38, y: 62, size: 12, fill: 'none' },
              { shape: 'circle', x: 62, y: 62, size: 12, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 25, y: 50, size: 12, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 12, fill: 'none' },
              { shape: 'circle', x: 75, y: 50, size: 12, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 25, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 50, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 75, y: 38, size: 12, fill: 'solid' },
              { shape: 'circle', x: 38, y: 62, size: 12, fill: 'solid' },
              { shape: 'circle', x: 62, y: 62, size: 12, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'circle', x: 25, y: 50, size: 12, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 12, fill: 'none' },
              { shape: 'circle', x: 75, y: 50, size: 12, fill: 'none' },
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
                  { shape: 'circle', x: 38, y: 50, size: 12, fill: 'none' },
                  { shape: 'circle', x: 62, y: 50, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah 2 benar, tetapi nilai bersih positif ($+5 - 3 = +2$) sehingga harus berwarna hitam (`solid`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 38, y: 50, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 62, y: 50, size: 12, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. 5 titik hitam ($+5$) digabung dengan 3 titik putih ($-3$) menghasilkan $+2$, yaitu 2 titik hitam.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 25, y: 38, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 38, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 75, y: 38, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 25, y: 62, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 50, y: 62, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 75, y: 62, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 38, y: 78, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 62, y: 78, size: 12, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Menjumlahkan mutlak $5 + 3 = 8$ mengabaikan tanda berlawanan dari titik putih.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 38, y: 50, size: 12, fill: 'solid' },
                  { shape: 'circle', x: 62, y: 50, size: 12, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Sel hasil Kolom 3 selalu homogen satu warna sesuai nilai bersihnya.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'circle', x: 50, y: 50, size: 12, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Selisih $5 - 3 = 2$, bukan $1$.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Tetapkan nilai bertanda: **lingkaran hitam $= +1$** dan **lingkaran putih $= -1$**, dengan hukum baris $M_{i,3} = M_{i,1} + M_{i,2}$:\n- Baris 1: $(+4) + (-1) = +3 \\implies 3$ lingkaran hitam.\n- Baris 2: $(+2) + (-5) = -3 \\implies 3$ lingkaran putih.\n- Baris 3: $(+5) + (-3) = +2 \\implies$ **2 lingkaran hitam** (Opsi B).',
      },
    },
    {
      id: 'TIU-F03-HOTS-13',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Pergeseran Siklik Triplet Baris-Kolom',
      stem: 'Tentukan urutan tiga bangun yang tepat mengisi kotak tanda tanya pada matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'triangle', x: 26, y: 50, size: 16, fill: 'solid' },
              { shape: 'circle', x: 50, y: 50, size: 15, fill: 'solid' },
              { shape: 'diamond', x: 74, y: 50, size: 16, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'diamond', x: 26, y: 50, size: 16, fill: 'solid' },
              { shape: 'triangle', x: 50, y: 50, size: 16, fill: 'solid' },
              { shape: 'circle', x: 74, y: 50, size: 15, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 26, y: 50, size: 15, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 50, size: 16, fill: 'solid' },
              { shape: 'triangle', x: 74, y: 50, size: 16, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'diamond', x: 26, y: 50, size: 16, fill: 'none' },
              { shape: 'triangle', x: 50, y: 50, size: 16, fill: 'none' },
              { shape: 'circle', x: 74, y: 50, size: 15, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 26, y: 50, size: 15, fill: 'none' },
              { shape: 'diamond', x: 50, y: 50, size: 16, fill: 'none' },
              { shape: 'triangle', x: 74, y: 50, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'triangle', x: 26, y: 50, size: 16, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 15, fill: 'none' },
              { shape: 'diamond', x: 74, y: 50, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 26, y: 50, size: 15, fill: 'gray' },
              { shape: 'diamond', x: 50, y: 50, size: 16, fill: 'gray' },
              { shape: 'triangle', x: 74, y: 50, size: 16, fill: 'gray' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
              { shape: 'triangle', x: 26, y: 50, size: 16, fill: 'gray' },
              { shape: 'circle', x: 50, y: 50, size: 15, fill: 'gray' },
              { shape: 'diamond', x: 74, y: 50, size: 16, fill: 'gray' },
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
                  { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'diamond', x: 26, y: 50, size: 16, fill: 'solid' },
                  { shape: 'triangle', x: 50, y: 50, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 74, y: 50, size: 15, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Urutan bangun benar, tetapi seluruh bangun di Baris 3 berwarna abu-abu (`gray`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 26, y: 50, size: 15, fill: 'gray' },
                  { shape: 'diamond', x: 50, y: 50, size: 16, fill: 'gray' },
                  { shape: 'triangle', x: 74, y: 50, size: 16, fill: 'gray' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Urutan ini mengulang Baris 3 Kolom 1 (setara geser 2 langkah, bukan 1 langkah).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'diamond', x: 26, y: 50, size: 16, fill: 'gray' },
                  { shape: 'circle', x: 50, y: 50, size: 15, fill: 'gray' },
                  { shape: 'triangle', x: 74, y: 50, size: 16, fill: 'gray' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Lingkaran dan segitiga tertukar posisinya; lingkaran di tengah bergeser ke kanan.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'triangle', x: 26, y: 50, size: 16, fill: 'gray' },
                  { shape: 'diamond', x: 50, y: 50, size: 16, fill: 'gray' },
                  { shape: 'circle', x: 74, y: 50, size: 15, fill: 'gray' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Segitiga di kiri seharusnya ikut bergeser ke posisi tengah.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 84, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'diamond', x: 26, y: 50, size: 16, fill: 'gray' },
                  { shape: 'triangle', x: 50, y: 50, size: 16, fill: 'gray' },
                  { shape: 'circle', x: 74, y: 50, size: 15, fill: 'gray' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Pergeseran siklik ke kanan 1 posisi dari `[Segitiga, Lingkaran, Belah Ketupat]` menghasilkan `[Belah Ketupat, Segitiga, Lingkaran]` berwarna abu-abu.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Setiap langkah ke kanan (maupun ke bawah), ketiga bangun bergeser **siklik 1 posisi ke kanan** ($[X, Y, Z] \\to [Z, X, Y]$). Pada Baris 3 Kolom 2 urutannya adalah `[Segitiga, Lingkaran, Belah Ketupat]`, maka di Kolom 3 belah ketupat melompat ke kiri menjadi **`[Belah Ketupat, Segitiga, Lingkaran]`** dengan warna abu-abu sesuai Baris 3 (Opsi E).',
      },
    },
    {
      id: 'TIU-F03-HOTS-14',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Komposisi Refleksi Horizontal (C1->C2) & Rotasi 90 CW (C2->C3)',
      stem: 'Tentukan gambar yang paling tepat mengisi kotak tanda tanya berdasarkan transformasi berurutan pada tiap baris matriks 3×3 berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 34, y: 34, size: 24, rotation: 0, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 66, y: 34, size: 24, rotation: 0, fill: 'solid' },
              { shape: 'circle', x: 34, y: 66, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 66, y: 66, size: 24, rotation: 90, fill: 'solid' },
              { shape: 'circle', x: 34, y: 34, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 34, y: 66, size: 24, rotation: 90, fill: 'solid' },
              { shape: 'circle', x: 66, y: 34, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 66, y: 66, size: 24, rotation: 270, fill: 'solid' },
              { shape: 'circle', x: 34, y: 34, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 34, y: 66, size: 24, rotation: 0, fill: 'solid' },
              { shape: 'circle', x: 66, y: 34, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 66, y: 34, size: 24, rotation: 180, fill: 'solid' },
              { shape: 'circle', x: 34, y: 66, size: 14, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'arrow', x: 34, y: 34, size: 24, rotation: 180, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 14, fill: 'none' },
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
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'arrow', x: 66, y: 34, size: 24, rotation: 90, fill: 'solid' },
                  { shape: 'circle', x: 34, y: 66, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi sudut benar, tetapi rotasi panah $90^\\circ$ CW dari $180^\\circ$ (bawah) harusnya menunjuk ke kiri ($270^\\circ$), bukan ke kanan.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'arrow', x: 34, y: 66, size: 24, rotation: 270, fill: 'solid' },
                  { shape: 'circle', x: 66, y: 34, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini adalah hasil rotasi $90^\\circ$ berlawanan jarum jam (CCW) dari Kolom 2.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'arrow', x: 66, y: 34, size: 24, rotation: 270, fill: 'solid' },
                  { shape: 'circle', x: 34, y: 66, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Seluruh panel Kolom 2 diputar $90^\\circ$ CW: panah di kiri atas menghadap bawah berpindah ke kanan atas menghadap kiri ($270^\\circ$), dan lingkaran kanan bawah berpindah ke kiri bawah.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'arrow', x: 66, y: 34, size: 24, rotation: 180, fill: 'solid' },
                  { shape: 'circle', x: 34, y: 66, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah belum ikut berotasi $90^\\circ$ CW (masih menghadap bawah).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'arrow', x: 66, y: 66, size: 24, rotation: 270, fill: 'solid' },
                  { shape: 'circle', x: 34, y: 34, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah berpindah $+180^\\circ$ ke kanan bawah, bukan $+90^\\circ$ CW ke kanan atas.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada setiap baris berlaku dua operator berurutan:\n1. **Kolom 1 $\\to$ Kolom 2 (Refleksi Horizontal):** seluruh isi panel dicerminkan kiri $\\leftrightarrow$ kanan (terlihat di Baris 2 saat panah menghadap kanan berubah menjadi menghadap kiri).\n2. **Kolom 2 $\\to$ Kolom 3 (Rotasi $90^\\circ$ CW):** seluruh panel Kolom 2 diputar $90^\\circ$ searah jarum jam.\nPada Baris 3 Kolom 2, panah di **kiri atas** menghadap **bawah** ($180^\\circ$) dan lingkaran di **kanan bawah**. Setelah diputar $90^\\circ$ CW: panah pindah ke **kanan atas** menghadap **kiri** ($270^\\circ$), dan lingkaran pindah ke **kiri bawah** (Opsi C).',
      },
    },
    {
      id: 'TIU-F03-HOTS-15',
      moduleId: 'TIU-F03',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Matriks 3x3 Dual-Operator: XOR Posisi + Inversi Warna',
      stem: 'Tentukan gambar yang paling tepat mengisi posisi tanda tanya pada matriks 3×3 kombinasi aturan berikut:',
      figural: {
        kind: 'matrix3x3',
        panels: [
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 34, y: 34, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 34, y: 34, size: 16, fill: 'none' },
              { shape: 'circle', x: 66, y: 66, size: 16, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 34, y: 34, size: 16, fill: 'none' },
              { shape: 'circle', x: 34, y: 66, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 16, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 34, y: 34, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'none' },
              { shape: 'circle', x: 34, y: 66, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 16, fill: 'none' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'solid' },
              { shape: 'circle', x: 66, y: 66, size: 16, fill: 'none' },
              { shape: 'circle', x: 34, y: 66, size: 16, fill: 'solid' },
            ],
          },
          {
            elements: [
              { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
              { shape: 'circle', x: 34, y: 34, size: 16, fill: 'none' },
              { shape: 'circle', x: 66, y: 34, size: 16, fill: 'none' },
              { shape: 'circle', x: 34, y: 66, size: 16, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 34, y: 34, size: 16, fill: 'none' },
                  { shape: 'circle', x: 66, y: 66, size: 16, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi XOR sudah tepat (Kiri Atas & Kanan Bawah), tetapi warna kedua lingkaran belum diinversi dari putih ke hitam.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 34, y: 34, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 66, y: 66, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Posisi Kanan Atas dan Kiri Bawah saling meniadakan (XOR), sementara Kiri Atas (putih) dan Kanan Bawah (putih) bertahan lalu terinversi menjadi hitam penuh.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 34, y: 34, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 66, y: 34, size: 16, fill: 'none' },
                  { shape: 'circle', x: 66, y: 66, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi Kanan Atas seharusnya tetap dibatalkan oleh XOR meskipun warnanya berbeda di Kolom 1 dan Kolom 2.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 66, y: 34, size: 16, fill: 'none' },
                  { shape: 'circle', x: 34, y: 66, size: 16, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini menerapkan operator Irisan ($C_1 \\cap C_2$), bukan XOR.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 74, fill: 'none', strokeWidth: 1.4 },
                  { shape: 'circle', x: 34, y: 34, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 66, y: 34, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 66, y: 66, size: 16, fill: 'solid' },
                  { shape: 'circle', x: 34, y: 66, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini menerapkan Overlay ($C_1 \\cup C_2$) dan menghitamkan seluruh kuadran.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Ini adalah soal HOTS **Dual-Operator** pada setiap baris matriks:\n1. **Operator Posisi (XOR):** kuadran yang terisi lingkaran baik di Kolom 1 maupun Kolom 2 (terlepas dari warnanya sama atau berbeda!) akan **saling menghilangkan**.\n2. **Operator Warna (Inversi):** lingkaran pada kuadran yang bertahan mengalami pembalikan warna (`solid` $\\leftrightarrow$ `none`).\n\nVerifikasi Baris 1 & 2:\n- Baris 1: `Kanan Atas` (putih & hitam) hilang $\\to$ `Kiri Atas` (hitam $\\to$ putih) dan `Kanan Bawah` (putih $\\to$ hitam).\n- Baris 2: `Kiri Atas` dan `Kiri Bawah` hilang $\\to$ `Kanan Atas` (putih $\\to$ hitam) dan `Kanan Bawah` (hitam $\\to$ putih).\n\nTerapkan pada Baris 3:\n- `Kanan Atas` (ada di C1 & C2) dan `Kiri Bawah` (ada di C1 & C2) **hilang**.\n- `Kiri Atas` (putih di C2) $\\to$ **hitam**; `Kanan Bawah` (putih di C1) $\\to$ **hitam** (Opsi B).',
        trapWarning: 'Pada operator posisi XOR murni, dua elemen di koordinat yang sama tetap saling membatalkan meskipun warnanya berbeda (terbukti di Baris 1 & Baris 2).',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-F03-01',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Apa perbedaan utama antara Serial Progresi Konstan dan Serial Progresi Bertingkat?',
      back: 'Progresi Konstan memiliki selisih langkah tetap (misal $+90^\\circ$ tiap panel), sedangkan Progresi Bertingkat memiliki selisih yang bertambah teratur (misal $+45^\\circ, +90^\\circ, +135^\\circ, +180^\\circ$).',
      memoryHook: 'Jangan berhenti cek di P1->P2; selalu cek P2->P3!',
    },
    {
      id: 'FC-TIU-F03-02',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Bagaimana strategi tercepat mengerjakan soal Serial Figural dengan 3–4 elemen berbeda dalam satu kotak?',
      back: 'Gunakan Metode Dekomposisi Lacak-Satu-Elemen: ikuti satu elemen paling mencolok dulu dari panel 1 ke 3, coret opsi salah, lalu cek elemen kedua.',
      memoryHook: 'Satu elemen per putaran scan = anti-pusing & lebih cepat.',
    },
    {
      id: 'FC-TIU-F03-03',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Pada lintasan 8 titik keliling persegi (4 sudut + 4 tengah sisi), melangkah $+3$ searah jarum jam (CW) setara dengan berapa langkah berlawanan jarum jam (CCW)?',
      back: '$3 \\text{ CW} \\equiv 5 \\text{ CCW}$ (atau satu titik sebelum posisi berseberangan diagonal/$+4$).',
      memoryHook: 'Keliling 8 titik: $+3$ CW = tepat sebelum seberangnya ($+4$).',
    },
    {
      id: 'FC-TIU-F03-04',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Apa definisi operator Overlay ($A \\cup B$) pada matriks figural 3×3?',
      back: 'Sel ke-3 merupakan gabungan seluruh elemen dari Sel 1 dan Sel 2; semua garis atau titik dari kedua sel tetap ditampilkan.',
      memoryHook: 'Overlay = Gabungan ($\\cup$), tumpuk dua gambar jadi satu.',
    },
    {
      id: 'FC-TIU-F03-05',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Apa definisi operator Irisan / Intersection ($A \\cap B$) pada matriks figural 3×3?',
      back: 'Sel ke-3 hanya mempertahankan elemen yang muncul di posisi yang sama pada KEDUA sel (Sel 1 dan Sel 2).',
      memoryHook: 'Irisan ($\cap$) = Hanya yang kembar di keduanya yang lolos.',
    },
    {
      id: 'FC-TIU-F03-06',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Apa definisi operator XOR / Selisih Simetris ($A \\oplus B$) pada matriks figural 3×3?',
      back: 'Elemen yang muncul di posisi sama pada Sel 1 dan Sel 2 saling meniadakan (hilang), sedangkan elemen yang hanya ada di salah satu sel tetap bertahan.',
      memoryHook: 'XOR = Kembar HILANG, Tunggal BERTAHAN.',
    },
    {
      id: 'FC-TIU-F03-07',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Mengapa hipotesis Overlay ($\\cup$) dari Baris 1 pada matriks 3×3 WAJIB diuji ulang pada Baris 2?',
      back: 'Karena jika pada Baris 1 tidak ada elemen yang bertumpuk, Overlay dan XOR memberi gambar identik. Hanya Baris 2 (yang punya posisi bertumpuk) yang membedakan keduanya.',
      memoryHook: 'Baris 1 untuk menebak, Baris 2 untuk membedakan Overlay vs XOR!',
    },
    {
      id: 'FC-TIU-F03-08',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Bagaimana cara mengenali pola Hukum Sudoku 3-Variabel pada matriks 3×3?',
      back: 'Setiap baris dan setiap kolom selalu memuat tepat satu kali kemunculan dari masing-masing 3 variasi atribut (misal 3 bentuk luar, 3 bentuk dalam, 3 warna isian).',
      memoryHook: 'Tiap baris & kolom = paket lengkap 3-serangkai tanpa duplikat.',
    },
    {
      id: 'FC-TIU-F03-09',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Sebutkan barisan jumlah elemen khas Deret Fibonacci Figural hingga suku ke-6!',
      back: '$1, 1, 2, 3, 5, 8$ (setiap suku adalah jumlah dari dua suku tepat sebelumnya).',
      memoryHook: 'Dua panel pertama sama ($1, 1$) lalu membesar ($2, 3, 5$)? Curigai Fibonacci!',
    },
    {
      id: 'FC-TIU-F03-10',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Bagaimana membedakan Refleksi Horizontal terhadap Rotasi $90^\\circ$ CW pada peralihan antar-kolom matriks 3×3?',
      back: 'Refleksi Horizontal hanya membalik arah kiri $\\leftrightarrow$ kanan (panah atas tetap mengarah ke atas), sedangkan Rotasi $90^\\circ$ CW memutar semua arah (panah atas berubah menghadap ke kanan).',
      memoryHook: 'Cermin kiri-kanan menjaga arah vertikal; rotasi $90^\\circ$ mengubah vertikal jadi horizontal.',
    },
    {
      id: 'FC-TIU-F03-11',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Bagaimana pola "Aljabar Titik Bertanda" bekerja pada matriks 3×3?',
      back: 'Titik hitam bernilai $+1$ dan titik putih bernilai $-1$ (atau sebaliknya), sehingga Sel 3 menampilkan selisih bersih dengan warna milik kelompok yang lebih banyak.',
      memoryHook: 'Hitam ($+1$) + Putih ($-1$) = saling melenyapkan berpasangan.',
    },
    {
      id: 'FC-TIU-F03-12',
      moduleId: 'TIU-F03',
      category: 'TIU',
      front: 'Apa pola "Pertukaran Lapisan Berantai" (Ripple Shift) pada serial bangun bersarang 3 lapis?',
      back: 'Bangun terdalam (inti) keluar membesar menjadi bingkai terluar, sementara bingkai luar bergeser masuk ke tengah dan tengah menjadi inti.',
      memoryHook: 'Inti melompat ke paling luar; sisanya mundur satu lapis ke dalam.',
    },
  ],
};
