import { StudyModule } from '@/types/skd';

export const tiuF01AnalogiGambar: StudyModule = {
  id: 'TIU-F01',
  category: 'TIU',
  order: 19,
  title: 'Figural: Analogi Gambar (A : B = C : D)',
  subtitle:
    'Membedah transformasi rotasi, refleksi, perubahan jumlah sisi, inversi arsiran, dan pergeseran elemen melalui visual SVG parametrik.',
  estimatedMinutes: 45,
  blueprint: [
  {
    "type": "summary",
    "title": "Bagian 1: Mengenal Analogi Gambar dari Kehidupan Sehari-hari hingga Soal SKD CPNS",
    "content": "Bayangkan kamu sedang melihat foto sebelum dan sesudah sebuah lemari diputar ke kanan, atau melihat sepasang baju putih dan celana putih yang keduanya sama-sama dicelupkan ke pewarna hitam. Jika baju putih berubah menjadi baju hitam, kamu langsung tahu bahwa celana putih yang diperlakukan dengan cara yang sama pasti ikut menjadi celana hitam. Prinsip membandingkan perubahan pada pasangan pertama lalu menerapkannya ke pasangan kedua inilah yang disebut **analogi gambar**.\n\nPada ujian Tes Intelegensi Umum (TIU) SKD CPNS, masalah yang sebenarnya diuji bukanlah kemampuan menggambar atau menghafal rumus, melainkan ketelitian kamu dalam **menemukan aturan perubahan** yang tersembunyi di antara gambar pertama dan gambar kedua. Setelah aturan itu ketemu, tugas kamu adalah memakai aturan yang persis sama pada gambar ketiga untuk memilih gambar keempat yang paling tepat di antara lima pilihan jawaban.\n\nAgar tidak bingung saat melihat soal bergambar, kenali dulu komponen dasar yang paling sering muncul di dalam kotak soal. Setiap gambar biasanya tersusun dari **bangun luar** (bingkai besar seperti kotak, lingkaran, atau segitiga), **elemen dalam** (titik, garis, panah, atau bangun kecil di dalamnya), **warna isian** (hitam pekat, putih kosong, atau abu-abu), serta **posisi dan arah hadap** elemen tersebut.",
    "keyPoints": [
      "Analogi gambar berarti menyamakan aturan perubahan dari pasangan pertama ke pasangan kedua.",
      "Tugas utama peserta SKD CPNS adalah mendeteksi apa yang berubah dan apa yang tetap dari gambar pertama ke kedua.",
      "Komponen dasar yang harus diamati meliputi: bentuk bangun luar, elemen di dalam, warna atau arsiran, arah hadap, posisi sudut, dan jumlah sisi atau titik."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Kamus Simbol dan Cara Membaca Soal Analogi Gambar",
    "content": "Dalam buku latihan maupun soal ujian SKD CPNS, soal analogi gambar hampir selalu ditulis dengan pola simbol `$A : B = C : D$` atau memakai titik-titik pemisah di antara kotak gambar. Jika pembaca belum terbiasa, tanda titik dua dan tanda sama dengan di tengah gambar sering terlihat membingungkan. Padahal, simbol-simbol ini hanyalah singkatan visual agar kalimat soal menjadi pendek dan cepat dibaca.\n\nBerikut cara membaca setiap simbol yang muncul pada bagian ini dalam kalimat bahasa Indonesia sehari-hari. Pertama, simbol **titik dua** (`:`) di antara dua gambar berarti **berubah menjadi** atau **berpasangan dengan**. Misalnya, tulisan `$A : B$` dibaca **gambar A berubah menjadi gambar B**. Kedua, simbol **empat titik** (`::`) yang sering digambar di tengah soal, atau tanda **sama dengan** (`=`), berarti **sama aturannya dengan** atau **sebagaimana**. Jadi, susunan `$A : B = C : D$` dibaca **perubahan dari gambar A menjadi gambar B sama aturannya dengan perubahan dari gambar C menjadi gambar D**.\n\nKetiga, kotak bergaris putus-putus dengan **tanda tanya** (`?`) di ujung kanan melambangkan **gambar D yang harus kamu cari**. Keempat, simbol **tanda panah** (`$\\to$`) di dalam pembahasan berarti **berubah menjadi** atau **berpindah ke**. Misalnya, tulisan `putih $\\to$ hitam` dibaca **warna putih berubah menjadi warna hitam**. Dengan membaca simbol sebagai kalimat biasa, kamu bisa langsung fokus mengamati perubahan gambar tanpa ragu.",
    "keyPoints": [
      "Simbol `:` (titik dua) dibaca 'berubah menjadi' atau 'berpasangan dengan', contoh: `A : B` artinya gambar A berubah menjadi gambar B.",
      "Simbol `::` (empat titik) atau `=` (sama dengan) dibaca 'sama aturannya dengan', contoh: `A : B = C : D` artinya aturan perubahan A ke B sama dengan C ke D.",
      "Kotak garis putus-putus berisi `?` (tanda tanya) adalah tempat jawaban D yang harus kamu lengkapi.",
      "Simbol `$\\to$` (tanda panah) pada penjelasan dibaca 'menjadi' atau 'berpindah ke'."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Aturan Dasar 1 — Rotasi (Perputaran Searah dan Berlawanan Jarum Jam)",
    "content": "Aturan pertama yang paling sering muncul adalah **rotasi**, yaitu **perputaran gambar mengelilingi titik tengahnya** tanpa mengubah bentuk maupun ukurannya. Dalam kehidupan sehari-hari, bayangkan jarum jam dinding di rumahmu atau setir mobil yang diputar ke kanan dan ke kiri. Ketika sebuah kunci atau panah diputar, ujungnya akan menghadap ke arah mata angin yang baru, tetapi bentuk benda itu sendiri tidak terbalik seperti bayangan cermin.\n\nUntuk mengukur seberapa jauh gambar diputar, soal menggunakan simbol **derajat** (`$^\\circ$`, bentuknya lingkaran kecil di kanan atas angka). Satu lingkaran penuh adalah `$360^\\circ$`. Oleh karena itu, `$90^\\circ$` (dibaca **sembilan puluh derajat**) berarti **seperempat putaran** (misalnya dari menghadap atas menjadi menghadap kanan), `$180^\\circ$` (dibaca **seratus delapan puluh derajat**) berarti **setengah putaran** (berbalik arah penuh, misalnya dari atas menjadi bawah), dan `$45^\\circ$` (dibaca **empat puluh lima derajat**) berarti **seperdelapan putaran** (arah serong atau miring).\n\nSelain besar sudutnya, kamu wajib memperhatikan arah putarannya. Singkatan **CW** (*clockwise*) dibaca **searah jarum jam**, yaitu memutar ke kanan dari atas menuju kanan, lalu bawah, lalu kiri. Sebaliknya, singkatan **CCW** (*counter-clockwise*) dibaca **berlawanan arah jarum jam**, yaitu memutar ke kiri dari atas menuju kiri, lalu bawah, lalu kanan.",
    "keyPoints": [
      "Simbol `$^\\circ$` dibaca 'derajat', yaitu satuan besar sudut putaran gambar.",
      "Putaran `$90^\\circ$` berarti seperempat putaran; putaran `$180^\\circ$` berarti setengah putaran (berbalik arah penuh).",
      "Singkatan CW berarti searah jarum jam (memutar ke kanan: atas $\\to$ kanan $\\to$ bawah $\\to$ kiri).",
      "Singkatan CCW berarti berlawanan arah jarum jam (memutar ke kiri: atas $\\to$ kiri $\\to$ bawah $\\to$ kanan)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Aturan Dasar 2 — Refleksi (Pencerminan Mendatar dan Tegak)",
    "content": "Aturan kedua adalah **refleksi**, yaitu **pencerminan gambar**. Bayangkan kamu berdiri di depan cermin kamar mandi sambil mengangkat tangan kanan: bayangan di cermin tetap memiliki kepala di atas dan kaki di bawah, tetapi tangan yang terangkat terlihat berada di sisi yang berlawanan. Itulah sifat utama pencerminan: sisi yang dekat dengan cermin tetap dekat dengan cermin, sedangkan arah hadap kiri dan kanan saling bertukar.\n\nPada soal analogi gambar SKD CPNS, ada dua jenis pencerminan yang paling sering dipakai. Jenis pertama adalah **pencerminan mendatar (kiri dan kanan bertukar)**, seperti meletakkan cermin tegak di antara gambar A dan gambar B. Bagian yang semula berada di sebelah kiri berpindah ke sebelah kanan dan menghadap ke arah sebaliknya, sedangkan bagian atas tetap di atas dan bagian bawah tetap di bawah.\n\nJenis kedua adalah **pencerminan tegak (atas dan bawah bertukar)**, seperti melihat bayangan gedung di permukaan air kolam yang tenang. Pada pencerminan ini, bagian yang semula berada di atas berpindah ke bawah dalam keadaan terbalik, sedangkan posisi kiri dan kanan tetap berada di tempatnya semula.",
    "keyPoints": [
      "Refleksi berarti mencerminkan gambar seperti bayangan benda di depan cermin.",
      "Pencerminan kiri-kanan menukar posisi kiri dan kanan serta membalik arah hadapnya, sementara posisi atas-bawah tetap.",
      "Pencerminan atas-bawah menukar posisi atas dan bawah, sementara posisi kiri-kanan tetap.",
      "Jangan tertukar dengan rotasi: pencerminan membalik sisi kiri-kanan tanpa memutar bagian atas ke bawah."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Aturan Dasar 3 — Perubahan Jumlah Sisi Poligon dan Jumlah Titik",
    "content": "Aturan ketiga berkaitan dengan hitung-hitungan sederhana, yaitu **penambahan atau pengurangan jumlah sisi dan jumlah elemen kecil**. Dalam kehidupan sehari-hari, aturan ini mirip seperti menghitung anak tangga yang bertambah satu demi satu setiap kamu naik satu lantai, atau menghitung buah jeruk di keranjang yang berkurang satu setiap kali diambil. Pada gambar soal, unsur yang dihitung biasanya berupa **poligon** (bangun datar bersisi garis lurus seperti segitiga bersisi 3, persegi bersisi 4, segilima bersisi 5, dan segienam bersisi 6) serta titik-titik hitam atau putih.\n\nMengapa aturan ini harus diperiksa secara teliti? Karena pembuat soal sering mengubah jumlah sisi bangun luar dan jumlah titik di dalamnya dengan arah yang berlawanan atau berbeda-beda. Misalnya, bangun luar bertambah 1 sisi (dari segitiga bersisi 3 menjadi persegi bersisi 4), tetapi titik hitam di dalamnya justru berkurang 1 (dari 4 titik menjadi 3 titik). Jika kamu hanya menghitung sisi bangun luar saja tanpa menghitung titiknya, kamu bisa terjebak memilih jawaban pengecoh.\n\nCara paling aman mengerjakan tipe ini adalah membuat catatan angka singkat di kertas buram atau di dalam pikiran secara terpisah untuk tiap jenis elemen. Contohnya, hitung sisi bangun luar terlebih dahulu, lalu hitung titik hitam di dalam, dan terakhir hitung titik putih di luar bangun.",
    "keyPoints": [
      "Poligon adalah bangun datar bersisi lurus: segitiga (3 sisi), persegi (4 sisi), segilima (5 sisi), dan segienam (6 sisi).",
      "Perubahan jumlah bisa berupa penambahan (+1, +2) maupun pengurangan (-1, -2).",
      "Jika ada lebih dari satu jenis elemen (misalnya sisi bangun, titik hitam, dan titik putih), hitung masing-masing secara terpisah karena polanya bisa berlawanan arah."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Aturan Dasar 4 — Inversi Warna (Pertukaran Hitam, Putih, dan Elemen Tetap)",
    "content": "Aturan keempat adalah **inversi warna**, yaitu **pembalikan warna isian dari hitam menjadi putih dan dari putih menjadi hitam**. Contoh paling mudah dalam kehidupan sehari-hari adalah foto negatif film kamera zaman dulu atau mode layar gelap pada ponsel: tulisan yang tadinya berwarna hitam di atas latar putih berubah menjadi tulisan putih di atas latar hitam. Bentuk benda dan letaknya tidak berubah sama sekali, hanya warnanya yang saling bertukar.\n\nPada soal SKD CPNS, pembalikan warna ini muncul dalam dua variasi. Variasi pertama adalah **inversi penuh**, yaitu seluruh bagian putih berubah menjadi hitam dan seluruh bagian hitam berubah menjadi putih secara serentak. Misalnya, bangun luar yang semula putih dengan lingkaran kecil hitam di tengahnya berubah menjadi bangun luar hitam dengan lingkaran kecil putih.\n\nVariasi kedua adalah **inversi selektif**, yaitu hanya dua warna utama (hitam dan putih) yang saling bertukar, sedangkan elemen ketiga yang berwarna **abu-abu** (atau garis tepi tertentu) dibiarkan **tetap sama**. Aturan ini menguji ketelitian kamu agar tidak gegabah mengubah warna elemen netral yang memang sengaja dipertahankan oleh pembuat soal.",
    "keyPoints": [
      "Inversi warna berarti menukar warna hitam menjadi putih dan warna putih menjadi hitam tanpa mengubah bentuk.",
      "Pada inversi penuh, warna bingkai luar dan warna elemen dalam ikut bertukar secara bersamaan.",
      "Pada inversi selektif, bagian hitam dan putih bertukar, tetapi elemen berwarna abu-abu bisa tetap tidak berubah."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Aturan Dasar 5 — Pertukaran Lapisan Dalam dan Luar",
    "content": "Aturan kelima adalah **pertukaran lapisan dalam dan luar**, yaitu kondisi ketika **bangun kecil yang berada di dalam membesar menjadi bingkai luar**, sedangkan **bangun besar yang membungkus di luar mengecil masuk ke bagian dalam**. Bayangkan kamu memiliki dua mangkuk berbeda bentuk, misalnya mangkuk bulat kecil berada di dalam kotak makan persegi besar. Jika posisinya ditukar, kotak persegi diperkecil lalu dimasukkan ke dalam mangkuk bulat yang diperbesar.\n\nMengapa aturan ini penting dipelajari tersendiri? Karena dalam soal pertukaran lapisan, ada dua hal tambahan yang wajib kamu periksa dengan cermat. Pertama, periksa apakah **arah hadap** bangun tersebut ikut berputar atau **tetap tegak seperti semula** (misalnya segilima yang puncaknya menghadap ke atas tetap menghadap ke atas saat menjadi bingkai luar). Kedua, periksa apakah **warna isiannya ikut bertukar** atau tetap sama.\n\nSering kali soal hanya menukar ukuran dan posisi dalam-luar secara murni tanpa mengubah warna maupun arah hadap, tetapi pada soal lain warna bangun yang masuk ke dalam ikut berubah menjadi hitam pekat. Memastikan kedua rincian ini mencegah kamu tertipu oleh pilihan jawaban yang bangunnya sudah tertukar tetapi warnanya atau arah hadapnya keliru.",
    "keyPoints": [
      "Pertukaran lapisan berarti bangun dalam membesar menjadi bangun luar, dan bangun luar mengecil masuk ke dalam.",
      "Periksa apakah orientasi atau arah hadap bangun (misalnya puncak segilima menghadap atas) tetap sama setelah bertukar tempat.",
      "Periksa juga apakah warna kedua bangun tetap sama atau ikut berubah (misalnya bangun yang masuk ke dalam menjadi hitam pekat)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Aturan Dasar 6 — Translasi (Pergeseran Posisi Sudut dan Langkah Serial)",
    "content": "Aturan keenam adalah **translasi**, yaitu **pergeseran letak suatu elemen dari satu titik sudut atau sisi ke titik sudut berikutnya** mengelilingi tepi bingkai. Bayangkan seorang penjaga pos keamanan yang berjalan berkeliling dari sudut kiri atas ke sudut kanan atas, lalu ke kanan bawah, dan seterusnya mengelilingi halaman berbentuk persegi. Orangnya sama, bentuknya sama, yang berubah hanyalah posisi tempat berdirinya.\n\nPola pergeseran sudut ini tidak hanya muncul pada soal analogi dua pasangan (`$A : B = C : D$`), tetapi juga sangat sering dipakai pada soal **serial (deret gambar berurutan)** yang menampilkan tiga kotak berturut-turut lalu meminta kotak keempat. Pada soal serial, kamu cukup melacak satu elemen terlebih dahulu dari kotak pertama ke kotak kedua, lalu ke kotak ketiga, untuk mengetahui berapa langkah sudut elemen tersebut melompat di setiap tahap.\n\nJika di dalam kotak terdapat dua elemen sekaligus (misalnya satu titik hitam dan satu titik putih, atau satu titik sudut dan satu garis putar di tengah), lacaklah **masing-masing elemen secara terpisah**. Pastikan apakah kedua elemen bergerak searah jarum jam (CW) atau berlawanan arah jarum jam (CCW), dan berapa sudut atau derajat perpindahannya di setiap langkah.",
    "keyPoints": [
      "Translasi berarti pergeseran letak elemen mengelilingi tepi atau sudut bangun tanpa mengubah bentuk elemen tersebut.",
      "Pola ini berlaku baik pada analogi gambar (1 kali lompatan dari A ke B) maupun pada deret gambar berurutan (lompatan berulang dari kotak 1 $\\to$ 2 $\\to$ 3 $\\to$ 4).",
      "Jika ada lebih dari satu elemen di dalam kotak, lacak perpindahan tiap elemen secara terpisah agar tidak tertukar."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Membedakan Jebakan Terbesar — Rotasi vs Refleksi pada Bangun Asimetris",
    "content": "Jebakan yang paling sering membuat peserta SKD CPNS kehilangan poin adalah tertukarnya **rotasi** (perputaran) dengan **refleksi** (pencerminan). Pada bangun yang simetris seperti lingkaran polos atau persegi polos, diputar maupun dicerminkan terlihat sama saja. Namun, pada **bangun asimetris** (bangun yang bentuk sisi kiri dan kanannya tidak sama, misalnya huruf `P`, huruf `b`, huruf `L`, atau panah yang memiliki titik di salah satu sisinya), hasil rotasi dan refleksi sangat berbeda.\n\nBagaimana cara membuktikan dengan cepat apakah suatu gambar merupakan hasil rotasi atau hasil pencerminan? Gunakan teknik **berjalan searah jarum jam mengelilingi pusat gambar**. Pilih satu patokan utama (misalnya ujung kepala panah), lalu sebutkan urutan benda-benda di sekelilingnya sambil melingkar ke kanan (searah jarum jam). Jika gambar hanya **diputar** (rotasi), urutan benda saat kamu berjalan searah jarum jam akan **selalu tetap sama** meski posisinya miring atau terbalik.\n\nSebaliknya, jika gambar adalah hasil **pencerminan** (refleksi), urutan benda saat kamu berjalan searah jarum jam akan **terbalik** (yang tadinya di sebelah kanan patokan berpindah ke sebelah kiri patokan). Teknik sederhana ini sangat ampuh untuk menyelesaikan soal **ketidaksamaan gambar**, yaitu mencari 1 gambar yang berbeda sendiri dari 5 pilihan gambar.",
    "keyPoints": [
      "Bangun asimetris adalah bangun yang sisi kiri-kanan atau atas-bawahnya tidak sama persis, sehingga peka terhadap rotasi dan refleksi.",
      "Metode berjalan searah jarum jam: tentukan satu patokan utama, lalu baca urutan elemen di sekelilingnya searah jarum jam.",
      "Pada hasil rotasi, urutan elemen searah jarum jam selalu tetap sama.",
      "Pada hasil refleksi (pencerminan), urutan elemen searah jarum jam berbalik arah."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Soal Tingkat Lanjut — Transformasi Komposit (Dua Operasi Sekaligus)",
    "content": "Setelah menguasai enam aturan tunggal di bagian-bagian sebelumnya, sekarang kita naik ke tingkat soal SKD CPNS yang paling sering keluar, yaitu **transformasi komposit**. Kata komposit di sini artinya **gabungan dua atau lebih aturan perubahan yang terjadi secara bersamaan** dari gambar A ke gambar B. Contoh nyatanya dalam kehidupan sehari-hari adalah saat kamu memutar foto di ponsel sebesar `$90^\\circ$` ke kanan sekaligus mengaktifkan filter warna hitam-putih terbalik (negatif) pada foto yang sama.\n\nMengapa peserta sering salah pada soal komposit? Karena mereka hanya melihat satu perubahan yang paling mencolok (misalnya hanya melihat arah panahnya yang berputar) lalu terburu-buru memilih jawaban tanpa memeriksa perubahan kedua (misalnya warna panah yang juga harus dibalik). Padahal, pembuat soal sengaja menyediakan opsi pengecoh yang arahnya sudah benar tetapi warnanya salah, serta opsi lain yang warnanya sudah benar tetapi arahnya salah.\n\nKunci menyelesaikan transformasi komposit adalah **memecah proses pengecekan menjadi dua tahap terpisah**. Pada tahap pertama, fokus saja pada operasi pertama (misalnya putar gambarnya dulu sebesar `$90^\\circ$` atau `$180^\\circ$`). Setelah mendapatkan arah hadap yang benar, barulah pada tahap kedua terapkan operasi berikutnya (misalnya balik warnanya dari hitam menjadi putih, atau sebaliknya).",
    "keyPoints": [
      "Transformasi komposit berarti dua aturan dasar terjadi bersama-sama pada satu pasangan gambar.",
      "Jangan menebak sekaligus dalam satu detik; pecah menjadi langkah demi langkah: selesaikan aturan pertama dulu, baru aturan kedua.",
      "Kombinasi yang paling sering muncul adalah rotasi sudut (`$90^\\circ$` atau `$180^\\circ$`) digabungkan dengan inversi warna."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Matriks Gambar 3 x 3 dan Aturan Saling Menghilangkan (XOR)",
    "content": "Selain bentuk deret mendatar `$A : B = C : D$`, soal visual SKD CPNS juga kerap muncul dalam bentuk **matriks `$3 \\times 3$`**. Simbol `$3 \\times 3$` dibaca **tiga kali tiga**, artinya terdapat kotak besar berisi 3 baris mendatar dan 3 kolom menurun (total 9 kotak kecil), dengan kotak paling kanan bawah dikosongkan dan diberi tanda tanya (`?`). Cara membacanya adalah mengamati pola dari kolom kiri ke kolom tengah untuk menghasilkan kolom kanan pada setiap baris.\n\nSalah satu aturan paling khas pada matriks `$3 \\times 3$` adalah aturan **saling menghilangkan jika sama, dan tetap muncul jika berbeda**. Dalam logika komputer dan matematika, aturan ini dikenal dengan singkatan **XOR** (*exclusive OR*, yang artinya **hanya muncul jika salah satu punya, tetapi hilang jika keduanya punya**). Bayangkan dua lembar plastik bening bergambar garis yang ditumpuk: garis yang muncul di posisi yang sama pada kedua plastik akan terhapus, sedangkan garis yang hanya ada di salah satu plastik akan tetap terlihat pada gambar ketiga.\n\nUntuk mengerjakan soal matriks `$3 \\times 3$` dengan aturan ini, periksa baris pertama dan baris kedua lebih dulu untuk memastikan bahwa kolom 1 dan kolom 2 memang menghasilkan kolom 3 dengan aturan saling menghilangkan tersebut. Setelah terbukti benar pada dua baris pertama, barulah terapkan aturan yang persis sama pada baris ketiga untuk mengisi kotak tanda tanya.",
    "keyPoints": [
      "Simbol `$3 \\times 3$` dibaca 'tiga kali tiga', yaitu kotak berisi 3 baris mendatar dan 3 kolom tegak.",
      "Aturan XOR (saling menghilangkan): elemen pada posisi yang sama di kolom 1 dan kolom 2 akan hilang di kolom 3.",
      "Elemen yang hanya muncul di salah satu kotak (hanya di kolom 1 saja atau hanya di kolom 2 saja) akan tetap bertahan di kolom 3.",
      "Selalu uji aturan pada baris pertama dan baris kedua sebelum menerapkannya pada baris ketiga."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Membaca Bagan Posisi Visual (Antrean Lurus dan Meja Bundar)",
    "content": "Dalam kelompok materi penalaran analitis dan visual SKD CPNS, peserta juga sering menjumpai soal cerita yang dilengkapi **bagan posisi visual** berupa deretan kotak lurus (antrean/peringkat) atau bagan lingkaran kursi (meja bundar). Mengapa bagan gambar sangat membantu? Karena otak kita jauh lebih mudah memeriksa syarat kalimat jika setiap orang langsung ditempatkan ke dalam kotak atau kursi bernomor daripada hanya dibayangkan di kepala.\n\nPada **bagan antrean lurus**, aturan kuncinya adalah menuliskan nomor urut dari depan ke belakang (`$1, 2, 3, 4, 5$`), lalu membaca syarat perbandingan menggunakan simbol `<` (dibaca **lebih depan dari** atau **lebih kecil urutannya dari**). Mulailah dengan **mengunci posisi yang sudah pasti** (misalnya orang yang disebut berada di urutan ke-1), baru kemudian memasukkan pasangan orang yang berdekatan atau berurutan di tempat yang tersisa.\n\nPada **bagan meja bundar (siklis)**, aturan kuncinya adalah menentukan **arah pandang menghadap ke pusat meja**. Bayangkan dirimu sendiri duduk di kursi nomor tersebut sambil menatap bagian tengah meja: tangan kananmu menentukan arah **kanan**, dan tangan kirimu menentukan arah **kiri**. Selain itu, dua kursi yang saling **berhadapan langsung** pada meja bundar berjumlah genap selalu berjarak setengah lingkaran (pada 6 kursi, selisih nomornya adalah `$6 \\div 2 = 3$`, misalnya kursi 1 berhadapan dengan kursi 4).",
    "keyPoints": [
      "Gunakan bagan visual (slot bernomor) agar syarat posisi tidak saling tumpang tindih di ingatan.",
      "Pada antrean lurus, simbol `<` berarti posisi berada di depan; kunci dulu posisi mutlak yang sudah pasti, lalu uji syarat berurutan.",
      "Pada meja bundar, selalu bayangkan posisi badan menghadap ke pusat meja untuk membedakan sebelah kanan dan sebelah kiri.",
      "Dua kursi berhadapan pada meja bundar dengan `$N$` kursi (genap) selalu berselisih `$N \\div 2$` langkah (untuk 6 kursi, selisihnya 3)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 13: Membaca Matriks Bantu Jadwal dan Eliminasi Syarat Negatif",
    "content": "Bentuk bagan visual berikutnya adalah **matriks bantu jadwal dan penugasan**, yaitu tabel berisi nama orang pada baris sebelah kiri dan daftar hari atau tugas pada kolom sebelah atas. Dalam soal seperti ini, kita sering menjumpai **syarat negatif**, yaitu kalimat larangan seperti *tidak bertugas pada hari Senin maupun Rabu*. Jika langsung ditebak di kepala, syarat larangan sering membuat peserta bingung.\n\nCara termudah menaklukkannya adalah memakai simbol **tanda silang** (`$\\times$`) pada kotak yang tidak mungkin diisi. Jadi, simbol `$\\times$` pada tabel jadwal dibaca **dilarang** atau **tidak bertugas pada hari tersebut**. Begitu satu baris menyisakan hanya satu kotak kosong tanpa tanda silang, kotak itulah yang pasti menjadi jadwal orang tersebut.\n\nSetelah satu orang mendapatkan harinya, seluruh kolom hari itu langsung tertutup untuk orang lain. Barulah kita menggunakan syarat perbandingan waktu (siapa yang bertugas lebih awal dan siapa yang lebih akhir) untuk mengisi sisa kotak yang masih kosong.",
    "keyPoints": [
      "Buat tabel nama di baris kiri dan pilihan hari atau tugas di kolom atas.",
      "Simbol `$\\times$` (tanda silang) dibaca 'tidak mungkin' atau 'dilarang' untuk menandai syarat negatif.",
      "Jika sebuah baris hanya menyisakan satu kotak kosong tanpa tanda `$\\times$`, kotak itu langsung menjadi kepastian.",
      "Setelah satu jadwal terkunci, gunakan syarat urutan waktu (lebih awal atau lebih akhir) untuk menentukan sisa peserta."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 14: Peta Rangkuman 6 Ciri Perubahan dan Langkah Cek Cepat 15 Detik",
    "headers": [
      "Ciri Perubahan",
      "Apa yang Diamati pada A ke B",
      "Langkah Cek Cepat & Cara Coret Jawaban Salah"
    ],
    "rows": [
      [
        "1. Rotasi (Perputaran)",
        "Sudut putar (`$45^\\circ$`, `$90^\\circ$`, `$180^\\circ$`) dan arah putar (CW searah jarum jam atau CCW berlawanan jarum jam).",
        "Detik 5–9: Tentukan arah hadap baru gambar C; langsung coret semua opsi yang arah hadapnya salah."
      ],
      [
        "2. Refleksi (Pencerminan)",
        "Apakah kiri-kanan bertukar (cermin tegak) atau atas-bawah bertukar (cermin mendatar).",
        "Detik 5–9: Gunakan metode berjalan searah jarum jam pada bangun asimetris agar tidak tertukar dengan rotasi `$180^\\circ$`."
      ],
      [
        "3. Jumlah Sisi & Titik",
        "Penambahan atau pengurangan jumlah sisi poligon dan jumlah titik hitam/putih.",
        "Detik 10–12: Hitung sisi bangun luar dulu (coret yang salah jumlah sisi), lalu hitung titik hitam dan putih secara terpisah."
      ],
      [
        "4. Inversi Warna",
        "Pertukaran warna hitam menjadi putih dan putih menjadi hitam (penuh atau selektif).",
        "Detik 1–4: Warna adalah ciri paling mencolok; langsung coret semua opsi yang warna bingkai atau isinya tidak sesuai."
      ],
      [
        "5. Pertukaran Lapisan (In-Out)",
        "Bangun dalam membesar jadi bangun luar; bangun luar mengecil masuk ke dalam.",
        "Detik 13–15: Pastikan bangun luar dan dalam sudah tertukar ukurannya, sekaligus cek apakah warnanya ikut dibalik."
      ],
      [
        "6. Translasi (Pergeseran Posisi)",
        "Lompatan posisi titik atau elemen mengelilingi sudut bingkai (CW atau CCW).",
        "Detik 10–12: Lacak pergerakan satu elemen yang paling mudah dilihat, lalu coret opsi yang letak sudutnya meleset."
      ]
    ]
  }
],
  microDrills: [
    {
      id: 'TIU-F01-MD-01',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Rotasi 90 Derajat Searah Jarum Jam',
      stem: 'Pilihlah gambar yang tepat untuk melengkapi analogi hubungan gambar berikut ($A : B = C : ?$):',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 55, rotation: 0, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 55, rotation: 90, fill: 'none' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'triangle', x: 50, y: 50, size: 55, rotation: 0, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 55, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Segitiga diputar $90^\\circ$ searah jarum jam sehingga puncaknya menghadap ke kanan.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 55, rotation: 180, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Rotasi $180^\\circ$ membuat puncak segitiga menghadap ke bawah.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 55, rotation: 270, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Ini hasil rotasi $90^\\circ$ berlawanan jarum jam (menghadap kiri).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 55, rotation: 90, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Arah rotasi benar, tetapi warna tidak berubah menjadi hitam penuh.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 55, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Bentuk dasar C adalah segitiga, bukan panah.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Dari gambar $A$ ke $B$, panah yang semula menghadap ke atas ($0^\\circ$) diputar sebesar **$90^\\circ$ searah jarum jam** sehingga menghadap ke kanan ($90^\\circ$). Terapkan transformasi yang sama pada segitiga di gambar $C$: puncak segitiga yang menghadap ke atas berputar $90^\\circ$ searah jarum jam menjadi menghadap ke kanan.',
        fastTrick:
          'Arah atas $\\to$ kanan. Segitiga di $C$ puncaknya di atas, maka di $?$ puncaknya harus menunjuk ke kanan (Opsi A).',
      },
    },
    {
      id: 'TIU-F01-MD-02',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Inversi Warna Bangun (Putih ke Hitam)',
      stem: 'Tentukan gambar yang memiliki hubungan analogi yang sama seperti pasangan pertama:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'solid' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Bangun belum mengalami inversi warna.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi berubah menjadi segilima, padahal bentuk harus tetap segienam.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Arsiran garis miring tidak sesuai dengan perubahan menjadi hitam solid pada B.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar. Segienam tetap mempertahankan bentuk dan orientasinya serta berubah menjadi hitam penuh.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, rotation: 30, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Segienam ikut terputar $30^\\circ$, padahal tidak ada rotasi pada A ke B.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Transformasi dari $A$ ke $B$ mempertahankan bentuk, ukuran, dan orientasi bangun datar, tetapi mengubah isiannya dari transparan/putih (`none`) menjadi hitam penuh (`solid`). Maka segienam pada $C$ berubah menjadi segienam hitam penuh tanpa rotasi.',
      },
    },
    {
      id: 'TIU-F01-MD-03',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penambahan Jumlah Sisi Poligon (+1)',
      stem: 'Pilih gambar yang paling tepat untuk mengisi kotak bertanda tanya:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'triangle', x: 50, y: 50, size: 54, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'none' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Persegi memiliki 4 sisi (berkurang 1 dari segilima).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Segilima ($5$ sisi) bertambah $1$ sisi menjadi segienam ($6$ sisi).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'circle', x: 50, y: 50, size: 52, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Lingkaran tidak memiliki sudut/sisi poligon.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi benar ($6$), tetapi warna berubah menjadi hitam penuh.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'diamond', x: 50, y: 50, size: 54, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Belah ketupat hanya memiliki 4 sisi.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Hitung jumlah sisi bangun poligon: gambar $A$ adalah segitiga ($3$ sisi) dan gambar $B$ adalah persegi ($4$ sisi), sehingga aturannya adalah **$+1$ sisi**. Gambar $C$ adalah segilima ($5$ sisi), maka gambar $?$ harus memiliki $5 + 1 = 6$ sisi yaitu segienam (Opsi B).',
      },
    },
    {
      id: 'TIU-F01-MD-04',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Pertukaran Lapisan Dalam-Luar',
      stem: 'Tentukan gambar yang sesuai untuk melengkapi analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 68, fill: 'none' },
              { shape: 'square', x: 50, y: 50, size: 28, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
              { shape: 'circle', x: 50, y: 50, size: 30, fill: 'solid' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'triangle', x: 50, y: 54, size: 72, fill: 'none' },
              { shape: 'diamond', x: 50, y: 58, size: 26, fill: 'solid' },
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
                  { shape: 'diamond', x: 50, y: 50, size: 70, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 52, size: 26, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Belah ketupat yang semula kecil dan hitam membesar di luar (putih), sementara segitiga membesar/mengecil ke dalam (hitam).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 50, size: 70, fill: 'solid' },
                  { shape: 'triangle', x: 50, y: 52, size: 26, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Warna lapisan terbalik: lapisan luar harus tetap putih dan lapisan dalam harus hitam.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 54, size: 72, fill: 'none' },
                  { shape: 'diamond', x: 50, y: 58, size: 26, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi bangun dalam dan luar belum bertukar.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 52, size: 26, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bangun dalam pada C adalah belah ketupat, bukan persegi.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 50, size: 70, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 26, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bangun luar pada C adalah segitiga, bukan lingkaran.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$, dua bangun bertukar lapisan (dalam menjadi luar dan sebaliknya), sementara aturan warna tetap mempertahankan **bangun luar berwarna putih (`none`)** dan **bangun dalam berwarna hitam (`solid`)**. Maka pada $C$, belah ketupat menjadi bangun luar (putih) dan segitiga menjadi bangun dalam (hitam).',
      },
    },
    {
      id: 'TIU-F01-MD-05',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penambahan Titik & Perubahan Warna Titik',
      stem: 'Pilih gambar yang tepat untuk melengkapi hubungan gambar berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 56,
                dots: [{ x: 0, y: 0, filled: true }],
              },
            ],
          },
          {
            label: 'B',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 56,
                dots: [
                  { x: -10, y: 0, filled: true },
                  { x: 10, y: 0, filled: true },
                ],
              },
            ],
          },
          {
            label: 'C',
            elements: [
              {
                shape: 'circle',
                x: 50,
                y: 50,
                size: 58,
                dots: [
                  { x: -10, y: 0, filled: false },
                  { x: 10, y: 0, filled: false },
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
                    shape: 'circle',
                    x: 50,
                    y: 50,
                    size: 58,
                    dots: [{ x: 0, y: 0, filled: false }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik berkurang menjadi 1, padahal aturannya bertambah 1.',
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
                    shape: 'circle',
                    x: 50,
                    y: 50,
                    size: 58,
                    dots: [
                      { x: -12, y: 0, filled: true },
                      { x: 0, y: 0, filled: true },
                      { x: 12, y: 0, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik pada C berlubang/putih, tidak berubah menjadi hitam penuh.',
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
                    shape: 'circle',
                    x: 50,
                    y: 50,
                    size: 58,
                    dots: [
                      { x: -12, y: 0, filled: false },
                      { x: 0, y: 0, filled: false },
                      { x: 12, y: 0, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Jumlah titik putih bertambah dari 2 menjadi 3 di dalam lingkaran.',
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
                    shape: 'circle',
                    x: 50,
                    y: 50,
                    size: 58,
                    dots: [
                      { x: -10, y: -8, filled: false },
                      { x: 10, y: -8, filled: false },
                      { x: -10, y: 8, filled: false },
                      { x: 10, y: 8, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik menjadi 4 (bertambah 2).',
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
                    size: 56,
                    dots: [
                      { x: -12, y: 0, filled: false },
                      { x: 0, y: 0, filled: false },
                      { x: 12, y: 0, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bangun luar berubah menjadi persegi, padahal harus tetap lingkaran.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Dari $A$ ke $B$, bangun luar tetap dan jumlah titik di dalamnya bertambah $+1$ dengan jenis titik tetap sama. Karena gambar $C$ memiliki $2$ titik putih di dalam lingkaran, gambar $?$ harus memiliki $2 + 1 = 3$ titik putih di dalam lingkaran (Opsi C).',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-F01-HOTS-01',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Komposisi 2 Aturan: Rotasi 45 CW + Inversi Warna',
      stem: 'Tentukan gambar yang paling tepat untuk melengkapi pasangan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 0, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 45, fill: 'solid' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'cross', x: 50, y: 50, size: 52, rotation: 0, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'cross', x: 50, y: 50, size: 52, rotation: 0, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Warna berubah hitam, tetapi belum diputar $45^\\circ$ menyerupai huruf X.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'cross', x: 50, y: 50, size: 52, rotation: 45, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Sudah diputar $45^\\circ$, tetapi belum dihitamkan.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'cross', x: 50, y: 50, size: 52, rotation: 45, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar. Tanda tambah (+) berputar $45^\\circ$ menjadi tanda silang (X) sekaligus berubah menjadi hitam penuh.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'star', x: 50, y: 50, size: 54, rotation: 45, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Bentuk dasar berubah menjadi bintang.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'cross', x: 50, y: 50, size: 52, rotation: 45, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Arsiran tidak sesuai dengan isian hitam penuh pada B.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Dua transformasi bekerja bersamaan dari $A$ ke $B$: (1) rotasi sebesar **$45^\\circ$ searah jarum jam**, dan (2) inversi isian dari putih (`none`) menjadi hitam penuh (`solid`). Ketika tanda palang (`cross` $0^\\circ$) diputar $45^\\circ$, bentuknya berubah orientasi menjadi silang diagonal dan terisi hitam penuh (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-02',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Refleksi Horizontal (Kiri ke Kanan)',
      stem: 'Pilih gambar yang tepat untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
              { shape: 'circle', x: 34, y: 34, size: 14, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
              { shape: 'circle', x: 66, y: 34, size: 14, fill: 'solid' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
              { shape: 'triangle', x: 34, y: 66, size: 16, rotation: 0, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
                  { shape: 'triangle', x: 66, y: 34, size: 16, rotation: 0, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi berpindah secara diagonal ke kanan atas, padahal aturan A ke B adalah pencerminan horizontal (kiri ke kanan pada baris yang sama).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
                  { shape: 'triangle', x: 66, y: 66, size: 16, rotation: 0, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Pencerminan terhadap sumbu vertikal memindahkan segitiga kecil dari sudut kiri bawah ke sudut kanan bawah.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
                  { shape: 'triangle', x: 34, y: 34, size: 16, rotation: 0, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini pencerminan vertikal (bawah ke atas).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
                  { shape: 'triangle', x: 66, y: 66, size: 16, rotation: 180, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi benar, tetapi segitiga ikut terbalik $180^\\circ$ ke bawah.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 60, fill: 'none' },
                  { shape: 'circle', x: 66, y: 66, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Elemen di dalam C adalah segitiga, bukan lingkaran.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Perhatikan posisi lingkaran kecil pada $A$ (sudut kiri atas) ke $B$ (sudut kanan atas). Ini merupakan **refleksi horizontal (pencerminan kiri $\\leftrightarrow$ kanan)** dengan posisi vertikal tetap. Pada $C$, segitiga kecil berada di sudut kiri bawah; jika dicerminkan ke kanan, posisinya berpindah ke **sudut kanan bawah** dengan arah puncak tetap menghadap ke atas (Opsi B).',
      },
    },
    {
      id: 'TIU-F01-HOTS-03',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pengurangan Sisi (-1) & Arsiran Garis',
      stem: 'Tentukan gambar yang sesuai untuk mengisi bagian bertanda tanya:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'hexagon', x: 50, y: 50, size: 56, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'pentagon', x: 50, y: 50, size: 56, fill: 'striped' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'pentagon', x: 50, y: 50, size: 56, fill: 'none' }],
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
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 56, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi bertambah menjadi 6, padahal aturannya berkurang 1 sisi.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 52, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi benar (4), tetapi belum diberi arsiran garis miring.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 52, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Isian hitam penuh, bukan arsiran garis (`striped`).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 54, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Segitiga memiliki 3 sisi (berkurang 2 sisi).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 52, fill: 'striped' }] }],
          },
          optionAnalysis: 'Benar. Segilima ($5$ sisi) berkurang $1$ sisi menjadi persegi ($4$ sisi) dan terisi arsiran garis miring.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Dari $A$ ke $B$: (1) poligon berkurang $1$ sisi (segienam $\\to$ segilima), dan (2) isian berubah dari kosong (`none`) menjadi arsiran diagonal (`striped`). Terapkan pada $C$ (segilima kosong): berkurang $1$ sisi menjadi **persegi ($4$ sisi)** dengan **arsiran diagonal** (Opsi E).',
      },
    },
    {
      id: 'TIU-F01-HOTS-04',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rotasi 180 Derajat & Inversi Titik',
      stem: 'Pilih gambar yang paling tepat untuk melengkapi analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              {
                shape: 'triangle',
                x: 50,
                y: 50,
                size: 62,
                rotation: 0,
                dots: [{ x: 0, y: 6, filled: false }],
              },
            ],
          },
          {
            label: 'B',
            elements: [
              {
                shape: 'triangle',
                x: 50,
                y: 50,
                size: 62,
                rotation: 180,
                dots: [{ x: 0, y: 6, filled: true }],
              },
            ],
          },
          {
            label: 'C',
            elements: [
              {
                shape: 'arrow',
                x: 50,
                y: 50,
                size: 62,
                rotation: 90,
                dots: [{ x: 0, y: 8, filled: false }],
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
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 270,
                    dots: [{ x: 0, y: 8, filled: false }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah sudah berputar $180^\\circ$ ke kiri, tetapi titik di dalamnya belum berubah menjadi hitam penuh.',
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
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 180,
                    dots: [{ x: 0, y: 8, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah menghadap ke bawah (rotasi $90^\\circ$), bukan menghadap ke kiri (rotasi $180^\\circ$).',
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
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 270,
                    dots: [{ x: 0, y: 8, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Panah menghadap kanan ($90^\\circ$) diputar $180^\\circ$ menjadi menghadap kiri ($270^\\circ$) dan titik putih berubah menjadi titik hitam.',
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
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 0,
                    dots: [{ x: 0, y: 8, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah menghadap ke atas (rotasi $90^\\circ$ berlawanan jarum jam).',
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
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 270,
                    fill: 'solid',
                    dots: [{ x: 0, y: 8, filled: false }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Yang berubah warna menjadi hitam adalah titik di dalam, bukan badan panahnya.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$, bangun utama berputar **$180^\\circ$** (puncak atas berbalik ke bawah) dan titik putih di dalamnya berubah menjadi titik hitam penuh. Pada gambar $C$, panah menghadap ke kanan ($90^\\circ$); jika diputar $180^\\circ$, panah berbalik menghadap ke **kiri ($270^\\circ$)** dengan titik hitam di dalamnya (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-05',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rotasi 90 Derajat Berlawanan Jarum Jam (CCW)',
      stem: 'Tentukan gambar yang tepat untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 64, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 90, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 64, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 0, fill: 'solid' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
              { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 180, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 270, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Dari $180^\\circ$ (bawah) ke $270^\\circ$ (kiri) adalah rotasi searah jarum jam, padahal A ke B berlawanan jarum jam.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 90, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Panah menghadap bawah ($180^\\circ$) diputar $90^\\circ$ berlawanan jarum jam menjadi menghadap kanan ($90^\\circ$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 0, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Ini rotasi $180^\\circ$.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 90, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bingkai luar pada C adalah persegi, bukan lingkaran.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 42, rotation: 90, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah di dalam harus tetap hitam penuh.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$, bingkai luar tetap, sedangkan panah di dalam berputar dari arah kanan ($90^\\circ$) ke arah atas ($0^\\circ$), yaitu **$90^\\circ$ berlawanan jarum jam (CCW)**. Pada gambar $C$, panah menghadap ke bawah ($180^\\circ$); jika diputar $90^\\circ$ berlawanan jarum jam, panah akan menghadap ke **kanan ($90^\\circ$)** di dalam bingkai persegi (Opsi B).',
      },
    },
    {
      id: 'TIU-F01-HOTS-06',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Duplikasi Simetris Horizontal',
      stem: 'Pilih gambar yang tepat untuk melengkapi pasangan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'triangle', x: 50, y: 50, size: 36, rotation: 90, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [
              { shape: 'triangle', x: 30, y: 50, size: 36, rotation: 270, fill: 'none' },
              { shape: 'triangle', x: 70, y: 50, size: 36, rotation: 90, fill: 'none' },
            ],
          },
          {
            label: 'C',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 38, rotation: 90, fill: 'solid' }],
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
                  { shape: 'arrow', x: 30, y: 50, size: 38, rotation: 90, fill: 'solid' },
                  { shape: 'arrow', x: 70, y: 50, size: 38, rotation: 90, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kedua panah menghadap ke kanan (translasi), bukan saling bertolak belakang secara simetris.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 30, y: 50, size: 38, rotation: 90, fill: 'solid' },
                  { shape: 'arrow', x: 70, y: 50, size: 38, rotation: 270, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kedua panah saling berhadapan ke tengah, sedangkan pada B kedua segitiga saling membelakangi ke luar.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 30, y: 50, size: 38, rotation: 270, fill: 'solid' },
                  { shape: 'arrow', x: 70, y: 50, size: 38, rotation: 90, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Panah digandakan menjadi dua di sisi kiri dan kanan yang saling bertolak belakang (kiri menghadap kiri, kanan menghadap kanan).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 30, size: 38, rotation: 0, fill: 'solid' },
                  { shape: 'arrow', x: 50, y: 70, size: 38, rotation: 180, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Susunannya vertikal atas-bawah, padahal B tersusun horizontal kiri-kanan.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 30, y: 50, size: 38, rotation: 270, fill: 'none' },
                  { shape: 'arrow', x: 70, y: 50, size: 38, rotation: 90, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah berubah menjadi putih (`none`), padahal C berwarna hitam penuh.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada gambar $A$, terdapat satu segitiga tunggal di tengah. Pada gambar $B$, objek tersebut digandakan menjadi **dua elemen sejajar kiri-kanan** yang saling bertolak belakang secara simetris (kiri menghadap kiri, kanan menghadap kanan). Terapkan hal yang sama pada panah hitam di $C$: menjadi dua panah hitam sejajar kiri-kanan yang masing-masing menunjuk ke arah luar (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-07',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pertukaran Posisi Vertikal & Arsiran',
      stem: 'Tentukan gambar yang sesuai untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'circle', x: 50, y: 30, size: 28, fill: 'solid' },
              { shape: 'square', x: 50, y: 70, size: 28, fill: 'none' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'square', x: 50, y: 30, size: 28, fill: 'solid' },
              { shape: 'circle', x: 50, y: 70, size: 28, fill: 'none' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'triangle', x: 50, y: 30, size: 30, fill: 'solid' },
              { shape: 'diamond', x: 50, y: 70, size: 30, fill: 'none' },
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
                  { shape: 'diamond', x: 50, y: 30, size: 30, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 70, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi bangun atas-bawah sudah tertukar, tetapi aturan warna di B mewajibkan posisi atas tetap hitam dan bawah tetap putih.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 30, size: 30, fill: 'solid' },
                  { shape: 'triangle', x: 50, y: 70, size: 30, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Belah ketupat naik ke atas dan menjadi hitam, sementara segitiga turun ke bawah dan menjadi putih.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 30, size: 30, fill: 'none' },
                  { shape: 'diamond', x: 50, y: 70, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi bangun atas dan bawah belum bertukar.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 30, size: 30, fill: 'solid' },
                  { shape: 'triangle', x: 50, y: 70, size: 30, rotation: 180, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Segitiga ikut berputar $180^\\circ$ ke bawah.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 30, y: 50, size: 30, fill: 'solid' },
                  { shape: 'triangle', x: 70, y: 50, size: 30, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Susunan berubah menjadi horizontal kiri-kanan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Dari $A$ ke $B$, dua bangun vertikal bertukar tempat (atas $\\leftrightarrow$ bawah), sedangkan **slot warna berdasarkan posisi tetap**: elemen yang menempati posisi atas selalu berwarna hitam (`solid`) dan elemen yang menempati posisi bawah selalu berwarna putih (`none`). Maka belah ketupat pindah ke atas (hitam) dan segitiga pindah ke bawah (putih) (Opsi B).',
      },
    },
    {
      id: 'TIU-F01-HOTS-08',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rotasi 135 Derajat Searah Jarum Jam',
      stem: 'Pilih gambar yang paling tepat untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 0, fill: 'gray' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 135, fill: 'gray' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 90, fill: 'gray' }],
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
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 180, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. $90^\\circ \\to 180^\\circ$ hanya berputar $90^\\circ$.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 225, fill: 'gray' }] }],
          },
          optionAnalysis: 'Benar. $90^\\circ + 135^\\circ = 225^\\circ$ (menunjuk diagonal kiri bawah / arah jam 7.30).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 270, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. $90^\\circ \\to 270^\\circ$ adalah rotasi $180^\\circ$.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 315, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. Ini adalah rotasi $135^\\circ$ berlawanan jarum jam.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 58, rotation: 225, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Sudut rotasi benar, tetapi warna abu-abu hilang.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$, panah berputar dari arah atas ($0^\\circ$ / jam 12.00) ke diagonal kanan bawah ($135^\\circ$ / jam 04.30), yakni **$+135^\\circ$ searah jarum jam**. Terapkan sudut yang sama pada gambar $C$ yang menghadap kanan ($90^\\circ$ / jam 03.00): $90^\\circ + 135^\\circ = 225^\\circ$ (diagonal kiri bawah / jam 07.30) dengan warna tetap abu-abu (Opsi B).',
      },
    },
    {
      id: 'TIU-F01-HOTS-09',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Translasi Sudut Searah Jarum Jam',
      stem: 'Tentukan gambar yang sesuai untuk menggantikan tanda tanya:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
              { shape: 'star', x: 32, y: 32, size: 16, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
              { shape: 'star', x: 68, y: 68, size: 16, fill: 'solid' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
              { shape: 'cross', x: 68, y: 32, size: 16, fill: 'solid' },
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
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'cross', x: 32, y: 32, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi berpindah ke kiri atas (1 langkah CCW), padahal aturan A ke B adalah lompat diagonal (2 langkah sudut / 180 derajat).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'cross', x: 68, y: 68, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi berpindah ke kanan bawah (1 langkah CW).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'cross', x: 32, y: 68, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Perpindahan diagonal menyilang dari sudut kanan atas menuju sudut kiri bawah.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'cross', x: 50, y: 50, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Elemen berhenti di pusat persegi.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 64, fill: 'none' },
                  { shape: 'star', x: 32, y: 68, size: 16, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bentuk elemen pada C adalah palang (`cross`), bukan bintang.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$, bintang kecil berpindah secara **diagonal menyilang** dari sudut kiri atas ke sudut kanan bawah (setara rotasi $180^\\circ$ terhadap titik pusat persegi). Pada gambar $C$, tanda palang berada di sudut kanan atas; jika berpindah diagonal menyilang, posisinya menjadi di **sudut kiri bawah** (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-10',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perubahan Skala & Pembelahan Elemen',
      stem: 'Pilih gambar yang paling tepat untuk melengkapi pasangan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'circle', x: 50, y: 50, size: 54, fill: 'solid' }],
          },
          {
            label: 'B',
            elements: [
              { shape: 'circle', x: 34, y: 34, size: 22, fill: 'none' },
              { shape: 'circle', x: 66, y: 66, size: 22, fill: 'none' },
            ],
          },
          {
            label: 'C',
            elements: [{ shape: 'square', x: 50, y: 50, size: 52, fill: 'solid' }],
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
                  { shape: 'square', x: 34, y: 34, size: 22, fill: 'solid' },
                  { shape: 'square', x: 66, y: 66, size: 22, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Kedua persegi kecil masih hitam penuh, padahal pada B berubah menjadi putih (`none`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 34, y: 66, size: 22, fill: 'none' },
                  { shape: 'square', x: 66, y: 34, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi diagonalnya berada di kiri bawah–kanan atas, sedangkan pada B berada di kiri atas–kanan bawah.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 34, y: 34, size: 22, fill: 'none' },
                  { shape: 'square', x: 66, y: 66, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Satu persegi besar hitam terbelah menjadi dua persegi kecil putih di posisi diagonal kiri atas dan kanan bawah.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 32, y: 50, size: 22, fill: 'none' },
                  { shape: 'square', x: 68, y: 50, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Posisi sejajar mendatar, bukan diagonal.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 34, y: 34, size: 22, fill: 'none' },
                  { shape: 'diamond', x: 66, y: 66, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bentuk berubah menjadi belah ketupat.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Tiga aturan sekaligus diterapkan dari $A$ ke $B$: (1) bangun tunggal besar mengecil dan terbelah menjadi **dua bangun identik**, (2) keduanya ditempatkan pada **diagonal kiri atas dan kanan bawah**, dan (3) warna berubah dari hitam (`solid`) menjadi putih (`none`). Terapkan pada persegi hitam besar di $C$ untuk memperoleh Opsi C.',
      },
    },
    {
      id: 'TIU-F01-HOTS-11',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Inversi Arsiran Abu-Abu vs Garis + Rotasi 90',
      stem: 'Tentukan gambar yang sesuai untuk mengisi bagian bertanda tanya:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'diamond', x: 50, y: 50, size: 62, rotation: 0, fill: 'gray' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'diamond', x: 50, y: 50, size: 62, rotation: 90, fill: 'striped' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 0, fill: 'gray' }],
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
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 90, fill: 'striped' }] }],
          },
          optionAnalysis: 'Benar. Segitiga diputar $90^\\circ$ searah jarum jam dan isian abu-abu berubah menjadi arsiran garis miring.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 90, fill: 'gray' }] }],
          },
          optionAnalysis: 'Salah. Warna abu-abu belum berubah menjadi arsiran garis.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 0, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Segitiga belum diputar $90^\\circ$.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 270, fill: 'striped' }] }],
          },
          optionAnalysis: 'Salah. Arah rotasi berlawanan jarum jam (ke kiri).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, rotation: 90, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Isian berubah menjadi hitam penuh, bukan arsiran diagonal.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Belah ketupat vertikal di $A$ berubah menjadi horizontal di $B$ (rotasi **$90^\\circ$ searah jarum jam**) disertai perubahan tekstur dari abu-abu (`gray`) menjadi arsiran diagonal (`striped`). Maka segitiga di $C$ diputar $90^\\circ$ searah jarum jam (menghadap kanan) dengan tekstur arsiran diagonal (Opsi A).',
      },
    },
    {
      id: 'TIU-F01-HOTS-12',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penambahan 2 Titik & Rotasi 45 Derajat',
      stem: 'Pilih gambar yang paling tepat untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 50,
                rotation: 0,
                dots: [{ x: 0, y: 0, filled: true }],
              },
            ],
          },
          {
            label: 'B',
            elements: [
              {
                shape: 'square',
                x: 50,
                y: 50,
                size: 50,
                rotation: 45,
                dots: [
                  { x: -10, y: 0, filled: true },
                  { x: 0, y: 0, filled: true },
                  { x: 10, y: 0, filled: true },
                ],
              },
            ],
          },
          {
            label: 'C',
            elements: [
              {
                shape: 'cross',
                x: 50,
                y: 50,
                size: 54,
                rotation: 0,
                dots: [
                  { x: -8, y: 0, filled: true },
                  { x: 8, y: 0, filled: true },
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
                    shape: 'cross',
                    x: 50,
                    y: 50,
                    size: 54,
                    rotation: 45,
                    dots: [
                      { x: -10, y: 0, filled: true },
                      { x: 0, y: 0, filled: true },
                      { x: 10, y: 0, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik hanya bertambah 1 (menjadi 3), padahal aturan A ke B bertambah 2 titik (dari 1 ke 3).',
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
                    shape: 'cross',
                    x: 50,
                    y: 50,
                    size: 54,
                    rotation: 0,
                    dots: [
                      { x: -9, y: -9, filled: true },
                      { x: 9, y: -9, filled: true },
                      { x: -9, y: 9, filled: true },
                      { x: 9, y: 9, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Jumlah titik benar (4), tetapi bentuk palang belum diputar $45^\\circ$.',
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
                    shape: 'cross',
                    x: 50,
                    y: 50,
                    size: 54,
                    rotation: 45,
                    dots: [
                      { x: -9, y: -9, filled: true },
                      { x: 9, y: -9, filled: true },
                      { x: -9, y: 9, filled: true },
                      { x: 9, y: 9, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Bangun diputar $45^\\circ$ dan jumlah titik hitam bertambah $+2$ (dari 2 menjadi 4).',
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
                    shape: 'cross',
                    x: 50,
                    y: 50,
                    size: 54,
                    rotation: 45,
                    dots: [
                      { x: -9, y: -9, filled: false },
                      { x: 9, y: -9, filled: false },
                      { x: -9, y: 9, filled: false },
                      { x: 9, y: 9, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Titik berubah menjadi putih berlubang.',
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
                    size: 50,
                    rotation: 45,
                    dots: [
                      { x: -9, y: -9, filled: true },
                      { x: 9, y: -9, filled: true },
                      { x: -9, y: 9, filled: true },
                      { x: 9, y: 9, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Bentuk bangun pada C adalah palang (`cross`), bukan persegi.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Dari $A$ ke $B$, persegi berputar **$45^\\circ$** dan titik hitam di dalamnya bertambah **$+2$** (dari $1$ menjadi $3$). Pada gambar $C$, terdapat tanda palang dengan $2$ titik hitam; setelah diputar $45^\\circ$ dan ditambah $2$ titik hitam, hasilnya adalah silang dengan **$4$ titik hitam** (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-13',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penghilangan Bingkai Luar & Pembesaran Elemen Dalam',
      stem: 'Tentukan gambar yang tepat untuk melengkapi hubungan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'hexagon', x: 50, y: 50, size: 70, fill: 'none' },
              { shape: 'star', x: 50, y: 50, size: 28, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [{ shape: 'star', x: 50, y: 50, size: 58, fill: 'none' }],
          },
          {
            label: 'C',
            elements: [
              { shape: 'circle', x: 50, y: 50, size: 70, fill: 'none' },
              { shape: 'pentagon', x: 50, y: 50, size: 28, fill: 'solid' },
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
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 58, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Segilima membesar, tetapi warnanya masih hitam penuh (belum diinversi menjadi putih).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'circle', x: 50, y: 50, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Yang dipertahankan dan diperbesar adalah elemen dalam (segilima), bukan bingkai luar (lingkaran).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Bingkai lingkaran luar dihapus, sedangkan segilima dalam membesar dan berubah menjadi putih (`none`).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 58, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Elemen dalam pada C adalah segilima ($5$ sisi), bukan segienam.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 58, rotation: 180, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Segilima terbalik $180^\\circ$, padahal tidak ada rotasi pada A ke B.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada $A \\to B$: (1) bingkai luar dihapus, (2) elemen dalam diperbesar menjadi ukuran utama, dan (3) isiannya diinversi dari hitam (`solid`) menjadi putih (`none`). Maka pada gambar $C$, lingkaran luar hilang dan segilima hitam di dalamnya membesar menjadi **segilima putih** (Opsi C).',
      },
    },
    {
      id: 'TIU-F01-HOTS-14',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Refleksi Vertikal (Atas ke Bawah) & Inversi Titik',
      stem: 'Pilih gambar yang paling tepat untuk melengkapi pasangan analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [
              { shape: 'triangle', x: 50, y: 34, size: 34, rotation: 0, fill: 'none' },
              { shape: 'circle', x: 50, y: 72, size: 14, fill: 'solid' },
            ],
          },
          {
            label: 'B',
            elements: [
              { shape: 'triangle', x: 50, y: 66, size: 34, rotation: 180, fill: 'none' },
              { shape: 'circle', x: 50, y: 28, size: 14, fill: 'none' },
            ],
          },
          {
            label: 'C',
            elements: [
              { shape: 'arrow', x: 50, y: 34, size: 36, rotation: 0, fill: 'none' },
              { shape: 'square', x: 50, y: 72, size: 14, fill: 'solid' },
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
                  { shape: 'arrow', x: 50, y: 66, size: 36, rotation: 180, fill: 'none' },
                  { shape: 'square', x: 50, y: 28, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Pencerminan vertikal sudah benar, tetapi persegi kecil di atas belum berubah menjadi putih (`none`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 66, size: 36, rotation: 0, fill: 'none' },
                  { shape: 'square', x: 50, y: 28, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah di bawah masih menghadap ke atas (tidak ikut dicerminkan secara vertikal).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 66, size: 36, rotation: 180, fill: 'none' },
                  { shape: 'square', x: 50, y: 28, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar. Seluruh komposisi dicerminkan atas-bawah (panah turun ke bawah menghadap bawah, persegi naik ke atas dan berubah menjadi putih).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 66, size: 36, rotation: 180, fill: 'solid' },
                  { shape: 'square', x: 50, y: 28, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Panah ikut terisi hitam, padahal bangun utama tetap putih.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 66, size: 36, rotation: 180, fill: 'none' },
                  { shape: 'circle', x: 50, y: 28, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Salah. Elemen kecil pada C adalah persegi, bukan lingkaran.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Dari $A$ ke $B$, panel dicerminkan terhadap sumbu horizontal (atas $\\leftrightarrow$ bawah): segitiga di atas turun ke bawah dengan puncak menghadap ke bawah, sementara lingkaran hitam di bawah naik ke atas dan berubah warna menjadi putih (`none`). Terapkan pencerminan yang sama pada panah dan persegi kecil di $C$ untuk mendapatkan Opsi C.',
      },
    },
    {
      id: 'TIU-F01-HOTS-15',
      moduleId: 'TIU-F01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kombinasi 3 Aturan: Rotasi 90 CW + Tambah 1 Sisi + Inversi Warna',
      stem: 'Tentukan gambar yang paling tepat untuk melengkapi analogi berikut:',
      figural: {
        kind: 'analogy',
        panels: [
          {
            label: 'A',
            elements: [{ shape: 'triangle', x: 50, y: 50, size: 54, rotation: 0, fill: 'none' }],
          },
          {
            label: 'B',
            elements: [{ shape: 'diamond', x: 50, y: 50, size: 58, rotation: 90, fill: 'solid' }],
          },
          {
            label: 'C',
            elements: [{ shape: 'square', x: 50, y: 50, size: 50, rotation: 0, fill: 'solid' }],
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
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi menjadi 5 dan warna putih, tetapi segilima belum diputar $90^\\circ$ searah jarum jam.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 90, fill: 'solid' }] }],
          },
          optionAnalysis: 'Salah. Warna masih hitam penuh, belum diinversi menjadi putih (`none`).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Jumlah sisi menjadi 6 (bertambah 2), padahal aturannya $+1$ sisi.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar. Persegi ($4$ sisi, hitam) berubah menjadi segilima ($5$ sisi), diputar $90^\\circ$ searah jarum jam (puncak menunjuk kanan), dan diinversi menjadi putih (`none`).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 270, fill: 'none' }] }],
          },
          optionAnalysis: 'Salah. Puncak segilima menunjuk ke kiri (rotasi $90^\\circ$ berlawanan jarum jam).',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Ini adalah soal HOTS tiga parameter sekaligus:\n1. **Jumlah sisi ($+1$):** Segitiga ($3$) $\\to$ Segiempat/belah ketupat ($4$), maka Persegi ($4$) $\\to$ **Segilima ($5$)**.\n2. **Rotasi ($90^\\circ$ CW):** Puncak atas berputar $90^\\circ$ searah jarum jam menunjuk ke **kanan**.\n3. **Inversi warna:** Putih menjadi hitam (`A -> B`), maka hitam pada `C` menjadi **putih (`none`)**.\nHanya Opsi D yang memenuhi ketiga syarat secara bersamaan.',
        fastTrick:
          'Cek warna dulu (hitam $\\to$ putih, coret B) dan jumlah sisi ($4 + 1 = 5$, coret C), lalu pastikan puncak segilima menghadap ke kanan (Opsi D).',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-F01-01',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Apa langkah tercepat dalam menyelesaikan soal analogi figural kompleks dengan 3 parameter perubahan?',
      back: 'Gunakan Metode Eliminasi 1 Parameter: lacak satu elemen paling mencolok (misal arah panah atau warna titik), coret opsi yang salah, lalu cek parameter berikutnya.',
      memoryHook: 'Jangan analisis seluruh gambar sekaligus—kunci 1 ciri paling mencolok dulu!',
    },
    {
      id: 'FC-TIU-F01-02',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Bagaimana membedakan hasil Rotasi $180^\\circ$ dengan Pencerminan Horizontal (`flipX`)?',
      back: 'Rotasi $180^\\circ$ membalik atas-bawah DAN kiri-kanan sekaligus.\nPencerminan Horizontal hanya menukar kiri-kanan, sementara posisi atas-bawah tetap.',
      memoryHook: 'Cermin kiri-kanan = atas tetap di atas!',
    },
    {
      id: 'FC-TIU-F01-03',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Berapa derajat sudut setiap arah mata angin utama pada soal rotasi panah?',
      back: 'Atas = $0^\\circ$ | Kanan Atas = $45^\\circ$ | Kanan = $90^\\circ$ | Kanan Bawah = $135^\\circ$ | Bawah = $180^\\circ$ | Kiri Bawah = $225^\\circ$ | Kiri = $270^\\circ$ | Kiri Atas = $315^\\circ$.',
      memoryHook: 'Setiap geser 1 arah jarum kompas = $45^\\circ$.',
    },
    {
      id: 'FC-TIU-F01-04',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Jika tanda tambah (+) diputar sebesar $45^\\circ$, berubah menjadi bentuk apakah?',
      back: 'Tanda silang diagonal (X).',
      memoryHook: '+ diputar 45 derajat = X.',
    },
    {
      id: 'FC-TIU-F01-05',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Apa arti dari simbol CW dan CCW dalam pembahasan figural?',
      back: 'CW = Clockwise (searah jarum jam).\nCCW = Counter-Clockwise (berlawanan arah jarum jam).',
      memoryHook: 'Rotasi $90^\\circ$ CW = Rotasi $270^\\circ$ CCW.',
    },
    {
      id: 'FC-TIU-F01-06',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Sebutkan urutan nama poligon berdasarkan jumlah sisinya dari 3 sampai 8!',
      back: '3: Segitiga (Triangle)\n4: Segiempat (Square/Diamond)\n5: Segilima (Pentagon)\n6: Segienam (Hexagon)\n7: Segitujuh (Heptagon)\n8: Segidelapan (Octagon)',
      memoryHook: 'Tri (3) - Quad (4) - Penta (5) - Hexa (6) - Hepta (7) - Octa (8).',
    },
    {
      id: 'FC-TIU-F01-07',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Apa yang terjadi pada aturan "Pertukaran Lapisan Dalam-Luar" (In-Out Swap)?',
      back: 'Bangun yang semula berada di dalam membesar menjadi bingkai luar, dan bangun terluar mengecil masuk ke dalam.',
      memoryHook: 'Dalam keluar membesar, luar masuk mengecil.',
    },
    {
      id: 'FC-TIU-F01-08',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Ketika suatu elemen berpindah dari sudut kiri atas persegi ke sudut kanan bawah, perpindahan itu setara dengan operasi apa?',
      back: 'Transposisi diagonal menyilang (atau rotasi $180^\\circ$ terhadap titik pusat persegi).',
      memoryHook: 'Kiri atas <-> Kanan bawah = Diagonal menyilang.',
    },
    {
      id: 'FC-TIU-F01-09',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Pada soal pencerminan vertikal (atas $\\leftrightarrow$ bawah), apa yang terjadi pada puncak segitiga yang semula menunjuk ke atas?',
      back: 'Posisi segitiga turun ke bawah DAN puncaknya berbalik menunjuk ke bawah.',
      memoryHook: 'Cermin air di bawah = bentuk ikut terbalik atas-bawah!',
    },
    {
      id: 'FC-TIU-F01-10',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Apa dua jenis variasi dalam aturan "Duplikasi Kiri-Kanan" yang sering mengecoh peserta?',
      back: '1. Translasi sejajar (kedua gambar menghadap arah yang sama).\n2. Simetri cermin (kedua gambar saling bertolak belakang atau saling berhadapan).',
      memoryHook: 'Selalu cek apakah dua gambar kembar itu menghadap sama atau berlawanan!',
    },
    {
      id: 'FC-TIU-F01-11',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Jika sebuah panah menghadap ke kanan ($90^\\circ$) diputar $135^\\circ$ searah jarum jam, ke arah mana ia menunjuk?',
      back: '$90^\\circ + 135^\\circ = 225^\\circ$, yaitu arah diagonal kiri bawah (arah jam 07.30).',
      memoryHook: '90 (kanan) + 90 (bawah) + 45 (kiri bawah) = diagonal kiri bawah.',
    },
    {
      id: 'FC-TIU-F01-12',
      moduleId: 'TIU-F01',
      category: 'TIU',
      front: 'Mengapa penting memeriksa warna titik di dalam bangun secara terpisah dari warna bangun utamanya?',
      back: 'Karena pada soal HOTS figural, sering kali bangun utama tidak berubah warna sementara titik di dalamnya mengalami inversi (putih menjadi hitam atau sebaliknya).',
      memoryHook: 'Pisahkan aturan bangun luar dengan aturan titik dalam.',
    },
  ],
};
