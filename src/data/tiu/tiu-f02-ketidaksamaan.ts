import { StudyModule } from '@/types/skd';

export const tiuF02Ketidaksamaan: StudyModule = {
  id: 'TIU-F02',
  category: 'TIU',
  order: 20,
  title: 'Figural: Ketidaksamaan Gambar',
  subtitle:
    'Membedah anomali rotasi murni terhadap refleksi (pencerminan), paritas jumlah sisi, konsistensi arsiran, momen kopel, dan relasi posisi elemen via SVG parametrik.',
  estimatedMinutes: 45,
  blueprint: [
  {
    "type": "summary",
    "title": "Bagian 1: Mengenal Soal Ketidaksamaan Gambar dan Komponen Dasarnya",
    "content": "Bayangkan Anda memiliki lima buah gantungan kunci berbentuk sama yang diletakkan acak di atas meja. Empat gantungan kunci berasal dari cetakan yang sama sehingga hanya berbeda posisi putarannya, sedangkan satu gantungan kunci memiliki cacat cetak seperti jumlah titik yang kurang atau warna yang berbeda. Tugas Anda pada soal **Figural: Ketidaksamaan Gambar** di Tes Intelegensi Umum (TIU) SKD CPNS adalah menemukan tepat **satu gambar yang berbeda aturan** dari empat gambar lainnya.\n\nAturan utama pada soal ketidaksamaan gambar sangat sederhana: empat pilihan jawaban mengikuti satu pola yang seragam, sedangkan satu pilihan jawaban melanggar pola tersebut. Untuk menemukan pelanggarnya, kita tidak boleh menebak hanya dari kesan sekilas karena gambar sering diputar agar terlihat berbeda. Kita harus memeriksa bagian penyusun gambar satu per satu secara teratur.\n\nSetiap gambar pada soal TIU-F02 dibangun dari empat komponen dasar, yaitu: (1) **garis atau sisi bangun** (lurus, melengkung, atau membentuk segi banyak), (2) **elemen kecil** (titik hitam, titik putih, kotak kecil, atau segitiga kecil), (3) **corak isian** (putih polos, hitam penuh, abu-abu, atau arsiran garis miring), dan (4) **arah serta posisi** (menghadap ke mana dan menempel di mana). Pada tahap awal, kita mengenal dua simbol perbandingan dasar: simbol **$=$** (dibaca **\"sama dengan\"**, artinya jumlah atau nilainya tepat sama, contoh kalimat: *\"Jumlah titik di kotak A $=$ jumlah titik di kotak B, yaitu $4$ buah\"*) dan simbol **$\\neq$** (dibaca **\"tidak sama dengan\"**, artinya jumlah atau nilainya berbeda, contoh kalimat: *\"Jumlah titik hitam di opsi C $\\neq$ jumlah titik hitam di empat opsi lainnya\"*).",
    "keyPoints": [
      "Tujuan soal: mencari satu gambar dari lima pilihan (A sampai E) yang aturannya tidak sama dengan empat gambar lainnya.",
      "Empat komponen dasar gambar: garis atau sisi bangun, elemen kecil (titik atau bangun mini), corak isian (warna atau arsiran), serta arah atau posisi.",
      "Kamus simbol dasar: $=$ dibaca \"sama dengan\" untuk menyatakan kesamaan jumlah atau ukuran; $\\neq$ dibaca \"tidak sama dengan\" untuk menyatakan perbedaan.",
      "Langkah paling awal sebelum memutar gambar di kepala adalah menghitung jumlah elemen kecil dan memeriksa corak warnanya terlebih dahulu."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Aturan Jumlah Sisi dan Sifat Ganjil-Genap (Paritas)",
    "content": "Bayangkan Anda diminta mengelompokkan lima potong kue berdasarkan jumlah sisinya: potongan segitiga ($3$ sisi), segilima ($5$ sisi), dan segitujuh ($7$ sisi) semuanya memiliki jumlah sisi **ganjil**, sedangkan satu potongan segienam ($6$ sisi) memiliki jumlah sisi **genap**. Dalam soal figural SKD CPNS, pembuat soal sering menyembunyikan perbedaan kelompok melalui jumlah sisi bangun datar atau jumlah titik di dalamnya.\n\nKonsep **paritas** (artinya **sifat ganjil atau genap suatu bilangan**) berlaku karena bilangan bulat hanya terbagi menjadi dua kelompok tersebut. Bilangan **ganjil** ($1, 3, 5, 7, 9, \\dots$) tidak habis dibagi $2$, sedangkan bilangan **genap** ($2, 4, 6, 8, 10, \\dots$) selalu habis dibagi $2$. Jika empat bangun memiliki jumlah sisi ganjil, maka satu bangun yang bersisi genap pasti menjadi jawaban yang berbeda meskipun ukurannya tampak mirip.\n\nUntuk mengecek aturan ini dengan cepat, hitung jumlah sudut atau garis tepi bangun luar terlebih dahulu, lalu hitung jumlah titik atau elemen di dalamnya. Perhatikan apakah jumlah sisi bangun luar sama dengan jumlah titik di dalam, atau apakah keduanya sama-sama ganjil maupun sama-sama genap.",
    "keyPoints": [
      "Paritas adalah pengelompokan bilangan menjadi ganjil (1, 3, 5, 7, ...) dan genap (2, 4, 6, 8, ...).",
      "Hitung jumlah sisi segi banyak (poligon) secara berurutan agar tidak terlewat, terutama pada segilima, segienam, dan segitujuh yang tampak mirip sekilas.",
      "Periksa kecocokan antara jumlah sisi bangun luar dan jumlah titik di dalamnya (misalnya bangun bersisi $5$ berisi $5$ titik)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Kamus Sudut Putar dan Hubungan Sudut Antar-Elemen",
    "content": "Perhatikan jarum panjang jam dinding saat bergerak dari angka $12$ ke angka $3$, lalu ke angka $6$, lalu ke angka $9$, dan kembali ke angka $12$. Gerakan berputar tersebut diukur menggunakan satuan sudut dengan simbol **$^\\circ$** (dibaca **\"derajat\"**). Contoh penggunaannya dalam kalimat sehari-hari: *\"Jarum jam berputar sejauh $90^\\circ$ dari angka 12 ke angka 3\"*. Satu putaran penuh kembali ke posisi semula bernilai **$360^\\circ$**, setengah putaran bernilai **$180^\\circ$**, seperempat putaran bernilai **$90^\\circ$**, dan seperdelapan putaran (arah miring diagonal) bernilai **$45^\\circ$**.\n\nMengapa aturan sudut penting pada soal ketidaksamaan gambar? Karena dua garis atau dua panah di dalam sebuah kotak memiliki sudut bukaan yang tetap saat seluruh gambar diputar bersama-sama. Jika dua panah awalnya membentuk sudut siku-siku (**$90^\\circ$**, saling tegak lurus seperti huruf L), maka setelah kotak diputar ke arah mana pun, sudut di antara kedua panah tersebut harus tetap **$90^\\circ$**.\n\nSebaliknya, jika pada salah satu opsi kedua panah justru berhadapan atau bertolak belakang lurus (**$180^\\circ$**, membentuk satu garis lurus), atau menyempit menjadi sudut lancip (**$45^\\circ$**), maka gambar tersebut dipastikan melanggar hubungan sudut dan merupakan gambar yang berbeda.",
    "keyPoints": [
      "Kamus simbol: $^\\circ$ dibaca \"derajat\" untuk menyatakan besar sudut atau jauhnya putaran (contoh: $90^\\circ$ dibaca \"sembilan puluh derajat\").",
      "Patokan sudut utama: $45^\\circ$ (miring setengah siku), $90^\\circ$ (tegak lurus atau siku-siku), $180^\\circ$ (garis lurus atau berlawanan arah), $270^\\circ$ (tiga perempat putaran), dan $360^\\circ$ (kembali ke posisi awal).",
      "Jika seluruh gambar diputar secara utuh, besar sudut di antara dua garis atau dua panah di dalamnya tidak pernah berubah."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Posisi Relatif Elemen terhadap Sudut, Sisi, dan Irisan",
    "content": "Bayangkan Anda meletakkan sebuah koin kecil di atas meja berbentuk persegi, lalu meletakkan koin di tepat di ujung pojok meja pada empat foto, tetapi di tengah pinggiran meja pada satu foto. Meskipun meja tersebut dipotret dari arah yang berbeda-beda, posisi koin pada **titik sudut** (pertemuan dua sisi) tetap berbeda secara aturan dari posisi koin pada **sisi datar** (bagian tengah garis tepi).\n\nSelain menempel pada sudut atau sisi, soal SKD juga sering menumpuk dua bangun datar sehingga terbentuk daerah tumpang tindih di tengahnya yang disebut **daerah irisan** (wilayah yang masuk ke dalam kedua bangun sekaligus). Bayangkan dua piring transparan yang diletakkan saling menimpa sebagian; area di tengah yang tertutup oleh kedua piring sekaligus adalah daerah irisannya.\n\nAturan ini tetap bertahan walaupun gambar diputar ke segala arah. Jika pada empat pilihan jawaban sebuah titik hitam selalu berada tepat di dalam daerah irisan kedua bangun, maka satu pilihan di mana titik hitam keluar dari daerah irisan (hanya berada di dalam satu bangun saja) adalah jawaban yang berbeda.",
    "keyPoints": [
      "Periksa tempat menempelnya elemen kecil: apakah tepat di titik sudut (ujung lancip/pojok) atau di bagian tengah sisi datar.",
      "Daerah irisan adalah wilayah tumpang tindih yang dimiliki oleh dua bangun sekaligus.",
      "Putaran gambar tidak akan mengeluarkan sebuah titik dari dalam daerah irisan, sehingga titik yang keluar dari irisan pasti merupakan gambar yang berbeda."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Aturan Korelasi Bersyarat antara Dua Ciri Gambar",
    "content": "Di kehidupan sehari-hari, kita sering menjumpai aturan berpasangan seperti: *\"Jika lampu lalu lintas berwarna merah, maka kendaraan harus berhenti; jika berwarna hijau, maka kendaraan berjalan\"*. Pada soal TIU figural, aturan berpasangan semacam ini disebut **korelasi atribut ganda** (hubungan bersyarat antara dua ciri gambar sekaligus, biasanya antara bentuk bangun luar dan warna atau bentuk isi di dalamnya).\n\nMengapa soal seperti ini sering mengecoh peserta? Karena bangun luarnya sengaja dibuat berbeda-beda di kelima pilihan jawaban—ada segitiga, segiempat, segilima, segienam, hingga belah ketupat—sehingga peserta mengira semuanya berbeda. Padahal, keempat gambar yang benar sedang mematuhi satu **aturan bersyarat jika-maka** yang sama.\n\nCara memeriksanya sangat mudah: catat pasangan ciri dari tiap pilihan satu per satu. Misalnya, periksa jumlah sisi bangun luar (ganjil atau genap) lalu pasangkan dengan warna bangun kecil di dalamnya (hitam atau putih). Jika empat opsi konsisten mengikuti pola misalnya *ganjil berpasangan dengan hitam* dan *genap berpasangan dengan putih*, maka satu opsi yang melanggar pasangan tersebut adalah jawabannya.",
    "keyPoints": [
      "Jangan bingung jika bentuk bangun luar di semua opsi berbeda; carilah hubungan antara ciri bangun luar dan ciri bangun di dalamnya.",
      "Pasangan yang paling sering diuji adalah paritas jumlah sisi bangun luar (ganjil atau genap) dengan warna bangun dalam (hitam atau putih).",
      "Tuliskan temuan secara singkat di kertas coretan, misalnya: \"A: 3-Hitam, B: 4-Putih, C: 5-Hitam, D: 6-Hitam (melanggar), E: 4-Putih\"."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Konsep Inti Rotasi (Putaran) vs Refleksi (Pencerminan)",
    "content": "Ambil selembar kartu bergambar huruf **L** lalu letakkan mendatar di atas meja. Anda boleh memutar kartu tersebut ke kanan, ke bawah, atau ke kiri selama kartu tetap menempel di permukaan meja; gerakan memutar di atas bidang datar inilah yang disebut **rotasi** (putaran). Sebaliknya, jika Anda mengangkat kartu itu lalu membalik bagian belakangnya ke atas, atau melihat bayangannya di cermin, sisi kiri dan kanannya akan tertukar; gerakan membalik inilah yang disebut **refleksi** (pencerminan).\n\nPada soal SKD CPNS, empat gambar dibuat dari satu pola asli yang hanya mengalami **rotasi**, sedangkan satu gambar dibuat dengan **refleksi**. Inilah konsep terpenting dalam modul TIU-F02. Mengapa? Karena bangun yang sudah dicerminkan tidak akan pernah bisa kembali sama persis hanya dengan diputar di atas kertas, bagaimanapun sudut putarnya.\n\nUntuk menyatakan arah putaran secara tepat, kita memakai dua singkatan baku: **CW** (singkatan dari *clockwise*, dibaca **\"searah jarum jam\"**, yaitu berputar ke kanan seperti jarum jam dari angka 12 ke 3, contoh: *\"Gambar B merupakan hasil putaran $90^\\circ$ CW dari gambar acuan\"*) dan **CCW** (singkatan dari *counter-clockwise*, dibaca **\"berlawanan arah jarum jam\"**, yaitu berputar ke kiri dari angka 12 ke 9, contoh: *\"Putaran $90^\\circ$ CCW sama posisinya dengan putaran $270^\\circ$ CW\"*).",
    "keyPoints": [
      "Rotasi adalah putaran di atas bidang datar (tanpa dibalik); sifat sisi kiri dan kanan gambar selalu tetap.",
      "Refleksi adalah pencerminan atau pembalikan kartu; posisi sisi kiri dan sisi kanan gambar saling tertukar.",
      "Kamus singkatan arah: CW dibaca \"searah jarum jam\" (memutar ke kanan); CCW dibaca \"berlawanan arah jarum jam\" (memutar ke kiri).",
      "Kesamaan sudut putar: putaran $90^\\circ$ CCW sama dengan $270^\\circ$ CW, dan putaran $180^\\circ$ CW sama dengan $180^\\circ$ CCW."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Teknik Sumbu Utama untuk Menguji Kiri-Kanan Tanpa Gambar Acuan",
    "content": "Pada sebagian soal, tidak ada gambar acuan di bagian atas soal; Anda langsung diberi lima gambar pilihan A sampai E dan diminta mencari satu gambar yang berbeda. Jika Anda mencoba memutar lima gambar tersebut satu per satu di dalam pikiran, kepala mudah pusing dan waktu ujian cepat habis. Solusinya adalah memakai **teknik sumbu utama**.\n\nCaranya seperti membayangkan Anda berjalan di atas jalan lurus. Pilih satu garis atau panah utama yang jelas pangkal dan ujungnya, lalu gunakan simbol **$\\to$** (dibaca **\"menuju\"** atau **\"mengarah ke\"**, contoh kalimat: *\"Berjalan dari pangkal panah $\\to$ ujung panah\"*). Bayangkan wajah Anda menghadap searah dari titik pangkal menuju titik ujung tersebut.\n\nSetelah menghadap ke arah ujung panah, perhatikan elemen kecil yang menempel di samping garis: elemen mana yang berada di **tangan kiri** Anda dan elemen mana yang berada di **tangan kanan** Anda. Pada empat gambar hasil rotasi, pasangan posisi kiri dan kanan tersebut tidak akan pernah berubah walaupun panahnya mengarah ke atas, ke kanan, ke bawah, atau ke kiri. Satu gambar yang posisi kiri-kanannya tertukar dipastikan merupakan hasil pencerminan.",
    "keyPoints": [
      "Kamus simbol: $\\to$ dibaca \"menuju\" atau \"mengarah ke\" untuk menunjukkan arah pandang atau urutan langkah.",
      "Tentukan dua titik patokan pada sumbu utama (misalnya pangkal panah $\\to$ kepala panah, atau ujung polos $\\to$ sudut siku).",
      "Bayangkan posisi Anda berdiri menghadap searah sumbu tersebut, lalu catat objek apa yang ada di sebelah kiri dan sebelah kanan Anda.",
      "Hindari istilah atas-bawah karena akan berubah saat diputar; gunakan patokan kiri-kanan relatif terhadap arah sumbu."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Menelusuri Jalur Belokan dan Urutan Melingkar (Siklis)",
    "content": "Tidak semua gambar memiliki panah lurus yang bisa dijadikan sumbu. Terkadang soal menampilkan jalur berbelok-belok seperti denah jalan atau tiga bangun kecil yang disusun melingkar. Pada kondisi seperti ini, kita tetap bisa membedakan rotasi dan pencerminan tanpa perlu memutar gambar di kepala.\n\nUntuk gambar berupa **jalur berbelok**, tentukan titik awal dan titik akhir (misalnya dari kotak hitam $\\to$ lingkaran putih). Bayangkan Anda menyetir mobil menyusuri jalur itu dan catat urutan belokannya, misalnya **belok kanan lalu belok kiri**. Gambar hasil rotasi selalu menghasilkan urutan belokan yang persis sama, sedangkan gambar hasil pencerminan membalik belokan menjadi **belok kiri lalu belok kanan**.\n\nUntuk gambar berupa **susunan melingkar (siklis)**, gunakan simbol bentuk seperti **$●$** (lingkaran hitam), **$■$** (persegi hitam atau abu-abu), dan **$△$** (segitiga putih) yang dirangkai dengan tanda panah urutan. Contoh cara membacanya: **`● → ■ → △` secara CW** dibaca **\"Mulai dari lingkaran hitam, bergerak searah jarum jam menuju persegi, lalu menuju segitiga putih\"**. Empat gambar hasil rotasi selalu menjaga urutan melingkar ini, sedangkan pencerminan membalik arah urutannya.",
    "keyPoints": [
      "Pada jalur berbelok, berjalanlah dari tanda awal menuju tanda akhir dan catat arah tiap tikungan (belok kanan atau belok kiri).",
      "Pada susunan melingkar (siklis), baca elemen secara berurutan searah jarum jam (CW) mulai dari salah satu simbol patokan.",
      "Contoh pembacaan notasi urutan: ● → ■ → △ (CW) dibaca \"dari lingkaran hitam bergerak searah jarum jam menuju persegi lalu menuju segitiga putih\".",
      "Jika urutan belokan atau urutan melingkarnya terbalik pada satu opsi, opsi itulah hasil pencerminannya."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Arah Aliran Putar Bersama (Momen Kopel)",
    "content": "Bayangkan sebuah kincir angin mainan yang memiliki tiga atau empat bilah panah di sekeliling titik pusatnya. Jika seluruh bilah mendorong ke arah yang sama mengelilingi pusat, kincir itu akan berputar mulus searah jarum jam (**CW**) atau berlawanan arah jarum jam (**CCW**). Dalam fisika dasar, dorongan memutar bersama mengelilingi titik pusat ini disebut **momen kopel** (artinya **arah aliran putar bersama**).\n\nMengapa konsep ini muncul pada soal ketidaksamaan gambar? Karena bentuk tiga panah di pinggir lingkaran akan tampak identik jika hanya dilihat satu per satu. Namun, ketika Anda menelusuri aliran seluruh kepala panah mengelilingi titik pusat, empat opsi mendorong kincir berputar ke satu arah (misalnya semuanya **CW**), sedangkan satu opsi mendorong ke arah sebaliknya (**CCW**).\n\nCara tercepat mengeceknya adalah memilih satu panah paling atas atau paling kanan, lalu ikuti arah ujung panah tersebut menyusuri keliling lingkaran. Apakah gerakan menyusuri keliling itu berputar ke kanan (**CW**) atau berputar ke kiri (**CCW**)? Cukup cek satu arah aliran putar tersebut pada kelima opsi.",
    "keyPoints": [
      "Momen kopel pada soal gambar adalah arah aliran putar bersama dari beberapa panah yang mengelilingi satu titik pusat.",
      "Pilih panah yang paling mudah dibaca (misalnya di posisi atas) dan lihat ke mana ujungnya mengarah di sepanjang lingkaran.",
      "Kelompokkan tiap opsi menjadi aliran CW (searah jarum jam) atau CCW (berlawanan arah jarum jam) untuk menemukan satu yang berlawanan arah."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Penerapan Arah pada Bagan Garis Lurus dan Meja Bundar",
    "content": "Pemahaman arah kiri-kanan dan putaran melingkar tidak hanya dipakai pada soal gambar murni, tetapi juga menjadi jembatan penting untuk menyelesaikan soal **penalaran analitis** berbasis bagan posisi. Ada dua jenis bagan posisi yang sering muncul, yaitu **urutan garis lurus (linear)** seperti deretan kursi antrean, dan **meja bundar (siklis)** seperti posisi duduk melingkar.\n\nPada soal urutan garis lurus, syarat posisi sering ditulis menggunakan simbol **$< $** (dibaca **\"berada di sebelah kiri dari\"** atau **\"lebih dulu dari\"**, contoh kalimat: *\"$\\text{Ulfa} < \\text{Sinta} < \\text{Tono}$\"* dibaca **\"Ulfa duduk di sebelah kiri Sinta, dan Sinta duduk di sebelah kiri Tono\"**). Mulailah mengisi bagan dari syarat yang posisinya sudah pasti (misalnya ujung paling kanan atau paling kiri), lalu susun posisi lain secara berurutan.\n\nSementara itu, pada soal meja bundar, kesalahan paling umum adalah menentukan kiri dan kanan berdasarkan tangan pembaca yang melihat layar. Aturan yang benar adalah: **posisi kiri dan kanan selalu dilihat dari sudut pandang orang yang duduk menghadap ke pusat meja**. Jika seseorang duduk di kursi paling atas dan menghadap ke bawah (ke pusat meja), maka tangan kirinya justru mengarah ke sisi kanan layar.",
    "keyPoints": [
      "Kamus simbol urutan: $A < B$ dibaca \"A berada di sebelah kiri B\" atau \"A lebih awal daripada B\"; tanda $=$ dibaca \"menempati posisi\" (contoh: Vino $= 5$ berarti Vino di kursi 5).",
      "Pada bagan garis lurus, kunci terlebih dahulu syarat yang bersifat mutlak (posisi paling ujung atau nomor kursi tertentu).",
      "Pada bagan meja bundar, bayangkan diri Anda duduk di kursi tersebut dan menghadap ke titik tengah meja sebelum menentukan arah kiri atau kanan."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Matriks Eliminasi Logika untuk Soal Penugasan",
    "content": "Ketika Anda harus memasangkan tiga atau empat orang dengan tiga atau empat tugas yang berbeda berdasarkan beberapa petunjuk larangan (*\"si A tidak melakukan tugas X\"*), membaca kalimat soal berulang-ulang sering membuat ingatan tercampur. Solusinya adalah menuangkan petunjuk tersebut ke dalam **matriks eliminasi** (tabel kotak-kotak yang barisnya berisi nama orang dan kolomnya berisi pilihan tugas).\n\nDi dalam tabel tersebut, kita menggunakan simbol **$\\times$** (tanda silang, dibaca **\"tidak mungkin\"** atau **\"bukan pasangannya\"**, contoh kalimat: *\"Tanda $\\times$ di baris Gilang kolom Logika dibaca: Gilang tidak mungkin mengajar kelas Logika\"*). Setiap kali suatu syarat menyebut larangan, langsung beri tanda **$\\times$** pada kotak pertemuan yang sesuai.\n\nMengapa cara ini sangat cepat dan akurat? Karena jika satu baris yang berisi tiga pilihan sudah memiliki dua tanda **$\\times$**, maka satu kotak yang tersisa pasti merupakan pasangannya. Setelah pasangan itu dikunci, kolom tugas tersebut otomatis terisi sehingga orang lain tidak boleh mengambil tugas yang sama.",
    "keyPoints": [
      "Kamus simbol matriks: tanda $\\times$ (silang) dibaca \"tidak mungkin\" atau \"bukan pasangannya\".",
      "Buat tabel sederhana dengan baris untuk nama orang dan kolom untuk nama tugas/kelas.",
      "Jika dalam satu baris atau satu kolom hanya tersisa satu kotak kosong setelah dicoret dengan $\\times$, kotak itulah pasangan pastinya."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Pola Bertingkat pada Soal Serial dan Analogi Gambar",
    "content": "Setelah menguasai rotasi, sudut, dan perubahan warna satu per satu, sekarang kita menggabungkan beberapa aturan sekaligus untuk menyelesaikan dua jenis soal tingkat lanjut, yaitu **Serial (Lanjutan Gambar)** dan **Analogi Gambar**. Soal **Serial** menuntut Anda melacak perubahan bertahap dari kotak pertama, kedua, ketiga, hingga menebak kotak keempat.\n\nPada soal Serial, perhatikan perubahan setiap komponen secara terpisah. Sudut putar panah bisa bertambah secara bertingkat, misalnya memakai notasi **`$+45^\\circ, +90^\\circ, +135^\\circ$`** (tanda **$+$** dibaca **\"ditambah putaran searah jarum jam sebesar\"**, artinya langkah pertama berputar $45^\\circ$, langkah kedua berputar $90^\\circ$, dan langkah ketiga berputar $135^\\circ$). Pada saat bersamaan, jumlah titik di sudut kotak dapat bertambah satu tiap langkah.\n\nAdapun soal **Analogi** memakai format perbandingan **`$A : B = C : D$`** yang dibaca **\"Gambar A berubah menjadi gambar B dengan aturan yang sama seperti gambar C berubah menjadi gambar D\"** (simbol **`:`** dibaca **\"berubah menjadi\"** dan **`=`** dibaca **\"sama polanya dengan\"**). Amati perubahan dari A ke B—misalnya mengalami **rotasi $180^\\circ$** sekaligus **inversi warna** (pembalikan warna hitam menjadi putih dan putih menjadi hitam)—lalu terapkan tepat kedua aturan tersebut pada gambar C.",
    "keyPoints": [
      "Kamus simbol: pada serial, $+45^\\circ$ dibaca \"diputar bertambah 45 derajat\"; pada analogi, $A : B = C : D$ dibaca \"A berubah menjadi B sama polanya dengan C berubah menjadi D\".",
      "Pada soal Serial, lacak tiap elemen secara terpisah (arah panah dulu, lalu jumlah titik) agar tidak tertukar.",
      "Pada soal Analogi, bongkar seluruh perubahan dari gambar ke-1 menjadi ke-2 (rotasi + pembalikan warna) sebelum menerapkannya ke gambar ke-3."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 13: Hukum Hapus Garis Kembar (XOR) pada Matriks 3x3 dan Jebakan Sudut Miring",
    "content": "Pada soal **matriks gambar $3 \\times 3$** (dibaca **\"matriks tiga kali tiga\"**, artinya tabel berisi $3$ baris dan $3$ kolom kotak gambar), aturan yang paling sering muncul adalah **hukum penghapusan garis kembar** atau dalam logika komputer disebut **XOR** (singkatan dari *Exclusive OR*, dibaca **\"aturan garis kembar saling menghapus\"**). Contoh penerapannya: *\"Jika satu ruas garis muncul di kotak kiri dan muncul lagi di kotak tengah pada posisi yang sama, maka garis kembar tersebut hilang di kotak kanan; sebaliknya, garis yang hanya muncul di salah satu kotak tetap bertahan di kotak kanan\"*.\n\nSelain matriks $3 \\times 3$, jebakan tersulit di soal ketidaksamaan gambar adalah **jebakan sudut miring dan bangun bersiku**. Pembuat soal sering memutar empat gambar ke arah miring ($45^\\circ, 135^\\circ, 225^\\circ, 315^\\circ$) dan membiarkan satu gambar tampil dalam posisi tegak atau mendatar. Secara psikologis, mata manusia cenderung menganggap gambar yang berdiri tegak sebagai gambar acuan yang benar, padahal gambar tegak tersebut justru hasil pencerminan!\n\nKarena itu, jangan pernah menilai kesamaan gambar berdasarkan posisi tegak atau miringnya. Terapkan selalu **teknik sumbu utama** atau **patokan sudut siku** yang sudah Anda pelajari di Bagian 7, bahkan ketika garisnya berada pada posisi miring $45^\\circ$.",
    "keyPoints": [
      "Kamus istilah & simbol: $3 \\times 3$ dibaca \"tiga kali tiga\" (tabel 3 baris dan 3 kolom); XOR adalah aturan di mana dua garis yang sama persis di kolom 1 dan 2 saling menghapus sehingga tidak muncul di kolom 3.",
      "Jebakan sudut miring: empat gambar dibuat miring ($45^\\circ, 135^\\circ, 225^\\circ, 315^\\circ$) agar terlihat asing, sementara satu gambar pencerminan sengaja dibuat berdiri tegak agar tampak wajar.",
      "Cara anti-jebakan: tetap tarik garis pandang dari pangkal menuju ujung bertitik (atau dari ujung batang panjang menuju sudut siku) dan periksa apakah elemen pendamping berada di sisi kiri atau kanan."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 14: Peta Rangkuman Strategi Cek Cepat 15 Detik",
    "headers": [
      "Tahap Audit (Waktu)",
      "Fokus Pemeriksaan",
      "Cara Kerja Singkat",
      "Ciri Opsi yang Berbeda (Jawaban)"
    ],
    "rows": [
      [
        "Fase 1: Audit Kuantitatif (0–3 Detik)",
        "Jumlah elemen, jumlah sisi (paritas), dan corak isian",
        "Hitung cepat titik/garis atau lihat corak warna tanpa memutar gambar di pikiran",
        "Jumlah titik berbeda, paritas sisi ganjil vs genap berbeda, atau corak isian (polos/arsiran/abu-abu) menyimpang"
      ],
      [
        "Fase 2: Relasi Internal & Sudut (3–8 Detik)",
        "Sudut antar-elemen, letak sudut/sisi, irisan, dan korelasi bersyarat",
        "Cek sudut antar-panah ($90^\\circ$ vs $180^\\circ$), titik di sudut vs sisi, di dalam vs luar irisan, serta aturan pasangan luar-dalam",
        "Sudut antar-elemen berubah, titik keluar dari daerah irisan/bergeser ke tengah sisi, atau melanggar aturan pasangan ciri"
      ],
      [
        "Fase 3: Uji Putaran vs Pencerminan (8–15 Detik)",
        "Sumbu utama, jalur belokan, urutan siklis, dan aliran putar (momen kopel)",
        "Gunakan teknik berjalan di sumbu (pangkal $\\to$ ujung), catat belokan kanan-kiri, atau telusuri urutan CW/CCW mengelilingi pusat",
        "Posisi kiri-kanan elemen tertukar, urutan belokan berbalik, atau arah aliran putar berlawanan (CW vs CCW)"
      ],
      [
        "Tahap Lanjutan & Anti-Jebakan",
        "Sudut miring ($45^\\circ$), bagan posisi, serial/analogi, dan matriks $3 \\times 3$ (XOR)",
        "Jangan tertipu gambar tegak vs miring; cek kiri-kanan menghadap pusat meja bundar; terapkan aturan bertingkat & hapus garis kembar",
        "Gambar tegak yang ternyata hasil cermin, pelanggaran arah pandang pusat meja, atau garis kembar gagal terhapus pada aturan XOR"
      ]
    ]
  }
],
  microDrills: [
    {
      id: 'TIU-F02-MD-01',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Paritas Jumlah Sisi Poligon (Ganjil vs Genap)',
      stem: 'Tentukan satu gambar yang memiliki pola berbeda dari keempat gambar lainnya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 54, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Segitiga memiliki 3 sisi (bilangan ganjil).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Segilima memiliki 5 sisi (bilangan ganjil).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar (Anomali). Persegi memiliki 4 sisi (bilangan genap), sedangkan keempat opsi lainnya bersisi ganjil (3 atau 5 sisi).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 54, rotation: 180, fill: 'none' }] }],
          },
          optionAnalysis: 'Segitiga terbalik tetap memiliki 3 sisi (bilangan ganjil).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Segilima yang diputar $90^\\circ$ tetap memiliki 5 sisi (bilangan ganjil).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung jumlah sisi poligon pada setiap opsi: A ($3$ sisi), B ($5$ sisi), C ($4$ sisi), D ($3$ sisi), dan E ($5$ sisi). Empat bangun bersisi **ganjil** ($3$ dan $5$), sedangkan hanya Opsi C (persegi) yang memiliki jumlah sisi **genap** ($4$ sisi).',
        fastTrick:
          'Langsung hitung sisi: $3, 5, 4, 3, 5$ — angka $4$ sendirian sebagai bilangan genap (Opsi C).',
        trapWarning:
          'Jangan memilih D atau E hanya karena posisinya diputar; rotasi tidak mengubah jumlah sisi poligon.',
      },
    },
    {
      id: 'TIU-F02-MD-02',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Konsistensi Jenis Arsiran Bangun',
      stem: 'Pilihlah satu gambar yang tidak sekelompok dengan empat gambar lainnya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, fill: 'striped' }] }],
          },
          optionAnalysis: 'Segitiga menggunakan isian garis arsir diagonal (`striped`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'striped' }] }],
          },
          optionAnalysis: 'Persegi menggunakan isian garis arsir diagonal (`striped`).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'striped' }] }],
          },
          optionAnalysis: 'Segienam menggunakan isian garis arsir diagonal (`striped`).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'striped' }] }],
          },
          optionAnalysis: 'Segilima menggunakan isian garis arsir diagonal (`striped`).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'diamond', x: 50, y: 50, size: 58, fill: 'gray' }] }],
          },
          optionAnalysis: 'Benar (Anomali). Belah ketupat diisi warna abu-abu solid (`gray`), sedangkan empat bangun lainnya berarsir garis miring.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Kelima opsi menampilkan jenis poligon yang berbeda-beda, sehingga pembeda bukan berasal dari jumlah sisi. Amati atribut isian (tekstur): A, B, C, dan D semuanya memiliki **arsiran garis miring (`striped`)**, sedangkan Opsi E diisi warna **abu-abu polos (`gray`)**.',
        fastTrick:
          'Saat semua bangun berbeda bentuk, langsung pindai kesamaan warna/arsirannya (Opsi E polos abu-abu sendiri).',
        trapWarning:
          'Jangan terkecoh menghitung jumlah sisi (3, 4, 6, 5, 4) karena dua bangun sama-sama memiliki 4 sisi (B dan E).',
      },
    },
    {
      id: 'TIU-F02-MD-03',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Rotasi Murni vs Refleksi Dasar (Panah + 1 Titik)',
      stem: 'Empat gambar berikut identik setelah diputar pada bidang datar. Manakah satu gambar yang berbeda?',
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
                    size: 56,
                    rotation: 0,
                    fill: 'none',
                    dots: [{ x: 24, y: 0, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah menghadap ke atas ($0^\\circ$); titik hitam berada di sisi kanan arah panah.',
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
                    size: 56,
                    rotation: 45,
                    fill: 'none',
                    dots: [{ x: 24, y: 0, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Hasil rotasi $45^\\circ$ CW dari A; titik hitam tetap di sisi kanan arah panah.',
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
                    size: 56,
                    rotation: 90,
                    fill: 'none',
                    dots: [{ x: 24, y: 0, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Hasil rotasi $90^\\circ$ CW dari A (menghadap kanan, titik di bawah = sisi kanan panah).',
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
                    size: 56,
                    rotation: 180,
                    flipX: true,
                    fill: 'none',
                    dots: [{ x: 24, y: 0, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Panah menghadap ke bawah ($180^\\circ$), namun titik hitam berada di sisi kanan layar—yang merupakan sisi KIRI dari arah hadap panah (hasil pencerminan).',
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
                    size: 56,
                    rotation: 270,
                    fill: 'none',
                    dots: [{ x: 24, y: 0, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Hasil rotasi $270^\\circ$ CW dari A (menghadap kiri, titik di atas = sisi kanan panah).',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Gunakan orientasi lokal relatif terhadap arah panah (ekor ke ujung lancip). Pada A, B, C, dan E, apabila kita menghadap searah ujung panah, titik hitam selalu berada di **sebelah kanan**. Pada D, panah menghadap ke bawah sehingga sebelah kanan arah panah seharusnya di sisi kiri layar; namun titik justru berada di sisi kanan layar (**sebelah kiri arah panah**), yang hanya bisa terjadi melalui refleksi.',
        fastTrick:
          'Putar gambar A sebesar $180^\\circ$: panah mengarah ke bawah dan titik kanan harus pindah ke kiri. Di D titiknya masih di kanan (Opsi D salah).',
        trapWarning:
          'Hati-hati pada B yang miring $45^\\circ$: kemiringan bukanlah anomali, melainkan rotasi sah.',
      },
    },
    {
      id: 'TIU-F02-MD-04',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Posisi Relatif Elemen (Di Dalam vs Di Luar)',
      stem: 'Tentukan satu gambar yang polanya berbeda dari keempat gambar lainnya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 58, size: 52, fill: 'none' },
                  { shape: 'circle', x: 50, y: 20, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Lingkaran hitam kecil berada di LUAR segilima, sedangkan pada empat opsi lainnya lingkaran hitam berada di DALAM bangun utama.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 58, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Lingkaran hitam kecil berada di dalam persegi.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 56, size: 64, fill: 'none' },
                  { shape: 'circle', x: 50, y: 60, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Lingkaran hitam kecil berada di dalam segitiga.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 58, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Lingkaran hitam kecil berada di dalam segienam.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Lingkaran hitam kecil berada di dalam belah ketupat.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Periksa relasi keterlingkupan (*containment*) antara bangun utama putih dan lingkaran hitam kecil: pada opsi B, C, D, dan E, lingkaran hitam berada **di dalam** area poligon utama, sedangkan pada opsi A lingkaran hitam berada **di luar** puncak segilima.',
        fastTrick:
          'Cek posisi titik/lingkaran hitam: B, C, D, E terkurung di dalam; hanya A yang lepas di luar.',
        trapWarning:
          'Jangan terkecoh dengan variasi bentuk poligon luar (3, 4, 5, 6 sisi), fokuslah pada hubungan posisi elemen.',
      },
    },
    {
      id: 'TIU-F02-MD-05',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kesesuaian Sumbu Arah (Ortogonal vs Diagonal)',
      stem: 'Manakah gambar yang arah orientasinya berbeda pola dari empat gambar lainnya?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 0, fill: 'solid' }] }],
          },
          optionAnalysis: 'Panah mengarah lurus vertikal ke atas ($0^\\circ$, kelipatan $90^\\circ$).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 45, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar (Anomali). Panah menunjuk arah miring diagonal ($45^\\circ$), sedangkan empat panah lainnya sejajar sumbu tegak atau mendatar (kelipatan $90^\\circ$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 90, fill: 'solid' }] }],
          },
          optionAnalysis: 'Panah mengarah lurus horizontal ke kanan ($90^\\circ$, kelipatan $90^\\circ$).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 180, fill: 'solid' }] }],
          },
          optionAnalysis: 'Panah mengarah lurus vertikal ke bawah ($180^\\circ$, kelipatan $90^\\circ$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 270, fill: 'solid' }] }],
          },
          optionAnalysis: 'Panah mengarah lurus horizontal ke kiri ($270^\\circ$, kelipatan $90^\\circ$).',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Empat panah (A, C, D, E) memiliki sudut orientasi kelipatan $90^\\circ$ ($0^\\circ, 90^\\circ, 180^\\circ, 270^\\circ$), yakni sejajar sumbu koordinat vertikal atau horizontal (ortogonal). Hanya Opsi B yang berorientasi miring $45^\\circ$ (diagonal).',
        fastTrick:
          'Empat panah menunjuk 4 arah mata angin utama (atas, kanan, bawah, kiri); B sendirian miring.',
        trapWarning:
          'Soal ini membedakan sudut sumbu utama vs diagonal pada bangun tunggal simetris, bukan refleksi kiri-kanan.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-F02-HOTS-01',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kiralitas Rotasi vs Refleksi (Panah + 2 Titik Berbeda Warna)',
      stem: 'Empat dari lima gambar di bawah ini merupakan hasil rotasi dari satu gambar yang sama. Tentukan satu gambar yang merupakan hasil pencerminan (berbeda):',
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
                    size: 56,
                    rotation: 45,
                    fill: 'none',
                    dots: [
                      { x: 24, y: -8, filled: true },
                      { x: -24, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $45^\\circ$ CW: titik hitam di kanan depan panah, titik putih di kiri belakang panah.',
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
                    size: 56,
                    rotation: 135,
                    fill: 'none',
                    dots: [
                      { x: 24, y: -8, filled: true },
                      { x: -24, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $135^\\circ$ CW: titik hitam tetap di kanan depan panah, titik putih di kiri belakang.',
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
                    size: 56,
                    rotation: 225,
                    flipX: true,
                    fill: 'none',
                    dots: [
                      { x: 24, y: -8, filled: true },
                      { x: -24, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Akibat refleksi, posisi titik hitam dan putih bertukar sisi: titik hitam pindah ke KIRI depan panah dan titik putih ke KANAN belakang panah.',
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
                    size: 56,
                    rotation: 315,
                    fill: 'none',
                    dots: [
                      { x: 24, y: -8, filled: true },
                      { x: -24, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $315^\\circ$ CW ($45^\\circ$ CCW): titik hitam di kanan depan, titik putih di kiri belakang.',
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
                    size: 56,
                    rotation: 180,
                    fill: 'none',
                    dots: [
                      { x: 24, y: -8, filled: true },
                      { x: -24, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $180^\\circ$: panah ke bawah, titik hitam di sisi kiri layar (= kanan arah panah), titik putih di sisi kanan layar (= kiri arah panah).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Tetapkan vektor acuan dari ekor menuju ujung kepala panah. Pada transformasi rotasi murni $R(\\theta)$ (opsi A, B, D, E), **titik hitam selalu berada di sebelah kanan depan panah** dan **titik putih selalu di sebelah kiri belakang panah**. Pada Opsi C (panah menunjuk kiri bawah $225^\\circ$), posisi kedua titik terbalik: titik hitam justru berada di sebelah kiri arah hadap panah (bawah-kanan layar) dan titik putih di sebelah kanan arah hadap panah (atas-kiri layar).',
        fastTrick:
          'Cukup lacak 1 titik saja (misal titik hitam): pada A, B, D, E titik hitam selalu di sisi kanan arah panah; di C pindah ke kiri.',
        trapWarning:
          'Opsi E ($180^\\circ$) sering dipilih secara keliru karena titik hitamnya di kiri layar, padahal jika Anda menghadap ke bawah searah panah, sisi kiri layar adalah sebelah kanan Anda!',
      },
    },
    {
      id: 'TIU-F02-HOTS-02',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Invarian Kuantitatif: Jumlah Sisi = Jumlah Titik Dalam',
      stem: 'Tentukan satu gambar yang tidak memenuhi aturan hubungan internal seperti keempat gambar lainnya:',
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
                    shape: 'triangle',
                    x: 50,
                    y: 50,
                    size: 66,
                    fill: 'none',
                    dots: [
                      { x: 0, y: -7, filled: true },
                      { x: -8, y: 7, filled: true },
                      { x: 8, y: 7, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Segitiga ($3$ sisi) berisi tepat $3$ titik hitam ($n_{\\text{sisi}} = n_{\\text{titik}} = 3$).',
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
                    size: 56,
                    fill: 'none',
                    dots: [
                      { x: -10, y: -10, filled: true },
                      { x: 10, y: -10, filled: true },
                      { x: -10, y: 10, filled: true },
                      { x: 10, y: 10, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Persegi ($4$ sisi) berisi tepat $4$ titik hitam ($n_{\\text{sisi}} = n_{\\text{titik}} = 4$).',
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
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    fill: 'none',
                    dots: [
                      { x: 0, y: -14, filled: true },
                      { x: 13.3, y: -4.3, filled: true },
                      { x: 8.2, y: 11.3, filled: true },
                      { x: -8.2, y: 11.3, filled: true },
                      { x: -13.3, y: -4.3, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Segilima ($5$ sisi) berisi tepat $5$ titik hitam ($n_{\\text{sisi}} = n_{\\text{titik}} = 5$).',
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
                    shape: 'hexagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    fill: 'none',
                    dots: [
                      { x: 0, y: -14, filled: true },
                      { x: 13.3, y: -4.3, filled: true },
                      { x: 8.2, y: 11.3, filled: true },
                      { x: -8.2, y: 11.3, filled: true },
                      { x: -13.3, y: -4.3, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Segienam memiliki $6$ sisi, tetapi hanya berisi $5$ titik hitam ($6 \\ne 5$).',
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
                    shape: 'diamond',
                    x: 50,
                    y: 50,
                    size: 68,
                    fill: 'none',
                    dots: [
                      { x: 0, y: -14, filled: true },
                      { x: 10, y: 0, filled: true },
                      { x: 0, y: 14, filled: true },
                      { x: -10, y: 0, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Belah ketupat ($4$ sisi) berisi tepat $4$ titik hitam ($n_{\\text{sisi}} = n_{\\text{titik}} = 4$).',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Invarian yang berlaku pada A, B, C, dan E adalah persamaan jumlah sisi poligon luar dengan jumlah titik di dalamnya: $n_{\\text{sisi}} = n_{\\text{titik}}$ ($3=3$, $4=4$, $5=5$, $4=4$). Pada Opsi D, poligon luar adalah segienam ($6$ sisi) namun titik di dalamnya hanya berjumlah $5$ sehingga $n_{\\text{sisi}} \\ne n_{\\text{titik}}$.',
        fastTrick:
          'Bandingkan jumlah sisi dan jumlah titik tiap kotak: A(3:3), B(4:4), C(5:5), D(6:5!), E(4:4).',
        trapWarning:
          'Opsi B dan E sama-sama bersisi 4, sehingga pembeda bukanlah bentuk belah ketupat vs persegi, melainkan ketidakcocokan $6$ vs $5$ pada D.',
      },
    },
    {
      id: 'TIU-F02-HOTS-03',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kiralitas Konfigurasi L-Shape 3 Elemen',
      stem: 'Empat dari lima susunan bangun membentuk sudut siku-siku berikut merupakan hasil rotasi satu sama lain. Manakah satu susunan yang berbeda?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 36, y: 64, size: 20, fill: 'none' },
                  { shape: 'circle', x: 36, y: 36, size: 20, fill: 'solid' },
                  { shape: 'star', x: 64, y: 64, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Dari sudut siku-siku (persegi) menghadap ke lingkaran hitam (atas), bintang berada di sebelah KANAN.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 36, y: 36, size: 20, fill: 'none' },
                  { shape: 'circle', x: 64, y: 36, size: 20, fill: 'solid' },
                  { shape: 'star', x: 36, y: 64, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $90^\\circ$ CW dari A: menghadap dari persegi ke lingkaran (kanan), bintang berada di bawah (sebelah KANAN).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 64, y: 36, size: 20, fill: 'none' },
                  { shape: 'circle', x: 64, y: 64, size: 20, fill: 'solid' },
                  { shape: 'star', x: 36, y: 36, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $180^\\circ$ dari A: menghadap dari persegi ke lingkaran (bawah), bintang berada di kiri layar (sebelah KANAN).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 64, y: 64, size: 20, fill: 'none' },
                  { shape: 'circle', x: 36, y: 64, size: 20, fill: 'solid' },
                  { shape: 'star', x: 64, y: 36, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $270^\\circ$ CW dari A: menghadap dari persegi ke lingkaran (kiri), bintang berada di atas (sebelah KANAN).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 64, y: 64, size: 20, fill: 'none' },
                  { shape: 'circle', x: 64, y: 36, size: 20, fill: 'solid' },
                  { shape: 'star', x: 36, y: 64, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Merupakan hasil pencerminan horizontal dari A: menghadap dari persegi ke lingkaran (atas), bintang berpindah ke sebelah KIRI.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Ambil persegi putih sebagai titik sudut siku-siku $O$, lalu tarik garis pandang dari $O$ menuju lingkaran hitam. Pada A, B, C, dan D, bintang selalu terletak membentuk sudut $+90^\\circ$ searah jarum jam (**di sebelah kanan** garis pandang $O \\to \\bullet$). Pada Opsi E, dari persegi (kanan bawah) menghadap ke lingkaran (kanan atas), bintang berada di kiri bawah—yakni $-90^\\circ$ (**di sebelah kiri** garis pandang), hasil pencerminan.',
        fastTrick:
          'Bandingkan A dan E secara langsung: di A lingkaran di atas & bintang di kanan; di E lingkaran tetap di atas tetapi bintang pindah ke kiri!',
        trapWarning:
          'Jangan hanya melihat letak persegi di pojok kanan bawah (D dan E sama-sama punya persegi di kanan bawah), cek urutan lengan lingkaran dan bintangnya.',
      },
    },
    {
      id: 'TIU-F02-HOTS-04',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Relasi Sudut Antar Dua Panah ($90^\\circ$ vs $180^\\circ$)',
      stem: 'Perhatikan sudut relatif antara kedua panah di setiap panel. Manakah satu panel yang berbeda pola?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 32, y: 50, size: 36, rotation: 45, fill: 'none' },
                  { shape: 'arrow', x: 68, y: 50, size: 36, rotation: 225, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Panah pertama mengarah $45^\\circ$ dan panah kedua $225^\\circ$; selisih sudutnya $180^\\circ$ (sejajar berlawanan arah), bukan $90^\\circ$ tegak lurus.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 32, y: 50, size: 36, rotation: 0, fill: 'none' },
                  { shape: 'arrow', x: 68, y: 50, size: 36, rotation: 90, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah $0^\\circ$ dan $90^\\circ$ membentuk sudut tepat $90^\\circ$ (tegak lurus).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 32, y: 50, size: 36, rotation: 45, fill: 'none' },
                  { shape: 'arrow', x: 68, y: 50, size: 36, rotation: 135, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah $45^\\circ$ dan $135^\\circ$ membentuk selisih sudut $90^\\circ$ (tegak lurus).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 32, size: 36, rotation: 90, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 68, size: 36, rotation: 180, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah $90^\\circ$ dan $180^\\circ$ membentuk sudut tepat $90^\\circ$ (tegak lurus).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 32, y: 50, size: 36, rotation: 180, fill: 'none' },
                  { shape: 'arrow', x: 68, y: 50, size: 36, rotation: 270, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah $180^\\circ$ dan $270^\\circ$ membentuk sudut tepat $90^\\circ$ (tegak lurus).',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Hitung selisih sudut $|\\theta_2 - \\theta_1|$ antara dua panah pada masing-masing panel:\n- A: $|225^\\circ - 45^\\circ| = 180^\\circ$ (sejajar berlawanan arah)\n- B: $|90^\\circ - 0^\\circ| = 90^\\circ$\n- C: $|135^\\circ - 45^\\circ| = 90^\\circ$\n- D: $|180^\\circ - 90^\\circ| = 90^\\circ$\n- E: $|270^\\circ - 180^\\circ| = 90^\\circ$\nEmpat opsi mempertahankan hubungan tegak lurus ($90^\\circ$), hanya Opsi A yang berlawanan lurus ($180^\\circ$).',
        fastTrick:
          'Cek ketegaklurusan antar dua panah: B, C, D, E semuanya membentuk sudut siku-siku $90^\\circ$; A sejajar bertolak belakang.',
        trapWarning:
          'Jangan memilih D karena susunan panahnya vertikal (atas-bawah) atau C karena panahnya miring $45^\\circ$; sudut antar-panahnya tetap $90^\\circ$.',
      },
    },
    {
      id: 'TIU-F02-HOTS-05',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kontras Warna Pasangan Bangun (Berlawanan vs Sama)',
      stem: 'Tentukan satu panel yang melanggar konsistensi warna pasangan bangun seperti pada empat panel lainnya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 32, y: 50, size: 28, fill: 'none' },
                  { shape: 'triangle', x: 68, y: 50, size: 32, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Kedua bangun sama-sama berwarna putih (`none`), sedangkan empat panel lainnya selalu memasangkan satu bangun hitam (`solid`) dan satu bangun putih (`none`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 32, y: 50, size: 30, fill: 'solid' },
                  { shape: 'square', x: 68, y: 50, size: 28, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Satu bangun hitam dan satu bangun putih (warna kontras/berlawanan).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 32, size: 32, fill: 'none' },
                  { shape: 'diamond', x: 50, y: 68, size: 32, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Satu bangun putih dan satu bangun hitam (warna kontras/berlawanan).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 32, y: 50, size: 30, fill: 'solid' },
                  { shape: 'hexagon', x: 68, y: 50, size: 30, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Satu bangun hitam dan satu bangun putih (warna kontras/berlawanan).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 32, size: 30, fill: 'none' },
                  { shape: 'circle', x: 50, y: 68, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Satu bangun putih dan satu bangun hitam (warna kontras/berlawanan).',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Amati pasangan warna pada tiap panel: B (hitam–putih), C (putih–hitam), D (hitam–putih), dan E (putih–hitam). Keempatnya mematuhi invarian **paritas warna berlawanan** (1 `solid` + 1 `none`). Hanya Opsi A yang memiliki dua bangun dengan warna identik (sama-sama putih `none`).',
        fastTrick:
          'Hitung bangun hitam di tiap kotak: B(1), C(1), D(1), E(1), sedangkan A(0).',
        trapWarning:
          'Variasi susunan horizontal (A, B, D) vs vertikal (C, E) sengaja dibuat sebagai pengecoh agar perhatian teralihkan dari warna.',
      },
    },
    {
      id: 'TIU-F02-HOTS-06',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Urutan Siklis 3 Bentuk Mengelilingi Pusat (CW vs CCW)',
      stem: 'Amati urutan melingkar ketiga bangun (lingkaran, persegi, segitiga) pada tiap panel. Manakah satu panel yang urutannya terbalik?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 26, size: 20, fill: 'none' },
                  { shape: 'square', x: 71, y: 62, size: 19, fill: 'none' },
                  { shape: 'triangle', x: 29, y: 62, size: 21, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Mengikuti arah jarum jam (CW): Lingkaran (atas) $\\to$ Persegi (kanan bawah) $\\to$ Segitiga (kiri bawah).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 62, y: 29, size: 20, fill: 'none' },
                  { shape: 'triangle', x: 62, y: 71, size: 21, fill: 'none' },
                  { shape: 'square', x: 26, y: 50, size: 19, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Jika ditelusuri searah jarum jam (CW) dari Lingkaran (kanan atas) akan bertemu Segitiga (kanan bawah) lalu Persegi (kiri)—urutannya berlawanan arah jarum jam (CCW)!',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 74, y: 50, size: 20, fill: 'none' },
                  { shape: 'square', x: 38, y: 71, size: 19, fill: 'none' },
                  { shape: 'triangle', x: 38, y: 29, size: 21, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Mengikuti arah jarum jam (CW): Lingkaran (kanan) $\\to$ Persegi (kiri bawah) $\\to$ Segitiga (kiri atas).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 74, size: 20, fill: 'none' },
                  { shape: 'square', x: 29, y: 38, size: 19, fill: 'none' },
                  { shape: 'triangle', x: 71, y: 38, size: 21, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Mengikuti arah jarum jam (CW): Lingkaran (bawah) $\\to$ Persegi (kiri atas) $\\to$ Segitiga (kanan atas).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 26, y: 50, size: 20, fill: 'none' },
                  { shape: 'square', x: 62, y: 29, size: 19, fill: 'none' },
                  { shape: 'triangle', x: 62, y: 71, size: 21, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Mengikuti arah jarum jam (CW): Lingkaran (kiri) $\\to$ Persegi (kanan atas) $\\to$ Segitiga (kanan bawah).',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pada empat opsi (A, C, D, E), penelusuran melingkar **searah jarum jam (CW)** selalu menghasilkan siklus tetap: **Lingkaran $\\to$ Persegi $\\to$ Segitiga**. Pada Opsi B, penelusuran searah jarum jam menghasilkan **Lingkaran $\\to$ Segitiga $\\to$ Persegi**, yang merupakan siklus terbalik (CCW untuk Lingkaran $\\to$ Persegi $\\to$ Segitiga).',
        fastTrick:
          'Tunjuk Lingkaran lalu geser searah jarum jam ke bangun berikutnya: di A, C, D, E bangun berikutnya selalu Persegi; hanya di B bangun berikutnya adalah Segitiga.',
        trapWarning:
          'Bentuk segitiga tidak ikut diputar sebagai penanda, fokuslah pada posisi relatif ketiga bangun mengelilingi titik pusat.',
      },
    },
    {
      id: 'TIU-F02-HOTS-07',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Selisih Jumlah Sisi Bangun Luar dan Dalam ($n_{\\text{luar}} - n_{\\text{dalam}} = 1$)',
      stem: 'Tentukan satu gambar yang hubungan jumlah sisi bangun luar dan bangun dalamnya berbeda dari keempat lainnya:',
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
                  { shape: 'triangle', x: 50, y: 52, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Bangun luar $4$ sisi (persegi), bangun dalam $3$ sisi (segitiga): selisih $4 - 3 = 1$.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 72, fill: 'none' },
                  { shape: 'square', x: 50, y: 52, size: 28, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Bangun luar $5$ sisi (segilima), bangun dalam $4$ sisi (persegi): selisih $5 - 4 = 1$.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 72, fill: 'none' },
                  { shape: 'pentagon', x: 50, y: 52, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Bangun luar $6$ sisi (segienam), bangun dalam $5$ sisi (segilima): selisih $6 - 5 = 1$.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 50, size: 74, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 52, size: 28, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Bangun luar $4$ sisi (belah ketupat), bangun dalam $3$ sisi (segitiga): selisih $4 - 3 = 1$.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 72, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 52, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Bangun luar $6$ sisi (segienam) dan bangun dalam $3$ sisi (segitiga), sehingga selisihnya $6 - 3 = 3 \\ne 1$.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Nyatakan jumlah sisi bangun luar sebagai $n_{\\text{luar}}$ dan bangun dalam sebagai $n_{\\text{dalam}}$. Pada A ($4-3=1$), B ($5-4=1$), C ($6-5=1$), dan D ($4-3=1$), berlaku aturan konstan $n_{\\text{luar}} - n_{\\text{dalam}} = 1$. Pada Opsi E, $n_{\\text{luar}} = 6$ dan $n_{\\text{dalam}} = 3$, sehingga selisihnya adalah $3$.',
        fastTrick:
          'Ubah tiap gambar jadi pasangan angka $(n_{\\text{luar}}, n_{\\text{dalam}})$: A(4,3), B(5,4), C(6,5), D(4,3), E(6,3). Langsung terlihat E meloncat 3 sisi.',
        trapWarning:
          'Semua bangun luar putih dan semua bangun dalam hitam—jangan tertipu mencari perbedaan warna.',
      },
    },
    {
      id: 'TIU-F02-HOTS-08',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Posisi Penanda pada Segilima (Titik Sudut vs Sisi Datar)',
      stem: 'Perhatikan posisi titik hitam di dalam segilima beraturan pada setiap opsi. Manakah satu gambar yang berbeda?',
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
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    rotation: 0,
                    fill: 'none',
                    dots: [{ x: 0, y: -21, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam terletak tepat menghadap sudut lancip puncak atas segilima.',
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
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    rotation: 90,
                    fill: 'none',
                    dots: [{ x: 0, y: -21, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Segilima diputar $90^\\circ$ CW; titik hitam tetap menempel di sudut lancip (kanan).',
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
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    rotation: 135,
                    fill: 'none',
                    dots: [{ x: 0, y: 17, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Titik hitam bergeser menghadap bagian tengah SISI DATAR (kiri atas), bukan di dalam sudut lancip.',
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
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    rotation: 225,
                    fill: 'none',
                    dots: [{ x: 0, y: -21, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Segilima diputar $225^\\circ$ CW; titik hitam tetap menempel di sudut lancip (kiri bawah).',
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
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    rotation: 315,
                    fill: 'none',
                    dots: [{ x: 0, y: -21, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Segilima diputar $315^\\circ$ CW; titik hitam tetap menempel di sudut lancip (kiri atas).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada poligon beraturan dengan jumlah sisi ganjil (segilima), setiap sudut lancip berhadapan langsung dengan sisi datar di seberangnya. Pada A, B, D, dan E, titik hitam berada tepat di dekat **titik sudut puncak**. Pada Opsi C, meski segilima hanya tampak miring $135^\\circ$, titik hitam justru berpindah ke seberang sudut, yakni menempel pada **sisi datar**.',
        fastTrick:
          'Cek apakah titik menempel pada sudut lancip atau garis datar: A, B, D, E di sudut; C di garis datar.',
        trapWarning:
          'Orientasi C, D, E sama-sama miring kelipatan $45^\\circ$, sehingga melihat arah miring tidak cukup—periksa bagian segilima mana yang disentuh titik.',
      },
    },
    {
      id: 'TIU-F02-HOTS-09',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Konservasi Selisih Titik Hitam dan Putih ($n_{\\text{hitam}} - n_{\\text{putih}} = 2$)',
      stem: 'Amati komposisi titik hitam dan titik putih di dalam masing-masing bangun. Manakah satu panel yang berbeda?',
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
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    fill: 'none',
                    dots: [
                      { x: 0, y: -14, filled: true },
                      { x: 13, y: -3, filled: true },
                      { x: -13, y: -3, filled: true },
                      { x: -8, y: 12, filled: false },
                      { x: 8, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Terdapat $3$ titik hitam dan $2$ titik putih sehingga selisihnya $3 - 2 = 1$, berbeda dari keempat panel lainnya yang memiliki selisih $2$.',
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
                    size: 60,
                    fill: 'none',
                    dots: [
                      { x: -10, y: 0, filled: true },
                      { x: 10, y: 0, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Terdapat $2$ titik hitam dan $0$ titik putih ($2 - 0 = 2$).',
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
                    size: 64,
                    fill: 'none',
                    dots: [
                      { x: -12, y: -8, filled: true },
                      { x: 12, y: -8, filled: true },
                      { x: -12, y: 10, filled: true },
                      { x: 12, y: 10, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Terdapat $3$ titik hitam dan $1$ titik putih ($3 - 1 = 2$).',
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
                    shape: 'hexagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -10, filled: true },
                      { x: 0, y: -10, filled: true },
                      { x: 14, y: -10, filled: true },
                      { x: -14, y: 10, filled: true },
                      { x: 0, y: 10, filled: false },
                      { x: 14, y: 10, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Terdapat $4$ titik hitam dan $2$ titik putih ($4 - 2 = 2$).',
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
                    rotation: 45,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -12, filled: true },
                      { x: 0, y: -12, filled: true },
                      { x: 14, y: -12, filled: true },
                      { x: -14, y: 0, filled: true },
                      { x: 14, y: 0, filled: true },
                      { x: -14, y: 12, filled: false },
                      { x: 0, y: 12, filled: false },
                      { x: 14, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Terdapat $5$ titik hitam dan $3$ titik putih ($5 - 3 = 2$).',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Hitung selisih $n_{\\text{hitam}} - n_{\\text{putih}}$ pada tiap opsi:\n- A: $3 - 2 = 1$\n- B: $2 - 0 = 2$\n- C: $3 - 1 = 2$\n- D: $4 - 2 = 2$\n- E: $5 - 3 = 2$\nEmpat opsi memiliki invarian jumlah titik hitam **selalu lebih banyak $2$ buah** daripada titik putih (dan sekaligus berjumlah total genap), sedangkan pada Opsi A selisihnya hanya $1$.',
        fastTrick:
          'Cek selisih hitam minus putih (atau paritas total titik: B=2, C=4, D=6, E=8 semuanya genap, hanya A=5 ganjil!).',
        trapWarning:
          'Jangan terkecoh melihat jumlah titik hitam = 3 pada A dan C—selalu hitung pula jumlah titik putihnya.',
      },
    },
    {
      id: 'TIU-F02-HOTS-10',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Topologi Sudut Persegi (Diagonal Berseberangan vs Sisi Bersebelahan)',
      stem: 'Perhatikan letak dua titik (satu hitam dan satu putih) di sudut-sudut persegi pada tiap opsi. Manakah satu gambar yang berbeda?',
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
                    size: 62,
                    rotation: 0,
                    fill: 'none',
                    dots: [
                      { x: -18, y: -18, filled: true },
                      { x: 18, y: 18, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam (kiri atas) dan titik putih (kanan bawah) berada pada sudut yang berseberangan diagonal.',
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
                    size: 62,
                    rotation: 0,
                    fill: 'none',
                    dots: [
                      { x: 18, y: -18, filled: true },
                      { x: -18, y: 18, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam (kanan atas) dan titik putih (kiri bawah) berada pada sudut yang berseberangan diagonal.',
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
                    size: 56,
                    rotation: 45,
                    fill: 'none',
                    dots: [
                      { x: -16, y: -16, filled: true },
                      { x: 16, y: 16, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Persegi miring $45^\\circ$; titik hitam (sudut atas) dan titik putih (sudut bawah) tetap berseberangan diagonal.',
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
                    size: 62,
                    rotation: 0,
                    fill: 'none',
                    dots: [
                      { x: -18, y: -18, filled: true },
                      { x: 18, y: -18, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Titik hitam (kiri atas) dan titik putih (kanan atas) berada pada dua sudut yang BERSEBELAHAN pada satu sisi atas, bukan berseberangan diagonal.',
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
                    rotation: 45,
                    fill: 'none',
                    dots: [
                      { x: 16, y: -16, filled: true },
                      { x: -16, y: 16, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Persegi miring $45^\\circ$; titik hitam (sudut kanan) dan titik putih (sudut kiri) tetap berseberangan diagonal.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Pada sebuah persegi terdapat 4 sudut. Dua sudut dapat memiliki hubungan **berseberangan diagonal** (terpisah 2 sisi) atau **bersebelahan** (terhubung langsung oleh 1 sisi). Pada opsi A, B, C, dan E, titik hitam dan putih selalu menempati dua sudut yang berseberangan diagonal melewati pusat persegi. Hanya pada Opsi D kedua titik berada di sisi atas yang sama (bersebelahan).',
        fastTrick:
          'Tarik garis lurus menghubungkan titik hitam ke putih: pada A, B, C, E garisnya membelah titik pusat persegi; pada D garisnya mendatar di tepi atas.',
        trapWarning:
          'Opsi C dan E memutar persegi $45^\\circ$ sehingga tampak seperti belah ketupat—itu hanyalah pengecoh rotasi.',
      },
    },
    {
      id: 'TIU-F02-HOTS-11',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Momen Kopel Dua Panah (Putaran CW vs CCW)',
      stem: 'Amati arah aliran putaran yang dibentuk oleh pasangan dua panah pada setiap panel. Manakah satu gambar yang berbeda arah putarnya?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 30, y: 50, size: 36, rotation: 0, fill: 'none' },
                  { shape: 'arrow', x: 70, y: 50, size: 36, rotation: 180, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah kiri ke atas, panah kanan ke bawah: bersama-sama membentuk aliran putar searah jarum jam (CW).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 30, size: 36, rotation: 270, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 70, size: 36, rotation: 90, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Panah atas mengarah ke KIRI dan panah bawah mengarah ke KANAN, sehingga membentuk aliran putar BERLAWANAN arah jarum jam (CCW).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 36, y: 36, size: 36, rotation: 45, fill: 'none' },
                  { shape: 'arrow', x: 64, y: 64, size: 36, rotation: 225, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah kiri-atas ke kanan-atas ($45^\\circ$), panah kanan-bawah ke kiri-bawah ($225^\\circ$): membentuk aliran putar CW.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 64, y: 36, size: 36, rotation: 135, fill: 'none' },
                  { shape: 'arrow', x: 36, y: 64, size: 36, rotation: 315, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah kanan-atas ke kanan-bawah ($135^\\circ$), panah kiri-bawah ke kiri-atas ($315^\\circ$): membentuk aliran putar CW.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 30, size: 36, rotation: 90, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 70, size: 36, rotation: 270, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah atas ke kanan ($90^\\circ$), panah bawah ke kiri ($270^\\circ$): membentuk aliran putar CW.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pasangan dua vektor berlawanan arah yang tidak segaris membentuk **momen kopel** dengan arah rotasi tetap (CW atau CCW) yang invarian terhadap rotasi 2D. Pada A, C, D, dan E, kedua panah berputar mengelilingi pusat panel **searah jarum jam (CW)**. Pada Opsi B (panah atas ke kiri, panah bawah ke kanan), kopel tersebut memutar pusat panel **berlawanan arah jarum jam (CCW)**.',
        fastTrick:
          'Bayangkan kedua panah sedang memutar roda kemudi di tengah kotak: A, C, D, E memutar setir ke kanan (CW), sedangkan B memutar setir ke kiri (CCW).',
        trapWarning:
          'Opsi B dan E sama-sama berpasangan secara horizontal (atas-bawah), sehingga Anda wajib memeriksa arah panahnya (jangan tertukar!).',
      },
    },
    {
      id: 'TIU-F02-HOTS-12',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Korelasi Paritas Sisi & Warna (Ganjil-Hitam vs Genap-Putih)',
      stem: 'Tentukan satu bangun yang melanggar aturan hubungan antara jumlah sisi dan warnanya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 58, rotation: 0, fill: 'solid' }] }],
          },
          optionAnalysis: 'Segitiga ($3$ sisi = ganjil) berwarna hitam (`solid`) — sesuai aturan.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 52, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Persegi ($4$ sisi = genap) berwarna putih (`none`) — sesuai aturan.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'diamond', x: 50, y: 50, size: 60, rotation: 0, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar (Anomali). Belah ketupat memiliki $4$ sisi (genap), seharusnya berwarna putih (`none`), tetapi di sini berwarna hitam (`solid`).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 58, rotation: 180, fill: 'solid' }] }],
          },
          optionAnalysis: 'Segilima ($5$ sisi = ganjil) berwarna hitam (`solid`) — sesuai aturan.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 58, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Segienam ($6$ sisi = genap) berwarna putih (`none`) — sesuai aturan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada soal berkorelasi ganda (*dual-attribute*), satu parameter saja (jumlah sisi atau warna saja) tidak cukup memisahkan anomali: terdapat 3 bangun hitam (A, C, D) dan 2 bangun putih (B, E), serta 2 bangun ganjil dan 3 bangun genap. Hubungan yang dipenuhi 4 opsi adalah fungsi paritas: **sisi ganjil $\\to$ hitam (`solid`)** dan **sisi genap $\\to$ putih (`none`)**. Belah ketupat (C) bersisi $4$ (genap) tetapi berwarna hitam sehingga melanggar aturan.',
        fastTrick:
          'Pasangkan (Sisi, Warna): A(3, Hitam), B(4, Putih), C(4, Hitam!), D(5, Hitam), E(6, Putih). Terlihat C bertabrakan dengan B.',
        trapWarning:
          'Jangan langsung memilih B atau E hanya karena keduanya berwarna putih (minoritas 2 vs 3); soal HOTS sering mengunci aturan korelasi ganda.',
      },
    },
    {
      id: 'TIU-F02-HOTS-13',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Topologi Irisan Dua Bangun (Dalam Irisan vs Luar Irisan)',
      stem: 'Perhatikan posisi titik hitam kecil terhadap dua bangun yang saling berpotongan. Manakah satu panel yang berbeda?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 38, y: 50, size: 46, fill: 'none' },
                  { shape: 'square', x: 62, y: 50, size: 44, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam berada tepat di dalam daerah irisan lingkaran dan persegi.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 38, y: 50, size: 52, fill: 'none' },
                  { shape: 'circle', x: 62, y: 50, size: 46, fill: 'none' },
                  { shape: 'circle', x: 28, y: 50, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Titik hitam berada hanya di dalam belah ketupat (sebelah kiri), di LUAR daerah irisan dengan lingkaran.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 38, size: 46, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 64, size: 52, fill: 'none' },
                  { shape: 'circle', x: 50, y: 52, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam berada tepat di dalam daerah irisan lingkaran dan segitiga.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 38, y: 38, size: 42, fill: 'none' },
                  { shape: 'square', x: 62, y: 62, size: 42, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam berada tepat di dalam daerah irisan kedua persegi.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 38, size: 46, fill: 'none' },
                  { shape: 'circle', x: 50, y: 62, size: 46, fill: 'none' },
                  { shape: 'circle', x: 50, y: 49, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam berada tepat di dalam daerah irisan segienam dan lingkaran.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Dalam topologi diagram dua himpunan $A$ dan $B$, titik hitam pada A, C, D, dan E menempati wilayah irisan $A \\cap B$ (berada di dalam kedua bangun sekaligus). Pada Opsi B, titik hitam hanya menempati wilayah $A \\setminus B$ (di dalam belah ketupat saja, tidak masuk ke dalam lingkaran).',
        fastTrick:
          'Cek keanggotaan titik: di A, C, D, E titik dikurung oleh 2 garis bangun sekaligus; di B hanya dikurung oleh belah ketupat.',
        trapWarning:
          'Pada B, garis tepi kiri lingkaran melintas tepat di sebelah kanan titik, jangan sekilas mengira titik tersebut di tengah-tengah.',
      },
    },
    {
      id: 'TIU-F02-HOTS-14',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Orientasi Relatif Elemen Dalam terhadap Puncak Bangun Luar',
      stem: 'Perhatikan arah panah hitam di dalam segitiga putih pada tiap opsi. Manakah satu gambar yang berbeda?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 50, size: 74, rotation: 0, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 26, rotation: 0, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Segitiga menunjuk ke atas ($0^\\circ$) dan panah di dalamnya ikut menunjuk ke puncak segitiga ($0^\\circ$).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 50, size: 74, rotation: 90, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 26, rotation: 90, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Segitiga menunjuk ke kanan ($90^\\circ$) dan panah di dalamnya ikut menunjuk ke puncak segitiga ($90^\\circ$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 50, size: 74, rotation: 180, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 26, rotation: 180, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Segitiga menunjuk ke bawah ($180^\\circ$) dan panah di dalamnya ikut menunjuk ke puncak segitiga ($180^\\circ$).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 50, size: 74, rotation: 270, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 26, rotation: 270, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Segitiga menunjuk ke kiri ($270^\\circ$) dan panah di dalamnya ikut menunjuk ke puncak segitiga ($270^\\circ$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 50, size: 74, rotation: 45, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 26, rotation: 225, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Puncak segitiga menunjuk kanan atas ($45^\\circ$), namun panah di dalamnya berbalik $180^\\circ$ menunjuk ke kiri bawah ($225^\\circ$, ke arah sisi alas).',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Bandingkan sudut orientasi segitiga luar ($\\theta_{\\triangle}$) dan panah dalam ($\\theta_{\\to}$). Pada opsi A, B, C, dan D berlaku $\\theta_{\\to} = \\theta_{\\triangle}$, artinya panah selalu menunjuk ke arah **titik sudut puncak utama** segitiga (yang berseberangan dengan sisi alas). Pada Opsi E, $\\theta_{\\triangle} = 45^\\circ$ sedangkan $\\theta_{\\to} = 225^\\circ = \\theta_{\\triangle} + 180^\\circ$, sehingga panah menunjuk tegak lurus ke arah sisi alas.',
        fastTrick:
          'Cek apakah ujung panah mengarah ke sudut lancip atau menabrak sisi datar: di A–D mengarah ke sudut, di E menabrak sisi datar.',
        trapWarning:
          'Jangan memilih C hanya karena segitiganya terbalik menghadap bawah; yang menentukan kesamaan adalah relasi panah terhadap segitiganya.',
      },
    },
    {
      id: 'TIU-F02-HOTS-15',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Relasi Sudut Orbit 3 Elemen (Depan–Samping Kanan–Belakang)',
      stem: 'Amati posisi persegi putih dan lingkaran putih yang mengorbit panah hitam di tengah. Manakah satu konfigurasi yang tidak dapat diperoleh melalui rotasi dari keempat konfigurasi lainnya?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 50, size: 32, rotation: 0, fill: 'solid' },
                  { shape: 'square', x: 80, y: 50, size: 14, fill: 'none' },
                  { shape: 'circle', x: 50, y: 80, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah menghadap atas ($0^\\circ$); persegi berada di sisi KANAN panah ($90^\\circ$) dan lingkaran di BELAKANG ekor ($180^\\circ$).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 50, size: 32, rotation: 90, fill: 'solid' },
                  { shape: 'square', x: 50, y: 80, size: 14, fill: 'none' },
                  { shape: 'circle', x: 20, y: 50, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $90^\\circ$ CW dari A: panah ke kanan ($90^\\circ$), persegi di sisi KANAN panah (bawah), lingkaran di BELAKANG ekor (kiri).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 50, size: 32, rotation: 135, fill: 'solid' },
                  { shape: 'square', x: 29, y: 71, size: 14, fill: 'none' },
                  { shape: 'circle', x: 29, y: 29, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $135^\\circ$ CW dari A: panah ke kanan bawah ($135^\\circ$), persegi di sisi KANAN panah (kiri bawah), lingkaran di BELAKANG ekor (kiri atas).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 50, size: 32, rotation: 225, fill: 'solid' },
                  { shape: 'square', x: 71, y: 71, size: 14, fill: 'none' },
                  { shape: 'circle', x: 71, y: 29, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Panah ke kiri bawah ($225^\\circ$) dengan lingkaran tetap di belakang ekor ($45^\\circ$), namun persegi berada di sisi KIRI panah (kanan bawah $135^\\circ$), bukan di sisi kanan ($315^\\circ$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 50, size: 32, rotation: 315, fill: 'solid' },
                  { shape: 'square', x: 71, y: 29, size: 14, fill: 'none' },
                  { shape: 'circle', x: 71, y: 71, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $315^\\circ$ CW dari A: panah ke kiri atas ($315^\\circ$), persegi di sisi KANAN panah (kanan atas), lingkaran di BELAKANG ekor (kanan bawah).',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Uji posisi orbit relatif terhadap arah panah $\\theta$: pada opsi A, B, C, dan E, **lingkaran berada di belakang ekor** ($\\theta + 180^\\circ$) dan **persegi berada $90^\\circ$ di sisi kanan arah panah** ($\\theta + 90^\\circ$). Pada Opsi D ($\\theta = 225^\\circ$), lingkaran benar di $\\theta + 180^\\circ = 45^\\circ$, tetapi persegi berada di $135^\\circ = \\theta - 90^\\circ$ (**sisi kiri arah panah**), yang merupakan pencerminan terhadap sumbu panah.',
        fastTrick:
          'Dari A ($0^\\circ$): lingkaran di belakang ekor, persegi di kanan panah. Cek D ($225^\\circ$): menghadap ke kiri bawah, sisi kanan Anda seharusnya di kiri atas, tetapi persegi malah di kanan bawah!',
        trapWarning:
          'Opsi D dan E memiliki posisi koordinat persegi-lingkaran di sisi kanan layar yang identik, sehingga tanpa mengecek arah panah Anda bisa terjebak.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-F02-01',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Apa prinsip matematis paling mendasar yang membedakan 4 gambar hasil rotasi dari 1 gambar hasil refleksi?',
      back: 'Rotasi 2D mempertahankan orientasi (determinan $+1$, kiralitas sama), sedangkan refleksi/pencerminan membalik orientasi kiri-kanan (determinan $-1$, kiralitas berlawanan).',
      memoryHook: 'Rotasi bisa diimpitkan dengan memutar kertas; refleksi hanya bisa diimpitkan dengan membalik kertas!',
    },
    {
      id: 'FC-TIU-F02-02',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Bagaimana cara kerja Teknik "Putar Kepala" pada soal Ketidaksamaan Gambar?',
      back: 'Tentukan satu vektor acuan (misal ekor $\\to$ ujung panah), bayangkan diri menghadap ke arah vektor tersebut, lalu cek apakah penanda berada di sisi kanan atau sisi kiri.',
      memoryHook: 'Kunci arah hadap dulu, baru cek kanan atau kiri!',
    },
    {
      id: 'FC-TIU-F02-03',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Mengapa sudut miring $45^\\circ, 135^\\circ, 225^\\circ$ sering menjadi jebakan pada soal Odd-One-Out?',
      back: 'Karena peserta cenderung mengira gambar yang posisinya miring adalah gambar berbeda, padahal rotasi miring tetap sah sedangkan gambar tegak justru bisa merupakan hasil refleksi.',
      memoryHook: 'Miring bukan berarti beda—cek kiralitasnya!',
    },
    {
      id: 'FC-TIU-F02-04',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Sebutkan urutan 3 langkah Protokol Pindai Cepat 15 Detik untuk soal Ketidaksamaan Gambar!',
      back: '1. Hitung kuantitatif (jumlah sisi, jumlah elemen, warna/arsir).\n2. Cek relasi internal (sudut antar-elemen, irisan, posisi sudut vs sisi).\n3. Uji kiralitas rotasi vs refleksi.',
      memoryHook: 'Hitung dulu $\\to$ Cek relasi $\\to$ Baru putar!',
    },
    {
      id: 'FC-TIU-F02-05',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Bagaimana cara menguji rotasi vs refleksi pada 3 elemen berbeda yang tersusun melingkar atau membentuk huruf L?',
      back: 'Lacak urutan siklis ketiganya (misal $P \\to Q \\to R$). Pada 4 gambar hasil rotasi, arah putaran siklus (CW atau CCW) selalu identik; pada gambar refleksi, arah siklusnya berbalik.',
      memoryHook: 'Rotasi menjaga arah jarum jam (CW tetap CW)!',
    },
    {
      id: 'FC-TIU-F02-06',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Apa yang dimaksud dengan "Momen Kopel" pada soal ketidaksamaan dua panah?',
      back: 'Dua panah sejajar yang mengarah berlawanan dan terpisah jarak membentuk aliran putar CW atau CCW terhadap pusat. Kopel CW tidak pernah bisa diputar menjadi kopel CCW.',
      memoryHook: 'Bayangkan memutar setir mobil: ke kanan (CW) atau ke kiri (CCW).',
    },
    {
      id: 'FC-TIU-F02-07',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Apa ciri khas soal ketidaksamaan bertipe "Korelasi Atribut Ganda"?',
      back: 'Tidak ada satu atribut tunggal yang memisahkan 4 vs 1 (misal jumlah hitam 3 vs 2, sisi ganjil 2 vs 3), melainkan kombinasi keduanya—misal sisi ganjil wajib hitam dan sisi genap wajib putih.',
      memoryHook: 'Kalau hitung satu ciri buntu, pasangkan dua ciri sekaligus!',
    },
    {
      id: 'FC-TIU-F02-08',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Pada poligon dengan jumlah sisi ganjil (segitiga, segilima), setiap titik sudut berhadapan langsung dengan apa?',
      back: 'Setiap titik sudut berhadapan langsung dengan bagian tengah sisi datar di seberangnya—berbeda dari poligon genap yang sudutnya berhadapan dengan sudut.',
      memoryHook: 'Poligon ganjil: Sudut $\\leftrightarrow$ Sisi Datar.',
    },
    {
      id: 'FC-TIU-F02-09',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Apa uji cepat membedakan dua titik yang berseberangan diagonal vs bersebelahan di sudut persegi?',
      back: 'Tarik garis lurus menghubungkan kedua titik: jika garis memotong titik tengah persegi maka berseberangan diagonal; jika sejajar tepi maka bersebelahan.',
      memoryHook: 'Lewat pusat = diagonal; lewat tepi = bersebelahan.',
    },
    {
      id: 'FC-TIU-F02-10',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Dalam soal topologi dua bangun yang bertumpukan, istilah himpunan apa yang sering diuji oleh sebuah titik kecil?',
      back: 'Irisan ($A \\cap B$, titik di dalam kedua bangun sekaligus) vs selisih ($A \\setminus B$, titik hanya di dalam salah satu bangun).',
      memoryHook: 'Cek apakah titik dikurung oleh 2 garis batas atau hanya 1!',
    },
    {
      id: 'FC-TIU-F02-11',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Apa dua invarian kuantitatif yang paling sering dipakai saat ke-5 gambar memiliki poligon berbeda?',
      back: '1. Kesamaan jumlah sisi dengan jumlah titik ($n_{\\text{sisi}} = n_{\\text{titik}}$).\n2. Selisih tetap jumlah sisi luar dan dalam ($n_{\\text{luar}} - n_{\\text{dalam}} = k$).',
      memoryHook: 'Beda poligon = ubah jadi angka sisi!',
    },
    {
      id: 'FC-TIU-F02-12',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Jika sebuah panah berorientasi $\\theta = 180^\\circ$ (ke bawah) memiliki penanda di sebelah kanan arah hadapnya, di sisi mana penanda itu tampak pada layar?',
      back: 'Di sebelah KIRI layar, karena orientasi ke bawah membalik kanan-kiri relatif terhadap pembaca yang menghadap ke atas.',
      memoryHook: 'Hadap ke bawah = kanan panah ada di kiri layar!',
    },
  ],
};
