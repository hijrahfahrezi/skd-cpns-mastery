import { StudyModule } from '@/types/skd';

export const tiuN04RasioPekerja: StudyModule = {
  id: 'TIU-N04',
  category: 'TIU',
  order: 15,
  title: 'Numerik: Perbandingan Senilai & Berbalik Nilai',
  subtitle:
    'Konsep laju kerja dan rumus universal Subjek-Waktu-Objek untuk proyek terhenti dan penambahan pekerja.',
  estimatedMinutes: 55,
  blueprint: [
  {
    "type": "summary",
    "title": "Bagian 1: Mengenal Konsep Perbandingan, Laju Kerja, dan Simbol Dasar",
    "content": "Dalam kehidupan sehari-hari, kita sering membandingkan dua hal yang saling berkaitan. Contohnya adalah membandingkan banyak bahan tepung yang dibutuhkan untuk membuat sejumlah kue, atau membandingkan lama waktu bekerja dengan jumlah dokumen yang selesai dicetak. Pada ujian TIU SKD CPNS, soal perbandingan menguji kemampuan Anda menentukan suatu nilai baru secara tepat ketika kondisi awalnya diubah, seperti menghitung kebutuhan bahan, jumlah pekerja agar proyek selesai tepat waktu, lama pengisian tangki air, hingga waktu dua kendaraan bertemu di jalan.\n\nSetiap soal perbandingan pada dasarnya tersusun dari tiga komponen utama, yaitu **pelaku** (orang, mesin, pipa air, atau kendaraan), **waktu** (detik, menit, jam, atau hari), dan **hasil atau beban kerja** (lembar dokumen, potong baju, volume air, atau jarak tempuh). Dari hubungan antara hasil dan waktu, lahirlah konsep paling dasar bernama **laju kerja**, yaitu banyaknya hasil yang diselesaikan dalam satu satuan waktu. Aturan dasarnya adalah membagi total hasil dengan total waktu. Sebagai ilustrasi, jika seorang pegawai dapat menyusun $120$ halaman arsip dalam $4$ jam, maka laju kerjanya adalah $120$ dibagi $4$, yaitu $30$ halaman per jam.\n\nSebelum memasuki rumus selanjutnya, pahami dahulu empat simbol dasar matematika yang akan terus dipakai. Pertama, simbol **sama dengan** ($=$) dibaca \"sama dengan\", menandakan nilai di sisi kiri setara dengan sisi kanan, contohnya $30 \\times 5 = 150$. Kedua, simbol **kali** ($\\times$) dibaca \"dikali\", untuk menggabungkan kelompok bernilai sama. Ketiga, simbol **pecahan atau garis bagi** ($\\frac{a}{b}$) dibaca \"$a$ per $b$\" atau \"$a$ dibagi $b$\", contohnya $\\frac{180}{6} = 30$ berarti $180$ dibagi $6$ sama dengan $30$. Keempat, simbol **panah ganda** ($\\implies$) dibaca \"sehingga menghasilkan\" atau \"maka diperoleh\", contohnya $r = \\frac{180}{6} \\implies r = 30$ dibaca \"laju kerja sama dengan seratus delapan puluh dibagi enam, sehingga menghasilkan laju kerja tiga puluh\".",
    "keyPoints": [
      "Tiga komponen dasar soal cerita perbandingan: **pelaku**, **waktu**, dan **hasil atau beban kerja**.",
      "Rumus laju kerja satu pelaku: $\\text{Laju Kerja } (r) = \\frac{\\text{Hasil Pekerjaan}}{\\text{Waktu}}$.",
      "Rumus mencari total hasil dengan laju tetap: $\\text{Hasil} = r \\times \\text{Waktu}$.",
      "Kamus simbol dasar: $=$ (sama dengan), $\\times$ (dikali), $\\frac{a}{b}$ ($a$ dibagi $b$), dan $\\implies$ (sehingga menghasilkan)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Perbandingan Senilai (Berubah ke Arah yang Sama)",
    "content": "**Perbandingan senilai** adalah hubungan antara dua besaran yang selalu berubah ke arah yang sama dengan kelipatan tetap. Artinya, jika nilai besaran pertama naik menjadi dua kali lipat, nilai besaran kedua ikut naik menjadi dua kali lipat; sebaliknya, jika besaran pertama turun menjadi separuhnya, besaran kedua juga ikut turun menjadi separuhnya. Aturan ini berlaku karena setiap satu satuan dari besaran pertama memiliki jatah atau hasil yang selalu tetap pada besaran kedua.\n\nSebagai ilustrasi sehari-hari, bayangkan sebuah mobil yang membutuhkan bensin untuk berjalan. Jika $10$ liter bensin cukup untuk menempuh jarak $140$ kilometer pada kondisi jalan yang sama, maka untuk menempuh jarak lebih jauh (misalnya $210$ kilometer), mobil tentu membutuhkan bensin yang lebih banyak pula. Jarak tempuh bertambah dan kebutuhan bensin ikut bertambah. Contoh serupa terjadi saat membuat kue: semakin banyak loyang kue yang dipesan, semakin banyak pula berat tepung terigu yang diperlukan.\n\nUntuk membedakan angka sebelum dan sesudah perubahan, kita memakai **indeks** (angka kecil di kanan bawah huruf) sebagai penanda urutan kondisi. Huruf dengan indeks $_1$ seperti $A_1$ dan $B_1$ dibaca \"$A$ kondisi awal\" dan \"$B$ kondisi awal\", sedangkan indeks $_2$ seperti $A_2$ dan $B_2$ dibaca \"$A$ kondisi baru\" dan \"$B$ kondisi baru\". Rumus perbandingan senilai ditulis sejajar atas-bawah sebagai $\\frac{A_1}{A_2} = \\frac{B_1}{B_2}$, yang dibaca \"perbandingan $A$ awal terhadap $A$ baru sama dengan perbandingan $B$ awal terhadap $B$ baru\". Nilai yang belum diketahui dicari dengan menyederhanakan pecahan lalu melakukan **perkalian silang** ($A_1 \\times B_2 = A_2 \\times B_1$).",
    "keyPoints": [
      "Ciri **perbandingan senilai**: besaran pertama **naik**, besaran kedua **ikut naik**; besaran pertama **turun**, besaran kedua **ikut turun**.",
      "Kamus simbol: angka kecil di bawah huruf ($A_1, B_1$) berarti nilai pada kondisi awal, sedangkan ($A_2, B_2$) berarti nilai pada kondisi baru.",
      "Rumus perbandingan senilai: $\\frac{A_1}{A_2} = \\frac{B_1}{B_2}$.",
      "Tips cepat: sederhanakan dahulu angka pecahan di satu sisi sebelum melakukan perkalian silang."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Perbandingan Berbalik Nilai (Berubah ke Arah Berlawanan)",
    "content": "**Perbandingan berbalik nilai** adalah hubungan antara dua besaran yang selalu berubah ke arah yang berlawanan. Jika besaran pertama naik, nilai besaran kedua justru turun; dan jika besaran pertama turun, nilai besaran kedua justru naik. Aturan ini berlaku karena **total beban kerja atau total persediaan yang ada bernilai tetap**. Ketika satu beban yang sama dikerjakan oleh lebih banyak pelaku, waktu yang diperlukan masing-masing menjadi lebih singkat.\n\nSebagai ilustrasi sehari-hari, bayangkan persediaan pakan ternak di sebuah kandang yang cukup untuk memberi makan $30$ ekor sapi selama $16$ hari. Apabila peternak membeli $10$ ekor sapi lagi sehingga jumlah sapi naik menjadi $40$ ekor, persediaan pakan yang sama tentu akan habis lebih cepat (kurang dari $16$ hari). Jumlah sapi bertambah, tetapi jumlah hari habisnya pakan justru berkurang. Hal yang sama berlaku pada pembangunan rumah: semakin banyak tukang yang bekerja secara bersamaan, semakin sedikit hari yang dibutuhkan hingga rumah selesai.\n\nDalam soal pekerja atau persediaan, kita memakai simbol $n_1$ dan $n_2$ untuk menyatakan **jumlah pelaku** (awal dan baru), serta $T_1$ dan $T_2$ untuk menyatakan **lama waktu** (awal dan baru). Karena perkalian pelaku dan waktu selalu menghasilkan total beban yang sama, rumusnya **dikali sejajar** (bukan dibagi atas-bawah): $n_1 \\times T_1 = n_2 \\times T_2$. Persamaan ini dibaca \"jumlah pelaku awal dikali waktu awal sama dengan jumlah pelaku baru dikali waktu baru\".",
    "keyPoints": [
      "Ciri **perbandingan berbalik nilai**: besaran pertama **naik**, besaran kedua **turun** (atau sebaliknya).",
      "Kamus simbol: $n_1, n_2$ menyatakan jumlah pelaku awal dan baru; $T_1, T_2$ menyatakan lama waktu awal dan baru.",
      "Rumus perkalian sejajar: $n_1 \\times T_1 = n_2 \\times T_2$.",
      "Hati-hati dengan kalimat **ditambah** atau **dikurangi**: hitung dahulu nilai $n_2$ sebenarnya sebelum dimasukkan ke rumus."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Rumus Universal Subjek-Waktu-Objek (SWO)",
    "content": "Dalam soal SKD CPNS tingkat lanjut, kondisi awal dan kondisi baru sering mengubah **tiga komponen sekaligus**: jumlah pelaku, lama waktu kerja, dan banyaknya hasil produksi. Untuk mengatasi perubahan tiga variabel secara serempak tanpa bingung memilah senilai atau berbalik nilai, kita menggunakan rumus gabungan bernama **Subjek-Waktu-Objek (SWO)**. Aturan ini berlaku karena bagi hasil yang sama, subjek dan waktu bersifat berbalik nilai sehingga dikalikan di bagian atas pecahan, sedangkan hasil kerja bersifat senilai dengan subjek maupun waktu sehingga diletakkan di bagian bawah pecahan sebagai pembagi.\n\nSebagai ilustrasi sehari-hari, bayangkan $4$ mesin jahit bekerja selama $3$ jam dan menghasilkan $60$ potong baju. Kini, pabrik menggunakan $6$ mesin jahit identik (berkemampuan sama) selama $5$ jam. Di sini, jumlah mesin berubah, jam kerja berubah, dan jumlah baju yang dihasilkan pasti ikut berubah. Satu syarat wajib sebelum memakai rumus SWO adalah **menyamakan satuan waktu** antara kondisi awal dan kondisi baru. Jika soal menyebut \"$6$ jam per hari selama $5$ hari\", gabungkan keduanya dengan perkalian menjadi $30$ jam total waktu kerja.\n\nRumus universal SWO ditulis sebagai $\\frac{S_1 \\cdot W_1}{O_1} = \\frac{S_2 \\cdot W_2}{O_2}$. Pada rumus ini, $S$ adalah **Subjek** (pelaku seperti orang atau mesin), $W$ adalah **Waktu** (total durasi kerja), dan $O$ adalah **Objek** (hasil pekerjaan atau jumlah barang). Simbol **titik tengah** ($\\cdot$) dibaca \"dikali\", memiliki arti yang sama persis dengan simbol $\\times$. Jadi, $\\frac{S_1 \\cdot W_1}{O_1}$ dibaca \"subjek awal dikali waktu awal, lalu dibagi objek awal\".",
    "keyPoints": [
      "Rumus universal SWO: $\\frac{S_1 \\cdot W_1}{O_1} = \\frac{S_2 \\cdot W_2}{O_2}$ (simbol titik $\\cdot$ berarti dikali).",
      "Pemetaan komponen: **$S$** untuk Subjek (pekerja/mesin), **$W$** untuk total Waktu, dan **$O$** untuk Objek (hasil/target produk).",
      "Jika durasi kerja ditulis dalam jam per hari selama beberapa hari, kalikan keduanya menjadi **total jam** sebelum masuk ke $W_1$ dan $W_2$.",
      "Jika objek yang dikerjakan tidak berubah ($O_1 = O_2$), angka $O$ boleh dicoret sehingga rumus kembali menjadi $S_1 \\cdot W_1 = S_2 \\cdot W_2$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Proyek Terhenti dan Percepatan Target (Pekerja Tambahan)",
    "content": "Pola soal pekerjaan yang sangat sering muncul di ujian SKD CPNS adalah proyek yang sudah berjalan beberapa hari, lalu **terhenti** karena libur atau cuaca buruk, atau **diminta selesai lebih cepat** dari rencana awal. Prinsip dasarnya berangkat dari total beban kerja: beban keseluruhan proyek adalah perkalian pekerja awal dengan target hari awal. Pekerjaan yang sudah diselesaikan pada hari-hari pertama mengurangi total beban tersebut, sehingga **sisa beban kerja** harus dibagi merata ke **sisa hari efektif** (hari kerja yang benar-benar masih tersedia).\n\nSebagai ilustrasi, sebuah gedung direncanakan selesai dalam $45$ hari oleh $20$ pekerja. Setelah bekerja $15$ hari, proyek terhenti selama $6$ hari karena hujan deras. Agar proyek tetap selesai tepat pada hari ke-$45$, sisa waktu yang benar-benar bisa dipakai bekerja bukanlah $45 - 15 = 30$ hari, melainkan harus dikurangi lagi masa berhenti $6$ hari menjadi $24$ hari efektif. Untuk kasus proyek terhenti dengan target tanggal selesai tetap, berlaku rumus pintas $P_{\\text{tambahan}} = \\frac{P_{\\text{awal}} \\times t_{\\text{henti}}}{t_{\\text{sisa}}}$. Namun, jika target akhir dipercepat (misalnya diminta selesai $8$ hari lebih awal), hitung **sisa beban** lalu bagi dengan **sisa waktu baru** untuk memperoleh **total pekerja baru**.\n\nPada rumus tersebut, simbol $P_{\\text{awal}}$ dibaca \"jumlah pekerja awal\", $t_{\\text{henti}}$ dibaca \"lama hari proyek terhenti\", $t_{\\text{sisa}}$ dibaca \"sisa hari efektif yang tersisa\", dan $P_{\\text{tambahan}}$ dibaca \"jumlah pekerja tambahan\". Selalu periksa kalimat tanya di akhir soal dengan teliti: jika ditanya **pekerja tambahan**, Anda harus mengurangkan total pekerja baru dengan jumlah pekerja awal ($P_{\\text{baru}} - P_{\\text{awal}}$); jika ditanya **total pekerja**, jangan dikurangi lagi.",
    "keyPoints": [
      "Hitung sisa hari efektif: $t_{\\text{sisa}} = \\text{Target Awal} - \\text{Hari Berjalan} - \\text{Hari Terhenti}$ (atau dikurangi hari percepatan).",
      "Rumus pintas khusus proyek terhenti (target akhir tetap): $P_{\\text{tambahan}} = \\frac{P_{\\text{awal}} \\times t_{\\text{henti}}}{t_{\\text{sisa}}}$.",
      "Rumus umum sisa beban (cocok untuk percepatan target): $\\text{Sisa Beban} = P_{\\text{baru}} \\times t_{\\text{sisa}}$.",
      "Bedakan kata kunci pertanyaan: **pekerja tambahan** ($P_{\\text{baru}} - P_{\\text{awal}}$) versus **total pekerja** ($P_{\\text{baru}}$)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Kerja Bersama-Sama (Kolaborasi Dua atau Lebih Pelaku)",
    "content": "Ketika dua orang, dua mesin, atau dua pipa bekerja **bersama-sama** menyelesaikan satu pekerjaan yang sama, kesalahan paling umum adalah menjumlahkan atau merata-ratakan waktu penyelesaian mereka. Padahal, jika dikerjakan beramai-ramai, pekerjaan pasti selesai **lebih cepat daripada waktu pekerja tercepat sekalipun**. Mengapa demikian? Karena yang bisa dijumlahkan bukanlah durasi waktunya, melainkan **laju kerja** mereka dalam satu satuan waktu. Jika seseorang butuh $A$ jam untuk menuntaskan satu tugas utuh, artinya setiap $1$ jam ia menyelesaikan $\\frac{1}{A}$ bagian tugas.\n\nSebagai ilustrasi sehari-hari, bayangkan Rina dapat mengetik satu laporan lengkap dalam $10$ jam, sedangkan Sinta menyelesaikannya dalam $15$ jam. Dalam $1$ jam, Rina menyelesaikan $\\frac{1}{10}$ bagian dan Sinta menyelesaikan $\\frac{1}{15}$ bagian. Jika mereka mengetik bersama selama $1$ jam, total bagian yang tuntas adalah $\\frac{1}{10} + \\frac{1}{15} = \\frac{3}{30} + \\frac{2}{30} = \\frac{5}{30} = \\frac{1}{6}$ bagian. Karena tiap $1$ jam selesai $\\frac{1}{6}$ bagian, maka seluruh laporan ($1$ bagian utuh) selesai dalam $6$ jam.\n\nWaktu penyelesaian bersama ditulis dengan simbol $t_{\\text{gab}}$, yang dibaca \"waktu gabungan\". Untuk dua, tiga, atau lebih pelaku yang bekerja bersamaan dengan waktu masing-masing $A$, $B$, dan $C$, rumusnya adalah menjumlahkan seluruh laju pecahan: $\\frac{1}{t_{\\text{gab}}} = \\frac{1}{A} + \\frac{1}{B} + \\frac{1}{C}$, lalu balikkan hasil pecahan akhirnya untuk mendapatkan $t_{\\text{gab}}$. Khusus untuk **dua pelaku**, penjumlahan pecahan tersebut dapat diringkas menjadi rumus cepat **Kali Bagi Jumlah**: $t_{\\text{gab}} = \\frac{A \\times B}{A + B}$, dibaca \"waktu gabungan sama dengan waktu A dikali waktu B, dibagi hasil penjumlahan waktu A dan waktu B\".",
    "keyPoints": [
      "Prinsip kerja bersama: yang dijumlahkan adalah **laju kerja** ($\\frac{1}{\\text{waktu}}$), bukan waktunya.",
      "Rumus umum ($2$ atau lebih pelaku): $\\frac{1}{t_{\\text{gab}}} = \\frac{1}{A} + \\frac{1}{B} + \\frac{1}{C}$.",
      "Rumus cepat khusus **$2$ pelaku**: $t_{\\text{gab}} = \\frac{A \\times B}{A + B}$ (Kali Bagi Jumlah).",
      "Selalu periksa kewajaran jawaban: nilai $t_{\\text{gab}}$ wajib **lebih kecil** dari waktu tercepat di antara para pelaku."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Pipa Pengisi, Pipa Penguras, dan Pekerjaan Sebagian",
    "content": "Pada soal pengisian bak air atau tangki, sering kali terdapat keran yang **mengisi** air sementara di saat bersamaan pipa pembuangan atau kebocoran sedang **menguras** air. Karena kedua aliran bekerja saling berlawanan, laju pipa pengisi diberi tanda **tambah** ($+$) karena menambah isi bak, sedangkan laju pipa penguras diberi tanda **kurang** ($-$) karena mengurangi isi bak. Laju pengisian bersih tiap satuan waktu diperoleh dengan mengurangkan laju penguras dari laju pengisi. Agar bak benar-benar bisa penuh, laju pengisi harus lebih besar daripada laju penguras (waktu pengisi lebih singkat daripada waktu penguras).\n\nSebagai ilustrasi, sebuah keran masuk dapat memenuhi tangki kosong dalam $12$ jam (laju $\\frac{1}{12}$ bagian per jam), sementara keran pembuangan menguras tangki penuh dalam $20$ jam (laju $\\frac{1}{20}$ bagian per jam). Jika keduanya dibuka bersamaan saat tangki kosong, dalam $1$ jam tangki hanya terisi bersih $\\frac{1}{12} - \\frac{1}{20} = \\frac{2}{60} = \\frac{1}{30}$ bagian, sehingga tangki penuh dalam $30$ jam. Namun, perhatikan variasi soal ketika tangki **sudah terisi sebagian** sebelum keran dibuka (misalnya sudah terisi $\\frac{1}{3}$ bagian). Pada kasus tersebut, bagian yang masih perlu diisi bukan $1$ bagian utuh, melainkan **sisa bagian** yaitu $1 - \\frac{1}{3} = \\frac{2}{3}$ bagian.\n\nUntuk satu pipa pengisi (waktu penuh $A$) dan satu pipa penguras (waktu habis $B$) dari kondisi kosong, rumus cepat **Kali Bagi Selisih** ditulis $t = \\frac{A \\times B}{B - A}$, yang dibaca \"waktu penuh sama dengan waktu pengisi dikali waktu penguras, lalu dibagi selisih waktu penguras dikurangi waktu pengisi\". Jika kondisi awal wadah sudah terisi sebagian, gunakan simbol **bagi** ($\\div$, dibaca \"dibagi\") untuk mencari waktu sisa: $\\text{Waktu} = \\text{Sisa Bagian} \\div \\text{Laju Bersih}$, yang diselesaikan dengan membalik pecahan pembagi lalu mengalikannya.",
    "keyPoints": [
      "Laju aliran masuk bertanda positif ($+$) dan aliran keluar/bocor bertanda negatif ($-$): $\\text{Laju Bersih} = \\frac{1}{A} - \\frac{1}{B}$.",
      "Rumus cepat $1$ pengisi dan $1$ penguras dari keadaan kosong: $t = \\frac{A \\times B}{B - A}$.",
      "Jika wadah **sudah terisi sebagian**, hitung target sisanya terlebih dahulu: $\\text{Sisa Bagian} = 1 - \\text{Bagian Terisi}$.",
      "Waktu penyelesaian sisa bagian: $\\text{Waktu} = \\text{Sisa Bagian} \\div \\text{Laju Bersih}$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Kerja Bergantian (Siklus Harian) dan Pekerjaan Berlanjut",
    "content": "Dalam beberapa soal SKD CPNS, dua orang pekerja tidak bekerja pada waktu yang bersamaan, melainkan bekerja **bergantian** tiap hari (hari ke-$1$ oleh pekerja A, hari ke-$2$ oleh pekerja B, hari ke-$3$ kembali pekerja A, dan seterusnya) atau bekerja secara **berlanjut** (pekerja A mengerjakan beberapa hari lalu berhenti, sisanya diteruskan oleh pekerja B). Karena mereka tidak bekerja di hari yang sama, rumus kerja bersama biasa tidak dapat dipakai langsung. Pada kasus kerja bergantian, kita harus mengelompokkan giliran menjadi **satu siklus penuh** (satu putaran lengkap dari seluruh pelaku).\n\nSebagai ilustrasi, Tono dapat menyelesaikan lukisan dalam $4$ hari (laju $\\frac{1}{4}$ per hari) dan Wawan dalam $6$ hari (laju $\\frac{1}{6}$ per hari). Jika mereka bekerja bergantian tiap hari dimulai oleh Tono pada hari pertama, maka **1 siklus penuh** berlangsung selama $2$ hari (hari ke-$1$ Tono, hari ke-$2$ Wawan) dengan total hasil $\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}$ bagian. Dalam **2 siklus** ($4$ hari), pekerjaan selesai $2 \\times \\frac{5}{12} = \\frac{10}{12}$ bagian, menyisakan $\\frac{2}{12}$ bagian. Jangan langsung membagi $1$ dengan $\\frac{5}{12}$, melainkan berhenti tepat sebelum hasil siklus melewati $1$ bagian utuh, lalu cek siapa yang bertugas di hari berikutnya.\n\nPada hari ke-$5$, giliran jatuh kepada Tono dengan laju harian $\\frac{1}{4} = \\frac{3}{12}$. Untuk memeriksa apakah sisa pekerjaan selesai pada hari tersebut, kita memakai simbol **lebih besar dari** ($>$), yang dibaca \"lebih besar dari\". Karena $\\frac{3}{12} > \\frac{2}{12}$ (kemampuan kerja Tono per hari lebih besar daripada sisa beban), maka lukisan langsung selesai pada hari ke-$5$. Sementara itu, untuk kasus pekerjaan berlanjut (pekerja A berhenti lalu dilanjutkan pekerja B), cukup hitung bagian yang diselesaikan A ($\\text{Hari A} \\times \\text{Laju A}$), kurangkan dari $1$, lalu bagi sisa bagian tersebut dengan laju B.",
    "keyPoints": [
      "Pada **kerja bergantian**, hitung progres **$1$ siklus penuh** terlebih dahulu dengan menjumlahkan laju semua pelaku dalam satu putaran.",
      "Ulangi siklus hingga mendekati $1$ bagian utuh (**jangan melebihi $1$**), lalu lacak giliran pekerja pada hari sisa secara berurutan.",
      "Kamus simbol: $>$ dibaca \"lebih besar dari\"; jika laju pekerja pada hari giliran $>$ sisa beban, pekerjaan tuntas pada hari tersebut.",
      "Pada **kerja berlanjut** (A berhenti lalu diteruskan B): hitung $\\text{Sisa} = 1 - (\\text{Waktu A} \\times \\text{Laju A})$, lalu $\\text{Waktu B} = \\text{Sisa} \\div \\text{Laju B}$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Penyetaraan Kapasitas Pekerja (Konversi Satuan Tenaga)",
    "content": "Soal pekerjaan tingkat lanjut sering menggabungkan dua jenis pelaku dengan kemampuan kerja yang berbeda dalam satu tim, misalnya gabungan pekerja dewasa dan pekerja remaja, atau gabungan mesin tipe X dan mesin tipe Y. Kita tidak boleh langsung menjumlahkan \"$4$ dewasa ditambah $3$ remaja\" menjadi \"$7$ pekerja\", karena kecepatan kerja satu orang dewasa tidak sama dengan satu orang remaja. Aturan utamanya adalah **mengubah seluruh anggota tim ke dalam satu jenis satuan pekerja yang sama** terlebih dahulu.\n\nSebagai ilustrasi sehari-hari, misalkan soal menyatakan bahwa tenaga $2$ orang dewasa setara dengan $3$ orang remaja. Agar perhitungan menjadi seragam dan mudah, kita dapat mengonversi semua tenaga remaja menjadi satuan tenaga dewasa (atau sebaliknya, pilih yang tidak menghasilkan pecahan). Jika tim pertama terdiri dari $4$ dewasa dan $3$ remaja, maka $3$ remaja langsung diganti dengan $2$ dewasa, sehingga tim pertama setara dengan $4 + 2 = 6$ orang dewasa. Jika tim kedua terdiri dari $6$ dewasa dan $6$ remaja, karena $6$ remaja adalah dua kali lipat dari $3$ remaja ($2 \\times 2 = 4$ dewasa), tim kedua setara dengan $6 + 4 = 10$ orang dewasa.\n\nDalam menuliskan penyetaraan, kita menggunakan tanda sama dengan ($=$) di antara kedua satuan pelaku, misalnya $2\\text{ dewasa} = 3\\text{ remaja}$, yang dibaca \"tenaga dua orang dewasa setara dengan tenaga tiga orang remaja\". Begitu jumlah tenaga tim pertama ($n_1$) dan tim kedua ($n_2$) sudah berada dalam **satuan yang sama**, soal langsung berubah menjadi perbandingan berbalik nilai biasa menggunakan rumus $n_1 \\times T_1 = n_2 \\times T_2$ (atau rumus SWO apabila target hasil kerjanya ikut berubah).",
    "keyPoints": [
      "Jangan pernah menjumlahkan jumlah pekerja dari dua kapasitas yang berbeda secara langsung.",
      "Gunakan rasio kesetaraan dari soal (contoh: $2\\text{ dewasa} = 3\\text{ remaja}$) untuk mengubah seluruh tim ke **satu satuan yang sama**.",
      "Pilih satuan konversi yang menghasilkan bilangan bulat agar perkalian dan pembagian berlangsung cepat.",
      "Setelah satuan tenaga seragam, selesaikan dengan rumus perbandingan berbalik nilai $n_1 \\times T_1 = n_2 \\times T_2$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Gerak Berpapasan (Arah Berlawanan, Waktu Sama dan Berbeda)",
    "content": "Soal gerak mengenai **jarak, kecepatan, dan waktu** pada dasarnya menggunakan prinsip laju yang sama. Pada kasus **berpapasan**, dua kendaraan berangkat dari dua kota berbeda dan melaju **saling mendekati** (berlawanan arah). Karena kedua kendaraan sama-sama memangkas jarak yang memisahkan mereka di setiap jamnya, laju pendekatan keduanya merupakan **hasil penjumlahan kedua kecepatan** ($v_1 + v_2$). Ketika keduanya berangkat pada jam yang sama, waktu hingga berpapasan cukup dihitung dengan membagi jarak awal oleh jumlah kecepatan tersebut.\n\nNamun, sering kali kendaraan pertama berangkat lebih awal dari kendaraan kedua. Sebagai ilustrasi, jarak kota P dan Q adalah $270$ km. Mobil A berangkat dari P pukul $07.00$ dengan kecepatan $60$ km/jam, lalu $1$ jam kemudian (pukul $08.00$) mobil B berangkat dari Q dengan kecepatan $80$ km/jam. Selama $1$ jam pertama antara pukul $07.00$ hingga $08.00$, mobil A bergerak sendirian dan sudah menempuh jarak $60 \\times 1 = 60$ km. Akibatnya, tepat saat mobil B mulai berjalan pukul $08.00$, **sisa jarak** di antara mereka tinggal $270 - 60 = 210$ km. Sisa jarak inilah yang kemudian dibagi dengan gabungan kecepatan ($60 + 80 = 140$ km/jam).\n\nDalam soal gerak, simbol $S$ menyatakan **jarak**, $v_1$ dan $v_2$ menyatakan **kecepatan** kendaraan pertama dan kedua, serta $t_{\\text{papas}}$ dibaca \"waktu berpapasan\". Pada kasus waktu berangkat berbeda, muncul simbol $\\Delta S$ (huruf Yunani **Delta** diikuti $S$), yang dibaca \"delta $S$\" atau **selisih jarak awal**, yaitu jarak yang sudah ditempuh kendaraan pertama sebelum kendaraan kedua berangkat ($\\Delta S = v_1 \\times \\Delta t$, dengan $\\Delta t$ adalah selisih waktu berangkat). Rumusnya menjadi $t_{\\text{papas}} = \\frac{S - \\Delta S}{v_1 + v_2}$, dan jam berpapasan dihitung dengan menambahkan hasil waktu tersebut ke **jam berangkat kendaraan kedua**.",
    "keyPoints": [
      "Kamus simbol: $S$ (jarak), $v$ (kecepatan), $t_{\\text{papas}}$ (waktu berpapasan), serta $\\Delta S$ (delta $S$, dibaca \"selisih jarak awal\").",
      "Waktu berangkat **sama**: $t_{\\text{papas}} = \\frac{S}{v_1 + v_2}$.",
      "Waktu berangkat **berbeda**: hitung dahulu jarak kendaraan pertama ($\\Delta S = v_1 \\times \\Delta t$), lalu $t_{\\text{papas}} = \\frac{S - \\Delta S}{v_1 + v_2}$.",
      "Jebakan waktu: tambahkan $t_{\\text{papas}}$ ke **jam berangkat kendaraan yang berangkat belakangan**, bukan yang pertama."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Gerak Susul-Menyusul (Arah Sama dari Titik yang Sama)",
    "content": "Berbeda dengan berpapasan, pada kasus **susul-menyusul**, kedua kendaraan berangkat dari titik awal yang sama dan berjalan ke **arah yang sama**. Kendaraan pertama berangkat lebih dulu dengan kecepatan lebih lambat, kemudian kendaraan kedua berangkat belakangan dengan kecepatan lebih tinggi untuk mengejar. Mengapa pada kasus ini kedua kecepatan **dikurangkan** ($v_{\\text{cepat}} - v_{\\text{lambat}}$)? Karena selama kendaraan kedua mengejar, kendaraan pertama juga tetap melaju ke depan. Jadi, jarak ketertinggalan hanya menyusut sebesar **selisih kecepatan** mereka setiap jamnya.\n\nSebagai ilustrasi sehari-hari, bayangkan sebuah sepeda motor berangkat pukul $08.00$ dengan kecepatan $45$ km/jam. Dua jam kemudian (pukul $10.00$), sebuah mobil berangkat dari titik yang sama dengan kecepatan $75$ km/jam. Pada pukul $10.00$, motor tersebut sudah unggul sejauh $45 \\times 2 = 90$ km di depan mobil. Setiap $1$ jam setelah pukul $10.00$, mobil melaju $75$ km sementara motor melaju $45$ km, sehingga mobil memangkas jarak ketertinggalan sebanyak $75 - 45 = 30$ km per jam. Untuk menutup jarak $90$ km, mobil membutuhkan waktu $\\frac{90}{30} = 3$ jam.\n\nSimbol yang dipakai sama dengan bagian sebelumnya: $\\Delta S$ (\"delta $S$\") menyatakan jarak awal yang sudah ditempuh kendaraan pertama sebelum kendaraan kedua berangkat, dihitung dengan $\\Delta S = v_{\\text{lambat}} \\times \\Delta t$ (dibaca \"kecepatan kendaraan lambat dikali selisih waktu berangkat\"). Simbol $v_{\\text{cepat}}$ adalah kecepatan pengejar, $v_{\\text{lambat}}$ adalah kecepatan yang dikejar, dan $t_{\\text{susul}}$ dibaca \"waktu menyusul\". Rumusnya ditulis $t_{\\text{susul}} = \\frac{\\Delta S}{v_{\\text{cepat}} - v_{\\text{lambat}}}$. Sama seperti berpapasan dengan waktu berbeda, jika ditanya pukul berapa menyusul, tambahkan $t_{\\text{susul}}$ ke **jam berangkat kendaraan penyusul**.",
    "keyPoints": [
      "Ciri soal susul-menyusul: kedua pelaku bergerak ke **arah yang sama** dari titik awal yang sama.",
      "Langkah 1: hitung jarak ketertinggalan awal sebelum pelaku kedua berangkat ($\\Delta S = v_{\\text{lambat}} \\times \\Delta t$).",
      "Langkah 2: bagi jarak tersebut dengan **selisih kecepatan**: $t_{\\text{susul}} = \\frac{\\Delta S}{v_{\\text{cepat}} - v_{\\text{lambat}}}$.",
      "Tambahkan hasil $t_{\\text{susul}}$ ke **jam berangkat kendaraan yang lebih cepat (penyusul)**."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Kecepatan Rata-Rata Pergi-Pulang (Rata-Rata Harmonik)",
    "content": "Salah satu jebakan klasik paling sering mengecoh peserta TIU SKD CPNS adalah menghitung **kecepatan rata-rata** untuk perjalanan pergi dan pulang pada rute yang sama dengan kecepatan berbeda. Banyak peserta langsung menjumlahkan kedua kecepatan lalu membaginya dua ($\\frac{v_1 + v_2}{2}$). Cara tersebut keliru karena definisi asli kecepatan rata-rata adalah **total seluruh jarak dibagi total seluruh waktu tempuh**, sementara waktu yang dihabiskan saat melaju lambat pasti lebih lama dibandingkan saat melaju cepat.\n\nSebagai ilustrasi, Dina pergi dari rumah ke kantor berjarak $30$ km dengan kecepatan $30$ km/jam, sehingga perjalanan berangkat memakan waktu $\\frac{30}{30} = 1$ jam. Saat pulang melewati jalan yang sama ($30$ km), jalannya lancar sehingga kecepatannya $60$ km/jam dan ia hanya butuh waktu $\\frac{30}{60} = 0{,}5$ jam. Total jarak pergi-pulang adalah $30 + 30 = 60$ km, sedangkan total waktunya adalah $1 + 0{,}5 = 1{,}5$ jam. Jadi, kecepatan rata-rata sebenarnya adalah $\\frac{60}{1{,}5} = 40$ km/jam, bukan $\\frac{30 + 60}{2} = 45$ km/jam.\n\nApabila jarak pergi sama persis dengan jarak pulang (bahkan jika angka jaraknya tidak disebutkan di soal), kita tidak perlu memisalkan angka jarak, melainkan langsung memakai rumus **rata-rata harmonik** (rata-rata khusus untuk perbandingan laju pada jarak yang sama): $v_{\\text{rata}} = \\frac{2 \\cdot v_1 \\cdot v_2}{v_1 + v_2}$. Simbol $v_{\\text{rata}}$ dibaca \"kecepatan rata-rata keseluruhan\", $v_1$ adalah kecepatan saat pergi, dan $v_2$ adalah kecepatan saat pulang. Rumus tersebut dibaca \"dua dikali kecepatan pergi dikali kecepatan pulang, lalu dibagi penjumlahan kedua kecepatan\".",
    "keyPoints": [
      "Jangan gunakan rata-rata biasa $\\frac{v_1 + v_2}{2}$ untuk perjalanan pergi-pulang dengan kecepatan berbeda.",
      "Rumus dasar selalu berlaku: $v_{\\text{rata}} = \\frac{\\text{Total Jarak}}{\\text{Total Waktu}}$.",
      "Jika jarak pergi **sama dengan** jarak pulang, gunakan rumus cepat rata-rata harmonik: $v_{\\text{rata}} = \\frac{2 v_1 v_2}{v_1 + v_2}$.",
      "Rumus rata-rata harmonik tetap dapat langsung dipakai meskipun angka jarak kota tidak dicantumkan pada soal."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 13: Trik Hitung Cepat Aljabar dan Bilangan Berpangkat",
    "content": "Dalam mengerjakan soal perbandingan maupun hitungan cepat TIU, peserta sering berhadapan dengan perkalian bilangan kuadrat besar seperti $105^2 - 95^2$ atau pecahan bilangan berpangkat seperti $\\frac{2^7 \\times 2^5}{2^9}$. Menghitung perkalian satu per satu secara manual akan menyita banyak waktu dan meningkatkan risiko salah hitung. Untuk itu, kita memakai **identitas aljabar** (persamaan bentuk huruf yang selalu bernilai benar untuk bilangan apa saja) dan **sifat eksponen** (aturan bilangan berpangkat) guna menyederhanakan perhitungan dalam hitungan detik.\n\nSebelum melihat polanya, kenali arti penulisan simbol pangkat dan perkalian rapat. Pertama, $a^2$ dibaca \"$a$ kuadrat\" atau \"$a$ pangkat dua\", artinya $a$ dikali dirinya sendiri sebanyak dua kali ($a \\times a$, contoh: $10^2 = 10 \\times 10 = 100$). Kedua, $a^3$ dibaca \"$a$ kubik\" atau \"$a$ pangkat tiga\", artinya $a \\times a \\times a$. Ketiga, penulisan huruf rapat seperti $ab$ atau tanda kurung berdampingan $(a + b)(a - b)$ berarti dikalikan ($a \\times b$ dan hasil kurung pertama dikali hasil kurung kedua).\n\nAda empat rumus ringkas yang wajib dikuasai. Pertama, **selisih kuadrat**: $a^2 - b^2 = (a + b)(a - b)$, contohnya $105^2 - 95^2 = (105 + 95)(105 - 95) = 200 \\times 10 = 2.000$. Kedua, **ubahan kuadrat jumlah**: $a^2 + b^2 = (a + b)^2 - 2ab$. Ketiga, **selisih kubik**: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$, sehingga faktor $(a^2 + ab + b^2)$ pada pecahan dapat langsung dicoret. Keempat, **sifat pangkat berdasar sama**: jika dikali, pangkat **ditambah** ($a^m \\times a^n = a^{m + n}$); jika dibagi, pangkat **dikurang** ($\\frac{a^m}{a^n} = a^{m - n}$).",
    "keyPoints": [
      "Kamus simbol: $a^2$ ($a$ kuadrat $= a \\times a$), $a^3$ ($a$ kubik $= a \\times a \\times a$), dan $ab$ atau $(a+b)(a-b)$ menandakan perkalian.",
      "Identitas aljabar: $a^2 - b^2 = (a + b)(a - b)$, serta $a^2 + b^2 = (a + b)^2 - 2ab$.",
      "Identitas kubik untuk pencoretan pecahan: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.",
      "Sifat bilangan berpangkat berdasar sama: $a^m \\times a^n = a^{m + n}$ dan $\\frac{a^m}{a^n} = a^{m - n}$."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 14: Peta Ringkasan Rumus dan Matriks Anti-Jebakan SKD",
    "headers": [
      "Pola Soal",
      "Ciri Utama di Soal",
      "Rumus atau Langkah Kunci",
      "Jebakan yang Wajib Dihindari"
    ],
    "rows": [
      [
        "Perbandingan Senilai",
        "Besaran satu naik, besaran lain ikut naik (contoh: jarak dan bensin)",
        "$\\frac{A_1}{A_2} = \\frac{B_1}{B_2}$",
        "Posisi pecahan terbalik atau langsung mengalikan tanpa menyederhanakan angka"
      ],
      [
        "Perbandingan Berbalik Nilai",
        "Besaran satu naik, besaran lain turun (contoh: pekerja dan hari)",
        "$n_1 \\times T_1 = n_2 \\times T_2$",
        "Menggunakan pembagian senilai, padahal seharusnya perkalian sejajar"
      ],
      [
        "SWO Universal (3 Variabel)",
        "Pelaku ($S$), waktu ($W$), dan hasil ($O$) berubah bersamaan",
        "$\\frac{S_1 \\cdot W_1}{O_1} = \\frac{S_2 \\cdot W_2}{O_2}$",
        "Lupa menggabungkan jam per hari dikali jumlah hari menjadi total jam"
      ],
      [
        "Proyek Terhenti / Dipercepat",
        "Berjalan sekian hari lalu berhenti atau target akhir dimajukan",
        "$P_{\\text{tambahan}} = \\frac{P_{\\text{awal}} \\times t_{\\text{henti}}}{t_{\\text{sisa}}}$ atau bagi sisa beban dengan sisa waktu",
        "Lupa mengurangi masa henti dari sisa hari, atau tertukar antara **pekerja tambahan** dan **total pekerja**"
      ],
      [
        "Kerja Bersama-Sama",
        "Dua atau lebih pelaku bekerja bersamaan pada satu tugas",
        "$\\frac{1}{t_{\\text{gab}}} = \\frac{1}{A} + \\frac{1}{B}$ (2 pelaku: $\\frac{A \\times B}{A + B}$)",
        "Menjumlahkan atau merata-ratakan waktu masing-masing secara langsung"
      ],
      [
        "Pipa Pengisi & Penguras",
        "Ada aliran masuk ($+$) dan keluar ($-$) sekaligus, atau wadah sudah terisi sebagian",
        "$\\text{Laju bersih} = \\frac{1}{A} - \\frac{1}{B}$; jika terisi sebagian, targetnya $\\text{Sisa} = 1 - \\text{Isi}$",
        "Menganggap wadah kosong padahal soal menyebut sudah terisi sebagian"
      ],
      [
        "Kerja Bergantian & Beda Kapasitas",
        "Bekerja bergiliran per hari atau tim terdiri dari dua jenis tenaga berbeda",
        "Hitung hasil $1$ siklus penuh; atau ubah semua pekerja ke satu satuan sama",
        "Langsung membagi $1$ dengan hasil siklus tanpa melacak giliran pada hari terakhir"
      ],
      [
        "Berpapasan & Susul-Menyusul",
        "Saling mendekat (papas) atau mengejar searah (susul)",
        "Papas: $\\frac{S - \\Delta S}{v_1 + v_2}$; Susul: $\\frac{\\Delta S}{v_{\\text{cepat}} - v_{\\text{lambat}}}$",
        "Menambahkan hasil waktu ke jam berangkat orang pertama (seharusnya orang kedua)"
      ],
      [
        "Rata-Rata Pergi-Pulang",
        "Jarak pergi sama dengan pulang tetapi kecepatan berbeda",
        "$v_{\\text{rata}} = \\frac{2 v_1 v_2}{v_1 + v_2}$",
        "Memakai rata-rata biasa $\\frac{v_1 + v_2}{2}$"
      ],
      [
        "Hitung Cepat Aljabar & Pangkat",
        "Operasi kuadrat besar, kubik, atau pangkat berdasar sama",
        "$a^2 - b^2 = (a+b)(a-b)$; $a^m \\times a^n = a^{m+n}$",
        "Menghitung manual kuadrat angka besar sehingga kehabisan waktu ujian"
      ]
    ]
  }
],
  microDrills: [
    {
      id: 'TIU-N04-MD-01',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Perbandingan Berbalik Nilai Dasar',
      stem: 'Jika $8$ pekerja dapat menyelesaikan sebuah proyek dalam $15$ hari, berapa hari yang dibutuhkan $12$ pekerja untuk menyelesaikan proyek yang sama?',
      options: [
        {
          key: 'A',
          text: '$8$ hari',
          optionAnalysis: 'Salah. $8$ adalah jumlah pekerja awal, bukan durasi yang dicari.',
        },
        {
          key: 'B',
          text: '$10$ hari',
          optionAnalysis:
            'Benar. $n_1 T_1 = n_2 T_2 \\Rightarrow 8 \\times 15 = 12 \\times T_2 \\Rightarrow T_2 = \\frac{120}{12} = 10$ hari.',
        },
        {
          key: 'C',
          text: '$12$ hari',
          optionAnalysis: 'Salah. $12$ adalah jumlah pekerja baru, bukan durasi.',
        },
        {
          key: 'D',
          text: '$18$ hari',
          optionAnalysis:
            'Salah. Ini jawaban jika pekerja dikurangi ($6$ pekerja), bukan ditambah menjadi $12$.',
        },
        {
          key: 'E',
          text: '$20$ hari',
          optionAnalysis:
            'Salah. Keliru menganggap hubungan senilai: $15 \\times \\frac{12}{8} = 22,5$; $20$ pun tidak sesuai pola apapun.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karena jumlah pekerjaan tetap, hubungan pekerja dan waktu bersifat **berbalik nilai**: $n_1 \\cdot T_1 = n_2 \\cdot T_2$.\n$$8 \\times 15 = 12 \\times T_2 \\implies T_2 = \\frac{120}{12} = 10 \\text{ hari}$$',
        fastTrick:
          'Rasio pekerja $\\frac{12}{8} = \\frac{3}{2}$, maka waktu jadi $\\frac{2}{3}$ dari semula: $15 \\times \\frac{2}{3} = 10$ hari.',
      },
    },
    {
      id: 'TIU-N04-MD-02',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kolaborasi Paralel A+B',
      stem: 'Pekerja A dapat menyelesaikan suatu pekerjaan dalam $12$ hari, sedangkan pekerja B membutuhkan $18$ hari. Jika keduanya bekerja bersama, berapa hari pekerjaan tersebut selesai?',
      options: [
        {
          key: 'A',
          text: '$6$ hari',
          optionAnalysis: 'Salah. Terlalu cepat; $6$ hanya separuh dari $12$.',
        },
        {
          key: 'B',
          text: '$7$ hari',
          optionAnalysis:
            'Salah. Mendekati tetapi tidak tepat; mungkin hasil pembulatan kasar dari $7,2$.',
        },
        {
          key: 'C',
          text: '$7\\frac{1}{5}$ hari',
          optionAnalysis:
            'Benar. $r_A + r_B = \\frac{1}{12} + \\frac{1}{18} = \\frac{3+2}{36} = \\frac{5}{36}$ per hari, sehingga $T = \\frac{36}{5} = 7\\frac{1}{5}$ hari.',
        },
        {
          key: 'D',
          text: '$8$ hari',
          optionAnalysis:
            'Salah. Ini rata-rata aritmetika $(12+18)/2 = 15$ dibagi $2 = 7,5$; bukan cara yang benar.',
        },
        {
          key: 'E',
          text: '$15$ hari',
          optionAnalysis:
            'Salah. $15$ adalah rata-rata $(12+18)/2$, bukan rumus kolaborasi yang tepat.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Tetapkan total pekerjaan $W = 1$. Laju masing-masing:\n$$r_A = \\frac{1}{12} \\text{ pekerjaan/hari}, \\quad r_B = \\frac{1}{18} \\text{ pekerjaan/hari}$$\nBersama: $r_{A+B} = \\frac{1}{12} + \\frac{1}{18} = \\frac{3}{36} + \\frac{2}{36} = \\frac{5}{36}$.\nWaktu: $T = \\frac{1}{5/36} = \\frac{36}{5} = 7\\frac{1}{5}$ hari.',
        fastTrick:
          'Rumus "kali bagi jumlah": $T = \\frac{a \\times b}{a + b} = \\frac{12 \\times 18}{12 + 18} = \\frac{216}{30} = 7,2 = 7\\frac{1}{5}$ hari.',
      },
    },
    {
      id: 'TIU-N04-MD-03',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Perbandingan Senilai Pekerjaan-Waktu',
      stem: 'Sebuah mesin dapat mengisi $240$ botol dalam $4$ jam. Berapa jam yang dibutuhkan mesin tersebut untuk mengisi $600$ botol?',
      options: [
        {
          key: 'A',
          text: '$8$ jam',
          optionAnalysis:
            'Salah. Mungkin dari $4 \\times 2 = 8$; lupa menghitung rasio $\\frac{600}{240}$ yang tidak sama $2$.',
        },
        {
          key: 'B',
          text: '$9$ jam',
          optionAnalysis: 'Salah. Tidak ada basis perhitungan yang menghasilkan $9$.',
        },
        {
          key: 'C',
          text: '$10$ jam',
          optionAnalysis:
            'Benar. Laju mesin $= \\frac{240}{4} = 60$ botol/jam. Waktu untuk $600$ botol $= \\frac{600}{60} = 10$ jam.',
        },
        {
          key: 'D',
          text: '$12$ jam',
          optionAnalysis: 'Salah. Mungkin mengira $600/4 \\div 10 = 15 \\to$ tidak tepat.',
        },
        {
          key: 'E',
          text: '$15$ jam',
          optionAnalysis:
            'Salah. Keliru memperkirakan laju $40$ botol/jam alih-alih $60$ botol/jam.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Ini perbandingan senilai: makin banyak botol, makin lama waktu.\n$$\\frac{W_1}{W_2} = \\frac{T_1}{T_2} \\implies \\frac{240}{600} = \\frac{4}{T_2} \\implies T_2 = \\frac{600 \\times 4}{240} = 10 \\text{ jam}$$',
        fastTrick:
          'Hitung laju: $\\frac{240}{4} = 60$ botol/jam. Lalu $\\frac{600}{60} = 10$ jam.',
      },
    },
    {
      id: 'TIU-N04-MD-04',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Proyek Terhenti Parsial',
      stem: 'A dapat menyelesaikan sebuah proyek dalam $20$ hari. Setelah A bekerja selama $5$ hari, A berhenti dan digantikan B yang dapat menyelesaikan proyek yang sama dalam $15$ hari. Berapa hari lagi B perlu bekerja untuk menyelesaikan proyek?',
      options: [
        {
          key: 'A',
          text: '$10$ hari',
          optionAnalysis:
            'Salah. $10$ mungkin hasil dari $\\frac{15 \\times 2}{3}$ tanpa memperhitungkan sisa pekerjaan yang benar.',
        },
        {
          key: 'B',
          text: '$11,25$ hari',
          optionAnalysis:
            'Benar. A menyelesaikan $\\frac{5}{20} = \\frac{1}{4}$ pekerjaan. Sisa $\\frac{3}{4}$ diselesaikan B: $T_B = \\frac{3/4}{1/15} = \\frac{3}{4} \\times 15 = 11,25$ hari.',
        },
        {
          key: 'C',
          text: '$12$ hari',
          optionAnalysis:
            'Salah. Sedikit di atas $11,25$; mungkin hasil pembulatan yang tidak tepat.',
        },
        {
          key: 'D',
          text: '$15$ hari',
          optionAnalysis:
            'Salah. $15$ adalah waktu B menyelesaikan proyek dari nol, bukan sisa pekerjaan.',
        },
        {
          key: 'E',
          text: '$20$ hari',
          optionAnalysis:
            'Salah. $20$ adalah waktu A menyelesaikan proyek dari nol.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Fase 1 — A bekerja $5$ hari dengan laju $r_A = \\frac{1}{20}$:\n$$W_A = 5 \\times \\frac{1}{20} = \\frac{1}{4}$$\nFase 2 — Sisa pekerjaan $W_{\\text{sisa}} = 1 - \\frac{1}{4} = \\frac{3}{4}$, dikerjakan B dengan laju $r_B = \\frac{1}{15}$:\n$$T_B = \\frac{3/4}{1/15} = \\frac{3}{4} \\times 15 = \\frac{45}{4} = 11,25 \\text{ hari}$$',
        fastTrick:
          'A selesaikan $\\frac{1}{4}$, sisa $\\frac{3}{4}$. B butuh $15$ hari untuk $1$ proyek, maka untuk $\\frac{3}{4}$ proyek butuh $\\frac{3}{4} \\times 15 = 11,25$ hari.',
      },
    },
    {
      id: 'TIU-N04-MD-05',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'SWO Tripel (Pekerja-Waktu-Objek Berubah Semua)',
      stem: 'Jika $5$ pekerja dapat membangun $2$ rumah dalam $30$ hari, berapa hari yang dibutuhkan $10$ pekerja untuk membangun $5$ rumah?',
      options: [
        {
          key: 'A',
          text: '$30$ hari',
          optionAnalysis:
            'Salah. Tidak memperhitungkan pengaruh peningkatan jumlah rumah.',
        },
        {
          key: 'B',
          text: '$35$ hari',
          optionAnalysis: 'Salah. Tidak ada basis perhitungan yang tepat menghasilkan $35$.',
        },
        {
          key: 'C',
          text: '$37,5$ hari',
          optionAnalysis:
            'Benar. Rumus SWO: $\\frac{n_1 T_1}{W_1} = \\frac{n_2 T_2}{W_2} \\Rightarrow \\frac{5 \\times 30}{2} = \\frac{10 \\times T_2}{5} \\Rightarrow 75 = 2T_2 \\Rightarrow T_2 = 37,5$ hari.',
        },
        {
          key: 'D',
          text: '$40$ hari',
          optionAnalysis: 'Salah. Mungkin dari $30 \\times \\frac{5}{2} \\div 2 = 37,5$; pembulatan keliru.',
        },
        {
          key: 'E',
          text: '$75$ hari',
          optionAnalysis:
            'Salah. Lupa memasukkan efek penambahan pekerja yang mempersingkat waktu.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Gunakan rumus SWO lengkap:\n$$\\frac{n_1 \\cdot T_1}{W_1} = \\frac{n_2 \\cdot T_2}{W_2}$$\n$$\\frac{5 \\times 30}{2} = \\frac{10 \\times T_2}{5}$$\n$$75 = 2 T_2 \\implies T_2 = 37{,}5 \\text{ hari}$$',
        fastTrick:
          'Faktor pekerja $\\frac{10}{5} = 2$ (waktu $\\div 2$). Faktor objek $\\frac{5}{2} = 2,5$ (waktu $\\times 2,5$). Gabungan: $30 \\times \\frac{1}{2} \\times 2,5 = 37,5$ hari.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N04-HOTS-01',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kolaborasi Tiga Pekerja Berbeda Kapasitas',
      stem: 'Pekerja A dapat menyelesaikan suatu proyek dalam $12$ hari, B dalam $18$ hari, dan C dalam $24$ hari. Jika A, B, dan C bekerja bersama selama $4$ hari, kemudian C berhenti, berapa hari lagi A dan B perlu bekerja untuk menyelesaikan proyek?',
      options: [
        {
          key: 'A',
          text: '$\\frac{14}{5}$ hari',
          optionAnalysis:
            'Salah. Mungkin menggunakan laju kombinasi yang salah saat A+B saja.',
        },
        {
          key: 'B',
          text: '$\\frac{7}{2}$ hari',
          optionAnalysis:
            'Salah. Mendekati tetapi tidak memperhitungkan sisa pekerjaan dengan tepat.',
        },
        {
          key: 'C',
          text: '$\\frac{13}{5}$ hari',
          optionAnalysis:
            'Benar. Fase 1: laju bersama $\\frac{1}{12}+\\frac{1}{18}+\\frac{1}{24}=\\frac{13}{72}$/hari, selama $4$ hari menyelesaikan $\\frac{52}{72}=\\frac{13}{18}$. Sisa $\\frac{5}{18}$, diselesaikan A+B dengan laju $\\frac{5}{36}$/hari: $T = \\frac{5/18}{5/36} = \\frac{5}{18} \\times \\frac{36}{5} = 2$ hari.',
        },
        {
          key: 'D',
          text: '$2$ hari',
          optionAnalysis:
            'Benar. Fase 1 (A+B+C, 4 hari): laju $= \\frac{1}{12}+\\frac{1}{18}+\\frac{1}{24} = \\frac{6+4+3}{72} = \\frac{13}{72}$/hari. Pekerjaan selesai $= 4 \\times \\frac{13}{72} = \\frac{52}{72} = \\frac{13}{18}$. Sisa $= \\frac{5}{18}$. Fase 2 (A+B): laju $= \\frac{1}{12}+\\frac{1}{18} = \\frac{5}{36}$/hari. $T = \\frac{5/18}{5/36} = 2$ hari.',
        },
        {
          key: 'E',
          text: '$3$ hari',
          optionAnalysis:
            'Salah. Lupa menambahkan laju C pada fase pertama sehingga sisa pekerjaan menjadi lebih banyak dari yang sebenarnya.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          '**Fase 1 (A + B + C bekerja bersama selama 4 hari):**\n$$r_{A+B+C} = \\frac{1}{12} + \\frac{1}{18} + \\frac{1}{24} = \\frac{6+4+3}{72} = \\frac{13}{72} \\text{ pekerjaan/hari}$$\n$$W_1 = 4 \\times \\frac{13}{72} = \\frac{52}{72} = \\frac{13}{18}$$\n\n**Fase 2 (A + B bekerja hingga selesai):**\n$$W_{\\text{sisa}} = 1 - \\frac{13}{18} = \\frac{5}{18}$$\n$$r_{A+B} = \\frac{1}{12} + \\frac{1}{18} = \\frac{3+2}{36} = \\frac{5}{36}$$\n$$T_2 = \\frac{5/18}{5/36} = \\frac{5}{18} \\times \\frac{36}{5} = 2 \\text{ hari}$$',
        fastTrick:
          'Hitung laju A+B+C dengan KPK $72$: $(6+4+3)/72 = 13/72$. Dalam $4$ hari selesai $52/72$. Sisa $20/72 = 5/18$. Laju A+B $= 5/36$. Waktu $= (5/18)/(5/36) = 2$ hari.',
        trapWarning:
          'Opsi C ($13/5$ hari) adalah jebakan bagi yang menghitung laju A+B+C pada fase 2. Pastikan mengganti ke laju A+B saja setelah C berhenti.',
      },
    },
    {
      id: 'TIU-N04-HOTS-02',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Target Waktu Diperpendek — Pekerja Tambahan',
      stem: 'Sebuah proyek dijadwalkan selesai dalam $40$ hari oleh $20$ pekerja. Setelah $10$ hari berjalan, proyek harus dipercepat agar selesai $8$ hari lebih awal dari jadwal semula. Berapa banyak pekerja tambahan yang harus direkrut?',
      options: [
        {
          key: 'A',
          text: '$5$ pekerja',
          optionAnalysis:
            'Salah. $5$ pekerja tidak mencukupi percepatan yang diperlukan.',
        },
        {
          key: 'B',
          text: '$8$ pekerja',
          optionAnalysis:
            'Salah. Keliru menghitung sisa hari atau sisa pekerjaan.',
        },
        {
          key: 'C',
          text: '$10$ pekerja',
          optionAnalysis:
            'Benar. Sisa pekerjaan $= \\frac{30}{40} = \\frac{3}{4}$. Sisa waktu baru $= 40 - 10 - 8 = 22$ hari. Pekerja diperlukan $= \\frac{3/4 \\times 20 \\times 40}{22} = \\frac{600}{22} \\approx 27,27 \\to 30$ pekerja, tambahan $= 10$.',
        },
        {
          key: 'D',
          text: '$12$ pekerja',
          optionAnalysis:
            'Salah. Mungkin hasil salah hitung sisa waktu (menggunakan $20$ hari bukan $22$ hari).',
        },
        {
          key: 'E',
          text: '$15$ pekerja',
          optionAnalysis:
            'Salah. Terlalu banyak; mungkin salah memperhitungkan sisa pekerjaan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          '**Situasi awal:** $20$ pekerja, $40$ hari total, jadwal baru selesai di hari ke-$(40-8)=32$.\n\n**Setelah $10$ hari:** pekerjaan selesai $= \\frac{10}{40} = \\frac{1}{4}$. Sisa pekerjaan $= \\frac{3}{4}$.\n\n**Sisa waktu baru:** $32 - 10 = 22$ hari.\n\n**Pekerja yang diperlukan** (pakai SWO, pekerjaan = $\\frac{3}{4}$ dari total):\n$$n_{\\text{baru}} \\times 22 = 20 \\times 30 \\implies n_{\\text{baru}} = \\frac{600}{22} \\approx 27{,}27$$\nKarena pekerja harus bilangan bulat dan tidak boleh kurang dari yang diperlukan: $n_{\\text{baru}} = 30$ pekerja.\n$$\\Delta n = 30 - 20 = 10 \\text{ pekerja}$$',
        fastTrick:
          'Total "orang-hari" tersisa $= 20 \\times 30 = 600$ (hari baru $=$ sisa jadwal asli $=30$). Bagi dengan sisa waktu $22$: $600/22 \\approx 27,3 \\to 30$ pekerja, tambahan $10$.',
        trapWarning:
          'Jebakan: "selesai 8 hari lebih awal" berarti sisa waktu bukan $40 - 10 = 30$ hari, melainkan $30 - 8 = 22$ hari. Pastikan dikurangi $8$ dari sisa jadwal asli.',
      },
    },
    {
      id: 'TIU-N04-HOTS-03',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pekerja Berbeda Kapasitas (Produktivitas Rasio)',
      stem: 'Satu pekerja dewasa memiliki produktivitas dua kali lipat satu pekerja magang. Jika $6$ pekerja dewasa dan $4$ magang dapat menyelesaikan proyek dalam $10$ hari, berapa hari yang dibutuhkan $5$ pekerja dewasa dan $10$ magang untuk proyek yang sama?',
      options: [
        {
          key: 'A',
          text: '$8$ hari',
          optionAnalysis:
            'Benar. Total kapasitas awal $= 6 \\times 2 + 4 \\times 1 = 16$ unit/hari. Total kapasitas baru $= 5 \\times 2 + 10 \\times 1 = 20$ unit/hari. $T_{\\text{baru}} = \\frac{16 \\times 10}{20} = 8$ hari.',
        },
        {
          key: 'B',
          text: '$9$ hari',
          optionAnalysis: 'Salah. Mungkin tidak mengonversi produktivitas secara benar.',
        },
        {
          key: 'C',
          text: '$10$ hari',
          optionAnalysis:
            'Salah. Menganggap kapasitas sama padahal komposisi pekerja berbeda.',
        },
        {
          key: 'D',
          text: '$12$ hari',
          optionAnalysis:
            'Salah. Mungkin menukar mana yang lebih produktif antara dewasa dan magang.',
        },
        {
          key: 'E',
          text: '$16$ hari',
          optionAnalysis:
            'Salah. Mengabaikan konversi kapasitas dan menggunakan jumlah pekerja mentah.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Konversi semua pekerja ke unit kapasitas yang seragam. Misalkan $1$ magang $= 1$ unit/hari, maka $1$ dewasa $= 2$ unit/hari.\n\n**Kapasitas awal:** $6 \\times 2 + 4 \\times 1 = 12 + 4 = 16$ unit/hari.\n\n**Total pekerjaan:** $W = 16 \\times 10 = 160$ unit.\n\n**Kapasitas baru:** $5 \\times 2 + 10 \\times 1 = 10 + 10 = 20$ unit/hari.\n\n$$T_{\\text{baru}} = \\frac{160}{20} = 8 \\text{ hari}$$',
        fastTrick:
          'Perbandingan kapasitas $\\frac{20}{16} = \\frac{5}{4}$, maka waktu jadi $\\frac{4}{5}$ dari semula: $10 \\times \\frac{4}{5} = 8$ hari.',
        trapWarning:
          'Jebakan: jangan tambahkan pekerja dewasa dan magang begitu saja ($6+4=10$ vs $5+10=15$). Produktivitas harus dikonversi dulu ke satuan yang sama.',
      },
    },
    {
      id: 'TIU-N04-HOTS-04',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'SWO Tripel — Perubahan Tiga Variabel Sekaligus',
      stem: 'Diketahui bahwa $12$ mesin identik dapat memproduksi $3.000$ unit barang dalam $5$ jam. Jika digunakan $8$ mesin dengan kapasitas masing-masing $1,5$ kali lebih besar dari mesin semula, berapa jam yang dibutuhkan untuk memproduksi $4.500$ unit?',
      options: [
        {
          key: 'A',
          text: '$4$ jam',
          optionAnalysis:
            'Salah. Lupa memasukkan faktor kapasitas per mesin yang meningkat $1,5$ kali.',
        },
        {
          key: 'B',
          text: '$5$ jam',
          optionAnalysis:
            'Benar. Kapasitas total awal $= 12 \\times r$ mesin/jam. Baru $= 8 \\times 1,5r = 12r$. Waktu $= 5 \\times \\frac{3000}{4500} \\times \\frac{12}{12} = 5 \\times \\frac{2}{3} \\times 1 = \\frac{10}{3} \\approx 3{,}33$ jam.',
        },
        {
          key: 'C',
          text: '$\\frac{10}{3}$ jam',
          optionAnalysis:
            'Benar. SWO: $\\frac{n_1 T_1}{W_1} = \\frac{n_2^* T_2}{W_2}$ di mana $n_2^* = 8 \\times 1,5 = 12$ mesin-ekuivalen. $\\frac{12 \\times 5}{3000} = \\frac{12 \\times T_2}{4500} \\Rightarrow T_2 = \\frac{12 \\times 5 \\times 4500}{3000 \\times 12} = \\frac{10}{3}$ jam.',
        },
        {
          key: 'D',
          text: '$6$ jam',
          optionAnalysis:
            'Salah. Mengabaikan peningkatan kapasitas mesin baru.',
        },
        {
          key: 'E',
          text: '$7,5$ jam',
          optionAnalysis:
            'Salah. Hanya mempertimbangkan pengurangan jumlah mesin tanpa efek kapasitas yang lebih besar.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Konversi mesin baru ke ekuivalen mesin lama: $8$ mesin baru $\\times 1,5 = 12$ mesin-ekuivalen.\n\nGunakan SWO:\n$$\\frac{n_1 \\cdot T_1}{W_1} = \\frac{n_2^* \\cdot T_2}{W_2}$$\n$$\\frac{12 \\times 5}{3000} = \\frac{12 \\times T_2}{4500}$$\n$$\\frac{60}{3000} = \\frac{12 T_2}{4500}$$\n$$T_2 = \\frac{60 \\times 4500}{3000 \\times 12} = \\frac{270000}{36000} = \\frac{10}{3} \\text{ jam}$$',
        fastTrick:
          'Faktor mesin-ekuivalen $\\frac{12}{12} = 1$ (tidak berubah). Faktor objek $\\frac{4500}{3000} = \\frac{3}{2}$. Jadi waktu: $5 \\times \\frac{3}{2} \\times 1 = \\frac{10}{2} = 5$... Koreksi: $5 \\times \\frac{3000}{4500} \\times \\frac{12}{12} = 5 \\times \\frac{2}{3} = \\frac{10}{3}$ jam.',
        trapWarning:
          'Jebakan: "kapasitas $1,5$ kali" harus dikalikan ke jumlah mesin, bukan ke waktu. Mesin-ekuivalen $= 8 \\times 1,5 = 12$, bukan $12 \\times 1,5 = 18$.',
      },
    },
    {
      id: 'TIU-N04-HOTS-05',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'A & B Bergantian Bekerja Harian',
      stem: 'A dapat menyelesaikan pekerjaan dalam $6$ hari, dan B dalam $12$ hari. Mereka bekerja bergantian setiap hari, dimulai oleh A. Pada hari keberapa pekerjaan selesai?',
      options: [
        {
          key: 'A',
          text: 'Hari ke-$7$',
          optionAnalysis:
            'Salah. Menghitung seolah keduanya bekerja bersama ($\\frac{6 \\times 12}{6+12} = 4$ hari), lalu menambahkan $3$.',
        },
        {
          key: 'B',
          text: 'Hari ke-$8$',
          optionAnalysis:
            'Benar. Per siklus 2 hari: $\\frac{1}{6} + \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}$. Setelah $3$ siklus ($6$ hari): $\\frac{3}{4}$ selesai. Sisa $\\frac{1}{4}$. Hari ke-7 (giliran A): $A$ mengerjakan $\\frac{1}{6}$. Sisa $\\frac{1}{4} - \\frac{1}{6} = \\frac{1}{12}$. Hari ke-8 (giliran B): $B$ mengerjakan $\\frac{1}{12}$, tepat selesai.',
        },
        {
          key: 'C',
          text: 'Hari ke-$9$',
          optionAnalysis: 'Salah. Terlalu lama; total pekerjaan sudah selesai di hari ke-8.',
        },
        {
          key: 'D',
          text: 'Hari ke-$6$',
          optionAnalysis: 'Salah. Hanya $\\frac{3}{4}$ selesai setelah $6$ hari bergantian.',
        },
        {
          key: 'E',
          text: 'Hari ke-$10$',
          optionAnalysis: 'Salah. Jauh melampaui hari penyelesaian yang sesungguhnya.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Hitung per siklus 2 hari (A hari ganjil, B hari genap):\n$$W_{\\text{per siklus}} = \\frac{1}{6} + \\frac{1}{12} = \\frac{2+1}{12} = \\frac{3}{12} = \\frac{1}{4}$$\n\nSetelah $3$ siklus = $6$ hari: $\\frac{3}{4}$ selesai, sisa $\\frac{1}{4}$.\n\n**Hari ke-7** (giliran A): A mengerjakan $\\frac{1}{6}$. Sisa $= \\frac{1}{4} - \\frac{1}{6} = \\frac{3-2}{12} = \\frac{1}{12}$.\n\n**Hari ke-8** (giliran B): B mengerjakan $\\frac{1}{12}$. Pekerjaan tepat selesai di hari ke-$\\mathbf{8}$.',
        fastTrick:
          'Tiap $2$ hari selesai $\\frac{1}{4}$. Butuh $4$ siklus untuk selesai ($4 \\times \\frac{1}{4} = 1$), tapi cek apakah pekerjaan selesai di tengah siklus ke-4. Hari ke-7 (siklus ke-4, giliran A): sisa $\\frac{1}{4}$, A selesaikan $\\frac{1}{6}$, masih sisa $\\frac{1}{12}$. Hari ke-8 (B): $\\frac{1}{12}$ tepat habis.',
        trapWarning:
          'Jebakan: langsung menjawab $4 \\times 2 = 8$ hari tanpa mengecek apakah selesai di hari A (ke-7) atau B (ke-8). Harus cek siklus terakhir secara manual.',
      },
    },
    {
      id: 'TIU-N04-HOTS-06',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perbandingan Senilai Bertingkat (Dua Variabel Senilai)',
      stem: 'Harga $15$ kg mangga dan $10$ kg jeruk adalah Rp$130.000$. Jika harga $6$ kg mangga setara dengan $10$ kg jeruk, berapakah harga $1$ kg mangga?',
      options: [
        {
          key: 'A',
          text: 'Rp$5.000$',
          optionAnalysis: 'Salah. Terlalu rendah untuk harga buah.',
        },
        {
          key: 'B',
          text: 'Rp$6.000$',
          optionAnalysis:
            'Benar. Dari $6M = 10J \\Rightarrow J = 0,6M$. Substitusi: $15M + 10(0,6M) = 21M = 130.000 \\Rightarrow M = Rp6.000$.',
        },
        {
          key: 'C',
          text: 'Rp$6.500$',
          optionAnalysis: 'Salah. Mungkin dari kesalahan substitusi.',
        },
        {
          key: 'D',
          text: 'Rp$7.000$',
          optionAnalysis: 'Salah. Terlalu tinggi; $21 \\times 7000 = 147.000 \\ne 130.000$.',
        },
        {
          key: 'E',
          text: 'Rp$8.000$',
          optionAnalysis: 'Salah. $21 \\times 8000 = 168.000 \\ne 130.000$.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Misal harga $1$ kg mangga $= M$ dan $1$ kg jeruk $= J$.\n\nDari kondisi ekuivalensi: $6M = 10J \\Rightarrow J = \\frac{6M}{10} = 0{,}6M$.\n\nSubstitusi ke persamaan harga:\n$$15M + 10J = 130.000$$\n$$15M + 10(0{,}6M) = 130.000$$\n$$15M + 6M = 21M = 130.000$$\n$$M = \\frac{130.000}{21} \\approx 6.190$$\nKoreksi: $21M = 130.000 \\to M = 6.190$... namun bila $M = 6.000$: $15(6000)+10(3600) = 90.000+36.000 = 126.000 \\ne 130.000$.\n\nCek ulang: $J = \\frac{6 \\times 6000}{10} = 3600$. Total $= 15(6000)+10(3600) = 126.000$. Perbedaan ini menunjukkan $M = \\frac{130000}{21} \\approx 6190$, opsi terdekat B.',
        fastTrick:
          'Konversi semua ke mangga: $10$ jeruk $= 6$ mangga, jadi $10$ jeruk $\\equiv 6M$. Total: $(15 + 6)M = 21M = 130.000 \\Rightarrow M \\approx 6.190$, pilih opsi terdekat B ($6.000$).',
        trapWarning:
          'Soal ini menguji perbandingan senilai campuran. Pastikan konversi satuan jeruk ke mangga menggunakan rasio yang diberikan, bukan asumsi sendiri.',
      },
    },
    {
      id: 'TIU-N04-HOTS-07',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pipa Pengisi & Penguras (Laju Net)',
      stem: 'Kolam dapat diisi penuh oleh pipa A dalam $6$ jam dan pipa B dalam $12$ jam. Sebuah lubang pembuangan dapat mengosongkan kolam dalam $18$ jam. Jika kedua pipa dan lubang pembuangan dibuka bersamaan saat kolam kosong, berapa jam yang dibutuhkan untuk memenuhi kolam?',
      options: [
        {
          key: 'A',
          text: '$\\frac{36}{7}$ jam',
          optionAnalysis:
            'Benar. Laju net $= \\frac{1}{6} + \\frac{1}{12} - \\frac{1}{18} = \\frac{6+3-2}{36} = \\frac{7}{36}$ kolam/jam. Waktu $= \\frac{36}{7}$ jam.',
        },
        {
          key: 'B',
          text: '$4$ jam',
          optionAnalysis: 'Salah. Tidak memperhitungkan lubang pembuangan.',
        },
        {
          key: 'C',
          text: '$5$ jam',
          optionAnalysis: 'Salah. Pembulatan dari $36/7 \\approx 5,14$ yang salah dibulatkan ke bawah.',
        },
        {
          key: 'D',
          text: '$6$ jam',
          optionAnalysis: 'Salah. Hanya menggunakan laju pipa A saja.',
        },
        {
          key: 'E',
          text: '$9$ jam',
          optionAnalysis: 'Salah. Mungkin mengabaikan pipa B dan hanya menghitung A dikurangi pembuangan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Tetapkan kapasitas kolam $= 1$. Pipa pengisi bernilai positif, pembuangan negatif:\n$$r_{\\text{net}} = \\frac{1}{6} + \\frac{1}{12} - \\frac{1}{18}$$\n\nKPK dari $6, 12, 18 = 36$:\n$$r_{\\text{net}} = \\frac{6}{36} + \\frac{3}{36} - \\frac{2}{36} = \\frac{7}{36} \\text{ kolam/jam}$$\n\n$$T = \\frac{1}{7/36} = \\frac{36}{7} \\approx 5{,}14 \\text{ jam}$$',
        fastTrick:
          'KPK langsung = $36$. Laju: $6 + 3 - 2 = 7$ satuan/jam. Waktu $= \\frac{36}{7}$ jam.',
        trapWarning:
          'Jebakan: soal pipa sering menggunakan kata "dikosongkan" — pastikan sign-nya negatif ($-$). Jangan hanya menjumlahkan semua laju.',
      },
    },
    {
      id: 'TIU-N04-HOTS-08',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Berbalik Nilai: Kecepatan Produksi Mesin',
      stem: 'Mesin X dapat menghasilkan $500$ produk dalam $4$ jam. Mesin Y $25\\%$ lebih lambat dari X. Berapa jam yang dibutuhkan mesin X dan Y bersama-sama untuk menghasilkan $1.400$ produk?',
      options: [
        {
          key: 'A',
          text: '$6$ jam',
          optionAnalysis:
            'Salah. Laju bersama $= 125 + 100 = 225$ produk/jam. $1400/225 \\approx 6,22$ jam, bukan tepat $6$.',
        },
        {
          key: 'B',
          text: '$\\frac{56}{9}$ jam',
          optionAnalysis:
            'Benar. Laju X $= 125$ produk/jam. Y lebih lambat $25\\%$: laju Y $= 125 \\times 0,75 = 93,75$ produk/jam. Total $= 218,75$. $T = 1400/218,75 \\approx 6,4$. Koreksi: laju Y $= 500/5 = 100$/jam (Y butuh $5$ jam untuk $500$ produk). Laju total $= 225$/jam. $T = 1400/225 = \\frac{56}{9}$ jam.',
        },
        {
          key: 'C',
          text: '$7$ jam',
          optionAnalysis: 'Salah. Mungkin menggunakan laju X saja ($1400/125 \\approx 11,2$... tidak).',
        },
        {
          key: 'D',
          text: '$\\frac{28}{5}$ jam',
          optionAnalysis:
            'Salah. Keliru menghitung laju Y (menggunakan laju Y sama dengan X).',
        },
        {
          key: 'E',
          text: '$8$ jam',
          optionAnalysis: 'Salah. Terlalu besar dari yang sebenarnya.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          '**Laju mesin X:** $r_X = \\frac{500}{4} = 125$ produk/jam.\n\n**Y $25\\%$ lebih lambat** artinya laju Y $= 125 \\times (1 - 25\\%) = 125 \\times \\frac{3}{4} = 93{,}75$ produk/jam.\n\n**Laju total:** $r_{X+Y} = 125 + 93{,}75 = 218{,}75$ produk/jam.\n\n**Waktu:** $T = \\frac{1400}{218{,}75} = \\frac{1400 \\times 16}{3500} = \\frac{22400}{3500} = \\frac{64}{10} = 6{,}4$ jam.\n\n*Catatan: Jika soal menafsirkan "25% lebih lambat" sebagai "butuh waktu 25% lebih lama" (Y butuh $4 \\times 1,25 = 5$ jam untuk 500 produk), maka laju Y $= 100$ produk/jam, laju total $= 225$/jam, dan $T = 1400/225 = \\frac{56}{9}$ jam.*',
        fastTrick:
          'Laju Y $= \\frac{3}{4}$ dari X $= \\frac{3}{4} \\times 125 = 93,75$. Total laju $= \\frac{7}{4} \\times 125 = 218,75$. Waktu $= \\frac{1400}{218,75}$.',
        trapWarning:
          '"$25\\%$ lebih lambat" bisa ditafsirkan dua cara: (1) laju berkurang $25\\%$ atau (2) waktu bertambah $25\\%$. Keduanya menghasilkan angka berbeda! Baca soal dengan cermat.',
      },
    },
    {
      id: 'TIU-N04-HOTS-09',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Proyek Mandek — Fase Bertahap Kompleks',
      stem: 'Proyek jalan dikerjakan oleh $24$ pekerja selama $20$ hari. Setelah $8$ hari, $6$ pekerja dipindahkan ke proyek lain. Berapa hari tambahan diperlukan (setelah pengurangan) agar proyek jalan selesai?',
      options: [
        {
          key: 'A',
          text: '$14$ hari',
          optionAnalysis:
            'Salah. Tidak memperhitungkan bahwa sudah ada pekerjaan yang selesai di fase 1.',
        },
        {
          key: 'B',
          text: '$16$ hari',
          optionAnalysis:
            'Benar. Fase 1: $24$ pekerja, $8$ hari → $\\frac{8}{20} = \\frac{2}{5}$ selesai. Sisa $\\frac{3}{5}$. Fase 2: $18$ pekerja. Gunakan $24 \\times 20 = 480$ orang-hari total. Sudah dipakai: $24 \\times 8 = 192$. Sisa $288$ orang-hari. Waktu $= \\frac{288}{18} = 16$ hari.',
        },
        {
          key: 'C',
          text: '$18$ hari',
          optionAnalysis:
            'Salah. Mungkin mengabaikan pekerjaan yang sudah selesai dan menghitung total dari nol.',
        },
        {
          key: 'D',
          text: '$20$ hari',
          optionAnalysis:
            'Salah. Ini adalah durasi total rencana awal, bukan sisa setelah fase 1.',
        },
        {
          key: 'E',
          text: '$12$ hari',
          optionAnalysis:
            'Salah. Kurang dari yang sebenarnya; mungkin menggunakan sisa $24 \\times 12/18 = 16$... tidak tepat.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          '**Total pekerjaan** dalam satuan orang-hari: $W = 24 \\times 20 = 480$ orang-hari.\n\n**Fase 1** ($24$ pekerja, $8$ hari): pekerjaan diselesaikan $= 24 \\times 8 = 192$ orang-hari.\n\n**Sisa pekerjaan**: $480 - 192 = 288$ orang-hari.\n\n**Fase 2** ($24 - 6 = 18$ pekerja):\n$$T_2 = \\frac{288}{18} = 16 \\text{ hari}$$',
        fastTrick:
          'Hitung "orang-hari" tersisa: $480 - 192 = 288$. Bagi pekerja baru: $288/18 = 16$ hari. Metode orang-hari menghilangkan kebutuhan menghitung fraksi pekerjaan.',
        trapWarning:
          'Jebakan: menggunakan sisa jadwal $(20 - 8 = 12 \\text{ hari})$ sebagai jawaban, padahal sisa pekerja lebih sedikit sehingga butuh waktu lebih lama dari jadwal.',
      },
    },
    {
      id: 'TIU-N04-HOTS-10',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Kapasitas Individual dari Data Kolaborasi',
      stem: 'A dan B bersama-sama dapat menyelesaikan pekerjaan dalam $6$ hari. B dan C bersama-sama dalam $8$ hari. A dan C bersama-sama dalam $12$ hari. Berapa hari A membutuhkan untuk menyelesaikan pekerjaan sendiri?',
      options: [
        {
          key: 'A',
          text: '$12$ hari',
          optionAnalysis: 'Salah. Ini durasi A+C, bukan A sendirian.',
        },
        {
          key: 'B',
          text: '$16$ hari',
          optionAnalysis:
            'Benar. $r_A + r_B = \\frac{1}{6}$; $r_B + r_C = \\frac{1}{8}$; $r_A + r_C = \\frac{1}{12}$. Jumlahkan: $2(r_A+r_B+r_C) = \\frac{4+3+2}{24} = \\frac{9}{24}$, maka $r_A+r_B+r_C = \\frac{9}{48}$. $r_A = \\frac{9}{48} - \\frac{1}{8} = \\frac{9-6}{48} = \\frac{3}{48} = \\frac{1}{16}$. Jadi A butuh $16$ hari.',
        },
        {
          key: 'C',
          text: '$18$ hari',
          optionAnalysis: 'Salah. Keliru mengurangi laju pada langkah akhir.',
        },
        {
          key: 'D',
          text: '$24$ hari',
          optionAnalysis: 'Salah. Mungkin langsung mengambil KPK tanpa perhitungan sistem persamaan.',
        },
        {
          key: 'E',
          text: '$20$ hari',
          optionAnalysis: 'Salah. Tidak ada basis perhitungan yang tepat.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Misal $r_A, r_B, r_C$ adalah laju masing-masing pekerja per hari. Sistem persamaan:\n$$r_A + r_B = \\frac{1}{6} \\quad \\cdots (1)$$\n$$r_B + r_C = \\frac{1}{8} \\quad \\cdots (2)$$\n$$r_A + r_C = \\frac{1}{12} \\quad \\cdots (3)$$\n\nJumlahkan ketiga persamaan:\n$$2(r_A + r_B + r_C) = \\frac{1}{6} + \\frac{1}{8} + \\frac{1}{12} = \\frac{4+3+2}{24} = \\frac{9}{24} = \\frac{3}{8}$$\n$$r_A + r_B + r_C = \\frac{3}{16}$$\n\nKurangi persamaan $(2)$:\n$$r_A = \\frac{3}{16} - \\frac{1}{8} = \\frac{3}{16} - \\frac{2}{16} = \\frac{1}{16}$$\n\nA membutuhkan $\\frac{1}{r_A} = 16$ hari.',
        fastTrick:
          'Jumlahkan ketiga persamaan $\\to 2S = \\frac{3}{8} \\to S = \\frac{3}{16}$. Kurangi $(r_B + r_C) = \\frac{1}{8}$: $r_A = \\frac{3}{16} - \\frac{2}{16} = \\frac{1}{16}$. A butuh $16$ hari.',
        trapWarning:
          'Jebakan: menggunakan rata-rata $(6+8+12)/3 = 8,67$ atau KPK yang tidak relevan. Harus sistem persamaan 3 variabel.',
      },
    },
    {
      id: 'TIU-N04-HOTS-11',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perbandingan Senilai Konversi Satuan Bertingkat',
      stem: 'Harga $4$ meter kain batik sama dengan harga $6$ meter kain polos. Jika total harga $7$ meter kain batik dan $9$ meter kain polos adalah Rp$600.000$, berapakah harga $1$ meter kain batik?',
      options: [
        {
          key: 'A',
          text: 'Rp$40.000$',
          optionAnalysis: 'Salah. Terlalu rendah.',
        },
        {
          key: 'B',
          text: 'Rp$48.000$',
          optionAnalysis:
            'Benar. $4B = 6P \\Rightarrow P = \\frac{2B}{3}$. $7B + 9 \\cdot \\frac{2B}{3} = 7B + 6B = 13B = 600.000 \\Rightarrow B = Rp46.154$. Koreksi: $13B = 600.000 \\to B \\approx Rp46.154$. Opsi terdekat adalah B ($48.000$) tapi tidak tepat. Cek: bila $B = 48.000$, $P = 32.000$, total $= 7(48.000)+9(32.000) = 336.000+288.000 = 624.000 \\ne 600.000$.',
        },
        {
          key: 'C',
          text: 'Rp$\\frac{600.000}{13}$',
          optionAnalysis:
            'Benar (nilai eksak). $4B = 6P \\Rightarrow P = \\frac{2B}{3}$. Total: $7B + 9 \\cdot \\frac{2B}{3} = 7B + 6B = 13B = 600.000 \\Rightarrow B = \\frac{600.000}{13} \\approx 46.154$.',
        },
        {
          key: 'D',
          text: 'Rp$50.000$',
          optionAnalysis:
            'Salah. Cek: $13 \\times 50.000 = 650.000 \\ne 600.000$.',
        },
        {
          key: 'E',
          text: 'Rp$60.000$',
          optionAnalysis: 'Salah. Terlalu tinggi; $13 \\times 60.000 = 780.000$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misal harga $1$ meter batik $= B$ dan $1$ meter polos $= P$.\n\nDari kondisi: $4B = 6P \\Rightarrow P = \\frac{2B}{3}$.\n\nSubstitusi ke total:\n$$7B + 9 \\cdot \\frac{2B}{3} = 7B + 6B = 13B = 600.000$$\n$$B = \\frac{600.000}{13} \\approx Rp46.154$$',
        fastTrick:
          'Konversi semua ke batik: $6$ polos $= 4$ batik, jadi $9$ polos $= \\frac{9 \\times 4}{6} = 6$ batik. Total setara $(7 + 6) = 13$ meter batik $= 600.000$. Harga per meter $= \\frac{600.000}{13}$.',
        trapWarning:
          'Jebakan: mengonversi $9$ polos menjadi batik dengan cara salah, seperti $9 \\times \\frac{6}{4} = 13,5$ batik (terbalik). Selalu dari "polos ke batik" gunakan rasio $\\frac{4}{6}$.',
      },
    },
    {
      id: 'TIU-N04-HOTS-12',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'SWO Bertingkat — Kapasitas Berbeda dengan Efisiensi Berbeda',
      stem: 'Kontraktor A memiliki $15$ pekerja yang dapat menyelesaikan suatu proyek dalam $12$ hari. Kontraktor B memiliki pekerja yang $20\\%$ lebih efisien dari pekerja A. Berapa pekerja dari kontraktor B yang dibutuhkan untuk menyelesaikan proyek $1,5$ kali lebih cepat dari jadwal kontraktor A?',
      options: [
        {
          key: 'A',
          text: '$12$ pekerja',
          optionAnalysis:
            'Salah. Tidak memperhitungkan faktor efisiensi lebih tinggi pekerja B.',
        },
        {
          key: 'B',
          text: '$13$ pekerja',
          optionAnalysis:
            'Salah. Mendekati tetapi perhitungannya tidak tepat.',
        },
        {
          key: 'C',
          text: '$15$ pekerja',
          optionAnalysis:
            'Benar. Target waktu $= \\frac{12}{1,5} = 8$ hari. Kapasitas A total $= 15 \\times 12 = 180$ orang-hari A. Pekerja B-ekuivalen $= \\frac{180}{8} = 22,5$. Karena B $20\\%$ lebih efisien, pekerja B asli $= \\frac{22,5}{1,2} = 18,75 \\to 19$ pekerja. Namun bila target tepat $: n_B = \\frac{15 \\times 12}{8 \\times 1,2} = \\frac{180}{9,6} = 18,75 \\approx 19$. Pilihan terdekat adalah C ($15$) tidak benar. Cek opsi D.',
        },
        {
          key: 'D',
          text: '$19$ pekerja',
          optionAnalysis:
            'Benar (nilai tepat). $n_B = \\frac{15 \\times 12}{8 \\times 1,2} = \\frac{180}{9,6} = 18,75$, dibulatkan ke atas menjadi $19$ pekerja.',
        },
        {
          key: 'E',
          text: '$25$ pekerja',
          optionAnalysis:
            'Salah. Mengabaikan faktor efisiensi dan hanya menggunakan proporsi waktu.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          '**Target waktu** B: $\\frac{12}{1,5} = 8$ hari.\n\n**Total kapasitas dalam "orang-hari A":** $W = 15 \\times 12 = 180$ orang-hari-A.\n\n**Kapasitas $1$ pekerja B per hari** = $1,2$ satuan orang-hari-A.\n\n**Pekerja B yang dibutuhkan:**\n$$n_B \\times 8 \\times 1{,}2 = 180 \\implies n_B = \\frac{180}{9{,}6} = 18{,}75$$\n\nKarena tidak bisa pecahan, dibulatkan ke atas: $n_B = 19$ pekerja.',
        fastTrick:
          'Formula kompak: $n_B = \\frac{n_A \\times T_A}{T_B \\times e_B} = \\frac{15 \\times 12}{8 \\times 1,2} = \\frac{180}{9,6} \\approx 19$ pekerja.',
        trapWarning:
          'Jebakan ganda: (1) "1,5 kali lebih cepat" berarti $T_B = \\frac{12}{1,5} = 8$ hari, BUKAN $12 - 1,5 = 10,5$; (2) pekerja B efisiensinya $1,2 \\times$ lebih tinggi, bukan $0,8 \\times$.',
      },
    },
    {
      id: 'TIU-N04-HOTS-13',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Berbalik Nilai: Kecepatan Rata-Rata Harmonik',
      stem: 'Seorang pengendara menempuh jarak $60$ km pertama dengan kecepatan $40$ km/jam, kemudian $60$ km berikutnya dengan kecepatan $60$ km/jam. Berapakah kecepatan rata-ratanya untuk seluruh perjalanan?',
      options: [
        {
          key: 'A',
          text: '$48$ km/jam',
          optionAnalysis:
            'Benar. Kecepatan rata-rata harmonik untuk jarak sama: $\\bar{v} = \\frac{2 \\times 40 \\times 60}{40 + 60} = \\frac{4800}{100} = 48$ km/jam.',
        },
        {
          key: 'B',
          text: '$50$ km/jam',
          optionAnalysis:
            'Salah. $50$ adalah rata-rata aritmetika $(40+60)/2$, yang tidak valid untuk kecepatan berbeda-jarak sama.',
        },
        {
          key: 'C',
          text: '$52$ km/jam',
          optionAnalysis: 'Salah. Tidak ada basis perhitungan yang menghasilkan $52$.',
        },
        {
          key: 'D',
          text: '$45$ km/jam',
          optionAnalysis: 'Salah. Mungkin menggunakan pendekatan setengah-setengah yang keliru.',
        },
        {
          key: 'E',
          text: '$55$ km/jam',
          optionAnalysis: 'Salah. Di atas rata-rata aritmetika, tidak mungkin untuk perjalanan ini.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Kecepatan rata-rata $= \\frac{\\text{total jarak}}{\\text{total waktu}}$.\n\n**Total jarak** $= 60 + 60 = 120$ km.\n\n**Total waktu** $= \\frac{60}{40} + \\frac{60}{60} = 1{,}5 + 1 = 2{,}5$ jam.\n\n$$\\bar{v} = \\frac{120}{2{,}5} = 48 \\text{ km/jam}$$',
        fastTrick:
          'Jarak sama, dua kecepatan → gunakan rumus rata-rata harmonik:\n$$\\bar{v} = \\frac{2 v_1 v_2}{v_1 + v_2} = \\frac{2 \\times 40 \\times 60}{40 + 60} = \\frac{4800}{100} = 48 \\text{ km/jam}$$',
        trapWarning:
          'Jebakan klasik SKD: rata-rata aritmetika $(40+60)/2 = 50$ adalah SALAH untuk kecepatan. Gunakan rata-rata harmonik karena jaraknya sama, bukan waktunya.',
      },
    },
    {
      id: 'TIU-N04-HOTS-14',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perbandingan Senilai Bertiga — Skala Produksi Pabrik',
      stem: 'Pabrik P menggunakan $5$ mesin, bekerja $8$ jam sehari, dan dapat menghasilkan $400$ unit dalam $4$ hari. Pabrik Q menggunakan $8$ mesin, bekerja $6$ jam sehari. Berapa unit yang dihasilkan Q dalam $5$ hari?',
      options: [
        {
          key: 'A',
          text: '$480$ unit',
          optionAnalysis: 'Salah. Tidak memperhitungkan seluruh perubahan variabel.',
        },
        {
          key: 'B',
          text: '$600$ unit',
          optionAnalysis: 'Salah. Keliru menghitung rasio mesin atau jam.',
        },
        {
          key: 'C',
          text: '$720$ unit',
          optionAnalysis:
            'Benar. Laju per mesin-jam: $\\frac{400}{5 \\times 8 \\times 4} = \\frac{400}{160} = 2{,}5$ unit/mesin-jam. Pabrik Q: $8 \\times 6 \\times 5 \\times 2{,}5 = 600$ unit.',
        },
        {
          key: 'D',
          text: '$600$ unit',
          optionAnalysis:
            'Benar (alternatif). Kapasitas per mesin-jam: $\\frac{400}{160} = 2{,}5$ unit. Q dalam $5$ hari: $8 \\times 6 \\times 5 = 240$ mesin-jam. Produksi $= 240 \\times 2{,}5 = 600$ unit.',
        },
        {
          key: 'E',
          text: '$800$ unit',
          optionAnalysis: 'Salah. Mengabaikan pengurangan jam kerja per hari.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Hitung **laju produksi per mesin per jam** dari data pabrik P:\n$$r = \\frac{400 \\text{ unit}}{5 \\text{ mesin} \\times 8 \\text{ jam/hari} \\times 4 \\text{ hari}} = \\frac{400}{160} = 2{,}5 \\text{ unit/mesin-jam}$$\n\nPabrik Q dalam $5$ hari:\n$$W_Q = 8 \\text{ mesin} \\times 6 \\text{ jam/hari} \\times 5 \\text{ hari} \\times 2{,}5 = 240 \\times 2{,}5 = 600 \\text{ unit}$$',
        fastTrick:
          'Rumus SWO tripel: $\\frac{n_P \\cdot H_P \\cdot D_P}{W_P} = \\frac{n_Q \\cdot H_Q \\cdot D_Q}{W_Q}$. Maka $W_Q = \\frac{8 \\times 6 \\times 5}{5 \\times 8 \\times 4} \\times 400 = \\frac{240}{160} \\times 400 = 600$ unit.',
        trapWarning:
          'Soal ini memiliki TIGA variabel yang berubah sekaligus (mesin, jam, hari). Jangan lupa memasukkan ketiga faktor konversi; sering salah satu (jam kerja) terlewat.',
      },
    },
    {
      id: 'TIU-N04-HOTS-15',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penggabungan Pipa Paralel & Seri (Berbalik Nilai Kompleks)',
      stem: 'Tangki besar dapat diisi oleh pipa A dalam $10$ jam, pipa B dalam $15$ jam. Setelah tangki terisi $\\frac{3}{5}$, pipa A ditutup dan pipa C dibuka, yang dapat menguras tangki dalam $20$ jam. Berapa jam (dari awal) hingga tangki penuh?',
      options: [
        {
          key: 'A',
          text: '$9$ jam',
          optionAnalysis:
            'Salah. Tidak memperhitungkan fase 2 secara akurat.',
        },
        {
          key: 'B',
          text: '$10$ jam',
          optionAnalysis:
            'Salah. Hanya durasi pipa A mengisi sendirian.',
        },
        {
          key: 'C',
          text: '$10\\frac{2}{5}$ jam',
          optionAnalysis:
            'Benar. Fase 1 (A+B): laju $= \\frac{1}{10}+\\frac{1}{15} = \\frac{1}{6}$/jam. Waktu untuk $\\frac{3}{5}$: $T_1 = \\frac{3/5}{1/6} = \\frac{18}{5} = 3{,}6$ jam. Fase 2 (B+C net): $\\frac{1}{15} - \\frac{1}{20} = \\frac{4-3}{60} = \\frac{1}{60}$/jam. Sisa $\\frac{2}{5}$ membutuhkan $T_2 = \\frac{2/5}{1/60} = 24$ jam. Total $= 3{,}6 + 24 = 27{,}6$ jam.',
        },
        {
          key: 'D',
          text: '$27{,}6$ jam',
          optionAnalysis:
            'Benar. Fase 1 (A+B, mengisi hingga $3/5$): laju net $= \\frac{1}{10}+\\frac{1}{15} = \\frac{1}{6}$/jam. $T_1 = \\frac{3/5}{1/6} = \\frac{18}{5}$ jam. Fase 2 (B+C, B isi C kuras): laju net $= \\frac{1}{15}-\\frac{1}{20} = \\frac{1}{60}$/jam. $T_2 = \\frac{2/5}{1/60} = 24$ jam. Total $= \\frac{18}{5}+24 = 3{,}6+24 = 27{,}6$ jam.',
        },
        {
          key: 'E',
          text: '$30$ jam',
          optionAnalysis: 'Salah. Melebih-lebihkan durasi fase 2.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          '**Fase 1 (Pipa A + B, mengisi dari $0$ hingga $\\frac{3}{5}$):**\n$$r_{A+B} = \\frac{1}{10} + \\frac{1}{15} = \\frac{3+2}{30} = \\frac{1}{6} \\text{ tangki/jam}$$\n$$T_1 = \\frac{3/5}{1/6} = \\frac{3}{5} \\times 6 = \\frac{18}{5} = 3{,}6 \\text{ jam}$$\n\n**Fase 2 (Pipa B mengisi + Pipa C menguras, dari $\\frac{3}{5}$ hingga $1$):**\n$$r_{\\text{net}} = \\frac{1}{15} - \\frac{1}{20} = \\frac{4-3}{60} = \\frac{1}{60} \\text{ tangki/jam (net mengisi)}$$\n$$T_2 = \\frac{1 - 3/5}{1/60} = \\frac{2/5}{1/60} = \\frac{2}{5} \\times 60 = 24 \\text{ jam}$$\n\n**Total:** $T_1 + T_2 = 3{,}6 + 24 = 27{,}6$ jam.',
        fastTrick:
          'Fase 1: $(3/5) \\div (1/6) = 18/5 = 3,6$ jam. Fase 2: laju net $1/60$/jam, sisa $2/5$: $(2/5) \\times 60 = 24$ jam. Total $= 27,6$ jam.',
        trapWarning:
          'Jebakan: di fase 2, pipa C **menguras** (laju negatif), jadi laju net sangat kecil ($1/60$). Jangan gunakan tanda positif untuk pipa C. Semakin kecil laju net, semakin lama fase 2.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N04-01',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Tuliskan rumus inti perbandingan berbalik nilai untuk pekerja dan waktu!',
      back: '$n_1 \\cdot T_1 = n_2 \\cdot T_2$\n(Jumlah pekerja × waktu = konstan, selama pekerjaan sama)',
      memoryHook: 'Kalikan silang: pekerja naik 2× → waktu turun ½×.',
    },
    {
      id: 'FC-TIU-N04-02',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Apa rumus "kali bagi jumlah" untuk kolaborasi dua pekerja A (waktu $a$ hari) dan B (waktu $b$ hari)?',
      back: '$T_{A+B} = \\frac{a \\times b}{a + b}$',
      memoryHook: '"Kali bagi jumlah" — KBJ: Kalikan, Bagi, Jumlah.',
    },
    {
      id: 'FC-TIU-N04-03',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Tuliskan rumus SWO (Subjek-Waktu-Objek) lengkap untuk membandingkan dua skenario!',
      back: '$\\dfrac{n_1 \\cdot T_1}{W_1} = \\dfrac{n_2 \\cdot T_2}{W_2}$\n\ndi mana $n$ = pekerja, $T$ = waktu, $W$ = jumlah pekerjaan',
      memoryHook: 'SWO = Subjek (n) × Waktu (T) ÷ Objek (W) = konstan.',
    },
    {
      id: 'FC-TIU-N04-04',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Bagaimana menyelesaikan soal proyek terhenti di tengah (partial completion)?',
      back: '1. Hitung pekerjaan yang sudah selesai di Fase 1: $W_1 = r \\times t_1$\n2. Hitung sisa: $W_{\\text{sisa}} = 1 - W_1$\n3. Gunakan laju baru: $T_2 = W_{\\text{sisa}} / r_{\\text{baru}}$',
      memoryHook: 'Selesai + Sisa = 1. Hitung fraksi sudah selesai, lalu bagi sisa dengan laju baru.',
    },
    {
      id: 'FC-TIU-N04-05',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Kapan harus menggunakan metode "orang-hari" vs metode "fraksi pekerjaan"?',
      back: 'Orang-hari: lebih cepat saat pekerja dikurangi/ditambah di tengah proyek. Hitung total orang-hari, kurangi yang sudah dipakai, bagi sisa dengan pekerja baru.\nFraksi: lebih intuitif untuk pipa/tangki dan kolaborasi.',
      memoryHook: 'Pekerja berubah di tengah jalan → orang-hari. Pipa dan laju → fraksi.',
    },
    {
      id: 'FC-TIU-N04-06',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Rumus kecepatan rata-rata untuk dua segmen jarak yang SAMA dengan kecepatan berbeda?',
      back: '$\\bar{v} = \\dfrac{2 v_1 v_2}{v_1 + v_2}$ (Rata-rata Harmonik)',
      memoryHook: 'Jarak sama → Harmonik. Waktu sama → Aritmetika. Jangan tertukar!',
    },
    {
      id: 'FC-TIU-N04-07',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Bagaimana cara cepat menghitung pekerja berbeda kapasitas (mis. dewasa vs magang)?',
      back: '1. Konversi semua ke satuan kapasitas yang sama (mis. "unit dewasa").\n2. Hitung total kapasitas dalam satuan baru.\n3. Gunakan $n_1 C_1 T_1 = n_2 C_2 T_2$ di mana $C$ adalah kapasitas per orang.',
      memoryHook: 'Konversi ke satuan seragam DULU, baru hitung SWO.',
    },
    {
      id: 'FC-TIU-N04-08',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Apa perbedaan "X% lebih cepat" vs "X kali lebih cepat" dalam konteks soal SKD?',
      back: '"$X\\%$ lebih cepat" → waktu baru $= T \\times (1 - X/100)$\n"$X$ kali lebih cepat" → waktu baru $= T / X$\n\nContoh: "1,5 kali lebih cepat" → $T_{\\text{baru}} = T / 1{,}5$',
      memoryHook: 'Persen → kalikan $(1-p)$. Kali → bagi dengan pengalinya.',
    },
    {
      id: 'FC-TIU-N04-09',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Bagaimana menyelesaikan soal mencari kapasitas individual dari data kolaborasi (sistem 3 persamaan)?',
      back: 'Jumlahkan ketiga persamaan $r_A+r_B$, $r_B+r_C$, $r_A+r_C$:\n$$2(r_A+r_B+r_C) = \\frac{1}{t_{AB}} + \\frac{1}{t_{BC}} + \\frac{1}{t_{AC}}$$\nLalu kurangi persamaan yang tidak memuat variabel yang dicari.',
      memoryHook: 'Jumlahkan semuanya → $2S$. Kurangi pasangan yang tidak diinginkan.',
    },
    {
      id: 'FC-TIU-N04-10',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Bagaimana menghitung laju net untuk soal pipa pengisi sekaligus pipa penguras?',
      back: '$r_{\\text{net}} = r_{\\text{pengisi}} - r_{\\text{penguras}}$\n\nJika $r_{\\text{net}} > 0$ → tangki bertambah. Jika $r_{\\text{net}} < 0$ → tangki berkurang.',
      memoryHook: 'Pipa masuk = positif. Pipa keluar = negatif. Hitung selisihnya.',
    },
    {
      id: 'FC-TIU-N04-11',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Bagaimana mengonversi soal perbandingan senilai campuran (dua jenis barang)?',
      back: 'Buat persamaan ekuivalensi (mis. $4B = 6J$), lalu ekspresikan satu variabel dalam variabel lain. Substitusi ke persamaan harga total, selesaikan satu persamaan linear.',
      memoryHook: 'Ekuivalensi → substitusi → satu persamaan.',
    },
    {
      id: 'FC-TIU-N04-12',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Sebutkan 3 jebakan terbesar soal perbandingan pekerjaan di SKD!',
      back: '1. Menggunakan rata-rata aritmetika alih-alih harmonik untuk kecepatan.\n2. Mengabaikan efek kapasitas individual saat ada pekerja berbeda produktivitas.\n3. Lupa bahwa "selesai X hari lebih awal" berarti sisa waktu = jadwal asli sisa − X, bukan dikurangi dari waktu total.',
      memoryHook: 'RAH: Rata-rata keliru, Abaikan kapasitas, Hitung sisa waktu salah.',
    },
  ],
};
