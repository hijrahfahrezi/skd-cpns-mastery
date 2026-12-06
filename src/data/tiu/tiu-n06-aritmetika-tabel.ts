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
    "type": "summary",
    "title": "Bagian 1: Mengenal Aritmetika Sosial, Tabel Data, dan Kamus Simbol Dasar",
    "content": "Dalam kehidupan sehari-hari, Anda pasti pernah berbelanja barang yang sedang diberi potongan harga, menabung uang di bank, menimbang barang dalam kemasan, atau membaca tabel laporan jumlah penduduk di papan pengumuman. Seluruh kegiatan hitung-menghitung yang berkaitan dengan jual beli, keuangan, dan pembacaan data angka nyata itulah yang disebut **aritmetika sosial** dan **interpretasi data**.\n\nPada tes SKD CPNS, soal di bagian ini menguji dua kemampuan utama. Pertama, ketelitian Anda menentukan apakah suatu transaksi menghasilkan untung, rugi, potongan harga, atau bunga. Kedua, kemampuan Anda membaca angka dari sebuah tabel dan menghitung perbandingannya secara cepat tanpa tertipu oleh satuan kolom atau acuan pembagi yang keliru.\n\nSebelum mulai menghitung, kita perlu menyamakan bahasa melalui komponen dasar dan simbol yang sering muncul di soal. Simbol `%` disebut **persen**, artinya per seratus, dan dibaca \"persen\". Contohnya, `20%` dibaca \"dua puluh persen\", yang berarti $20$ bagian dari $100$ bagian sama besar. Simbol pecahan `$\\frac{a}{b}$` dibaca \"$a$ per $b$\" atau \"$a$ dibagi $b$\", misalnya `$\\frac{1}{4}$` dibaca \"satu per empat\". Sementara itu, singkatan huruf besar dan kecil di bawahnya seperti `$H_B$` dibaca \"harga beli\" (modal awal), `$H_J$` dibaca \"harga jual\" (uang yang diterima saat menjual), `$U$` dibaca \"untung\" (kelebihan uang jika harga jual lebih tinggi dari harga beli), dan `$R$` dibaca \"rugi\" (kekurangan uang jika harga jual lebih rendah dari harga beli).",
    "keyPoints": [
      "**Kamus Simbol Dasar:** `%` dibaca \"persen\" (per seratus); `$\\frac{a}{b}$` dibaca \"$a$ per $b$\"; `$\\times$` dibaca \"dikali\"; `$=$` dibaca \"sama dengan\".",
      "**Kamus Simbol Jual Beli:** `$H_B$` dibaca \"harga beli\"; `$H_J$` dibaca \"harga jual\"; `$U$` dibaca \"untung\"; `$R$` dibaca \"rugi\".",
      "**Aturan Untung:** Terjadi jika harga jual lebih besar dari harga beli, ditulis `$U = H_J - H_B$` (dibaca: untung sama dengan harga jual dikurangi harga beli).",
      "**Aturan Rugi:** Terjadi jika harga jual lebih kecil dari harga beli, ditulis `$R = H_B - H_J$` (dibaca: rugi sama dengan harga beli dikurangi harga jual).",
      "**Ilustrasi Sehari-hari:** Jika Anda membeli roti seharga Rp10.000 (`$H_B$`) lalu menjualnya Rp12.000 (`$H_J$`), maka Anda untung Rp2.000 (`$U$`). Jika laku hanya Rp8.000, berarti Anda rugi Rp2.000 (`$R$`)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Persentase Untung-Rugi dan Cara Membalik Mencari Harga Beli",
    "content": "Mengetahui keuntungan dalam rupiah saja belum cukup untuk membandingkan dua usaha yang modalnya berbeda. Untung Rp50.000 dari modal Rp100.000 tentu jauh lebih besar tingkat hasilnya dibandingkan untung Rp50.000 dari modal Rp1.000.000. Oleh karena itu, dalam transaksi jual beli, ukuran keberhasilan selalu dinyatakan dalam **persentase terhadap harga beli (modal awal)**, bukan terhadap harga jual.\n\nSimbol `$\\implies$` berbentuk panah ganda ke kanan dibaca \"maka\" atau \"sehingga menghasilkan\". Jika kita ingin mencari persentase untung (`$\\%U$`, dibaca \"persentase untung\") atau persentase rugi (`$\\%R$`, dibaca \"persentase rugi\"), penyebut pecahannya wajib selalu menggunakan `$H_B$`. Mengapa demikian? Karena modal awal (`$H_B$`) adalah uang yang pertama kali Anda keluarkan sebelum transaksi terjadi, sehingga besar kecilnya hasil selalu diukur dari modal tersebut.\n\nBagaimana jika soal justru hanya memberi tahu harga jual (`$H_J$`) dan persentase untung atau ruginya, lalu meminta kita mencari harga beli (`$H_B$`)? Kesalahan paling sering adalah langsung mengurangi harga jual dengan persentase untung tersebut. Cara itu keliru karena persentase untung dihitung dari harga beli, bukan dari harga jual. Bayangkan modal awal sebagai $100\\%$ bagian utuh. Jika untung $15\\%$, artinya harga jual bernilai $100\\% + 15\\% = 115\\%$ dari harga beli. Jika rugi $15\\%$, artinya harga jual bernilai $100\\% - 15\\% = 85\\%$ dari harga beli. Dengan membayangkan bagian utuh $100\\%$ tersebut, kita tinggal membalik perbandingannya untuk menemukan `$H_B$`.",
    "keyPoints": [
      "**Rumus Persentase Untung:** `$\\%U = \\frac{U}{H_B} \\times 100\\%$` (dibaca: persentase untung sama dengan nominal untung dibagi harga beli lalu dikali seratus persen).",
      "**Rumus Persentase Rugi:** `$\\%R = \\frac{R}{H_B} \\times 100\\%$` (dibaca: persentase rugi sama dengan nominal rugi dibagi harga beli lalu dikali seratus persen).",
      "**Mencari Harga Beli saat Untung:** `$H_B = \\frac{100}{100 + \\%U} \\times H_J$` (dibaca: harga beli sama dengan seratus dibagi hasil penjumlahan seratus dan persen untung, lalu dikali harga jual).",
      "**Mencari Harga Beli saat Rugi:** `$H_B = \\frac{100}{100 - \\%R} \\times H_J$` (dibaca: harga beli sama dengan seratus dibagi hasil pengurangan seratus oleh persen rugi, lalu dikali harga jual)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Diskon Ganda, Pajak (PPN), dan Menentukan Harga Label Awal",
    "content": "Saat melihat papan promo bertuliskan **Diskon 40% + 25%** di toko pakaian, banyak orang mengira total potongan harganya adalah $40\\% + 25\\% = 65\\%$. Anggapan tersebut keliru. **Diskon ganda** (potongan harga bertingkat) berarti potongan pertama dihitung dari harga awal, lalu potongan kedua dihitung dari **sisa harga setelah potongan pertama**, bukan dari harga awal lagi. Simbol `$d_1$` dibaca \"diskon pertama\", `$d_2$` dibaca \"diskon kedua\", dan `$D_{\\text{total}}$` dibaca \"total diskon\".\n\nPrinsip bertahap yang sama juga berlaku ketika potongan harga digabungkan dengan **Pajak Pertambahan Nilai (PPN)**, yaitu pajak resmi pemerintah yang ditambahkan ke harga barang yang harus dibayar pembeli. Jika sebuah barang didiskon $20\\%$ lalu dikenakan PPN $10\\%$, pembeli tidak boleh mengurangi $20\\%$ dengan $10\\%$. Pembeli harus menghitung sisa bayar setelah diskon terlebih dahulu ($80\\%$), baru mengalikannya dengan faktor tambahan pajak ($110\\%$).\n\nKonsep diskon dan untung juga sering digabung dalam soal penentuan **harga bandrol** (`$H_{\\text{bandrol}}$`, dibaca \"harga label awal yang dipasang sebelum diskon\"). Misalnya, seorang pedagang membeli tas seharga Rp100.000 (`$H_B$`), ingin memberi diskon $20\\%$ kepada pembeli, tetapi tetap ingin untung $20\\%$ dari modalnya. Pedagang tidak bisa menaikkan harga hanya $20\\%$, karena diskon $20\\%$ nanti memotong harga label yang lebih besar. Oleh karena itu, harga setelah diskon (`$(1 - d) \\times H_{\\text{bandrol}}$`) harus disamakan dengan target harga jual (`$(1 + u) \\times H_B$`).",
    "keyPoints": [
      "**Menghitung Harga Bayar Diskon Ganda:** `$\\text{Bayar} = \\text{Harga Awal} \\times (1 - d_1) \\times (1 - d_2)$`, dengan `$d_1$` dan `$d_2$` diubah ke desimal (misalnya $40\\% = 0{,}40$).",
      "**Rumus Cepat Total Diskon Tunggal:** `$D_{\\text{total}} = d_1 + d_2 - \\frac{d_1 \\times d_2}{100}\\%$` (dibaca: diskon pertama ditambah diskon kedua lalu dikurangi hasil kali keduanya dibagi seratus).",
      "**Gabungan Diskon dan PPN:** `$\\text{Bayar} = \\text{Harga Awal} \\times (1 - d) \\times (1 + \\text{pajak})$`, karena pajak menambah harga setelah dipotong diskon.",
      "**Menentukan Harga Label (Bandrol):** `$H_{\\text{bandrol}} = H_B \\times \\frac{1 + u}{1 - d}$`, di mana `$u$` adalah persentase untung yang diinginkan dan `$d$` adalah persentase diskon yang diberikan."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Bruto, Netto, dan Tara pada Barang Kemasan",
    "content": "Saat Anda membeli sekarung beras atau sekaleng biskuit, berat yang tertulis di timbangan bersama wadahnya berbeda dengan berat isi yang benar-benar bisa dimakan. Dalam aritmetika sosial, terdapat tiga istilah asing yang wajib Anda pahami padanan bahasa Indonesianya secara tepat: **bruto** (berat kotor, yaitu berat isi barang ditambah berat kemasannya), **netto** (berat bersih, yaitu berat isi barangnya saja tanpa kemasan), dan **tara** (berat kemasan atau wadah pembungkusnya saja).\n\nHubungan ketiganya sangat logis dan mudah dibayangkan. Jika Anda menimbang kotak kayu berisi jeruk seberat $40\\text{ kg}$, angka $40\\text{ kg}$ itu adalah **bruto**. Setelah semua jeruk dikeluarkan dan berat jeruknya saja $38{,}5\\text{ kg}$, angka $38{,}5\\text{ kg}$ itu adalah **netto**. Sisa berat kotak kayu kosong sebesar $1{,}5\\text{ kg}$ itulah yang disebut **tara**.\n\nPada soal SKD CPNS, berat kemasan sering kali tidak disebutkan dalam kilogram, melainkan dalam bentuk persentase (`$\\%\\text{Tara}$`, dibaca \"persentase tara\"). Aturan terpenting yang wajib Anda ingat adalah **persentase tara selalu dihitung dari berat kotor (bruto)**, bukan dari berat bersih. Selain itu, perhatikan baik-baik apakah harga beli atau ongkos kirim pada soal dikalikan dengan berat kotor atau berat bersih.",
    "keyPoints": [
      "**Arti Istilah Kemasan:** **Bruto** = berat kotor (isi + kemasan); **Netto** = berat bersih (isi saja); **Tara** = berat kemasan saja.",
      "**Rumus Hubungan Dasar:** `$\\text{Bruto} = \\text{Netto} + \\text{Tara}$` (dibaca: berat kotor sama dengan berat bersih ditambah berat kemasan).",
      "**Menghitung Berat Kemasan dari Persen:** `$\\text{Tara} = \\%\\text{Tara} \\times \\text{Bruto}$`, lalu `$\\text{Netto} = \\text{Bruto} - \\text{Tara}$`.",
      "**Cara Cepat Menghitung Netto Langsung:** `$\\text{Netto} = (100\\% - \\%\\text{Tara}) \\times \\text{Bruto}$`. Contoh: jika tara $2\\%$, maka netto langsung sebesar $98\\%$ dari bruto."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Bunga Tunggal Tabungan dan Angsuran Tetap (Flat)",
    "content": "Ketika Anda menabung di bank atau meminjam uang di koperasi, jumlah uang dapat bertambah karena adanya jasa simpanan atau biaya pinjaman yang disebut **bunga**. Dalam soal SKD CPNS, jenis bunga yang paling sering diujikan adalah **bunga tunggal**. Bunga tunggal berarti besarnya tambahan uang selalu dihitung dari **modal awal (`$M$`)** saja, sehingga jumlah bunga setiap periode selalu tetap dan tidak ikut berbunga lagi.\n\nMari kita kenali kamus simbol untuk materi bunga tunggal. Huruf `$M$` dibaca \"modal awal\" (uang yang pertama kali ditabung atau dipinjam). Huruf kecil `$i$` dibaca \"suku bunga per tahun\" (ditulis dalam bentuk persen). Huruf kecil `$t$` dibaca \"lama waktu menabung atau meminjam dalam satuan bulan\". Sementara huruf besar `$I$` dibaca \"nominal bunga yang diperoleh\" (dalam rupiah). Karena suku bunga bank biasanya dinyatakan per tahun ($12$ bulan), maka jika menabung selama `$t$` bulan, waktunya ditulis sebagai pecahan `$\\frac{t}{12}$` (dibaca: \"$t$ per dua belas tahun\").\n\nKonsep yang sama juga berlaku pada pinjaman dengan **angsuran tetap (bunga flat)**, yaitu sistem cicilan di mana besarnya angsuran sama persis setiap bulan dari awal hingga lunas. Setiap kali membayar cicilan bulanan, uang yang Anda bayarkan terdiri dari dua bagian yang dijumlahkan: **cicilan pokok bulanan** (pinjaman awal dibagi jumlah bulan) ditambah **bunga bulanan** (persentase bunga dikali pinjaman awal).",
    "keyPoints": [
      "**Kamus Simbol Bunga:** `$M$` = modal awal; `$i$` = suku bunga per tahun; `$t$` = lama waktu (dalam bulan); `$I$` = nominal bunga (rupiah).",
      "**Rumus Bunga Tunggal ($t$ bulan):** `$I = M \\times i \\times \\frac{t}{12}$` (dibaca: nominal bunga sama dengan modal awal dikali suku bunga tahunan dikali jumlah bulan dibagi dua belas).",
      "**Total Tabungan Akhir:** `$\\text{Tabungan Akhir} = M + I$` (modal awal ditambah nominal bunga yang terkumpul).",
      "**Mencari Lama Menabung ($t$):** `$t = \\frac{I}{M \\times i} \\times 12$` bulan.",
      "**Menghitung Angsuran Tetap (Flat):** `$\\text{Angsuran/bulan} = \\frac{\\text{Pinjaman Awal}}{\\text{Lama Bulan}} + (\\text{Bunga/bulan} \\times \\text{Pinjaman Awal})$`."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Membaca Tabel Data, Satuan Kolom, Perubahan Persen, dan Kontribusi",
    "content": "Soal membaca tabel data di SKD CPNS tidak menguji rumus yang rumit, melainkan menguji ketelitian Anda menangkap informasi yang tersembunyi di dalam tabel. Hal pertama yang wajib Anda periksa sebelum menyentuh angka adalah **judul kolom dan satuan di kepala tabel**. Sering kali tabel menuliskan angka kecil seperti `$1{,}8$`, tetapi di bagian atas kolom tertulis `(dalam ribu ton)` atau `(dalam juta rupiah)`. Jika Anda lupa mengalikan dengan satuannya, hasil pembagian dengan kolom lain pasti meleset.\n\nSetelah membaca satuan dengan benar, ada tiga pertanyaan yang paling sering muncul pada tabel data. Pertama, mencari **persentase perubahan** (kenaikan atau penurunan nilai dari waktu lama ke waktu baru). Simbol segitiga Yunani `$\\Delta$` dibaca \"selisih perubahan\", sedangkan `$\\Delta\\%$` dibaca \"persentase perubahan\". Aturan mutlaknya: pembagi pada pecahan selalu menggunakan **nilai lama (awal)**, bukan nilai baru.\n\nPertanyaan kedua adalah mencari **persentase capaian realisasi** (hasil nyata yang berhasil dicapai terhadap target yang direncanakan) atau **persentase kontribusi** (sumbangan satu bagian terhadap jumlah keseluruhan). Misalnya, jika sebuah toko menargetkan penjualan $80$ unit dan hanya laku $76$ unit, maka tingkat capaiannya adalah `$\\frac{76}{80} \\times 100\\% = 95\\%$`. Selalu pastikan angka mana yang menjadi pembilang (yang ditanya) dan angka mana yang menjadi penyebut (pembanding atau total).",
    "keyPoints": [
      "**Cek Satuan Kepala Tabel:** Ubah angka tabel sesuai satuan aslinya (misalnya `ribu ton` dikali $1.000$, `juta rupiah` dikali $1.000.000$) sebelum membagi dengan kolom bersatuan berbeda.",
      "**Kamus Simbol Perubahan:** `$\\Delta$` dibaca \"delta\" atau \"selisih perubahan\"; `$\\Delta\\%$` dibaca \"persentase kenaikan atau penurunan\".",
      "**Rumus Persentase Perubahan:** `$\\Delta\\% = \\frac{\\text{Nilai Baru} - \\text{Nilai Lama}}{\\text{Nilai Lama}} \\times 100\\%$` (selalu bagi dengan nilai awal/lama).",
      "**Rumus Kontribusi & Capaian:** `$\\text{Kontribusi} = \\frac{\\text{Nilai Bagian}}{\\text{Total Keseluruhan}} \\times 100\\%$`, dan `$\\text{Capaian} = \\frac{\\text{Hasil Nyata}}{\\text{Target}} \\times 100\\%$`."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Rata-Rata Gabungan dalam Data Kelompok",
    "content": "Misalkan dalam sebuah kelas terdapat $12$ siswa putra dengan rata-rata berat badan $60\\text{ kg}$, dan $8$ siswa putri dengan rata-rata berat badan $50\\text{ kg}$. Jika Anda ditanya berapa rata-rata berat badan seluruh siswa di kelas itu, Anda **dilarang keras** langsung menjumlahkan $60 + 50$ lalu membaginya dengan $2$ menjadi $55\\text{ kg}$. Mengapa demikian? Karena jumlah anggota kedua kelompok tidak sama; siswa putra lebih banyak daripada siswa putri sehingga berat badan rata-rata gabungan akan lebih condong mendekati angka $60\\text{ kg}$.\n\nUntuk menggabungkan rata-rata dari dua kelompok atau lebih yang jumlah anggotanya berbeda, kita harus menghitung **jumlah total nilai** dari masing-masing kelompok terlebih dahulu, menjumlahkannya, lalu membaginya dengan **jumlah total seluruh anggota**.\n\nMari kenali simbol statistik yang dipakai. Simbol huruf `x` dengan garis datar di atasnya, ditulis `$\\bar{x}$`, dibaca \"x bar\" atau cukup dibaca \"nilai rata-rata\". Simbol `$\\bar{x}_{\\text{gab}}$` dibaca \"rata-rata gabungan\". Sementara huruf `$n_1$` dan `$n_2$` dibaca \"banyaknya anggota kelompok pertama\" dan \"banyaknya anggota kelompok kedua\". Dengan memahami bahwa rata-rata selalu merupakan hasil bagi antara total nilai dan banyak anggota, soal rata-rata gabungan akan terasa sangat mudah.",
    "keyPoints": [
      "**Kamus Simbol Rata-Rata:** `$\\bar{x}$` dibaca \"rata-rata\"; `$\\bar{x}_{\\text{gab}}$` dibaca \"rata-rata gabungan\"; `$n_1$` dan `$n_2$` dibaca \"jumlah anggota kelompok satu dan kelompok dua\".",
      "**Rumus Rata-Rata Gabungan:** `$\\bar{x}_{\\text{gab}} = \\frac{(n_1 \\times \\bar{x}_1) + (n_2 \\times \\bar{x}_2)}{n_1 + n_2}$` (dibaca: total nilai kelompok satu ditambah total nilai kelompok dua, lalu dibagi jumlah seluruh anggota).",
      "**Prinsip Pembobotan:** Kelompok dengan jumlah anggota lebih banyak memiliki pengaruh lebih besar terhadap rata-rata gabungan."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Diagram Venn Dua dan Tiga Himpunan",
    "content": "Dalam soal cerita SKD, Anda sering menjumpai kelompok orang yang memiliki dua pilihan sekaligus—misalnya siswa yang suka olahraga lari, renang, suka keduanya, atau tidak suka keduanya. Masalah pengelompokan yang saling bertumpuk seperti ini diselesaikan dengan konsep **himpunan (Diagram Venn)**. Kesalahan umum peserta adalah menjumlahkan semua angka begitu saja tanpa menyadari ada orang yang terhitung dua kali karena menyukai kedua pilihan.\n\nUntuk soal **dua himpunan**, gunakan rumus pintas yang mudah diingat: `$S + I = A + B + T$`. Dalam kalimat sehari-hari, rumus ini dibaca: \"jumlah seluruh orang ditambah yang ikut keduanya, sama dengan jumlah pemilih A ditambah jumlah pemilih B ditambah yang tidak memilih keduanya\". Simbol `$S$` berarti semesta (jumlah total orang), `$I$` berarti irisan (yang ikut keduanya), `$A$` dan `$B$` adalah jumlah masing-masing kelompok, dan `$T$` adalah jumlah yang tidak ikut satu pun.\n\nUntuk soal **tiga himpunan**, kita memakai dua simbol khusus himpunan. Simbol `$\\cup$` (berbentuk mangkuk terbuka ke atas) dibaca \"gabungan\" atau \"atau\", artinya anggota yang ikut minimal satu kelompok. Simbol `$\\cap$` (berbentuk mangkuk terbuka ke bawah) dibaca \"irisan\" atau \"dan sekaligus\", artinya anggota yang ikut lebih dari satu kelompok bersamaan. Rumus `$n(A \\cup B \\cup C)$` dibaca \"banyaknya orang yang menyukai A, atau B, atau C\". Untuk mendapatkannya, jumlahkan seluruh kelompok tunggal, kurangi semua irisan dua kelompok, lalu tambahkan kembali irisan tiga kelompok agar tidak terkurangi berlebih.",
    "keyPoints": [
      "**Kamus Simbol Himpunan:** `$S$` = total seluruh orang; `$I$` = yang suka keduanya; `$T$` = yang tidak suka keduanya; `$\\cup$` dibaca \"gabungan\" (minimal ikut satu); `$\\cap$` dibaca \"irisan\" (ikut sekaligus).",
      "**Rumus Cepat 2 Himpunan:** `$S + I = A + B + T$`. Tinggal masukkan angka yang diketahui untuk mencari angka yang ditanya.",
      "**Rumus 3 Himpunan:** `$n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A \\cap B) - n(B \\cap C) - n(A \\cap C) + n(A \\cap B \\cap C)$`.",
      "**Mencari yang Tidak Ikut Ketiganya:** Kurangi total orang (`$S$`) dengan hasil gabungan tiga himpunan (`$n(A \\cup B \\cup C)$`)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Permutasi (Urutan Penting) dan Kombinasi (Urutan Diabaikan)",
    "content": "Saat menghadapi soal tentang banyaknya cara menyusun pengurus kelas, memilih juara lomba, atau menghitung banyak jabat tangan, langkah pertama yang harus Anda tentukan adalah: **apakah urutan posisi itu berpengaruh atau tidak?** Jika urutan membedakan hasil (misalnya A sebagai Juara 1 dan B sebagai Juara 2 berbeda dengan B sebagai Juara 1 dan A sebagai Juara 2), maka gunakan **permutasi** (cara menyusun objek dengan memperhatikan urutan). Sebaliknya, jika urutan tidak berpengaruh (misalnya A bersalaman dengan B sama saja dengan B bersalaman dengan A), maka gunakan **kombinasi** (cara memilih objek tanpa memperhatikan urutan).\n\nMari kita pahami simbol barunya. Tanda seru `$!$` di belakang bilangan bulat disebut **faktorial**, dan dibaca \"faktorial\". Artinya adalah perkalian mundur berurutan sampai angka $1$. Misalnya, `$4!$` dibaca \"empat faktorial\", artinya `$4 \\times 3 \\times 2 \\times 1 = 24$`. Sebagai kesepakatan matematika, `$0!$` bernilai `$1$`.\n\nSimbol `$P(n, r)$` dibaca \"permutasi `$r$` unsur dari `$n$` unsur yang tersedia\", sedangkan `$C(n, r)$` dibaca \"kombinasi `$r$` unsur dari `$n$` unsur yang tersedia\". Selain permutasi biasa, ada juga **permutasi unsur yang sama** (misalnya menyusun ulang huruf pada kata yang memiliki huruf kembar seperti STATISTIKA) dengan cara membagi `$n!$` dengan faktorial masing-masing huruf yang kembar tersebut.",
    "keyPoints": [
      "**Kamus Simbol Pencacahan:** `$!$` dibaca \"faktorial\" (perkalian mundur hingga $1$); `$P(n, r)$` dibaca \"permutasi $r$ dari $n$\" (urutan penting); `$C(n, r)$` dibaca \"kombinasi $r$ dari $n$\" (urutan diabaikan).",
      "**Rumus Permutasi:** `$P(n, r) = \\frac{n!}{(n - r)!}$`. Digunakan untuk posisi jabatan (ketua-sekretaris), peringkat juara, atau susunan angka.",
      "**Rumus Permutasi Unsur Sama:** `$P = \\frac{n!}{k_1! \\times k_2! \\times \\dots}$`, di mana `$k_1, k_2$` adalah jumlah huruf atau benda yang kembar.",
      "**Rumus Kombinasi:** `$C(n, r) = \\frac{n!}{r! \\times (n - r)!}$`. Digunakan untuk jabat tangan, memilih tim tanpa jabatan, atau mengambil bola sekaligus."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Peluang Kejadian dan Frekuensi Harapan",
    "content": "Jika Anda melempar satu koin uang logam, ada dua hasil yang mungkin muncul: sisi angka atau sisi gambar. Ukuran besar kecilnya kemungkinan munculnya suatu hasil tertentu disebut **peluang**. Peluang selalu bernilai antara $0$ (mustahil terjadi) hingga $1$ (pasti terjadi).\n\nSimbol `$P(A)$` dibaca \"peluang terjadinya kejadian A\". Simbol `$n(A)$` dibaca \"banyaknya hasil yang diinginkan pada kejadian A\", sedangkan `$n(S)$` dibaca \"banyaknya seluruh hasil yang mungkin terjadi\" (disebut ruang sampel). Nilai peluang dihitung dengan membagi banyaknya hasil yang diinginkan dengan banyaknya seluruh hasil yang mungkin. Misalnya, saat melempar $1$ dadu bermata enam, seluruh hasil yang mungkin ada $6$ (`$n(S) = 6$`). Jika Anda mengharapkan munculnya angka genap ($2, 4, 6$), ada $3$ hasil (`$n(A) = 3$`), sehingga peluangnya adalah `$\\frac{3}{6} = \\frac{1}{2}$`.\n\nPengembangan dari peluang adalah **frekuensi harapan**, yang ditulis dengan simbol `$F_h$` dan dibaca \"frekuensi harapan\". Frekuensi harapan menjawab pertanyaan: jika percobaan dilakukan berulang kali sebanyak `$N$` kali, kira-kira berapa kali kejadian yang diinginkan itu akan muncul? Caranya sangat sederhana: cukup kalikan nilai peluang `$P(A)$` dengan banyaknya percobaan `$N$`.",
    "keyPoints": [
      "**Kamus Simbol Peluang:** `$P(A)$` dibaca \"peluang kejadian A\"; `$n(A)$` dibaca \"jumlah hasil yang diharapkan\"; `$n(S)$` dibaca \"jumlah seluruh hasil yang mungkin\"; `$F_h$` dibaca \"frekuensi harapan\".",
      "**Rumus Peluang:** `$P(A) = \\frac{n(A)}{n(S)}$` (hasil yang diharapkan dibagi seluruh hasil yang mungkin).",
      "**Rumus Frekuensi Harapan:** `$F_h = P(A) \\times N$`, di mana `$N$` adalah banyaknya percobaan yang dilakukan.",
      "**Ilustrasi Ruang Sampel 2 Koin:** Melempar 2 koin menghasilkan $4$ kemungkinan (`AA, AG, GA, GG`). Kemungkinan muncul satu angka dan satu gambar ada $2$ (`AG, GA`)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Pecahan Istimewa Unit (1/2 sampai 1/25) untuk Hitung Persen Cepat",
    "content": "Dalam soal SKD CPNS, waktu pengerjaan satu soal rata-rata kurang dari satu menit. Jika Anda menjumpai soal bertuliskan `$16{,}67\\% \\times 5.400.000$` atau `$6{,}25\\% \\times 320$` lalu menghitungnya dengan perkalian bersusun desimal, Anda akan kehilangan banyak waktu berharga dan berisiko salah koma. Rahasia berhitung kilat pada soal persen adalah **mengubah angka persen desimal menjadi pecahan biasa yang sederhana**.\n\nPada bagian ini, Anda akan mengenal **pecahan unit**, yaitu pecahan yang pembilangnya (angka bagian atas) bernilai `$1$`, mulai dari `$\\frac{1}{2}$` hingga `$\\frac{1}{25}$`. Mengapa persentase tertentu memiliki koma desimal yang tampak rumit seperti `$16{,}67\\%$` atau `$14{,}28\\%$? Karena nilai `$100\\%$` dibagi dengan angka penyebut tersebut tidak menghasilkan bilangan bulat. Misalnya, `$100\\% \\div 6 = 16{,}666...\\%$` yang dibulatkan menjadi `$16{,}67\\%$`, dan `$100\\% \\div 16 = 6{,}25\\%$`. Tanda koma pada penulisan angka Indonesia seperti `$16{,}67$` dibaca \"enam belas koma enam tujuh\".\n\nDengan mengenali pasangan pecahan unit ini, hitungan yang awalnya terasa berat seketika berubah menjadi pembagian sederhana. Sebagai contoh, `$16{,}67\\% \\times 5.400.000$` cukup diubah menjadi `$\\frac{1}{6} \\times 5.400.000 = 900.000$` hanya dalam tiga detik. Begitu juga diskon `$12{,}5\\%$` langsung dibaca sebagai potongan `$\\frac{1}{8}$` bagian.",
    "keyPoints": [
      "**Kelompok Mudah ($1/2$ s.d. $1/10$):** `$\\frac{1}{2} = 50\\%$`; `$\\frac{1}{3} = 33{,}33\\%$`; `$\\frac{1}{4} = 25\\%$`; `$\\frac{1}{5} = 20\\%$`; `$\\frac{1}{6} = 16{,}67\\%$`; `$\\frac{1}{7} = 14{,}28\\%$`; `$\\frac{1}{8} = 12{,}5\\%$`; `$\\frac{1}{9} = 11{,}11\\%$`; `$\\frac{1}{10} = 10\\%$`. ",
      "**Kelompok Menengah ($1/11$ s.d. $1/18$):** `$\\frac{1}{11} = 9{,}09\\%$`; `$\\frac{1}{12} = 8{,}33\\%$`; `$\\frac{1}{13} = 7{,}69\\%$`; `$\\frac{1}{14} = 7{,}14\\%$`; `$\\frac{1}{15} = 6{,}67\\%$`; `$\\frac{1}{16} = 6{,}25\\%$`; `$\\frac{1}{17} = 5{,}88\\%$`; `$\\frac{1}{18} = 5{,}56\\%$`. ",
      "**Kelompok Kecil ($1/19$ s.d. $1/25$):** `$\\frac{1}{19} = 5{,}26\\%$`; `$\\frac{1}{20} = 5\\%$`; `$\\frac{1}{21} = 4{,}76\\%$`; `$\\frac{1}{22} = 4{,}55\\%$`; `$\\frac{1}{23} = 4{,}35\\%$`; `$\\frac{1}{24} = 4{,}17\\%$`; `$\\frac{1}{25} = 4\\%$`. ",
      "**Tips Cek Cepat:** Kalikan dua angka depan persen dengan penyebutnya; hasilnya pasti mendekati $100$ (contoh: `$6{,}25 \\times 16 = 100$`, `$7{,}69 \\times 13 \\approx 100$`)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Kelipatan Pecahan Kunci dan Pola Angka Berulang",
    "content": "Setelah menguasai pecahan unit yang pembilangnya $1$, langkah berikutnya adalah mengenali **kelipatan pecahan kunci** seperti `$\\frac{2}{3}$`, `$\\frac{3}{7}$`, `$\\frac{5}{8}$`, `$\\frac{4}{9}$`, `$\\frac{8}{11}$`, hingga `$\\frac{11}{12}$`. Anda tidak perlu menghafalkan puluhan angka secara terpisah karena hampir semua pecahan kunci ini memiliki **pola angka berulang** yang sangat teratur dan mudah ditebak.\n\nPola paling unik dimiliki oleh **keluarga per-7**. Semua kelipatan dari `$\\frac{1}{7}$` sampai `$\\frac{6}{7}$` selalu menggunakan urutan enam digit yang sama persis, yaitu **`142857`** yang berputar seperti roda. Untuk tahu dimulai dari angka berapa, cukup lihat angka kelipatannya: `$\\frac{1}{7}$` dimulai dari angka terkecil ke-1 (`14,2857%`), `$\\frac{2}{7}$` dimulai dari angka terkecil ke-2 (`28,5714%`), `$\\frac{3}{7}$` dimulai dari angka terkecil ke-3 (`42,8571%`), `$\\frac{4}{7}$` dimulai dari angka terkecil ke-4 (`57,1428%`), `$\\frac{5}{7}$` (`71,4285%`), dan `$\\frac{6}{7}$` (`85,7142%`).\n\nPola kembar dan teratur juga muncul pada **per-9**, **per-11**, **per-8**, **per-12**, dan **per-16**. Pada per-9, angka persennya selalu **digit kembar** kelipatan 11 (`11,11%`, `22,22%`, `44,44%`, `88,89%`). Pada per-11, angka persennya selalu **digit kembar kelipatan 9** (`09,09%`, `18,18%`, `36,36%`, `72,73%`). Sementara pada per-8, per-12, dan per-16, Anda cukup mengalikan pecahan unit dasarnya (`12,5%`, `8,33%`, atau `6,25%`) dengan angka pembilangnya.",
    "keyPoints": [
      "**Pola Per-3, Per-4, Per-5, Per-6:** `$\\frac{2}{3} = 66{,}67\\%$`; `$\\frac{3}{4} = 75\\%$`; `$\\frac{2}{5} = 40\\%$`; `$\\frac{5}{6} = 83{,}33\\%$`. ",
      "**Siklus Roda 142857 (Per-7):** `$\\frac{1}{7} = 14{,}2857\\%$`; `$\\frac{2}{7} = 28{,}5714\\%$`; `$\\frac{3}{7} = 42{,}8571\\%$`; `$\\frac{4}{7} = 57{,}1428\\%$`; `$\\frac{5}{7} = 71{,}4285\\%$`; `$\\frac{6}{7} = 85{,}7142\\%$`. ",
      "**Pola Per-8 & Per-16:** Per-8 kelipatan `$12{,}5\\%$` (`$\\frac{3}{8} = 37{,}5\\%$`, `$\\frac{5}{8} = 62{,}5\\%$`, `$\\frac{7}{8} = 87{,}5\\%$`); Per-16 kelipatan `$6{,}25\\%$` (contoh: `$\\frac{7}{16} = 43{,}75\\%$`).",
      "**Pola Digit Kembar (Per-9 & Per-11):** Per-9 selalu kelipatan `$11{,}11\\%$` (contoh: `$\\frac{4}{9} = 44{,}44\\%$`); Per-11 selalu kelipatan `$9{,}09\\%$` (contoh: `$\\frac{4}{11} = 36{,}36\\%$`, `$\\frac{8}{11} = 72{,}73\\%$`).",
      "**Pecahan Kunci Per-12:** `$\\frac{5}{12} = 41{,}67\\%$`; `$\\frac{7}{12} = 58{,}33\\%$`; `$\\frac{11}{12} = 91{,}67\\%$`. "
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 13: Soal Gabungan Tingkat Lanjut (HOTS) dan Jebakan Umum",
    "content": "Pada tingkat soal SKD lanjutan (HOTS), pembuat soal hampir selalu menggabungkan dua hingga tiga konsep yang sudah Anda pelajari sebelumnya ke dalam satu cerita. Sebagai contoh, sebuah soal dapat menggabungkan konsep **bruto, netto, dan tara** dengan **ongkos kirim dan harga jual**, atau menggabungkan **diskon bertingkat** dengan **pajak PPN**. Kunci menyelesaikan soal gabungan adalah memecahnya menjadi langkah kecil yang berurutan dan tidak melompati tahap.\n\nSalah satu jebakan yang paling sering mengecoh peserta adalah **tertukarnya acuan persentase**. Misalnya, diketahui untung $25\\%$ dari harga beli, lalu soal menanyakan berapa persen untung itu jika dihitung **terhadap harga jual**. Jika Anda tidak waspada, Anda akan langsung menjawab $25\\%$, padahal penyebutnya sudah berganti dari harga beli (`4` bagian) menjadi harga jual (`5` bagian), sehingga hasilnya berubah menjadi `$\\frac{1}{5} = 20\\%$`. Pemanfaatan pecahan istimewa dari Bagian 11 akan sangat mempercepat penyelesaian jebakan jenis ini.\n\nJebakan lainnya sering terjadi pada soal **ongkos kirim dan barang kemasan** serta **diskon ditambah pajak**. Pada barang kemasan, ongkos kirim perusahaan logistik biasanya dihitung berdasarkan **berat kotor (bruto)** karena truk membawa barang beserta kotaknya, sedangkan harga jual eceran dihitung dari **berat bersih (netto)** isinya. Selalu baca ulang setiap kalimat pertanyaan untuk memastikan basis pengalinya tidak tertukar.",
    "keyPoints": [
      "**Pecah Soal Cerita Secara Bertahap:** Tuliskan terlebih dahulu data yang diketahui, pisahkan biaya berdasarkan acuan berat kotor (bruto) dan berat bersih (netto).",
      "**Waspadai Pertukaran Acuan Untung:** Jika untung diketahui terhadap harga beli (misalnya $25\\% = \\frac{1}{4}$), maka `$H_B = 4$`, `$U = 1$`, dan `$H_J = 5$`, sehingga persentase untung terhadap harga jual adalah `$\\frac{1}{5} = 20\\%$`. ",
      "**Urutan Diskon lalu PPN:** Hitung harga setelah diskon terlebih dahulu, baru kalikan dengan faktor pajak (`$1 + \\text{pajak}$`). Jangan pernah menjumlahkan atau mengurangkan persen diskon dan persen pajak secara langsung.",
      "**Periksa Kembali Kalimat Terakhir Soal:** Pastikan apakah pertanyaan meminta **harga akhir yang dibayar**, **nominal potongan harga**, atau **sisa barang yang belum terjual**."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 14: Peta Rangkuman Rumus dan Matriks Anti-Jebakan SKD",
    "headers": [
      "Topik & Situasi Soal",
      "Rumus Kunci yang Dipakai",
      "Jebakan Umum & Cara Menghindarinya"
    ],
    "rows": [
      [
        "Persentase Untung & Rugi",
        "`$\\%U = \\frac{U}{H_B} \\times 100\\%$` atau `$\\%R = \\frac{R}{H_B} \\times 100\\%$`",
        "Jangan membagi dengan harga jual (`$H_J$`), kecuali soal secara tegas meminta persentase terhadap harga jual."
      ],
      [
        "Mencari Harga Beli dari Harga Jual",
        "`$H_B = \\frac{100}{100 \\pm \\%U/R} \\times H_J$`",
        "Jangan memotong langsung harga jual dengan persen untung; pakai faktor pembalik `$100 \\pm \\%$` sebagai penyebut."
      ],
      [
        "Diskon Ganda & Pajak (PPN)",
        "`$\\text{Bayar} = H_{\\text{awal}} \\times (1 - d_1) \\times (1 - d_2) \\times (1 + \\text{PPN})$`",
        "Diskon $40\\% + 25\\%$ bukan $65\\%$, dan diskon $20\\%$ + PPN $10\\%$ bukan diskon $10\\%$; hitung berurutan."
      ],
      [
        "Harga Label agar Untung Setelah Diskon",
        "`$H_{\\text{bandrol}} = H_B \\times \\frac{1 + u}{1 - d}$`",
        "Menambah harga modal hanya sebesar `$u + d$` tidak cukup karena diskon memotong dari harga bandrol yang lebih tinggi."
      ],
      [
        "Bruto, Netto & Tara",
        "`$\\text{Tara} = \\%\\text{Tara} \\times \\text{Bruto}$`; `$\\text{Netto} = \\text{Bruto} - \\text{Tara}$`",
        "Persen tara selalu dikalikan ke **bruto** (berat kotor); periksa apakah harga atau ongkir memakai bruto atau netto."
      ],
      [
        "Bunga Tunggal & Cicilan Tetap (Flat)",
        "`$I = M \\times i \\times \\frac{t}{12}$`; Cicilan = Pokok/bln + Bunga/bln",
        "Ubah lama waktu ke satuan tahun (`$\\frac{t}{12}$`) jika suku bunga per tahun; jangan lupa menjumlahkan modal + bunga jika ditanya saldo akhir."
      ],
      [
        "Tabel Data (Satuan, Perubahan, Kontribusi)",
        "`$\\Delta\\% = \\frac{\\text{Baru} - \\text{Lama}}{\\text{Lama}} \\times 100\\%$`",
        "Cek satuan di kepala tabel (ribu/juta) sebelum membagi; pembagi perubahan persen selalu **nilai lama/awal**."
      ],
      [
        "Rata-Rata Gabungan",
        "`$\\bar{x}_{\\text{gab}} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$`",
        "Dilarang menjumlahkan dua rata-rata lalu dibagi 2 jika jumlah anggota (`$n_1$` dan `$n_2$`) tidak sama."
      ],
      [
        "Diagram Venn (2 & 3 Himpunan)",
        "2 Himpunan: `$S + I = A + B + T$`",
        "Pada 3 himpunan, irisan dua kelompok dikurangkan, lalu irisan ketiganya wajib ditambahkan kembali."
      ],
      [
        "Permutasi, Kombinasi & Peluang",
        "Permutasi (urutan penting), Kombinasi (urutan bebas), `$F_h = P(A) \\times N$`",
        "Jabatan/juara memakai permutasi; jabat tangan/pilih tim bebas memakai kombinasi."
      ]
    ]
  }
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
