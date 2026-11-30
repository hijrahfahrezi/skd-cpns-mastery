import { StudyModule } from '@/types/skd';

export const twk07BahasaNegara: StudyModule = {
  id: 'TWK-07',
  category: 'TWK',
  order: 7,
  title: 'Bahasa Negara & EYD V',
  subtitle:
    'Kedudukan Bahasa Indonesia, kaidah EYD Edisi V, kata baku, kalimat efektif, ide pokok paragraf, dan tata naskah.',
  estimatedMinutes: 60,
  blueprint: [
    {
      type: 'timeline',
      title: '1. Urutan Sejarah, Aturan Ejaan, dan Undang-Undang Bahasa Indonesia',
      events: [
        {
          date: '28 Oktober 1928',
          title: 'Ikrar Sumpah Pemuda: Bahasa Persatuan',
          significance:
            'Butir ketiga **Sumpah Pemuda** berbunyi: "Menjunjung bahasa persatuan, bahasa Indonesia." Pada momen ini, **bahasa Melayu Riau** resmi diangkat menjadi bahasa pemersatu di tengah ratusan bahasa daerah di Indonesia.',
        },
        {
          date: '18 Agustus 1945',
          title: 'Penetapan Bahasa Negara dalam UUD 1945 (Pasal 36)',
          significance:
            '**PPKI** mengesahkan **UUD 1945**. Dalam **Bab XV Pasal 36 UUD 1945** tertulis jelas: "Bahasa Negara ialah Bahasa Indonesia." Artinya, Bahasa Indonesia berubah dari sekadar bahasa pergaulan dan perjuangan menjadi **bahasa resmi negara** yang sah secara hukum.',
        },
        {
          date: '1901 – 1972',
          title: 'Perubahan Ejaan: van Ophuijsen, Suwandi (Republik), hingga EYD I',
          significance:
            'Aturan ejaan berubah dalam tiga tahap. Pertama, **Ejaan van Ophuijsen (1901)** memakai huruf **oe**, **dj**, **tj**, dan **j**. Kedua, **Ejaan Suwandi** atau **Ejaan Republik (1947)** mengubah **oe** menjadi **u**, memakai huruf **k** untuk bunyi henti di akhir kata, dan angka **2** untuk kata ulang (misalnya "anak2"). Ketiga, pada **16 Agustus 1972** lewat **Keputusan Presiden No. 57 Tahun 1972**, berlaku **EYD Edisi I** (Ejaan Bahasa Indonesia yang Disempurnakan) yang mengubah **dj** menjadi **j**, **tj** menjadi **c**, **j** menjadi **y**, dan **ch** menjadi **kh**.',
        },
        {
          date: '9 Juli 2009',
          title: 'Pengesahan UU No. 24 Tahun 2009 tentang Bendera, Bahasa, Lambang Negara, dan Lagu Kebangsaan',
          significance:
            '**UU No. 24 Tahun 2009 Pasal 25–45** mengatur kewajiban memakai Bahasa Indonesia. Bahasa Indonesia wajib dipakai dalam peraturan pemerintah, dokumen resmi negara, serta pidato resmi presiden dan pejabat di dalam maupun luar negeri. Aturan ini juga berlaku pada acara resmi di Indonesia dan perjanjian kerja sama dengan pihak luar negeri.',
        },
        {
          date: '30 September 2019',
          title: 'Perpres No. 63 Tahun 2019 tentang Penggunaan Bahasa Indonesia',
          significance:
            '**Perpres No. 63 Tahun 2019** berisi aturan pelaksanaan dari **UU No. 24 Tahun 2009**. Isinya mewajibkan adanya naskah Bahasa Indonesia dalam perjanjian kerja sama antarnegara (baik dua negara maupun banyak negara). Bahasa Indonesia juga wajib dipakai untuk nama gedung, merek dagang, nama lembaga, rambu jalan, dan keterangan pada barang atau jasa.',
        },
        {
          date: '16 Agustus 2022',
          title: 'Berlakunya EYD Edisi V (Keputusan Kepala Badan Bahasa No. 0424/I/BS.00.01/2022)',
          significance:
            '**EYD Edisi V** menggantikan **PUEBI (2015)** dan ditetapkan lewat **Keputusan Kepala Badan Bahasa No. 0424/I/BS.00.01/2022**. Pembaruan utamanya adalah penambahan **monoftong** (dua huruf vokal yang dibaca satu bunyi vokal tunggal), yaitu **eu**. Aturan ini juga merapikan cara menulis **bentuk terikat** (kata atau imbuhan yang digabung, termasuk **maha-** dan serapan asing), huruf kapital pada julukan atau nama diri, serta tanda baca.',
        },
      ],
    },
    {
      type: 'comparison_table',
      title: '2. Perbandingan Aturan Baru EYD Edisi V dan Edisi Sebelumnya',
      headers: ['Aspek Kaidah', 'Kaidah Edisi Sebelumnya (PUEBI/Lama)', 'Kaidah Resmi EYD Edisi V (Terbaru)', 'Contoh Penerapan Benar'],
      rows: [
        [
          'Monoftong Baru',
          'Hanya mengenal diftong (ai, au, ei, oi). Vokal rangkap suku daerah belum terkodifikasi sebagai monoftong.',
          'Resmi menambahkan 1 monoftong, yaitu "eu" yang melambangkan vokal madya tertutup takbundar [ɘ] (lazim dalam kosakata serapan Sunda/Aceh).',
          'seuleukeut, sadeu, eurih, geulis',
        ],
        [
          'Bentuk Terikat "maha-" dengan Kata Dasar',
          'Penulisan "Maha" dipisah jika diikuti kata dasar berawalan huruf kapital atau kata sifat kecuali "Mahakuasa" dan "Mahaesa".',
          'Bentuk "maha" yang diikuti kata dasar yang mengacu pada nama atau sifat Tuhan ditulis serangkai, KECUALI kata "Esa" yang ditulis terpisah: "Maha Esa".',
          'Maha Pengasih (salah: Mahapengasih), Mahakuasa (benar), Mahabijaksana (benar), Tuhan Yang Maha Esa (benar: Maha Esa terpisah)',
        ],
        [
          'Bentuk Terikat Berimbuhan (Maha + Kata Berimbuhan)',
          'Sering rancu antara serangkai atau terpisah.',
          'Bila bentuk terikat "maha" diikuti kata turunan/berimbuhan yang mengacu pada sifat Tuhan, ditulis TERPISAH dan huruf awal kata turunan kapital.',
          'Maha Pengampun, Maha Penyayang, Maha Mengetahui, Maha Mendengar',
        ],
        [
          'Penulisan Bentuk Terikat Umum (antar-, pasca-, sub-, non-, pro-)',
          'Bentuk terikat ditulis serangkai dengan kata dasar. Namun sering salah ditulis terpisah oleh publik.',
          'Tetap ditulis serangkai dengan kata yang mengikutinya. Jika diikuti kata berawalan huruf kapital atau singkatan berhuruf kapital, dirangkaikan dengan tanda hubung (-).',
          'antarkota, pascapanen, non-APBN, subbagian, pro-Indonesia, non-ASN',
        ],
        [
          'Huruf Kapital pada Nama Bangsa/Bahasa sebagai Bentuk Turunan',
          'Huruf pertama nama bangsa, suku, bahasa kapital. Bentuk turunan verba/adjektiva kadang keliru dikapitalisasi.',
          'Huruf kapital TIDAK dipakai pada nama bangsa, suku bangsa, dan bahasa yang menjadi bentuk dasar kata turunan (mengalami afiksasi).',
          'keinggris-inggrisan (bukan: ke-Inggris-inggrisan), mengindonesiakan (bukan: meng-Indonesiakan)',
        ],
        [
          'Tanda Titik Dua (:) pada Rincian',
          'Sering dicantumkan meskipun klausa pengantar belum selesai secara gramatikal.',
          'Tanda titik dua dipakai pada akhir suatu pernyataan lengkap yang langsung diikuti perincian atau penjelasan. Jika perincian itu merupakan pelengkap yang mengakhiri pernyataan, tanda titik dua TIDAK dipakai.',
          'Benar: "Peralatan yang dibeli: pena dan buku." (SALAH). Benar: "Kita memerlukan peralatan tulis: pena, pensil, dan buku." atau "Peralatan yang dibeli adalah pena dan buku."',
        ],
      ],
    },
    {
      type: 'summary',
      title: '3. Aturan Kalimat Efektif dan Susunan Bacaan Resmi',
      content:
        'Soal tingkat lanjut (**HOTS**) Bahasa Negara di SKD CPNS tidak hanya menanyakan hafalan ejaan. Soal juga menguji ketelitian peserta dalam menemukan kesalahan susunan kalimat pada surat dinas dan teks aturan pemerintah.',
      keyPoints: [
        '**Kesepadanan Struktur (Subjek dan Predikat Jelas)**: Kalimat yang benar wajib punya **subjek** (pelaku atau pokok bahasan) dan **predikat** (tindakan atau keadaan) yang jelas. Kesalahan yang sering muncul di soal adalah menaruh **preposisi** (kata depan seperti "bagi", "untuk", "dalam", "kepada") sebelum subjek. Contoh salah: "Bagi seluruh pegawai negeri wajib mengisi..." (kata "bagi" membuat kalimat kehilangan subjek). **Cara perbaikannya**: hapus kata depan tersebut agar subjek kalimat kembali jelas ("Seluruh pegawai negeri wajib mengisi...").',
        '**Keparalelan Bentuk (Kesamaan Jenis Imbuhan)**: Setiap bagian dalam daftar rincian kalimat harus memakai jenis kata dan imbuhan yang sama. Jika bagian pertama memakai kata kerja aktif **me-kan**, bagian kedua dan seterusnya juga wajib memakai kata kerja **me-kan** (jangan dicampur dengan kata benda **pe-an** atau kata kerja pasif **di-kan**). Contoh salah: "memeriksa, mengidentifikasi, dan pelaporan". **Benar**: "memeriksa, mengidentifikasi, dan melaporkan".',
        '**Kehematan Kata (Hindari Pleonasme)**: **Pleonasme** adalah pemakaian kata berlebihan yang artinya sama atau diulang tanpa perlu. Jangan memakai dua kata bermakna jamak sekaligus atau dua kata bersinonim secara bersamaan. Contoh yang salah dan boros kata: "para menteri-menteri" (cukup **para menteri** atau **menteri-menteri**), "agar supaya" (pilih salah satu), "adalah merupakan" (pilih salah satu), dan "hanya... saja" (pilih salah satu).',
        '**Kecermatan Penalaran (Bebas Makna Ganda)**: Kalimat harus masuk akal dan tidak menimbulkan arti ganda (**ambiguitas**). Contoh tidak masuk akal: "Waktu dan tempat kami persilakan" (yang dipersilakan seharusnya orangnya, bukan waktu dan tempatnya). Contoh bermakna ganda: "Pencuri sepeda motor yang berjaket hitam itu berhasil ditangkap" (tidak jelas apakah motornya atau pencurinya yang berjaket hitam).',
        '**Kepaduan Gagasan (Koherensi dan Kohesi)**: **Koherensi** dan **kohesi** berarti bagian-bagian kalimat saling nyambung dan runtut maknanya. Jangan menyelipkan kata depan di antara kata kerja yang butuh objek langsung (**verba transitif**) dan objeknya. Contoh salah: "Menteri membahas tentang anggaran" (kata "tentang" memutus hubungan kata kerja dengan objeknya). **Benar**: "Menteri membahas anggaran".',
        '**Cara Menentukan Ide Pokok Paragraf**: Ide pokok selalu ada di dalam **kalimat utama**. Kenali empat letak kalimat utama: (1) **Deduktif**, di awal paragraf (dari hal umum ke penjelasan khusus); (2) **Induktif**, di akhir paragraf dan biasanya diawali **konjungsi** (kata penghubung) kesimpulan seperti **oleh karena itu**, **dengan demikian**, atau **jadi**; (3) **Campuran**, ada di awal lalu ditegaskan lagi di akhir; (4) **Ineratif**, berada di tengah paragraf.',
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Standar Tata Naskah Dinas & Daftar Kata Baku Penting SKD',
      headers: ['Unsur Naskah / Diksi', 'Bentuk Baku / Kaidah Sah', 'Bentuk Tidak Baku / Kesalahan Fatal', 'Dasar Regulasi & Analisis'],
      rows: [
        [
          'Alamat Tujuan Surat Dinas',
          'Yth. Direktur Jenderal Pajak\nJalan Gatot Subroto Kav. 40\nJakarta Selatan',
          'Kepada Yth. Bapak Direktur Jenderal Pajak\ndi Tempat',
          'Kaidah ANRI/EYD: Kata "Kepada" mubazir karena sudah ada "Yth.". Sapaan "Bapak/Ibu" tidak digunakan jika diikuti nama jabatan/gelar kedinasan. Frasa "di Tempat" tidak informatif.',
        ],
        [
          'Penulisan Tanggal Surat Dinas',
          '17 Agustus 2026 (tanpa nama kota jika kop surat sudah memuat kota instansi, tanpa titik di akhir)',
          'Jakarta, 17-08-2026. atau 17 Agustus 2026.',
          'Pada surat berkop dinas resmi, nama kota tidak ditulis mendahului tanggal karena sudah tercetak di kepala surat. Tanggal tidak boleh diakhiri tanda titik.',
        ],
        [
          'Penomoran Naskah & Lampiran',
          'Nomor: 005/124/BKD/2026\nLampiran: Dua berkas (atau: 2 eksemplar)\nHal: Undangan Rapat Koordinasi',
          'No. : 005/124/BKD/2026\nLamp. : 2 (dua) berkas\nPerihal: -',
          'Kata "Nomor", "Lampiran", dan "Hal" ditulis lengkap tanpa singkatan (No./Lamp./Hal.). Tanda titik dua (:) diketik rapat setelah kata tanpa spasi gantung.',
        ],
        [
          'Diksi Serapan: Huruf -isasi vs -isasi palsu',
          'legalisasi, standardisasi, kristalisasi, modernisasi',
          'legalisir, standarisasi, kristalisir, moderenisasi',
          'Serapan akhiran -isation (Belanda) atau -ization (Inggris) diserap menjadi -isasi. Standar + isasi menjadi "standardisasi" (bukan standarisasi).',
        ],
        [
          'Diksi Serapan: Vokal i/e dan u/o',
          'antre, apotek, atlet, cendekiawan, konkret, hipotesis, hierarki, jadwal, kover, kualitas, kuantitas',
          'antri, apotik, atlit, cendikiawan, kongkret, hipotesa, hirarki, jadual, cover, kwalitas, kwantitas',
          'Penyelarasan vokal serapan Latin/Yunani/Belanda ke Bahasa Indonesia mengikuti pola fonologis baku KBBI VI dan EYD V.',
        ],
        [
          'Diksi Hukum/Administrasi Publik',
          'asas, autentik, debitur, ekspirasi, klausul, preseden, sanksi, subjek, objek, hakikat',
          'azas, otentik, debitor, ekspirir, klausula, perseden, sangsi (makna ragu), subyek, obyek, hakekat',
          'Istilah baku dalam perumusan perundang-undangan (UU No. 12/2011 lampiran II) dan naskah dinas resmi.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Ringkasan Lengkap UU No. 24 Tahun 2009 (Bendera, Bahasa, Lambang Negara & Lagu Kebangsaan)',
      headers: [
        'Simbol Negara & Dasar UUD',
        'Ketentuan Teknis & Angka Wajib Hafal (UU No. 24/2009)',
        'Tata Cara Penghormatan, Kewajiban & Larangan Hukum',
      ],
      rows: [
        [
          'Bendera Negara: Sang Merah Putih (Pasal 35 UUD 1945 & Pasal 4–24 UU 24/2009)',
          'Berbentuk empat persegi panjang dengan ukuran lebar 2/3 (dua pertiga) dari panjang (rasio 2:3), bagian atas berwarna merah (keberanian) dan bagian bawah berwarna putih (kesucian) berukuran sama. Ukuran resmi: 200x300 cm (lapangan istana kepresidenan), 120x180 cm (lapangan umum), 100x150 cm (ruangan), 36x54 cm (mobil Presiden/Wapres), 30x45 cm (mobil pejabat negara), 20x30 cm (kendaraan umum/lainnya), 100x150 cm (kapal/kereta api), 30x45 cm (pesawat udara), 10x15 cm (meja).',
          'Dikibarkan setiap hari di istana, kantor pemerintah/perwakilan RI, satuan pendidikan, pos perbatasan/pulau terluar. Waktu pengibaran/penurunan: antara matahari terbit hingga matahari terbenam. Pengibaran setengah tiang (berkabung): dinaikkan hingga puncak tiang terlebih dahulu lalu diturunkan sampai setengah tiang (sebaliknya saat diturunkan: dinaikkan ke puncak tiang dulu baru diturunkan). Larangan (Pasal 24): merusak/menginjak/membakar dengan maksud menghina, memakai untuk reklame/iklan komersial, mengibarkan bendera yang rusak/robek/luntur/kusut, serta menulis/menggambar/menambahkan tanda apa pun.',
        ],
        [
          'Bahasa Negara: Bahasa Indonesia (Pasal 36 UUD 1945 & Pasal 25–45 UU 24/2009 + Perpres 63/2019)',
          'Berfungsi sebagai jati diri bangsa, kebanggaan nasional, sarana pemersatu berbagai suku bangsa, serta sarana komunikasi antardaerah dan antarbudaya. Dikembangkan menjadi bahasa internasional secara bertahap dan terencana (Pasal 44).',
          'Wajib digunakan dalam: (1) peraturan perundang-undangan; (2) dokumen resmi negara; (3) pidato resmi Presiden, Wapres, dan pejabat negara lain di dalam maupun luar negeri; (4) bahasa pengantar dalam pendidikan nasional; (5) nota kesepahaman atau perjanjian yang melibatkan lembaga negara, instansi pemerintah RI, lembaga swasta Indonesia, atau WNI (dapat disertai padanan bahasa asing jika melibatkan pihak asing); (6) forum resmi nasional atau internasional di Indonesia; (7) rambu umum, penunjuk jalan, fasilitas umum, spanduk, serta nama bangunan/gedung, jalan, lembaga, usaha, dan merek dagang milik WNI/badan hukum Indonesia; (8) penulisan karya ilmiah/publikasi ilmiah di Indonesia.',
        ],
        [
          'Lambang Negara: Garuda Pancasila (Pasal 36A UUD 1945 & Pasal 46–57 UU 24/2009)',
          'Berbentuk Garuda Pancasila berkepala menoleh lurus ke sebelah kanan (dari sudut pandang Garuda), berisikan perisai berbentuk menyerupai jantung yang digantung rantai pada leher Garuda, dan semboyan Bhinneka Tunggal Ika di atas pita yang dicengkeram. Jumlah bulu melambangkan 17-8-1945: 17 helai pada masing-masing sayap, 8 helai pada ekor, 19 helai di bawah perisai/pangkal ekor, dan 45 helai di leher. Garis hitam tebal melintang di perisai melambangkan garis khatulistiwa.',
          'Wajib ditempatkan di gedung MPR/DPR/DPD, Istana Presiden/Wapres, kantor pemerintah/kementerian/pemda, gedung perwakilan RI di luar negeri, gedung peradilan, serta ruang kelas sekolah. Jika ditempatkan bersama gambar Presiden dan Wapres, Lambang Negara dipasang lebih tinggi di antara keduanya; jika berdampingan dengan Bendera Negara, Lambang Negara berada di sebelah kiri bendera (dari sudut pandang yang menghadapnya, atau bendera di posisi terhormat sebelah kanan). Larangan (Pasal 57): mencoret/menulis/menggambar atau membuat rusak dengan maksud menodai, serta memakai lambang negara untuk keperluan komersial/iklan tanpa izin atau membuat lambang negara berbeda bentuk/warna/proporsi resmi.',
        ],
        [
          'Lagu Kebangsaan: Indonesia Raya (Pasal 36B UUD 1945 & Pasal 58–64 UU 24/2009)',
          'Lagu Kebangsaan adalah Indonesia Raya yang digubah oleh Wage Rudolf Supratman. Terdiri atas 3 stanza lengkap (Stanza 1 paling lazim diperdengarkan pada upacara resmi, namun seluruh 3 stanza sah dalam versi lengkap). Pertama kali diperdengarkan secara instrumental biola pada Kongres Pemuda II tanggal 28 Oktober 1928.',
          'Wajib diperdengarkan/dinyanyikan untuk menghormati Presiden/Wapres, Bendera Negara pada saat pengibaran/penurunan, upacara kenegaraan/resmi pemerintah, acara pembukaan sidang paripurna MPR/DPR/DPD/DPRD, serta acara keolahragaan internasional. Setiap orang yang hadir pada saat Lagu Kebangsaan diperdengarkan/dinyanyikan wajib berdiri tegak dengan sikap sempurna dan hormat. Larangan (Pasal 64): mengubah lagu kebangsaan dengan nada, irama, kata-kata, dan gubahan lain dengan maksud menghina atau merendahkan kehormatannya, maupun menggunakannya untuk iklan komersial.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '6. Daftar EYD V / PUEBI: Kata Baku Sering Salah & Aturan Rawan Jebakan SKD',
      headers: [
        'Kategori Kesalahan Ejaan / Diksi',
        'Bentuk Baku (Sesuai EYD V & KBBI)',
        'Bentuk Tidak Baku (Sering Mengecoh)',
        'Kaidah Pembeda & Tips Anti-Salah',
      ],
      rows: [
        [
          'Alternasi Vokal (i/e dan u/o)',
          'antre, apotek, atlet, cendekiawan, ekstrem, hakikat, hierarki, hipotesis, konkret, nasihat, risiko, sistem, teknik, teoretis, trotoar',
          'antri, apotik, atlit, cendikiawan, ekstrim, hakekat, hirarki, hipotesa, kongkret, nasehat, resiko, sistim, tehnik, teoritis, trotoir',
          'Kata dasar serapan mengikuti pelafalan asal huruf Latin/Yunani/Arab yang dibakukan KBBI; perhatikan juga kata turunannya: mengantre, mengonkritkan, berisiko, menganalisis (bukan menganalisa).',
        ],
        [
          'Alternasi Konsonan (f/p/v, s/z, k/kh, j/y)',
          'aktif, aktivitas, efektivitas, produktivitas, asas, ijazah, izin, jenazah, karier, kuitansi, kualitas, kuantitas, jadwal, objek, subjek, zaman, zuhur',
          'aktip, aktifitas, efektifitas, produktifitas, azas, ijasah, ijin, jenasah, karir, kwitansi, kwalitas, kwantitas, jadual, obyek, subyek, jaman, dzuhur',
          'Jebakan klasik SKD: kata sifat berakhir -if (aktif, efektif, produktif) ketika diberi akhiran -itas berubah menjadi -ivitas (aktivitas, efektivitas, produktivitas), BUKAN aktifitas!',
        ],
        [
          'Peluluhan Awalan meN- (K-T-S-P)',
          'memengaruhi, memesona, memopulerkan, mengonsumsi, mengonfirmasi, mengkritik, mempraktikkan, menstabilkan, menyukseskan',
          'mempengaruhi, mempesona, mempopulerkan, mengkonsumsi, mengkonfirmasi, mengritik, mempraktekkan, menyetabilkan, mensukseskan',
          'Aturan K-T-S-P: fonem awal k, t, s, p LULUH jika diikuti vokal (pengaruh -> memengaruhi, pesona -> memesona, sukses -> menyukseskan), TETAPI TIDAK LULUH jika berupa gugus konsonan (kritik -> mengkritik, praktik -> mempraktikkan, stabil -> menstabilkan) kecuali kata "kaji -> mengaji/mengkaji" (beda makna) dan "punya -> mempunyai".',
        ],
        [
          'Penulisan Kata Ubah & Kesamping',
          'mengubah (dasar: ubah), perubahan, mengesampingkan (dasar: ke samping -> kesamping)',
          'merubah (salah makna: menjadi rubah), merobah, menyampingkan',
          'Kata dasarnya adalah "ubah", bukan "rubah", sehingga meN- + ubah = mengubah, bukan merubah. Bentuk "mengesampingkan" berasal dari gabungan ke + samping yang mendapat konfiks meN-kan.',
        ],
        [
          'Pelafalan & Huruf H / Gugus Kata Serapan',
          'ambulans, baterai, bus, cokelat, definisi, diagnosis, ekuivalen, ekstra, elite, formal, foto, frekuensi, gizi, imbau, indra, isap, komplet, lubang, museum, sekadar, serban, silakan, saksama, ubah, utang',
          'ambulan, batere, bis, coklat, difinisi, diagnosa, ekivalen, extra, elit, formil, photo, frekwensi, giji, himbau, indera, hisap, komplit, lobang, musium, sekedar, sorban, silahkan, seksama, rubah, hutang',
          'Hafalkan trio jebakan harian: sekadar (bukan sekedar), silakan (bukan silahkan), imbau/isap/utang/embus/andal (tanpa huruf h di depan!).',
        ],
        [
          'Gabungan Kata, Kata Depan & Partikel (pun / per)',
          'terima kasih, tanggung jawab, bertanda tangan, ditandatangani, kerja sama, bekerja sama, bekerja keras, di mana, ke mana, di rumah, sekalipun (meskipun), apa pun, siapa pun, satu per satu, per 1 Januari, Rp50.000,00',
          'terimakasih, tanggungjawab, bertandatangan, di tandatangani, kerjasama, bekerjasama, dimana, kemana, dirumah, sekali pun (makna meskipun), apapun, siapapun, satu persatu, Rp. 50.000,-',
          'Gabungan kata dipisah kecuali mendapat awalan DAN akhiran sekaligus (tanda tangan -> bertanda tangan -> menandatangani). Partikel "pun" selalu dipisah KECUALI 12 kata penghubung baku (adapun, andaipun, ataupun, bagaimanapun, biarpun, kalaupun, kendatipun, maupun, meskipun, sekalipun [bermakna walau], sungguhpun, walaupun). Kata depan di/ke penunjuk tempat dipisah.',
        ],
        [
          'Pasangan Homofon & Beda Makna Sering Tertukar',
          'sanksi (hukuman) vs sangsi (ragu); acuh (peduli) vs tak acuh (cuek); intensif (giat) vs insentif (bonus); massa (jumlah banyak/fisik) vs masa (waktu); syarat (ketentuan) vs sarat (penuh muatan); sah (resmi) vs syah (raja)',
          'Penggunaan terbalik dalam kalimat resmi (misalnya: "sangsi pidana", "acuh" diartikan cuek, "masa aksi", "syarat makna")',
          'Cermati makna leksikal KBBI: "acuh" secara baku berarti PEDULI/mengindahkan ("tidak acuh" = masa bodoh), meski sering disalahartikan publik sebagai cuek.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '7. Daftar Undang-Undang & Peraturan Langganan TWK',
      headers: ['Regulasi / UU', 'Substansi & Ketentuan Wajib Hafal', 'Poin Kunci / Jebakan Soal'],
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
    },
  ],
  microDrills: [
    {
      id: 'TWK-07-MD-01',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Dasar Konstitusional Bahasa Negara',
      stem: 'Kedudukan Bahasa Indonesia sebagai bahasa resmi kenegaraan secara tegas dijamin dalam konstitusi negara, tepatnya pada UUD 1945 Bab XV Pasal ....',
      options: [
        {
          key: 'A',
          text: 'Pasal 35',
          optionAnalysis:
            'Salah. Pasal 35 UUD 1945 mengatur tentang Bendera Negara Indonesia, yaitu Sang Merah Putih.',
        },
        {
          key: 'B',
          text: 'Pasal 36',
          optionAnalysis:
            'Benar. Pasal 36 UUD 1945 secara eksplisit menyatakan: "Bahasa Negara ialah Bahasa Indonesia."',
        },
        {
          key: 'C',
          text: 'Pasal 36A',
          optionAnalysis:
            'Salah. Pasal 36A mengatur tentang Lambang Negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika.',
        },
        {
          key: 'D',
          text: 'Pasal 36B',
          optionAnalysis:
            'Salah. Pasal 36B mengatur tentang Lagu Kebangsaan Indonesia Raya.',
        },
        {
          key: 'E',
          text: 'Pasal 36C',
          optionAnalysis:
            'Salah. Pasal 36C mengatur bahwa ketentuan lebih lanjut mengenai Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan diatur dengan undang-undang.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan UUD 1945 Bab XV tentang Bendera, Bahasa, dan Lambang Negara, serta Lagu Kebangsaan, Pasal 36 menyatakan: "Bahasa Negara ialah Bahasa Indonesia." Sementara itu, Pasal 35 mengatur bendera, Pasal 36A lambang negara, Pasal 36B lagu kebangsaan, dan Pasal 36C delegasi undang-undang (yang diwujudkan melalui UU No. 24 Tahun 2009).',
        trapWarning:
          'Jangan tertukar antara Pasal 35 (Bendera), 36 (Bahasa), 36A (Lambang), dan 36B (Lagu). Urutannya: Bendera -> Bahasa -> Lambang -> Lagu.',
      },
    },
    {
      id: 'TWK-07-MD-02',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kaidah Baru Monoftong EYD V',
      stem: 'Dalam pedoman EYD Edisi V yang resmi diberlakukan pada tahun 2022, terdapat penambahan satu jenis monoftong yang sebelumnya belum terkodifikasi dalam PUEBI. Monoftong baru yang dimaksud adalah ....',
      options: [
        {
          key: 'A',
          text: 'eu',
          optionAnalysis:
            'Benar. EYD Edisi V secara resmi mengakui gabungan vokal "eu" sebagai monoftong yang melambangkan vokal madya tertutup takbundar [ɘ], seperti pada kata "seuleukeut" dan "sadeu".',
        },
        {
          key: 'B',
          text: 'ei',
          optionAnalysis:
            'Salah. Gabungan huruf "ei" sudah diakui sejak PUEBI 2015, namun berstatus sebagai diftong (seperti pada kata "survei" dan "geiser"), bukan monoftong baru.',
        },
        {
          key: 'C',
          text: 'oi',
          optionAnalysis:
            'Salah. "oi" adalah diftong klasik dalam bahasa Indonesia sejak EYD I (contoh: "amboi", "boikot").',
        },
        {
          key: 'D',
          text: 'ai',
          optionAnalysis:
            'Salah. "ai" merupakan diftong yang sudah ada sejak awal pembentukan ejaan (contoh: "pandai", "santai").',
        },
        {
          key: 'E',
          text: 'au',
          optionAnalysis:
            'Salah. "au" merupakan diftong lama dalam bahasa Indonesia (contoh: "harimau", "danau").',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Salah satu pembaruan krusial dalam EYD Edisi V (Keputusan Kepala Badan Bahasa Kemendikbudristek No. 0424/I/BS.00.01/2022) adalah pengenalan kelompok **monoftong**. Bahasa Indonesia kini memiliki monoftong "eu" (diucapkan seperti vokal e pepet panjang/sunda) di samping 4 diftong yang sudah ada sebelumnya (ai, au, ei, oi).',
        trapWarning:
          'Diftong adalah dua vokal yang diucapkan dengan satu hembusan napas menghasilkan luncuran bunyi (ai, au, ei, oi). Monoftong adalah vokal tunggal yang dilambangkan oleh gabungan huruf vokal (eu).',
      },
    },
    {
      id: 'TWK-07-MD-03',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penulisan Bentuk Terikat',
      stem: 'Berdasarkan kaidah EYD Edisi V, penulisan bentuk terikat berikut ini yang SALAH adalah ....',
      options: [
        {
          key: 'A',
          text: 'pascabencana',
          optionAnalysis:
            'Salah (opsi ini benar secara kaidah). Bentuk terikat "pasca-" wajib ditulis serangkai dengan kata dasar yang mengikutinya: pascabencana.',
        },
        {
          key: 'B',
          text: 'antarkota',
          optionAnalysis:
            'Salah (opsi ini benar secara kaidah). Bentuk terikat "antar-" ditulis serangkai dengan kata dasar: antarkota, antarbangsa.',
        },
        {
          key: 'C',
          text: 'subbagian',
          optionAnalysis:
            'Salah (opsi ini benar secara kaidah). Bentuk terikat "sub-" ditulis serangkai dengan kata dasar: subbagian, subsistem.',
        },
        {
          key: 'D',
          text: 'non ASN',
          optionAnalysis:
            'Benar (opsi ini adalah penulisan yang SALAH). Bentuk terikat "non-" yang diikuti singkatan berhuruf kapital harus dihubungkan dengan tanda hubung: "non-ASN", bukan dipisah spasi.',
        },
        {
          key: 'E',
          text: 'pro-Indonesia',
          optionAnalysis:
            'Salah (opsi ini benar secara kaidah). Bentuk terikat "pro-" yang diikuti kata berhuruf awal kapital wajib menggunakan tanda hubung: pro-Indonesia.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Kaidah penulisan bentuk terikat (antar-, pasca-, sub-, non-, pro-, anti-) menyatakan bahwa bentuk terikat ditulis serangkai dengan kata dasar yang mengikutinya. Apabila bentuk terikat diikuti oleh kata yang diawali huruf kapital atau singkatan kapital, maka wajib disisipkan tanda hubung (-). Jadi penulisan yang sah adalah **non-ASN**, bukan "non ASN".',
        trapWarning:
          'Perhatikan spasi vs tanda hubung. Jika diikuti kata berhuruf kecil: serangkai tanpa tanda hubung (nonaktif). Jika huruf kapital/singkatan: serangkai dengan tanda hubung (non-ASN, pro-Barat).',
      },
    },
    {
      id: 'TWK-07-MD-04',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Keparalelan Bentuk Kalimat Efektif',
      stem: 'Perhatikan kalimat berikut:\n"Tugas utama komite audit adalah memeriksa laporan keuangan, mengidentifikasi celah kepatuhan, dan pelaporan temuan kepada pimpinan instansi."\n\nAgar menjadi kalimat yang efektif dan memiliki keparalelan bentuk, bagian yang bergaris bawah harus diperbaiki menjadi ....',
      options: [
        {
          key: 'A',
          text: 'dilaporkan temuannya',
          optionAnalysis:
            'Salah. Mengubah menjadi bentuk pasif "dilaporkan" merusak kesejajaran bentuk aktif transitif (memeriksa, mengidentifikasi).',
        },
        {
          key: 'B',
          text: 'melaporkan temuan',
          optionAnalysis:
            'Benar. Unsur rincian pertama dan kedua menggunakan verba aktif transitif berprefiks me- (memeriksa, mengidentifikasi). Oleh karena itu, rincian ketiga harus paralel menggunakan verba me- yaitu "melaporkan temuan".',
        },
        {
          key: 'C',
          text: 'temuan dilaporkan',
          optionAnalysis:
            'Salah. Struktur klausula pasif "temuan dilaporkan" merusak kelancaran paralelisme frasa verba.',
        },
        {
          key: 'D',
          text: 'laporan temuan disampaikan',
          optionAnalysis:
            'Salah. Bentuk ini bergeser menjadi frasa nomina yang diikuti pasif, tidak sepadan dengan verba aktif sebelumnya.',
        },
        {
          key: 'E',
          text: 'untuk melaporkan temuan',
          optionAnalysis:
            'Salah. Penambahan konjungsi tujuan "untuk" tidak konsisten dengan rincian sebelumnya yang tidak diawali preposisi/konjungsi.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Keparalelan (kesejajaran) adalah kesamaan bentuk gramatikal yang digunakan dalam perincian kalimat. Karena rincian sebelumnya menggunakan verba aktif berimbuhan me- ("memeriksa" dan "mengidentifikasi"), rincian terakhir yang berbentuk nomina ("pelaporan temuan") harus diselaraskan menjadi verba aktif sejenis, yaitu **"melaporkan temuan"**.',
        trapWarning:
          'Cermati imbuhan setiap elemen rincian. Pola me- wajib berpasangan dengan me-; pola di- wajib berpasangan dengan di-; pola pe-an wajib berpasangan dengan pe-an.',
      },
    },
    {
      id: 'TWK-07-MD-05',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Tata Naskah Dinas Resmi',
      stem: 'Berdasarkan pedoman tata naskah dinas instansi pemerintah (Peraturan ANRI No. 5 Tahun 2021) dan kaidah EYD V, penulisan alamat tujuan surat resmi yang tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Kepada Yth. Bapak Kepala Badan Kepegawaian Negara\nJalan Letjen Sutoyo No. 12\nJakarta Timur',
          optionAnalysis:
            'Salah. Terdapat kata "Kepada" yang mubazir, sapaan "Bapak" di depan nama jabatan kedinasan, dan penulisan singkatan "No." yang tidak baku pada alamat surat.',
        },
        {
          key: 'B',
          text: 'Yth. Bapak Kepala Badan Kepegawaian Negara\nJl. Letjen Sutoyo Nomor 12\ndi Tempat',
          optionAnalysis:
            'Salah. Masih menyertakan sapaan "Bapak", menyingkat "Jalan" menjadi "Jl.", dan menggunakan frasa "di Tempat" yang tidak dibenarkan dalam surat resmi dinas.',
        },
        {
          key: 'C',
          text: 'Yth. Kepala Badan Kepegawaian Negara\nJalan Letjen Sutoyo Nomor 12\nJakarta Timur',
          optionAnalysis:
            'Benar. Alamat surat dinas tidak menggunakan kata "Kepada", tidak mencantumkan sapaan kehormatan (Bapak/Ibu) di depan jabatan institusional, kata "Jalan" tidak disingkat, dan nama kota ditulis tanpa kata "di".',
        },
        {
          key: 'D',
          text: 'Kepada:\nYth. Kepala Badan Kepegawaian Negara\nJalan Letjen Sutoyo No. 12\nDi Jakarta',
          optionAnalysis:
            'Salah. Menggunakan kata "Kepada:", singkatan "No.", dan preposisi kapital "Di Jakarta".',
        },
        {
          key: 'E',
          text: 'Yth. Bpk. Kepala Badan Kepegawaian Negara\nJln. Letjen Sutoyo Kav. 12\nJakarta',
          optionAnalysis:
            'Salah. Terdapat singkatan "Bpk." dan "Jln." yang tidak baku dalam tata naskah dinas resmi.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Standar penulisan alamat dinas naskah resmi pemerintah:\n1. Tidak menggunakan kata penghubung "Kepada" karena "Yth." (Yang terhormat) sudah bermakna tujuan takzim.\n2. Kata sapaan "Bapak/Ibu" tidak digunakan apabila langsung diikuti gelar jabatan fungsional/struktural.\n3. Kata "Jalan" tidak boleh disingkat (bukan Jl. atau Jln.).\n4. Kata "Nomor" ditulis lengkap atau langsung angka tanpa kata nomor, tidak boleh disingkat "No.".\n5. Tidak menggunakan frasa fiktif seperti "di Tempat".',
        trapWarning:
          'Sapaan "Bapak/Ibu" hanya digunakan bila surat ditujukan kepada individu perseorangan dengan nama diri (misal: "Yth. Bapak Dr. Ahmad Fauzi"), bukan di depan nama jabatan kedinasan.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TWK-07-HOTS-01',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Regulasi Bahasa pada Kerja Sama Internasional',
      stem: 'Sebuah kementerian koordinator menandatangani nota kesepahaman (Memorandum of Understanding / MoU) investasi energi terbarukan dengan konsorsium investor dari Uni Emirat Arab dan Jerman. Perjanjian tersebut dibuat dalam tiga bahasa: Bahasa Indonesia, Bahasa Arab, dan Bahasa Inggris. Dalam pelaksanaan proyek, timbul sengketa penafsiran salah satu klausul bagi hasil antara versi naskah Bahasa Indonesia dan Bahasa Inggris. Berdasarkan ketentuan Pasal 31 UU No. 24 Tahun 2009 serta Perpres No. 63 Tahun 2019, penyelesaian hukum yang paling tepat terkait kedudukan naskah bahasa tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Naskah Bahasa Inggris otomatis menjadi satu-satunya acuan primer karena Bahasa Inggris merupakan bahasa resmi forum diplomasi internasional PBB.',
          optionAnalysis:
            'Salah. UU No. 24/2009 tidak memberikan keutamaan otomatis kepada bahasa asing hanya karena status bahasa resmi PBB, melainkan mengharuskan adanya naskah Bahasa Indonesia yang setara.',
        },
        {
          key: 'B',
          text: 'Perjanjian tersebut batal demi hukum karena mengikutsertakan bahasa asing dalam dokumen yang mengikat kementerian Republik Indonesia.',
          optionAnalysis:
            'Salah. Pasal 31 ayat (2) UU No. 24/2009 secara tegas memperbolehkan penggunaan bahasa nasional pihak lain dan/atau bahasa Inggris mendampingi naskah Bahasa Indonesia.',
        },
        {
          key: 'C',
          text: 'Naskah Bahasa Indonesia dan bahasa pihak lain berkedudukan setara, namun jika timbul perbedaan penafsiran, berlaku bahasa yang telah disepakati bersama dalam klausul perjanjian sebagai bahasa yang mengikat (prevailing language).',
          optionAnalysis:
            'Benar. Menurut Pasal 31 ayat (2) dan penjelasannya serta Perpres 63/2019 Pasal 26, dalam perjanjian internasional multilateral/bilateral, naskah dibuat dalam Bahasa Indonesia dan bahasa nasional pihak lain/bahasa Inggris yang sama-sama otentik, dan para pihak dapat menyepakati bahasa acuan (bahasa yang berlaku/prevailing language) jika timbul sengketa perbedaan penafsiran.',
        },
        {
          key: 'D',
          text: 'Naskah Bahasa Indonesia harus dimenangkan secara mutlak atas dasar kedaulatan wilayah yuridis Indonesia tanpa memedulikan klausul kontrak yang disepakati para pihak.',
          optionAnalysis:
            'Salah. Pendekatan hukum perjanjian internasional mengakui asas kebebasan berkontrak dan klausul "prevailing language" yang disepakati bersama oleh pihak-pihak penandatangan.',
        },
        {
          key: 'E',
          text: 'Sengketa harus langsung dialihkan ke Mahkamah Internasional tanpa memeriksa naskah bahasa yang digunakan oleh kementerian terkait.',
          optionAnalysis:
            'Salah. Mahkamah Internasional (ICJ) mengadili sengketa antarnegara, bukan sengketa kontrak investasi perdata/komersial antara kementerian dan konsorsium swasta asing.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Pasal 31 UU No. 24 Tahun 2009 juncto Pasal 26 Perpres No. 63 Tahun 2019:\n1. Perjanjian internasional yang melibatkan pemerintah RI wajib menggunakan Bahasa Indonesia.\n2. Dalam hal melibatkan pihak asing, perjanjian ditulis dalam Bahasa Indonesia, bahasa nasional pihak lain, dan/atau bahasa Inggris yang masing-masing teks memiliki keotentikan hukum yang sama.\n3. Jika terjadi perbedaan penafsiran terhadap rancangan atau materi perjanjian, bahasa yang digunakan sebagai rujukan utama (prevailing language) adalah bahasa yang disepakati secara eksplisit oleh para pihak dalam naskah perjanjian tersebut.',
        trapWarning:
          'Meskipun Bahasa Indonesia wajib dicantumkan dalam dokumen resmi, hukum positif Indonesia tetap mengakui klausul "prevailing language" yang sah disepakati para pihak untuk mencegah kebuntuan hukum internasional.',
      },
    },
    {
      id: 'TWK-07-HOTS-02',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Kapitalisasi Geografi Administratif vs Non-Administratif',
      stem: 'Perhatikan kalimat-kalimat kutipan laporan pembangunan berikut:\n(1) Pemerintah pusat mengalokasikan stimulus ekonomi bagi nelayan di Teluk Tomini dan pesisir Selat Makassar.\n(2) Komoditas gula kelapa asal Banyumas berhasil diekspor menembus pasar eropa barat dan timur tengah.\n(3) Kapal patroli laut bersandar di pelabuhan Tanjung Priok setelah berlayar menyusuri Danau Toba.\n(4) Beberapa spesies terumbu karang di Pulau Maratua terancam oleh pencemaran limbah industri.\n(5) Tradisi sedekah laut dilaksanakan secara serentak di sepanjang pantai selatan Pulau Jawa.\n\nPenggunaan huruf kapital yang sepenuhnya tepat menurut kaidah EYD Edisi V terdapat pada kalimat nomor ....',
      options: [
        {
          key: 'A',
          text: '(1) dan (4)',
          optionAnalysis:
            'Benar. Pada kalimat (1), "Teluk Tomini" dan "Selat Makassar" diawali kapital karena merupakan nama geografi diri yang terikat dengan jenis bentang alamnya. Pada kalimat (4), "Pulau Maratua" juga merupakan nama diri geografi yang tepat dikapitalisasi.',
        },
        {
          key: 'B',
          text: '(2) dan (3)',
          optionAnalysis:
            'Salah. Pada kalimat (2), "eropa barat" dan "timur tengah" seharusnya ditulis dengan huruf kapital ("Eropa Barat", "Timur Tengah") karena merupakan nama kawasan wilayah geografi. Pada kalimat (3), kata "pelabuhan" seharusnya ditulis dengan huruf kapital "Pelabuhan Tanjung Priok".',
        },
        {
          key: 'C',
          text: '(1) dan (3)',
          optionAnalysis:
            'Salah. Kalimat (3) keliru pada penulisan "pelabuhan Tanjung Priok" yang semestinya dikapitalisasi menjadi "Pelabuhan Tanjung Priok".',
        },
        {
          key: 'D',
          text: '(2) dan (5)',
          optionAnalysis:
            'Salah. Kalimat (2) salah pada "eropa barat" dan kalimat (5) salah karena "pantai selatan" tidak merujuk pada nama diri geografi administratif/khusus melainkan arah mata angin geografis umum yang tidak dikapitalisasi, atau jika merujuk Pantai Selatan Jawa harus konsisten.',
        },
        {
          key: 'E',
          text: '(3) dan (4)',
          optionAnalysis:
            'Salah. Kalimat (3) mengandung kesalahan kapitalisasi pada kata "pelabuhan".',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Kaidah Huruf Kapital pada Nama Geografi (EYD V):\n1. Huruf kapital dipakai sebagai huruf pertama nama geografi jika diikuti nama diri geografisnya: Teluk Tomini, Selat Makassar, Pulau Maratua, Danau Toba, Pelabuhan Tanjung Priok.\n2. Nama unsur geografi yang diikuti nama diri wajib kapital keduanya (Pelabuhan Tanjung Priok, bukan pelabuhan Tanjung Priok).\n3. Nama kawasan geografis dunia seperti "Eropa Barat" dan "Timur Tengah" wajib kapital keduanya karena merujuk entitas geopolitik/geografis spesifik.\n4. Kata "pantai selatan" jika sekadar penunjuk arah bentang alam ditulis huruf kecil: pantai selatan Pulau Jawa (namun kalimat 1 dan 4 memiliki konstruksi yang sempurna tanpa cacat).',
        trapWarning:
          'Hati-hati: nama jenis geografi ditulis dengan huruf kecil jika TIDAK diikuti nama diri (misal: "berlayar ke teluk", "mandi di sungai"), tetapi WAJIB kapital jika diikuti nama diri (Teluk Tomini, Sungai Musi).',
      },
    },
    {
      id: 'TWK-07-HOTS-03',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Bentuk Terikat Maha Sifat Ketuhanan',
      stem: 'Dalam perumusan dokumen sumpah jabatan aparatur sipil negara dan naskah doa resmi kenegaraan, sering dicantumkan atribut ketuhanan. Berdasarkan kaidah EYD Edisi V, penulisan frasa sifat ketuhanan berikut yang SELURUHNYA BENAR adalah ....',
      options: [
        {
          key: 'A',
          text: 'Tuhan Yang Maha Kuasa, Allah Yang Maha Pengasih, Tuhan Yang Mahaesa',
          optionAnalysis:
            'Salah. "Maha Kuasa" seharusnya ditulis serangkai "Mahakuasa" karena diikuti kata dasar; dan "Mahaesa" seharusnya ditulis terpisah "Maha Esa".',
        },
        {
          key: 'B',
          text: 'Tuhan Yang Mahakuasa, Allah Yang Maha Pengasih, Tuhan Yang Maha Esa',
          optionAnalysis:
            'Benar. Menurut EYD V: (1) Bentuk "maha" yang diikuti kata dasar ditulis serangkai ("Mahakuasa"), KECUALI kata "Esa" yang ditulis terpisah ("Maha Esa"); (2) Bentuk "maha" yang diikuti kata berimbuhan/turunan ditulis terpisah dengan huruf awal kapital ("Maha Pengasih").',
        },
        {
          key: 'C',
          text: 'Tuhan Yang Mahakuasa, Allah Yang Mahapengasih, Tuhan Yang Maha Esa',
          optionAnalysis:
            'Salah. "Mahapengasih" salah karena kata dasar "kasih" telah mendapat afiks peng- (kata turunan), sehingga wajib ditulis terpisah: "Maha Pengasih".',
        },
        {
          key: 'D',
          text: 'Tuhan Yang Maha Bijaksana, Allah Yang Maha Mengetahui, Tuhan Yang Maha Esa',
          optionAnalysis:
            'Salah. Kata "bijaksana" adalah kata dasar, sehingga penulisan yang baku adalah serangkai "Mahabijaksana".',
        },
        {
          key: 'E',
          text: 'Tuhan Yang Maha Penyayang, Allah Yang Mahaadil, Tuhan Yang Mahaesa',
          optionAnalysis:
            'Salah. "Tuhan Yang Mahaesa" salah karena "Esa" wajib ditulis terpisah: "Tuhan Yang Maha Esa".',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kaidah Penulisan Bentuk Terikat "maha" pada Nama/Sifat Tuhan (EYD V Bab II Huruf E):\n1. Bentuk "maha" yang diikuti kata dasar ditulis SERANGKAI: Mahakuasa, Mahabijaksana, Mahasuci, Mahaagung.\n2. PENGECUALIAN untuk kata dasar "Esa": ditulis TERPISAH dan masing-masing diawali huruf kapital -> **Maha Esa**.\n3. Bentuk "maha" yang diikuti kata turunan (kata berimbuhan) ditulis TERPISAH dan diawali huruf kapital -> **Maha Pengasih**, **Maha Penyayang**, **Maha Mengetahui**, **Maha Pengampun**.',
        trapWarning:
          'Rumus praktis: Maha + Dasar = GABUNG (Mahakuasa). Kecuali ESA = PISAH (Maha Esa). Maha + Imbuhan = PISAH (Maha Pengasih).',
      },
    },
    {
      id: 'TWK-07-HOTS-04',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Gabungan Kata dan Konfiksasi Simultan',
      stem: 'Perhatikan kalimat berita dinas berikut:\n"Pemerintah daerah diminta untuk [1]... kebijakan tata ruang yang telah ditetapkan agar tidak terjadi [2]... lahan produktif, serta wajib [3]... penggunaan anggaran di hadapan inspektorat."\n\nBentuk kata bentukan yang baku dan tepat untuk mengisi titik-titik [1], [2], dan [3] berturut-turut adalah ....',
      options: [
        {
          key: 'A',
          text: 'menindak-lanjuti; memutar-balikkan; mempertanggung jawabkan',
          optionAnalysis:
            'Salah. Konfiksasi simultan (me-i, me-kan, memper-kan) pada gabungan kata wajib ditulis serangkai tanpa tanda hubung dan tanpa spasi: menindaklanjuti, memutarbalikkan, mempertanggungjawabkan.',
        },
        {
          key: 'B',
          text: 'menindaklanjuti; pemutarbalikan; mempertanggungjawabkan',
          optionAnalysis:
            'Benar. Gabungan kata yang mendapat awalan dan akhiran sekaligus (konfiks/apofiks simultan) WAJIB ditulis serangkai: tindak lanjut -> menindaklanjuti; putar balik -> pemutarbalikan; tanggung jawab -> mempertanggungjawabkan.',
        },
        {
          key: 'C',
          text: 'menindak lanjuti; pemutar-balikan; mempertanggung jawabkan',
          optionAnalysis:
            'Salah. "menindak lanjuti" dan "mempertanggung jawabkan" salah karena jika mendapat imbuhan gabung depan dan belakang sekaligus, kata majemuk harus ditulis serangkai tanpa spasi.',
        },
        {
          key: 'D',
          text: 'menindaklanjuti; pemutar balikan; mem-pertanggungjawabkan',
          optionAnalysis:
            'Salah. "pemutar balikan" salah karena konfiks peN-an merangkai seluruh kata gabung (pemutarbalikan), dan tanda hubung pada "mem-pertanggungjawabkan" tidak tepat.',
        },
        {
          key: 'E',
          text: 'menindak lanjuti; memutarbalikkan; mempertanggungjawabkan',
          optionAnalysis:
            'Salah. "menindak lanjuti" terpisah spasi sehingga melanggar kaidah penulisan konfiks gabungan kata.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kaidah Penulisan Gabungan Kata Berimbuhan (EYD V):\n1. Jika gabungan kata hanya mendapat awalan SAJA atau akhiran SAJA, penulisan tetap TERPISAH (contoh: bertepuk tangan, garis bawahi, sebar luaskan).\n2. Jika gabungan kata mendapat AWALAN dan AKHIRAN SEKALIGUS (konfiks), maka penulisannya WAJIB SERANGKAI (contoh: menindaklanjuti, pemutarbalikan, mempertanggungjawabkan, menandatangani, menyebarluaskan, menggarisbawahi).',
        trapWarning:
          'Ingat kaidah "satu sisi pisah, dua sisi serangkai": berterima kasih (pisah) vs menterimakasihkan (gabung); tanda tangan (pisah) vs menandatangani (gabung).',
      },
    },
    {
      id: 'TWK-07-HOTS-05',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Penggunaan Huruf Miring dan Huruf Tebal',
      stem: 'Berdasarkan pedoman EYD Edisi V, cermati penggunaan tipografi huruf miring dan tebal pada penggalan naskah perundang-undangan dan kajian kebijakan berikut:\n\n(1) Asas *ultimum remedium* menegaskan bahwa hukum pidana hendaklah dijadikan upaya terakhir dalam penegakan hukum.\n(2) Laporan akuntabilitas ini merujuk pada ketentuan *Undang-Undang Nomor 20 Tahun 2023* tentang Aparatur Sipil Negara.\n(3) Istilah *whistleblowing system* dipadankan menjadi sistem pelaporan pelanggaran dalam peraturan menteri tersebut.\n(4) Harian **Kompas** memuat tajuk rencana mengenai urgensi digitalisasi layanan terpadu satu pintu.\n(5) Bab **PEMBAHASAN** pada naskah ini dibagi ke dalam subbab analisis yuridis dan sosiologis.\n\nKalimat yang menerapkan kaidah penulisan huruf miring dan huruf tebal secara BENAR adalah nomor ....',
      options: [
        {
          key: 'A',
          text: '(1), (2), dan (4)',
          optionAnalysis:
            'Salah. Kalimat (2) salah karena nama undang-undang resmi tidak dicetak miring. Kalimat (4) salah karena nama surat kabar/koran seharusnya dicetak miring (*Kompas*), bukan huruf tebal.',
        },
        {
          key: 'B',
          text: '(1), (3), dan (5)',
          optionAnalysis:
            'Benar. Kalimat (1) memiringkan istilah bahasa Latin/asing yang belum diserap (*ultimum remedium*). Kalimat (3) memiringkan istilah bahasa asing (*whistleblowing system*). Kalimat (5) mencetak tebal judul bab naskah (**PEMBAHASAN**) sesuai kaidah tipografi naskah dinas.',
        },
        {
          key: 'C',
          text: '(2), (3), dan (5)',
          optionAnalysis:
            'Salah. Kalimat (2) memiringkan judul undang-undang, padahal judul peraturan perundang-undangan Indonesia tidak dicetak miring.',
        },
        {
          key: 'D',
          text: '(3), (4), dan (5)',
          optionAnalysis:
            'Salah. Kalimat (4) salah karena nama surat kabar dicetak miring (*Kompas*), bukan dicetak tebal.',
        },
        {
          key: 'E',
          text: '(1), (4), dan (5)',
          optionAnalysis:
            'Salah. Kalimat (4) melanggar kaidah penulisan nama media massa.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kaidah Huruf Miring dan Huruf Tebal (EYD V):\n1. Huruf Miring digunakan untuk:\n   a. Menuliskan judul buku, majalah, atau surat kabar yang dikutip dalam tulisan (contoh: surat kabar *Kompas*, majalah *Tempo*).\n   b. Menuliskan kata atau ungkapan dalam bahasa daerah atau bahasa asing yang belum diserap (*ultimum remedium*, *whistleblowing system*).\n   c. PENGECUALIAN: Judul perundang-undangan (Undang-Undang Nomor 20 Tahun 2023) TIDAK dicetak miring.\n2. Huruf Tebal digunakan untuk:\n   a. Menegaskan bagian tulisan yang sudah dicetak miring (misal dalam entri kamus).\n   b. Menegaskan bagian karangan, seperti judul bab (**BAB I PENDAHULUAN**, **PEMBAHASAN**) atau subbab.',
        trapWarning:
          'Banyak yang mengira judul undang-undang dicetak miring layaknya judul buku. Menurut kaidah perancangan peraturan (UU No. 12/2011) dan EYD, nama undang-undang ditulis tegak dengan huruf kapital.',
      },
    },
    {
      id: 'TWK-07-HOTS-06',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Tanda Koma vs Titik Koma pada Kalimat Majemuk',
      stem: 'Perhatikan kalimat rancangan regulasi berikut:\n"Pemerintah pusat menyalurkan dana alokasi khusus kepada pemerintah daerah [...] pemerintah daerah wajib menyusun laporan pertanggungjawaban berkala [...] dan Badan Pemeriksa Keuangan berwenang melakukan audit uji petik atas realisasi fisik proyek."\n\nUntuk memisahkan bagian-bagian kalimat majemuk yang setara dan klausa yang sudah mengandung tanda koma di dalamnya, tanda baca yang paling tepat mengisi kurung siku [...] secara berturut-turut adalah ....',
      options: [
        {
          key: 'A',
          text: 'koma (,) dan koma (,)',
          optionAnalysis:
            'Salah. Menggunakan tanda koma saja dapat memicu kesalahpahaman sintaksis (comma splice) karena klausa-klausa tersebut merupakan kalimat majemuk setara yang mandiri dan berbobot kompleks.',
        },
        {
          key: 'B',
          text: 'titik dua (:) dan koma (,)',
          optionAnalysis:
            'Salah. Titik dua digunakan untuk mengawali rincian atau penjelasan lengkap, bukan memisahkan klausa setara.',
        },
        {
          key: 'C',
          text: 'titik koma (;) dan koma (,)',
          optionAnalysis:
            'Benar. Tanda titik koma (;) digunakan sebagai pengganti konjungsi antarklausa setara yang mandiri, sedangkan sebelum konjungsi pertentangan/penghubung penutup rincian klausa kompleks dapat digunakan koma atau titik koma yang seimbang.',
        },
        {
          key: 'D',
          text: 'titik koma (;) dan titik koma (;)',
          optionAnalysis:
            'Salah. Jika pada rincian terakhir sudah ada konjungsi "dan", meletakkan titik koma tepat sebelum "dan" pada kalimat majemuk tanpa perincian vertikal adalah berlebihan.',
        },
        {
          key: 'E',
          text: 'tanda pisah (—) dan tanda hubung (-)',
          optionAnalysis:
            'Salah. Tanda pisah digunakan untuk aposisi/sisipan, bukan pemisah antarklausa klausa setara dalam kalimat majemuk.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Fungsi Tanda Titik Koma (;) dalam EYD Edisi V:\n1. Tanda titik koma dapat dipakai sebagai pengganti kata penghubung untuk memisahkan bagian-bagian kalimat yang sejenis dan setara (kalimat majemuk setara tanpa konjungsi).\n2. Tanda titik koma dipakai pada akhir perincian yang berupa klausa.\n3. Tanda titik koma dipakai untuk memisahkan bagian-bagian perincian dalam kalimat yang sudah menggunakan tanda koma.\nDalam kalimat soal, klausa pertama dan kedua dipisahkan tanda titik koma (;), kemudian sebelum klausa ketiga yang diawali konjungsi koordinatif "dan" dipakai tanda koma (,).',
        trapWarning:
          'Jangan gunakan titik dua (:) untuk memisahkan klausa setara. Titik dua hanya digunakan untuk perincian deklaratif.',
      },
    },
    {
      id: 'TWK-07-HOTS-07',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Tanda Hubung (-) vs Tanda Pisah (—)',
      stem: 'Perhatikan kalimat-kalimat berikut:\n(1) Pertemuan tingkat tinggi negara anggota ASEAN diselenggarakan pada tanggal 10--14 November 2026.\n(2) Nilai luhur Pancasila—yang digali dari peradaban nusantara berabad-abad lampau—harus menjadi kompas moral setiap ASN.\n(3) Pemerintah merestrukturisasi program perlindungan sosial untuk periode 2024—2029 demi menjaga daya beli masyarakat.\n(4) Para peserta ujian dipersilakan membawa alat tulis: pulpen, pensil 2B, dan penghapus.\n(5) Kenaikan pangkat periode Oktober dapat diajukan oleh pegawai yang ber-SK Gubernur.\n\nAnalisis penggunaan tanda baca yang BENAR menurut EYD Edisi V adalah ....',
      options: [
        {
          key: 'A',
          text: 'Kalimat (1) benar karena menggunakan dua tanda hubung untuk menyatakan jarak.',
          optionAnalysis:
            'Salah. Untuk menyatakan "sampai dengan" atau "sampai ke" digunakan tanda pisah em (—) atau en (–), bukan mengetikkan dua tanda hubung (--).',
        },
        {
          key: 'B',
          text: 'Kalimat (2) dan (3) benar karena tanda pisah (—) tepat digunakan untuk membatasi penyisipan keterangan tambahan serta menyatakan rentang waktu (sampai dengan).',
          optionAnalysis:
            'Benar. Pada kalimat (2), tanda pisah (em dash / —) mengapit aposisi/keterangan penjelas yang memberi penegasan. Pada kalimat (3), tanda pisah dipakai di antara dua bilangan/tahun yang berarti "sampai dengan" tanpa spasi.',
        },
        {
          key: 'C',
          text: 'Kalimat (4) salah karena tanda titik dua dilarang digunakan setelah kata benda alat tulis.',
          optionAnalysis:
            'Salah. Kalimat (4) benar karena tanda titik dua digunakan pada akhir pernyataan lengkap yang diikuti rincian.',
        },
        {
          key: 'D',
          text: 'Kalimat (5) salah karena awalan ber- tidak boleh digabung tanda hubung dengan singkatan kapital.',
          optionAnalysis:
            'Salah. Penulisan "ber-SK" adalah tepat menurut kaidah penyambungan imbuhan kecil dengan singkatan kapital.',
        },
        {
          key: 'E',
          text: 'Hanya kalimat (5) yang memenuhi kaidah tata bahasa Indonesia baku.',
          optionAnalysis:
            'Salah. Kalimat (2) dan (3) juga menggunakan tanda pisah secara tepat sesuai kaidah EYD V.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kaidah Tanda Hubung (-) dan Tanda Pisah (—) dalam EYD V:\n1. Tanda Pisah (—) dipakai untuk:\n   a. Membatasi penyisipan kata atau kalimat yang memberi penjelasan di luar bangun utama kalimat (contoh kalimat 2).\n   b. Dipakai di antara dua bilangan, tanggal, atau tempat yang berarti "sampai dengan" atau "sampai ke" (contoh kalimat 3: 2024—2029; Jakarta—Surabaya). Ditulis rapat tanpa spasi di kiri dan kanannya.\n2. Tanda Hubung (-) dipakai untuk menyambung suku kata, menyambung unsur kata ulang, merangkai unsur terikat dengan singkatan berhuruf kapital (ber-SK, non-ASN, KTP-el).',
        trapWarning:
          'Tanda pisah (—) lebih panjang dari tanda hubung (-). Dalam rentang tahun atau tanggal (10—14 November), kaidah baku mewajibkan tanda pisah (artinya "sampai dengan"), bukan tanda hubung (-).',
      },
    },
    {
      id: 'TWK-07-HOTS-08',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Kesepadanan Struktur dan Subjek Semu Preposisi',
      stem: 'Bacalah kalimat naskah dinas berikut:\n"Bagi seluruh pimpinan satuan kerja di lingkungan kementerian harus segera menyampaikan laporan hasil evaluasi akuntabilitas kinerja kepada sekretaris jenderal paling lambat akhir triwulan pertama."\n\nKalimat di atas dikategorikan TIDAK EFEKTIF karena mengalami kecacatan struktur gramatikal berupa ....',
      options: [
        {
          key: 'A',
          text: 'Kehilangan unsur subjek akibat penempatan preposisi "Bagi" di awal kalimat.',
          optionAnalysis:
            'Benar. Kehadiran kata depan (preposisi) "Bagi" di awal klausula mengubah fungsi nomina "seluruh pimpinan satuan kerja" menjadi keterangan (prepositional phrase), sehingga kalimat tersebut tidak memiliki Subjek gramatikal yang sah sebelum predikat "harus segera menyampaikan".',
        },
        {
          key: 'B',
          text: 'Penggunaan verba bantu bertumpuk "harus segera" yang memicu pleonasme.',
          optionAnalysis:
            'Salah. Frasa "harus segera" adalah modalitas penegas waktu yang lazim dalam kalimat perintah administratif dan bukan penyebab utama kecacatan struktur kalimat.',
        },
        {
          key: 'C',
          text: 'Ketiadaan unsur objek penderita setelah verba transitif "menyampaikan".',
          optionAnalysis:
            'Salah. Objek kalimat tersebut hadir secara jelas, yaitu "laporan hasil evaluasi akuntabilitas kinerja".',
        },
        {
          key: 'D',
          text: 'Ketidaksejajaran bentuk pada frasa "paling lambat akhir triwulan pertama".',
          optionAnalysis:
            'Salah. Frasa tersebut merupakan keterangan waktu yang sah secara gramatikal.',
        },
        {
          key: 'E',
          text: 'Penggunaan kata depan "kepada" yang tidak tepat mendahului penerima laporan.',
          optionAnalysis:
            'Salah. Preposisi "kepada" tepat digunakan untuk menandai keterangan objek peruntukan/penerima.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Dalam sintaksis bahasa Indonesia, kalimat baku sekurang-kurangnya wajib memiliki Subjek (S) dan Predikat (P) yang jelas. Kesalahan paling umum pada teks dinas adalah meletakkan preposisi (bagi, untuk, dalam, kepada, tentang, menurut) di depan nomina subjek:\n- "Bagi seluruh pimpinan... harus menyampaikan..." -> S hilang karena berubah menjadi Keterangan.\nPerbaikan kalimat efektif: Hilangkan kata "Bagi", sehingga kalimat berbunyi: "Seluruh pimpinan satuan kerja di lingkungan kementerian harus segera menyampaikan..." (Subjek: Seluruh pimpinan satuan kerja; Predikat: harus segera menyampaikan).',
        trapWarning:
          'Jebakan "Subjek Semu": Setiap kali melihat kalimat diawali kata "Dalam...", "Untuk...", "Bagi...", "Tentang...", waspadai apakah ada subjek mandiri setelahnya atau predikatnya langsung menyusul tanpa subjek.',
      },
    },
    {
      id: 'TWK-07-HOTS-09',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Kehematan Kata dan Eliminasi Pleonasme',
      stem: 'Perhatikan kutipan sambutan bupati berikut:\n"Demi untuk mewujudkan tata kelola birokrasi yang bersih, maka oleh karena itu para bupati-bupati sekalian dihimbau agar supaya saling bekerja sama satu sama lain secara sinergis."\n\nPerbaikan kalimat di atas agar memenuhi prinsip kehematan kata tanpa mengubah inti pesan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Demi mewujudkan tata kelola birokrasi yang bersih, oleh karena itu para bupati dihimbau supaya bekerja sama satu sama lain.',
          optionAnalysis:
            'Salah. Masih mengandung kata nonbaku "dihimbau" (seharusnya "diimbau"), redundansi "oleh karena itu", dan frasa berlebih "satu sama lain" setelah kata "bekerja sama".',
        },
        {
          key: 'B',
          text: 'Untuk mewujudkan tata kelola birokrasi yang bersih, para bupati diimbau agar bekerja sama secara sinergis.',
          optionAnalysis:
            'Benar. Kalimat ini mengeliminasi semua pleonasme: "demi untuk" -> "untuk"; membuang "maka oleh karena itu"; "para bupati-bupati sekalian" -> "para bupati"; memperbaiki kata tidak baku "dihimbau" menjadi baku "diimbau"; "agar supaya" -> "agar"; dan membuang redundansi "saling... satu sama lain".',
        },
        {
          key: 'C',
          text: 'Demi untuk mewujudkan tata kelola birokrasi bersih, bupati-bupati sekalian diimbau saling bekerja sama.',
          optionAnalysis:
            'Salah. Masih mempertahankan gabungan kata mubazir "Demi untuk" dan jamak ganda "bupati-bupati sekalian".',
        },
        {
          key: 'D',
          text: 'Mewujudkan tata kelola birokrasi yang bersih maka para bupati diimbau supaya bekerja bersama-sama satu dengan yang lain.',
          optionAnalysis:
            'Salah. Penempatan konjungsi "maka" merusak kesepadanan klausa utama, serta frasa penutup tetap boros kata.',
        },
        {
          key: 'E',
          text: 'Untuk mewujudkan birokrasi bersih, maka para bupati-bupati dihimbau bekerja sama secara sinergis.',
          optionAnalysis:
            'Salah. Menggunakan kata "maka" yang tidak perlu di awal klausa utama, jamak ganda "bupati-bupati", dan kata nonbaku "dihimbau".',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Prinsip Kehematan Kata (Kalimat Efektif) mengharuskan eliminasi redundansi:\n1. Pleonasme sinonim bertumpuk: "demi untuk" (pilih salah satu: demi ATAU untuk); "agar supaya" (pilih agar ATAU supaya).\n2. Pleonasme jamak ganda: "para bupati-bupati sekalian" (pilih "para bupati" ATAU "bupati-bupati").\n3. Pleonasme kata resiprokal: "saling bekerja sama satu sama lain" (kata "bekerja sama" sudah bermakna saling/resiprokal, sehingga "saling" dan "satu sama lain" mubazir).\n4. Konjungsi ganda: "maka oleh karena itu" dibuang karena klausa anak sudah diawali konjungsi penanda tujuan.\n5. Diksi baku: "dihimbau" tidak baku, bentuk baku KBBI adalah **diimbau** (tanpa h).',
        trapWarning:
          'Bentuk baku menurut KBBI adalah "imbau", bukan "himbau"; "isap", bukan "hisap"; "utang", bukan "hutang".',
      },
    },
    {
      id: 'TWK-07-HOTS-10',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Kecermatan Penalaran dan Ketaksaan Makna',
      stem: 'Perhatikan kalimat berita investigasi pengadaan barang publik berikut:\n"Pemeriksa internal menemukan pengadaan sepuluh unit komputer jinjing milik bendahara dinas yang baru dilaporkan rusak berat saat proses inventarisasi aset berlangsung."\n\nKalimat tersebut mengandung ketaksaan (ambiguitas makna sintaksis) karena frasa "yang baru" dapat ditafsirkan ganda, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Apakah komputernya yang berjumlah sepuluh unit ataukah pengadaannya yang dilakukan sepuluh kali.',
          optionAnalysis:
            'Salah. Frasa "sepuluh unit" secara tegas menerangkan jumlah fisik komputer jinjing.',
        },
        {
          key: 'B',
          text: 'Apakah yang baru adalah status bendahara dinasnya, unit komputer jinjingnya, ataukah waktu pelaporan rusaknya.',
          optionAnalysis:
            'Benar. Konstruksi pewatas "yang baru" letaknya mengambang di antara nomina "bendahara dinas", "komputer jinjing", dan verba "dilaporkan rusak". Pembaca bisa mengartikan: (1) bendaharanya yang baru menjabat, (2) komputernya yang berstatus barang baru, atau (3) laporan kerusakannya yang baru saja disampaikan.',
        },
        {
          key: 'C',
          text: 'Apakah pemeriksa internal berasal dari inspektorat daerah atau dari BPK RI.',
          optionAnalysis:
            'Salah. Pihak pemeriksa dinyatakan internal secara definitif, bukan sumber ambiguitas frasealis.',
        },
        {
          key: 'D',
          text: 'Apakah kerusakan komputer terjadi sebelum atau setelah proses inventarisasi aset dimulai.',
          optionAnalysis:
            'Salah. Kalimat menerangkan waktu "saat proses inventarisasi aset berlangsung" dengan cukup jelas.',
        },
        {
          key: 'E',
          text: 'Apakah komputer jinjing tersebut milik pribadi bendahara atau aset inventaris milik kedinasan.',
          optionAnalysis:
            'Salah. Kata "aset" di akhir kalimat sudah menunjukkan konteks kepemilikan kedinasan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kecermatan penalaran menuntut sebuah kalimat tidak menimbulkan penafsiran ganda (ambigu/taksa). Ambiguitas sintaksis sering dipicu oleh penempatan klitik/frasa pewatas ("yang baru", "yang lama", "milik") di belakang runtunan nomina majemuk:\nDalam kalimat: "...komputer jinjing milik bendahara dinas yang baru dilaporkan rusak berat...", posisi "yang baru" bisa menerangkan bendaharanya (bendahara baru), komputernya (komputer baru), atau pelaporannya (baru dilaporkan).\nPerbaikan: "Pemeriksa internal menemukan sepuluh unit komputer jinjing milik bendahara dinas baru saja dilaporkan rusak..." atau "...menemukan bahwa sepuluh unit komputer jinjing yang baru dibeli oleh dinas dilaporkan rusak...".',
        trapWarning:
          'Soal ketaksaan menguji kepekaan peserta dalam menata modifier (pewatas) kalimat agar menempel tepat pada kata yang ingin diterangkan (D-M / Miterangkan-Menerangkan).',
      },
    },
    {
      id: 'TWK-07-HOTS-11',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Format Kepala dan Kaki Naskah Dinas',
      stem: 'Perhatikan petikan penutup naskah dinas resmi surat edaran kementerian berikut:\n\nDemikian surat edaran ini disampaikan untuk menjadi pedoman dalam pelaksanaan tugas. Atas perhatian dan kerja samanya, kami ucapkan banyak terima kasih.\n\nJakarta, 24 April 2026\nSekretaris Jenderal,\n(tanda tangan & cap jabatan)\nProf. Dr. Hendra Gunawan, S.E., M.Si.\nNIP. 19780512 200312 1 002\n\nBerdasarkan kaidah Tata Naskah Dinas Instansi Pemerintah dan EYD V, terdapat TIGA KESALAHAN baku dalam penggalan naskah di atas, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Kata "kerja samanya" seharusnya ditulis terpisah "kerja sama", frasa "kami ucapkan banyak terima kasih" mubazir (cukup "diucapkan terima kasih"), dan penulisan "NIP." tidak menggunakan tanda titik ("NIP").',
          optionAnalysis:
            'Benar. Tiga kesalahan tersebut adalah:\n1. Kata ganti "-nya" pada "kerja samanya" tidak tepat karena merujuk orang ketiga (seharusnya "kerja sama Saudara" atau "kerja sama Bapak/Ibu");\n2. Frasa "banyak terima kasih" tidak baku dan berlebihan dalam surat dinas resmi (cukup "terima kasih");\n3. Singkatan Nomor Induk Pegawai adalah "NIP", bukan "NIP." (tanpa titik). Selain itu kata "kerja sama" adalah dua kata terpisah.',
        },
        {
          key: 'B',
          text: 'Penulisan gelar akademik "Prof. Dr." salah, penulisan nama kota "Jakarta" harus menyertakan nama provinsi, dan tanda tangan tidak boleh disertai cap jabatan.',
          optionAnalysis:
            'Salah. Penulisan singkatan gelar "Prof. Dr." sudah tepat, nama kota pada surat edaran tidak memerlukan provinsi, dan cap jabatan resmi wajib ada.',
        },
        {
          key: 'C',
          text: 'Kata "Sekretaris Jenderal" harus ditulis miring, tanggal surat harus menggunakan angka bulan (24-04-2026), dan gelar magister "M.Si." salah.',
          optionAnalysis:
            'Salah. Nama jabatan tidak dicetak miring, penulisan tanggal surat dinas wajib menggunakan nama bulan huruf, dan gelar "M.Si." sudah benar.',
        },
        {
          key: 'D',
          text: 'Kata "Demikian" tidak boleh mengawali alinea penutup, singkatan "S.E." tidak memerlukan titik, dan kata "pedoman" tidak baku.',
          optionAnalysis:
            'Salah. Kata "Demikian" adalah rumus baku penutup surat dinas, gelar sarjana "S.E." wajib bertitik, dan "pedoman" adalah kata baku.',
        },
        {
          key: 'E',
          text: 'Gelar profesor tidak boleh disandingkan dengan doktor, tanggal surat harus ditulis lengkap hari, dan NIP tidak boleh dicantumkan.',
          optionAnalysis:
            'Salah. Gelar akademis profesor dan doktor dapat dicantumkan berdampingan, dan NIP pejabat penandatangan wajib dicantumkan dalam surat dinas instansi.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Koreksi Tata Naskah Dinas (PermenPAN-RB No. 80/2012, Peraturan ANRI No. 5/2021, EYD V):\n1. Kata ganti kepemilikan orang ketiga "-nya" ("kerja samanya") salah digunakan untuk menyapa pihak kedua penerima surat. Bentuk yang tepat: "Atas perhatian Saudara..." atau "Atas perhatian Bapak/Ibu...".\n2. Diksi penutup "banyak terima kasih" atau "beribu-ribu terima kasih" merupakan bahasa lisan/berlebihan. Bentuk baku naskah dinas: "...kami sampaikan terima kasih."\n3. Penulisan singkatan akronim kedinasan: **NIP** (tanpa titik), bukan "NIP.". Demikian pula NIK (tanpa titik).\n4. Penulisan kata majemuk "kerja sama" dipisah spasi (bukan "kerjasama").',
        trapWarning:
          'Ingat: NIP, NIK, SIM, KTP ditulis TANPA titik di belakang huruf terakhir (bukan N.I.P. atau NIP.). Gelar akademik wajib menggunakan titik di setiap singkatan (S.E., M.Si., Ph.D.).',
      },
    },
    {
      id: 'TWK-07-HOTS-12',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Bahasa Hukum Konsiderans Peraturan Perundang-undangan',
      stem: 'Dalam teknik penyusunan peraturan perundang-undangan (Lampiran II UU No. 12 Tahun 2011 sebagaimana telah diubah dengan UU No. 13 Tahun 2022), bahasa yang digunakan pada bagian Konsiderans "Menimbang" memiliki kebakuan struktur tertentu. Manakah perumusan klausul Menimbang berikut yang SESUAI dengan asas kebakuan bahasa perundang-undangan?',
      options: [
        {
          key: 'A',
          text: 'Menimbang: a. Bahwa dalam rangka untuk mewujudkan tertib administrasi kepegawaian, maka dipandang perlu menetapkan Keputusan Menteri;',
          optionAnalysis:
            'Salah. Mengandung pleonasme "dalam rangka untuk", kata penghubung pengandaian "maka" yang merusak anak kalimat, dan bentuk pasif kuno "dipandang perlu" (pedoman baku menggunakan frasa "perlu menetapkan").',
        },
        {
          key: 'B',
          text: 'Menimbang: a. bahwa untuk mewujudkan tertib administrasi kepegawaian, perlu menetapkan Peraturan Menteri;',
          optionAnalysis:
            'Benar. Menurut pedoman baku UU 12/2011 Lampiran II angka 23-28: kata "bahwa" diawali huruf kecil karena didahului tanda titik dua, diikuti alasan pokok yang lugas tanpa pleonasme ("untuk mewujudkan..."), diakhiri frasa "perlu menetapkan...", dan diakhiri tanda baca titik koma (;).',
        },
        {
          key: 'C',
          text: 'Menimbang: a. Bahwasanya demi tertibnya administrasi kepegawaian adalah merupakan hal yang sangat mendesak;',
          optionAnalysis:
            'Salah. Kata "Bahwasanya" adalah bentuk arkais yang tidak dianjurkan, dan frasa "adalah merupakan" adalah kopula ganda yang melanggar kalimat efektif.',
        },
        {
          key: 'D',
          text: 'Menimbang: a. berhubung karena tertib administrasi pegawai belum terlaksana secara optimal;',
          optionAnalysis:
            'Salah. Bagian konsiderans menimbang wajib diawali kata "bahwa", bukan "berhubung karena".',
        },
        {
          key: 'E',
          text: 'Menimbang: a. bahwa berhubung untuk kelancaran pelaksanaan tugas kedinasan aparatur;',
          optionAnalysis:
            'Salah. Frasa "berhubung untuk" rancu dan tidak memiliki kesepadanan predikatif.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Lampiran II Bab I Huruf C UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan:\n1. Konsiderans Menimbang memuat uraian singkat mengenai pokok pikiran yang menjadi latar belakang dan alasan pembuatan peraturan.\n2. Tiap-tiap pokok pikiran diawali dengan kata "bahwa" (huruf "b" kecil karena kelanjutan dari kata Menimbang:).\n3. Tidak boleh menggunakan kata arkais atau mubazir seperti "bahwasanya", "dalam rangka untuk", "adalah merupakan", atau "maka".\n4. Pokok pikiran diakhiri dengan frasa "...perlu menetapkan [Bentuk Peraturan]...;" dan diakhiri dengan tanda baca titik koma (;).',
        trapWarning:
          'Huruf awal kata "bahwa" pada konsiderans ditulis dengan huruf kecil ("bahwa"), BUKAN huruf kapital ("Bahwa"), karena merupakan kelanjutan langsung dari kata "Menimbang :".',
      },
    },
    {
      id: 'TWK-07-HOTS-13',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Penentuan Ide Pokok Teks Kebijakan Publik',
      stem: 'Bacalah paragraf berikut dengan saksama:\n"Transformasi digital dalam birokrasi pemerintahan bukan sekadar memindahkan dokumen cetak ke dalam format PDF atau membuat aplikasi layanan publik baru. Integrasi sistem antarsatuan kerja, pembagian basis data tunggal (single source of truth), serta perubahan pola pikir aparatur sipil negara menuju budaya kerja berbasis data menjadi prasyarat mutlak. Tanpa penyelarasan arsitektur sistem dan kesiapan sumber daya manusia, ribuan aplikasi yang dibangun kementerian dan lembaga justru melahirkan silo-silo sistem informasi baru yang memboroskan anggaran negara. Oleh karena itu, keberhasilan digitalisasi birokrasi sangat ditentukan oleh interoperabilitas data dan kesiapan budaya kerja ASN, bukan pada kuantitas aplikasi yang diciptakan."\n\nIde pokok paragraf tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Kelemahan dokumen PDF dan risiko pemborosan belanja aplikasi pemerintah daerah.',
          optionAnalysis:
            'Salah. Dokumen PDF dan belanja aplikasi hanyalah stimulus ilustrasi pendukung, bukan gagasan utama yang menjiwai seluruh paragraf.',
        },
        {
          key: 'B',
          text: 'Faktor penentu keberhasilan transformasi digital birokrasi pemerintahan.',
          optionAnalysis:
            'Benar. Paragraf ini berpola induktif (dengan kesimpulan ditegaskan di akhir melalui konjungsi "Oleh karena itu"). Seluruh uraian membahas bahwa kunci/faktor penentu keberhasilan transformasi digital terletak pada interoperabilitas data dan perubahan pola pikir/budaya kerja, bukan kuantitas aplikasi.',
        },
        {
          key: 'C',
          text: 'Bahaya pembentukan silo-silo sistem informasi baru di kementerian dan lembaga.',
          optionAnalysis:
            'Salah. Silo sistem informasi merupakan argumen penjelas akibat negatif bila interoperabilitas tidak dibangun.',
        },
        {
          key: 'D',
          text: 'Kewajiban seluruh ASN dalam mengoperasikan ribuan aplikasi layanan publik baru.',
          optionAnalysis:
            'Salah. Teks justru mengkritik keberadaan ribuan aplikasi baru yang tidak terintegrasi.',
        },
        {
          key: 'E',
          text: 'Tanggung jawab kementerian koordinator dalam menghapus aplikasi layanan masyarakat.',
          optionAnalysis:
            'Salah. Paragraf tidak membicarakan kementerian koordinator atau penghapusan aplikasi masyarakat secara spesifik.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Cara Menemukan Ide Pokok Paragraf:\n1. Identifikasi Kalimat Utama: Kalimat terakhir diawali penanda konjungsi simpulan ("Oleh karena itu, keberhasilan digitalisasi birokrasi sangat ditentukan oleh interoperabilitas data dan kesiapan budaya kerja ASN, bukan pada kuantitas aplikasi yang diciptakan").\n2. Paragraf ini bertipe **Induktif** (rincian penjelasan khusus dipaparkan di awal, lalu ditarik simpulan umum di akhir).\n3. Abstraksikan kalimat utama tersebut: intinya adalah **faktor penentu keberhasilan transformasi digital birokrasi**.',
        trapWarning:
          'Jangan memilih opsi yang hanya mewakili satu kalimat penjelas (seperti dokumen PDF atau silo aplikasi). Ide pokok harus memayungi seluruh isi bacaan.',
      },
    },
    {
      id: 'TWK-07-HOTS-14',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pernyataan Melemahkan Argumen Teks Kebijakan',
      stem: 'Bacalah teks argumentasi kebijakan berikut:\n"Penerapan sistem kerja fleksibel (Flexible Working Arrangement / FWA) bagi ASN terbukti meningkatkan efisiensi operasional kantor hingga 25% dan menurunkan tingkat stres pegawai di instansi pusat. Hasil survei internal menunjukkan bahwa 82% pegawai merasa lebih produktif saat bekerja secara hibrida karena dapat menghemat waktu perjalanan dinas komuter. Dengan demikian, kementerian berkesimpulan bahwa kebijakan FWA layak diperluas secara seragam ke seluruh unit kerja instansi pemerintah tanpa terkecuali guna mendongkrak indeks kepuasan kinerja aparatur."\n\nManakah pernyataan berikut yang PALING EFEKTIF MELEMAHKAN kesimpulan kementerian dalam teks di atas?',
      options: [
        {
          key: 'A',
          text: 'Banyak pegawai di instansi pusat memanfaatkan waktu luang untuk berwirausaha digital di luar jam kerja kedinasan.',
          optionAnalysis:
            'Salah. Pernyataan ini tidak secara langsung meruntuhkan korelasi efisiensi dan kepuasan kerja FWA dalam tugas dinas.',
        },
        {
          key: 'B',
          text: 'Unit kerja garda terdepan pelayanan publik langsung (frontline services) seperti imigrasi, bea cukai, dan rumah sakit daerah membutuhkan kehadiran fisik wajib yang kinerjanya merosot drastis jika diterapkan skema kerja jarak jauh.',
          optionAnalysis:
            'Benar. Kesimpulan kementerian menyatakan bahwa FWA layak diperluas "secara seragam ke seluruh unit kerja tanpa terkecuali". Fakta bahwa unit pelayanan langsung garda terdepan membutuhkan kehadiran fisik mutlak dan kinerjanya akan merosot jika dipaksakan FWA secara langsung membantah dan meruntuhkan generalisasi kesimpulan kementerian tersebut.',
        },
        {
          key: 'C',
          text: 'Sebagian besar instansi kementerian telah memiliki infrastruktur koneksi internet pita lebar yang memadai.',
          optionAnalysis:
            'Salah. Fakta ini justru mendukung (menguatkan) kelayakan penerapan sistem kerja fleksibel.',
        },
        {
          key: 'D',
          text: 'Penghematan anggaran operasional kantor dapat dialokasikan untuk membiayai program pelatihan kepemimpinan pegawai.',
          optionAnalysis:
            'Salah. Hal ini merupakan dampak positif lanjutan yang menguatkan, bukan melemahkan argumen.',
        },
        {
          key: 'E',
          text: 'Survei tersebut dilakukan dengan menggunakan kuesioner elektronik terenkripsi yang diisi secara sukarela.',
          optionAnalysis:
            'Salah. Aspek teknis kuesioner tidak meruntuhkan argumen inti mengenai kelayakan FWA.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kaidah Logika Penalaran Teks (Critical Reasoning):\n1. Identifikasi Kesimpulan Penulis: "kebijakan FWA layak diperluas secara SERAGAM ke SELURUH unit kerja instansi pemerintah TANPA TERKECUALI".\n2. Celah Logika (Flaw): Premis hanya menguji pegawai instansi pusat (pekerjaan administratif), tetapi kesimpulannya digeneralisasikan secara ekstrem ke "seluruh unit kerja tanpa terkecuali".\n3. Pernyataan yang melemahkan harus mengeksploitasi celah tersebut: Membuktikan bahwa tidak semua unit kerja cocok dengan FWA, khususnya layanan langsung lapangan (imigrasi, rumah sakit, bea cukai) yang membutuhkan kehadiran fisik.',
        trapWarning:
          'Kunci melemahkan argumen adalah mencari premis tandingan yang menyerang titik paling rapuh (dalam hal ini kata "secara seragam ke seluruh unit tanpa terkecuali").',
      },
    },
    {
      id: 'TWK-07-HOTS-15',
      moduleId: 'TWK-07',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Diksi Baku Konseptual Naskah Kinerja Publik',
      stem: 'Bacalah penggalan paragraf laporan akuntabilitas berikut:\n"Pemerintah terus berupaya mempercepat proses [1]... regulasi agar tercipta iklim investasi yang kondusif. Sebagai langkah [2]..., tim penilai melakukan uji kelayakan secara [3]... untuk memastikan bahwa sistem baru tersebut memenuhi [4]... tata kelola yang [5]... dan akuntabel."\n\nDeretan kata baku yang paling tepat untuk mengisi bagian rumpang [1] sampai [5] berturut-turut adalah ....',
      options: [
        {
          key: 'A',
          text: 'simplifikasi; antisipatif; komprehensif; standar; transparan',
          optionAnalysis:
            'Benar. Kelima kata tersebut merupakan bentuk baku menurut KBBI VI: simplifikasi (bukan simplisir), antisipatif (bukan antisipasif), komprehensif (bukan komprehensip), standar (bukan standard), dan transparan (bukan transparant).',
        },
        {
          key: 'B',
          text: 'simplisir; antisipasif; komprehensip; standarisasi; transparan',
          optionAnalysis:
            'Salah. Kata "simplisir", "antisipasif", dan "komprehensip" merupakan bentuk tidak baku dari simplifikasi, antisipatif, dan komprehensif.',
        },
        {
          key: 'C',
          text: 'simplifikasi; antisipatif; komprehensif; standardisasi; transparansi',
          optionAnalysis:
            'Salah. Pengisian bagian [4] membutuhkan kata benda ukuran kelayakan ("standar", bukan standardisasi yang bermakna proses penetapan standar), dan bagian [5] membutuhkan kata sifat sejajar dengan akuntabel ("transparan", bukan kata benda transparansi).',
        },
        {
          key: 'D',
          text: 'penyederhanaan; antisipasi; komprehensif; standard; transparan',
          optionAnalysis:
            'Salah. Kata "standard" masih menggunakan ejaan bahasa Inggris (baku: standar), dan "antisipasi" merupakan kata benda sehingga canggung mengisi fungsi atributif [2] ("sebagai langkah antisipasi" vs kalimat meminta kata sifat).',
        },
        {
          key: 'E',
          text: 'simplisir; antisipatif; komprehensip; standar; transparan',
          optionAnalysis:
            'Salah. Mengandung kata nonbaku "simplisir" dan "komprehensip".',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Kaidah Penyerapan Kosakata Asing & Ketepatan Diksi (KBBI VI & EYD V):\n1. Akhiran bahasa Inggris -cation / -fication diserap menjadi -kasi: simplification -> simplifikasi (bukan simplisir).\n2. Akhiran -ive diserap menjadi -if: anticipative -> antisipatif; comprehensive -> komprehensif (bukan komprehensip).\n3. Kata dasar standard diserap menjadi **standar** (tanpa d di akhir). Proses penyesuaian menjadi kata kerja/proses adalah **standardisasi** (dengan d).\n4. Keselarasan fungsi gramatikal: "...tata kelola yang [transparan] dan [akuntabel]" menuntut adjektiva yang sejajar.',
        trapWarning:
          'Bedakan kata dasar dan turunannya: kata dasarnya adalah "standar", tetapi proses penetapan standarnya adalah "standardisasi" (bukan standarisasi). Pada soal, kata yang dicari adalah kata dasar kriteria yaitu "standar".',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TWK-07-01',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Apa bunyi Pasal 36 UUD 1945 dan apa maknanya bagi negara?',
      back: '"Bahasa Negara ialah Bahasa Indonesia." Menegaskan Bahasa Indonesia sebagai satu-satunya bahasa resmi kenegaraan dalam administrasi publik, hukum, dan diplomasi resmi.',
      memoryHook: 'Pasal 36 = Bahasa Negara.',
    },
    {
      id: 'FC-TWK-07-02',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Undang-undang nomor berapakah yang mengatur tentang Bendera, Bahasa, Lambang Negara, serta Lagu Kebangsaan?',
      back: 'Undang-Undang Nomor 24 Tahun 2009 (merinci kewajiban penggunaan Bahasa Indonesia pada Pasal 25–45).',
      memoryHook: 'UU 24 Tahun 2009 = 4 Simbol Kedaulatan Negara (Bendera, Bahasa, Lambang, Lagu).',
    },
    {
      id: 'FC-TWK-07-03',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Sebutkan 1 monoftong baru dan 4 diftong yang diakui resmi dalam EYD Edisi V!',
      back: 'Monoftong baru: eu.\nDiftong: ai, au, ei, oi.',
      memoryHook: 'Monoftong = 1 (eu). Diftong = 4 (ai, au, ei, oi).',
    },
    {
      id: 'FC-TWK-07-04',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Bagaimana kaidah penulisan bentuk terikat "maha" yang diikuti kata dasar vs kata berimbuhan?',
      back: 'Maha + Kata Dasar = GABUNG (Mahakuasa, Mahabijaksana), KECUALI kata "Esa" (Maha Esa).\nMaha + Kata Turunan/Berimbuhan = PISAH KAPITAL (Maha Pengasih, Maha Penyayang).',
      memoryHook: 'Dasar Gabung, Esa Pisah, Imbuhan Pisah Huruf Besar.',
    },
    {
      id: 'FC-TWK-07-05',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Kapan bentuk terikat (antar-, pasca-, non-, pro-, sub-) wajib menggunakan tanda hubung (-)?',
      back: 'Wajib tanda hubung jika dirangkaikan dengan kata berawalan huruf kapital atau singkatan kapital (contoh: non-ASN, pro-Indonesia, anti-KPK). Jika huruf kecil, serangkai tanpa tanda hubung (antarkota, pascapanen).',
      memoryHook: 'Ketemu Huruf Kapital = Pakai Strip (-).',
    },
    {
      id: 'FC-TWK-07-06',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Bagaimana kaidah penulisan gabungan kata yang mendapat imbuhan satu sisi vs dua sisi (konfiks)?',
      back: 'Satu sisi (awalan/akhiran saja) = PISAH (bertepuk tangan, tanda tangani).\nDua sisi (awalan + akhiran sekaligus) = GABUNG SERANGKAI (menandatangani, pertanggungjawaban, dilipatgandakan).',
      memoryHook: 'Satu sisi pisah, konfiks serempak gabung.',
    },
    {
      id: 'FC-TWK-07-07',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Apa syarat utama kesepadanan struktur kalimat efektif agar tidak terjebak "subjek semu"?',
      back: 'Subjek tidak boleh didahului preposisi (bagi, untuk, dalam, kepada, tentang). Hilangkan kata depan tersebut agar inti kalimat memiliki Subjek gramatikal yang sah.',
      memoryHook: 'Preposisi di depan memakan Subjek.',
    },
    {
      id: 'FC-TWK-07-08',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Sebutkan 4 contoh pleonasme (pemborosan kata) yang sering muncul sebagai jebakan kalimat efektif!',
      back: '1. Sinonim bertumpuk (demi untuk, agar supaya).\n2. Jamak ganda (para menteri-menteri, daftar nama-nama).\n3. Kopula ganda (adalah merupakan).\n4. Resiprokal ganda (saling tolong-menolong satu sama lain).',
      memoryHook: 'Pilih salah satu, buang yang dobel.',
    },
    {
      id: 'FC-TWK-07-09',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Tuliskan bentuk baku dari kata-kata yang sering salah ini: standarisasi, antri, apotik, atlit, legalisir, dihimbau!',
      back: 'Standardisasi (bukan standarisasi), antre (bukan antri), apotek (bukan apotik), atlet (bukan atlit), legalisasi (bukan legalisir), diimbau (bukan dihimbau).',
      memoryHook: 'Standardisasi, antre, apotek, atlet, legalisasi, diimbau.',
    },
    {
      id: 'FC-TWK-07-10',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Bagaimana aturan penulisan alamat tujuan naskah dinas resmi?',
      back: '1. Tanpa kata "Kepada".\n2. Gunakan "Yth." tanpa sapaan Bapak/Ibu di depan jabatan institusional.\n3. Kata "Jalan" tidak disingkat (bukan Jl./Jln.).\n4. Tanpa frasa "di Tempat".',
      memoryHook: 'Tanpa Kepada, Tanpa Bapak di Jabatan, Jalan Utuh.',
    },
    {
      id: 'FC-TWK-07-11',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Bedakan fungsi Tanda Hubung (-) vs Tanda Pisah (—) dalam kaidah EYD V!',
      back: 'Tanda Hubung (-) = menyambung suku kata, kata ulang, merangkai imbuhan dengan huruf kapital (non-ASN).\nTanda Pisah (—) = membatasi aposisi/sisipan keterangan penjelas dan menyatakan rentang nilai/tahun "sampai dengan" (2024—2029).',
      memoryHook: 'Hubung (-) = sambung kata; Pisah (—) = sampai dengan / keterangan sisipan.',
    },
    {
      id: 'FC-TWK-07-12',
      moduleId: 'TWK-07',
      category: 'TWK',
      front: 'Bagaimana cara menentukan jenis paragraf berdasarkan letak kalimat utamanya?',
      back: 'Deduktif = kalimat utama di awal (umum -> khusus).\nInduktif = kalimat utama di akhir, ditandai konjungsi simpulan (jadi, dengan demikian, oleh karena itu).\nCampuran = diawali kalimat utama dan ditegaskan kembali di akhir.',
      memoryHook: 'Deduktif = Depan; Induktif = Ikir/Belakang; Campuran = Depan & Belakang.',
    },
  ],
};
