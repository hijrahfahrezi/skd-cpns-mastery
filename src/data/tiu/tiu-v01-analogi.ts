import { StudyModule } from '@/types/skd';

export const tiuV01Analogi: StudyModule = {
  id: 'TIU-V01',
  category: 'TIU',
  order: 9,
  title: 'Verbal: Analogi Kata & Kalimat Sejajar',
  subtitle:
    'Pemetaan relasi logis pasangan kata dan pola kalimat sejajar (sebab-akibat, syarat-hasil, alat-fungsi).',
  estimatedMinutes: 45,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Cara Kerja Analogi & Teknik Kalimat Penghubung',
      fundamentalConcept:
        'Soal analogi $A : B = C : D$ menguji **kesamaan pola hubungan** $R(A, B) \\cong R(C, D)$, artinya hubungan dari kata pertama ke kata kedua harus sama dengan hubungan dari kata ketiga ke kata keempat. Dua pasangan kata atau dua kalimat disebut sejajar jika tiga syarat ini terpenuhi secara **bersamaan**: (1) **Jenis hubungannya sama** ($R_1 = R_2$, misalnya sama-sama **alat dan kegunaan** atau **sebab dan akibat**); (2) **Urutan arahnya sama** ($A \\to B$ harus dipasangkan dengan $C \\to D$, bukan terbalik menjadi $D \\to C$); dan (3) **Jenis katanya sama** (misalnya **kata benda (nomina) : kata sifat (adjektiva)** harus berpasangan dengan **kata benda : kata sifat**). Pada soal **analogi kalimat sejajar**, aturan yang sama berlaku untuk susunan bagian kalimat $(S_1, P_1, O_1, K_1) \\cong (S_2, P_2, O_2, K_2)$, termasuk **kata hubung** yang dipakai ("apabila", "sebelum", "kecuali", "semakin").',
      fastTrick:
        'Gunakan **Langkah Cepat 15 Detik**: (1) Hubungkan kata $A$ dan $B$ memakai **kata kerja penghubung yang paling jelas**, jangan pakai kata yang terlalu umum seperti "berkaitan dengan"; (2) Pastikan **urutan arah** $A \\to B$ sudah benar; (3) Masukkan setiap pilihan jawaban $C$ dan $D$ ke dalam kalimat penghubung yang sama. Jika kalimatnya terdengar aneh atau posisi subjek dan objeknya terbalik, langsung **singkirkan pilihan itu**.',
      commonTrap:
        'Ada tiga jebakan yang paling sering muncul di SKD: (1) **Urutan Arah Terbalik ($B \\to A$)**, misalnya soal $\\text{Pelukis} : \\text{Kuas}$ dijawab $\\text{Stetoskop} : \\text{Dokter}$; (2) **Terkecoh Bidang yang Sama**, yaitu memilih jawaban hanya karena masih satu bidang ilmu (misalnya sama-sama alat musik), padahal jenis hubungannya berbeda; (3) **Tertukar Besaran dan Satuan**, misalnya $\\text{Termometer} : \\text{Suhu}$ (alat dan besaran yang diukur) dijebak dengan $\\text{Timbangan} : \\text{Kilogram}$ (alat dan satuan ukur).',
    },
    {
      type: 'comparison_table',
      title: '2. 10 Pola Hubungan Kata yang Wajib Dikuasai',
      headers: [
        'Arketipe Relasi',
        'Template Jembatan Kalimat ($A \\to B$)',
        'Contoh Pasangan ($A : B \\cong C : D$)',
        'Jebakan yang Sering Mengecoh',
      ],
      rows: [
        [
          'Alat – Besaran / Fungsi',
          '$A$ digunakan untuk mengukur/melakukan $B$',
          '$\\text{Termometer} : \\text{Suhu} \\cong \\text{Anemometer} : \\text{Kecepatan Angin}$',
          'Tertukar dengan **satuan** (mis. $\\text{Timbangan} : \\text{Kilogram}$).',
        ],
        [
          'Sebab – Akibat Langsung',
          '$A$ secara langsung memicu/mengakibatkan $B$',
          '$\\text{Berlatih} : \\text{Terampil} \\cong \\text{Belajar} : \\text{Pandai}$',
          'Urutan terbalik (akibat ditaruh di kiri) atau hanya kondisi berurutan.',
        ],
        [
          'Bagian – Keseluruhan',
          'Kumpulan $A$ menyusun struktur utuh $B$',
          '$\\text{Bait} : \\text{Puisi} \\cong \\text{Babak} : \\text{Drama}$',
          'Tertukar dengan **tempat penyimpanan** (mis. $\\text{Buku} : \\text{Perpustakaan}$).',
        ],
        [
          'Gradasi / Intensitas',
          '$B$ merupakan tingkat intensitas lebih tinggi dari $A$',
          '$\\text{Hangat} : \\text{Panas} \\cong \\text{Marah} : \\text{Murka}$',
          'Tertukar dengan **sinonim setara** ($\\text{Cerdas} : \\text{Pintar}$) atau gradasi menurun.',
        ],
        [
          'Sifat Khas – Material',
          '$A$ adalah sifat fisik inheren yang dimiliki benda $B$',
          '$\\text{Getas} : \\text{Kaca} \\cong \\text{Lentur} : \\text{Rotan}$',
          'Membalik posisi menjadi $\\text{Benda} : \\text{Sifat}$ atau memakai nomina hasil kerusakan.',
        ],
        [
          'Pencipta – Bidang Karya',
          '$A$ adalah orang yang merancang/menciptakan karya $B$',
          '$\\text{Koreografer} : \\text{Tari} \\cong \\text{Komponis} : \\text{Musik}$',
          'Tertukar dengan **pemimpin/penyeleksi/penilai** (konduktor, kurator, kritikus).',
        ],
        [
          'Tindakan – Ancaman Dicegah',
          '$A$ dilakukan untuk mencegah/memutus terjadinya $B$',
          '$\\text{Karantina} : \\text{Penularan} \\cong \\text{Sterilisasi} : \\text{Kontaminasi}$',
          'Tertukar dengan tindakan **pemulihan pasca-kejadian** ($\\text{Rehabilitasi} : \\text{Bencana}$).',
        ],
        [
          'Proses – Wujud Akhir',
          'Proses $A$ mengubah materi menghasilkan wujud akhir $B$',
          '$\\text{Menguap} : \\text{Gas} \\cong \\text{Membeku} : \\text{Padat}$',
          'Memilih **wujud awal** sebelum proses (mis. $\\text{Mencair} : \\text{Es}$).',
        ],
        [
          'Transformasi Berantai',
          '$A$ diolah menjadi $B$, lalu $B$ dirakit/diolah menjadi $C$',
          '$\\text{Benang} : \\text{Kain} : \\text{Baju} \\cong \\text{Kayu} : \\text{Papan} : \\text{Lemari}$',
          'Menyelipkan **wadah** di posisi $C$ (mis. $\\text{Beras} : \\text{Nasi} : \\text{Piring}$).',
        ],
        [
          'Morfologi Kesengajaan',
          '$A$ dilakukan sengaja ($me-$), $B$ terjadi tanpa sengaja ($ter-$)',
          '$\\text{Memakan} : \\text{Termakan} \\cong \\text{Membawa} : \\text{Terbawa}$',
          'Memakai bentuk pasif sengaja ($di-$) atau nomina hasil ($-an$).',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '3. Daftar Pola Analogi Kalimat Sejajar (Model Soal Terbaru)',
      headers: [
        'Model Struktur Kalimat',
        'Notasi Kerangka Logika',
        'Fokus Pengecekan Utama',
      ],
      rows: [
        [
          'Model A: Alat & Transformasi Produk',
          '$[\\text{Pelaku}] + \\text{menggunakan} + [\\text{Alat}] + \\text{mengolah} + [\\text{Bahan}] \\to [\\text{Produk}]$',
          'Pastikan ada transformasi bahan menjadi produk, bukan sekadar keterangan tempat.',
        ],
        [
          'Model B: Kondisional Konjungtif',
          '$[\\text{Dampak Negatif}] \\leftarrow \\text{apabila} \\ ([\\text{Pemicu}_1] \\land [\\text{Pemicu}_2])$',
          'Periksa kata hubung **dan** vs **atau**, serta konsistensi valensi sebab–akibat.',
        ],
        [
          'Model C: Sekuens Perancang–Eksekutor',
          '$[\\text{Konseptor}] \\to [\\text{Rancangan}] + \\text{sebelum} + [\\text{Eksekutor}] \\to [\\text{Karya}]$',
          'Kunci urutan waktu (**sebelum** vs **setelah**) dan pemisahan peran pembuat konsep vs pelaksana.',
        ],
        [
          'Model D: Proporsional Berbalik Nilai',
          '$\\text{Semakin tinggi } X \\implies \\text{semakin rendah } Y \\ (\\text{dengan } Z \\text{ tetap})$',
          'Bedakan korelasi **berbalik nilai** ($\\uparrow \\Rightarrow \\downarrow$) dari **senilai** ($\\uparrow \\Rightarrow \\uparrow$).',
        ],
        [
          'Model E: Risiko & Proteksi Pengecualian',
          '$[\\text{Risiko}] \\text{ jika } [\\text{Lalai}], \\text{ kecuali } [\\text{Mitigasi Otomatis}]$',
          'Jangan tertukar antara syarat pemicu risiko dan klausa pengecualian (**kecuali** vs **sehingga**).',
        ],
      ],
    },
    {
      type: 'summary',
      title: '4. Cara Menyaring Jawaban Jika Ada Dua Pilihan yang Mirip',
      content:
        'Jika ada dua pilihan jawaban yang sama-sama terlihat benar saat diuji dengan kalimat penghubung, gunakan **empat langkah penyaringan** ini secara berurutan:',
      keyPoints: [
        '**Pilih kata kerja penghubung yang tepat**: Jangan pakai kata kerja yang terlalu umum seperti "membutuhkan". Ganti dengan kata kerja yang lebih jelas, misalnya "mengukur", "mencegah", "memperbaiki", atau "mengolah menjadi".',
        '**Samakan jenis kata**: Kata benda (nomina) harus berpasangan dengan kata benda. Kata kerja (verba) dengan kata kerja. Kata sifat (adjektiva) dengan kata sifat.',
        '**Samakan tingkat umum dan khususnya**: Kata yang khusus harus berpasangan dengan yang sama-sama khusus, bukan dengan yang terlalu umum. Contohnya **Profesi Khusus : Alat Khusus**, bukan **Profesi : Ruangan Umum**.',
        '**Uji dengan cara dibalik**: Coba baca pilihan jawaban secara terbalik ($B \\to A$). Jika terasa lebih masuk akal saat dibalik, berarti **urutan arah** pilihan itu terbalik dari soal.',
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Ringkasan Hafalan & Cara Menyingkirkan Pilihan Salah dalam 15 Detik',
      headers: [
        'Pola Relasi / Filter Uji',
        'Aturan Jembatan Verbal & Eliminasi Cepat',
        'Jebakan Klasik & Cara Menghindarinya',
      ],
      rows: [
        [
          'Filter 1: Arah Vektor Relasi ($A \\to B$)',
          'Kunci urutan **Kiri $\\to$ Kanan** dengan verba aktif spesifik ($A$ mengukur/memicu/menyusun $B$), lalu terapkan arah identik pada $C \\to D$.',
          'Opsi pengecoh memakai pasangan kata tepat tetapi arahnya terbalik ($B \\to A$), misal $\\text{Termometer}:\\text{Suhu}$ dijawab $\\text{Kilogram}:\\text{Timbangan}$.',
        ],
        [
          'Filter 2: Kelas Kata & Spesifik–Umum',
          'Setarakan kelas kata (**Nomina : Adjektiva**, **Verba : Adjektiva**, dst.) dan samakan level taksonomi (spesialis vs umum).',
          'Tertukar antara **Besaran vs Satuan** ($\\text{Suhu}$ vs $\\text{Celcius}$), atau **Bagian Penyusun** ($\\text{Bait}:\\text{Puisi}$) vs **Wadah Simpan** ($\\text{Buku}:\\text{Perpustakaan}$).',
        ],
        [
          'Filter 3: Asosiasi Tematik Semu',
          'Eliminasi instan opsi yang sekadar satu bidang ilmu jika verba jembatannya tidak cocok saat disubstitusi.',
          'Memilih $\\text{Dokter}:\\text{Stetoskop}$ sebagai padanan $\\text{Kuas}:\\text{Pelukis}$ hanya karena sama-sama profesi–alat, padahal arahnya terbalik.',
        ],
        [
          'Jembatan Pencegahan vs Pemulihan',
          'Pisahkan tegas relasi **Preventif** ($A$ mencegah terjadinya $B$, mis. $\\text{Karantina}:\\text{Penularan}$) dari **Kuratif** (mengobati setelah terjadi).',
          'Jebakan mencampur tindakan pencegahan dengan tindakan rehabilitasi pasca-bencana atau pemulihan pasca-sakit.',
        ],
        [
          'Jembatan Gradasi & Morfologi',
          'Cek arah intensitas (**naik** vs **turun**, mis. $\\text{Hangat} \\to \\text{Panas}$) serta imbuhan sengaja ($me-$) vs tidak sengaja ($ter-$).',
          'Tertukar dengan sinonim setara ($\\text{Cerdas}:\\text{Pintar}$) atau bentuk pasif disengaja ($\\text{di-}$) pada pola morfologi kesengajaan.',
        ],
        [
          'Analogi Kalimat Sejajar (Operator Logika)',
          'Petakan kerangka $[S_1, P_1, O_1]$ dan kunci konjungsi (**apabila**, **sebelum**, **semakin**, **kecuali**, **dan** vs **atau**).',
          'Mengabaikan pembalikan hubungan **senilai vs berbalik nilai** atau tertukar antara syarat pemicu dan klausa pengecualian (**kecuali**).',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-V01-MD-01',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Alat Ukur dan Besaran',
      stem: 'TERMOMETER : SUHU = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Anemometer : Kecepatan angin',
          optionAnalysis:
            'Benar. Termometer adalah alat untuk mengukur besaran suhu, sebagaimana anemometer adalah alat untuk mengukur besaran kecepatan angin.',
        },
        {
          key: 'B',
          text: 'Hujan : Barometer',
          optionAnalysis:
            'Salah. Selain urutan relasi terbalik (objek : alat), barometer berfungsi mengukur tekanan udara, bukan hujan.',
        },
        {
          key: 'C',
          text: 'Jam : Menit',
          optionAnalysis:
            'Salah. Menit adalah satuan ukuran, sedangkan jam mengukur besaran waktu (seharusnya Jam : Waktu).',
        },
        {
          key: 'D',
          text: 'Kompas : Utara',
          optionAnalysis:
            'Salah. Utara hanya salah satu arah mata angin, bukan besaran umum yang diukur kompas (seharusnya Kompas : Arah).',
        },
        {
          key: 'E',
          text: 'Timbangan : Kilogram',
          optionAnalysis:
            'Salah. Kilogram merupakan satuan massa, bukan nama besaran yang diukur (seharusnya Timbangan : Massa/Berat).',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Bangun pemetaan relasi $R(A, B)$ antara **alat ukur** dan **besaran fisis** yang diukurnya:\n$$\\text{Termometer} \\xrightarrow{\\text{alat untuk mengukur besaran}} \\text{Suhu}$$\nPerhatikan bahwa $\\text{Suhu}$ adalah besaran (bukan satuan seperti Celcius atau Kelvin). Pada opsi A, $\\text{Anemometer}$ adalah alat untuk mengukur besaran $\\text{Kecepatan angin}$, sehingga $R(A, B) \\cong R(C, D)$ terpenuhi sempurna.',
        fastTrick:
          'Langsung coret opsi yang di sebelah kanannya berisi **satuan** (*Menit, Kilogram*), lalu pilih pasangan **Alat : Besaran** yang tersisa (**Anemometer : Kecepatan angin**).',
        trapWarning:
          'Jangan menyamakan pasangan $\\text{Alat} : \\text{Besaran}$ dengan $\\text{Alat} : \\text{Satuan}$ seperti *Timbangan : Kilogram* atau *Jam : Menit*.',
      },
    },
    {
      id: 'TIU-V01-MD-02',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Sebab-Akibat Verba ke Adjektiva',
      stem: 'BERLATIH : TERAMPIL = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Belajar : Pandai',
          optionAnalysis:
            'Benar. Aktivitas berlatih secara konsisten menghasilkan sifat terampil (Verba : Adjektiva), sejajar dengan belajar yang menghasilkan sifat pandai.',
        },
        {
          key: 'B',
          text: 'Lelah : Istirahat',
          optionAnalysis:
            'Salah. Lelah adalah kondisi fisik (adjektiva) yang membutuhkan tindakan pemulihan (istirahat), bukan aktivitas yang menghasilkan sifat.',
        },
        {
          key: 'C',
          text: 'Sakit : Obat',
          optionAnalysis:
            'Salah. Relasinya adalah kondisi negatif dengan benda penawarnya (Adjektiva : Nomina).',
        },
        {
          key: 'D',
          text: 'Cerdas : Membaca',
          optionAnalysis:
            'Salah. Urutan relasi dan kelas kata terbalik (Adjektiva : Verba).',
        },
        {
          key: 'E',
          text: 'Juara : Bertanding',
          optionAnalysis:
            'Salah. Urutan hasil dan proses terbalik, serta "juara" berkelas nomina.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Identifikasi kelas kata dan arah kausalitasnya:\n$$\\text{Berlatih (Verba)} \\xrightarrow{\\text{dilakukan agar menjadi}} \\text{Terampil (Adjektiva)}$$\nPasangan yang memiliki pola kausalitas positif dan kesetaraan kelas kata $\\text{Verba} \\to \\text{Adjektiva}$ adalah $\\text{Belajar (Verba)} \\to \\text{Pandai (Adjektiva)}$.',
        fastTrick:
          'Cocokkan kelas kata dulu: kiri **kata kerja (Verba)** dan kanan **kata sifat (Adjektiva)**. Satu-satunya opsi dengan urutan $\\text{Verba} : \\text{Adjektiva}$ adalah **Belajar : Pandai**.',
        trapWarning:
          'Waspadai opsi seperti *Cerdas : Membaca* yang menguji ketelitian kamu terhadap arah panah dan posisi kelas kata.',
      },
    },
    {
      id: 'TIU-V01-MD-03',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Bagian dan Keseluruhan Karya',
      stem: 'BAIT : PUISI = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Babak : Drama',
          optionAnalysis:
            'Benar. Bait adalah bagian struktural yang menyusun keutuhan puisi, sebagaimana babak adalah bagian struktural yang menyusun pementasan drama.',
        },
        {
          key: 'B',
          text: 'Karya : Pengarang',
          optionAnalysis:
            'Salah. Relasinya adalah hasil ciptaan dengan penciptanya, bukan bagian–keseluruhan.',
        },
        {
          key: 'C',
          text: 'Panggung : Teater',
          optionAnalysis:
            'Salah. Panggung merupakan tempat berlangsungnya pertunjukan teater, bukan satuan penyusun struktur karya.',
        },
        {
          key: 'D',
          text: 'Sajak : Rima',
          optionAnalysis:
            'Salah. Rima adalah unsur persamaan bunyi di dalam sajak, jadi urutannya keseluruhan : unsur bunyi.',
        },
        {
          key: 'E',
          text: 'Buku : Perpustakaan',
          optionAnalysis:
            'Salah. Perpustakaan adalah tempat menghimpun koleksi buku, bukan satu kesatuan karya yang tersusun atas bagian-bagian.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Terapkan relasi meronimi (bagian-ke-keseluruhan) dalam struktur karya:\n$$\\text{Bait} \\xrightarrow{\\text{unit struktural penyusun}} \\text{Puisi}$$\nPada opsi A, $\\text{Babak} \\xrightarrow{\\text{unit struktural penyusun}} \\text{Drama}$ memiliki relasi bagian-ke-keseluruhan yang sama persis secara struktural.',
        fastTrick:
          'Buat kalimat singkat: *"Beberapa **bait** membentuk satu **puisi**"* $\\cong$ *"Beberapa **babak** membentuk satu **drama**"* (bukan tempatnya seperti *perpustakaan* atau *panggung*).',
        trapWarning:
          'Jangan tertukar antara **bagian penyusun satu karya** (*Bait : Puisi*) dengan **koleksi di dalam ruangan** (*Buku : Perpustakaan*).',
      },
    },
    {
      id: 'TIU-V01-MD-04',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Gradasi Intensitas Makna',
      stem: 'HANGAT : PANAS = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Terang : Gelap',
          optionAnalysis:
            'Salah. Terang dan gelap merupakan pasangan antonim (berlawanan makna), bukan peningkatan intensitas.',
        },
        {
          key: 'B',
          text: 'Murka : Kesal',
          optionAnalysis:
            'Salah. Arah gradasinya menurun dari intensitas tinggi (murka) ke intensitas rendah (kesal).',
        },
        {
          key: 'C',
          text: 'Marah : Murka',
          optionAnalysis:
            'Benar. Panas adalah tingkat intensitas lebih tinggi dari hangat, sejajar dengan murka sebagai tingkat intensitas lebih tinggi dari marah.',
        },
        {
          key: 'D',
          text: 'Cerdas : Pintar',
          optionAnalysis:
            'Salah. Cerdas dan pintar adalah sinonim dengan derajat makna yang relatif setara, bukan gradasi meningkat.',
        },
        {
          key: 'E',
          text: 'Beku : Cair',
          optionAnalysis:
            'Salah. Keduanya menyatakan dua wujud zat yang berbeda/berlawanan, bukan eskalasi derajat sifat yang sama.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada skala intensitas sifat yang searah:\n$$\\text{Hangat (intensitas sedang)} \\xrightarrow{\\text{meningkat menjadi}} \\text{Panas (intensitas tinggi)}$$\nOpsi C memenuhi vektor peningkatan intensitas yang sama: $\\text{Marah (sedang)} \\xrightarrow{\\text{meningkat menjadi}} \\text{Murka (ekstrem/sangat marah)}$.',
        fastTrick:
          'Sisipkan kata *"sangat"*: *Panas = sangat hangat* $\\cong$ *Murka = sangat marah*. Coret antonim (*Terang : Gelap*), sinonim setara (*Cerdas : Pintar*), dan urutan terbalik (*Murka : Kesal*).',
        trapWarning:
          'Opsi B (*Murka : Kesal*) adalah jebakan gradasi terbalik—selalu pastikan intensitas bergerak dari **lebih lemah ke lebih kuat** ($A < B$).',
      },
    },
    {
      id: 'TIU-V01-MD-05',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Analogi Kalimat Sejajar Dasar',
      stem: 'Kalimat yang memiliki pola hubungan sejajar dengan kalimat: "Penjahit menggunakan jarum untuk merangkai kain menjadi pakaian." adalah ....',
      options: [
        {
          key: 'A',
          text: 'Koki menggunakan kompor untuk mengolah bahan menjadi hidangan.',
          optionAnalysis:
            'Benar. Memiliki pemetaan peran identik: Pelaku (koki) + Alat (kompor) + Verba pengolahan (mengolah) + Bahan dasar (bahan) + Produk jadi (hidangan).',
        },
        {
          key: 'B',
          text: 'Dokter menggunakan obat untuk memeriksa pasien di rumah sakit.',
          optionAnalysis:
            'Salah. Obat bukan alat pemeriksaan (stetoskop), dan "di rumah sakit" menyatakan keterangan tempat, bukan transformasi bahan menjadi produk.',
        },
        {
          key: 'C',
          text: 'Guru menggunakan papan tulis untuk mengajar murid di kelas.',
          optionAnalysis:
            'Salah. Tidak mengandung pola transformasi bahan mentah menjadi produk akhir yang baru.',
        },
        {
          key: 'D',
          text: 'Petani menggunakan cangkul untuk memanen padi di sawah.',
          optionAnalysis:
            'Salah. Selain cangkul bukan alat memanen padi (melainkan mengolah tanah), "di sawah" adalah tempat, bukan hasil produk olahan.',
        },
        {
          key: 'E',
          text: 'Nelayan menggunakan perahu untuk berlayar menuju lautan luas.',
          optionAnalysis:
            'Salah. Perahu digunakan untuk transportasi berlayar menuju lokasi, tidak memetakan pola mengolah bahan menjadi produk.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Petakan setiap slot semantis kalimat soal ke dalam kerangka fungsi 5 unsur:\n$$[\\text{Pelaku}] \\xrightarrow{\\text{menggunakan}} [\\text{Alat}] \\xrightarrow{\\text{untuk}} [\\text{Verba Proses}] \\ [\\text{Bahan}] \\xrightarrow{\\text{menjadi}} [\\text{Produk}]$$\nSubstitusi pada opsi A: $[\\text{Koki}] \\to [\\text{kompor}] \\to [\\text{mengolah}] \\ [\\text{bahan}] \\to [\\text{hidangan}]$ menjaga kelima slot dan relasi logisnya secara utuh.',
        fastTrick:
          'Cek kata kunci penutup kalimat: **"... menjadi [produk]"**. Hanya opsi A yang memiliki transformasi bahan menjadi produk jadi.',
        trapWarning:
          'Jangan terkecoh dengan kalimat yang sekadar mirip struktur S-P-O-K (*"... di rumah sakit"*, *"... di kelas"*, *"... di sawah"*), karena keterangan tempat tidak sejajar dengan hasil produk.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-V01-HOTS-01',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rumpang Silang Profesi dan Alat Optik',
      stem: '... : TELESKOP = MIKROBIOLOG : ...',
      options: [
        {
          key: 'A',
          text: 'Astronom : Mikroskop',
          optionAnalysis:
            'Benar. Astronom menggunakan teleskop untuk mengamati benda langit, sejajar dengan mikrobiolog yang menggunakan mikroskop untuk mengamati jasad renik.',
        },
        {
          key: 'B',
          text: 'Astrolog : Stetoskop',
          optionAnalysis:
            'Salah. Astrolog bukan ilmuwan astronomi pengguna teleskop, dan stetoskop adalah alat dokter, bukan alat khas mikrobiolog.',
        },
        {
          key: 'C',
          text: 'Bintang : Bakteri',
          optionAnalysis:
            'Salah. Bintang dan bakteri adalah objek yang diamati (bukan profesi ilmuwan maupun alat ukurnya), sehingga kelas perannya tidak sejajar.',
        },
        {
          key: 'D',
          text: 'Observatorium : Laboratorium',
          optionAnalysis:
            'Salah. Keduanya adalah tempat/fasilitas kerja, padahal posisi 2 (Teleskop) adalah alat dan posisi 3 (Mikrobiolog) adalah profesi.',
        },
        {
          key: 'E',
          text: 'Astronom : Termometer',
          optionAnalysis:
            'Salah. Astronom benar menggunakan teleskop, tetapi alat khas mikrobiolog untuk melihat mikroorganisme adalah mikroskop, bukan termometer.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pada format rumpang silang $X : B = C : Y$, kunci kategori unsur dari dua kata yang sudah diketahui ($B = \\text{Teleskop}$ adalah alat optik; $C = \\text{Mikrobiolog}$ adalah profesi ilmuwan). Maka harus berlaku:\n$$X \\text{ (Profesi)} : \\text{Teleskop (Alat)} \\cong \\text{Mikrobiolog (Profesi)} : Y \\text{ (Alat)}$$\nProfesi ilmuwan pengguna teleskop adalah **Astronom** ($X$), dan alat optik khas mikrobiolog adalah **Mikroskop** ($Y$).',
        fastTrick:
          'Pasangkan diagonalnya: $C$ (Mikrobiolog) adalah **orang**, maka $X$ wajib **orang**; $B$ (Teleskop) adalah **alat**, maka $Y$ wajib **alat**.',
        trapWarning:
          'Hati-hati dengan pengecoh kemiripan bunyi kata seperti *Astrolog* (peramal perbintangan) vs *Astronom* (ilmuwan antariksa).',
      },
    },
    {
      id: 'TIU-V01-HOTS-02',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Analogi Tiga Kata Rantai Produksi',
      stem: 'BENANG : KAIN : BAJU = ... : ... : ...',
      options: [
        {
          key: 'A',
          text: 'Kayu : Papan : Lemari',
          optionAnalysis:
            'Benar. Benang ditenun menjadi kain lalu dijahit menjadi baju, sejajar dengan kayu digergaji menjadi papan lalu dirakit menjadi lemari.',
        },
        {
          key: 'B',
          text: 'Beras : Nasi : Piring',
          optionAnalysis:
            'Salah. Beras dimasak menjadi nasi memang benar, tetapi piring adalah wadah penyaji, bukan produk olahan lanjutan dari nasi.',
        },
        {
          key: 'C',
          text: 'Susu : Keju : Sapi',
          optionAnalysis:
            'Salah. Urutan rantai produksi tidak linear karena sapi adalah sumber penghasil susu yang ditempatkan di posisi akhir.',
        },
        {
          key: 'D',
          text: 'Batu : Semen : Rumah',
          optionAnalysis:
            'Salah. Semen bukan hasil pengolahan langsung dari satu bahan batu untuk dirakit menjadi rumah secara tunggal seperti benang–kain–baju.',
        },
        {
          key: 'E',
          text: 'Gandum : Roti : Tepung',
          optionAnalysis:
            'Salah. Tahap kedua dan ketiga tertukar posisi; seharusnya gandum digiling menjadi tepung terlebih dahulu baru dipanggang menjadi roti.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Model analogi 3 suku membentuk rantai transformasi material searah $A \\to B \\to C$:\n$$\\text{Benang (bahan dasar)} \\xrightarrow{\\text{diolah}} \\text{Kain (bahan antara)} \\xrightarrow{\\text{dibentuk}} \\text{Baju (produk jadi)}$$\nOpsi A mempertahankan ketiga tahap transformasi linear tanpa melompat ke wadah atau membalik urutan: $\\text{Kayu} \\to \\text{Papan} \\to \\text{Lemari}$.',
        fastTrick:
          'Uji transisi dua langkah sekaligus: **$B$ terbuat dari $A$**, dan **$C$ terbuat dari $B$**. Pada opsi E *roti tidak menjadi tepung*, dan pada opsi B *piring tidak terbuat dari nasi*.',
        trapWarning:
          'Pengecoh paling sering pada analogi 3 kata adalah **menukar posisi elemen 2 dan 3** (opsi E) atau mengganti produk akhir dengan **wadahnya** (opsi B).',
      },
    },
    {
      id: 'TIU-V01-HOTS-03',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Sifat Fisik Inheren vs Material (Arah Terbalik)',
      stem: 'GETAS : KACA = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Baja : Keras',
          optionAnalysis:
            'Salah. Urutan relasinya terbalik dari soal, yaitu Nomina material terlebih dahulu baru Adjektiva sifatnya.',
        },
        {
          key: 'B',
          text: 'Lentur : Rotan',
          optionAnalysis:
            'Benar. Getas (mudah pecah/retak) adalah sifat fisik inheren kaca, sejajar dengan lentur sebagai sifat fisik inheren rotan dalam urutan Adjektiva : Nomina.',
        },
        {
          key: 'C',
          text: 'Melengkung : Busur',
          optionAnalysis:
            'Salah. Melengkung merupakan verba/bentuk geometri benda, bukan sifat inheren material penyusunnya.',
        },
        {
          key: 'D',
          text: 'Tumpul : Asah',
          optionAnalysis:
            'Salah. Asah adalah tindakan untuk menghilangkan sifat tumpul, bukan benda material pemilik sifat.',
        },
        {
          key: 'E',
          text: 'Karat : Besi',
          optionAnalysis:
            'Salah. Karat adalah nomina hasil reaksi oksidasi pada besi, bukan adjektiva sifat fisik inheren.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Perhatikan kelas kata dan vektor pemetaannya: *getas* dalam KBBI berarti mudah pecah atau rapuh.\n$$\\text{Getas (Adjektiva sifat material)} \\xrightarrow{\\text{merupakan karakter inheren dari}} \\text{Kaca (Nomina material)}$$\nHanya opsi B yang memiliki struktur $\\text{Adjektiva sifat inheren} \\to \\text{Nomina material}$ yang searah: $\\text{Lentur} \\to \\text{Rotan}$.',
        fastTrick:
          'Tandai opsi A (*Baja : Keras*) sebagai jebakan terbalik dalam 2 detik! Cek kelas kata kiri: wajib **kata sifat (adjektiva)**, sehingga *Melengkung* (verba) dan *Karat* (nomina) langsung gugur.',
        trapWarning:
          'Peserta yang terburu-buru membaca dari kanan ke kiri sering memilih *Baja : Keras* karena maknanya benar tetapi urutannya terbalik.',
      },
    },
    {
      id: 'TIU-V01-HOTS-04',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Tempat Penyimpanan dan Perawatan Armada',
      stem: 'HANGGAR : PESAWAT = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Garasi : Sopir',
          optionAnalysis:
            'Salah. Garasi adalah tempat menyimpan kendaraan (mobil), bukan tempat menyimpan pengemudi (sopir).',
        },
        {
          key: 'B',
          text: 'Kapal : Galangan',
          optionAnalysis:
            'Salah. Galangan memang tempat pembuatan dan perbaikan kapal, tetapi urutan posisinya terbalik (Kendaraan : Tempat).',
        },
        {
          key: 'C',
          text: 'Depo : Kereta',
          optionAnalysis:
            'Benar. Hanggar adalah bangunan tempat menyimpan dan merawat pesawat, sejajar dengan depo sebagai tempat menyimpan dan merawat kereta api.',
        },
        {
          key: 'D',
          text: 'Landasan : Pesawat',
          optionAnalysis:
            'Salah. Landasan adalah jalur lepas landas/mendarat, bukan bangunan penyimpanan/perawatan, dan masih mengulang kata pesawat.',
        },
        {
          key: 'E',
          text: 'Pelabuhan : Penumpang',
          optionAnalysis:
            'Salah. Pelabuhan adalah tempat kapal bersandar serta naik-turunnya penumpang, bukan fasilitas perawatan kendaraan bagi penumpang.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Persempit relasi agar tidak sekadar "tempat kendaraan":\n$$\\text{Hanggar} \\xrightarrow{\\text{fasilitas penyimpanan dan perawatan}} \\text{Pesawat}$$\nOpsi C memenuhi ketepatan makna dan arah: $\\text{Depo} \\xrightarrow{\\text{fasilitas penyimpanan dan perawatan}} \\text{Kereta}$.',
        fastTrick:
          'Bedakan **tempat transit/berangkat** (*stasiun, bandara, pelabuhan*) dengan **bengkel/garasi penyimpanan** (*hanggar, depo, galangan*). Lalu pastikan urutannya **Tempat : Kendaraan**.',
        trapWarning:
          'Opsi B (*Kapal : Galangan*) memiliki relasi yang tepat secara makna, tetapi sengaja dibalik urutannya untuk menjebak peserta.',
      },
    },
    {
      id: 'TIU-V01-HOTS-05',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Antonim Arah Gerak Ilmiah',
      stem: 'SENTRIPETAL : SENTRIFUGAL = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Konvergen : Divergen',
          optionAnalysis:
            'Benar. Sentripetal (menuju pusat) berlawanan arah dengan sentrifugal (menjauhi pusat), sejajar dengan konvergen (mengumpul ke satu titik) yang berlawanan dengan divergen (menyebar menjauhi titik).',
        },
        {
          key: 'B',
          text: 'Kinetik : Mekanik',
          optionAnalysis:
            'Salah. Energi kinetik merupakan salah satu komponen pembentuk energi mekanik (relasi bagian–keseluruhan), bukan pasangan berlawanan arah.',
        },
        {
          key: 'C',
          text: 'Linear : Eksponensial',
          optionAnalysis:
            'Salah. Keduanya menyatakan perbedaan pola laju pertumbuhan fungsi, bukan pasangan vektor arah memusat dan menyebar.',
        },
        {
          key: 'D',
          text: 'Vertikal : Paralel',
          optionAnalysis:
            'Salah. Lawan dari vertikal adalah horizontal, sedangkan lawan dari paralel (sejajar) adalah berpotongan/tegak lurus.',
        },
        {
          key: 'E',
          text: 'Simetris : Geometris',
          optionAnalysis:
            'Salah. Keduanya bukan pasangan antonim; lawan kata dari simetris adalah asimetris.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Analisis makna leksikal dan arah vektornya:\n$$\\text{Sentripetal (arah masuk ke pusat)} \\longleftrightarrow \\text{Sentrifugal (arah keluar menjauhi pusat)}$$\nPasangan istilah ilmiah yang memuat pertentangan arah memusat vs menyebar secara simetris adalah $\\text{Konvergen (memusat)} \\longleftrightarrow \\text{Divergen (menyebar)}$.',
        fastTrick:
          'Cari pasangan istilah berpasangan prefiks yang benar-benar antonim arah (*kon-* bersama/memusat vs *di-/dis-* memisah/menyebar).',
        trapWarning:
          'Jangan memilih *Kinetik : Mekanik* atau *Vertikal : Paralel* hanya karena sama-sama berasal dari kosakata fisika/matematika.',
      },
    },
    {
      id: 'TIU-V01-HOTS-06',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Tindakan Preventif dan Dampak Negatif Dicegah',
      stem: 'KARANTINA : PENULARAN = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Vaksinasi : Kekebalan',
          optionAnalysis:
            'Salah. Kekebalan adalah hasil positif yang ingin dicapai oleh vaksinasi, bukan proses negatif yang dicegah.',
        },
        {
          key: 'B',
          text: 'Evakuasi : Korban',
          optionAnalysis:
            'Salah. Korban adalah pihak yang diselamatkan dalam evakuasi, bukan ancaman negatif yang dicegah terjadinya.',
        },
        {
          key: 'C',
          text: 'Inspeksi : Kerusakan',
          optionAnalysis:
            'Salah. Inspeksi adalah pemeriksaan untuk mendeteksi masalah, bukan tindakan pemutusan langsung terhadap penyebab kerusakan.',
        },
        {
          key: 'D',
          text: 'Sterilisasi : Kontaminasi',
          optionAnalysis:
            'Benar. Karantina dilakukan untuk mencegah proses penularan, sejajar dengan sterilisasi yang dilakukan untuk mencegah terjadinya kontaminasi.',
        },
        {
          key: 'E',
          text: 'Rehabilitasi : Bencana',
          optionAnalysis:
            'Salah. Rehabilitasi adalah pemulihan kondisi setelah bencana terjadi, bukan tindakan pencegahan sebelumnya.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Perjelas valensi positif–negatif dari relasi pencegahan:\n$$\\text{Karantina (Tindakan isolasi)} \\xrightarrow{\\text{dilakukan untuk mencegah proses negatif}} \\text{Penularan}$$\nPada opsi D, $\\text{Sterilisasi (Tindakan pembersihan kuman)} \\xrightarrow{\\text{dilakukan untuk mencegah proses negatif}} \\text{Kontaminasi}$ memiliki valensi dan mekanisme pencegahan yang identik.',
        fastTrick:
          'Uji dengan kata **"mencegah"** dan pastikan kata kanan bermakna **proses negatif**: *Karantina mencegah penularan* $\\cong$ *Sterilisasi mencegah kontaminasi* (bukan *mencegah kekebalan* atau *mencegah korban*).',
        trapWarning:
          'Opsi A (*Vaksinasi : Kekebalan*) menjebak karena sama-sama bertema kesehatan, padahal relasinya **tindakan : tujuan positif**, bukan **tindakan : ancaman dicegah**.',
      },
    },
    {
      id: 'TIU-V01-HOTS-07',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pencipta Karya vs Peran Seni Lainnya',
      stem: 'KOREOGRAFER : TARI = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Konduktor : Orkestra',
          optionAnalysis:
            'Salah. Konduktor adalah pemimpin pertunjukan musik (dirigen), bukan pencipta komposisi karyanya.',
        },
        {
          key: 'B',
          text: 'Kurator : Lukisan',
          optionAnalysis:
            'Salah. Kurator bertugas menyeleksi, menata, dan merawat koleksi pameran, bukan pelukis yang mencipta lukisan.',
        },
        {
          key: 'C',
          text: 'Komponis : Musik',
          optionAnalysis:
            'Benar. Koreografer adalah pencipta/penggubah karya seni tari, sejajar dengan komponis sebagai pencipta/penggubah karya seni musik.',
        },
        {
          key: 'D',
          text: 'Aktor : Naskah',
          optionAnalysis:
            'Salah. Aktor adalah pemeran yang membawakan peran berdasarkan naskah, bukan penulis/pencipta naskah tersebut.',
        },
        {
          key: 'E',
          text: 'Kritikus : Sastra',
          optionAnalysis:
            'Salah. Kritikus adalah pengulas dan penilai mutu karya sastra, bukan sastrawan penciptanya.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Semua opsi berada dalam domain seni (asosiasi tematik semu), sehingga pembeda utamanya adalah **fungsi spesifik sang pelaku** terhadap bidang seninya:\n$$\\text{Koreografer} \\xrightarrow{\\text{menciptakan/menggubah komposisi}} \\text{Tari}$$\nPelaku yang berperan sebagai pencipta karya pada cabang seni adalah **Komponis** untuk **Musik** (bukan pemimpin pertunjukan, penyeleksi pameran, pemeran, maupun pengulas).',
        fastTrick:
          'Kunci kata kerjanya: **"menciptakan"**. Konduktor hanya *memimpin*, kurator *menyeleksi*, aktor *memerankan*, kritikus *mengulas*—hanya **komponis** yang *menciptakan* musik.',
        trapWarning:
          'Soal bertipe asosiasi tematik semu sengaja mengisi kelima opsi dengan kosakata seni agar peserta yang membuat jembatan terlalu umum (*"berkaitan dengan seni"*) bingung memilih.',
      },
    },
    {
      id: 'TIU-V01-HOTS-08',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Organ Tubuh dan Penyakit Peradangannya',
      stem: 'HATI : HEPATITIS = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Lambung : Gastritis',
          optionAnalysis:
            'Benar. Hepatitis adalah penyakit peradangan spesifik pada organ hati, sejajar dengan gastritis sebagai peradangan pada dinding organ lambung.',
        },
        {
          key: 'B',
          text: 'Jantung : Stetoskop',
          optionAnalysis:
            'Salah. Stetoskop adalah alat pemeriksa detak jantung, bukan penyakit peradangan pada jantung.',
        },
        {
          key: 'C',
          text: 'Tulang : Kalsium',
          optionAnalysis:
            'Salah. Kalsium adalah mineral penyusun kepadatan tulang, bukan penyakit tulang.',
        },
        {
          key: 'D',
          text: 'Paru : Oksigen',
          optionAnalysis:
            'Salah. Oksigen adalah gas yang diikat/dipertukarkan dalam paru-paru, bukan nama gangguan kesehatan.',
        },
        {
          key: 'E',
          text: 'Ginjal : Dialisis',
          optionAnalysis:
            'Salah. Dialisis adalah prosedur terapi medis (cuci darah) akibat gagal ginjal, bukan nama penyakit radang ginjal.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Identifikasi relasi medis antara organ anatomi dan patologi peradangannya (berakhiran *-itis*):\n$$\\text{Hati (Organ)} \\xrightarrow{\\text{mengalami radang bernama}} \\text{Hepatitis (Penyakit)}$$\nOpsi A memetakan organ **Lambung** ke penyakit peradangannya, yaitu **Gastritis**.',
        fastTrick:
          'Kenali sufiks medis **"-itis"** yang berarti *peradangan*: *Hepat-itis* (radang hati) $\\cong$ *Gastr-itis* (radang lambung).',
        trapWarning:
          'Opsi E (*Ginjal : Dialisis*) sering mengecoh peserta yang tidak membedakan antara **nama penyakit** (*nefritis*) dengan **nama tindakan terapi** (*dialisis*).',
      },
    },
    {
      id: 'TIU-V01-HOTS-09',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Proses Perubahan Wujud ke Keadaan Akhir',
      stem: 'MENGUAP : GAS = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Membeku : Padat',
          optionAnalysis:
            'Benar. Menguap adalah proses perubahan wujud yang menghasilkan zat berwujud gas, sejajar dengan membeku sebagai proses yang menghasilkan zat berwujud padat.',
        },
        {
          key: 'B',
          text: 'Mencair : Es',
          optionAnalysis:
            'Salah. Es adalah benda padat sebelum mencair, bukan wujud akhir hasil pencairan (seharusnya cair/air).',
        },
        {
          key: 'C',
          text: 'Menyublim : Cair',
          optionAnalysis:
            'Salah. Menyublim adalah perubahan wujud langsung dari padat menjadi gas, tidak melewati wujud cair.',
        },
        {
          key: 'D',
          text: 'Mendidih : Panas',
          optionAnalysis:
            'Salah. Panas adalah energi/kondisi suhu penyebab mendidih, bukan wujud materi akhir (padat/cair/gas).',
        },
        {
          key: 'E',
          text: 'Mengembun : Uap',
          optionAnalysis:
            'Salah. Uap adalah wujud awal (gas) sebelum mengalami pengembunan menjadi zat cair.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Petakan proses fisika terhadap **wujud akhir** materi yang dihasilkan:\n$$\\text{Menguap (Proses)} \\xrightarrow{\\text{menghasilkan wujud akhir}} \\text{Gas (Wujud)}$$\nPada opsi A, $\\text{Membeku (Proses)} \\xrightarrow{\\text{menghasilkan wujud akhir}} \\text{Padat (Wujud)}$ sesuai hukum perubahan fase zat.',
        fastTrick:
          'Pastikan kata kanan adalah **wujud hasil akhir** (*padat/cair/gas*), bukan **wujud asal** (*Es* pada mencair, *Uap* pada mengembun) dan bukan suhu (*Panas*).',
        trapWarning:
          'Jebakan klasik pada soal fisika-verbal adalah menaruh **bahan awal sebelum proses** (*Mencair : Es*, *Mengembun : Uap*) di posisi hasil.',
      },
    },
    {
      id: 'TIU-V01-HOTS-10',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Morfologi Kesengajaan vs Ketidaksengajaan',
      stem: 'MEMAKAN : TERMAKAN = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Membawa : Terbawa',
          optionAnalysis:
            'Benar. Memakan bermakna tindakan aktif disengaja sedangkan termakan bermakna tidak sengaja dimakan, sejajar dengan membawa (sengaja) dan terbawa (ikut terangkut tanpa sengaja).',
        },
        {
          key: 'B',
          text: 'Mengambil : Diambil',
          optionAnalysis:
            'Salah. Imbuhan pasif "diambil" tetap menyatakan tindakan yang disengaja oleh pelaku, bukan unsur ketidaksengajaan.',
        },
        {
          key: 'C',
          text: 'Membaca : Pembaca',
          optionAnalysis:
            'Salah. Relasinya adalah verba tindakan dengan nomina pelakunya, bukan pasangan sengaja–tidak sengaja.',
        },
        {
          key: 'D',
          text: 'Melihat : Penglihatan',
          optionAnalysis:
            'Salah. Penglihatan adalah nomina kemampuan/proses indra, bukan bentuk pasif ketidaksengajaan.',
        },
        {
          key: 'E',
          text: 'Menendang : Tendangan',
          optionAnalysis:
            'Salah. Tendangan merupakan nomina hasil tindakan menendang, bukan bentuk verba pasif ketidaksengajaan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Analisis fungsi gramatikal prefiks *me-* dan *ter-* dalam morfologi Bahasa Indonesia:\n$$\\text{me- + kata dasar (aktif sengaja)} \\xrightarrow{\\text{bergeser menjadi}} \\text{ter- + kata dasar (pasif tak sengaja)}$$\nPasangan $\\text{Membawa} \\to \\text{Terbawa}$ mereplikasi pergeseran semantis dari tindakan berkehendak menjadi peristiwa tanpa sengaja.',
        fastTrick:
          'Cocokkan pola imbuhan **me- : ter-** dengan makna **"tidak sengaja"**: *termakan* = tak sengaja dimakan $\\cong$ *terbawa* = tak sengaja dibawa.',
        trapWarning:
          'Jangan menyamakan prefiks *ter-* (ketidaksengajaan) dengan prefiks *di-* (*Mengambil : Diambil*), karena *di-* tetap menunjukkan perbuatan yang disengaja.',
      },
    },
    {
      id: 'TIU-V01-HOTS-11',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Analogi Kalimat Sejajar Kondisional Konjungtif',
      stem: 'Pernyataan yang memiliki pola penalaran paling sejajar dengan kalimat: "Tanaman akan layu apabila kekurangan air dan terpapar panas berlebih." adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mesin akan cepat aus apabila kekurangan pelumas dan beroperasi pada suhu ekstrem.',
          optionAnalysis:
            'Benar. Mempertahankan struktur kondisional konjungtif: [Kerusakan entitas] terjadi apabila [kekurangan kebutuhan vital] DAN [kondisi operasional ekstrem].',
        },
        {
          key: 'B',
          text: 'Siswa tidak akan naik kelas apabila rajin belajar atau aktif berdiskusi.',
          optionAnalysis:
            'Salah. Selain secara kausal kontradiktif (rajin belajar justru membuat naik kelas), kalimat ini memakai konjungsi disjungtif "atau", bukan "dan".',
        },
        {
          key: 'C',
          text: 'Perusahaan meraih laba tinggi meskipun biaya operasional membengkak dan penjualan menurun.',
          optionAnalysis:
            'Salah. Menggunakan konjungsi pertentangan "meskipun" (hasil positif muncul di tengah kondisi negatif), bukan syarat sebab-akibat "apabila".',
        },
        {
          key: 'D',
          text: 'Jembatan akan tetap kokoh apabila tidak ada pemeliharaan berkala dan beban kendaraan berlebih.',
          optionAnalysis:
            'Salah. Secara logika sebab-akibat tidak konsisten karena pengabaian pemeliharaan dan beban berlebih justru merusak jembatan, bukan membuatnya kokoh.',
        },
        {
          key: 'E',
          text: 'Atlet akan memenangkan pertandingan sebelum berlatih keras dan menjaga pola makan.',
          optionAnalysis:
            'Salah. Menggunakan konjungsi penanda waktu "sebelum", bukan hubungan syarat kondisional "apabila".',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Ubah pernyataan soal menjadi bentuk proposisi logis dengan $P$ dan $Q$ sebagai pemicu defisit/ekstrem serta $R$ sebagai dampak degradasi:\n$$(P_{\\text{kurang}} \\land Q_{\\text{ekstrem}}) \\implies R_{\\text{rusak/layu}}$$\nHanya opsi A yang menjaga kesetaraan operator logika konjungtif ($\\land$ / *dan*), konjungsi syarat (*apabila*), serta arah kausalitas kerusakan akibat kombinasi defisit pelumas dan suhu ekstrem.',
        fastTrick:
          'Cek dua penanda sekaligus: (1) kata hubung syarat **"apabila ... dan ..."**, serta (2) **kewajaran logis** bahwa dua kondisi buruk menghasilkan kerusakan.',
        trapWarning:
          'Jangan hanya mencocokkan struktur sintaksis tanpa membaca konsistensi maknanya (seperti pada opsi B dan D yang membalik kewajaran sebab-akibat).',
      },
    },
    {
      id: 'TIU-V01-HOTS-12',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Analogi Kalimat Sejajar Sekuens Perancang–Eksekutor',
      stem: 'Pilihlah kalimat yang memiliki kesetaraan pola hubungan paling tepat dengan kalimat: "Arsitek merancang denah bangunan menggunakan perangkat lunak sebelum kontraktor membangun gedung."',
      options: [
        {
          key: 'A',
          text: 'Komponis menggubah partitur lagu menggunakan piano sebelum orkestra memainkan simfoni.',
          optionAnalysis:
            'Benar. Komponis (perancang konsep) menghasilkan partitur (cetak biru) memakai alat bantu (piano) sebelum orkestra (eksekutor) mewujudkan simfoni (karya akhir).',
        },
        {
          key: 'B',
          text: 'Dokter mendiagnosis penyakit pasien menggunakan stetoskop setelah perawat mencatat keluhan.',
          optionAnalysis:
            'Salah. Konjungsi waktunya terbalik ("setelah", bukan "sebelum"), dan dokter bukan pembuat cetak biru yang dieksekusi perawat menjadi bangunan karya.',
        },
        {
          key: 'C',
          text: 'Koki memasak hidangan utama menggunakan kompor agar pelanggan dapat menikmati makanan.',
          optionAnalysis:
            'Salah. Menggunakan konjungsi tujuan "agar" dan pelaku utama langsung mengeksekusi produk akhir tanpa tahapan perancangan cetak biru oleh pihak terpisah.',
        },
        {
          key: 'D',
          text: 'Hakim memutuskan perkara hukum menggunakan palu sidang ketika jaksa membacakan tuntutan.',
          optionAnalysis:
            'Salah. Memakai relasi waktu bersamaan ("ketika") serta secara prosedural keliru karena tuntutan dibacakan sebelum putusan, bukan sebaliknya.',
        },
        {
          key: 'E',
          text: 'Penulis mencetak buku novel menggunakan mesin cetak sebelum editor menyunting naskah.',
          optionAnalysis:
            'Salah. Alur logika produksinya terbalik: penyuntingan naskah oleh editor harus dilakukan sebelum pencetakan buku, bukan sesudahnya.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Petakan rantai peran dan urutan waktu (*temporal precedence*) kalimat stimulus:\n$$[\\text{Konseptor}] \\to [\\text{Rancangan Tertulis}] \\ (\\text{via } [\\text{Alat}]) \\xrightarrow{\\text{sebelum}} [\\text{Eksekutor}] \\to [\\text{Karya Akhir}]$$\nOpsi A memetakan $[\\text{Komponis}] \\to [\\text{partitur lagu}] \\ (\\text{via } [\\text{piano}]) \\xrightarrow{\\text{sebelum}} [\\text{orkestra}] \\to [\\text{simfoni}]$ dengan urutan prosedural yang valid.',
        fastTrick:
          'Eliminasi langsung opsi yang tidak memakai konjungsi **"sebelum"** (opsi B, C, D), lalu uji kewajaran urutan proses pada dua opsi tersisa (opsi E terbalik karena mencetak sebelum menyunting).',
        trapWarning:
          'Opsi E memakai kata *"sebelum"* sehingga tampak mirip secara permukaan, padahal urutan kerjanya tidak masuk akal.',
      },
    },
    {
      id: 'TIU-V01-HOTS-13',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Analogi Kalimat Sejajar Proporsional Berbalik Nilai',
      stem: 'Kalimat yang memiliki pola hubungan logis sejajar dengan: "Semakin tinggi kecepatan kendaraan, semakin pendek waktu tempuh yang dibutuhkan untuk jarak yang sama." adalah ....',
      options: [
        {
          key: 'A',
          text: 'Semakin banyak pekerja yang terlibat, semakin sedikit waktu yang dibutuhkan untuk menyelesaikan proyek yang sama.',
          optionAnalysis:
            'Benar. Menyatakan hubungan berbalik nilai: kenaikan jumlah pekerja menurunkan waktu pengerjaan untuk beban proyek (invarian) yang sama.',
        },
        {
          key: 'B',
          text: 'Semakin besar intensitas belajar seorang peserta, semakin tinggi pula peluang kelulusannya.',
          optionAnalysis:
            'Salah. Menyatakan korelasi berbanding lurus (senilai): kenaikan variabel pertama diikuti kenaikan variabel kedua.',
        },
        {
          key: 'C',
          text: 'Semakin mahal harga suatu barang mewah, semakin meningkat pula gengsi pemiliknya.',
          optionAnalysis:
            'Salah. Menggambarkan korelasi positif/senilai antara harga dan gengsi, bukan hubungan berbalik nilai.',
        },
        {
          key: 'D',
          text: 'Semakin luas lahan pertanian yang digarap, semakin banyak hasil panen yang diperoleh.',
          optionAnalysis:
            'Salah. Menggambarkan perbandingan senilai: luas lahan naik mengakibatkan hasil panen ikut naik.',
        },
        {
          key: 'E',
          text: 'Semakin sering mesin digunakan tanpa perawatan, semakin tinggi risiko kerusakannya.',
          optionAnalysis:
            'Salah. Menunjukkan korelasi searah/senilai: frekuensi pemakaian tanpa perawatan naik menyebabkan risiko kerusakan naik.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Kalimat stimulus mendeskripsikan hukum perbandingan berbalik nilai $s = v \\cdot t$ dengan konstanta $s$ tetap:\n$$X \\uparrow \\implies Y \\downarrow \\quad (\\text{dengan syarat besaran } Z \\text{ konstan})$$\nOpsi A mereplikasi hubungan berbalik nilai tersebut secara matematis ($W = n \\cdot t$ dengan beban proyek $W$ tetap): jumlah pekerja naik ($X \\uparrow$) menyebabkan waktu pengerjaan turun ($Y \\downarrow$).',
        fastTrick:
          'Cek arah perubahan kedua klausa: soal berpola **"Semakin tinggi $\\to$ semakin pendek"** (berlawanan arah: $\\uparrow \\Rightarrow \\downarrow$). Keempat opsi lain berpola searah ($\\uparrow \\Rightarrow \\uparrow$).',
        trapWarning:
          'Jangan terkecoh oleh kerangka *"Semakin ..., semakin ..."* saja—selalu periksa apakah kedua besaran bergerak **searah (senilai)** atau **berlawanan arah (berbalik nilai)**.',
      },
    },
    {
      id: 'TIU-V01-HOTS-14',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Sikap Negatif Penghambat Nilai Sosial',
      stem: 'APATIS : PARTISIPASI = ... : ...',
      options: [
        {
          key: 'A',
          text: 'Egois : Solidaritas',
          optionAnalysis:
            'Benar. Sikap apatis (tidak peduli) menghambat terwujudnya partisipasi, sejajar dengan sikap egois yang menghambat terwujudnya solidaritas.',
        },
        {
          key: 'B',
          text: 'Jujur : Kepercayaan',
          optionAnalysis:
            'Salah. Kejujuran justru membangun dan menumbuhkan kepercayaan (relasi penguatan positif), bukan menghambatnya.',
        },
        {
          key: 'C',
          text: 'Korupsi : Kemiskinan',
          optionAnalysis:
            'Salah. Korupsi memicu/memperparah kemiskinan (relasi sebab–akibat negatif), bukan sikap yang meniadakan nilai positif.',
        },
        {
          key: 'D',
          text: 'Kolaborasi : Egois',
          optionAnalysis:
            'Salah. Selain urutan kelas kata terbalik (Nomina positif : Adjektiva negatif), arah hambatannya pun berlawanan.',
        },
        {
          key: 'E',
          text: 'Peduli : Empati',
          optionAnalysis:
            'Salah. Sikap peduli selaras dan memperkuat empati, bukan meniadakannya.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Analisis valensi sikap dan dampaknya terhadap nilai sosial:\n$$\\text{Apatis (Adjektiva sikap negatif)} \\xrightarrow{\\text{menghambat/merusak}} \\text{Partisipasi (Nomina nilai positif)}$$\nPada opsi A, $\\text{Egois (Adjektiva sikap negatif)} \\xrightarrow{\\text{menghambat/merusak}} \\text{Solidaritas (Nomina nilai positif)}$ memiliki arah, valensi, dan kelas kata yang sepadan.',
        fastTrick:
          'Cek tanda valensi $[\\text{Negatif}] \\xrightarrow{\\text{merusak}} [\\text{Positif}]$. Opsi B dan E ($+ \\to +$), opsi C ($- \\to -$), dan opsi D ($+ \\to -$) langsung gugur.',
        trapWarning:
          'Opsi D (*Kolaborasi : Egois*) memiliki kontras makna yang mirip, tetapi membalik urutan nilai positif dan sikap negatifnya.',
      },
    },
    {
      id: 'TIU-V01-HOTS-15',
      moduleId: 'TIU-V01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Analogi Kalimat Sejajar Risiko dan Mitigasi Pengecualian',
      stem: 'Manakah kalimat yang paling sejajar secara logika dengan pernyataan: "Data rahasia instansi berisiko bocor apabila pegawai mengabaikan enkripsi, kecuali sistem firewall memblokir akses asing secara otomatis."',
      options: [
        {
          key: 'A',
          text: 'Kebakaran gedung dapat meluas apabila penghuni lalai mematikan kompor, kecuali alat penyiram air aktif memadamkan api secara otomatis.',
          optionAnalysis:
            'Benar. Memetakan struktur persis sama: [Risiko bencana] terjadi apabila [kelalaian manusia], kecuali [sistem mitigasi teknis] bekerja secara otomatis.',
        },
        {
          key: 'B',
          text: 'Banjir akan surut apabila hujan berhenti turun, asalkan warga membuang sampah pada tempatnya.',
          optionAnalysis:
            'Salah. Menyatakan kondisi pemulihan positif dengan dua syarat pendukung ("apabila ... asalkan"), bukan risiko akibat kelalaian yang dicegah pengecualian.',
        },
        {
          key: 'C',
          text: 'Pesawat akan mendarat tepat waktu apabila cuaca cerah dan menara pengawas memberi izin terbang.',
          optionAnalysis:
            'Salah. Merupakan kalimat syarat konjungtif untuk hasil normal/positif, tanpa klausa mitigasi pengecualian ("kecuali").',
        },
        {
          key: 'D',
          text: 'Listrik rumah padam apabila terjadi korsleting, sehingga pemilik rumah harus memanggil teknisi.',
          optionAnalysis:
            'Salah. Menggunakan relasi sebab–tindakan lanjutan pasca-kejadian ("sehingga"), bukan mekanisme pencegahan pengecualian.',
        },
        {
          key: 'E',
          text: 'Tanaman tetap tumbuh subur meskipun kemarau panjang melanda, karena petani menggunakan sistem irigasi tetes.',
          optionAnalysis:
            'Salah. Menggunakan pola pertentangan ("meskipun ... karena") untuk hasil positif, bukan risiko kerusakan dengan syarat pengecualian.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Urai proposisi kompleks kalimat soal menjadi tiga klausa berstruktur logis:\n$$R_{\\text{risiko}} \\iff P_{\\text{kelalaian}} \\land \\neg Q_{\\text{proteksi otomatis}}$$\nArtinya, dampak negatif $R$ muncul apabila syarat kelalaian $P$ terpenuhi dan tidak dihentikan oleh mekanisme proteksi otomatis $Q$ (ditandai konjungsi **kecuali**). Hanya opsi A yang mempertahankan skema $(R_{\\text{kebakaran}}, P_{\\text{lalai kompor}}, Q_{\\text{sprinkler otomatis}})$ beserta seluruh operator logikanya.',
        fastTrick:
          'Kunci tiga penanda struktural: **[Risiko negatif] + "apabila" [kelalaian] + "kecuali" [proteksi otomatis]**. Opsi B–E langsung gugur pada uji konjungsi *"kecuali"*.',
        trapWarning:
          'Jangan terkecoh oleh opsi D (*"apabila ... sehingga"*) atau E (*"meskipun ... karena"*); dalam logika proposisi, **"kecuali"** berfungsi sebagai negasi syarat ($\\land \\neg Q$) yang berbeda total dari *"sehingga"* maupun *"karena"*.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-V01-01',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Apa 3 syarat mutlak agar analogi $A : B = C : D$ dinyatakan valid secara logis?',
      back: '1. Tipe relasi semantis identik ($R_1 = R_2$)\n2. Arah pemetaan sama ($A \\to B$, bukan dibalik $D \\to C$)\n3. Kelas kata sejajar (Nomina, Verba, Adjektiva cocok di kedua sisi)',
      memoryHook: '3S Analogi: Relasi Sama, Arah Searah, Kelas Kata Setara.',
    },
    {
      id: 'FC-TIU-V01-02',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Mengapa kita dilarang membuat jembatan kalimat umum seperti "A berhubungan dengan B" atau "A membutuhkan B"?',
      back: 'Karena kata penghubung yang terlalu longgar akan meloloskan lebih dari satu opsi jawaban (asosiasi tematik semu). Gunakan verba spesifik seperti "mengukur", "mencegah", "menciptakan", atau "diolah menjadi".',
      memoryHook: 'Jembatan kabur = terjebak dua opsi! Pakai kata kerja paling tajam.',
    },
    {
      id: 'FC-TIU-V01-03',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Bagaimana cara mendeteksi jebakan "Arah Terbalik ($B \\to A$)" dalam 3 detik?',
      back: 'Uji urutan posisi kiri dan kanan: jika soal berpola [Sifat : Benda] (mis. Getas : Kaca), langsung coret opsi yang berpola [Benda : Sifat] (mis. Baja : Keras) meski maknanya tampak cocok.',
      memoryHook: 'Kiri ke kanan jangan tertukar: Sifat-Benda tidak sama dengan Benda-Sifat.',
    },
    {
      id: 'FC-TIU-V01-04',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Apa perbedaan jebakan antara "Alat Ukur : Besaran" dan "Alat Ukur : Satuan"?',
      back: 'Termometer : Suhu adalah [Alat : Besaran], sedangkan Termometer : Celcius atau Timbangan : Kilogram adalah [Alat : Satuan]. Keduanya tidak sejajar.',
      memoryHook: 'Suhu/Massa/Waktu = Besaran; Celcius/Kilogram/Menit = Satuan (jebakan!).',
    },
    {
      id: 'FC-TIU-V01-05',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Bagaimana strategi menyelesaikan soal analogi rumpang silang berbentuk `... : B = C : ...`?',
      back: 'Identifikasi peran/kategori B dan C yang sudah ada. Jika B = Alat dan C = Profesi, maka rumpang kiri wajib Profesi (pengguna B) dan rumpang kanan wajib Alat (digunakan C).',
      memoryHook: 'Diagonal sejajar: Rumpang-1 ikut kategori C, Rumpang-2 ikut kategori B.',
    },
    {
      id: 'FC-TIU-V01-06',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Bagaimana cara membedakan pasangan Gradasi Intensitas ($A < B$) dengan Sinonim Setara ($A \\approx B$)?',
      back: 'Uji dengan menyisipkan kata "sangat": jika $B$ berarti "sangat $A$" (mis. Murka = sangat marah; Panas = sangat hangat), itu gradasi. Jika sederajat (Cerdas $\\approx$ Pintar), itu sinonim.',
      memoryHook: 'Tes kata "SANGAT": Panas = sangat hangat (Gradasi); Pintar != sangat cerdas (Sinonim).',
    },
    {
      id: 'FC-TIU-V01-07',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Apa jebakan tersering pada Analogi 3 Kata Berantai (`A : B : C`)?',
      back: '1. Menukar urutan tahap ke-2 dan ke-3 (mis. Gandum : Roti : Tepung)\n2. Menyelipkan wadah di posisi ke-3 alih-alih produk olahan (mis. Beras : Nasi : Piring).',
      memoryHook: 'Cek berantai: B dibuat dari A, dan C dibuat dari B (bukan wadahnya!).',
    },
    {
      id: 'FC-TIU-V01-08',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Pada analogi profesi seni seperti `Koreografer : Tari`, mengapa `Konduktor : Orkestra` dan `Kurator : Lukisan` salah?',
      back: 'Koreografer adalah **pencipta/penggubah** karya tari (setara Komponis : Musik). Konduktor hanya memimpin pertunjukan, sedangkan kurator menyeleksi pameran.',
      memoryHook: 'Pencipta karya != Pemimpin/Penyeleksi/Penilai karya.',
    },
    {
      id: 'FC-TIU-V01-09',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Apa makna prefiks `me-` vs `ter-` pada pasangan morfologi seperti `Memakan : Termakan`?',
      back: '`me-` menyatakan tindakan aktif yang disengaja, sedangkan `ter-` menyatakan keadaan pasif akibat ketidaksengajaan (berbeda dari `di-` yang tetap bermakna sengaja).',
      memoryHook: 'me- = sengaja; ter- = tak sengaja (jangan tertukar dengan di-).',
    },
    {
      id: 'FC-TIU-V01-10',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Apa langkah tercepat menaklukkan soal Analogi Kalimat Sejajar yang panjang?',
      back: 'Jangan baca berulang secara utuh! Ekstrak kerangka slotnya: `[Pelaku/Kondisi] + [Konjungsi Logis] + [Hasil/Dampak]`, lalu eliminasi opsi yang konjungsi atau arah kausalnya berbeda.',
      memoryHook: 'Kunci slot + kunci konjungsi (apabila, sebelum, kecuali, semakin).',
    },
    {
      id: 'FC-TIU-V01-11',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Pada kalimat `Semakin A, semakin B`, jebakan apa yang wajib diperiksa?',
      back: 'Periksa arah korelasinya: apakah **senilai** ($A \\uparrow \\implies B \\uparrow$) atau **berbalik nilai** ($A \\uparrow \\implies B \\downarrow$) dengan besaran ketiga yang konstan.',
      memoryHook: 'Amati panahnya: naik-naik (senilai) vs naik-turun (berbalik nilai).',
    },
    {
      id: 'FC-TIU-V01-12',
      moduleId: 'TIU-V01',
      category: 'TIU',
      front: 'Apa fungsi logika kata `kecuali` pada kalimat `Risiko R terjadi apabila P lalai, kecuali Q aktif`?',
      back: 'Menyatakan syarat mitigasi pengecualian ($R \\iff P \\land \\neg Q$): risiko hanya terjadi jika kelalaian terjadi DAN sistem proteksi $Q$ tidak aktif.',
      memoryHook: '"Kecuali" = rem pengaman ($\\land \\neg Q$), bukan akibat ("sehingga").',
    },
  ],
};
