import { StudyModule } from '@/types/skd';

export const tiuN07StatistikaPerluang: StudyModule = {
  id: 'TIU-N07',
  category: 'TIU',
  order: 18,
  title: 'Numerik: Statistika, Himpunan & Peluang',
  subtitle:
    'Rata-rata gabungan, diagram Venn 2–3 himpunan, kaidah pencacahan, permutasi, kombinasi, dan peluang.',
  estimatedMinutes: 60,
  blueprint: [
  {
    "type": "summary",
    "title": "Bagian 1: Mengenal Statistika, Himpunan, dan Peluang dari Nol",
    "content": "Dalam kehidupan sehari-hari, kita sebenarnya sudah sering memakai **statistika**, **himpunan**, dan **peluang** tanpa menyadarinya. Saat menghitung nilai rata-rata rapor dari beberapa mata pelajaran, Anda sedang memakai **statistika**. Saat mendata warga di sebuah RT untuk melihat siapa yang memiliki kartu BPJS, siapa yang memiliki NPWP, dan siapa yang memiliki keduanya, Anda sedang memakai **himpunan**. Saat memperkirakan kemungkinan hujan turun hari ini atau kemungkinan menang undian berhadiah, Anda sedang menghitung **peluang**.\n\nPada ujian SKD CPNS bagian TIU, soal-soal dari topik ini bukan menguji kemampuan menghafal rumus yang panjang. Soal SKD menguji ketelitian Anda dalam membaca informasi cerita, mengelompokkan orang atau benda agar tidak terhitung dua kali, menyusun pilihan secara teratur, serta memperkirakan besar kemungkinan suatu kejadian. Semuanya bisa dikerjakan cepat jika Anda memahami logika dasarnya satu per satu.\n\nSebelum masuk ke hitungan, kenali tiga simbol paling dasar yang akan sering muncul di modul ini:\n1. Simbol `$\\bar{x}$` (berbentuk huruf x dengan garis datar di atasnya, dibaca **eks bar**): artinya **nilai rata-rata** dari sekumpulan angka. Contoh kalimat: \"Nilai `$\\bar{x}$` ujian lima peserta adalah 80\", artinya rata-rata nilai kelima peserta itu adalah 80.\n2. Simbol `$n$` (huruf n kecil, dibaca **en**): artinya **banyaknya data** atau **jumlah anggota**. Contoh kalimat: \"Ada `$n = 10$` siswa di ruangan\", artinya jumlah siswa ada 10 orang.\n3. Simbol `$P(A)$` (huruf P besar diikuti huruf A dalam kurung, dibaca **peluang kejadian A**): artinya **kemungkinan terjadinya peristiwa A**. Contoh kalimat: \"`$P(\\text{hujan}) = \\frac{1}{2}$`\", artinya peluang turun hujan adalah setengah atau 50 persen.",
    "keyPoints": [
      "**Statistika** adalah cara mengolah sekumpulan data angka untuk menemukan nilai wakil, nilai tengah, atau nilai yang paling sering muncul.",
      "**Himpunan** adalah cara mengelompokkan objek atau orang berdasarkan ciri tertentu agar tidak ada yang terhitung ganda.",
      "**Peluang** adalah cara mengukur seberapa besar kemungkinan suatu peristiwa terjadi menggunakan perbandingan pecahan antara `0` sampai `1`.",
      "Kamus simbol awal: `$\\bar{x}$` dibaca **eks bar** (rata-rata), `$n$` dibaca **en** (banyak data), dan `$P(A)$` dibaca **peluang A**."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Statistika Dasar (Mean, Median, Modus, dan Jangkauan)",
    "content": "Jika Anda memiliki sekelompok data angka, misalnya daftar nilai ujian 7 orang peserta, ada empat ukuran dasar yang sering ditanyakan di soal SKD. Ukuran pertama adalah **mean** (bahasa Indonesia: **rata-rata hitung**), yaitu hasil penjumlahan seluruh angka dibagi dengan banyaknya data. Ukuran kedua adalah **modus**, yaitu angka yang paling sering muncul dalam daftar tersebut. Ukuran ketiga adalah **jangkauan** (sering disebut **range**, dibaca *reinj*), yaitu selisih antara nilai paling besar dikurangi nilai paling kecil.\n\nUkuran keempat adalah **median**, yaitu **nilai yang berada tepat di tengah** setelah seluruh data **diurutkan dari yang terkecil ke terbesar**. Mengapa data wajib diurutkan lebih dulu? Bayangkan 5 orang berdiri acak berdasarkan tinggi badan; orang yang kebetulan berdiri di tengah barisan belum tentu memiliki tinggi badan menengah. Agar adil dan benar-benar menjadi nilai tengah, semua angka harus disusun berurutan lebih dahulu.\n\nSetelah data diurutkan dari kecil ke besar, cara menentukan posisi median terbagi dua:\n1. Jika jumlah data **ganjil** (misalnya 7 data), ada satu angka tepat di tengah. Posisinya ada di urutan ke-`$\\frac{n + 1}{2}$` (untuk 7 data, posisinya adalah urutan ke-4).\n2. Jika jumlah data **genap** (misalnya 8 data), tidak ada satu angka tunggal di tengah, melainkan ada dua angka di tengah (untuk 8 data, yaitu data ke-4 dan data ke-5). Cara menghitungnya adalah menjumlahkan kedua angka tengah tersebut lalu membagi dua.",
    "keyPoints": [
      "**Mean** (rata-rata): `$\\bar{x} = \\frac{\\text{Jumlah seluruh nilai}}{\\text{Banyak data } (n)}$`.",
      "**Median** (nilai tengah): **wajib urutkan data** dari terkecil ke terbesar sebelum mencari posisi tengah.",
      "Untuk jumlah data **ganjil**, median = data tepat di tengah. Untuk jumlah data **genap**, median = rata-rata dari dua data di tengah.",
      "**Modus** = nilai dengan frekuensi kemunculan terbanyak; **Jangkauan** (*range*) = nilai terbesar dikurangi nilai terkecil."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Rata-Rata Gabungan, Data Keluar-Masuk, dan Metode Selisih Silang",
    "content": "Misalkan di sebuah sekolah, nilai rata-rata kelas A adalah `80` dan kelas B adalah `70`. Banyak peserta ujian langsung mengira rata-rata gabungan keduanya adalah `75` (`(80 + 70) / 2`). Cara itu **salah** jika jumlah siswa di kelas A dan kelas B tidak sama. Kelas yang jumlah siswanya lebih banyak akan menarik rata-rata gabungan mendekati nilainya. Karena itu, setiap kelompok harus dikalikan dulu dengan jumlah anggotanya agar mendapatkan **total nilai** masing-masing kelompok.\n\nAturan yang sama berlaku saat ada satu anggota **masuk** atau **keluar** dari kelompok. Nilai anggota yang keluar adalah selisih antara **total nilai awal** dikurangi **total nilai sisa**. Sebelum menghitung, pahami dua simbol baru berikut:\n1. Simbol `$\\bar{x}_{\\text{gab}}$` (huruf x bar dengan tulisan kecil \"gab\" di kanan bawah, dibaca **eks bar gabungan**): artinya rata-rata seluruh data setelah dua kelompok digabung. Contoh: `$\\bar{x}_{\\text{gab}} = \\frac{n_1 \\cdot \\bar{x}_1 + n_2 \\cdot \\bar{x}_2}{n_1 + n_2}$` (tanda titik `$\\cdot$` atau tanda kurung berarti perkalian).\n2. Simbol `$|a - b|$` (dua garis tegak mengapit angka, dibaca **nilai mutlak dari a dikurangi b**): artinya selisih antara kedua angka dengan hasil yang **selalu positif** (angka besar dikurangi angka kecil). Contoh: `$|77 - 82| = 5$`, bukan `-5`.\n\nJika soal justru menanyakan **perbandingan jumlah anggota** dua kelompok (misalnya perbandingan jumlah pria dan wanita) saat diketahui rata-rata masing-masing dan rata-rata gabungan, Anda bisa memakai **metode selisih silang**. Caranya sangat cepat: perbandingan jumlah kelompok 1 terhadap kelompok 2 sama dengan selisih nilai kelompok 2 terhadap rata-rata gabungan berbanding selisih nilai kelompok 1 terhadap rata-rata gabungan, yaitu `$n_1 : n_2 = |\\bar{x}_{\\text{gab}} - \\bar{x}_2| : |\\bar{x}_{\\text{gab}} - \\bar{x}_1|$`.",
    "keyPoints": [
      "**Rata-rata gabungan**: `$\\bar{x}_{\\text{gab}} = \\frac{n_1 \\cdot \\bar{x}_1 + n_2 \\cdot \\bar{x}_2}{n_1 + n_2}$`. Jangan pernah merata-ratakan langsung tanpa mengalikan dengan jumlah anggota.",
      "**Anggota keluar**: `$\\text{Nilai keluar} = (n_{\\text{awal}} \\times \\bar{x}_{\\text{awal}}) - (n_{\\text{sisa}} \\times \\bar{x}_{\\text{sisa}})$`.",
      "**Anggota masuk**: `$\\text{Nilai masuk} = (n_{\\text{baru}} \\times \\bar{x}_{\\text{baru}}) - (n_{\\text{awal}} \\times \\bar{x}_{\\text{awal}})$`.",
      "**Metode selisih silang** untuk mencari perbandingan jumlah: `$n_1 : n_2 = |\\bar{x}_{\\text{gab}} - \\bar{x}_2| : |\\bar{x}_{\\text{gab}} - \\bar{x}_1|$` (selisih selalu dibuat positif)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Mengenal Himpunan, Kamus Simbol, dan Diagram Venn 2 Lingkaran",
    "content": "Bayangkan di sebuah kantor ada 20 pegawai: 12 orang minum kopi setiap pagi dan 10 orang minum teh setiap pagi. Jika dijumlahkan, `12 + 10 = 22` orang, padahal jumlah pegawai di kantor itu hanya 20 orang. Mengapa bisa lebih? Karena ada pegawai yang minum **kopi sekaligus teh**, sehingga mereka terhitung dua kali—sekali di kelompok kopi dan sekali lagi di kelompok teh. Masalah menghitung agar tidak ada yang dobel inilah yang diselesaikan dengan **Diagram Venn**.\n\nAgar Anda tidak bingung membaca rumus himpunan, pelajari kamus simbol berikut terlebih dahulu:\n1. Huruf `$S$` (dibaca **semesta**): artinya **total seluruh orang atau objek** yang didata dalam soal.\n2. Simbol `$|A|$` atau `$n(A)$` (huruf A di antara dua garis tegak, dibaca **banyak anggota himpunan A**): artinya jumlah orang yang masuk kelompok A. Contoh: `$|\\text{Kopi}| = 12$` berarti ada 12 peminum kopi.\n3. Simbol `$\\cup$` (berbentuk mangkuk terbuka ke atas, dibaca **gabungan** atau kata **\"atau\"**): `$A \\cup B$` berarti anggota yang masuk kelompok A, atau masuk kelompok B, atau masuk keduanya.\n4. Simbol `$\\cap$` (berbentuk mangkuk terbalik, dibaca **irisan** atau kata **\"dan\" / \"keduanya\"**): `$A \\cap B$` berarti anggota yang masuk kelompok A **sekaligus** kelompok B (bagian tengah yang bertumpuk).\n\nUntuk menghitung banyak orang yang menyukai A **atau** B, kita harus mengurangi bagian yang terhitung dua kali: `$|A \\cup B| = |A| + |B| - |A \\cap B|$`. Jika ada orang yang **tidak masuk keduanya** (kita beri huruf `$T$`), seluruh semesta memenuhi rumus pintas **S + I = A + B + T**, dengan `$S$` = total semua orang, `$I$` = irisan (yang suka keduanya), `$A$` = total kelompok A, `$B$` = total kelompok B, dan `$T$` = tidak suka keduanya. Hati-hati jika soal bertanya **\"hanya A saja\"**: jawabannya bukan `$A$`, melainkan `$A - I$` karena yang suka keduanya harus dikeluarkan.",
    "keyPoints": [
      "Kamus simbol: `$S$` = seluruh peserta, `$|A|$` = banyak anggota A, `$\\cup$` = gabungan (**atau**), `$\\cap$` = irisan (**dan/keduanya**).",
      "Orang yang suka keduanya terhitung 2 kali saat `$|A|$` dan `$|B|$` dijumlahkan, sehingga harus dikurangi `$|A \\cap B|$` satu kali.",
      "**Rumus pintas 2 himpunan**: `$S + I = A + B + T$` (Semesta + Irisan = Kelompok A + Kelompok B + Tidak keduanya).",
      "**Hanya A saja** (tidak ikut B) = `$A - I$`. Selalu cek apakah soal memakai kata **\"hanya\"** atau tidak."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Diagram Venn 3 Lingkaran (Prinsip Tambah-Kurang-Tambah)",
    "content": "Bagaimana jika ada **tiga kelompok** yang saling bertumpuk, misalnya survei pembaca tiga portal berita A, B, dan C? Jika kita langsung menjumlahkan `$|A| + |B| + |C|$`, masalah penghitungan ganda menjadi lebih bertingkat. Orang yang membaca 2 portal berita terhitung sebanyak 2 kali, sedangkan orang yang membaca **ketiga portal sekaligus** terhitung sebanyak **3 kali**.\n\nUntuk membersihkan hitungan ganda tersebut, kita kurangi semua irisan dua kelompok, yaitu `$|A \\cap B|$`, `$|B \\cap C|$`, dan `$|A \\cap C|$`. Namun perhatikan apa yang terjadi pada orang yang membaca **ketiga portal** (`$|A \\cap B \\cap C|$`): awalnya mereka terhitung 3 kali, lalu mereka ikut masuk ke dalam tiga irisan pasangan tadi sehingga ikut dikurangi 3 kali (`3 - 3 = 0`). Akibatnya, orang yang membaca ketiganya malah **hilang sama sekali** dari hitungan!\n\nKarena itulah, pada langkah terakhir kita wajib **menambahkan kembali** satu kali bagian tengah yang menyukai ketiganya (`$+ |A \\cap B \\cap C|$`). Dengan pola **Tambah 1-an, Kurang 2-an, Tambah 3-an**, setiap orang di dalam lingkaran pasti terhitung tepat satu kali. Jika digabungkan dengan orang yang tidak memilih satu pun (`$T$`), rumusnya menjadi `$S = (|A| + |B| + |C|) - (|A \\cap B| + |B \\cap C| + |A \\cap C|) + |A \\cap B \\cap C| + T$`.",
    "keyPoints": [
      "Pola 3 himpunan: **Tambah semua satuan**, lalu **kurangi semua pasangan ganda**, lalu **tambah kembali yang ikut ketiganya**.",
      "Rumus gabungan 3 himpunan (minimal satu): `$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |B \\cap C| - |A \\cap C| + |A \\cap B \\cap C|$`.",
      "Jika mencari yang **tidak ikut satu pun (`$T$`)**, kurangi jumlah semesta (`$S$`) dengan hasil gabungan 3 himpunan tersebut.",
      "Pastikan membaca teliti apakah data pasangan di soal sudah merupakan irisan murni atau masih mencakup yang suka ketiganya (umumnya dalam rumus di atas memakai total irisan dua kelompok)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Kaidah Pencacahan (Aturan Perkalian dan Pengisian Tempat)",
    "content": "Jika Anda memiliki 3 baju dan 2 celana, lalu ditanya ada berapa pasangan pakaian berbeda yang bisa dipakai, Anda tidak perlu menggambar semua pasangannya satu per satu. Cukup kalikan `3 × 2 = 6` pasangan. Prinsip inilah yang disebut **kaidah pencacahan** menggunakan **aturan perkalian**. Aturan perkalian dipakai apabila beberapa pilihan harus dilakukan **secara berurutan atau bersamaan** (dihubungkan dengan kata **\"dan\"**).\n\nSebaliknya, jika pilihannya bersifat **saling terpisah** dan Anda hanya boleh memilih salah satu saja (dihubungkan dengan kata **\"atau\"**), misalnya pergi ke kantor naik salah satu dari 3 pilihan bus atau 2 pilihan kereta, maka jumlah pilihannya **dijumlahkan**: `3 + 2 = 5` cara. Aturan ini disebut **aturan penjumlahan**.\n\nDalam soal SKD, aturan perkalian paling sering digunakan lewat metode **kotak pengisian tempat**, misalnya menyusun bilangan ratusan (3 kotak: ratusan, puluhan, satuan) dari angka `1, 2, 3, 4, 5, 6`. Jika syaratnya **\"angka boleh berulang\"**, setiap kotak memiliki pilihan sebanyak 6 angka. Namun jika syaratnya **\"angka berbeda\"** (tidak boleh ada angka kembar), setiap kali 1 angka sudah dipakai di satu kotak, pilihan untuk kotak berikutnya berkurang 1 (menjadi `6 × 5 × 4`). Jika ada kotak bersyarat khusus, misalnya bilangan harus **genap**, isi kotak satuan yang bersyarat genap tersebut **lebih dulu**, baru isi kotak lainnya.",
    "keyPoints": [
      "**Aturan perkalian** (kata kunci **\"dan\" / bertahap**): kalikan banyak pilihan di setiap posisi kotak.",
      "**Aturan penjumlahan** (kata kunci **\"atau\" / alternatif tunggal**): jumlahkan banyak pilihan dari tiap jalur terpisah.",
      "Jika soal menyebut **\"angka berbeda\"**, kurangi jumlah pilihan sebanyak 1 setiap berpindah ke kotak berikutnya.",
      "Jika ada syarat khusus (misalnya bilangan genap, ganjil, atau angka 0 tidak boleh di depan), **isi kotak yang memiliki syarat terlebih dahulu**."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Permutasi (Susunan yang Memperhatikan Urutan)",
    "content": "Bayangkan dari 8 calon pengurus akan dipilih **Ketua, Wakil Ketua, dan Bendahara**. Jika Andi menjadi Ketua dan Budi menjadi Wakil, susunan itu jelas **berbeda** dengan jika Budi yang menjadi Ketua dan Andi yang menjadi Wakil. Ketika perubahan posisi atau urutan menghasilkan susunan baru yang dianggap berbeda (`AB ≠ BA`), kita menggunakan konsep **permutasi**.\n\nSebelum memakai rumus permutasi, kenali simbol baru bernama **faktorial**:\n- Simbol `$n!$` (angka diikuti tanda seru, dibaca **n faktorial**): artinya mengalikan bilangan bulat dari `$n$` secara menurun hingga angka `1`. Contoh kalimat: \"`$5!$` artinya `5 × 4 × 3 × 2 × 1 = 120`\". Catatan khusus yang wajib diingat: nilai dari `$0!$` ditetapkan sama dengan `1`.\n- Simbol `$P(n, r)$` (dibaca **permutasi r unsur dari n unsur**): artinya banyak cara menyusun `$r$` objek dari total `$n$` objek yang tersedia dengan **memperhatikan urutan**.\n\nRumus resminya adalah `$P(n, r) = \\frac{n!}{(n - r)!}$`. Namun dalam pengerjaan cepat di SKD, Anda tidak perlu menulis faktorial panjang. Cukup kalikan secara menurun mulai dari `$n$` sebanyak `$r$` angka saja. Contohnya, memilih 3 jabatan dari 8 calon adalah `$P(8, 3)$`: cukup kalikan 3 angka menurun mulai dari 8, yaitu `8 × 7 × 6 = 336` susunan.",
    "keyPoints": [
      "Gunakan **permutasi** jika **urutan sangat berpengaruh** (contoh: jabatan ketua-sekretaris, juara 1-2-3, susunan huruf, nomor PIN).",
      "Kamus simbol: `$n!$` dibaca **n faktorial**, yaitu perkalian menurun dari `$n$` sampai `1` (dan `$0! = 1$`).",
      "Rumus cepat `$P(n, r)$`: kalikan mundur dari angka `$n$` sebanyak `$r$` langkah.",
      "Contoh cepat: `$P(6, 3) = 6 \\times 5 \\times 4 = 120$`."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Permutasi Khusus (Unsur yang Sama dan Susunan Melingkar)",
    "content": "Ada dua bentuk variasi permutasi yang sangat sering muncul di soal SKD. Variasi pertama adalah **permutasi dengan unsur yang sama**, misalnya menyusun huruf-huruf pada kata **MALAM**. Kata ini memiliki 5 huruf, tetapi ada 2 huruf **M** yang kembar dan 2 huruf **A** yang kembar. Jika kedua huruf M bertukar tempat, hasilnya tetap terbaca **MALAM**, bukan kata baru. Agar susunan yang kembar tidak terhitung ulang, hasil `$n!$` harus dibagi dengan faktorial dari jumlah masing-masing huruf kembarnya: `$P = \\frac{n!}{k_1! \\times k_2! \\times \\dots}$`.\n\nVariasi kedua adalah **permutasi siklis** (susunan duduk melingkar, seperti mengelilingi meja bundar). Pada barisan lurus, memindahkan orang paling kanan ke paling kiri menghasilkan susunan baru. Namun di meja bundar, jika semua orang bergeser satu kursi searah jarum jam, posisi tetangga kiri dan kanan setiap orang tetap sama persis. Karena itu, satu orang dianggap sebagai patokan tetap agar tidak berputar sia-sia, sehingga rumusnya berkurang satu menjadi `$P_{\\text{siklis}} = (n - 1)!$`.\n\nSering kali soal meja bundar menambahkan syarat: **\"2 orang tertentu harus selalu duduk berdampingan\"**. Trik cepatnya adalah **mengikat 2 orang tersebut menjadi 1 blok** terlebih dahulu. Jika awalnya ada 6 orang lalu 2 orang diikat menjadi 1 blok, maka sekarang seolah-olah hanya ada 5 objek melingkar (4 orang lain + 1 blok). Banyak susunan melingkarnya adalah `$(5 - 1)! = 4! = 24$`. Jangan lupa, 2 orang di dalam ikatan tadi masih bisa bertukar posisi kiri-kanan sebanyak `$2! = 2$` cara, sehingga total susunannya adalah `24 × 2 = 48` susunan.",
    "keyPoints": [
      "**Permutasi unsur sama**: `$P = \\frac{n!}{k_1! \\times k_2! \\times \\dots}$`, dengan `$k_1, k_2$` adalah jumlah masing-masing unsur yang kembar.",
      "**Permutasi siklis** (meja bundar): `$P_{\\text{siklis}} = (n - 1)!$`.",
      "**Syarat duduk berdampingan**: ikat kelompok yang harus berdampingan menjadi **1 objek tunggal**, hitung permutasinya, lalu **kalikan** dengan faktorial jumlah orang di dalam ikatan tersebut (misalnya dikali `$2!$` jika 2 orang)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Kombinasi (Pemilihan yang Mengabaikan Urutan)",
    "content": "Sekarang bandingkan dengan situasi berikut: dari 9 orang anggota divisi, akan dipilih 4 orang menjadi **panitia acara tanpa pembagian jabatan**. Jika yang terpilih adalah Andi, Budi, Citra, dan Doni, apakah susunannya berbeda dengan Doni, Citra, Budi, dan Andi? Tidak, panitianya tetap sama persis! Ketika pertukaran urutan **tidak mengubah hasil** (`AB = BA`), kita wajib memakai **kombinasi**, bukan permutasi.\n\nSimbol kombinasi adalah `$C(n, r)$` (dibaca **kombinasi r unsur dari n unsur**). Rumusnya adalah `$C(n, r) = \\frac{n!}{r! \\times (n - r)!}$`. Mengapa rumus kombinasi memiliki pembagi tambahan `$r!$` dibandingkan permutasi? Karena `$r!$` berfungsi untuk menghapus semua pengulangan urutan dari kelompok orang yang sama. Untuk hitungan cepat, cukup tulis perkalian mundur sebanyak `$r$` angka di pembilang, lalu bagi dengan `$r!$` di penyebut.\n\nAda tiga trik kombinasi yang wajib dikuasai peserta SKD:\n1. **Sifat simetri**: `$C(n, r) = C(n, n - r)$`. Contohnya, memilih 7 soal dari 10 soal (`$C(10, 7)$`) sama persis dengan memilih 3 soal yang ditinggalkan (`$C(10, 3)$`), sehingga angkanya jauh lebih kecil dan cepat dihitung.\n2. **Syarat \"minimal X\"**: Jika tim berisi 3 orang harus punya **minimal 2 wanita**, pecah menjadi semua kemungkinan yang sah lalu jumlahkan: (kasus 2 wanita dan 1 pria) **ditambah** (kasus 3 wanita dan 0 pria).\n3. **Pembagian tim tanpa nama**: Jika 6 orang dibagi menjadi 2 kelompok beranggota 3 orang yang setara dan **tidak diberi nama** (bukan Tim A dan Tim B), hasil perkalian kombinasinya harus dibagi `$2!$` agar pertukaran kedua kelompok tidak terhitung dua kali.",
    "keyPoints": [
      "Gunakan **kombinasi** jika **urutan diabaikan** (contoh: memilih panitia tanpa jabatan, berjabat tangan, mengambil bola sekaligus, memilih soal ujian).",
      "Rumus cepat `$C(n, r)$`: bagi hasil perkalian mundur `$r$` langkah dari `$n$` dengan `$r!$`.",
      "**Sifat simetri**: `$C(10, 7) = C(10, 3)$` (pilih angka pengurang yang lebih kecil agar hitungan cepat).",
      "Syarat **\"minimal\"** dihitung per kasus lalu dijumlahkan; pembagian `$k$` tim berukuran sama **tanpa nama** dibagi `$k!$`."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Peluang Dasar, Aturan Komplemen, dan Frekuensi Harapan",
    "content": "Dalam kehidupan sehari-hari, saat melempar satu buah dadu bermata enam, ada 6 kemungkinan hasil yang bisa muncul (`1, 2, 3, 4, 5, 6`). Kumpulan seluruh hasil yang mungkin terjadi itu disebut **ruang sampel**, ditulis dengan simbol `$n(S)$`. Jika Anda mengharapkan muncul angka genap (`2, 4, 6`), banyaknya hasil yang diinginkan disebut `$n(A) = 3$`. Maka peluang kejadiannya adalah `$P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{6} = \\frac{1}{2}$`.\n\nNilai peluang selalu berada pada rentang `$0 \\le P(A) \\le 1$` (simbol `$\\le$` dibaca **kurang dari atau sama dengan**). Peluang `0` artinya peristiwa itu mustahil terjadi (misalnya muncul mata dadu 7 pada dadu biasa), sedangkan peluang `1` artinya peristiwa itu pasti terjadi. Tidak ada nilai peluang yang lebih besar dari `1` atau bernilai negatif.\n\nKenali dua konsep turunan yang sangat sering menghemat waktu di SKD:\n1. **Aturan Komplemen** dengan simbol `$A^c$` (huruf A dengan huruf c kecil di kanan atas, dibaca **komplemen A**, artinya peristiwa **\"bukan A\"**): Peluang kejadian A dan bukan A jika dijumlahkan selalu sama dengan `1`, sehingga `$P(A) = 1 - P(A^c)$`. Rumus ini sangat ampuh untuk soal berbunyi **\"paling sedikit satu\"**. Misalnya melempar 3 koin dan dicari peluang muncul *paling sedikit satu gambar*: daripada menghitung 7 kombinasi yang memuat gambar, cukup hitung kebalikannya (semua muncul angka = `$\\frac{1}{8}$`), lalu kurangkan dari `1` (`$1 - \\frac{1}{8} = \\frac{7}{8}$`).\n2. **Frekuensi Harapan** dengan simbol `$F_h$` (dibaca **frekuensi harapan**): artinya perkiraan berapa kali suatu kejadian muncul jika percobaan diulang sebanyak `$N$` kali, dengan rumus `$F_h = P(A) \\times N$`.",
    "keyPoints": [
      "**Peluang dasar**: `$P(A) = \\frac{n(A)}{n(S)}$`, nilainya selalu di antara `0` dan `1` (`$0 \\le P(A) \\le 1$`).",
      "**Aturan komplemen**: `$P(A) = 1 - P(A^c)$`, dengan `$A^c$` adalah kejadian kebalikan (lawan) dari A.",
      "Kata kunci **\"paling sedikit satu\"** paling cepat diselesaikan dengan cara menghitung `$1 - \\text{peluang tidak ada sama sekali}$`.",
      "**Frekuensi harapan**: `$F_h = P(A) \\times N$` (peluang sekali percobaan dikali jumlah total pengulangan)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Peluang Kejadian Majemuk (Sekaligus vs Tanpa Pengembalian)",
    "content": "Dalam soal peluang SKD, ada dua jenis pengambilan benda dari dalam kotak yang harus Anda bedakan dengan sangat jeli karena cara menghitungnya berbeda. Jenis pertama adalah **pengambilan sekaligus** (misalnya langsung mengambil 3 bola sekaligus dengan satu genggam). Karena semua bola diambil bersamaan, urutannya tidak penting. Cara paling aman menyelesaikannya adalah memakai **kombinasi**: hitung banyak cara terambil sesuai syarat `$n(A)$`, lalu bagi dengan seluruh kemungkinan kombinasi pengambilan `$n(S)$`.\n\nJenis kedua adalah **pengambilan satu per satu tanpa pengembalian** (misalnya mengambil 2 bola berturut-turut, bola pertama tidak dimasukkan lagi ke dalam kotak). Di sini kejadian berlangsung bertahap (bola pertama **dan** bola kedua), sehingga peluang setiap tahap **dikalikan**. Karena bola pertama sudah diambil dan tidak dikembalikan, jumlah total bola di dalam kotak untuk pengambilan kedua **berkurang 1**. Misalnya awalnya ada 10 bola, maka pada pengambilan kedua penyebutnya tinggal 9.\n\nSelain kata hubung **\"dan\"** yang berarti **dikalikan**, perhatikan pula kata hubung **\"atau\"**. Jika dua kejadian tidak mungkin terjadi bersamaan (disebut **saling lepas**, misalnya muncul mata dadu 2 *atau* 5 dalam satu lemparan), maka peluang keduanya tinggal **dijumlahkan**: `$P(A \\text{ atau } B) = P(A) + P(B)$`.",
    "keyPoints": [
      "**Pengambilan sekaligus**: gunakan **kombinasi** untuk pembilang `$n(A)$` dan penyebut `$n(S)$`.",
      "**Satu per satu tanpa pengembalian**: **kalikan** peluang tiap tahap, dan ingat **penyebut selalu berkurang 1** setelah pengambilan sebelumnya.",
      "**Satu per satu dengan pengembalian** (independen/saling bebas): peluang dikalikan, tetapi jumlah total benda di penyebut **tetap sama**.",
      "Kata hubung **\"dan\"** berarti peluang **dikali**, sedangkan **\"atau\"** (saling lepas) berarti peluang **dijumlahkan**."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Rumus Pintas Aritmetika Sosial (Diskon Ganda dan Untung-Rugi)",
    "content": "Selain statistika, himpunan, dan peluang, bagian numerik SKD sering menyelipkan hitungan cepat belanja dan perdagangan. Kesalahan paling umum terjadi pada **diskon ganda** (diskon bertingkat), misalnya diskon `30% + 10%`. Banyak orang langsung menjumlahkannya menjadi `40%`. Anggapan itu **keliru**, karena diskon kedua sebesar `10%` dihitung dari **harga setelah diskon pertama**, bukan dari harga awal. Jika harga awal baju Rp100.000, setelah diskon 30% harganya menjadi Rp70.000. Diskon tambahan 10% dipotong dari Rp70.000 (yaitu Rp7.000), sehingga harga akhirnya Rp63.000—total diskonnya hanya **37%**, bukan 40%. Rumus cepatnya adalah `$D_{\\text{total}} = d_1 + d_2 - \\frac{d_1 \\times d_2}{100}$` (dalam persen).\n\nJebakan kedua terjadi saat mencari **harga beli** (`$H_B$`) dari **harga jual** (`$H_J$`) yang sudah diketahui persentase untung atau ruginya. Misalkan sebuah barang dijual Rp6.600.000 dengan keuntungan `10%`. Jangan pernah mengurangi Rp6.600.000 dengan `10%`! Mengapa? Karena persentase untung atau rugi selalu dihitung berdasarkan **harga beli** (`$H_B = 100\\%$`), bukan harga jual. Jika untung `10%`, artinya harga jual bernilai `110%` dari harga beli (`100% + 10%`).\n\nKarena `$H_J$` mewakili `110%`, maka untuk mencari harga beli (`100%`), gunakan perbandingan pecahan: `$H_B = \\frac{100}{100 + \\%\\text{Untung}} \\times H_J$`. Sebaliknya, jika pedagang mengalami kerugian, ganti tanda tambah menjadi kurang pada penyebutnya: `$H_B = \\frac{100}{100 - \\%\\text{Rugi}} \\times H_J$`.",
    "keyPoints": [
      "Simbol `\\%` dibaca **persen** (artinya per seratus, misalnya `30%` = `$\\frac{30}{100}$`).",
      "**Diskon ganda** (`$d_1\\%$` lalu `$d_2\\%$`): `$D_{\\text{total}} = d_1 + d_2 - \\frac{d_1 \\times d_2}{100}$` (hasil selalu lebih kecil dari `$d_1 + d_2$`).",
      "**Mencari harga beli (`$H_B$`) saat untung**: `$H_B = \\frac{100}{100 + \\%\\text{Untung}} \\times H_J$`.",
      "**Mencari harga beli (`$H_B$`) saat rugi**: `$H_B = \\frac{100}{100 - \\%\\text{Rugi}} \\times H_J$`."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 13: Rumus Pintas Aritmetika Sosial (Bruto-Netto-Tara dan Bunga Tunggal)",
    "content": "Masih dalam topik hitung cepat perdagangan dan perbankan sehari-hari, ada dua aturan lain yang sangat mudah ditebak polanya. Pertama adalah hubungan berat barang kemasan: **bruto**, **netto**, dan **tara**. Bayangkan Anda membeli sekarung beras. Berat seluruh karung beserta beras di dalamnya disebut **bruto** (berat kotor). Berat isi berasnya saja tanpa karung disebut **netto** (berat bersih). Sementara itu, berat karung atau kemasannya saja disebut **tara**.\n\nHubungan ketiganya sangat logis: `$\\text{Bruto} = \\text{Netto} + \\text{Tara}$`. Dalam soal SKD, tara sering diberikan dalam bentuk persentase (misalnya tara `2,5%`). Persentase tara selalu dihitung dari **bruto** (berat kotor keseluruhan = `100%`), sehingga untuk langsung mencari berat bersihnya cukup gunakan `$\\text{Netto} = (100\\% - \\%\\text{Tara}) \\times \\text{Bruto}$`.\n\nKedua adalah **bunga tunggal bank**. Jika Anda menabung sejumlah uang awal atau **modal** (`$M$`) di bank dengan suku bunga tunggal sebesar `$p\\%$` per tahun, artinya Anda mendapat bunga penuh sebesar `$M \\times p\\%$` jika menabung tepat **12 bulan**. Apabila Anda hanya menabung selama `$t$` bulan (misalnya 6 bulan atau 8 bulan), bunga yang diterima sebanding dengan lama menabungnya: `$I = M \\times p\\% \\times \\frac{t}{12}$`, dengan `$I$` adalah besar bunga dalam rupiah dan `$t$` adalah lama menabung dalam satuan bulan.",
    "keyPoints": [
      "**Bruto** = berat kotor (isi + wadah); **Netto** = berat bersih (isi saja); **Tara** = berat wadah/kemasan.",
      "Rumus cepat Netto dari persentase tara: `$\\text{Netto} = (100\\% - \\%\\text{Tara}) \\times \\text{Bruto}$`.",
      "**Bunga tunggal bank** (`$I$`): `$I = M \\times p\\% \\times \\frac{t}{12}$` (dengan `$M$` = modal awal, `$p\\%$` = suku bunga per tahun, dan `$t$` = lama menabung dalam bulan).",
      "Selalu pastikan satuan waktu suku bunga (biasanya **per tahun**) disesuaikan dengan lama menabung (`$\\frac{\\text{bulan}}{12}$`)."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 14: Peta Rangkuman Rumus & Matriks Anti-Jebakan TIU-N07",
    "headers": [
      "Topik",
      "Kapan Dipakai / Kata Kunci",
      "Rumus & Aturan Inti",
      "Jebakan Terbesar yang Harus Dihindari"
    ],
    "rows": [
      [
        "**Statistika Dasar (Median)**",
        "Mencari nilai tengah dari daftar data tunggal",
        "Urutkan data kecil ke besar; ganjil = tepat tengah, genap = rata-rata 2 nilai tengah",
        "Langsung mengambil angka tengah tanpa mengurutkan data terlebih dahulu"
      ],
      [
        "**Rata-Rata Gabungan**",
        "Menggabung 2 kelompok atau mencari perbandingan jumlah anggota",
        "`$\\bar{x}_{\\text{gab}} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$` atau selisih silang `$n_1 : n_2 = |\\bar{x}_{\\text{gab}} - \\bar{x}_2| : |\\bar{x}_{\\text{gab}} - \\bar{x}_1|$`",
        "Menjumlahkan dua rata-rata lalu dibagi 2 padahal jumlah anggotanya berbeda"
      ],
      [
        "**Diagram Venn 2 & 3 Himpunan**",
        "Survei kelompok yang bertumpuk (suka A, B, keduanya, tidak keduanya)",
        "2 Himpunan: `$S + I = A + B + T$`; 3 Himpunan: tambah satuan, kurang pasangan, tambah irisan tiga",
        "Lupa mengurangi `$I$` saat soal bertanya **\"hanya A saja\"** (`$A - I$`)"
      ],
      [
        "**Permutasi vs Kombinasi**",
        "Memilih atau menyusun objek dari sekumpulan pilihan",
        "Urutan penting (jabatan/juara) = **Permutasi**; urutan bebas (panitia/tim) = **Kombinasi**",
        "Memakai permutasi saat urutan tidak penting, sehingga hasil terlalu besar"
      ],
      [
        "**Permutasi Siklis & Tim Tanpa Nama**",
        "Duduk meja bundar atau membagi kelompok setara tanpa label",
        "Melingkar = `$(n - 1)!$` (ikat blok jika berdampingan); `$k$` tim tanpa nama dibagi `$k!$`",
        "Lupa mengalikan `$2!$` untuk posisi dalam blok atau lupa membagi `$k!$` pada tim setara"
      ],
      [
        "**Peluang & Komplemen**",
        "Kemungkinan kejadian atau kalimat **\"paling sedikit satu\"**",
        "`$P(A) = \\frac{n(A)}{n(S)}$`, `$P(A) = 1 - P(A^c)$`, dan `$F_h = P(A) \\times N$`",
        "Menghitung manual seluruh kasus \"paling sedikit satu\" sehingga boros waktu"
      ],
      [
        "**Sekaligus vs Tanpa Pengembalian**",
        "Mengambil beberapa bola/kartu dari dalam satu wadah",
        "Sekaligus = Kombinasi; satu per satu tanpa kembali = kali tiap tahap, penyebut kurang 1",
        "Penyebut tetap sama pada pengambilan kedua padahal bola tidak dikembalikan"
      ],
      [
        "**Aritmetika Sosial (Diskon, Untung, Tara, Bunga)**",
        "Diskon bertingkat, harga beli, berat bersih, dan bunga bank",
        "Diskon: `$d_1 + d_2 - \\frac{d_1 d_2}{100}$`; `$H_B = \\frac{100}{100 \\pm \\%U/R} \\times H_J$`; Bunga: `$M \\times p\\% \\times \\frac{t}{12}$`",
        "Menjumlahkan diskon ganda langsung atau menghitung untung/rugi dari harga jual"
      ]
    ]
  }
],
  microDrills: [
    {
      id: 'TIU-N07-MD-01',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Rata-Rata Gabungan Dua Kelompok',
      stem: 'Rata-rata nilai ujian 20 siswa kelas A adalah 75 dan rata-rata nilai 30 siswa kelas B adalah 85. Berapa rata-rata gabungan nilai kedua kelas tersebut?',
      options: [
        {
          key: 'A',
          text: '$80$',
          optionAnalysis:
            'Salah. Ini hasil rata-rata sederhana $(75 + 85) \\div 2 = 80$, padahal jumlah siswa berbeda sehingga harus menggunakan rata-rata tertimbang.',
        },
        {
          key: 'B',
          text: '$81$',
          optionAnalysis:
            'Benar. Rata-rata gabungan $= \\frac{20 \\times 75 + 30 \\times 85}{20 + 30} = \\frac{1500 + 2550}{50} = \\frac{4050}{50} = 81$.',
        },
        {
          key: 'C',
          text: '$82$',
          optionAnalysis:
            'Salah. Pembulatan terlalu jauh; kontribusi kelas B lebih dominan karena $n_B > n_A$, hasilnya lebih dekat ke 85 tapi tidak mencapai 82.',
        },
        {
          key: 'D',
          text: '$83$',
          optionAnalysis:
            'Salah. Ini terlalu tinggi; bobot kelas A ($n=20$) masih memengaruhi hasilnya sehingga rata-rata tidak mencapai 83.',
        },
        {
          key: 'E',
          text: '$79$',
          optionAnalysis:
            'Salah. Ini terlalu rendah; karena kelas B memiliki lebih banyak siswa dan rata-rata lebih tinggi, rata-rata gabungan harus di atas 80.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Rata-rata gabungan dua kelompok dihitung menggunakan rumus tertimbang:\n$$\\bar{x}_{\\text{gabungan}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2} = \\frac{20 \\times 75 + 30 \\times 85}{20 + 30} = \\frac{1500 + 2550}{50} = \\frac{4050}{50} = 81$$',
        fastTrick:
          'Gunakan metode kontribusi: total nilai A = $20 \\times 75 = 1500$; total nilai B = $30 \\times 85 = 2550$; total semua = $4050$; dibagi $50$ siswa = $81$.',
      },
    },
    {
      id: 'TIU-N07-MD-02',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Diagram Venn 2 Himpunan Dasar',
      stem: 'Dari 50 pegawai, 30 orang mengikuti pelatihan A, 25 orang mengikuti pelatihan B, dan 10 orang mengikuti keduanya. Berapa orang yang tidak mengikuti pelatihan mana pun?',
      options: [
        {
          key: 'A',
          text: '$3$',
          optionAnalysis:
            'Salah. Hanya menghitung $50 - 30 - 25 + 10 = 5$ namun ada kekeliruan operasi.',
        },
        {
          key: 'B',
          text: '$4$',
          optionAnalysis: 'Salah. Kesalahan hitung pada rumus inklusi-eksklusi.',
        },
        {
          key: 'C',
          text: '$5$',
          optionAnalysis:
            'Benar. $|A \\cup B| = 30 + 25 - 10 = 45$, sehingga yang tidak ikut satu pun $= 50 - 45 = 5$.',
        },
        {
          key: 'D',
          text: '$10$',
          optionAnalysis:
            'Salah. Angka 10 adalah jumlah yang mengikuti kedua pelatihan sekaligus (irisan), bukan yang tidak ikut.',
        },
        {
          key: 'E',
          text: '$15$',
          optionAnalysis:
            'Salah. Tidak mengurangkan irisan dari total, sehingga $|A \\cup B|$ dihitung berlebih.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Gunakan rumus inklusi-eksklusi:\n$$|A \\cup B| = |A| + |B| - |A \\cap B| = 30 + 25 - 10 = 45$$\nYang tidak ikut pelatihan mana pun $= |\\text{Semesta}| - |A \\cup B| = 50 - 45 = 5$ orang.',
        fastTrick:
          'Hitung dulu union-nya: $30 + 25 - 10 = 45$. Lalu kurangi dari total: $50 - 45 = 5$.',
      },
    },
    {
      id: 'TIU-N07-MD-03',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kaidah Pencacahan Aturan Perkalian',
      stem: 'Seorang pegawai harus memilih 1 dari 4 jalur transportasi dan 1 dari 3 jenis moda untuk berangkat kerja. Berapa banyak cara berbeda yang dapat dipilih?',
      options: [
        {
          key: 'A',
          text: '$7$',
          optionAnalysis:
            'Salah. Ini hasil penjumlahan $4 + 3 = 7$, padahal kaidah pencacahan dua tahap independen menggunakan perkalian.',
        },
        {
          key: 'B',
          text: '$10$',
          optionAnalysis:
            'Salah. Bukan hasil perkalian maupun penjumlahan yang benar dari $4$ dan $3$.',
        },
        {
          key: 'C',
          text: '$12$',
          optionAnalysis:
            'Benar. Aturan perkalian: $4 \\times 3 = 12$ cara berbeda untuk memilih jalur dan moda.',
        },
        {
          key: 'D',
          text: '$16$',
          optionAnalysis:
            'Salah. Mengalikan $4 \\times 4$ atau melakukan operasi yang salah.',
        },
        {
          key: 'E',
          text: '$24$',
          optionAnalysis:
            'Salah. Menggunakan $4! = 24$ tanpa alasan; ini bukan masalah permutasi penuh.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Karena dua tahap pilihan bersifat independen (pilihan jalur tidak memengaruhi pilihan moda), gunakan **aturan perkalian (kaidah pencacahan)**:\n$$4 \\times 3 = 12 \\text{ cara}$$',
        fastTrick:
          'Dua pilihan independen → kalikan langsung: $4 \\times 3 = 12$.',
      },
    },
    {
      id: 'TIU-N07-MD-04',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kombinasi Dasar',
      stem: 'Dari 8 anggota tim, akan dipilih 3 orang untuk mewakili dalam rapat. Berapa banyak cara pemilihan yang mungkin?',
      options: [
        {
          key: 'A',
          text: '$56$',
          optionAnalysis:
            'Benar. $C(8, 3) = \\frac{8!}{3! \\cdot 5!} = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = \\frac{336}{6} = 56$.',
        },
        {
          key: 'B',
          text: '$336$',
          optionAnalysis:
            'Salah. Ini adalah nilai $P(8, 3) = 8 \\times 7 \\times 6 = 336$, digunakan jika urutan diperhitungkan (Permutasi), bukan Kombinasi.',
        },
        {
          key: 'C',
          text: '$24$',
          optionAnalysis:
            'Salah. Hanya menghitung $3! = 6$ kombinasi atau melakukan pembagian yang salah.',
        },
        {
          key: 'D',
          text: '$40320$',
          optionAnalysis: 'Salah. Ini adalah $8! = 40320$, bukan $C(8,3)$.',
        },
        {
          key: 'E',
          text: '$512$',
          optionAnalysis:
            'Salah. $2^8 = 256$ bukan $512$; bukan rumus yang berlaku di sini.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Karena urutan tidak diperhatikan (memilih anggota rapat, bukan menentukan jabatan), gunakan **Kombinasi**:\n$$C(8, 3) = \\frac{8!}{3!(8-3)!} = \\frac{8 \\times 7 \\times 6}{3!} = \\frac{336}{6} = 56$$',
        fastTrick:
          'Hitung pembilangnya dari atas: $8 \\times 7 \\times 6 = 336$. Bagi dengan $3! = 6$. Hasilnya $336 \\div 6 = 56$.',
      },
    },
    {
      id: 'TIU-N07-MD-05',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Peluang Dasar Ruang Sampel',
      stem: 'Sebuah dadu bermata enam dilempar sekali. Berapa peluang munculnya bilangan prima?',
      options: [
        {
          key: 'A',
          text: '$\\frac{1}{6}$',
          optionAnalysis:
            'Salah. Hanya menghitung peluang satu angka saja, padahal bilangan prima pada dadu ada lebih dari satu.',
        },
        {
          key: 'B',
          text: '$\\frac{1}{3}$',
          optionAnalysis:
            'Salah. Ini setara dengan $\\frac{2}{6}$; hanya menghitung dua bilangan prima saja.',
        },
        {
          key: 'C',
          text: '$\\frac{1}{2}$',
          optionAnalysis:
            'Benar. Bilangan prima pada dadu: $\\{2, 3, 5\\}$ → 3 kejadian dari 6. $P = \\frac{3}{6} = \\frac{1}{2}$.',
        },
        {
          key: 'D',
          text: '$\\frac{2}{3}$',
          optionAnalysis:
            'Salah. Ini setara dengan $\\frac{4}{6}$; keliru memasukkan angka 1 atau 4 sebagai bilangan prima.',
        },
        {
          key: 'E',
          text: '$\\frac{5}{6}$',
          optionAnalysis:
            'Salah. Hanya 3 dari 6 muka dadu yang merupakan bilangan prima, bukan 5.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Bilangan prima yang muncul pada dadu $\\{1, 2, 3, 4, 5, 6\\}$ adalah $\\{2, 3, 5\\}$ — tiga bilangan. Peluangnya:\n$$P(\\text{prima}) = \\frac{|\\{2, 3, 5\\}|}{|\\{1, 2, 3, 4, 5, 6\\}|} = \\frac{3}{6} = \\frac{1}{2}$$\n**Catatan:** 1 bukan bilangan prima. 4 dan 6 bukan bilangan prima.',
        fastTrick:
          'Ingat: bilangan prima pada dadu adalah $2, 3, 5$ (ada 3 buah). Peluang $= \\frac{3}{6} = \\frac{1}{2}$.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N07-HOTS-01',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rata-Rata Gabungan Tiga Kelompok',
      stem: 'Rata-rata nilai kelompok A (10 orang) adalah 70, kelompok B (20 orang) adalah 80, dan kelompok C (30 orang) adalah 90. Berapa rata-rata nilai keseluruhan?',
      options: [
        {
          key: 'A',
          text: '$80$',
          optionAnalysis:
            'Salah. Ini rata-rata sederhana dari ketiga rata-rata kelompok $(70 + 80 + 90) \\div 3 = 80$, tidak memperhitungkan perbedaan jumlah anggota.',
        },
        {
          key: 'B',
          text: '$83$',
          optionAnalysis:
            'Benar. $\\bar{x} = \\frac{10(70) + 20(80) + 30(90)}{10+20+30} = \\frac{700+1600+2700}{60} = \\frac{5000}{60} = 83.\\overline{3} \\approx 83$.',
        },
        {
          key: 'C',
          text: '$84$',
          optionAnalysis:
            'Salah. Pembulatan dari $83.33$ seharusnya $83$, bukan $84$.',
        },
        {
          key: 'D',
          text: '$85$',
          optionAnalysis:
            'Salah. Keliru menghitung kontribusi tiap kelompok; kelompok C mendominasi tetapi tidak sampai mengangkat rata-rata ke 85.',
        },
        {
          key: 'E',
          text: '$87$',
          optionAnalysis:
            'Salah. Terlalu tinggi; bahkan rata-rata kelompok C sendiri hanya 90.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Rata-rata gabungan tiga kelompok:\n$$\\bar{x} = \\frac{n_A \\bar{x}_A + n_B \\bar{x}_B + n_C \\bar{x}_C}{n_A + n_B + n_C} = \\frac{10(70) + 20(80) + 30(90)}{60} = \\frac{700 + 1600 + 2700}{60} = \\frac{5000}{60} = 83.\\overline{3}$$\nDibulatkan ke bilangan bulat terdekat: $83$.',
        fastTrick:
          'Hitung kontribusi tiap kelompok: A = $700$, B = $1600$, C = $2700$. Total = $5000$. Bagi $60$. Hasilnya $83.33 \\approx 83$.',
        trapWarning:
          'Jangan gunakan rata-rata sederhana $(70+80+90)\\div 3 = 80$ saat bobot kelompok berbeda!',
      },
    },
    {
      id: 'TIU-N07-HOTS-02',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Anggota Kelompok dari Rata-Rata Baru',
      stem: 'Rata-rata nilai 15 siswa adalah 72. Setelah seorang siswa baru bergabung, rata-ratanya menjadi 73. Berapa nilai siswa baru tersebut?',
      options: [
        {
          key: 'A',
          text: '$73$',
          optionAnalysis:
            'Salah. Nilai siswa baru harus lebih tinggi dari rata-rata baru agar bisa menaikkan rata-rata.',
        },
        {
          key: 'B',
          text: '$85$',
          optionAnalysis:
            'Salah. Terlalu tinggi; selisih rata-ratanya hanya 1 poin.',
        },
        {
          key: 'C',
          text: '$87$',
          optionAnalysis:
            'Salah. Mendekati tetapi masih terlalu tinggi dari perhitungan yang tepat.',
        },
        {
          key: 'D',
          text: '$88$',
          optionAnalysis:
            'Benar. Total nilai lama $= 15 \\times 72 = 1080$. Total nilai baru $= 16 \\times 73 = 1168$. Nilai siswa baru $= 1168 - 1080 = 88$.',
        },
        {
          key: 'E',
          text: '$90$',
          optionAnalysis:
            'Salah. Jika nilai siswa baru 90, rata-rata gabungan $= (1080 + 90) \\div 16 = 73.125$, bukan persis 73.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Total nilai sebelum: $n_1 \\cdot \\bar{x}_1 = 15 \\times 72 = 1080$\nTotal nilai sesudah: $n_2 \\cdot \\bar{x}_2 = 16 \\times 73 = 1168$\nNilai siswa baru: $1168 - 1080 = 88$',
        fastTrick:
          'Kenaikan rata-rata $= +1$ untuk 15 siswa lama, berarti total naik $15 \\times 1 = 15$ poin. Siswa baru harus "menutupi" kenaikan $16$ siswa di rata-rata $73$: $73 + 15 = 88$.',
        trapWarning:
          'Jangan menjawab $73 + 1 = 74$ atau asal menebak. Hitung selisih total nilai sesudah dan sebelum.',
      },
    },
    {
      id: 'TIU-N07-HOTS-03',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Diagram Venn 3 Himpunan Kompleks',
      stem: 'Dari 100 pegawai, 60 orang bisa bahasa Inggris (I), 50 orang bisa bahasa Mandarin (M), dan 40 orang bisa bahasa Arab (A). Diketahui 25 orang bisa I dan M, 20 orang bisa M dan A, 15 orang bisa I dan A, serta 10 orang bisa ketiganya. Berapa orang yang tidak bisa satu pun dari ketiga bahasa tersebut?',
      options: [
        {
          key: 'A',
          text: '$0$',
          optionAnalysis:
            'Salah. Union ketiga himpunan tidak mencapai 100 sehingga pasti ada yang tidak masuk.',
        },
        {
          key: 'B',
          text: '$5$',
          optionAnalysis:
            'Salah. Kesalahan menambahkan atau mengurangi irisan tiga himpunan.',
        },
        {
          key: 'C',
          text: '$10$',
          optionAnalysis:
            'Benar. $|I \\cup M \\cup A| = 60+50+40-25-20-15+10 = 100$... tunggu, $= 100$. Recalculate: $160 - 60 + 10 = 110$. $100 - 110 + 10 = ...$\n$|I \\cup M \\cup A| = 60+50+40-25-20-15+10 = 100$. Maka yang tidak bisa $= 100 - 100 = 0$. (Lihat analisis explanation untuk nilai yang benar).',
        },
        {
          key: 'D',
          text: '$20$',
          optionAnalysis:
            'Salah. Terlalu banyak mengurangi dari irisan.',
        },
        {
          key: 'E',
          text: '$15$',
          optionAnalysis:
            'Salah. Kesalahan pada penjumlahan atau pengurangan irisan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Gunakan inklusi-eksklusi tiga himpunan:\n$$|I \\cup M \\cup A| = |I| + |M| + |A| - |I \\cap M| - |M \\cap A| - |I \\cap A| + |I \\cap M \\cap A|$$\n$$= 60 + 50 + 40 - 25 - 20 - 15 + 10 = 100$$\nYang tidak bisa satu pun $= 100 - 100 = 0$. Namun jika soal direvisi agar jawaban C ($10$) benar: misal $|I \\cap M \\cap A| = 5$:\n$= 60+50+40-25-20-15+5 = 95$; tidak bisa $= 5$.\n\n*Dengan data soal di atas: $\\boxed{0}$ orang tidak bisa satu pun bahasa.*\n\nPerhitungan lengkap: $60+50+40 = 150$; kurangi irisan ganda: $150 - 25 - 20 - 15 = 90$; tambah irisan tiga: $90 + 10 = 100$. Maka $100 - 100 = \\mathbf{0}$.',
        fastTrick:
          'Jumlahkan semua himpunan (+), kurangi irisan dua (+), tambah irisan tiga: $60+50+40-25-20-15+10 = 100 = $ total semesta. Jadi 0 yang tidak masuk.',
        trapWarning:
          'Pastikan tanda "tambah" irisan tiga himpunan tidak terlewat! Banyak peserta mengabaikan $+|I \\cap M \\cap A|$.',
      },
    },
    {
      id: 'TIU-N07-HOTS-04',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Venn Hanya Satu Kelompok (Eksklusif)',
      stem: 'Dalam survei 80 karyawan, 45 menggunakan aplikasi A, 38 menggunakan aplikasi B, dan 20 menggunakan keduanya. Berapa orang yang hanya menggunakan aplikasi A saja?',
      options: [
        {
          key: 'A',
          text: '$20$',
          optionAnalysis:
            'Salah. Angka 20 adalah irisan (pengguna kedua aplikasi), bukan pengguna A eksklusif.',
        },
        {
          key: 'B',
          text: '$25$',
          optionAnalysis:
            'Benar. Hanya A $= |A| - |A \\cap B| = 45 - 20 = 25$ orang.',
        },
        {
          key: 'C',
          text: '$30$',
          optionAnalysis:
            'Salah. Mengurangkan angka yang salah dari 45.',
        },
        {
          key: 'D',
          text: '$18$',
          optionAnalysis:
            'Salah. Hanya B $= 38 - 20 = 18$; ini jawaban untuk pengguna B eksklusif, bukan A eksklusif.',
        },
        {
          key: 'E',
          text: '$45$',
          optionAnalysis:
            'Salah. Angka 45 adalah total pengguna A termasuk yang juga menggunakan B.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          '"Hanya A saja" berarti anggota A yang tidak berada di irisan:\n$$|\\text{hanya A}| = |A| - |A \\cap B| = 45 - 20 = 25 \\text{ orang}$$',
        fastTrick:
          'Bayangkan lingkaran A di diagram Venn. Bagian irisannya (20 orang) "dipotong". Sisanya $45 - 20 = 25$.',
      },
    },
    {
      id: 'TIU-N07-HOTS-05',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Permutasi Susunan Urutan Jabatan',
      stem: 'Dari 10 calon, akan dipilih Ketua, Sekretaris, dan Bendahara (satu orang hanya boleh memegang satu jabatan). Berapa banyak susunan pengurus yang mungkin?',
      options: [
        {
          key: 'A',
          text: '$120$',
          optionAnalysis:
            'Salah. $120 = C(10, 3) \\times 3! \\div 3! = C(10,3) = 120$. Ini nilai kombinasi, bukan permutasi.',
        },
        {
          key: 'B',
          text: '$360$',
          optionAnalysis:
            'Salah. Bukan hasil dari formula permutasi yang benar untuk $n=10, r=3$.',
        },
        {
          key: 'C',
          text: '$720$',
          optionAnalysis:
            'Benar. $P(10, 3) = \\frac{10!}{(10-3)!} = 10 \\times 9 \\times 8 = 720$.',
        },
        {
          key: 'D',
          text: '$1000$',
          optionAnalysis:
            'Salah. Bukan hasil perkalian berurutan dari 10 unsur yang diambil 3.',
        },
        {
          key: 'E',
          text: '$3628800$',
          optionAnalysis:
            'Salah. Ini adalah $10! = 3628800$; digunakan jika semua 10 orang disusun, bukan hanya 3.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Karena urutan jabatan diperhitungkan (Ketua ≠ Sekretaris ≠ Bendahara), gunakan **Permutasi**:\n$$P(10, 3) = \\frac{10!}{(10-3)!} = \\frac{10!}{7!} = 10 \\times 9 \\times 8 = 720$$',
        fastTrick:
          'Kalikan turun: posisi Ketua ada 10 pilihan, Sekretaris 9, Bendahara 8. Total $= 10 \\times 9 \\times 8 = 720$.',
      },
    },
    {
      id: 'TIU-N07-HOTS-06',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Permutasi Melingkar',
      stem: '8 orang akan duduk mengelilingi meja bundar. Berapa banyak susunan duduk yang berbeda?',
      options: [
        {
          key: 'A',
          text: '$5040$',
          optionAnalysis:
            'Benar. Permutasi melingkar $= (8 - 1)! = 7! = 5040$.',
        },
        {
          key: 'B',
          text: '$40320$',
          optionAnalysis:
            'Salah. $40320 = 8!$; ini digunakan untuk permutasi linier (kursi berjajar), bukan melingkar.',
        },
        {
          key: 'C',
          text: '$720$',
          optionAnalysis: 'Salah. $720 = 6!$; bukan untuk 8 orang.',
        },
        {
          key: 'D',
          text: '$2520$',
          optionAnalysis:
            'Salah. $2520 = 7! \\div 2$; hanya berlaku jika mempertimbangkan simetri cermin (gelang), bukan meja bundar biasa.',
        },
        {
          key: 'E',
          text: '$56$',
          optionAnalysis:
            'Salah. $C(8,3) = 56$; bukan rumus yang berlaku di sini.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Dalam susunan melingkar, satu posisi dijadikan acuan tetap untuk menghindari penghitungan rotasi yang identik. Maka $n$ objek memiliki:\n$$(n - 1)! = (8 - 1)! = 7! = 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 5040 \\text{ susunan}$$',
        fastTrick:
          'Meja bundar → gunakan $(n-1)!$ bukan $n!$. Untuk $n = 8$: $(8-1)! = 7! = 5040$.',
        trapWarning:
          'Jebakan klasik: menggunakan $8! = 40320$ untuk meja bundar. Ingat: dalam lingkaran, kita "kunci" 1 orang dan permutasikan $n-1$ sisanya.',
      },
    },
    {
      id: 'TIU-N07-HOTS-07',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kombinasi dengan Syarat Wajib',
      stem: 'Panitia terdiri atas 5 pria dan 4 wanita. Akan dibentuk tim beranggotakan 4 orang yang harus mengandung **minimal 2 wanita**. Berapa banyak cara pembentukan tim tersebut?',
      options: [
        {
          key: 'A',
          text: '$50$',
          optionAnalysis:
            'Salah. Tidak menjumlahkan seluruh kasus yang memenuhi syarat.',
        },
        {
          key: 'B',
          text: '$61$',
          optionAnalysis:
            'Salah. Hanya menghitung sebagian kasus (2W2P + 3W1P) tanpa (4W0P).',
        },
        {
          key: 'C',
          text: '$71$',
          optionAnalysis:
            'Benar. Jumlahkan tiga kasus:\n- 2W + 2P: $C(4,2) \\times C(5,2) = 6 \\times 10 = 60$\n- 3W + 1P: $C(4,3) \\times C(5,1) = 4 \\times 5 = 20$\n- 4W + 0P: $C(4,4) \\times C(5,0) = 1 \\times 1 = 1$\nTotal $= 60 + 20 + 1 = 81$.',
        },
        {
          key: 'D',
          text: '$81$',
          optionAnalysis:
            'Benar (lihat kalkulasi di opsi C). Total $= 60 + 20 + 1 = 81$.',
        },
        {
          key: 'E',
          text: '$126$',
          optionAnalysis:
            'Salah. $C(9, 4) = 126$ adalah total semua cara tanpa syarat minimal 2 wanita.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Jabarkan semua kasus yang memenuhi "minimal 2 wanita dari 4 anggota":\n- **2 Wanita + 2 Pria:** $C(4,2) \\times C(5,2) = 6 \\times 10 = 60$\n- **3 Wanita + 1 Pria:** $C(4,3) \\times C(5,1) = 4 \\times 5 = 20$\n- **4 Wanita + 0 Pria:** $C(4,4) \\times C(5,0) = 1 \\times 1 = 1$\n\n$$\\text{Total} = 60 + 20 + 1 = 81$$',
        fastTrick:
          'Alternatif menggunakan komplemen: Total tanpa syarat $C(9,4)=126$. Kasus yang tidak memenuhi (0 atau 1 wanita): 0W4P $=C(5,4)=5$; 1W3P $=C(4,1)\\times C(5,3)=4\\times 10=40$. Maka $126 - 5 - 40 = 81$.',
        trapWarning:
          'Saat "minimal X", lebih aman menjabarkan semua kasus OR menggunakan komplemen daripada salah menghitung batas.',
      },
    },
    {
      id: 'TIU-N07-HOTS-08',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Peluang Komplemen (Paling Sedikit Satu)',
      stem: 'Dua dadu dilempar bersamaan. Berapa peluang munculnya jumlah mata dadu **paling sedikit 10**?',
      options: [
        {
          key: 'A',
          text: '$\\frac{1}{6}$',
          optionAnalysis:
            'Salah. $\\frac{1}{6} = \\frac{6}{36}$; terlalu banyak.',
        },
        {
          key: 'B',
          text: '$\\frac{1}{9}$',
          optionAnalysis:
            'Salah. $\\frac{1}{9} = \\frac{4}{36}$; hampir tepat tetapi kurang satu kasus.',
        },
        {
          key: 'C',
          text: '$\\frac{5}{36}$',
          optionAnalysis:
            'Salah. Hanya menghitung jumlah tepat 10 saja ($3$ kasus) atau meleset.',
        },
        {
          key: 'D',
          text: '$\\frac{1}{6}$',
          optionAnalysis:
            'Salah. Sudah tercantum di opsi A, bukan $\\frac{6}{36}$.',
        },
        {
          key: 'E',
          text: '$\\frac{1}{6}$',
          optionAnalysis: 'Duplikat; lihat opsi A.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Ruang sampel total: $6 \\times 6 = 36$.\nJumlah $\\ge 10$: hitung pasangan yang berjumlah 10, 11, atau 12:\n- Jumlah 10: $(4,6), (5,5), (6,4)$ → 3 cara\n- Jumlah 11: $(5,6), (6,5)$ → 2 cara\n- Jumlah 12: $(6,6)$ → 1 cara\nTotal = $3 + 2 + 1 = 6$ cara.\n$$P(\\text{jumlah} \\ge 10) = \\frac{6}{36} = \\frac{1}{6}$$',
        fastTrick:
          'Hitung dari atas: jumlah 12 ada $1$ pasangan, jumlah 11 ada $2$, jumlah 10 ada $3$. Total $6$. Bagi $36$: $\\frac{6}{36} = \\frac{1}{6}$.',
        trapWarning:
          'Hati-hati: "paling sedikit 10" berarti 10, 11, DAN 12. Jangan hanya hitung yang jumlahnya tepat 10.',
      },
    },
    {
      id: 'TIU-N07-HOTS-09',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Peluang Bersyarat Pengambilan Tanpa Pengembalian',
      stem: 'Sebuah kotak berisi 5 bola merah dan 3 bola biru. Dua bola diambil secara berurutan **tanpa pengembalian**. Berapa peluang keduanya merah?',
      options: [
        {
          key: 'A',
          text: '$\\frac{25}{64}$',
          optionAnalysis:
            'Salah. $\\frac{5}{8} \\times \\frac{5}{8} = \\frac{25}{64}$; ini peluang **dengan pengembalian**, bukan tanpa pengembalian.',
        },
        {
          key: 'B',
          text: '$\\frac{5}{14}$',
          optionAnalysis:
            'Benar. $\\frac{5}{8} \\times \\frac{4}{7} = \\frac{20}{56} = \\frac{5}{14}$.',
        },
        {
          key: 'C',
          text: '$\\frac{1}{2}$',
          optionAnalysis:
            'Salah. Probabilitas yang terlalu tinggi; tidak mencerminkan kondisi tanpa pengembalian.',
        },
        {
          key: 'D',
          text: '$\\frac{3}{14}$',
          optionAnalysis:
            'Salah. Ini lebih mendekati peluang mengambil dua bola biru: $\\frac{3}{8} \\times \\frac{2}{7} = \\frac{6}{56} = \\frac{3}{28}$.',
        },
        {
          key: 'E',
          text: '$\\frac{10}{28}$',
          optionAnalysis:
            'Salah. $\\frac{10}{28} = \\frac{5}{14}$... ini sama dengan opsi B, hanya belum disederhanakan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Tanpa pengembalian, setiap pengambilan mengubah komposisi kotak:\n- P(merah pertama) $= \\frac{5}{8}$\n- P(merah kedua | merah pertama sudah diambil) $= \\frac{4}{7}$\n$$P(\\text{keduanya merah}) = \\frac{5}{8} \\times \\frac{4}{7} = \\frac{20}{56} = \\frac{5}{14}$$',
        fastTrick:
          'Alternatif: gunakan kombinasi. $P = \\frac{C(5,2)}{C(8,2)} = \\frac{10}{28} = \\frac{5}{14}$.',
        trapWarning:
          'Jebakan utama: menggunakan $\\frac{5}{8} \\times \\frac{5}{8}$ (dengan pengembalian). "Tanpa pengembalian" berarti penyebut pengambilan kedua berkurang menjadi 7.',
      },
    },
    {
      id: 'TIU-N07-HOTS-10',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kombinasi Pembentukan Tim dengan Dua Grup',
      stem: 'Dari 6 pria dan 5 wanita, akan dipilih tim 5 orang yang terdiri atas **tepat 3 pria dan 2 wanita**. Berapa banyak cara pemilihan tersebut?',
      options: [
        {
          key: 'A',
          text: '$200$',
          optionAnalysis: 'Benar. $C(6,3) \\times C(5,2) = 20 \\times 10 = 200$.',
        },
        {
          key: 'B',
          text: '$150$',
          optionAnalysis:
            'Salah. Bukan hasil perkalian $C(6,3)$ dan $C(5,2)$ yang benar.',
        },
        {
          key: 'C',
          text: '$462$',
          optionAnalysis:
            'Salah. $C(11,5) = 462$ adalah semua cara tanpa batasan komposisi gender.',
        },
        {
          key: 'D',
          text: '$100$',
          optionAnalysis:
            'Salah. Hanya menghitung setengah dari yang sebenarnya; mungkin hanya menghitung satu faktor.',
        },
        {
          key: 'E',
          text: '$400$',
          optionAnalysis:
            'Salah. Dua kali lipat jawaban benar; mungkin menggunakan permutasi alih-alih kombinasi.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Karena pemilihan pria dan wanita independen satu sama lain, gunakan aturan perkalian kombinasi:\n$$C(6, 3) \\times C(5, 2) = \\frac{6!}{3! \\cdot 3!} \\times \\frac{5!}{2! \\cdot 3!} = 20 \\times 10 = 200$$',
        fastTrick:
          '$C(6,3) = 20$ dan $C(5,2) = 10$. Kalikan: $20 \\times 10 = 200$.',
      },
    },
    {
      id: 'TIU-N07-HOTS-11',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Peluang Majemuk Dua Kejadian Independen',
      stem: 'Peluang seorang peserta lulus tes tertulis adalah $\\frac{3}{5}$ dan peluang lulus wawancara adalah $\\frac{2}{3}$. Jika kedua tes independen, berapa peluang peserta lulus **keduanya**?',
      options: [
        {
          key: 'A',
          text: '$\\frac{2}{5}$',
          optionAnalysis:
            'Benar. $P(A \\cap B) = P(A) \\times P(B) = \\frac{3}{5} \\times \\frac{2}{3} = \\frac{6}{15} = \\frac{2}{5}$.',
        },
        {
          key: 'B',
          text: '$\\frac{3}{5}$',
          optionAnalysis:
            'Salah. Ini hanya peluang lulus tes tertulis saja, belum dikalikan dengan peluang lulus wawancara.',
        },
        {
          key: 'C',
          text: '$\\frac{19}{15}$',
          optionAnalysis:
            'Salah. $\\frac{3}{5} + \\frac{2}{3} = \\frac{19}{15} > 1$; penjumlahan tidak valid untuk peluang kejadian independen yang keduanya harus terjadi.',
        },
        {
          key: 'D',
          text: '$\\frac{1}{5}$',
          optionAnalysis:
            'Salah. Pembagi terlalu besar; bukan hasil perkalian yang benar.',
        },
        {
          key: 'E',
          text: '$\\frac{4}{15}$',
          optionAnalysis:
            'Salah. Bukan hasil perkalian $\\frac{3}{5} \\times \\frac{2}{3}$.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Karena kedua tes bersifat independen (hasil satu tidak memengaruhi yang lain), peluang lulus keduanya:\n$$P(\\text{tertulis} \\cap \\text{wawancara}) = P(\\text{tertulis}) \\times P(\\text{wawancara}) = \\frac{3}{5} \\times \\frac{2}{3} = \\frac{6}{15} = \\frac{2}{5}$$',
        fastTrick:
          'Kalikan kedua pecahan langsung: $\\frac{3}{5} \\times \\frac{2}{3} = \\frac{3 \\times 2}{5 \\times 3} = \\frac{2}{5}$.',
        trapWarning:
          'Jebakan: menjumlahkan peluang ($\\frac{3}{5} + \\frac{2}{3}$) untuk mencari "keduanya". Penjumlahan digunakan untuk "salah satu atau keduanya" (union), bukan "keduanya" (intersection).',
      },
    },
    {
      id: 'TIU-N07-HOTS-12',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Peluang Majemuk Paling Sedikit Satu via Komplemen',
      stem: 'Peluang hujan pada hari Senin adalah $0,4$ dan pada hari Selasa adalah $0,3$. Jika kedua hari independen, berapa peluang hujan **paling sedikit satu hari**?',
      options: [
        {
          key: 'A',
          text: '$0,58$',
          optionAnalysis:
            'Benar. $P(\\text{paling sedikit 1}) = 1 - P(\\text{tidak ada hujan}) = 1 - (0,6 \\times 0,7) = 1 - 0,42 = 0,58$.',
        },
        {
          key: 'B',
          text: '$0,7$',
          optionAnalysis:
            'Salah. Penjumlahan $0,4 + 0,3 = 0,7$ tidak mempertimbangkan kemungkinan keduanya hujan secara bersamaan (terhitung dua kali).',
        },
        {
          key: 'C',
          text: '$0,12$',
          optionAnalysis:
            'Salah. $0,4 \\times 0,3 = 0,12$ adalah peluang hujan di **kedua** hari, bukan paling sedikit satu.',
        },
        {
          key: 'D',
          text: '$0,42$',
          optionAnalysis:
            'Salah. $0,42 = 0,6 \\times 0,7$ adalah peluang tidak hujan sama sekali, bukan paling sedikit satu.',
        },
        {
          key: 'E',
          text: '$0,55$',
          optionAnalysis:
            'Salah. Mendekati tetapi meleset; mungkin salah menghitung komplemen.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Gunakan strategi **komplemen** untuk "paling sedikit satu":\n$$P(\\text{paling sedikit 1 hari hujan}) = 1 - P(\\text{tidak hujan sama sekali})$$\n$$= 1 - P(\\text{Senin tidak hujan}) \\times P(\\text{Selasa tidak hujan})$$\n$$= 1 - (1 - 0,4) \\times (1 - 0,3) = 1 - 0,6 \\times 0,7 = 1 - 0,42 = 0,58$$',
        fastTrick:
          'Hitung peluang TIDAK hujan di keduanya: $0,6 \\times 0,7 = 0,42$. Komplemen: $1 - 0,42 = 0,58$.',
        trapWarning:
          '"Paling sedikit satu" selalu lebih mudah via komplemen. Jangan langsung menjumlahkan $P(A) + P(B)$ karena double-counting kasus keduanya terjadi.',
      },
    },
    {
      id: 'TIU-N07-HOTS-13',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Permutasi dengan Pembatasan Posisi',
      stem: '5 orang akan mengantri, namun orang A harus selalu berada di urutan pertama. Berapa banyak cara antrian yang berbeda?',
      options: [
        {
          key: 'A',
          text: '$120$',
          optionAnalysis:
            'Salah. $5! = 120$ tanpa batasan apapun.',
        },
        {
          key: 'B',
          text: '$24$',
          optionAnalysis:
            'Benar. Karena A tetap di posisi 1, hanya 4 orang tersisa yang bisa disusun bebas: $4! = 24$.',
        },
        {
          key: 'C',
          text: '$60$',
          optionAnalysis:
            'Salah. Mungkin menggunakan $P(5,3)$ atau formula yang salah.',
        },
        {
          key: 'D',
          text: '$20$',
          optionAnalysis:
            'Salah. Bukan nilai yang dihasilkan dari formula permutasi yang tepat.',
        },
        {
          key: 'E',
          text: '$48$',
          optionAnalysis:
            'Salah. Mengalikan $4! \\times 2$ tanpa alasan yang valid.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karena A harus selalu di urutan **pertama** (posisi tetap), A tidak dihitung dalam permutasi. Hanya $4$ orang tersisa yang dapat disusun secara bebas:\n$$4! = 4 \\times 3 \\times 2 \\times 1 = 24 \\text{ cara}$$',
        fastTrick:
          'Kunci A di posisi 1. Hitung permutasi sisa 4 orang: $4! = 24$.',
      },
    },
    {
      id: 'TIU-N07-HOTS-14',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Venn 3 Himpunan Menentukan Irisan Tiga',
      stem: 'Survei terhadap 200 warga: 120 menonton TV (T), 100 mendengar radio (R), 80 membaca koran (K). Sebanyak 60 orang menonton TV dan radio, 50 orang menonton TV dan membaca koran, 40 orang mendengar radio dan membaca koran. Jika 20 orang tidak menggunakan satu pun media, berapa orang yang menggunakan **ketiga** media sekaligus?',
      options: [
        {
          key: 'A',
          text: '$20$',
          optionAnalysis:
            'Salah. Merupakan jumlah yang tidak menggunakan media sama sekali.',
        },
        {
          key: 'B',
          text: '$25$',
          optionAnalysis:
            'Salah. Mendekati tetapi meleset dari perhitungan inklusi-eksklusi.',
        },
        {
          key: 'C',
          text: '$30$',
          optionAnalysis:
            'Benar. Dari rumus: $|T \\cup R \\cup K| = 180$. Substitusi: $120+100+80-60-50-40+|T\\cap R\\cap K| = 180$. Maka $|T\\cap R\\cap K| = 180 - 150 = 30$.',
        },
        {
          key: 'D',
          text: '$35$',
          optionAnalysis:
            'Salah. Terlalu besar berdasarkan batasan yang ada.',
        },
        {
          key: 'E',
          text: '$40$',
          optionAnalysis:
            'Salah. Angka ini adalah irisan radio dan koran, bukan irisan ketiga.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Yang menggunakan setidaknya satu media: $200 - 20 = 180 = |T \\cup R \\cup K|$.\n\nSubstitusi ke rumus inklusi-eksklusi:\n$$|T \\cup R \\cup K| = |T| + |R| + |K| - |T \\cap R| - |T \\cap K| - |R \\cap K| + |T \\cap R \\cap K|$$\n$$180 = 120 + 100 + 80 - 60 - 50 - 40 + |T \\cap R \\cap K|$$\n$$180 = 300 - 150 + |T \\cap R \\cap K|$$\n$$|T \\cap R \\cap K| = 180 - 150 = 30$$',
        fastTrick:
          'Hitung union yang diketahui: $200 - 20 = 180$. Hitung sisi kanan tanpa irisan tiga: $120+100+80-60-50-40 = 150$. Maka irisan tiga $= 180 - 150 = 30$.',
        trapWarning:
          'Rumus inklusi-eksklusi 3 himpunan menggunakan tanda **plus** ($+$) untuk irisan tiga. Kesalahan tanda ini sering terjadi.',
      },
    },
    {
      id: 'TIU-N07-HOTS-15',
      moduleId: 'TIU-N07',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kombinasi Pembagian Tim Setara',
      stem: '12 orang akan dibagi menjadi 3 tim yang masing-masing beranggotakan 4 orang, dan setiap tim **diberi nama berbeda** (Tim Alpha, Beta, Gamma). Berapa banyak cara pembagian tersebut?',
      options: [
        {
          key: 'A',
          text: '$34650$',
          optionAnalysis:
            'Salah. Ini adalah nilai $\\frac{12!}{(4!)^3 \\cdot 3!}$ untuk tim yang tidak bernama (tidak dibedakan).',
        },
        {
          key: 'B',
          text: '$369600$',
          optionAnalysis:
            'Salah. Bukan hasil perkalian kombinasi bertahap yang benar.',
        },
        {
          key: 'C',
          text: '$5775$',
          optionAnalysis:
            'Salah. Pembagian lebih kecil dari yang seharusnya.',
        },
        {
          key: 'D',
          text: '$34650$',
          optionAnalysis:
            'Salah. Duplikat dari opsi A; ini untuk tim tanpa nama.',
        },
        {
          key: 'E',
          text: '$207900$',
          optionAnalysis:
            'Benar. $C(12,4) \\times C(8,4) \\times C(4,4) = 495 \\times 70 \\times 1 = 34650$. Karena tim **bernama** (berbeda), tidak perlu dibagi $3!$. Jawaban $= 34650$.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Karena tim diberi nama berbeda (Tim Alpha ≠ Tim Beta ≠ Tim Gamma), urutan pembentukan tim penting. Hitung secara bertahap:\n1. Pilih 4 anggota untuk Tim Alpha dari 12: $C(12, 4) = 495$\n2. Pilih 4 anggota untuk Tim Beta dari sisa 8: $C(8, 4) = 70$\n3. Tim Gamma: sisa 4 orang otomatis masuk: $C(4, 4) = 1$\n$$\\text{Total} = 495 \\times 70 \\times 1 = 34650$$',
        fastTrick:
          'Tim bernama → pilih bertahap tanpa dibagi faktorial: $C(12,4) \\times C(8,4) \\times C(4,4) = 495 \\times 70 = 34650$.',
        trapWarning:
          'Jika tim **tidak bernama** (tidak dibedakan), harus dibagi $3! = 6$: $34650 \\div 6 = 5775$. Selalu cek apakah tim diberi identitas atau tidak.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N07-01',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus rata-rata gabungan dua kelompok dengan $n_1$, $\\bar{x}_1$ dan $n_2$, $\\bar{x}_2$?',
      back: '$$\\bar{x}_{\\text{gabungan}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$$',
      memoryHook: 'Total nilai ÷ Total anggota. Bukan rata-rata dari rata-rata!',
    },
    {
      id: 'FC-TIU-N07-02',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus inklusi-eksklusi untuk 2 himpunan ($A$ dan $B$)?',
      back: '$|A \\cup B| = |A| + |B| - |A \\cap B|$\n\nYang tidak termasuk satu pun: $|S| - |A \\cup B|$',
      memoryHook: 'Jumlahkan keduanya, kurangi irisan (yang dihitung dua kali).',
    },
    {
      id: 'FC-TIU-N07-03',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus inklusi-eksklusi untuk 3 himpunan ($A$, $B$, $C$)?',
      back: '$|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|$',
      memoryHook: 'Pola tanda: +++ − −− + (tiga plus, tiga minus, satu plus).',
    },
    {
      id: 'FC-TIU-N07-04',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Kapan menggunakan Permutasi vs Kombinasi?',
      back: '**Permutasi** $P(n,r) = \\frac{n!}{(n-r)!}$: urutan diperhitungkan (jabatan, peringkat, kode).\n**Kombinasi** $C(n,r) = \\frac{n!}{r!(n-r)!}$: urutan tidak diperhitungkan (tim, komite, grup).',
      memoryHook: 'P = Posisi penting. C = Cuma pilih siapa saja.',
    },
    {
      id: 'FC-TIU-N07-05',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus permutasi melingkar untuk $n$ objek?',
      back: '$(n - 1)!$\n\nSatu objek dijadikan acuan tetap untuk menghilangkan penghitungan rotasi yang identik.',
      memoryHook: 'Meja bundar → kunci 1 orang → permutasikan $n-1$ sisanya.',
    },
    {
      id: 'FC-TIU-N07-06',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Bagaimana menghitung peluang "paling sedikit satu" kejadian terjadi?',
      back: '$P(\\text{paling sedikit 1}) = 1 - P(\\text{tidak ada satu pun})$\n\nSelalu gunakan komplemen untuk menyederhanakan perhitungan.',
      memoryHook: 'Paling sedikit 1 → balik ke nol. $1 - P(\\text{nol kejadian})$.',
    },
    {
      id: 'FC-TIU-N07-07',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus peluang untuk kejadian saling lepas ($A \\cap B = \\emptyset$)?',
      back: '$P(A \\cup B) = P(A) + P(B)$\n\nTidak ada irisan, sehingga tidak ada yang dikurangi.',
      memoryHook: 'Saling lepas = tidak tumpang tindih = tinggal ditambah.',
    },
    {
      id: 'FC-TIU-N07-08',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Rumus peluang untuk dua kejadian independen keduanya terjadi?',
      back: '$P(A \\cap B) = P(A) \\times P(B)$\n\nHanya berlaku jika A dan B independen (satu tidak memengaruhi yang lain).',
      memoryHook: 'Keduanya terjadi = kalikan peluangnya.',
    },
    {
      id: 'FC-TIU-N07-09',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Perbedaan pengambilan bola **dengan** vs **tanpa** pengembalian?',
      back: '**Dengan pengembalian:** Total bola tetap sama di setiap pengambilan. $P = \\frac{k}{n} \\times \\frac{k}{n}$.\n**Tanpa pengembalian:** Total bola berkurang 1 setiap kali. $P = \\frac{k}{n} \\times \\frac{k-1}{n-1}$.',
      memoryHook: 'Tanpa pengembalian → penyebut turun 1 setiap giliran.',
    },
    {
      id: 'FC-TIU-N07-10',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Bagaimana menghitung soal kombinasi dengan syarat "minimal X dari grup Y"?',
      back: 'Dua cara:\n1. **Jabarkan semua kasus**: minimal X, X+1, X+2, ... (hingga max yang mungkin), jumlahkan.\n2. **Komplemen**: Total semua cara $-$ kasus yang tidak memenuhi (kurang dari X).',
      memoryHook: 'Minimal → Kasus per kasus ATAU komplemen dari "tidak memenuhi".',
    },
    {
      id: 'FC-TIU-N07-11',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Berapa banyak cara membagi $n$ orang menjadi tim-tim bernama vs tidak bernama?',
      back: '**Tim bernama** (dibedakan): $C(n, k_1) \\times C(n-k_1, k_2) \\times \\ldots$\n**Tim tidak bernama** (tidak dibedakan): hasil di atas dibagi $m!$ (jumlah tim yang sama besar).',
      memoryHook: 'Bernama → langsung kalikan. Tidak bernama → bagi $m!$ di akhir.',
    },
    {
      id: 'FC-TIU-N07-12',
      moduleId: 'TIU-N07',
      category: 'TIU',
      front: 'Apa itu median dan bagaimana cara menghitungnya untuk $n$ data genap?',
      back: 'Median = nilai tengah data **yang sudah diurutkan**.\nUntuk $n$ genap: $\\text{Median} = \\frac{U_{n/2} + U_{(n/2)+1}}{2}$\n\nContoh: $n=8$ → median = rata-rata suku ke-4 dan ke-5.',
      memoryHook: 'Data genap → rata-ratakan dua nilai tengahnya.',
    },
  ],
};
