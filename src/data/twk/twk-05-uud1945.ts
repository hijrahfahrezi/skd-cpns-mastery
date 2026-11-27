import { StudyModule } from '@/types/skd';

export const twk05Uud1945: StudyModule = {
  id: 'TWK-05',
  category: 'TWK',
  order: 5,
  title: 'Pilar Negara: UUD 1945 & Ketatanegaraan',
  subtitle:
    'Makna Pembukaan, sejarah konstitusi, komparasi sebelum vs sesudah Amandemen I–IV, lembaga negara, dan HAM.',
  estimatedMinutes: 75,
  blueprint: [
    {
      type: 'timeline',
      title: '1. Kronologi Sejarah Konstitusi Indonesia & Amandemen UUD 1945 (1945–2002)',
      events: [
        {
          date: '18 Agustus 1945 – 27 Desember 1949',
          title: 'UUD 1945 (Periode Proklamasi)',
          significance:
            'Disahkan oleh PPKI pada 18 Agustus 1945. Terdiri atas Pembukaan, Batang Tubuh (16 bab, 37 pasal, 49 ayat, 4 pasal Aturan Peralihan, 2 ayat Aturan Tambahan), dan Penjelasan. Bentuk negara Republik Kesatuan dengan sistem pemerintahan presidensial, namun sempat bergeser ke parlementer lewat Maklumat Wakil Presiden No. X dan Maklumat Pemerintah 14 November 1945.',
        },
        {
          date: '27 Desember 1949 – 17 Agustus 1950',
          title: 'Konstitusi RIS 1949',
          significance:
            'Sebagai konsekuensi Konferensi Meja Bundar (KMB), Indonesia berubah menjadi Republik Indonesia Serikat (RIS) berbentuk federasi yang terdiri dari negara-negara bagian, dengan sistem pemerintahan parlementer semu (quasi parlementer) di mana Perdana Menteri memimpin kabinet.',
        },
        {
          date: '17 Agustus 1950 – 5 Juli 1959',
          title: 'Undang-Undang Dasar Sementara (UUDS) 1950',
          significance:
            'Indonesia kembali ke bentuk negara kesatuan dengan menganut sistem parlementer murni. Jatuh bangunnya kabinet (7 kabinet dalam 9 tahun) dan kegagalan Dewan Konstituante menetapkan UUD baru memicu instabilitas nasional.',
        },
        {
          date: '5 Juli 1959 – 1999',
          title: 'Dekrit Presiden 5 Juli 1959 & UUD 1945 Pra-Amandemen',
          significance:
            'Presiden Soekarno mengeluarkan Dekrit Presiden yang membubarkan Konstituante, menetapkan berlakunya kembali UUD 1945, serta membatalkan UUDS 1950. Era ini mencakup Demokrasi Terpimpin (Orde Lama) dan Orde Baru di mana UUD 1945 dijadikan dokumen sakral yang tidak boleh diubah.',
        },
        {
          date: '1999 – 2002',
          title: 'Amandemen UUD 1945 Tahap I–IV oleh MPR',
          significance:
            'Pasca-reformasi 1998, MPR melakukan 4 kali amandemen bertahap: Tahap I (1999: pembatasan kekuasaan presiden), Tahap II (2000: DPR, Pemda, HAM), Tahap III (2001: Pemilu, DPD, MK, BPK, Pemakzulan), dan Tahap IV (2002: Pendidikan, Perekonomian, Aturan Peralihan/Tambahan, penghapusan DPA). Penjelasan resmi ditiadakan dan materi normatifnya dimasukkan ke pasal-pasal.',
        },
      ],
    },
    {
      type: 'comparison_table',
      title: '2. Komparasi Struktur Ketatanegaraan RI: Pra-Amandemen vs Pasca-Amandemen',
      headers: [
        'Aspek Ketatanegaraan',
        'UUD 1945 Pra-Amandemen',
        'UUD 1945 Pasca-Amandemen (I–IV)',
      ],
      rows: [
        [
          'Lembaga Tertinggi Negara',
          'MPR sebagai pemegang kedaulatan rakyat sepenuhnya dan penjelmaan seluruh rakyat (*mandataris* MPR).',
          'Tidak ada lembaga tertinggi negara; semua lembaga negara berkedudukan setara (*horizontal checks and balances*). Kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD (Pasal 1 ayat 2).',
        ],
        [
          'Pemilihan Presiden & Wapres',
          'Dipilih oleh MPR dengan suara terbanyak tanpa batas periode masa jabatan yang tegas (Pasal 7 asli: "dapat dipilih kembali").',
          'Dipilih langsung oleh rakyat dalam satu pasangan calon (Pasal 6A); masa jabatan maksimal 2 periode (5 tahun per periode, Pasal 7).',
        ],
        [
          'Kekuasaan Membentuk UU',
          'Kekuasaan legislasi berada di tangan Presiden dengan persetujuan DPR (Pasal 5 ayat 1 asli).',
          'Kekuasaan membentuk UU dialihkan ke DPR (Pasal 20 ayat 1), dengan pembahasan bersama Presiden untuk mendapat persetujuan bersama (Pasal 20 ayat 2).',
        ],
        [
          'Kekuasaan Kehakiman',
          'Dilakukan oleh Mahkamah Agung (MA) dan badan peradilan di bawahnya (Pasal 24 asli).',
          'Dilakukan oleh Mahkamah Agung (MA) beserta peradilan di bawahnya dan Mahkamah Konstitusi (MK) (Pasal 24 ayat 2). Ditambah Komisi Yudisial (KY) yang mandiri (Pasal 24B).',
        ],
        [
          'Lembaga Penasihat Negara',
          'Dewan Pertimbangan Agung (DPA) berdiri sebagai lembaga tinggi negara mandiri (Pasal 16 asli).',
          'DPA dihapuskan pada Amandemen IV. Presiden dapat membentuk suatu dewan pertimbangan yang berkedudukan di bawah Presiden (Wantimpres, Pasal 16 perubahan).',
        ],
        [
          'Sistematika Naskah UUD',
          'Pembukaan, Batang Tubuh (16 bab, 37 pasal, 49 ayat), dan Penjelasan Resmi.',
          'Pembukaan dan Pasal-pasal (21 bab, 73 pasal, 170 ayat, 3 pasal Aturan Peralihan, 2 pasal Aturan Tambahan). Penjelasan ditiadakan secara yuridis.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '3. Makna Filosofis 4 Alinea Pembukaan UUD 1945 & Pokok-Pokok Pikiran',
      content:
        'Pembukaan UUD 1945 menempati kedudukan sebagai Staatsfundamentalnorm (pokok kaidah negara yang fundamental). Para pendiri bangsa dan kesepakatan MPR sepakat bahwa Pembukaan tidak boleh diubah karena mengubah Pembukaan sama dengan membubarkan Negara Kesatuan Republik Indonesia.',
      keyPoints: [
        'Alinea I: Memuat dalil objektif ("bahwa penjajahan di atas dunia harus dihapuskan karena tidak sesuai dengan peri-kemanusiaan dan peri-keadilan") dan dalil subjektif (aspirasi bangsa Indonesia untuk membebaskan diri dari penjajahan).',
        'Alinea II: Memuat pengakuan atas perjuangan pergerakan kemerdekaan yang telah sampai pada saat yang berbahagia, serta cita-cita negara Indonesia: "merdeka, bersatu, berdaulat, adil dan makmur".',
        'Alinea III: Memuat motivasi spiritual yang luhur bahwa kemerdekaan Indonesia dicapai "atas berkat rahmat Allah Yang Maha Kuasa" dan didorong oleh keinginan luhur bangsa untuk berkehidupan kebangsaan yang bebas.',
        'Alinea IV: Memuat prinsip fundamental penyelenggaraan negara: (1) 4 Tujuan Negara (melindungi segenap bangsa & seluruh tumpah darah, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, melaksanakan ketertiban dunia), (2) Ketentuan pembentukan UUD, (3) Bentuk negara Republik berkedaulatan rakyat, dan (4) Dasar falsafah negara Pancasila.',
        '4 Pokok Pikiran Pembukaan: (I) Pokok Pikiran Persatuan (Sila 3), (II) Pokok Pikiran Keadilan Sosial (Sila 5), (III) Pokok Pikiran Kedaulatan Rakyat (Sila 4), (IV) Pokok Pikiran Ketuhanan & Kemanusiaan yang adil dan beradab (Sila 1 & Sila 2).',
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Peta Wewenang Lembaga Negara & Mekanisme Pengawasan Silang (Checks and Balances)',
      headers: ['Lembaga Negara', 'Dasar Konstitusional', 'Tugas & Wewenang Utama', 'Batas Wewenang / Mekanisme Kontrol'],
      rows: [
        [
          'MPR (Majelis Permusyawaratan Rakyat)',
          'Pasal 2 & Pasal 3',
          'Mengubah & menetapkan UUD; melantik Presiden & Wapres; memberhentikan Presiden/Wapres dalam masa jabatan menurut UUD.',
          'Terdiri atas seluruh anggota DPR & DPD. Tidak lagi menetapkan GBHN dan tidak lagi memilih Presiden dalam kondisi normal.',
        ],
        [
          'Presiden & Wakil Presiden',
          'Pasal 4 s/d Pasal 17',
          'Memegang kekuasaan pemerintahan (eksekutif); berhak mengajukan RUU dan menetapkan Perppu; memegang kekuasaan tertinggi atas TNI.',
          'Membuat perjanjian internasional krusial harus dengan persetujuan DPR (Pasal 11); mengangkat duta/menerima duta dengan pertimbangan DPR (Pasal 13); grasi/rehabilitasi dengan pertimbangan MA (Pasal 14(1)); amnesti/abolisi dengan pertimbangan DPR (Pasal 14(2)).',
        ],
        [
          'DPR (Dewan Perwakilan Rakyat)',
          'Pasal 19 s/d Pasal 22B',
          'Fungsi Legislasi, Anggaran, dan Pengawasan. Memiliki hak Interpelasi, Angket, dan Menyatakan Pendapat.',
          'RUU dibahas bersama Presiden untuk mufakat; anggota DPR dipilih melalui pemilu legislatif perwakilan partai.',
        ],
        [
          'DPD (Dewan Perwakilan Daerah)',
          'Pasal 22C & Pasal 22D',
          'Mengajukan & ikut membahas RUU terkait otonomi daerah, hubungan pusat-daerah, pemekaran daerah, dan pengelolaan SDA.',
          'Tidak memiliki hak persetujuan akhir (veto) pengesahan UU; anggotanya perseorangan non-partai dari tiap provinsi berjumlah sama (maksimal 1/3 jumlah anggota DPR).',
        ],
        [
          'BPK (Badan Pemeriksa Keuangan)',
          'Pasal 23E s/d Pasal 23G',
          'Memeriksa pengelolaan dan tanggung jawab keuangan negara secara bebas dan mandiri.',
          'Hasil pemeriksaan (LHP) diserahkan kepada DPR, DPD, dan DPRD sesuai lingkup kewenangan; anggota dipilih DPR dengan pertimbangan DPD dan diresmikan Presiden.',
        ],
        [
          'MA (Mahkamah Agung)',
          'Pasal 24 & Pasal 24A',
          'Mengadili pada tingkat kasasi, menguji peraturan perundang-undangan di bawah UU terhadap UU (*judicial review* regulasi turunan).',
          'Hakim agung diusulkan Komisi Yudisial ke DPR untuk persetujuan dan ditetapkan Presiden.',
        ],
        [
          'MK (Mahkamah Konstitusi)',
          'Pasal 24C',
          '4 Wewenang: (1) Menguji UU terhadap UUD 1945, (2) Memutus sengketa kewenangan lembaga negara (SKLN), (3) Memutus pembubaran partai politik, (4) Memutus perselisihan hasil pemilu (PHPU). 1 Kewajiban: Memutus dugaan pelanggaran hukum Presiden/Wapres (*impeachment*).',
          '9 orang hakim konstitusi (3 diajukan MA, 3 diajukan DPR, 3 diajukan Presiden) dan ditetapkan oleh Presiden. Putusan MK bersifat *final and binding*.',
        ],
        [
          'KY (Komisi Yudisial)',
          'Pasal 24B',
          'Mengusulkan pengangkatan Hakim Agung kepada DPR dan menjaga serta menegakkan kehormatan, keluhuran martabat, dan perilaku hakim.',
          'Lembaga penunjang yudikatif (*auxiliary body*); tidak berwenang mengadili perkara atau membatalkan putusan hakim.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '5. Klaster Hak Asasi Manusia (Pasal 28A–28J) & Derogable vs Non-Derogable Rights',
      content:
        'Bab XA UUD 1945 hasil Amandemen Kedua (2000) mengadopsi standar Universal Declaration of Human Rights (UDHR) ke dalam hukum positif Indonesia.',
      keyPoints: [
        'Non-Derogable Rights (Pasal 28I ayat 1): Hak-hak yang tidak dapat dikurangi dalam keadaan apa pun (bahkan dalam keadaan darurat/perang): (1) Hak untuk hidup, (2) Hak untuk tidak disiksa, (3) Hak kemerdekaan pikiran dan hati nurani, (4) Hak beragama, (5) Hak untuk tidak diperbudak, (6) Hak diakui sebagai pribadi di hadapan hukum, (7) Hak untuk tidak dituntut atas dasar hukum yang berlaku surut (*non-retroaktif*).',
        'Derogable Rights: Hak asasi yang pemenuhannya dapat dibatasi atau ditangguhkan oleh negara dalam kondisi tertentu (misalnya hak kebebasan berkumpul, berserikat, berekspresi, dan mobilitas gerak).',
        'Prinsip Pembatasan Hak (Pasal 28J ayat 2): Pembatasan hak asasi HANYA BISA dilakukan dengan dan berdasarkan UNDANG-UNDANG, semata-mata demi menjamin penghormatan atas hak orang lain, moral, nilai-nilai agama, keamanan, dan ketertiban umum dalam masyarakat demokratis.',
        'Hierarki Peraturan Perundang-undangan (Pasal 7 UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022): (1) UUD 1945 -> (2) Ketetapan MPR -> (3) UU / Perppu -> (4) Peraturan Pemerintah (PP) -> (5) Peraturan Presiden (Perpres) -> (6) Perda Provinsi -> (7) Perda Kabupaten/Kota.',
      ],
    },
    {
      type: 'comparison_table',
      title: '6. Matriks Lengkap Pasal-Pasal Kunci UUD 1945 (Pasal 1–37, Aturan Peralihan & Aturan Tambahan)',
      headers: [
        'Bab & Pasal',
        'Pokok Pengaturan & Ayat Kunci',
        'Status Amandemen & Catatan Anti-Jebakan TWK',
      ],
      rows: [
        [
          'Bab I: Pasal 1 (Ayat 1–3)',
          '(1) Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik; (2) Kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD; (3) Negara Indonesia adalah negara hukum (rechtstaat).',
          'Ayat (1) asli/tidak diubah; Ayat (2) & (3) Amandemen III (2001). Bentuk NKRI dikunci Pasal 37 ayat (5) agar tidak dapat diubah.',
        ],
        [
          'Bab II: Pasal 2–3 (MPR)',
          'Pasal 2: MPR terdiri atas anggota DPR dan DPD yang dipilih melalui pemilu; bersidang sedikitnya 1 kali dalam 5 tahun di ibu kota negara; putusan dengan suara terbanyak. Pasal 3: (1) Mengubah & menetapkan UUD; (2) Melantik Presiden dan/atau Wapres; (3) Memberhentikan Presiden dan/atau Wapres dalam masa jabatannya menurut UUD.',
          'Pasal 2(1) Amandemen IV; Pasal 3 Amandemen III. MPR tidak lagi berkedudukan sebagai lembaga tertinggi negara dan tidak lagi menetapkan GBHN maupun memilih Presiden secara normal.',
        ],
        [
          'Bab III: Pasal 4–5 (Kekuasaan Pemerintahan)',
          'Pasal 4: Presiden memegang kekuasaan pemerintahan menurut UUD, dibantu satu orang Wapres. Pasal 5: (1) Presiden berhak mengajukan RUU kepada DPR; (2) Presiden menetapkan Peraturan Pemerintah (PP) untuk menjalankan UU sebagaimana mestinya.',
          'Pasal 4 tidak diamandemen; Pasal 5(1) Amandemen I (1999) menggeser hak membentuk UU dari Presiden ke DPR.',
        ],
        [
          'Bab III: Pasal 6 & 6A (Syarat & Pilpres Langsung)',
          'Pasal 6: Calon Presiden & Wapres harus WNI sejak kelahirannya, tidak pernah menerima kewarganegaraan lain karena kehendaknya sendiri, tidak pernah mengkhianati negara, serta mampu rohani dan jasmani. Pasal 6A: Dipilih dalam satu pasangan secara langsung oleh rakyat; menang jika meraih >50% suara total dengan sedikitnya 20% suara di lebih dari 1/2 jumlah provinsi (jika tidak terpenuhi, dua pasangan teratas masuk putaran kedua).',
          'Pasal 6 Amandemen III; Pasal 6A Amandemen III & IV (ayat 4 tentang putaran kedua). Calon diusulkan oleh parpol atau gabungan parpol peserta pemilu.',
        ],
        [
          'Bab III: Pasal 7, 7A, 7B, 7C (Masa Jabatan & Pemakzulan)',
          'Pasal 7: Masa jabatan Presiden & Wapres 5 tahun, sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk 1 kali masa jabatan. Pasal 7A–7B: Pemberhentian (impeachment) hanya karena pengkhianatan negara, korupsi, penyuapan, tindak pidana berat lainnya, perbuatan tercela, atau tidak lagi memenuhi syarat -> DPR usul (kuorum 2/3 hadir, 2/3 setuju) -> MK wajib memutus <= 90 hari -> MPR bersidang <= 30 hari (kuorum 3/4 hadir, 2/3 setuju). Pasal 7C: Presiden tidak dapat membekukan dan/atau membubarkan DPR.',
          'Pasal 7 Amandemen I; Pasal 7A–7C Amandemen III. Perhatikan angka kunci pemakzulan: 90 hari di MK, 30 hari di MPR, 3/4 kuorum MPR.',
        ],
        [
          'Bab III: Pasal 8–9 (Kekosongan & Sumpah Jabatan)',
          'Pasal 8: (1) Jika Presiden mangkat/berhenti/diberhentikan/tidak dapat melakukan kewajibannya, diganti Wapres sampai habis masa jabatannya; (2) Jika terjadi kekosongan Wapres, selambatnya 60 hari MPR memilih Wapres dari 2 calon yang diusulkan Presiden; (3) Jika Presiden & Wapres mangkat/berhenti bersamaan, pelaksana tugas kepresidenan adalah Menlu, Mendagri, dan Menhan secara bersama-sama, lalu selambatnya 30 hari MPR memilih Presiden & Wapres dari 2 pasangan calon peraih suara terbanyak ke-1 dan ke-2 pada pemilu sebelumnya. Pasal 9: Sumpah/janji Presiden & Wapres di hadapan MPR/DPR.',
          'Pasal 8 Amandemen III & IV (ayat 3); Pasal 9 Amandemen I. Triumvirat pelaksana tugas kepresidenan wajib hafal: Menlu + Mendagri + Menhan.',
        ],
        [
          'Bab III: Pasal 10–12 (Panglima, Perjanjian & Keadaan Bahaya)',
          'Pasal 10: Presiden memegang kekuasaan tertinggi atas AD, AL, dan AU. Pasal 11: Presiden dengan persetujuan DPR menyatakan perang, membuat perdamaian & perjanjian dengan negara lain (terutama yang menimbulkan akibat luas & mendasar bagi kehidupan rakyat, keuangan negara, dan perubahan UU). Pasal 12: Presiden menyatakan keadaan bahaya yang syarat dan akibatnya ditetapkan dengan UU.',
          'Pasal 10 & 12 tidak pernah diamandemen; Pasal 11 Amandemen III (menambah syarat persetujuan DPR untuk perjanjian berdampak luas).',
        ],
        [
          'Bab III: Pasal 13–16 (Hak Prerogatif, Duta & Dewan Pertimbangan)',
          'Pasal 13: Presiden mengangkat duta/konsul dan menerima duta negara lain dengan memperhatikan pertimbangan DPR. Pasal 14: (1) Grasi dan rehabilitasi dengan memperhatikan pertimbangan MA; (2) Amnesti dan abolisi dengan memperhatikan pertimbangan DPR. Pasal 15: Gelar, tanda jasa, dan lain-lain tanda kehormatan diatur UU. Pasal 16: Presiden membentuk suatu dewan pertimbangan yang bertugas memberi nasihat dan pertimbangan kepada Presiden (Wantimpres).',
          'Pasal 13–15 Amandemen I; Pasal 16 Amandemen IV (sekaligus menghapus Bab IV tentang DPA yang semula sejajar lembaga tinggi negara). Jembatan keledai Pasal 14: MA-GR (Grasi, Rehabilitasi) vs DPR-AA (Amnesti, Abolisi).',
        ],
        [
          'Bab V: Pasal 17 (Kementerian Negara)',
          '(1) Presiden dibantu oleh menteri-menteri negara; (2) Menteri-menteri itu diangkat dan diberhentikan oleh Presiden; (3) Setiap menteri membidangi urusan tertentu dalam pemerintahan; (4) Pembentukan, pengubahan, dan pembubaran kementerian negara diatur dalam UU.',
          'Ayat (2) & (3) Amandemen I; Ayat (4) Amandemen III (diatur lebih lanjut lewat UU No. 39 Tahun 2008 tentang Kementerian Negara).',
        ],
        [
          'Bab VI: Pasal 18, 18A, 18B (Pemerintahan Daerah)',
          'Pasal 18: NKRI dibagi atas daerah provinsi, dan daerah provinsi dibagi atas kabupaten dan kota; menjalankan otonomi seluas-luasnya kecuali urusan pemerintah pusat; Gubernur/Bupati/Wali Kota dipilih secara demokratis; DPRD dipilih lewat pemilu. Pasal 18A: Hubungan wewenang & keuangan/pelayanan umum/SDA pusat-daerah diatur adil dan selaras dengan UU. Pasal 18B: Negara mengakui & menghormati satuan pemda yang bersifat khusus/istimewa serta kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya.',
          'Semua disahkan pada Amandemen II (2000). Menjadi payung hukum otonomi daerah asimetris (Aceh, DIY, DKI/DKJ, Papua, IKN).',
        ],
        [
          'Bab VII: Pasal 19–22B (DPR & Perppu)',
          'Pasal 19: Anggota DPR dipilih melalui pemilu, bersidang sedikitnya 1 kali setahun. Pasal 20: DPR memegang kekuasaan membentuk UU; RUU dibahas bersama Presiden; RUU yang disetujui bersama namun tidak disahkan Presiden dalam 30 hari sah menjadi UU dan wajib diundangkan. Pasal 20A: Fungsi legislasi, anggaran, dan pengawasan + hak interpelasi, angket, menyatakan pendapat. Pasal 21: Anggota DPR berhak mengajukan usul RUU. Pasal 22: Dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Perppu (wajib disetujui DPR pada persidangan berikut, jika tidak harus dicabut). Pasal 22A–22B: Tata cara pembentukan UU & pemberhentian anggota DPR.',
          'Pasal 19–21 Amandemen I & II; Pasal 22 tidak diamandemen; Pasal 22A–22B Amandemen II. Perhatikan batas 30 hari pengesahan UU (Pasal 20 ayat 5).',
        ],
        [
          'Bab VIIA & VIIB: Pasal 22C, 22D, 22E (DPD & Pemilu)',
          'Pasal 22C: Anggota DPD dipilih dari tiap provinsi melalui pemilu dengan jumlah sama dan total tidak lebih dari 1/3 jumlah anggota DPR; bersidang min. 1 kali setahun. Pasal 22D: DPD berhak mengajukan & ikut membahas RUU terkait otonomi daerah, hubungan pusat-daerah, pemekaran, pengelolaan SDA, serta perimbangan keuangan; memberi pertimbangan atas RUU APBN, pajak, pendidikan, dan agama. Pasal 22E: Pemilu Luber Jurdil setiap 5 tahun sekali untuk memilih DPR, DPD, Presiden/Wapres, dan DPRD; diselenggarakan oleh KPU yang nasional, tetap, dan mandiri.',
          'Seluruhnya hasil Amandemen III (2001). DPD tidak ikut memberikan persetujuan akhir pengesahan RUU menjadi UU.',
        ],
        [
          'Bab VIII & VIIIA: Pasal 23, 23A–23G (Keuangan & BPK)',
          'Pasal 23: APBN ditetapkan tiap tahun dengan UU (jika DPR tidak menyetujui RAPBN yang diusulkan Presiden, Pemerintah menjalankan APBN tahun lalu). Pasal 23A: Pajak & pungutan lain yang bersifat memaksa untuk keperluan negara diatur dengan UU. Pasal 23B–23D: Macam/harga mata uang, hal keuangan negara, dan Bank Sentral independen. Pasal 23E–23G: BPK memeriksa pengelolaan dan tanggung jawab keuangan negara secara bebas & mandiri; hasil pemeriksaan diserahkan ke DPR, DPD, dan DPRD; anggota BPK dipilih DPR dengan pertimbangan DPD dan diresmikan Presiden.',
          'Amandemen III & IV (23B & 23D di Amandemen IV). BPK berkedudukan di ibu kota negara dan memiliki perwakilan di setiap provinsi.',
        ],
        [
          'Bab IX & IXA: Pasal 24, 24A–24C, 25, 25A (Kekuasaan Kehakiman & Wilayah)',
          'Pasal 24: Kekuasaan kehakiman merdeka dilakukan oleh MA & badan peradilan di bawahnya (umum, agama, militer, TUN) dan oleh MK. Pasal 24A: MA mengadili kasasi & menguji peraturan di bawah UU terhadap UU. Pasal 24B: KY mandiri mengusulkan hakim agung dan menjaga kehormatan, keluhuran martabat, serta perilaku hakim. Pasal 24C: MK (9 hakim: 3 MA, 3 DPR, 3 Presiden) mengadili tingkat pertama & terakhir bersifat final untuk uji UU vs UUD, SKLN, pembubaran parpol, PHPU, serta wajib memutus pendapat DPR soal pemakzulan. Pasal 25: Syarat hakim. Pasal 25A: NKRI negara kepulauan berciri Nusantara.',
          'Pasal 24, 24A–24C hasil Amandemen III & IV (24 ayat 3 di Amandemen IV); Pasal 25 tidak diamandemen; Pasal 25A Amandemen II (2000).',
        ],
        [
          'Bab X & XA: Pasal 26–28J (Warga Negara & Katalog HAM)',
          'Pasal 26: Warga negara & penduduk. Pasal 27: (1) Persamaan di depan hukum & pemerintahan; (2) Pekerjaan & penghidupan layak; (3) Hak & kewajiban bela negara. Pasal 28: Kemerdekaan berserikat, berkumpul, mengeluarkan pikiran. Pasal 28A–28J: Katalog HAM lengkap — hidup (28A), keluarga (28B), pengembangan diri (28C), kepastian hukum & kewarganegaraan (28D), agama/pikiran (28E), informasi (28F), rasa aman & suaka (28G), kesejahteraan/kesehatan/lingkungan/jaminan sosial (28H), 7 hak non-derogable & identitas budaya tradisional (28I), kewajiban menghormati HAM & pembatasan HAM hanya melalui UU (28J).',
          'Pasal 26(2)(3), 27(3), dan 28A–28J seluruhnya hasil Amandemen II (2000). Pasal 28 tidak diamandemen.',
        ],
        [
          'Bab XI & XII: Pasal 29–30 (Agama & Hankam/Sishankamrata)',
          'Pasal 29: (1) Negara berdasar atas Ketuhanan YME; (2) Negara menjamin kemerdekaan tiap penduduk memeluk agamanya dan beribadat menurut agama & kepercayaannya. Pasal 30: (1) Hak & kewajiban usaha hankam; (2) Sishankamrata (TNI & Polri kekuatan utama, rakyat kekuatan pendukung); (3) TNI mempertahankan, melindungi, memelihara keutuhan & kedaulatan; (4) Polri menjaga kamtibmas, melindungi, mengayomi, melayani masyarakat, serta menegakkan hukum.',
          'Pasal 29 tidak pernah diamandemen; Pasal 30 Amandemen II (2000) memisahkan peran TNI (pertahanan) dan Polri (keamanan/penegakan hukum).',
        ],
        [
          'Bab XIII & XIV: Pasal 31–34 (Pendidikan, Kebudayaan, Ekonomi & Kesra)',
          'Pasal 31: Hak & kewajiban pendidikan dasar yang dibiayai pemerintah; prioritas anggaran pendidikan min. 20% dari APBN dan APBD; memajukan IPTEK. Pasal 32: Memajukan kebudayaan nasional di tengah peradaban dunia & menghormati serta memelihara bahasa daerah. Pasal 33: Asas kekeluargaan, cabang produksi penting & SDA dikuasai negara untuk kemakmuran rakyat, prinsip demokrasi ekonomi berkelanjutan. Pasal 34: Fakir miskin & anak terlantar dipelihara negara; sistem jaminan sosial; penyediaan fasilitas kesehatan & umum yang layak.',
          'Seluruh Pasal 31–34 diperbarui pada Amandemen IV (2002). Anggaran pendidikan minimal 20% berlaku baik pada APBN maupun APBD.',
        ],
        [
          'Bab XV & XVI: Pasal 35–37 + Aturan Peralihan & Tambahan',
          'Pasal 35: Bendera Sang Merah Putih. Pasal 36: Bahasa Indonesia. Pasal 36A: Lambang Garuda Pancasila & Bhinneka Tunggal Ika. Pasal 36B: Lagu Kebangsaan Indonesia Raya. Pasal 36C: Ketentuan lanjut diatur UU. Pasal 37: Perubahan UUD (usul min. 1/3 anggota MPR tertulis jelas; sidang dihadiri min. 2/3 anggota MPR; putusan disetujui min. 50% + 1 seluruh anggota MPR; khusus bentuk NKRI tidak dapat diubah). Aturan Peralihan I–III & Aturan Tambahan I–II.',
          'Pasal 35 & 36 tidak pernah diamandemen; Pasal 36A–36C Amandemen II; Pasal 37, Aturan Peralihan I–III & Aturan Tambahan I–II Amandemen IV.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '7. Perbandingan Rinci Amandemen UUD 1945 Tahap I (1999), II (2000), III (2001), dan IV (2002)',
      headers: [
        'Tahap & Tanggal Pengesahan',
        'Rincian Pasal yang Diubah / Ditambah',
        'Terobosan & Pergeseran Struktur Ketatanegaraan',
      ],
      rows: [
        [
          'Amandemen I (Disahkan 19 Oktober 1999)',
          '9 Pasal: Pasal 5(1), 7, 9, 13, 14, 15, 17(2)&(3), 20(1)–(4), dan 21.',
          'Membongkar sistem executive heavy: (1) Membatasi masa jabatan Presiden/Wapres maksimal 2 periode (Pasal 7); (2) Menggeser kekuasaan membentuk UU dari Presiden ke DPR (Pasal 20); (3) Mewajibkan pertimbangan DPR/MA pada pengangkatan duta dan pemberian grasi, rehabilitasi, amnesti, serta abolisi (Pasal 13–14).',
        ],
        [
          'Amandemen II (Disahkan 18 Agustus 2000)',
          '27 Pasal (dalam 7 Bab): Pasal 18, 18A, 18B, 19, 20(5), 20A, 22A, 22B, 25A, 26(2)&(3), 27(3), 28A–28J, 30, 36A, 36B, dan 36C.',
          'Menata hubungan pusat–daerah, warga negara, dan pertahanan: (1) Otonomi daerah luas & daerah khusus/istimewa (Pasal 18–18B); (2) Pengakuan NKRI sebagai negara kepulauan berciri Nusantara (Pasal 25A); (3) Bab XA HAM lengkap (Pasal 28A–28J); (4) Pengesahan RUU otomatis setelah 30 hari & fungsi/hak DPR (Pasal 20(5) & 20A); (5) Pemisahan TNI–Polri (Pasal 30) serta lambang & lagu kebangsaan (Pasal 36A–36C).',
        ],
        [
          'Amandemen III (Disahkan 9 November 2001)',
          '23 Pasal: Pasal 1(2)&(3), 3(1)(3)(4), 6(1)&(2), 6A, 7A, 7B, 7C, 8(1)&(2), 11(2)&(3), 17(4), 22C, 22D, 22E, 23, 23A, 23C, 23E, 23F, 23G, 24(1)&(2), 24A, 24B, dan 24C.',
          'Mendesain ulang arsitektur lembaga negara: (1) Indonesia negara hukum & kedaulatan rakyat dilaksanakan menurut UUD (Pasal 1); (2) Menghapus status MPR sebagai lembaga tertinggi negara; (3) Pilpres langsung oleh rakyat (Pasal 6A) & mekanisme pemakzulan melalui MK (Pasal 7A–7B); (4) Presiden dilarang membubarkan DPR (Pasal 7C); (5) Pembentukan lembaga baru: DPD, KPU mandiri, BPK independen, Mahkamah Konstitusi (MK), dan Komisi Yudisial (KY).',
        ],
        [
          'Amandemen IV (Disahkan 10 Agustus 2002)',
          '13 Pasal + Aturan Peralihan (I–III) & Aturan Tambahan (I–II): Pasal 2(1), 6A(4), 8(3), 11(1), 16, 23B, 23D, 24(3), 31, 32, 33, 34, dan 37.',
          'Finalisasi & penghapusan struktur lama: (1) Seluruh anggota MPR terdiri atas DPR & DPD hasil pemilu (hapus utusan golongan, Pasal 2); (2) Pilpres putaran kedua (Pasal 6A(4)) & Triumvirat Menlu-Mendagri-Menhan (Pasal 8(3)); (3) Menghapus Bab IV DPA dan menggantinya dengan dewan pertimbangan di bawah Presiden (Pasal 16); (4) Bank Sentral independen (Pasal 23D), anggaran pendidikan min. 20% (Pasal 31), demokrasi ekonomi & jaminan sosial (Pasal 33–34); (5) Syarat perubahan UUD & penguncian bentuk NKRI (Pasal 37), serta penghapusan Penjelasan resmi UUD.',
        ],
        [
          'Rekapitulasi Struktur Naskah (Pra vs Pasca-Amandemen)',
          'Pra-Amandemen: Pembukaan, Batang Tubuh (16 Bab, 37 Pasal, 49 Ayat, 4 Aturan Peralihan, 2 Aturan Tambahan), dan Penjelasan.',
          'Pasca-Amandemen I–IV: Pembukaan dan Pasal-pasal (21 Bab termasuk Bab IV yang dihapus, 73 Pasal, 170 Ayat, 3 Pasal Aturan Peralihan, 2 Pasal Aturan Tambahan); Penjelasan ditiadakan. Pasal yang tidak pernah diamandemen: Pembukaan serta Pasal 4, 10, 12, 22, 25, 29, 35, dan 36.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '8. Hierarki Peraturan Perundang-undangan & Asas Hukum (UU No. 12/2011 jo. UU No. 13/2022)',
      headers: [
        'Tingkatan / Ketentuan',
        'Lembaga Pembentuk & Kedudukan Yuridis',
        'Materi Muatan, Mekanisme Uji & Pembaruan UU No. 13/2022',
      ],
      rows: [
        [
          'Sumber Hukum & Hukum Dasar (Pasal 2–3)',
          'Pancasila = Sumber segala sumber hukum negara (Pasal 2). UUD NRI Tahun 1945 = Hukum dasar tertinggi dalam peraturan perundang-undangan (Pasal 3).',
          'Setiap peraturan di bawahnya tidak boleh bertentangan dengan nilai Pancasila (Staatsfundamentalnorm) dan norma UUD 1945.',
        ],
        [
          '1. UUD NRI Tahun 1945 (Urutan ke-1)',
          'Ditetapkan dan diubah oleh MPR berdasarkan prosedur Pasal 37 UUD 1945 (Pembukaan & bentuk NKRI tidak dapat diubah).',
          'Menjadi tolok ukur konstitusionalitas Undang-Undang dalam pengujian (judicial review) oleh Mahkamah Konstitusi.',
        ],
        [
          '2. Ketetapan MPR (Urutan ke-2)',
          'Ketetapan MPRS dan MPR yang masih berlaku sesuai Pasal 2 dan Pasal 4 Tap MPR No. I/MPR/2003.',
          'Masuk kembali dalam hierarki Pasal 7 ayat (1) UU No. 12/2011 (sebelumnya sempat dihapus pada UU No. 10/2004). Contoh: Tap MPRS XXV/1966 dan Tap MPR XI/1998.',
        ],
        [
          '3. Undang-Undang / Perppu (Urutan ke-3)',
          'UU dibentuk oleh DPR dengan persetujuan bersama Presiden (Pasal 20). Perppu ditetapkan oleh Presiden dalam hal ihwal kegentingan memaksa (Pasal 22).',
          'Berkedudukan setara. Perppu wajib diajukan ke DPR pada masa sidang berikutnya untuk disetujui menjadi UU atau dicabut. Pengujian UU terhadap UUD dilakukan oleh MK.',
        ],
        [
          '4. Peraturan Pemerintah / PP (Urutan ke-4)',
          'Ditetapkan oleh Presiden untuk menjalankan Undang-Undang sebagaimana mestinya (Pasal 5 ayat 2 UUD 1945).',
          'Bersifat delegatif: tidak boleh menyimpangi atau memperluas norma UU induknya. Diuji terhadap UU oleh Mahkamah Agung (MA).',
        ],
        [
          '5. Peraturan Presiden / Perpres (Urutan ke-5)',
          'Ditetapkan oleh Presiden untuk menjalankan perintah peraturan lebih tinggi atau menyelenggarakan kekuasaan pemerintahan.',
          'Berada di atas Perda Provinsi dan Perda Kabupaten/Kota (jangan tertukar!). Diuji terhadap UU oleh MA.',
        ],
        [
          '6. Perda Provinsi (Urutan ke-6) & 7. Perda Kab/Kota (Urutan ke-7)',
          'Perda Provinsi dibentuk DPRD Provinsi dengan persetujuan bersama Gubernur. Perda Kab/Kota dibentuk DPRD Kab/Kota dengan persetujuan bersama Bupati/Wali Kota.',
          'Mengatur penyelenggaraan otonomi daerah & tugas pembantuan serta menampung kondisi khusus daerah; tidak boleh bertentangan dengan peraturan lebih tinggi dan kepentingan umum.',
        ],
        [
          'Peraturan Lain yang Diakui (Pasal 8) & Pembaruan UU No. 13/2022',
          'Peraturan MPR, DPR, DPD, MA, MK, BPK, KY, BI, Menteri, badan/lembaga/komisi setingkat, DPRD, Kepala Daerah, dan Peraturan Desa.',
          'Mengikat sepanjang diperintahkan peraturan lebih tinggi atau berdasarkan kewenangan. Pembaruan UU No. 13/2022 (revisi kedua UU 12/2011): melegalkan metode Omnibus dalam pembentukan regulasi, perbaikan teknis pasca-persetujuan bersama, partisipasi masyarakat yang bermakna (meaningful participation), dan proses elektronik.',
        ],
        [
          'Asas-Asas Penyelesaian Konflik Norma',
          'Prinsip penafsiran hierarki dan keberlakuan hukum positif di Indonesia.',
          '(1) Lex Superior Derogat Legi Inferiori (aturan lebih tinggi mengalahkan yang lebih rendah); (2) Lex Specialis Derogat Legi Generali (aturan khusus mengesampingkan aturan umum yang sederajat); (3) Lex Posterior Derogat Legi Priori (aturan baru mengesampingkan aturan lama yang sederajat).',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TWK-05-MD-01',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Sejarah Konstitusi (Peralihan Bentuk Negara)',
      stem: 'Setelah penandatanganan hasil Konferensi Meja Bundar (KMB), Indonesia sempat meninggalkan bentuk negara kesatuan dan memberlakukan konstitusi federasi, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Undang-Undang Dasar Sementara 1950',
          optionAnalysis:
            'Salah. UUDS 1950 justru menandai kembalinya Indonesia ke bentuk negara kesatuan setelah pembubaran RIS pada 17 Agustus 1950.',
        },
        {
          key: 'B',
          text: 'Konstitusi Republik Indonesia Serikat (RIS) 1949',
          optionAnalysis:
            'Benar. Konstitusi RIS 1949 diberlakukan sejak 27 Desember 1949 hingga 17 Agustus 1950 dan mengubah bentuk negara Indonesia menjadi federasi serikat yang terdiri atas beberapa negara bagian.',
        },
        {
          key: 'C',
          text: 'Maklumat Pemerintah No. X Tahun 1945',
          optionAnalysis:
            'Salah. Maklumat No. X dikeluarkan oleh Wakil Presiden Mohammad Hatta pada 16 Oktober 1945 mengenai pemberian kekuasaan legislatif kepada KNIP sebelum terbentuknya MPR/DPR.',
        },
        {
          key: 'D',
          text: 'Rancangan Konstitusi Konstituante 1959',
          optionAnalysis:
            'Salah. Dewan Konstituante gagal menghasilkan konstitusi baru sehingga Presiden mengeluarkan Dekrit 5 Juli 1959.',
        },
        {
          key: 'E',
          text: 'Batang Tubuh UUD 1945 Pasca-Amandemen I',
          optionAnalysis:
            'Salah. Amandemen I baru disahkan pada era Reformasi tahun 1999 dan tetap mempertahankan bentuk negara kesatuan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan hasil KMB di Den Haag akhir 1949, Belanda mengakui kedaulatan Indonesia dalam bentuk federasi bernama Republik Indonesia Serikat (RIS). Konstitusi yang digunakan adalah **Konstitusi RIS 1949** (berlaku 27 Desember 1949 – 17 Agustus 1950) sebelum akhirnya rakyat di berbagai negara bagian menuntut penggabungan kembali menjadi Negara Kesatuan Republik Indonesia (NKRI) dengan dasar UUDS 1950.',
      },
    },
    {
      id: 'TWK-05-MD-02',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Makna Pembukaan UUD 1945 (Alinea IV)',
      stem: 'Alinea keempat Pembukaan UUD 1945 memiliki kedudukan yang sangat fundamental dalam ketatanegaraan Indonesia karena secara eksplisit memuat empat sendi utama kehidupan bernegara, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Tujuan negara, dasar pembentukan UUD, bentuk negara Republik berkedaulatan rakyat, dan dasar negara Pancasila',
          optionAnalysis:
            'Benar. Alinea IV memuat: (1) Tujuan negara (4 butir), (2) Mandat penyusunan kemerdekaan dalam UUD, (3) Bentuk negara Republik dengan kedaulatan rakyat, dan (4) Dasar negara Pancasila.',
        },
        {
          key: 'B',
          text: 'Dalil objektif penjajahan, motivasi spiritual, susunan kabinet presidensial, dan batas wilayah kepulauan',
          optionAnalysis:
            'Salah. Dalil objektif berada di Alinea I, motivasi spiritual di Alinea III, dan susunan kabinet tidak dimuat dalam Pembukaan.',
        },
        {
          key: 'C',
          text: 'Deklarasi hak asasi manusia, pembagian kekuasaan trias politica, pembentukan Mahkamah Konstitusi, dan mata uang nasional',
          optionAnalysis:
            'Salah. Unsur-unsur ini diatur dalam batang tubuh (pasal-pasal UUD), bukan dalam alinea keempat Pembukaan.',
        },
        {
          key: 'D',
          text: 'Pernyataan proklamasi kemerdekaan, pembubaran tentara pendudukan Jepang, serta pengangkatan presiden seumur hidup',
          optionAnalysis:
            'Salah. Pembukaan UUD 1945 tidak memuat pembubaran tentara Jepang maupun pengangkatan presiden seumur hidup.',
        },
        {
          key: 'E',
          text: 'Cita-cita kemerdekaan yang merdeka, bersatu, berdaulat, adil dan makmur beserta sejarah perjuangan pergerakan nasional',
          optionAnalysis:
            'Salah. Cita-cita kemerdekaan dan momentum perjuangan pergerakan nasional adalah isi pokok Alinea Kedua.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Alinea IV Pembukaan UUD 1945 memuat intisari penyelenggaraan negara Republik Indonesia: (1) **Tujuan Nasional** (melindungi segenap bangsa, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, ikut melaksanakan ketertiban dunia); (2) **Ketentuan UUD** ("maka disusunlah kemerdekaan kebangsaan Indonesia itu dalam suatu Undang-Undang Dasar Negara Indonesia"); (3) **Bentuk Negara & Kedaulatan** ("yang terbentuk dalam suatu susunan Negara Republik Indonesia yang berkedaulatan rakyat"); dan (4) **Dasar Falsafah Negara** (rumusan resmi 5 sila Pancasila).',
      },
    },
    {
      id: 'TWK-05-MD-03',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Keanggotaan MPR Pasca-Amandemen',
      stem: 'Berdasarkan Pasal 2 ayat (1) UUD 1945 hasil amandemen, komposisi keanggotaan Majelis Permusyawaratan Rakyat (MPR) terdiri atas ....',
      options: [
        {
          key: 'A',
          text: 'Anggota Dewan Perwakilan Rakyat dan utusan golongan serta utusan daerah yang diangkat Presiden',
          optionAnalysis:
            'Salah. Komposisi ini adalah ketentuan UUD 1945 pra-amandemen di mana terdapat Utusan Golongan dan Utusan Daerah yang diangkat.',
        },
        {
          key: 'B',
          text: 'Anggota Dewan Perwakilan Rakyat dan anggota Dewan Perwakilan Daerah yang dipilih melalui pemilihan umum',
          optionAnalysis:
            'Benar. Bunyi Pasal 2 ayat (1) UUD 1945 pasca-amandemen: "Majelis Permusyawaratan Rakyat terdiri atas anggota Dewan Perwakilan Rakyat dan anggota Dewan Perwakilan Daerah yang dipilih melalui pemilihan umum dan diatur lebih lanjut dengan undang-undang."',
        },
        {
          key: 'C',
          text: 'Seluruh menteri kabinet, pimpinan TNI/Polri, dan perwakilan partai pemenang pemilu',
          optionAnalysis:
            'Salah. Eksekutif dan aparat keamanan tidak menjadi anggota MPR dalam sistem konstitusional Indonesia modern.',
        },
        {
          key: 'D',
          text: 'Anggota DPR bersama para hakim agung dan hakim konstitusi',
          optionAnalysis:
            'Salah. Hakim MA dan MK merupakan pemegang kekuasaan kehakiman (yudikatif) yang independen dan terpisah dari MPR.',
        },
        {
          key: 'E',
          text: 'Seluruh gubernur dan bupati/wali kota yang menjabat di seluruh wilayah Indonesia',
          optionAnalysis:
            'Salah. Kepala daerah adalah bagian dari eksekutif daerah, bukan lembaga legislatif pusat MPR.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Salah satu perubahan terpenting pada Amandemen Ketiga (2001) adalah penataan keanggotaan MPR. Utusan Golongan dan Utusan Daerah yang dahulu diangkat secara politis dihapuskan. Sejak itu, seluruh anggota MPR wajib memiliki mandat demokratis langsung dari rakyat melalui pemilu, yakni terdiri dari **anggota DPR** (mewakili partai politik) dan **anggota DPD** (mewakili wilayah provinsi secara perseorangan).',
      },
    },
    {
      id: 'TWK-05-MD-04',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Hak Prerogatif Presiden & Pertimbangan Lembaga (Pasal 14)',
      stem: 'Dalam menjalankan hak prerogatif di bidang yudisial berdasarkan Pasal 14 UUD 1945 hasil amandemen, Presiden memberikan grasi dan rehabilitasi dengan memperhatikan pertimbangan ..., sedangkan pemberian amnesti dan abolisi memperhatikan pertimbangan ....',
      options: [
        {
          key: 'A',
          text: 'Mahkamah Agung; Dewan Perwakilan Rakyat',
          optionAnalysis:
            'Benar. Pasal 14 ayat (1): Presiden memberi grasi dan rehabilitasi dengan pertimbangan MA. Pasal 14 ayat (2): Presiden memberi amnesti dan abolisi dengan pertimbangan DPR.',
        },
        {
          key: 'B',
          text: 'Dewan Perwakilan Rakyat; Mahkamah Konstitusi',
          optionAnalysis:
            'Salah. MK tidak memberikan pertimbangan dalam pemberian grasi, rehabilitasi, amnesti, maupun abolisi.',
        },
        {
          key: 'C',
          text: 'Komisi Yudisial; Kejaksaan Agung',
          optionAnalysis:
            'Salah. Komisi Yudisial berwenang mengawasi etik hakim dan mencalonkan Hakim Agung, bukan memberi pertimbangan grasi/amnesti.',
        },
        {
          key: 'D',
          text: 'Mahkamah Konstitusi; Mahkamah Agung',
          optionAnalysis:
            'Salah. Tertukar dan salah lembaga; MK tidak terlibat dalam mekanisme Pasal 14 UUD 1945.',
        },
        {
          key: 'E',
          text: 'Dewan Perwakilan Daerah; Dewan Pertimbangan Presiden',
          optionAnalysis:
            'Salah. DPD dan Wantimpres bukan lembaga konstitusional pemberi pertimbangan yuridis untuk grasi/amnesti dalam Pasal 14.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Pasal 14 UUD 1945 pasca-Amandemen Pertama (1999):\n- **Ayat (1):** Presiden memberi **grasi** (pengurangan/pengampunan hukuman terpidana) dan **rehabilitasi** (pemulihan nama baik/kehormatan) dengan memperhatikan pertimbangan **Mahkamah Agung (MA)**.\n- **Ayat (2):** Presiden memberi **amnesti** (pengampunan pidana sekelompok orang) dan **abolisi** (penghentian penuntutan perkara sebelum vonis) dengan memperhatikan pertimbangan **Dewan Perwakilan Rakyat (DPR)**.',
      },
    },
    {
      id: 'TWK-05-MD-05',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Hak Asasi Non-Derogable (Pasal 28I ayat 1)',
      stem: 'Berdasarkan ketentuan Pasal 28I ayat (1) UUD 1945, hak asasi manusia berikut ini yang dikategorikan sebagai hak yang tidak dapat dikurangi dalam keadaan apa pun (*non-derogable rights*) adalah ....',
      options: [
        {
          key: 'A',
          text: 'Hak untuk berserikat, berkumpul, dan mengeluarkan pendapat secara bebas di muka umum',
          optionAnalysis:
            'Salah. Hak berkumpul dan berpendapat (Pasal 28 & 28E ayat 3) adalah *derogable rights* yang dapat dibatasi oleh undang-undang demi ketertiban umum.',
        },
        {
          key: 'B',
          text: 'Hak untuk hidup, hak untuk tidak disiksa, dan hak kemerdekaan pikiran serta hati nurani',
          optionAnalysis:
            'Benar. Ketiganya tercantum eksplisit dalam Pasal 28I ayat (1) bersama dengan hak beragama, hak untuk tidak diperbudak, hak diakui di depan hukum, dan hak tidak dituntut atas hukum yang berlaku surut.',
        },
        {
          key: 'C',
          text: 'Hak memilih tempat tinggal di wilayah negara dan meninggalkannya serta kembali lagi',
          optionAnalysis:
            'Salah. Hak mobilitas domisili (Pasal 28E ayat 1) dapat dibatasi demi alasan keamanan negara atau karantina kesehatan.',
        },
        {
          key: 'D',
          text: 'Hak untuk memperoleh pekerjaan dan upah yang adil dalam hubungan kerja',
          optionAnalysis:
            'Salah. Hak ekonomi dan ketenagakerjaan (Pasal 28D ayat 2) bukan termasuk dalam 7 kategori hak non-derogable Pasal 28I ayat (1).',
        },
        {
          key: 'E',
          text: 'Hak atas akses informasi dan hak berkomunikasi melalui berbagai saluran media',
          optionAnalysis:
            'Salah. Hak informasi (Pasal 28F) dapat dibatasi regulasi terkait rahasia negara, keamanan siber, dan ketertiban umum.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pasal 28I ayat (1) UUD 1945 menyebutkan 7 hak asasi yang bersifat mutlak (*non-derogable rights*): (1) Hak untuk hidup, (2) Hak untuk tidak disiksa, (3) Hak kemerdekaan pikiran dan hati nurani, (4) Hak beragama, (5) Hak untuk tidak diperbudak, (6) Hak untuk diakui sebagai pribadi di hadapan hukum, dan (7) Hak untuk tidak dituntut atas dasar hukum yang berlaku surut. Hak-hak ini tidak boleh dikurangi dalam keadaan apa pun, termasuk dalam status darurat militer atau darurat bencana.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TWK-05-HOTS-01',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Dalil Objektif vs Subjektif Pembukaan (Alinea I)',
      stem: 'Dalam forum sidang Majelis Umum PBB, delegasi diplomatik Indonesia mengecam keras tindakan aneksasi wilayah dan agresi militer sepihak yang dilakukan oleh suatu negara adidaya terhadap negara berdaulat lainnya. Sikap diplomatik Indonesia tersebut tidak semata-mata didasarkan pada kepentingan solidaritas politik, melainkan bersandar pada landasan moral konstitusional Pembukaan UUD 1945 Alinea I yang mengandung ....',
      options: [
        {
          key: 'A',
          text: 'Dalil objektif, yaitu pandangan universal bahwa segala bentuk penjajahan bertentangan dengan peri-kemanusiaan dan peri-keadilan sehingga harus dihapuskan di muka bumi',
          optionAnalysis:
            'Benar. Pernyataan bahwa "penjajahan di atas dunia harus dihapuskan karena tidak sesuai dengan peri-kemanusiaan dan peri-keadilan" merupakan dalil objektif yang berlaku universal bagi seluruh bangsa di dunia tanpa memandang ruang dan waktu.',
        },
        {
          key: 'B',
          text: 'Dalil subjektif, yaitu aspirasi dan tekad internal bangsa Indonesia untuk melepaskan diri dari belenggu kolonialisme Belanda dan Jepang',
          optionAnalysis:
            'Salah (pengecoh). Dalil subjektif merujuk pada kehendak/aspirasi bangsa Indonesia sendiri untuk merdeka ("kemerdekaan adalah hak segala bangsa"), sedangkan kecaman terhadap penindasan di forum dunia didasarkan pada prinsip keadilan universal (dalil objektif).',
        },
        {
          key: 'C',
          text: 'Prinsip keterikatan pakta pertahanan militer multilateral yang mewajibkan Indonesia membela negara korban agresi',
          optionAnalysis:
            'Salah. Indonesia menganut politik luar negeri Bebas Aktif dan menolak bergabung dengan pakta militer manapun.',
        },
        {
          key: 'D',
          text: 'Motivasi spiritual bahwa kemenangan dalam sengketa antarnegara mutlak ditentukan oleh rahmat Tuhan Yang Maha Kuasa',
          optionAnalysis:
            'Salah. Motivasi spiritual termaktub dalam Alinea III Pembukaan UUD 1945, bukan landasan filosofis penolakan penjajahan di Alinea I.',
        },
        {
          key: 'E',
          text: 'Pemberian mandat penuh kepada Dewan Keamanan PBB untuk mengambil alih kedaulatan negara yang berkonflik',
          optionAnalysis:
            'Salah. Tidak ada dasar konstitusional yang menyerahkan kedaulatan negara kepada badan internasional.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Alinea I Pembukaan UUD 1945 memiliki dua dimensi dalil yang sangat penting dalam analisis hukum ketatanegaraan:\n1. **Dalil Objektif**: Kalimat "bahwa penjajahan di atas dunia harus dihapuskan, karena tidak sesuai dengan peri-kemanusiaan dan peri-keadilan." Dalil ini bernilai universal; artinya bangsa Indonesia menolak penjajahan di belahan bumi mana pun terhadap siapa pun karena melanggar hakikat martabat manusia.\n2. **Dalil Subjektif**: Aspirasi bangsa Indonesia untuk membebaskan diri dari penjajahan demi mewujudkan kemerdekaan sendiri.\nKecaman diplomatik di PBB bersandar langsung pada **dalil objektif** tersebut.',
        trapWarning:
          'Perhatikan perbedaan kata kunci: Dalil objektif = nilai keadilan/kemanusiaan universal bagi seluruh dunia; Dalil subjektif = tekad/aspirasi bangsa Indonesia sendiri untuk merdeka.',
      },
    },
    {
      id: 'TWK-05-HOTS-02',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pemisahan Kewenangan Pengujian Norma (MK vs MA)',
      stem: 'Sebuah organisasi profesi kesehatan menilai bahwa ketentuan pembatasan izin praktik dalam Undang-Undang Kesehatan melanggar hak mencari nafkah yang dijamin UUD 1945. Di sisi lain, asosiasi apoteker menilai bahwa Peraturan Menteri Kesehatan (Permenkes) tentang syarat distribusi obat bertentangan dengan ketentuan Undang-Undang Perlindungan Konsumen. Berdasarkan sistem kekuasaan kehakiman dalam UUD 1945, jalur pengujian yuridis (*judicial review*) yang tepat untuk kedua kasus tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Uji materiil UU Kesehatan diajukan ke Mahkamah Konstitusi, sedangkan uji legalitas Permenkes terhadap UU diajukan ke Mahkamah Agung',
          optionAnalysis:
            'Benar. Sesuai Pasal 24C ayat (1) UUD 1945, MK berwenang menguji undang-undang terhadap UUD 1945. Sesuai Pasal 24A ayat (1) UUD 1945, MA berwenang menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang.',
        },
        {
          key: 'B',
          text: 'Kedua perkara tersebut wajib diajukan secara bersamaan ke Mahkamah Konstitusi sebagai pemegang tunggal hak uji materiil',
          optionAnalysis:
            'Salah. MK tidak berwenang menguji peraturan di bawah UU (seperti PP, Perpres, Permen, atau Perda); wewenang itu berada pada Mahkamah Agung.',
        },
        {
          key: 'C',
          text: 'Uji materiil UU Kesehatan diajukan ke Mahkamah Agung, sedangkan Permenkes diajukan ke Pengadilan Tata Usaha Negara (PTUN)',
          optionAnalysis:
            'Salah. PTUN berwenang mengadili Keputusan Pejabat TUN yang bersifat konkret, individual, dan final (*beschikking*), bukan norma hukum umum regulasi (*regeling*).',
        },
        {
          key: 'D',
          text: 'Kedua perkara diajukan terlebih dahulu ke Badan Legislasi DPR untuk mediasi sebelum dibawa ke ranah peradilan',
          optionAnalysis:
            'Salah. Badan Legislasi DPR bukan badan peradilan dan tidak memutus sengketa konstitusionalitas norma hukum positif.',
        },
        {
          key: 'E',
          text: 'Uji materiil UU Kesehatan diajukan ke Komisi Yudisial, sedangkan uji Permenkes diajukan ke Mahkamah Konstitusi',
          optionAnalysis:
            'Salah. Komisi Yudisial mengawasi etik hakim dan bukan lembaga penguji norma peraturan perundang-undangan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Kekuasaan kehakiman di Indonesia membagi wewenang pengujian norma hukum (*judicial review*) secara tegas:\n1. **Mahkamah Konstitusi (Pasal 24C ayat 1 UUD 1945)**: Menguji **Undang-Undang (UU)** terhadap **Undang-Undang Dasar (UUD 1945)**.\n2. **Mahkamah Agung (Pasal 24A ayat 1 UUD 1945)**: Menguji **peraturan perundang-undangan di bawah undang-undang** (PP, Perpres, Permen, Perda) terhadap **undang-undang**.\nOleh karena itu, pengujian UU Kesehatan (terhadap UUD) diajukan ke MK, sedangkan pengujian Permenkes (terhadap UU) menjadi wewenang MA.',
        trapWarning:
          'Jangan tertukar antara objek pengujian norma (*regeling*) di MA dengan sengketa keputusan pejabat TUN (*beschikking*) di PTUN.',
      },
    },
    {
      id: 'TWK-05-HOTS-03',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Alur Konstitusional Pemakzulan Presiden (Pasal 7A & 7B)',
      stem: 'Dalam situasi krisis politik, DPR menduga kuat bahwa Presiden telah melakukan pelanggaran hukum berat berupa pengkhianatan terhadap negara dan tindak pidana korupsi. Agar proses pemberhentian Presiden (*impeachment*) sah menurut ketentuan Pasal 7A dan Pasal 7B UUD 1945, tahapan konstitusional berjenjang yang wajib ditempuh adalah ....',
      options: [
        {
          key: 'A',
          text: 'Usul DPR (disetujui minimal 2/3 anggota hadir dalam sidang paripurna yang dihadiri minimal 2/3 anggota) diajukan ke MK untuk diadili; jika terbukti bersalah, DPR menggelar paripurna untuk meneruskan usul ke MPR yang wajib bersidang paling lambat 30 hari',
          optionAnalysis:
            'Benar. Alur Pasal 7B UUD 1945 sangat ketat: (1) Hak Menyatakan Pendapat DPR dengan kuorum 2/3 hadir dan disetujui 2/3 dari yang hadir; (2) Diajukan ke MK, MK wajib memutus dalam jangka waktu maksimal 90 hari; (3) Jika MK memutus terbukti bersalah, DPR meneruskan ke MPR; (4) MPR bersidang maksimal 30 hari pasca menerima usul DPR dengan kuorum hadir minimal 3/4 dan disetujui minimal 2/3 dari yang hadir.',
        },
        {
          key: 'B',
          text: 'DPR langsung menggelar sidang bersama DPD untuk menerbitkan mosi tidak percaya, lalu Presiden otomatis diberhentikan tanpa campur tangan lembaga peradilan',
          optionAnalysis:
            'Salah. Sistem presidensial Indonesia tidak mengenal instrumen mosi tidak percaya yang dapat menjatuhkan presiden seperti pada sistem parlementer.',
        },
        {
          key: 'C',
          text: 'Mahkamah Konstitusi secara proaktif memanggil Presiden berdasarkan laporan masyarakat, lalu langsung menjatuhkan vonis pemberhentian jabatan',
          optionAnalysis:
            'Salah. MK bersifat pasif; MK hanya dapat mengadili dugaan pelanggaran hukum Presiden setelah mendapat pengajuan resmi dari DPR.',
        },
        {
          key: 'D',
          text: 'MPR langsung mengambil alih mandat kekuasaan eksekutif dan menggelar pemilu darurat tanpa meminta penilaian hukum dari Mahkamah Konstitusi',
          optionAnalysis:
            'Salah. Pasca-amandemen, MPR tidak lagi menjadi pemegang kedaulatan mutlak dan wajib bersandar pada putusan yuridis MK terlebih dahulu.',
        },
        {
          key: 'E',
          text: 'Presiden dapat dimakzulkan hanya apabila mendapat rekomendasi pemecatan dari Komisi Pemberantasan Korupsi (KPK) yang disetujui oleh Mahkamah Agung',
          optionAnalysis:
            'Salah. KPK dan MA bukan lembaga yang menguji pemakzulan presiden dalam Pasal 7B UUD 1945.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Mekanisme *impeachment* di Indonesia pasca-Amandemen Ketiga (2001) menggabungkan proses politis di parlemen dan proses yuridis di pengadilan konstitusi (*forum privilegiatum*):\n1. **Inisiasi DPR (Pasal 7B ayat 2 & 3):** DPR mengajukan usul pemberhentian dengan dukungan minimal 2/3 dari jumlah anggota yang hadir dalam rapat paripurna yang dihadiri minimal 2/3 dari seluruh anggota DPR.\n2. **Uji Yuridis MK (Pasal 7B ayat 4 & 5):** Usul diajukan ke MK. MK wajib memeriksa, mengadili, dan memutus selambat-lambatnya 90 hari sejak permintaan diterima.\n3. **Keputusan Politis MPR (Pasal 7B ayat 6 & 7):** Bila MK menyatakan terbukti bersalah, DPR meneruskan usul ke MPR. MPR wajib menyelenggarakan sidang paripurna maksimal 30 hari. Keputusan pemberhentian sah jika dihadiri sekurang-kurangnya 3/4 anggota MPR dan disetujui minimal 2/3 dari anggota yang hadir.',
        trapWarning:
          'Hafalkan angka kuorum: DPR = 2/3 hadir, 2/3 setuju; MK = maksimal 90 hari memutus; MPR = 3/4 hadir, 2/3 setuju.',
      },
    },
    {
      id: 'TWK-05-HOTS-04',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pemberlakuan Darurat Negara vs Non-Derogable Rights',
      stem: 'Dalam situasi krisis pertahanan akibat ancaman perang terbuka dari luar, Presiden menetapkan keadaan bahaya militer di seluruh wilayah NKRI berdasarkan Pasal 12 UUD 1945. Dalam kondisi darurat militer tersebut, pemerintah berwenang melakukan pembatasan hak-hak sipil tertentu demi keselamatan umum. Namun, tindakan aparat yang tetap tergolong pelanggaran berat konstitusi adalah ....',
      options: [
        {
          key: 'A',
          text: 'Melakukan interogasi disertai penyiksaan fisik terhadap tahanan terduga mata-mata guna memperoleh informasi rahasia militer secara cepat',
          optionAnalysis:
            'Benar. Pasal 28I ayat (1) UUD 1945 secara absolut menetapkan "hak untuk tidak disiksa" (*freedom from torture*) sebagai *non-derogable right* yang tidak dapat dikurangi dalam keadaan apa pun, termasuk dalam status darurat militer/perang.',
        },
        {
          key: 'B',
          text: 'Membatasi kebebasan warga berkumpul dan menerapkan jam malam di pusat kota pada malam hari',
          optionAnalysis:
            'Salah. Hak berkumpul dan mobilitas adalah *derogable rights* yang sah dibatasi undang-undang keadaan darurat militer demi keamanan.',
        },
        {
          key: 'C',
          text: 'Melakukan pemeriksaan identitas dan penyitaan sementara alat komunikasi di pos penyekatan perbatasan',
          optionAnalysis:
            'Salah. Pembatasan ini dapat dibenarkan secara hukum militer selama berlakunya undang-undang keadaan bahaya.',
        },
        {
          key: 'D',
          text: 'Menutup sementara stasiun penyiaran radio swasta yang menyiarkan pergerakan pasukan pertahanan tanpa izin komando',
          optionAnalysis:
            'Salah. Kebebasan penyiaran dapat dibatasi demi mencegah kebocoran taktik pertahanan dalam situasi perang.',
        },
        {
          key: 'E',
          text: 'Membubarkan kerumunan massa yang berunjuk rasa di dekat instalasi vital logistik militer',
          optionAnalysis:
            'Salah. Pembatasan ruang unjuk rasa di area strategis militer adalah tindakan legal dalam status darurat perang.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Pasal 28I ayat (1) UUD 1945, terdapat 7 hak asasi yang bersifat mutlak (*non-derogable rights*), di antaranya hak untuk hidup dan **hak untuk tidak disiksa**. Bahkan ketika negara berada dalam keadaan perang atau status bahaya darurat militer (Pasal 12 UUD 1945), hak untuk bebas dari penyiksaan tidak pernah boleh ditangguhkan atau dikesampingkan dengan alasan apa pun (*absolute prohibition of torture*).',
      },
    },
    {
      id: 'TWK-05-HOTS-05',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Kewenangan Mandiri Komisi Yudisial (Pasal 24B)',
      stem: 'Seorang pencari keadilan merasa sangat dirugikan oleh putusan majelis hakim pengadilan negeri yang dinilainya memuat pertimbangan hukum keliru dan tidak adil. Ia kemudian mengajukan permohonan kepada Komisi Yudisial (KY) agar membatalkan putusan perkara perdata tersebut serta memerintahkan sidang ulang. Sikap yang secara konstitusional wajib diambil oleh Komisi Yudisial adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menolak permohonan pembatalan putusan karena wewenang KY terbatas pada pengawasan perilaku dan kode etik hakim, bukan menilai atau mengintervensi substansi putusan peradilan',
          optionAnalysis:
            'Benar. Berdasarkan Pasal 24B ayat (1) UUD 1945, KY adalah lembaga pengawas eksternal martabat dan perilaku hakim (*code of conduct*). KY sama sekali tidak berwenang mengadili, mengubah, atau membatalkan putusan peradilan karena wewenang koreksi perkara mutlak berada pada jalur banding, kasasi, dan PK di Mahkamah Agung.',
        },
        {
          key: 'B',
          text: 'Membatalkan putusan tersebut dan menunjuk hakim agung untuk memeriksa kembali perkaranya di tingkat kasasi',
          optionAnalysis:
            'Salah. KY tidak memiliki wewenang yudisial kasasi; wewenang itu sepenuhnya berada di tangan Mahkamah Agung.',
        },
        {
          key: 'C',
          text: 'Menerbitkan surat keputusan pembatalan putusan yang mengikat pengadilan negeri terkait',
          optionAnalysis:
            'Salah. Tindakan tersebut merupakan pelanggaran serius terhadap independensi kekuasaan kehakiman (*judicial independence*).',
        },
        {
          key: 'D',
          text: 'Melimpahkan permohonan tersebut ke Mahkamah Konstitusi untuk diselesaikan melalui sengketa konstitusional',
          optionAnalysis:
            'Salah. MK tidak berwenang mengadili perkara perdata umum antarwarga di tingkat pengadilan negeri.',
        },
        {
          key: 'E',
          text: 'Mengambil alih fungsi majelis hakim pengadilan negeri untuk menggelar sidang perdata khusus di kantor KY',
          optionAnalysis:
            'Salah. KY bukan badan peradilan pelaksana kekuasaan kehakiman teknis.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Pasal 24B ayat (1) UUD 1945, Komisi Yudisial bersifat mandiri dengan wewenang:\n1. Mengusulkan pengangkatan hakim agung kepada DPR;\n2. Mempunyai wewenang lain dalam rangka **menjaga dan menegakkan kehormatan, keluhuran martabat, serta perilaku hakim**.\nKY adalah pengawas **etik perilaku hakim**, bukan lembaga peradilan pemeriksa perkara. Substansi atau pertimbangan hukum putusan hakim hanya dapat diuji melalui upaya hukum berjenjang (Banding ke PT, Kasasi & PK ke MA), bukan melalui Komisi Yudisial.',
        trapWarning:
          'Ingat batas domain KY: Etika dan perilaku hakim = ranah KY; Substansi perkara dan putusan hukum = ranah MA dan badan peradilan.',
      },
    },
    {
      id: 'TWK-05-HOTS-06',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Suksesi Kepemimpinan Nasional (Pasal 8 ayat 3)',
      stem: 'Dalam skenario bencana nasional yang ekstrem, Presiden dan Wakil Presiden secara bersama-sama mangkat dalam waktu yang bersamaan sehingga terjadi kekosongan kepemimpinan nasional. Menurut ketentuan Pasal 8 ayat (3) UUD 1945 hasil amandemen, mekanisme ketatanegaraan yang sah untuk menjalankan roda pemerintahan dan memilih kepemimpinan definitif adalah ....',
      options: [
        {
          key: 'A',
          text: 'Pelaksana tugas kepresidenan dipegang bersama oleh Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan (Triumvirat), lalu paling lambat 30 hari MPR bersidang memilih Presiden dan Wapres dari dua pasangan calon usulan parpol peraih suara terbanyak pertama dan kedua pada pemilu sebelumnya',
          optionAnalysis:
            'Benar. Bunyi Pasal 8 ayat (3) UUD 1945: Triumvirat (Menlu, Mendagri, Menhan) bertindak sebagai pelaksana tugas kepresidenan bersama, dan selambat-lambatnya 30 hari MPR bersidang untuk memilih Presiden dan Wapres dari dua pasangan calon yang diajukan oleh parpol/gabungan parpol peraih suara terbanyak ke-1 dan ke-2 pada pemilu sebelumnya.',
        },
        {
          key: 'B',
          text: 'Ketua MPR langsung dilantik menjadi Presiden sementara dengan masa jabatan melanjutkan sisa masa jabatan hingga pemilu berikutnya',
          optionAnalysis:
            'Salah. Ketua MPR tidak berhak mengambil alih jabatan presiden; UUD 1945 mengamanatkan Triumvirat menteri kabinet.',
        },
        {
          key: 'C',
          text: 'Panglima TNI dan Kapolri membentuk presidium darurat militer untuk menjalankan fungsi pemerintahan hingga situasi kondusif',
          optionAnalysis:
            'Salah. Konstitusi Indonesia tidak memberikan mandat transisi eksekutif kepada aparat bersenjata.',
        },
        {
          key: 'D',
          text: 'Ketua Mahkamah Agung bersama Ketua DPR bertindak sebagai pimpinan negara kolektif dan menggelar pemilu serentak dalam waktu 14 hari',
          optionAnalysis:
            'Salah. MA dan DPR memiliki fungsi yudikatif dan legislatif, bukan pelaksana tugas kepresidenan dalam Pasal 8 ayat (3).',
        },
        {
          key: 'E',
          text: 'MPR secara aklamasi menunjuk mantan presiden periode sebelumnya untuk memangku kembali jabatan presiden',
          optionAnalysis:
            'Salah. Mekanisme pemilihan wajib melalui pencalonan oleh partai politik peraih suara pemilu terbanyak pertama dan kedua.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pasal 8 UUD 1945 mengatur suksesi kepresidenan secara komprehensif:\n- **Ayat (1):** Jika Presiden mangkat/berhenti, ia digantikan oleh Wakil Presiden sampai habis masa jabatannya.\n- **Ayat (2):** Jika terjadi kekosongan Wapres, selambat-lambatnya dalam waktu 60 hari MPR bersidang memilih Wapres dari dua calon usulan Presiden.\n- **Ayat (3):** Jika Presiden dan Wapres mangkat/berhenti bersama-sama, pelaksana tugas kepresidenan dipegang secara bersama oleh **Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan** (sering disebut *Triumvirat*). Selambat-lambatnya **30 hari** setelah itu, MPR bersidang untuk memilih Presiden dan Wapres dari dua pasangan calon yang diusulkan oleh partai politik atau gabungan partai politik yang meraih suara terbanyak pertama dan kedua dalam pemilihan umum sebelumnya.',
      },
    },
    {
      id: 'TWK-05-HOTS-07',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Kewenangan Terbatas DPD RI (Pasal 22D)',
      stem: 'Dewan Perwakilan Daerah (DPD) menyusun rancangan undang-undang (RUU) tentang Konservasi Sumber Daya Alam dan Pengelolaan Kawasan Pesisir di daerah kepulauan. Namun, dalam proses pembahasan di parlemen, mayoritas fraksi di DPR menolak menyetujui draf RUU tersebut menjadi undang-undang. Ditinjau dari batas kewenangan konstitusional DPD menurut Pasal 22D UUD 1945, akibat hukum dari penolakan tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'RUU tersebut tidak dapat disahkan menjadi undang-undang karena wewenang pengesahan dan persetujuan bersama berada di tangan DPR dan Presiden, sementara DPD hanya berwenang mengajukan dan ikut membahas',
          optionAnalysis:
            'Benar. Berdasarkan Pasal 20 ayat (2) dan Pasal 22D ayat (1) & (2) UUD 1945, DPD berhak mengajukan dan ikut membahas RUU tertentu, namun persetujuan bersama pembentukan UU (*legislative approval*) mutlak menjadi kewenangan DPR dan Presiden.',
        },
        {
          key: 'B',
          text: 'DPD dapat menggunakan hak veto legislatif untuk memaksa DPR mengesahkan RUU tersebut demi kepentingan daerah',
          optionAnalysis:
            'Salah. Sistem bikameral Indonesia bersifat tidak seimbang (*soft bicameralism*); DPD tidak memiliki hak veto terhadap putusan DPR.',
        },
        {
          key: 'C',
          text: 'DPD dapat langsung meminta Presiden menerbitkan Perppu untuk memberlakukan RUU yang ditolak DPR',
          optionAnalysis:
            'Salah. Perppu adalah hak prerogatif Presiden dalam hal kegentingan yang memaksa (Pasal 22), bukan instrumen DPD saat kalah di parlemen.',
        },
        {
          key: 'D',
          text: 'Mahkamah Konstitusi berwenang mengesahkan RUU tersebut atas nama keadilan otonomi daerah',
          optionAnalysis:
            'Salah. MK tidak berwenang membuat atau mengesahkan UU baru (*positive legislator*).',
        },
        {
          key: 'E',
          text: 'RUU tersebut otomatis beralih menjadi Peraturan Daerah (Perda) yang berlaku serentak di seluruh provinsi kepulauan',
          optionAnalysis:
            'Salah. Perda dibentuk oleh DPRD bersama Kepala Daerah di masing-masing wilayah otonom, bukan produk legislasi DPD.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Sistem perwakilan di parlemen Indonesia sering dikategorikan sebagai *soft bicameralism* (bikameralisme lemah). DPD memiliki kewenangan substantif terbatas dalam Pasal 22D UUD 1945:\n1. Mengajukan RUU terkait otonomi daerah, hubungan pusat-daerah, pemekaran daerah, dan pengelolaan SDA;\n2. Ikut membahas RUU terkait materi tersebut;\n3. Memberikan pertimbangan kepada DPR atas RUU APBN, pajak, pendidikan, dan agama;\n4. Mengawasi pelaksanaan UU terkait otonomi daerah.\nNamun, **DPD tidak memegang hak pengambilan keputusan akhir**. Berdasarkan Pasal 20 ayat (2), persetujuan bersama pengesahan undang-undang hanya dilakukan oleh **DPR dan Presiden**.',
      },
    },
    {
      id: 'TWK-05-HOTS-08',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Klausul Pembatasan Amandemen UUD 1945 (Pasal 37 ayat 5)',
      stem: 'Seorang anggota MPR mengusulkan agenda amandemen UUD 1945 untuk mengubah bentuk Negara Kesatuan Republik Indonesia (NKRI) menjadi negara federal/serikat agar otonomi wilayah di tiap kepulauan memiliki kewenangan yang lebih independen. Berdasarkan Pasal 37 UUD 1945, respons yuridis konstitusional yang tepat atas usulan tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Usulan tersebut mutlak ditolak dan tidak dapat diajukan ke sidang paripurna MPR karena Pasal 37 ayat (5) secara tegas menetapkan bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan',
          optionAnalysis:
            'Benar. Pasal 37 ayat (5) UUD 1945 memuat *entrenchment clause* (klausul pembatasan materiil): "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan." Bentuk NKRI adalah harga mati yang tidak dapat diamandemen oleh MPR sekalipun.',
        },
        {
          key: 'B',
          text: 'Usulan tersebut dapat diproses asalkan didukung secara tertulis oleh minimal 1/3 dari jumlah anggota MPR',
          optionAnalysis:
            'Salah. Syarat 1/3 (Pasal 37 ayat 1) hanya berlaku untuk materi pasal yang boleh diubah. Bentuk NKRI dikecualikan secara mutlak pada ayat (5).',
        },
        {
          key: 'C',
          text: 'Usulan tersebut dapat disahkan apabila disetujui oleh minimal 50% ditambah satu dari seluruh anggota MPR',
          optionAnalysis:
            'Salah. Kuorum putusan Pasal 37 ayat (4) tidak berlaku untuk bentuk negara kesatuan karena ayat (5) melarang perubahannya.',
        },
        {
          key: 'D',
          text: 'Usulan tersebut harus mendapatkan rekomendasi tertulis dari Mahkamah Konstitusi sebelum diajukan ke MPR',
          optionAnalysis:
            'Salah. MK tidak memiliki wewenang memberikan izin materi perubahan UUD 1945.',
        },
        {
          key: 'E',
          text: 'Usulan perubahan bentuk negara dapat diputuskan melalui referendum nasional yang diselenggarakan Komisi Pemilihan Umum',
          optionAnalysis:
            'Salah. Mekanisme referendum untuk amandemen UUD telah dihapus pasca-reformasi dan UUD 1945 tidak mengenal referendum perubahan bentuk negara.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pasal 37 UUD 1945 mengatur tata cara perubahan konstitusi dengan aturan yang sangat terperinci:\n- **Ayat (1):** Usul perubahan pasal diajukan sekurang-kurangnya oleh **1/3** anggota MPR dan diajukan secara tertulis beserta alasannya;\n- **Ayat (2):** Sidang dihadiri sekurang-kurangnya **2/3** dari jumlah anggota MPR;\n- **Ayat (3):** Putusan disetujui sekurang-kurangnya **50% ditambah satu anggota** dari seluruh anggota MPR;\n- **Ayat (5):** **"Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan."** Ketentuan ayat 5 ini merupakan norma hukum abadi (*entrenched provision*) dalam UUD 1945.',
      },
    },
    {
      id: 'TWK-05-HOTS-09',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pergeseran Kekuasaan Legislasi (Pasal 5 ayat 1 vs Pasal 20 ayat 1)',
      stem: 'Sebelum era Reformasi, kekuasaan membentuk undang-undang dipusatkan di tangan Presiden, sebagaimana diatur dalam Pasal 5 ayat (1) UUD 1945 pra-amandemen ("Presiden memegang kekuasaan membentuk undang-undang dengan persetujuan DPR"). Perubahan Pasal 20 ayat (1) pada Amandemen Pertama (1999) yang berbunyi "DPR memegang kekuasaan membentuk undang-undang" membawa implikasi demokratis yang fundamental, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Mengembalikan marwah parlemen sebagai representasi rakyat dalam ranah legislasi serta mencegah hegemoni kekuasaan eksekutif yang otoriter (*executive heaviness*)',
          optionAnalysis:
            'Benar. Pergeseran ini menempatkan DPR sebagai pemegang utama kekuasaan legislasi (*legislative power*) guna memulihkan fungsi perimbangan kekuasaan (*checks and balances*) dan mencegah penumpukan kekuasaan pada presiden yang pernah memicu rezim otoriter di masa lalu.',
        },
        {
          key: 'B',
          text: 'Menghilangkan peran Presiden sama sekali dalam proses pengesahan rancangan undang-undang',
          optionAnalysis:
            'Salah. Presiden tetap memiliki hak mengajukan RUU (Pasal 5 ayat 1 perubahan) dan membahas bersama DPR untuk persetujuan bersama (Pasal 20 ayat 2).',
        },
        {
          key: 'C',
          text: 'Memberikan kewenangan mutlak kepada DPR untuk mengangkat dan memberhentikan para menteri kabinet',
          optionAnalysis:
            'Salah. Pengangkatan dan pemberhentian menteri tetap merupakan hak prerogatif Presiden dalam sistem presidensial (Pasal 17 ayat 2).',
        },
        {
          key: 'D',
          text: 'Membuka peluang bagi DPR untuk membubarkan kabinet apabila kebijakan pemerintah dinilai tidak populer',
          optionAnalysis:
            'Salah. DPR tidak dapat menjatuhkan kabinet dalam sistem presidensial murni.',
        },
        {
          key: 'E',
          text: 'Mengalihkan fungsi penyusunan APBN sepenuhnya kepada partai pemenang pemilu legislatif',
          optionAnalysis:
            'Salah. RUU APBN diajukan oleh Presiden dan dibahas bersama DPR dengan pertimbangan DPD (Pasal 23 ayat 2).',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Salah satu kritik terbesar terhadap UUD 1945 sebelum amandemen adalah sifatnya yang sangat berat ke kekuasaan eksekutif (*executive heavy*), di mana Presiden tidak hanya memimpin pemerintahan tetapi juga menjadi pemegang kekuasaan membentuk UU (Pasal 5 ayat 1 asli). Melalui **Amandemen I (1999)**, kekuasaan membentuk UU dipindahkan ke **DPR (Pasal 20 ayat 1)**. Hal ini memperkuat prinsip *trias politica* dan *checks and balances*, di mana DPR memegang kendali legislasi dan Presiden menjalankan undang-undang (eksekutif).',
      },
    },
    {
      id: 'TWK-05-HOTS-10',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pemeriksaan Keuangan & Hubungan Kelembagaan BPK (Pasal 23E & 23F)',
      stem: 'Badan Pemeriksa Keuangan (BPK) menemukan indikasi kerugian negara sebesar puluhan triliun rupiah dalam tata kelola dana pensiun BUMN dan subsidi energi. Dalam mekanisme ketatanegaraan yang diatur dalam Pasal 23E dan Pasal 23F UUD 1945 hasil amandemen, langkah resmi BPK setelah menyelesaikan Laporan Hasil Pemeriksaan (LHP) adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menyerahkan LHP kepada DPR, DPD, dan DPRD sesuai dengan kewenangannya, serta menindaklanjuti temuan yang berindikasi pidana kepada aparat penegak hukum',
          optionAnalysis:
            'Benar. Pasal 23E ayat (2) UUD 1945 menyatakan: "Hasil pemeriksaan keuangan negara diserahkan kepada Dewan Perwakilan Rakyat, Dewan Perwakilan Daerah, dan Dewan Perwakilan Rakyat Daerah, sesuai dengan kewenangannya." Selanjutnya lembaga perwakilan tersebut menindaklanjuti dan temuan pidana diserahkan ke penegak hukum.',
        },
        {
          key: 'B',
          text: 'Langsung menjatuhkan hukuman pemecatan dan pembekuan rekening pribadi terhadap jajaran direksi BUMN yang bersangkutan',
          optionAnalysis:
            'Salah. BPK bukan badan peradilan pidana eksekutorial; BPK adalah lembaga pemeriksa keuangan (*auditor* negara).',
        },
        {
          key: 'C',
          text: 'Wajib menyerahkan LHP secara eksklusif kepada Presiden dan tidak boleh mempublikasikannya sebelum mendapat izin Istana Negara',
          optionAnalysis:
            'Salah. BPK adalah lembaga bebas dan mandiri (Pasal 23E ayat 1); BPK menyerahkan LHP kepada lembaga legislatif/perwakilan rakyat, bukan bawahan presiden.',
        },
        {
          key: 'D',
          text: 'Mengajukan permohonan pembubaran BUMN yang merugi ke Mahkamah Konstitusi',
          optionAnalysis:
            'Salah. MK tidak berwenang membubarkan BUMN; wewenang MK hanya membubarkan partai politik dalam ranah pembubaran institusi.',
        },
        {
          key: 'E',
          text: 'Menyita seluruh aset perusahaan BUMN dan mengambil alih tata kelola operasional perusahaan secara sepihak',
          optionAnalysis:
            'Salah. Penyitaan aset adalah wewenang penyidik hukum (Kepolisian, Kejaksaan, KPK) atas penetapan pengadilan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Pasal 23E UUD 1945:\n1. BPK bertugas memeriksa pengelolaan dan tanggung jawab tentang keuangan negara secara **bebas dan mandiri** (ayat 1);\n2. Hasil pemeriksaan (LHP) diserahkan kepada **DPR, DPD, dan DPRD** sesuai kewenangannya masing-masing (ayat 2);\n3. Hasil pemeriksaan tersebut ditindaklanjuti oleh lembaga perwakilan dan/atau badan sesuai dengan undang-undang (ayat 3). Apabila terdapat unsur pidana, BPK meneruskannya kepada aparat penegak hukum (Kejaksaan, Kepolisian, KPK).',
      },
    },
    {
      id: 'TWK-05-HOTS-11',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Prinsip Pembatasan Hak Asasi Manusia (Pasal 28J ayat 2)',
      stem: 'Pemerintah daerah menerbitkan peraturan wali kota (Perwali) yang melarang pedagang kaki lima berjualan di trotoar sepanjang jalan protokol dengan ancaman pidana denda jutaan rupiah. Seorang pedagang mengajukan keberatan bahwa peraturan tersebut melanggar hak asasinya untuk mencari nafkah dan mempertahankan hidup (Pasal 28A & 28D). Ditinjau dari prinsip pembatasan hak asasi menurut Pasal 28J ayat (2) UUD 1945, kelemahan yuridis paling mendasar dari kebijakan tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Pembatasan hak asasi manusia hanya dapat ditetapkan dengan dan berdasarkan UNDANG-UNDANG, bukan melalui instrumen peraturan kepala daerah (Perwali)',
          optionAnalysis:
            'Benar. Bunyi eksplisit Pasal 28J ayat (2) UUD 1945: "Dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk kepada pembatasan yang DITETAPKAN DENGAN UNDANG-UNDANG..." Pembatasan HAM yang dibuat hanya dengan Perwali atau peraturan di bawah UU tanpa delegasi UU yang sah melanggar asas legalitas konstitusi.',
        },
        {
          key: 'B',
          text: 'Hak untuk mencari nafkah di ruang publik merupakan hak mutlak (*non-derogable*) yang sama sekali tidak boleh dibatasi dalam situasi apa pun',
          optionAnalysis:
            'Salah. Hak mencari nafkah dan berusaha adalah *derogable rights* yang bisa ditata/dibatasi demi ketertiban umum, asalkan pembatasannya dituangkan dalam bentuk Undang-Undang.',
        },
        {
          key: 'C',
          text: 'Pemerintah daerah tidak memiliki kewenangan mengatur tata ruang dan ketertiban fasilitas umum',
          optionAnalysis:
            'Salah. Pemda memiliki kewenangan mengurus tata ruang sesuai UU Pemda, tetapi pembatasan hak asasi dan sanksi pidana memiliki hierarki legalitas tersendiri.',
        },
        {
          key: 'D',
          text: 'Setiap peraturan daerah wajib mendapatkan persetujuan terlebih dahulu dari Komisi Nasional Hak Asasi Manusia (Komnas HAM)',
          optionAnalysis:
            'Salah. Komnas HAM bukan lembaga perumus atau penyaring peraturan perundang-undangan.',
        },
        {
          key: 'E',
          text: 'Trotoar jalan protokol merupakan properti swasta yang tidak boleh diatur oleh negara',
          optionAnalysis:
            'Salah. Trotoar jalan protokol adalah ruang publik milik negara untuk pejalan kaki.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pasal 28J ayat (2) UUD 1945 menggariskan prinsip fundamental mengenai pembatasan HAM:\n*"Dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk kepada pembatasan yang **ditetapkan dengan undang-undang** dengan maksud semata-mata untuk menjamin pengakuan serta penghormatan atas hak dan kebebasan orang lain dan untuk memenuhi tuntutan yang adil sesuai dengan pertimbangan moral, nilai-nilai agama, keamanan, dan ketertiban umum dalam suatu masyarakat demokratis."*\nKata kunci konstitusionalnya adalah **"ditetapkan dengan undang-undang"** (*legally prescribed by an Act of Parliament*). Oleh karena itu, pembatasan hak warga tidak boleh dilakukan secara sepihak hanya melalui produk turunan yang lebih rendah tanpa dasar undang-undang.',
      },
    },
    {
      id: 'TWK-05-HOTS-12',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Sengketa Kewenangan Lembaga Negara di Mahkamah Konstitusi',
      stem: 'Komisi Pemberantasan Korupsi (KPK) dan Panitia Khusus (Pansus) Hak Angket DPR mengalami perselisihan mengenai keabsahan penggunaan hak angket parlemen terhadap lembaga antikorupsi. KPK berencana mengajukan permohonan Sengketa Kewenangan Lembaga Negara (SKLN) ke Mahkamah Konstitusi. Berdasarkan Pasal 24C ayat (1) UUD 1945 dan putusan-putusan MK terkait *legal standing* pemohon SKLN, potensi kendala yuridis KPK adalah ....',
      options: [
        {
          key: 'A',
          text: 'KPK bukan lembaga negara yang kewenangannya diberikan langsung oleh UUD 1945, melainkan dibentuk dan memperoleh kewenangan melalui undang-undang (*statutory body*)',
          optionAnalysis:
            'Benar. Berdasarkan Pasal 24C ayat (1) UUD 1945 jo. Pasal 61 UU Mahkamah Konstitusi, pihak yang dapat menjadi pemohon dalam SKLN di MK hanyalah lembaga negara yang kewenangannya diberikan secara tegas oleh UUD 1945 (*constitutional organs*, seperti DPR, DPD, Presiden, BPK, KPU). Karena kewenangan KPK diberikan oleh UU (UU No. 30 Tahun 2002), KPK tidak memiliki kedudukan hukum (*legal standing*) dalam perkara SKLN di MK.',
        },
        {
          key: 'B',
          text: 'Pansus Hak Angket DPR memiliki imunitas hukum yang membuat keputusannya tidak dapat digugat ke pengadilan mana pun',
          optionAnalysis:
            'Salah. Imunitas anggota DPR berlaku dalam penyampaian pendapat saat sidang kedinasan, bukan membuat kewenangan DPR kebal dari sengketa konstitusional.',
        },
        {
          key: 'C',
          text: 'Mahkamah Konstitusi hanya berwenang menyelesaikan sengketa pemilu presiden dan tidak berwenang menangani sengketa kelembagaan',
          optionAnalysis:
            'Salah. Mengadili sengketa kewenangan lembaga negara (SKLN) adalah wewenang eksplisit MK pada Pasal 24C ayat (1).',
        },
        {
          key: 'D',
          text: 'Setiap sengketa kewenangan antara lembaga penegak hukum dan lembaga legislatif wajib diputus oleh Mahkamah Agung',
          optionAnalysis:
            'Salah. MA tidak berwenang mengadili SKLN; wewenang SKLN ada pada MK.',
        },
        {
          key: 'E',
          text: 'DPR memiliki hak prerogatif penuh untuk membubarkan lembaga yang mengajukan sengketa terhadap parlemen',
          optionAnalysis:
            'Salah. DPR tidak memiliki hak prerogatif membubarkan institusi penegak hukum tanpa proses legislasi bersama Presiden.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pasal 24C ayat (1) UUD 1945 menegaskan bahwa MK berwenang **"memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh Undang-Undang Dasar."**\nBerdasarkan Putusan MK No. 004/SKLN-IV/2006, subjek hukum yang berhak berperkara dalam SKLN di MK harus memenuhi syarat:\n1. Merupakan lembaga negara tingkat pusat;\n2. Kewenangan yang disengketakan **diberikan secara langsung dan eksplisit oleh teks UUD 1945** (misal: Presiden, DPR, DPD, BPK, KPU, dsb).\nLembaga penunjang independen (*state auxiliary bodies*) yang dibentuk semata-mata berdasarkan Undang-Undang (seperti KPK, Komnas HAM, KPPU, KPI) tidak memiliki *legal standing* sebagai pemohon maupun termohon dalam perkara SKLN di Mahkamah Konstitusi.',
      },
    },
    {
      id: 'TWK-05-HOTS-13',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Perppu & Dinamika Kegentingan yang Memaksa (Pasal 22)',
      stem: 'Dalam menghadapi ancaman stagflasi ekonomi global yang berpotensi memicu gelombang kebangkrutan massal sektor perbankan, Presiden mengeluarkan Peraturan Pemerintah Pengganti Undang-Undang (Perppu) untuk menyuntikkan dana darurat. Namun, pada masa sidang DPR berikutnya, fraksi mayoritas di DPR menolak memberikan persetujuan terhadap Perppu tersebut. Berdasarkan ketentuan Pasal 22 UUD 1945, langkah konstitusional yang wajib ditempuh adalah ....',
      options: [
        {
          key: 'A',
          text: 'Perppu tersebut harus dicabut dan dinyatakan tidak berlaku lagi sejak penolakan DPR',
          optionAnalysis:
            'Benar. Bunyi Pasal 22 ayat (3) UUD 1945: "Jika tidak mendapat persetujuan, maka peraturan pemerintah itu harus dicabut." Pemerintah bersama DPR kemudian menyusun UU tentang Pencabutan Perppu terkait.',
        },
        {
          key: 'B',
          text: 'Presiden dapat memperpanjang masa berlaku Perppu hingga masa sidang DPR tahun berikutnya tanpa persetujuan',
          optionAnalysis:
            'Salah. Konstitusi melarang perpanjangan sepihak; penolakan DPR menghentikan keberlakuan Perppu.',
        },
        {
          key: 'C',
          text: 'Presiden berhak membubarkan DPR karena menghambat penanganan krisis ekonomi negara',
          optionAnalysis:
            'Salah. Pasal 7C UUD 1945 secara tegas menyatakan: "Presiden tidak dapat membekukan dan/atau membubarkan Dewan Perwakilan Rakyat."',
        },
        {
          key: 'D',
          text: 'Perppu otomatis meningkat statusnya menjadi Undang-Undang Tetap demi keselamatan negara (*salus populi suprema lex esto*)',
          optionAnalysis:
            'Salah. Konsep keselamatan umum tidak boleh melanggar teks eksplisit konstitusi yang mensyaratkan pencabutan Perppu jika ditolak DPR.',
        },
        {
          key: 'E',
          text: 'Mahkamah Agung mengambil alih kewenangan untuk mengesahkan Perppu tersebut menjadi regulasi darurat peradilan',
          optionAnalysis:
            'Salah. MA tidak memiliki wewenang mengesahkan Perppu yang ditolak parlemen.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Mekanisme konstitusional Perppu diatur dalam Pasal 22 UUD 1945:\n- **Ayat (1):** Dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan peraturan pemerintah sebagai pengganti undang-undang.\n- **Ayat (2):** Peraturan pemerintah itu harus mendapat persetujuan Dewan Perwakilan Rakyat dalam persidangan yang berikut.\n- **Ayat (3):** **Jika tidak mendapat persetujuan, maka peraturan pemerintah itu harus dicabut.**\nPenolakan DPR adalah bentuk pengawasan parlemen (*legislative check*) terhadap kewenangan diskresi darurat eksekutif.',
      },
    },
    {
      id: 'TWK-05-HOTS-14',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Kesepakatan Dasar Panitia Ad Hoc I Amandemen UUD 1945',
      stem: 'Sebelum memulai rangkaian amandemen UUD 1945 pada Sidang Umum MPR 1999, Panitia Ad Hoc I Badan Pekerja MPR menetapkan lima kesepakatan dasar sebagai pagar pembatas agar proses reformasi konstitusi tidak keluar dari cita-cita luhur kemerdekaan. Salah satu poin dari lima kesepakatan dasar tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mempertahankan bentuk Negara Kesatuan Republik Indonesia dan mempertegas sistem pemerintahan presidensial',
          optionAnalysis:
            'Benar. Lima kesepakatan dasar MPR meliputi: (1) Tidak mengubah Pembukaan UUD 1945, (2) Tetap mempertahankan NKRI, (3) Mempertegas sistem pemerintahan presidensial, (4) Meniadakan Penjelasan UUD 1945 dan memasukkan hal-hal normatifnya ke dalam pasal-pasal, dan (5) Melakukan perubahan secara adendum.',
        },
        {
          key: 'B',
          text: 'Membuka peluang bagi kembalinya sistem monarki konstitusional di daerah-daerah istimewa',
          optionAnalysis:
            'Salah. Amandemen UUD 1945 menegaskan bentuk republik dengan kedaulatan rakyat.',
        },
        {
          key: 'C',
          text: 'Mengubah sistem peradilan militer menjadi peradilan rakyat di bawah pengawasan langsung partai politik',
          optionAnalysis:
            'Salah. Ini sama sekali bukan kesepakatan dasar MPR.',
        },
        {
          key: 'D',
          text: 'Menghapuskan batas masa jabatan presiden demi menjaga kesinambungan program pembangunan',
          optionAnalysis:
            'Salah. Tuntutan utama reformasi adalah pembatasan masa jabatan presiden maksimal 2 periode (Pasal 7).',
        },
        {
          key: 'E',
          text: 'Mengubah naskah Pembukaan UUD 1945 agar selaras dengan piagam organisasi internasional',
          optionAnalysis:
            'Salah. Kesepakatan nomor satu justru adalah "TIDAK MENGUBAH Pembukaan UUD 1945".',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Lima kesepakatan dasar Panitia Ad Hoc I MPR dalam melakukan Amandemen UUD 1945 (1999–2002) adalah:\n1. **Tidak mengubah Pembukaan UUD 1945**;\n2. **Tetap mempertahankan Negara Kesatuan Republik Indonesia (NKRI)**;\n3. **Mempertegas sistem pemerintahan presidensial**;\n4. **Penjelasan UUD 1945 ditiadakan**, serta hal-hal normatif di dalamnya dimasukkan ke dalam pasal-pasal (batang tubuh);\n5. Melakukan perubahan dengan **cara adendum** (mempertahankan naskah asli dan melampirkan naskah perubahan di bagian akhir).',
      },
    },
    {
      id: 'TWK-05-HOTS-15',
      moduleId: 'TWK-05',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Perjanjian Internasional yang Memerlukan Persetujuan DPR (Pasal 11)',
      stem: 'Presiden berencana menandatangani perjanjian kerja sama militer dan pertahanan bilateral dengan negara tetangga yang mencakup izin pendaratan pesawat tempur asing di pangkalan udara nasional serta implikasi perubahan anggaran belanja pertahanan negara dalam jumlah besar. Berdasarkan ketentuan Pasal 11 ayat (2) UUD 1945, kedudukan perjanjian tersebut secara hukum ketatanegaraan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Wajib mendapatkan persetujuan terlebih dahulu dari Dewan Perwakilan Rakyat (DPR) karena menimbulkan akibat yang luas dan mendasar bagi kehidupan rakyat terkait beban keuangan negara dan kedaulatan wilayah',
          optionAnalysis:
            'Benar. Bunyi Pasal 11 ayat (2) UUD 1945: "Presiden dalam membuat perjanjian internasional lainnya yang menimbulkan akibat yang luas dan mendasar bagi kehidupan rakyat yang terkait dengan beban keuangan negara, dan/atau mengharuskan perubahan atau pembentukan undang-undang harus dengan persetujuan Dewan Perwakilan Rakyat."',
        },
        {
          key: 'B',
          text: 'Merupakan hak prerogatif mutlak Presiden di bidang diplomasi sehingga tidak memerlukan keterlibatan parlemen sama sekali',
          optionAnalysis:
            'Salah. Pasal 11 hasil amandemen membatasi hak prerogatif presiden dengan mewajibkan persetujuan DPR untuk perjanjian krusial.',
        },
        {
          key: 'C',
          text: 'Hanya memerlukan pertimbangan tertulis dari Dewan Perwakilan Daerah (DPD) tanpa melibatkan DPR',
          optionAnalysis:
            'Salah. Persetujuan traktat/perjanjian internasional berada di ranah DPR, bukan DPD.',
        },
        {
          key: 'D',
          text: 'Otomatis batal demi hukum karena Indonesia dilarang melakukan diplomasi militer dengan negara asing',
          optionAnalysis:
            'Salah. Politik Bebas Aktif tidak melarang kerja sama pertahanan sepanjang tidak bergabung dalam pakta militer agresif.',
        },
        {
          key: 'E',
          text: 'Harus disetujui terlebih dahulu melalui sidang umum Mahkamah Konstitusi',
          optionAnalysis:
            'Salah. MK tidak berwenang memberikan persetujuan politik atas penandatanganan perjanjian internasional.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pasal 11 UUD 1945 membagi pembuatan perjanjian internasional menjadi dua kelompok:\n- **Ayat (1):** Presiden dengan **persetujuan DPR** menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain.\n- **Ayat (2):** Presiden dalam membuat perjanjian internasional lainnya yang **menimbulkan akibat yang luas dan mendasar bagi kehidupan rakyat yang terkait dengan beban keuangan negara, dan/atau mengharuskan perubahan atau pembentukan undang-undang harus dengan persetujuan Dewan Perwakilan Rakyat**.\nKetentuan ini mencegah presiden menandatangani perjanjian luar negeri secara sepihak yang membebani kedaulatan atau keuangan negara tanpa persetujuan wakil rakyat.',
        trapWarning:
          'Bedakan antara perjanjian internasional teknis administratif (cukup disahkan dengan Perpres) dengan perjanjian strategis yang membebani keuangan negara/merubah UU (wajib persetujuan DPR lewat Undang-Undang).',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TWK-05-01',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Sebutkan 4 periode konstitusi yang pernah berlaku di Indonesia beserta tahunnya!',
      back: '1. UUD 1945 Periode I (18 Ags 1945 – 27 Des 1949)\n2. Konstitusi RIS 1949 (27 Des 1949 – 17 Ags 1950)\n3. UUDS 1950 (17 Ags 1950 – 5 Juli 1959)\n4. UUD 1945 Periode II (5 Juli 1959 – sekarang, diamandemen 1999–2002)',
      memoryHook: '45 Proklamasi -> RIS Serikat -> UUDS Sementara -> 45 Dekrit & Amandemen.',
    },
    {
      id: 'FC-TWK-05-02',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Sebutkan tahun pelaksanaan 4 tahap Amandemen UUD 1945!',
      back: 'Tahap I: 1999 (Sidang Umum MPR)\nTahap II: 2000 (Sidang Tahunan MPR)\nTahap III: 2001 (Sidang Tahunan MPR)\nTahap IV: 2002 (Sidang Tahunan MPR)',
      memoryHook: 'Amandemen berturut-turut: 99, 00, 01, 02.',
    },
    {
      id: 'FC-TWK-05-03',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Sebutkan 5 Kesepakatan Dasar MPR dalam Amandemen UUD 1945!',
      back: '1. Tidak mengubah Pembukaan UUD 1945\n2. Mempertahankan NKRI\n3. Mempertegas sistem presidensial\n4. Meniadakan Penjelasan UUD 1945 (normanya masuk pasal-pasal)\n5. Menggunakan metode adendum',
      memoryHook: 'Tetap Pembukaan & NKRI, Tegas Presidensial, Hapus Penjelasan, Metode Adendum.',
    },
    {
      id: 'FC-TWK-05-04',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Apa intisari makna Alinea I sampai IV Pembukaan UUD 1945?',
      back: 'Alinea I: Dalil objektif (anti-penjajahan) & dalil subjektif (hak merdeka)\nAlinea II: Momentum perjuangan & cita-cita (merdeka, bersatu, berdaulat, adil & makmur)\nAlinea III: Motivasi spiritual (berkat rahmat Allah YMK)\nAlinea IV: 4 tujuan negara, pembentukan UUD, bentuk republik, dan dasar Pancasila',
      memoryHook: '1: Hak Merdeka | 2: Gerbang Cita-Cita | 3: Rahmat Allah | 4: Tujuan & Pancasila.',
    },
    {
      id: 'FC-TWK-05-05',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Petakan 4 Pokok Pikiran Pembukaan UUD 1945 ke sila Pancasila!',
      back: 'Pokok Pikiran I: Negara Persatuan (Sila 3)\nPokok Pikiran II: Keadilan Sosial (Sila 5)\nPokok Pikiran III: Kedaulatan Rakyat & Permusyawaratan (Sila 4)\nPokok Pikiran IV: Ketuhanan menurut dasar Kemanusiaan adil & beradab (Sila 1 & 2)',
      memoryHook: 'Pokok Pikiran 1-2-3-4 = Sila 3 - 5 - 4 - 1&2.',
    },
    {
      id: 'FC-TWK-05-06',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Bedakan grasi, rehabilitasi, amnesti, dan abolisi serta lembaga pemberi pertimbangannya (Pasal 14)!',
      back: 'Grasi & Rehabilitasi -> Pertimbangan MA (Pasal 14 ayat 1)\nAmnesti & Abolisi -> Pertimbangan DPR (Pasal 14 ayat 2)',
      memoryHook: 'G-R = MA (Gaya Rapi Hakim Agung) | A-A = DPR (Amnesti Abolisi Parlemen).',
    },
    {
      id: 'FC-TWK-05-07',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Sebutkan 4 Wewenang dan 1 Kewajiban Mahkamah Konstitusi (Pasal 24C)!',
      back: '4 Wewenang: (1) Uji materi UU terhadap UUD 1945, (2) Sengketa kewenangan lembaga negara (SKLN), (3) Pembubaran partai politik, (4) Perselisihan hasil pemilu (PHPU).\n1 Kewajiban: Memutus dugaan pelanggaran hukum Presiden/Wapres (impeachment).',
      memoryHook: 'MK = Uji UU, SKLN, Bubar Parpol, PHPU + Wajib Adili Impeachment.',
    },
    {
      id: 'FC-TWK-05-08',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Apa perbedaan mendasar uji materi (*judicial review*) di MK vs MA?',
      back: 'MK menguji Undang-Undang (UU) terhadap UUD 1945 (Pasal 24C ayat 1).\nMA menguji peraturan di bawah UU (PP, Perpres, Permen, Perda) terhadap Undang-Undang (Pasal 24A ayat 1).',
      memoryHook: 'MK = UU vs UUD; MA = Bawah UU vs UU.',
    },
    {
      id: 'FC-TWK-05-09',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Apa tugas utama Komisi Yudisial dan apa batas wewenangnya (Pasal 24B)?',
      back: 'Tugas: Mengusulkan pengangkatan Hakim Agung ke DPR dan menjaga/menegakkan kehormatan, keluhuran martabat, serta perilaku hakim.\nBatasan: KY HANYA mengawasi etik perilaku hakim, TIDAK berwenang mengadili perkara atau membatalkan putusan hakim.',
      memoryHook: 'KY = Etik & Martabat Hakim (bukan pemutus perkara).',
    },
    {
      id: 'FC-TWK-05-10',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Sebutkan syarat amandemen UUD 1945 dan pasal apa yang mutlak tidak boleh diubah (Pasal 37)?',
      back: 'Usulan: minimal 1/3 anggota MPR diajukan tertulis.\nKuorum Sidang: dihadiri minimal 2/3 anggota MPR.\nKuorum Putusan: disetujui 50% + 1 anggota dari seluruh anggota MPR.\nLarangan Mutlak (Pasal 37 ayat 5): Khusus bentuk NKRI TIDAK DAPAT diubah.',
      memoryHook: '1/3 Usul -> 2/3 Hadir -> 50%+1 Putus | Bentuk NKRI Harga Mati!',
    },
    {
      id: 'FC-TWK-05-11',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Siapa Triumvirat pelaksana tugas kepresidenan jika Presiden & Wapres mangkat bersama-sama (Pasal 8 ayat 3)?',
      back: 'Menteri Luar Negeri, Menteri Dalam Negeri, dan Menteri Pertahanan secara bersama-sama. Dalam 30 hari MPR wajib bersidang memilih Presiden/Wapres baru.',
      memoryHook: 'TRIUMVIRAT = Menlu + Mendagri + Menhan (Luar, Dalam, Pertahanan).',
    },
    {
      id: 'FC-TWK-05-12',
      moduleId: 'TWK-05',
      category: 'TWK',
      front: 'Sebutkan 7 hak asasi yang bersifat *non-derogable* (tidak dapat dikurangi dalam keadaan apa pun) menurut Pasal 28I ayat (1)!',
      back: '1. Hak untuk hidup\n2. Hak untuk tidak disiksa\n3. Hak kemerdekaan pikiran dan hati nurani\n4. Hak beragama\n5. Hak untuk tidak diperbudak\n6. Hak diakui sebagai pribadi di hadapan hukum\n7. Hak tidak dituntut atas dasar hukum yang berlaku surut (non-retroaktif)',
      memoryHook: 'Hidup, Tak Disiksa, Pikiran/Nurani, Agama, Tak Diperbudak, Legal Person, Non-Retroaktif.',
    },
  ],
};
