import { StudyModule } from '@/types/skd';

export const twk06NkriBhinneka: StudyModule = {
  id: 'TWK-06',
  category: 'TWK',
  order: 6,
  title: 'Pilar Negara: NKRI & Bhinneka Tunggal Ika',
  subtitle:
    'Sistem presidensial, otonomi daerah, Deklarasi Djuanda & hukum laut UNCLOS, serta mitigasi konflik SARA.',
  estimatedMinutes: 60,
  blueprint: [
    {
      type: 'timeline',
      title: '1. Sejarah Batas Laut dan Penyatuan Wilayah NKRI',
      events: [
        {
          date: '1939 (Masa Hindia Belanda)',
          title: 'Berlakunya TZMKO 1939 (Teritoriale Zee en Maritieme Kringen Ordonnantie)',
          significance:
            'Aturan zaman Belanda ini membatasi **wilayah laut** tiap pulau hanya sejauh **3 mil laut** dari garis air surut. Akibatnya, perairan di antara pulau-pulau Indonesia berstatus **laut bebas** (milik internasional). Wilayah Indonesia pun terpisah-pisah oleh laut bebas sehingga kapal asing bisa lewat secara bebas.',
        },
        {
          date: '13 Desember 1957',
          title: 'Deklarasi Djuanda oleh Perdana Menteri Djuanda Kartawidjaja',
          significance:
            'Pemerintah Indonesia menyatakan secara sepihak bahwa semua perairan di sekitar, di antara, dan yang menghubungkan pulau-pulau Indonesia adalah **satu kesatuan wilayah** dengan daratan. Prinsip ini disebut **Negara Kepulauan** (**Archipelagic State**), yaitu negara yang daratan dan lautnya menyatu sebagai satu wilayah utuh. Batas **laut teritorial** (laut yang dikuasai penuh oleh negara) juga diperluas dari **3 mil** menjadi **12 mil laut**.',
        },
        {
          date: '18 Februari 1960',
          title: 'Pengesahan UU No. 4/Prp/1960 tentang Perairan Indonesia',
          significance:
            'Undang-undang ini menjadi **dasar hukum nasional** untuk menarik **garis pangkal lurus kepulauan** (**archipelagic straight baselines**). Garis pangkal lurus adalah garis khayal yang menghubungkan titik-titik terluar pada pulau-pulau terluar Indonesia sebagai patokan mengukur batas wilayah laut.',
        },
        {
          date: '10 Desember 1982 & UU No. 17/1985',
          title: 'Pengesahan UNCLOS 1982 & Ratifikasi Indonesia lewat UU No. 17 Tahun 1985',
          significance:
            'Lewat perundingan antarnegara yang dipimpin **Mochtar Kusumaatmadja**, Indonesia berhasil memasukkan aturan **Negara Kepulauan** ke dalam **Bagian IV (Part IV) UNCLOS 1982** (konvensi hukum laut PBB). Dunia pun mengakui Indonesia secara resmi sebagai negara kepulauan. Indonesia lalu mengesahkan perjanjian itu menjadi hukum nasional (**ratifikasi**) melalui **UU No. 17 Tahun 1985**.',
        },
        {
          date: 'Setelah Amandemen II (2000) & UU No. 43/2008',
          title: 'Penetapan Pasal 25A UUD 1945 & UU Wilayah Negara',
          significance:
            'Lewat **Amandemen II** (perubahan kedua) UUD 1945, **Pasal 25A** menegaskan bahwa NKRI adalah **negara kepulauan yang berciri Nusantara** dengan batas dan hak wilayah yang diatur undang-undang. Aturan pelaksanaannya lalu diperinci dalam **UU No. 43 Tahun 2008** tentang **Wilayah Negara**.',
        },
      ],
    },
    {
      type: 'comparison_table',
      title: '2. Aturan Hukum Laut Internasional (UNCLOS 1982) & Kedaulatan Wilayah',
      headers: [
        'Zona Maritim',
        'Batas Jarak Pengukuran',
        'Status Kedaulatan / Yurisdiksi Negara Pantai',
        'Hak Negara Asing / Kapal Internasional',
      ],
      rows: [
        [
          'Perairan Pedalaman & Kepulauan (Internal & Archipelagic Waters)',
          'Di sisi dalam garis pangkal lurus kepulauan',
          'Kedaulatan mutlak dan penuh (sovereignty) mencakup kolom air, ruang udara di atasnya, serta dasar laut dan tanah di bawahnya.',
          'Hanya memiliki hak lintas damai (innocent passage) dan hak lintas alur laut kepulauan (ALKI) pada koridor yang ditetapkan.',
        ],
        [
          'Laut Teritorial (Territorial Sea)',
          'Hingga 12 mil laut dari garis pangkal',
          'Kedaulatan penuh (sovereignty) negara pantai atas ruang udara, perairan, dasar laut, dan tanah di bawahnya.',
          'Hak lintas damai (innocent passage) kapal asing tanpa izin khusus, asalkan tidak mengganggu kedamaian dan keamanan.',
        ],
        [
          'Zona Tambahan (Contiguous Zone)',
          'Hingga 24 mil laut dari garis pangkal (12 mil di luar laut teritorial)',
          'Bukan kedaulatan mutlak, melainkan yurisdiksi pengawasan khusus untuk 4 bidang: Bea Cukai, Fiskal, Imigrasi, dan Sanitasi.',
          'Kebebasan navigasi pelayaran dan penerbangan internasional berlaku penuh.',
        ],
        [
          'Zona Ekonomi Eksklusif (ZEE)',
          'Hingga 200 mil laut dari garis pangkal',
          'Hak Berdaulat (sovereign rights) untuk eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam hayati (ikan) dan non-hayati di kolom air.',
          'Kebebasan pelayaran, penerbangan internasional, dan pemasangan kabel/pipa bawah laut bagi kapal/pesawat seluruh negara.',
        ],
        [
          'Landas Kontinen (Continental Shelf)',
          'Dasar laut dan tanah di bawahnya hingga 200 mil laut (bisa diperluas s.d. 350 mil laut secara geologis)',
          'Hak Berdaulat (sovereign rights) eksklusif atas sumber daya alam mineral/energi di dasar laut dan tanah di bawahnya (bukan kolom air).',
          'Kebebasan berlayar di kolom air di atasnya tetap berstatus laut lepas/ZEE.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '3. Sistem Presidensial & Aturan Otonomi Daerah NKRI (Pasal 18 & UU No. 23/2014)',
      content:
        'Indonesia adalah **negara kesatuan** berbentuk **republik** (**Pasal 1 ayat 1 UUD 1945**). Negara ini memakai **sistem pemerintahan presidensial** (kekuasaan pemerintahan dipimpin langsung oleh Presiden) dan memberi **otonomi daerah** yang aturan khususnya bisa berbeda-beda sesuai kondisi tiap wilayah (**desentralisasi asimetris**).',
      keyPoints: [
        '**Ciri Sistem Presidensial Indonesia**: Presiden adalah **kepala negara** sekaligus **kepala pemerintahan**. Presiden dan Wakil Presiden dipilih langsung oleh rakyat (**Pasal 6A**), dengan masa jabatan tetap selama **5 tahun** (**fixed term**). Menteri diangkat, diberhentikan, dan bertanggung jawab kepada Presiden (**Pasal 17**). Presiden tidak boleh membubarkan **DPR** (**Pasal 7C**), dan DPR tidak bisa menjatuhkan Presiden hanya karena beda pendapat soal kebijakan atau politik. Pemberhentian Presiden di tengah masa jabatan hanya sah lewat jalur hukum (**pemakzulan** / **impeachment**) karena pelanggaran berat yang diatur di **Pasal 7A–7B UUD 1945**.',
        '**Tiga Asas Pemerintahan Daerah (UU No. 23 Tahun 2014)**: (1) **Desentralisasi**, yaitu pemerintah pusat menyerahkan urusan pemerintahan kepada **daerah otonom** (daerah yang berhak mengatur wilayahnya sendiri); (2) **Dekonsentrasi**, yaitu pemerintah pusat melimpahkan sebagian tugasnya kepada **Gubernur** sebagai wakil pemerintah pusat di provinsi; (3) **Tugas Pembantuan** (**Medebewind**), yaitu pemerintah pusat atau provinsi menugaskan daerah di bawahnya atau desa untuk menjalankan pekerjaan tertentu lengkap dengan biayanya.',
        '**Pembagian Urusan Pemerintahan (UU No. 23 Tahun 2014)**: Dibagi menjadi dua. Pertama, **Urusan Absolut** (6 urusan yang sepenuhnya hanya boleh diurus pemerintah pusat, tidak diserahkan ke daerah), yaitu **Politik Luar Negeri**, **Pertahanan**, **Keamanan**, **Yustisi** (peradilan/hukum), **Moneter & Fiskal Nasional** (keuangan, mata uang, dan pajak negara), serta **Agama** (singkatan hafalan: **PO-PER-KA-YUS-MON-A**). Kedua, **Urusan Konkuren** (urusan yang dibagi antara pusat, provinsi, dan kabupaten/kota), misalnya layanan dasar wajib seperti **pendidikan** dan **kesehatan**.',
        '**Otonomi Khusus dan Istimewa (Pasal 18B ayat 1 UUD 1945)**: Negara mengakui dan menghormati daerah yang punya aturan khusus atau istimewa sesuai sejarah dan kebutuhannya. Contohnya: **Aceh** (**UU No. 11/2006** — boleh menerapkan Syariat Islam dan punya partai politik lokal), **D.I. Yogyakarta** (**UU No. 13/2012** — Gubernur dan Wakil Gubernur ditetapkan langsung dari Sultan Hamengku Buwono dan Paku Alam yang bertakhta), **Papua** (**UU No. 2/2021** — punya Majelis Rakyat Papua dan dana otonomi khusus), serta **Ibu Kota Nusantara / IKN** (**UU No. 21/2023** perubahan atas **UU No. 3/2022** — dikelola langsung oleh Otorita IKN setingkat kementerian).',
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Bhinneka Tunggal Ika, Jenis Primordialisme & Penyelesaian Konflik SARA',
      headers: [
        'Dimensi Sosiologis / Pilar',
        'Konsep Inti & Dasar Historis',
        'Penyimpangan & Ancaman Disintegrasi',
        'Resolusi Berbasis Pancasila & Kearifan Lokal',
      ],
      rows: [
        [
          'Makna Bhinneka Tunggal Ika',
          'Dipetik dari Kakawin Sutasoma pupuh 139 bait 5 karya Mpu Tantular (Majapahit abad ke-14): "Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, Bhinneka Tunggal Ika, tan hana dharma mangrwa".',
          'Eksklusivisme dogmatis, pemaksaan keyakinan seragam, dan penolakan terhadap eksistensi kelompok minoritas.',
          'Moderasi beragama, dialog lintas iman, dan prinsip konsensus kebangsaan tanpa hegemoni mayoritas.',
        ],
        [
          'Primordialisme & Etnosentrisme',
          'Primordialisme: loyalitas berlebih pada ikatan kelahiran/asal-usul (suku, ras, marga). Etnosentrisme: menilai kebudayaan orang lain memakai standar budaya sendiri dan menganggap budayanya paling unggul.',
          'Nepotisme kedaerahan dalam birokrasi, segregasi permukiman, dan pelecehan simbol kultural suku lain.',
          'Pendidikan multikultural, penegakan hukum imparsial, serta rekrutmen ASN meritokratis tanpa kuota etnis.',
        ],
        [
          'Stereotip & Prasangka Sosial',
          'Stereotip: pelabelan sifat negatif secara serampangan kepada suatu kelompok etnis. Prasangka (prejudice): sikap emosional benci tanpa bukti objektif.',
          'Eskalasi ujaran kebencian di ruang digital dan segregasi sosial antarkelompok masyarakat.',
          'Literasi digital kritis, kontra-narasi berbasis fakta, dan ruang perjumpaan lintas budaya.',
        ],
        [
          'Kearifan Lokal Pengikat Bhinneka',
          'Nilai tradisi rekonsiliasi adat nusantara: Pela Gandong (Maluku), Rumah Betang (Dayak Kalteng), Dalihan Na Tolu (Batak), Tepaselira (Jawa), Si Tou Timou Tumou Tou (Minahasa).',
          'Tergerusnya pranata adat akibat modernisasi liar dan politisasi identitas oleh elite daerah saat pilkada.',
          'Revitalisasi forum musyawarah adat dan penegasan peran ASN sebagai perekat serta pemersatu bangsa (UU 20/2023).',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Daftar Aturan NKRI, Otonomi Daerah & Daerah Khusus/Istimewa (Pasal 18/18A/18B & UU No. 23/2014)',
      headers: [
        'Regulasi / Pilar Regulasi',
        'Ketentuan Konstitusional / Pasal Inti',
        'Rincian Operasional & Poin Kunci Ujian TWK',
      ],
      rows: [
        [
          'Pasal 18 UUD 1945 (Desentralisasi & Pemda)',
          'NKRI dibagi atas daerah provinsi dan daerah provinsi dibagi atas kabupaten/kota; pemda mengatur dan mengurus sendiri urusan pemerintahan menurut asas otonomi dan tugas pembantuan.',
          'Menjalankan otonomi seluas-luasnya, kecuali urusan pemerintahan yang oleh UU ditentukan sebagai urusan Pemerintah Pusat. Kepala daerah dipilih secara demokratis; DPRD memiliki fungsi pembentukan perda, anggaran, dan pengawasan.',
        ],
        [
          'Pasal 18A & 18B UUD 1945 (Hubungan Pusat–Daerah & Pengakuan Khusus)',
          'Pasal 18A: Hubungan wewenang dan hubungan keuangan, pelayanan umum, serta pemanfaatan SDA pusat–daerah diatur adil dan selaras dengan UU. Pasal 18B: Negara mengakui pemda khusus/istimewa dan kesatuan masyarakat hukum adat.',
          'Pengakuan kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya berlaku sepanjang masih hidup dan sesuai dengan perkembangan masyarakat serta prinsip NKRI (tidak melahirkan negara dalam negara).',
        ],
        [
          '3 Asas Penyelenggaraan Daerah (UU No. 23/2014)',
          'Desentralisasi, Dekonsentrasi, dan Tugas Pembantuan (Medebewind).',
          '(1) Desentralisasi: penyerahan urusan pemerintahan oleh Pusat ke Daerah otonom; (2) Dekonsentrasi: pelimpahan sebagian urusan pemerintahan Pusat kepada Gubernur sebagai wakil pemerintah pusat atau instansi vertikal; (3) Tugas Pembantuan: penugasan dari Pusat/Provinsi kepada daerah lebih rendah/desa disertai pembiayaan, sarana, dan SDM.',
        ],
        [
          'Klasifikasi Urusan Pemerintahan (Pasal 9–15 UU No. 23/2014)',
          'Terbagi atas Urusan Absolut (mutlak pusat), Urusan Konkuren (dibagi pusat–provinsi–kab/kota), dan Urusan Pemerintahan Umum (kewenangan Presiden di daerah).',
          '6 Urusan Absolut (PO-PER-KA-YUS-MON-A): Politik Luar Negeri, Pertahanan, Keamanan, Yustisi, Moneter & Fiskal Nasional, Agama. Urusan Konkuren terbagi menjadi Wajib Pelayanan Dasar (pendidikan, kesehatan, PUPR, perumahan, trantibumlinmas, sosial), Wajib Non-Pelayanan Dasar (tenaga kerja, pangan, pertanahan, LH, dukcapil, dll.), dan Pilihan (kelautan, pariwisata, pertanian, dll.).',
        ],
        [
          'Daerah Khusus & Istimewa: Aceh (UU No. 11/2006)',
          'Diberi status otonomi khusus berdasarkan kekhasan sejarah perjuangan dan budaya keislaman.',
          'Berwenang menerapkan Syariat Islam (Qanun & Mahkamah Syar’iyah), membentuk Partai Politik Lokal, memiliki Wali Nanggroe, serta menerima Dana Otonomi Khusus. Urusan absolut (luar negeri, hankam, yustisi umum, moneter, agama nasional) tetap wewenang Pusat.',
        ],
        [
          'Daerah Istimewa: D.I. Yogyakarta (UU No. 13/2012)',
          'Keistimewaan tata cara pengisian jabatan Kepala Daerah dan Wakil Kepala Daerah.',
          'Gubernur DIY dijabat secara penetapan oleh Sultan Hamengku Buwono yang bertakhta dan Wakil Gubernur dijabat Adipati Paku Alam yang bertakhta (tidak melalui pilkada langsung), serta kewenangan khusus tata ruang, pertanahan (Sultan Ground/Pakualaman Ground), dan kebudayaan.',
        ],
        [
          'Daerah Khusus: DKI Jakarta / DKJ (UU No. 29/2007 jo. UU No. 2/2024)',
          'Kekhususan sebagai pusat perekonomian nasional dan kota global (transisi pasca-pemindahan ibu kota).',
          'Otonomi daerah berada pada tingkat Provinsi (wali kota/bupati administratif diangkat dan bertanggung jawab kepada Gubernur, tidak memiliki DPRD Kabupaten/Kota).',
        ],
        [
          'Daerah Otsus Papua & DOB (UU No. 21/2001 jo. UU No. 2/2021) serta IKN (UU No. 3/2022 jo. UU No. 21/2023)',
          'Affirmative action percepatan kesejahteraan Papua serta tata kelola khusus Ibu Kota Nusantara.',
          'Papua memiliki Majelis Rakyat Papua (MRP) sebagai representasi kultural Orang Asli Papua (OAP), DPRP/DPRK (jalur pengangkatan), dan Dana Otsus (2,25% DAU nasional); kini dimekarkan menjadi 6 provinsi di Tanah Papua. IKN dikelola oleh Otorita Ibu Kota Nusantara setingkat kementerian.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '6. Daftar Aturan Sishankamrata (Pasal 30 UUD 1945) & Jenis Ancaman IPOLEKSOSBUDHANKAM',
      headers: [
        'Dimensi Pertahanan / Ancaman',
        'Komponen & Bentuk Ancaman Nyata',
        'Strategi Penanggulangan & Peran Konstitusional',
      ],
      rows: [
        [
          'Arsitektur Sishankamrata (Pasal 30 UUD 1945, UU 3/2002, UU 23/2019)',
          '3 Ciri Utama: Kerakyatan (oleh, bersama, untuk rakyat), Kesemestaan (seluruh SDM, SDA, SD Buatan, sarpras), Kewilayahan (gelar kekuatan merata seluruh Nusantara).',
          'Komponen Utama: TNI (AD, AL, AU — pertahanan kedaulatan) dan Polri (keamanan & ketertiban masyarakat serta penegakan hukum). Komponen Cadangan (Komcad, sukarela usia 18–35 tahun, dimobilisasi Presiden atas persetujuan DPR). Komponen Pendukung (Komduk: warga terlatih, SDA/SD Buatan, sarpras).',
        ],
        [
          'Ancaman Bidang Ideologi',
          'Masuknya ideologi ekstrem/transnasional (radikalisme, terorisme berbasis kebencian, komunisme/sekularisme ekstrem, dan politisasi identitas SARA) yang menggugat Pancasila.',
          'Penguatan pembinaan ideologi Pancasila, moderasi beragama, literasi wawasan kebangsaan, penindakan organisasi terlarang sesuai UU Ormas, serta keteladanan netralitas ASN.',
        ],
        [
          'Ancaman Bidang Politik',
          'Dari luar: tekanan diplomatik, intervensi kedaulatan, atau campur tangan pemilu negara lain. Dari dalam: separatisme bersenjata/politik, politik uang, polarisasi hoaks, dan korupsi birokrasi.',
          'Diplomasi bebas aktif yang bermartabat, pemilu Luber Jurdil, penguatan sistem merit & pemberantasan korupsi (Tipikor), serta dialog rekonsiliasi bermartabat dalam bingkai NKRI.',
        ],
        [
          'Ancaman Bidang Ekonomi',
          'Ketergantungan impor pangan/energi, inflasi ekstrem, pengangguran struktural, kartel monopoli, praktik pencucian uang, serta perang dagang dan krisis finansial global.',
          'Hilirisasi industri nasional, kemandirian pangan & energi, perlindungan UMKM dan produk dalam negeri (P3DN), stabilitas moneter-fiskal (Pasal 23–23D), dan pengawasan persaingan usaha.',
        ],
        [
          'Ancaman Bidang Sosial Budaya',
          'Gaya hidup konsumtif-hedonistik, individualisme ekstrem yang mengikis gotong royong, lunturnya bahasa/budaya lokal, konflik horizontal SARA, serta stereotip/prasangka antar-etnis.',
          'Pemajuan kebudayaan nasional (UU No. 5/2017), pendidikan multikultural, revitalisasi kearifan lokal (Pela Gandong, Dalihan Na Tolu, Rumah Betang), dan jaminan keadilan sosial (Pasal 34).',
        ],
        [
          'Ancaman Bidang Pertahanan & Keamanan (Hankam) & Siber',
          'Militer: agresi, pelanggaran wilayah batas darat/laut/udara, spionase, sabotase objek vital, perompakan maritim, terorisme bersenjata. Hibrida/Siber: peretasan infrastruktur kritis, ransomware pusat data, pencurian data negara.',
          'Modernisasi alutsista dan gelar pasukan di pulau terluar/perbatasan, diplomasi maritim ALKI & ZEE, penegakan UU PDP (UU 27/2022) & penguatan keamanan siber nasional (BSSN), serta kesiapsiagaan Komcad dan Bela Negara seluruh WNI.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '7. Daftar Undang-Undang & Aturan yang Sering Keluar di TWK',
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
      id: 'TWK-06-MD-01',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Deklarasi Djuanda & Hukum Wilayah',
      stem: 'Sebelum lahirnya Deklarasi Djuanda pada 13 Desember 1957, luas laut teritorial Indonesia tunduk pada aturan kolonial Belanda TZMKO 1939 yang menetapkan batas lebar laut teritorial sejauh ....',
      options: [
        {
          key: 'A',
          text: '3 mil laut diukur dari garis air rendah masing-masing pulau',
          optionAnalysis:
            'Benar. Menurut Teritoriale Zee en Maritieme Kringen Ordonnantie (TZMKO) 1939, laut teritorial hanya berjarak 3 mil laut dari garis air surut pulau, sehingga perairan antarpulau berstatus laut internasional yang membelah wilayah daratan Nusantara.',
        },
        {
          key: 'B',
          text: '12 mil laut dari titik terluar pulau terluar',
          optionAnalysis:
            'Salah. Ketetapan 12 mil laut dari garis pangkal lurus baru dicetuskan dalam Deklarasi Djuanda 1957 dan UU No. 4/Prp/1960.',
        },
        {
          key: 'C',
          text: '24 mil laut mencakup zona tambahan maritim',
          optionAnalysis:
            'Salah. Zona tambahan 24 mil laut adalah rezim yurisdiksi pengawasan khusus menurut UNCLOS 1982.',
        },
        {
          key: 'D',
          text: '200 mil laut mencakup batas Zona Ekonomi Eksklusif',
          optionAnalysis:
            'Salah. ZEE 200 mil laut baru dideklarasikan Indonesia pada 1980 dan disahkan melalui UNCLOS 1982 serta UU No. 5 Tahun 1983.',
        },
        {
          key: 'E',
          text: '350 mil laut sampai batas tepian kontinental terluar',
          optionAnalysis:
            'Salah. Batas 350 mil laut adalah batas maksimal landas kontinen geologis berdasarkan Pasal 76 UNCLOS 1982.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Teritoriale Zee en Maritieme Kringen Ordonnantie (TZMKO) 1939 Staatsblad 1939 No. 442, lebar laut wilayah Hindia Belanda hanya 3 mil laut diukur dari garis air rendah (low-water line) setiap pulau. Hal ini menyebabkan laut di antara pulau-pulau di Indonesia menjadi kantong-kantong laut bebas/internasional, yang membahayakan kedaulatan NKRI sampai akhirnya diubah secara radikal oleh Deklarasi Djuanda 13 Desember 1957.',
        trapWarning:
          'Jangan terkecoh antara aturan lama TZMKO 1939 (3 mil) dengan hasil Deklarasi Djuanda 1957 / UNCLOS 1982 (12 mil).',
      },
    },
    {
      id: 'TWK-06-MD-02',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Rezim Hukum Laut UNCLOS 1982',
      stem: 'Berdasarkan Konvensi Hukum Laut PBB (UNCLOS 1982), hak sebuah negara pantai di wilayah Zona Ekonomi Eksklusif (ZEE) yang membentang hingga 200 mil laut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Kedaulatan mutlak dan penuh atas seluruh ruang udara dan jalur navigasi kapal asing',
          optionAnalysis:
            'Salah. Kedaulatan penuh (sovereignty) hanya berlaku di wilayah perairan pedalaman, kepulauan, dan laut teritorial (12 mil laut). Di ZEE berlaku hak berdaulat (sovereign rights), bukan kedaulatan penuh.',
        },
        {
          key: 'B',
          text: 'Hak berdaulat untuk mengeksplorasi, mengeksploitasi, mengonservasi, dan mengelola sumber daya alam',
          optionAnalysis:
            'Benar. Di ZEE, negara pantai memiliki sovereign rights (hak berdaulat) atas pemanfaatan sumber daya alam hayati dan non-hayati di kolom air dan dasar laut, namun kapal asing tetap menikmati kebebasan berlayar (freedom of navigation).',
        },
        {
          key: 'C',
          text: 'Hak melarang kapal sipil asing melintas tanpa izin militer negara pantai',
          optionAnalysis:
            'Salah. Pelayaran internasional di ZEE tunduk pada asas kebebasan bernavigasi dan tidak memerlukan izin pelayaran sipil selama tidak mengeksploitasi sumber daya.',
        },
        {
          key: 'D',
          text: 'Kewenangan mutlak untuk mengenakan bea cukai dan pajak transit kepada kapal dagang asing',
          optionAnalysis:
            'Salah. Pengawasan kepabeanan dan fiskal berlaku di Zona Tambahan (hingga 24 mil laut), bukan di seluruh ZEE.',
        },
        {
          key: 'E',
          text: 'Kedaulatan atas ruang udara di atas ZEE sehingga seluruh pesawat asing harus memiliki izin lintas',
          optionAnalysis:
            'Salah. Ruang udara di atas ZEE berstatus bebas untuk penerbangan internasional (freedom of overflight).',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Pasal 56 UNCLOS 1982 dan UU No. 5 Tahun 1983 tentang ZEE Indonesia, negara pantai memiliki **hak berdaulat (sovereign rights)** untuk tujuan eksplorasi, eksploitasi, konservasi, dan pengelolaan sumber daya alam, baik hayati maupun non-hayati, di badan air di atas dasar laut dan dari dasar laut beserta tanah di bawahnya. Namun demikian, negara pantai tidak memiliki **kedaulatan penuh (sovereignty)**, sehingga kebebasan navigasi pelayaran dan penerbangan internasional tetap dijamin bagi negara lain (Pasal 58 UNCLOS).',
        trapWarning:
          'Pahami perbedaan fundamental antara istilah "Kedaulatan (Sovereignty)" pada Laut Teritorial dan "Hak Berdaulat (Sovereign Rights)" pada ZEE.',
      },
    },
    {
      id: 'TWK-06-MD-03',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Pembagian Urusan Pemerintahan',
      stem: 'Berdasarkan Undang-Undang Nomor 23 Tahun 2014 tentang Pemerintahan Daerah, urusan pemerintahan yang sepenuhnya tetap menjadi kewenangan pemerintah pusat dan tidak dapat didesentralisasikan ke daerah otonom adalah ....',
      options: [
        {
          key: 'A',
          text: 'Pendidikan, kesehatan, dan ketenagakerjaan',
          optionAnalysis:
            'Salah. Pendidikan dan kesehatan adalah urusan pemerintahan konkuren wajib yang berkaitan dengan pelayanan dasar.',
        },
        {
          key: 'B',
          text: 'Pariwisata, perikanan, dan pertanian',
          optionAnalysis:
            'Salah. Ketiganya merupakan urusan pemerintahan konkuren pilihan.',
        },
        {
          key: 'C',
          text: 'Pertahanan, keamanan, peradilan (yustisi), moneter/fiskal nasional, agama, dan politik luar negeri',
          optionAnalysis:
            'Benar. Pasal 9 ayat (2) dan Pasal 10 ayat (1) UU No. 23/2014 menegaskan 6 urusan pemerintahan absolut yang mutlak menjadi kewenangan pemerintah pusat.',
        },
        {
          key: 'D',
          text: 'Pekerjaan umum, tata ruang, dan perumahan rakyat',
          optionAnalysis:
            'Salah. Urusan ini adalah urusan pemerintahan konkuren wajib di daerah.',
        },
        {
          key: 'E',
          text: 'Pengelolaan lingkungan hidup dan kehutanan tingkat kabupaten',
          optionAnalysis:
            'Salah. Kehutanan dan lingkungan hidup adalah urusan konkuren yang dibagi antara provinsi dan pusat.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pasal 10 ayat (1) UU No. 23 Tahun 2014 secara eksplisit mengatur bahwa urusan pemerintahan absolut meliputi 6 bidang: (1) Politik luar negeri; (2) Pertahanan; (3) Keamanan; (4) Yustisi/peradilan; (5) Moneter dan fiskal nasional; serta (6) Agama. Urusan absolut ini tidak diserahkan kepada daerah otonom dalam kerangka desentralisasi, melainkan diselenggarakan sendiri oleh kementerian/lembaga vertikal pusat.',
        trapWarning:
          'Hafalkan akronim jembatan keledai untuk 6 Urusan Absolut: "Mon-Fis-Ag-Han-Kam-Yus-Polneg".',
      },
    },
    {
      id: 'TWK-06-MD-04',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Asal-Usul Semboyan Bhinneka Tunggal Ika',
      stem: 'Semboyan "Bhinneka Tunggal Ika" yang menjadi pilar perekat NKRI pertama kali dipopulerkan dari karya sastra zaman Majapahit pada abad ke-14, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Kitab Negarakertagama karya Mpu Prapanca',
          optionAnalysis:
            'Salah. Negarakertagama (Desawarnana) mengisahkan kebesaran kerajaan Majapahit dan tata kenegaraannya, bukan sumber semboyan Bhinneka Tunggal Ika.',
        },
        {
          key: 'B',
          text: 'Kitab Sutasoma karya Mpu Tantular',
          optionAnalysis:
            'Benar. Frasa "Bhinneka Tunggal Ika tan hana dharma mangrwa" tertulis pada Pupuh 139 bait 5 Kitab Kakawin Sutasoma gubahan Mpu Tantular pada masa pemerintahan Raja Hayam Wuruk.',
        },
        {
          key: 'C',
          text: 'Kitab Arjunawiwaha karya Mpu Kanwa',
          optionAnalysis:
            'Salah. Kitab Arjunawiwaha digubah pada masa Prabu Airlangga di Kerajaan Kahuripan/Kediri.',
        },
        {
          key: 'D',
          text: 'Kitab Bharatayuddha karya Mpu Sedah dan Mpu Panuluh',
          optionAnalysis:
            'Salah. Bharatayuddha digubah pada era Kerajaan Kediri di bawah Raja Jayabaya.',
        },
        {
          key: 'E',
          text: 'Kitab Pararaton karya pujangga anonim',
          optionAnalysis:
            'Salah. Pararaton memuat kisah raja-raja Singasari dan Majapahit (Ken Arok dkk.).',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Frasa semboyan negara "Bhinneka Tunggal Ika" berasal dari kitab Kakawin Sutasoma gubahan pujangga besar beraliran Buddha Tantrayana, Mpu Tantular, pada masa keemasan Majapahit di bawah Raja Hayam Wuruk. Teks aslinya berbunyi: *"Rwaneka dhatu winuwus Buddha Wiswa, bhinneki rakwa ring apan kena parwanosen, mangka ng Jinatwa kalawan Siwatatwa tunggal, Bhinneka Tunggal Ika, tan hana dharma mangrwa"*, yang bermakna sekalipun ajaran Buddha dan Siwa berbeda wujudnya, hakikat kebenarannya adalah satu, sebab tidak ada kebenaran (dharma) yang mendua.',
        trapWarning:
          'Jangan tertukar antara Mpu Prapanca (Kitab Negarakertagama) dan Mpu Tantular (Kitab Sutasoma & Arjunawijaya).',
      },
    },
    {
      id: 'TWK-06-MD-05',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Asas Penyelenggaraan Pemda',
      stem: 'Pelimpahan sebagian wewenang pemerintahan oleh pemerintah pusat kepada Gubernur selaku wakil pemerintah pusat di wilayah provinsi disebut asas ....',
      options: [
        {
          key: 'A',
          text: 'Desentralisasi',
          optionAnalysis:
            'Salah. Desentralisasi adalah penyerahan urusan pemerintahan dari pusat kepada daerah otonom untuk mengatur dan mengurus kepentingan masyarakatnya sendiri.',
        },
        {
          key: 'B',
          text: 'Dekonsentrasi',
          optionAnalysis:
            'Benar. Menurut Pasal 1 angka 9 UU No. 23/2014, dekonsentrasi adalah pelimpahan sebagian urusan pemerintahan yang menjadi kewenangan pemerintah pusat kepada Gubernur sebagai wakil pemerintah pusat di daerah.',
        },
        {
          key: 'C',
          text: 'Tugas Pembantuan (Medebewind)',
          optionAnalysis:
            'Salah. Tugas pembantuan adalah penugasan dari pusat/provinsi kepada daerah/desa untuk melaksanakan urusan tertentu dengan kewajiban melapor dan biaya dari yang menugaskan.',
        },
        {
          key: 'D',
          text: 'Sentralisasi',
          optionAnalysis:
            'Salah. Sentralisasi adalah pemusatan seluruh wewenang di tingkat pemerintahan pusat tanpa pelimpahan kepada aparatur di daerah.',
        },
        {
          key: 'E',
          text: 'Privatisasi Birokrasi',
          optionAnalysis:
            'Salah. Privatisasi birokrasi bukan asas penyelenggaraan pemerintahan daerah.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Dalam UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, terdapat 3 asas: (1) **Desentralisasi**: penyerahan wewenang kepada daerah otonom; (2) **Dekonsentrasi**: pelimpahan wewenang pusat kepada Gubernur sebagai wakil pemerintah pusat atau instansi vertikal wilayah; dan (3) **Tugas Pembantuan (Medebewind)**: penugasan teknis urusan pusat/provinsi ke level di bawahnya.',
        trapWarning:
          'Ingat kata kunci: Gubernur sebagai wakil pemerintah pusat di daerah = Dekonsentrasi; penyerahan urusan ke daerah otonom = Desentralisasi.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TWK-06-HOTS-01',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Geopolitik Maritim & Garis Pangkal Lurus Kepulauan',
      stem: 'Sebuah kapal riset hidrografi berbendera negara asing tertangkap sedang mengoperasikan peralatan sonar canggih untuk pemetaan batimetri dasar laut di perairan Selat Karimata (di antara Pulau Sumatra dan Pulau Kalimantan) tanpa mengantongi izin dari otoritas Indonesia. Kapten kapal berdalih bahwa berdasarkan peta navigasi lama yang mengacu pada hukum ordonansi kolonial 1939, perairan tersebut berjarak lebih dari 10 mil dari daratan terdekat sehingga merupakan perairan laut lepas internasional. Menghadapi klaim tersebut, argumentasi hukum terkuat aparat penegak kedaulatan laut Indonesia berdasarkan hukum nasional dan internasional adalah ....',
      options: [
        {
          key: 'A',
          text: 'Selat Karimata adalah perairan kepulauan (archipelagic waters) yang berada di sisi dalam garis pangkal lurus kepulauan Indonesia sesuai UNCLOS 1982 dan UU No. 6/1996, di mana kedaulatan mutlak NKRI berlaku penuh',
          optionAnalysis:
            'Benar. Sejak Deklarasi Djuanda 1957 yang diadopsi dalam Bab IV UNCLOS 1982 dan UU No. 6 Tahun 1996, seluruh perairan antarpulau di dalam garis pangkal lurus kepulauan merupakan perairan kepulauan/pedalaman NKRI dengan kedaulatan penuh, sehingga penelitian kelautan asing tanpa izin resmi merupakan pelanggaran hukum berat.',
        },
        {
          key: 'B',
          text: 'Perairan Selat Karimata merupakan bagian dari Zona Ekonomi Eksklusif (ZEE) yang memberikan hak kedaulatan mutlak kepada Indonesia untuk melarang seluruh jenis perlintasan kapal asing',
          optionAnalysis:
            'Salah. Selat Karimata terletak jauh di dalam garis pangkal kepulauan Indonesia sehingga berstatus perairan kepulauan, bukan ZEE. Selain itu di ZEE tidak berlaku kedaulatan mutlak pelarangan lintas.',
        },
        {
          key: 'C',
          text: 'Kapal asing tersebut hanya berhak ditindak apabila melakukan penangkapan ikan secara ilegal (IUU fishing), sedangkan riset batimetri diperbolehkan secara otomatis menurut asas kebebasan laut lepas',
          optionAnalysis:
            'Salah. Riset ilmiah kelautan di perairan kepulauan, laut teritorial, maupun ZEE wajib memperoleh persetujuan eksplisit dari negara pantai (Pasal 245 dan 246 UNCLOS 1982).',
        },
        {
          key: 'D',
          text: 'Aturan TZMKO 1939 masih berlaku secara berdampingan dengan UNCLOS 1982 sehingga batas yurisdiksi Indonesia harus dinegosiasikan melalui mahkamah arbitrase maritim internasional ITLOS',
          optionAnalysis:
            'Salah. TZMKO 1939 telah dicabut dan digantikan secara hukum oleh UU No. 4/Prp/1960 dan UU No. 6/1996 seiring pengesahan UNCLOS 1982.',
        },
        {
          key: 'E',
          text: 'Indonesia berhak mengusir kapal tersebut hanya jika kapal riset tersebut berlayar di koridor Alur Laut Kepulauan Indonesia (ALKI) dengan mematikan sinyal AIS',
          optionAnalysis:
            'Salah. Di luar ALKI maupun di dalam ALKI, melakukan riset tanpa izin di perairan kepulauan melanggar status hak lintas damai/alur laut kepulauan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Deklarasi Djuanda 13 Desember 1957 menolak keras doktrin TZMKO 1939. Posisi ini dilegitimasi secara internasional dalam Bagian IV UNCLOS 1982 (Pasal 46–54) dan diatur dalam UU No. 6 Tahun 1996 tentang Perairan Indonesia. Selat Karimata berada di sisi dalam garis pangkal kepulauan (archipelagic baselines), menjadikannya **Perairan Kepulauan (Archipelagic Waters)**. Berdasarkan Pasal 49 UNCLOS 1982, kedaulatan suatu negara kepulauan meliputi perairan kepulauan, ruang udara di atasnya, dasar laut, serta tanah di bawahnya dan seluruh kekayaan yang terkandung di dalamnya. Riset hidrografi dasar laut asing tanpa izin persetujuan tertulis melanggar kedaulatan negara pantai (Pasal 245 UNCLOS).',
        trapWarning:
          'Jangan samakan status perairan antarpulau di pedalaman Indonesia (perairan kepulauan) dengan Zona Ekonomi Eksklusif (ZEE).',
      },
    },
    {
      id: 'TWK-06-HOTS-02',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Hak Berdaulat ZEE vs Klaim Sepihak Asing',
      stem: 'Sebuah kapal patroli penjaga pantai negara asing mendampingi puluhan kapal nelayannya melakukan penangkapan ikan di perairan Laut Natuna Utara, yang berjarak 170 mil laut dari garis pangkal Pulau Natuna. Ketika Kapal Pengawas Kelautan dan Perikanan Indonesia hendak melakukan penangkapan, kapal patroli asing tersebut menghalangi dengan dalih bahwa kawasan tersebut termasuk dalam peta klaim historis tradisional ("traditional fishing grounds") negaranya. Langkah penegakan hukum dan kedaulatan maritim yang paling tepat dan sah secara hukum internasional adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menghentikan proses hukum dan menarik kapal patroli Indonesia untuk menghindari eskalasi perang terbuka antardua negara',
          optionAnalysis:
            'Salah. Menarik mundur kapal patroli berarti mengorbankan hak berdaulat Indonesia dan melanggar kewajiban menjaga sumber daya alam nasional.',
        },
        {
          key: 'B',
          text: 'Tetap melakukan tindakan penegakan hukum terhadap kapal nelayan ilegal tersebut karena UNCLOS 1982 tidak mengakui klaim klaim historis yang menabrak batas ZEE 200 mil negara pantai yang sah',
          optionAnalysis:
            'Benar. Sesuai putusan Mahkamah Arbitrase Laut Internasional (PCA 2016) dan UNCLOS 1982, klaim sepihak traditional fishing ground yang menabrak ZEE tidak memiliki dasar hukum. Indonesia berhak penuh menegakkan hukum atas sumber daya alam di ZEE-nya.',
        },
        {
          key: 'C',
          text: 'Memberikan izin operasi kepada kapal penangkap ikan asing tersebut dengan syarat membayar royalti retribusi secara langsung kepada pemerintah daerah kabupaten setempat',
          optionAnalysis:
            'Salah. Pengelolaan ZEE adalah kewenangan pemerintah pusat, dan kapal asing tanpa izin resmi (IUU fishing) tidak boleh diputihkan dengan pungutan liar lokal.',
        },
        {
          key: 'D',
          text: 'Menyerahkan pengamanan perairan ZEE Natuna kepada pasukan penjaga perdamaian PBB karena status laut lepas',
          optionAnalysis:
            'Salah. ZEE bukan laut lepas tanpa pemilik; di ZEE negara pantai memiliki hak berdaulat yang sah dan dilindungi konvensi PBB.',
        },
        {
          key: 'E',
          text: 'Mengubah status perairan ZEE Laut Natuna Utara menjadi laut teritorial secara sepihak untuk memperluas kedaulatan mutlak',
          optionAnalysis:
            'Salah. Mengubah ZEE menjadi laut teritorial secara unilateral melanggar ketentuan UNCLOS 1982 yang membatasi laut teritorial maksimal 12 mil laut.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kawasan Laut Natuna Utara yang berjarak 170 mil laut merupakan bagian sah dari **Zona Ekonomi Eksklusif (ZEE) Indonesia** berdasarkan UNCLOS 1982 yang telah diratifikasi melalui UU No. 17 Tahun 1985. Berdasarkan Pasal 56 dan Pasal 73 UNCLOS 1982, negara pantai berhak mengambil tindakan penegakan hukum (menaiki, memeriksa, menangkap, dan memproses peradilan) terhadap kapal yang mengeksploitasi sumber daya hayati tanpa izin. Putusan *Permanent Court of Arbitration (PCA)* tahun 2016 secara tegas menyatakan klaim historis (seperti Nine-Dash Line) tidak memiliki dasar hukum jika bertentangan dengan rezim ZEE UNCLOS.',
        trapWarning:
          'Pembeda utama: Klaim historis nelayan tradisional asing tidak berlaku di atas rezim ZEE 200 mil UNCLOS 1982.',
      },
    },
    {
      id: 'TWK-06-HOTS-03',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Hak Lintas Alur Laut Kepulauan (ALKI)',
      stem: 'Pemerintah Indonesia telah menetapkan tiga koridor Alur Laut Kepulauan Indonesia (ALKI I, II, dan III) melalui Peraturan Pemerintah No. 37 Tahun 2002 sebagai implementasi hak lintas negara kepulauan sesuai UNCLOS 1982. Manakah skenario tindakan kapal perang asing di bawah ini yang dikategorikan MELANGGAR aturan lintas alur laut kepulauan?',
      options: [
        {
          key: 'A',
          text: 'Kapal perang asing melintas secara terus-menerus, langsung, dan secepat mungkin (continuous and expeditious passage) tanpa berhenti',
          optionAnalysis:
            'Salah. Ini adalah kewajiban yang sah dan harus dipatuhi oleh kapal asing saat melintasi ALKI.',
        },
        {
          key: 'B',
          text: 'Kapal selam berbendera asing berlayar di jalur ALKI dalam formasi menyelam di bawah permukaan air',
          optionAnalysis:
            'Salah. Khusus dalam rezim Lintas Alur Laut Kepulauan (Archipelagic Sea Lanes Passage), kapal selam diizinkan melintas dalam moda operasional normalnya (normal mode of operation), termasuk menyelam, berbeda dengan hak lintas damai di laut teritorial yang mewajibkan kapal selam muncul ke permukaan.',
        },
        {
          key: 'C',
          text: 'Kapal perang asing melakukan latihan penembakan amunisi aktif dan meluncurkan pesawat tempur di luar koridor 25 mil laut dari sumbu ALKI',
          optionAnalysis:
            'Benar. Berdasarkan Pasal 39 dan 53 UNCLOS 1982 serta PP 37/2002, kapal asing saat melintas alur laut kepulauan dilarang melakukan ancaman atau penggunaan kekerasan, dilarang menggelar latihan militer bersenjata tanpa izin, serta tidak boleh menyimpang lebih dari 25 mil laut dari garis sumbu ALKI.',
        },
        {
          key: 'D',
          text: 'Kapal dagang asing melintas pada malam hari dengan tetap menyalakan instrumen Automatic Identification System (AIS)',
          optionAnalysis:
            'Salah. Menyalakan AIS dan berlayar malam hari merupakan kepatuhan terhadap keselamatan navigasi IMO.',
        },
        {
          key: 'E',
          text: 'Kapal perang asing berkomunikasi dengan stasiun VTS (Vessel Traffic Services) otoritas pelabuhan Indonesia saat memasuki selat sempit',
          optionAnalysis:
            'Salah. Berkoordinasi dengan stasiun navigasi lokal adalah tindakan yang dianjurkan dan sah.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Pasal 53 ayat (5) UNCLOS 1982 dan PP No. 37 Tahun 2002, hak lintas alur laut kepulauan mewajibkan kapal asing berlayar melintas secara terus-menerus dan cepat, tidak boleh menyimpang lebih dari 25 mil laut ke kedua sisi dari garis sumbu alur, serta dilarang melakukan latihan perang/menembakkan senjata atau tindakan yang mengancam kedaulatan negara kepulauan. Melakukan latihan militer bersenjata dan menyimpang dari koridor adalah pelanggaran berat kedaulatan maritim.',
        trapWarning:
          'Penting diingat: Pada rezim ALKI, kapal selam boleh menyelam (*normal mode*), namun DILARANG keras menggelar latihan tempur bersenjata/penembakan.',
      },
    },
    {
      id: 'TWK-06-HOTS-04',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Urusan Pemerintahan Konkuren vs Absolut',
      stem: 'Seorang Bupati di daerah penghasil tambang batubara mengeluarkan Peraturan Bupati (Perbup) yang mewajibkan seluruh perusahaan tambang swasta membayar pungutan "dana kontribusi yustisi daerah" serta membentuk lembaga pengadilan adat tersendiri untuk mengadili sengketa perdata pertambangan tanpa melalui Pengadilan Negeri. Meninjau pembagian urusan pemerintahan dalam UU No. 23 Tahun 2014 dan prinsip Negara Kesatuan, tindakan Bupati tersebut tidak sah karena ....',
      options: [
        {
          key: 'A',
          text: 'Daerah otonom hanya boleh memungut retribusi apabila telah disetujui oleh seluruh tokoh adat setempat',
          optionAnalysis:
            'Salah. Alasan pembatalan hukum bukan sekadar persetujuan tokoh adat, melainkan pelanggaran batasan urusan absolut negara.',
        },
        {
          key: 'B',
          text: 'Bidang yustisi/peradilan merupakan urusan pemerintahan absolut yang mutlak menjadi kewenangan pemerintah pusat dan tidak dapat diotonomikan',
          optionAnalysis:
            'Benar. Pasal 9 ayat (2) dan Pasal 10 ayat (1) UU No. 23/2014 menegaskan bahwa urusan yustisi (peradilan) adalah urusan pemerintahan absolut pusat. Pembentukan lembaga pengadilan dan pungutan terkait yustisi menabrak konstitusi dan undang-undang.',
        },
        {
          key: 'C',
          text: 'Pengelolaan tambang batubara sepenuhnya merupakan kewenangan eksklusif pemerintah desa setempat',
          optionAnalysis:
            'Salah. Pertambangan minerba diatur oleh pemerintah pusat dan provinsi, bukan desa.',
        },
        {
          key: 'D',
          text: 'Bupati seharusnya berkoordinasi terlebih dahulu dengan Dewan Perwakilan Daerah (DPD) sebelum mengesahkan Perbup',
          optionAnalysis:
            'Salah. DPD bukan lembaga pengesah atau penguji regulasi peraturan kepala daerah.',
        },
        {
          key: 'E',
          text: 'Perbup hanya dapat dibatalkan jika Mahkamah Konstitusi menyatakan perda tersebut inkonstitusional',
          optionAnalysis:
            'Salah. Peraturan di bawah undang-undang (seperti Perbup/Perda) diuji materiil oleh Mahkamah Agung, serta dapat dibatalkan/diawasi oleh pemerintah pusat (Kemendagri/Gubernur) sesuai asas pengawasan administratif.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Pasal 10 UU No. 23 Tahun 2014, urusan peradilan/yustisi adalah urusan pemerintahan **absolut** yang sepenuhnya milik pemerintah pusat (Mahkamah Agung dan badan peradilan di bawahnya). Pemerintah kabupaten/kota tidak memiliki wewenang yudikatif untuk membentuk sistem pengadilan paralel atau memungut dana di luar skema perpajakan yang sah menurut UU No. 1 Tahun 2022 (HKPD). Kebijakan Bupati tersebut melanggar prinsip hierarki hukum negara kesatuan.',
        trapWarning:
          'Otonomi seluas-luasnya tidak berlaku untuk 6 Urusan Absolut (Hankam, Agama, Yustisi, Moneter/Fiskal, Polneg).',
      },
    },
    {
      id: 'TWK-06-HOTS-05',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Hubungan Keuangan Pusat dan Daerah (UU HKPD)',
      stem: 'Sebuah provinsi penghasil minyak dan gas bumi merasa alokasi Dana Bagi Hasil (DBH) yang diterima dari pemerintah pusat tidak memadai untuk membiayai infrastruktur lokal yang rusak akibat lalu lintas alat berat industri migas. Gubernur kemudian mengancam akan menyetop pasokan migas nasional ke daerah lain dan menahan setoran pajak pusat. Dari sudut pandang ketatanegaraan dan Pasal 18A UUD 1945, solusi konstitusional yang paling tepat untuk mengatasi ketegangan fiskal ini adalah ....',
      options: [
        {
          key: 'A',
          text: 'Pemerintah daerah mendeklarasikan status daerah merdeka secara finansial dengan menerbitkan mata uang daerah sendiri',
          optionAnalysis:
            'Salah. Moneter dan fiskal nasional adalah urusan absolut pemerintah pusat (Pasal 23B UUD 1945). Penerbitan mata uang lokal merupakan tindakan separatisme inkonstitusional.',
        },
        {
          key: 'B',
          text: 'Memanfaatkan mekanisme penyaluran Dana Alokasi Khusus (DAK) fisik dan perbaikan formula DBH melalui jalur legislasi di DPR/DPD sesuai UU No. 1 Tahun 2022 tentang HKPD',
          optionAnalysis:
            'Benar. Pasal 18A ayat (2) UUD 1945 mengatur bahwa hubungan keuangan, pelayanan umum, serta pemanfaatan sumber daya alam antara pemerintah pusat dan daerah diatur dan dilaksanakan secara adil dan selaras berdasarkan undang-undang (UU Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah / HKPD). Tuntutan fiskal diselesaikan melalui mekanisme anggaran negara dan DAK penugasan, bukan boikot.',
        },
        {
          key: 'C',
          text: 'Menutup seluruh sumur minyak dan menyerahkan kepemilikan aset BUMN hulu migas kepada perusahaan swasta asing',
          optionAnalysis:
            'Salah. Melanggar Pasal 33 UUD 1945 di mana bumi, air, dan kekayaan alam dikuasai oleh negara untuk kemakmuran rakyat.',
        },
        {
          key: 'D',
          text: 'Mengubah status provinsi tersebut menjadi negara bagian federasi agar memiliki kedaulatan fiskal penuh',
          optionAnalysis:
            'Salah. Bentuk negara kesatuan NKRI adalah harga mati yang tidak dapat diubah (Pasal 37 ayat 5 UUD 1945).',
        },
        {
          key: 'E',
          text: 'Menghapuskan fungsi Kementerian Dalam Negeri dan mengalihkan seluruh pendapatan pajak langsung ke kas desa',
          optionAnalysis:
            'Salah. Pendekatan ini merusak struktur tata kelola keuangan negara dan melanggar prinsip APBN.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pasal 18A ayat (2) UUD 1945 menegaskan: *"Hubungan keuangan, pelayanan umum, pemanfaatan sumber daya alam dan sumber daya lainnya antara pemerintah pusat dan pemerintahan daerah diatur dan dilaksanakan secara adil dan selaras berdasarkan undang-undang."* Hal ini diejawantahkan dalam UU No. 1 Tahun 2022 tentang Hubungan Keuangan antara Pemerintah Pusat dan Pemerintahan Daerah (UU HKPD). Apabila daerah mengalami kesenjangan fiskal atau kerusakan infrastruktur akibat industri strategis, jalurnya adalah alokasi DAK Fisik/Penugasan dan usulan revisi formula transfer ke daerah melalui DPR dan DPD.',
        trapWarning:
          'Korelasikan selalu ketegangan bagi hasil SDA dengan Pasal 18A ayat (2) UUD 1945 dan instrumen Transfer ke Daerah (TKD) seperti DBH, DAU, dan DAK.',
      },
    },
    {
      id: 'TWK-06-HOTS-06',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Asimetris Otonomi Khusus & Komparasi Regulasi',
      stem: 'Prinsip Negara Kesatuan Republik Indonesia mengakui keberagaman sistem ketatanegaraan lokal melalui konsep asimetris desentralisasi sebagaimana termaktub dalam Pasal 18B ayat (1) UUD 1945. Manakah pasangan karakteristik kekhususan daerah di bawah ini yang PALING TEPAT mencerminkan dasar hukumnya?',
      options: [
        {
          key: 'A',
          text: 'Provinsi Aceh memiliki kewenangan menerapkan Qanun Syariat Islam dan partai politik lokal (UU No. 11/2006); D.I. Yogyakarta memiliki mekanisme pengisian jabatan Gubernur melalui penetapan Sultan Hamengku Buwono (UU No. 13/2012)',
          optionAnalysis:
            'Benar. Aceh diatur melalui UU No. 11 Tahun 2006 (Pemerintahan Aceh) dengan hak parpol lokal dan Mahkamah Syar’iyah, sedangkan DIY diatur melalui UU No. 13 Tahun 2012 (Keistimewaan DIY) di mana Gubernur dijabat Sultan Hamengku Buwono yang bertahta tanpa pilkada langsung.',
        },
        {
          key: 'B',
          text: 'Provinsi Papua memiliki kewenangan mencetak mata uang sendiri dan membatalkan putusan kasasi Mahkamah Agung (UU No. 2/2021)',
          optionAnalysis:
            'Salah. Papua adalah daerah otonomi khusus, namun urusan moneter dan yustisi tetap berada di ranah mutlak pemerintah pusat.',
        },
        {
          key: 'C',
          text: 'DKI Jakarta memiliki Dewan Perwakilan Rakyat Daerah di tingkat kota administrasi yang dipilih secara langsung melalui pemilu legislatif',
          optionAnalysis:
            'Salah. Di DKI Jakarta (UU No. 29/2007 maupun UU DKJ No. 2/2024), DPRD hanya ada di tingkat provinsi; kota/kabupaten administrasi tidak berstatus daerah otonom dan tidak memiliki DPRD.',
        },
        {
          key: 'D',
          text: 'Ibu Kota Nusantara (IKN) dipimpin oleh Gubernur yang dipilih melalui pemilihan kepala daerah serentak setiap lima tahun sekali',
          optionAnalysis:
            'Salah. IKN dikelola oleh Otorita IKN setingkat kementerian yang Kepala Otoritanya ditunjuk dan diberhentikan langsung oleh Presiden (UU No. 21/2023 jo UU No. 3/2022).',
        },
        {
          key: 'E',
          text: 'D.I. Yogyakarta memiliki hak membentuk angkatan bersenjata keraton sendiri di luar struktur Komando Daerah Militer TNI',
          optionAnalysis:
            'Salah. Pertahanan adalah urusan absolut pusat di bawah TNI, keraton tidak memiliki kekuatan militer berdaulat.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pasal 18B ayat (1) UUD 1945 menyatakan: *"Negara mengakui dan menghormati satuan-satuan pemerintahan daerah yang bersifat khusus atau bersifat istimewa yang diatur dengan undang-undang."* Bukti penerapannya yang sah adalah: (1) Aceh melalui UU No. 11 Tahun 2006 dengan parpol lokal dan Qanun berbasis syariat; (2) DIY melalui UU No. 13 Tahun 2012 dengan penetapan Sultan dan Paku Alam sebagai Gubernur/Wagub; (3) Papua melalui UU Otsus No. 2 Tahun 2021 dengan Majelis Rakyat Papua (MRP); (4) DKI/DKJ dengan otonomi tunggal di tingkat provinsi.',
        trapWarning:
          'Ingat: Kekhususan atau keistimewaan daerah tidak pernah mencakup 6 urusan pemerintahan absolut pusat (Pertahanan, Keamanan, Moneter, Yustisi, Polneg, Agama — kecuali Aceh khusus syariat perdata/jinayat lokal).',
      },
    },
    {
      id: 'TWK-06-HOTS-07',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Peran Ganda Gubernur (Dekonsentrasi & Desentralisasi)',
      stem: 'Seorang Walikota menerbitkan Peraturan Walikota yang bertentangan secara frontal dengan Peraturan Daerah Provinsi dan Peraturan Pemerintah terkait rencana tata ruang wilayah lindung demi memfasilitasi pembangunan kawasan komersial milik kerabatnya. Gubernur kemudian memanggil Walikota tersebut, membatalkan rancangan regulasinya, serta memberikan sanksi administratif. Kedudukan hukum Gubernur dalam mengambil tindakan pembatalan tersebut dijalankan atas dasar asas ....',
      options: [
        {
          key: 'A',
          text: 'Desentralisasi murni sebagai kepala daerah otonom provinsi yang membawahi walikota secara struktural komando',
          optionAnalysis:
            'Salah. Dalam konsep desentralisasi, kota/kabupaten bukan bawahan langsung hierarkis dari pemda provinsi karena masing-masing memiliki otonomi sendiri.',
        },
        {
          key: 'B',
          text: 'Dekonsentrasi, di mana Gubernur bertindak sebagai Wakil Pemerintah Pusat (GWPP) di wilayah daerah provinsi untuk melakukan pembinaan dan pengawasan atas penyelenggaraan pemerintahan kabupaten/kota',
          optionAnalysis:
            'Benar. Sesuai PP No. 33 Tahun 2018 dan UU No. 23 Tahun 2014, Gubernur memiliki peran ganda (*dual role*): selain kepala daerah provinsi otonom (desentralisasi), ia adalah Wakil Pemerintah Pusat di daerah (dekonsentrasi) yang bertugas mengawasi, menyelaraskan, dan membatalkan produk hukum bupati/walikota yang melanggar aturan di atasnya.',
        },
        {
          key: 'C',
          text: 'Tugas Pembantuan (Medebewind) yang didelegasikan dari Pengadilan Tata Usaha Negara',
          optionAnalysis:
            'Salah. PTUN adalah ranah yudikatif, bukan pemberi tugas pembantuan administrasi pemerintahan.',
        },
        {
          key: 'D',
          text: 'Hak prerogatif eksekutif mutlak yang diwariskan dari sistem federal RIS 1949',
          optionAnalysis:
            'Salah. Indonesia bukan negara federal dan Gubernur tidak memiliki hak prerogatif eksekutif mutlak.',
        },
        {
          key: 'E',
          text: 'Sentralisasi otoriter militer guna mengeliminasi hak otonomi daerah tingkat dua',
          optionAnalysis:
            'Salah. Pengawasan administrasi bukan bentuk sentralisasi otoriter melainkan mekanisme checks and balances internal eksekutif dalam NKRI.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan Pasal 91 UU No. 23 Tahun 2014 jo. Peraturan Pemerintah No. 33 Tahun 2018, Gubernur memegang peran ganda: sebagai kepala daerah otonom provinsi sekaligus sebagai **Wakil Pemerintah Pusat (GWPP)** di wilayah provinsi. Fungsi pembinaan, pengawasan produk hukum daerah, serta sinkronisasi program kabupaten/kota dengan kebijakan nasional dilakukan oleh Gubernur dalam kedudukannya sebagai organ **dekonsentrasi** pusat.',
        trapWarning:
          'Bedakan: Jika Gubernur mengurus urusan internal rumah tangga provinsi = Desentralisasi; jika Gubernur mengawasi/menertibkan Bupati/Walikota atas mandat pusat = Dekonsentrasi (GWPP).',
      },
    },
    {
      id: 'TWK-06-HOTS-08',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Sistem Presidensial & Batasan Impeachment',
      stem: 'Dalam perdebatan politik di parlemen terkait kebijakan kenaikan tarif energi nasional yang memicu kenaikan inflasi, sejumlah fraksi di DPR mengusulkan mosi tidak percaya kepada Presiden dan menuntut agar Presiden segera mengundurkan diri dalam tempo 24 jam. Berdasarkan desain sistem presidensial UUD 1945 pasca amandemen, alasan mengapa DPR TIDAK BISA menjatuhkan Presiden melalui mosi tidak percaya adalah ....',
      options: [
        {
          key: 'A',
          text: 'Presiden memiliki wewenang membubarkan DPR sewaktu-waktu apabila DPR mengajukan pertanyaan kritis',
          optionAnalysis:
            'Salah. Pasal 7C UUD 1945 menegaskan: "Presiden tidak dapat membekukan dan/atau membubarkan Dewan Perwakilan Rakyat".',
        },
        {
          key: 'B',
          text: 'Presiden dipilih langsung oleh rakyat dan memiliki masa jabatan tetap (fixed term), sehingga hanya dapat diberhentikan melalui proses pemakzulan (impeachment) hukum atas pelanggaran tertentu menurut Pasal 7A–7B UUD 1945',
          optionAnalysis:
            'Benar. Dalam sistem presidensial, mosi tidak percaya politik kebijakan (seperti di sistem parlementer) tidak dikenal. Presiden memiliki legitimasi langsung dari rakyat dan hanya dapat diberhentikan di tengah jalan jika terbukti melakukan pengkhianatan terhadap negara, korupsi, penyuapan, tindak pidana berat lainnya, atau perbuatan tercela yang diputus oleh Mahkamah Konstitusi.',
        },
        {
          key: 'C',
          text: 'Kebijakan ekonomi Presiden kebal terhadap pengawasan yudisial maupun pengawasan politik parlemen',
          optionAnalysis:
            'Salah. Parlemen tetap memiliki fungsi pengawasan, hak interpelasi, hak angket, dan hak menyatakan pendapat, namun bukan mosi tidak percaya untuk menjatuhkan kabinet.',
        },
        {
          key: 'D',
          text: 'Menteri kabinet bertanggung jawab langsung kepada pimpinan MPR, bukan kepada Presiden',
          optionAnalysis:
            'Salah. Pasal 17 UUD 1945 menyatakan menteri diangkat dan diberhentikan oleh Presiden dan bertanggung jawab kepada Presiden.',
        },
        {
          key: 'E',
          text: 'Impeachment hanya dapat diajukan oleh Mahkamah Konstitusi atas inisiatif hakim konstitusi sendiri',
          optionAnalysis:
            'Salah. Proses pemakzulan diawali oleh DPR melalui hak menyatakan pendapat, diuji oleh MK, lalu diputuskan dalam sidang paripurna MPR.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Sistem pemerintahan Indonesia adalah **presidensial** yang dipertegas dalam Amandemen UUD 1945. Karakteristik utamanya: Presiden memegang masa jabatan pasti (*fixed term* 5 tahun) dan dipilih langsung oleh rakyat (Pasal 6A). Presiden tidak bertanggung jawab kepada DPR dan tidak bisa dijatuhkan oleh mosi tidak percaya politik. Pemberhentian hanya dapat dilakukan melalui mekanisme **impeachment berbasis hukum** (Pasal 7A dan 7B UUD 1945) yang mensyaratkan pelanggaran hukum berat (pengkhianatan negara, korupsi, penyuapan, tindak pidana berat, perbuatan tercela) yang harus dibuktikan secara yudisial di Mahkamah Konstitusi sebelum dibawa ke MPR.',
        trapWarning:
          'Mosi tidak percaya adalah ciri sistem PARLEMENTER, bukan PRESIDENSIAL. Di Indonesia, mekanisme pemberhentian Presiden adalah forum impeachment pemakzulan hukum konstitusi.',
      },
    },
    {
      id: 'TWK-06-HOTS-09',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pemekaran Daerah (DOB) & Keutuhan NKRI',
      stem: 'Sejumlah tokoh masyarakat dan elite politik lokal di sebuah wilayah pedalaman menuntut pemekaran daerah otonom baru (DOB) menjadi kabupaten tersendiri. Namun, hasil kajian teknis Badan Pertimbangan Otonomi Daerah (DPOD) menunjukkan bahwa Pendapatan Asli Daerah (PAD) calon kabupaten tersebut hanya mampu membiayai 5% dari total belanja pegawai birokrasi dan sarana fisik belum memadai. Kebijakan pemerintah pusat untuk menunda usulan pemekaran (moratorium DOB) dalam kasus ini sejalan dengan tujuan esensial otonomi daerah, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Mengembalikan seluruh kewenangan pelayanan publik ke kantor kementerian di ibu kota Jakarta secara sentralistik',
          optionAnalysis:
            'Salah. Moratorium bukan bertujuan menghidupkan kembali sentralisme, melainkan menjaga efektivitas otonomi.',
        },
        {
          key: 'B',
          text: 'Mencegah terbentuknya daerah otonom yang gagal (parasitisme fiskal) yang hanya membebani keuangan negara tanpa mampu meningkatkan kualitas pelayanan publik dan kesejahteraan rakyat',
          optionAnalysis:
            'Benar. Berdasarkan UU No. 23 Tahun 2014, pembentukan daerah baru harus memenuhi syarat administratif, teknis (kemampuan keuangan, kependudukan, sarana), dan fisik kewilayahan. Otonomi daerah bertujuan mempercepat kesejahteraan umum, bukan membagi kekuasaan birokrasi lokal yang membebani APBN.',
        },
        {
          key: 'C',
          text: 'Menghapuskan hak konstitusional warga pedalaman untuk menikmati pembangunan infrastruktur jalan nasional',
          optionAnalysis:
            'Salah. Pembangunan infrastruktur tetap menjadi tanggung jawab negara melalui skema kementerian/anggaran reguler tanpa harus memekarkan wilayah.',
        },
        {
          key: 'D',
          text: 'Memastikan seluruh kepala daerah di wilayah pedalaman ditunjuk langsung oleh Presiden dari unsur militer',
          optionAnalysis:
            'Salah. Kepala daerah tetap dipilih secara demokratis (Pasal 18 ayat 4 UUD 1945) dan bukan diisi otomatis oleh militer aktif.',
        },
        {
          key: 'E',
          text: 'Menghentikan seluruh alokasi Dana Desa bagi masyarakat yang mengusulkan pemekaran daerah',
          optionAnalysis:
            'Salah. Dana desa diatur tersendiri lewat UU Desa dan tidak boleh diputus secara sewenang-wenang karena wacana pemekaran.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Sesuai Pasal 31–43 UU No. 23 Tahun 2014, pembentukan Daerah Otonom Baru (DOB) harus melalui tahapan Daerah Persiapan selama 3 tahun dengan evaluasi ketat mencakup persyaratan dasar kewilayahan dan persyaratan teknis kemampuan ekonomi/fiskal. Tujuan otonomi daerah adalah meningkatkan efektivitas pelayanan publik dan kesejahteraan masyarakat. Kebijakan moratorium DOB diambil pemerintah pusat untuk mencegah maraknya pemekaran yang hanya didorong oleh kepentingan perburuan rente kekuasaan elite lokal yang justru membebani APBN dan melemahkan ketahanan ekonomi NKRI.',
        trapWarning:
          'Tujuan sejati otonomi daerah adalah akselerasi kesejahteraan dan efisiensi layanan publik, BUKAN pemekaran wilayah tanpa batas kemandirian.',
      },
    },
    {
      id: 'TWK-06-HOTS-10',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Etnosentrisme vs Primordialisme dalam Pemilu Lokal',
      stem: 'Menjelang pemilihan kepala daerah di suatu wilayah multietnis, beredar selebaran kampanye gelap dan narasi media sosial yang menyerukan kepada warga: *"Hanya putra daerah asli dari suku X yang berhak memimpin tanah leluhur ini; warga pendatang suku Y tidak bermartabat dan memiliki tabiat licik yang tidak pantas memegang jabatan publik"*. Dalam perspektif sosiologi politik kebangsaan, narasi tersebut merupakan perpaduan berbahaya antara ....',
      options: [
        {
          key: 'A',
          text: 'Chauvinisme negara dan kosmopolitanisme global',
          optionAnalysis:
            'Salah. Chauvinisme adalah cinta tanah air berlebihan terhadap bangsa sendiri di level internasional; kosmopolitanisme adalah pandangan bahwa semua manusia anggota satu komunitas global.',
        },
        {
          key: 'B',
          text: 'Primordialisme, etnosentrisme, dan stereotip negatif suku yang mengancam integrasi Bhinneka Tunggal Ika',
          optionAnalysis:
            'Benar. Narasi tersebut mengusung primordialisme (mengagungkan ikatan asal-usul kelahiran/darah), etnosentrisme (menganggap sukunya paling unggul dan berhak berkuasa), serta pelabelan serampangan (stereotip negatif) kepada suku pendatang. Hal ini memicu disintegrasi bangsa.',
        },
        {
          key: 'C',
          text: 'Akulturasi budaya dan pluralisme kebangsaan',
          optionAnalysis:
            'Salah. Akulturasi dan pluralisme bersifat positif, merangkul perbedaan, dan menciptakan integrasi harmonis.',
        },
        {
          key: 'D',
          text: 'Asimilasi struktural dan sekularisasi politik',
          optionAnalysis:
            'Salah. Kasus ini menolak pembauran kultural dan bertumpu pada sentimen etnisitas sempit.',
        },
        {
          key: 'E',
          text: 'Patriotisme konstitusional dan nasionalisme inklusif',
          optionAnalysis:
            'Salah. Nasionalisme inklusif menjunjung hak setara setiap warga negara tanpa memandang suku/ras.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Tiga konsep patologi sosial dalam kebinekaan: (1) **Primordialisme**: loyalitas berlebihan pada ikatan tradisional/kelahiran; (2) **Etnosentrisme**: pandangan yang memusatkan budaya kelompoknya sendiri sebagai tolok ukur keunggulan dan merendahkan kelompok lain; (3) **Stereotip**: generalisasi negatif tanpa dasar objektif terhadap kelompok tertentu. Kombinasi ketiganya dalam pemilu merupakan ancaman langsung bagi integrasi nasional dan bertentangan dengan prinsip Bhinneka Tunggal Ika serta Pasal 27 ayat (1) UUD 1945 tentang kesetaraan warga di hadapan hukum dan pemerintahan.',
        trapWarning:
          'Kuasai perbedaan definisi antara Primordialisme (ikatan kelompok asal), Etnosentrisme (budaya sendiri lebih superior), dan Stereotip (cap sifat negatif serampangan).',
      },
    },
    {
      id: 'TWK-06-HOTS-11',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Falsafah Kakawin Sutasoma & Harmoni Keberagaman',
      stem: 'Kutipan lengkap semboyan negara dalam Kakawin Sutasoma pupuh 139 bait 5 karya Mpu Tantular berbunyi: *"Mangka ng Jinatwa kalawan Siwatatwa tunggal, Bhinneka Tunggal Ika, tan hana dharma mangrwa"*. Nilai filosofis paling mendasar dari frasa *"tan hana dharma mangrwa"* dalam konteks penyelenggaraan negara modern Indonesia adalah ....',
      options: [
        {
          key: 'A',
          text: 'Tidak ada kebenaran yang mendua; semua warga negara wajib menyatukan seluruh tata cara peribadatan ke dalam satu agama resmi tunggal',
          optionAnalysis:
            'Salah. Bhinneka Tunggal Ika bukan sinkretisme yang melebur agama menjadi satu seragam, melainkan menghormati keberagaman ibadah masing-masing.',
        },
        {
          key: 'B',
          text: 'Meskipun berbeda-beda agama, suku, dan pandangan politik, tujuan hakiki seluruh komponen bangsa adalah satu, yaitu menjunjung tinggi nilai kebenaran, keadilan, dan kemaslahatan bersama demi kejayaan bangsa',
          optionAnalysis:
            'Benar. Makna "tan hana dharma mangrwa" adalah tiada kebenaran/kebajikan yang mendua. Walaupun terdapat perbedaan latar belakang teologis atau kultural (Siwa dan Buddha di era Majapahit, atau multi-agama/suku di era NKRI), esensi nilai luhur kebajikan dan kesetiaan pada persatuan bangsa bermuara pada satu muara kebaikan bersama.',
        },
        {
          key: 'C',
          text: 'Pemerintah berhak membubarkan organisasi kemasyarakatan tanpa melalui proses hukum jika dicurigai berbeda pandangan',
          optionAnalysis:
            'Salah. Menegakkan kebenaran negara hukum (rechtsstaat) wajib melalui tata cara peradilan dan asas due process of law.',
        },
        {
          key: 'D',
          text: 'Setiap warga negara diperbolehkan memiliki dua kewarganegaraan aktif demi menjaga hubungan bilateral',
          optionAnalysis:
            'Salah. UU No. 12 Tahun 2006 tentang Kewarganegaraan RI pada prinsipnya menganut kewarganegaraan tunggal bagi orang dewasa.',
        },
        {
          key: 'E',
          text: 'Kekuasaan Presiden di atas konstitusi demi memelihara stabilitas politik nasional',
          optionAnalysis:
            'Salah. Konstitusi UUD 1945 adalah hukum tertinggi yang membatasi kekuasaan Presiden.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karya Mpu Tantular ditulis pada masa pemerintahan Raja Hayam Wuruk di mana pemeluk agama Hindu Siwa dan Buddha hidup berdampingan. Frasa *"tan hana dharma mangrwa"* secara harfiah berarti "tidak ada kebenaran/pengabdian suci yang mendua". Dalam filsafat kebangsaan Indonesia, konsep ini menegaskan bahwa meskipun bangsa ini majemuk dalam suku, agama, dan adat istiadat, pengabdian tertinggi seluruh warga negara tertuju pada satu tujuan bersama: tegaknya kedaulatan, persatuan, dan keadilan sosial bagi seluruh rakyat Indonesia.',
        trapWarning:
          'Pahami makna "tan hana dharma mangrwa" sebagai kesatuan muara kebajikan moral/kebangsaan, bukan penyatuan doktrin agama secara seragam.',
      },
    },
    {
      id: 'TWK-06-HOTS-12',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Teori Integrasi: Asimilasi vs Akulturasi',
      stem: 'Di sebuah kota pesisir Nusantara, masyarakat keturunan Tionghoa dan masyarakat Melayu-Jawa setempat telah hidup berdampingan selama ratusan tahun hingga melahirkan tradisi kesenian baru, arsitektur rumah ibadah bercorak Tiongkok-Melayu, serta kuliner khas tanpa menghilangkan ciri khas dan jati diri identitas masing-masing kelompok asal. Fenomena integrasi sosial ini dalam sosiologi kebangsaan dikategorikan sebagai ....',
      options: [
        {
          key: 'A',
          text: 'Asimilasi struktural total yang menghapus tuntas seluruh kebudayaan lama masing-masing suku',
          optionAnalysis:
            'Salah. Asimilasi total berarti kebudayaan asli hilang sepenuhnya melebur ke dalam kebudayaan dominan, sedangkan dalam kasus ini ciri khas masing-masing tetap terjaga.',
        },
        {
          key: 'B',
          text: 'Akulturasi budaya harmonis yang memperkaya mozaik kebudayaan nasional',
          optionAnalysis:
            'Benar. Akulturasi adalah percampuran dua atau lebih kebudayaan yang saling bertemu dan berinteraksi secara damai sehingga melahirkan unsur kebudayaan baru tanpa menghilangkan kepribadian/jati diri kebudayaan aslinya masing-masing.',
        },
        {
          key: 'C',
          text: 'Segregasi spasial yang memisahkan permukiman etnis berdasarkan garis keturunan darah',
          optionAnalysis:
            'Salah. Segregasi adalah pemisahan kelompok etnis secara terisolasi (kebalikan dari integrasi).',
        },
        {
          key: 'D',
          text: 'Dominasi hegemoni kultural mayoritas terhadap kelompok minoritas pendatang',
          optionAnalysis:
            'Salah. Fenomena di atas terjadi secara sukarela, simetris, dan setara tanpa pemaksaan budaya.',
        },
        {
          key: 'E',
          text: 'Enkapsulasi budaya eksklusif yang menolak interaksi sosial dengan lingkungan luar',
          optionAnalysis:
            'Salah. Enkapsulasi berarti mengurung diri dari pengaruh luar.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Proses integrasi sosial budaya di Indonesia tercermin dalam: (1) **Akulturasi**: pertemuan kebudayaan berbeda yang menghasilkan bentuk budaya baru tanpa menghilangkan identitas kebudayaan asli (formula: $A + B \\rightarrow AB$); (2) **Asimilasi**: peleburan budaya yang menghasilkan kebudayaan sama sekali baru dan menghilangkan identitas awal ($A + B \\rightarrow C$). Perpaduan arsitektur dan tradisi kuliner akulturatif (seperti Lasem, Cirebon, Singkawang) adalah manifestasi nyata semboyan Bhinneka Tunggal Ika.',
        trapWarning:
          'Ingat rumus: Akulturasi ($A + B = AB$, ciri khas tidak hilang); Asimilasi ($A + B = C$, ciri khas asli melebur hilang).',
      },
    },
    {
      id: 'TWK-06-HOTS-13',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pengelolaan Batas Wilayah & PPKT',
      stem: 'Berdasarkan Undang-Undang Nomor 43 Tahun 2008 tentang Wilayah Negara, pengelolaan Pulau-Pulau Kecil Terluar (PPKT) dan kawasan perbatasan negara tidak hanya dipandang dari sudut pendekatan keamanan kedaulatan (security approach), melainkan wajib dipadukan secara integral dengan pendekatan ....',
      options: [
        {
          key: 'A',
          text: 'Pendekatan kesejahteraan (prosperity approach) dan pelestarian lingkungan hidup yang berkelanjutan',
          optionAnalysis:
            'Benar. Paradigma pengelolaan perbatasan dalam UU No. 43/2008 dan Nawacita bertransformasi dari sekadar halaman belakang (security oriented) menjadi beranda depan negara yang makmur melalui *prosperity approach* (pembangunan ekonomi, infrastruktur dasar, konektivitas) dan ramah lingkungan.',
        },
        {
          key: 'B',
          text: 'Pendekatan privatisasi komersial dengan menjual hak milik pulau terluar kepada korporasi multinasional',
          optionAnalysis:
            'Salah. Menjual pulau kepada pihak asing melanggar Pasal 33 UUD 1945, UU Agraria, dan mengancam keutuhan kedaulatan wilayah NKRI.',
        },
        {
          key: 'C',
          text: 'Pendekatan isolasi tertutup dengan melarang warga perbatasan berinteraksi perdagangan dengan negara tetangga',
          optionAnalysis:
            'Salah. Perdagangan lintas batas diatur secara resmi melalui perjanjian Border Trade Agreement (BTA) yang sah.',
        },
        {
          key: 'D',
          text: 'Pendekatan militerisasi total tanpa melibatkan partisipasi aparatur sipil daerah dan masyarakat adat',
          optionAnalysis:
            'Salah. Sishankamrata menempatkan masyarakat dan pemerintah sipil sebagai kekuatan pendukung utama.',
        },
        {
          key: 'E',
          text: 'Pendekatan relokasi paksa seluruh penduduk pulau terluar ke pulau Jawa demi efisiensi anggaran subsidi',
          optionAnalysis:
            'Salah. Mengosongkan pulau terluar justru membahayakan batas laut kedaulatan Indonesia dari potensi okupasi sepihak pihak luar.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'UU No. 43 Tahun 2008 tentang Wilayah Negara menegaskan bahwa batas wilayah dan kawasan perbatasan negara dibangun dengan memadukan **pendekatan keamanan (*security approach*)** dan **pendekatan kesejahteraan (*prosperity approach*)**. Mengembangkan kawasan perbatasan sebagai "beranda depan NKRI" melalui pembangunan infrastruktur jalan paralel perbatasan, pos lintas batas negara (PLBN) terpadu, dan fasilitas kesehatan/pendidikan memperkuat rasa nasionalisme warga perbatasan dan meneguhkan integritas teritorial NKRI.',
        trapWarning:
          'Perbatasan negara bukan lagi "halaman belakang" yang diisolasi, melainkan "beranda depan" yang memadukan keamanan + kesejahteraan rakyat.',
      },
    },
    {
      id: 'TWK-06-HOTS-14',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Resolusi Konflik SARA Berbasis Kearifan Lokal',
      stem: 'Ketika terjadi ketegangan sosial bernuansa keagamaan di kawasan Maluku pasca terjadinya perselisihan antarwarga di pangkalan transportasi, para tetua adat, tokoh agama Islam, dan tokoh agama Kristen segera mengumpulkan masyarakat di baileo (rumah adat) untuk mengangkat kembali sumpah persaudaraan adat "Pela Gandong". Dalam konteks ketahanan sosial kebangsaan, fungsi pranata lokal "Pela Gandong" tersebut berperan sebagai ....',
      options: [
        {
          key: 'A',
          text: 'Sistem hukum pidana formal pengganti fungsi kepolisian dan kejaksaan negeri',
          optionAnalysis:
            'Salah. Pranata adat berfungsi sebagai resolusi sosiokultural, bukan mengambil alih wewenang peradilan pidana formal negara.',
        },
        {
          key: 'B',
          text: 'Modal sosial kultural (cultural social capital) yang mengikat kohesi persaudaraan melampaui sekat perbedaan agama guna mencegah eskalasi konflik horizontal',
          optionAnalysis:
            'Benar. Pela Gandong merupakan kearifan lokal Maluku yang mengikat dua negeri/desa atau lebih dalam ikatan persaudaraan sekandung (gandong), terlepas dari perbedaan agama Islam dan Kristen. Pranata ini terbukti efektif menjadi instrumen rekonsiliasi dan peredam konflik SARA.',
        },
        {
          key: 'C',
          text: 'Gerakan politik kedaerahan untuk menolak integrasi dengan pemerintah pusat Republik Indonesia',
          optionAnalysis:
            'Salah. Pela Gandong memperkuat integrasi persatuan bangsa di tingkat lokal, bukan gerakan separatis.',
        },
        {
          key: 'D',
          text: 'Bentuk peleburan keyakinan agama sehingga warga tidak lagi memerlukan tempat ibadah terpisah',
          optionAnalysis:
            'Salah. Pela Gandong menghormati identitas ibadah masing-masing tanpa menyamakan teologi.',
        },
        {
          key: 'E',
          text: 'Upaya pembentukan daerah swatantra khusus yang terpisah dari wilayah administratif provinsi Maluku',
          optionAnalysis:
            'Salah. Ini adalah pranata kultural murni untuk merawat harmoni sosial.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kearifan lokal seperti **Pela Gandong** di Maluku, *Dalihan Na Tolu* di Batak, *Rumah Betang* di Dayak Kalimantan, serta *Tepaselira* di Jawa merupakan **modal sosial (*social capital*)** luhur yang telah berakar ratusan tahun. Pranata adat ini menjadi penopang utama Bhinneka Tunggal Ika yang mampu meredam prasangka dan polarisasi SARA dengan menegaskan ikatan nilai persaudaraan kemanusiaan di atas sekat primordialisme sempit.',
        trapWarning:
          'Kearifan lokal berperan sebagai instrumen resolusi kultural/kohesi sosial penopang hukum nasional, bukan menggantikan hukum positif negara.',
      },
    },
    {
      id: 'TWK-06-HOTS-15',
      moduleId: 'TWK-06',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Peran ASN sebagai Perekat Bangsa (UU No. 20/2023)',
      stem: 'Seorang pejabat pimpinan tinggi pratama di sebuah instansi kementerian pusat menolak menempatkan pegawai baru dari suku dan agama minoritas ke unit pelayanan strategis dengan alasan "masyarakat pengguna layanan mayoritas setempat mungkin merasa kurang nyaman dipimpin pejabat non-pribumi". Menilai kasus ini dari mandat Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara, tindakan pejabat tersebut melanggar fungsi dasar ASN sebagai ....',
      options: [
        {
          key: 'A',
          text: 'Pelaksana kebijakan publik yang menghemat belanja operasional birokrasi daerah',
          optionAnalysis:
            'Salah. Isu pada kasus ini bukan masalah efisiensi anggaran belanja.',
        },
        {
          key: 'B',
          text: 'Perekat dan pemersatu bangsa yang wajib menjunjung tinggi netralitas, nondiskriminasi, dan meritokrasi tanpa bias latar belakang primordial',
          optionAnalysis:
            'Benar. Berdasarkan Pasal 10 huruf c dan Pasal 12 UU No. 20 Tahun 2023, ASN berfungsi sebagai "perekat dan pemersatu bangsa". Pejabat publik dilarang bersikap diskriminatif atas dasar suku, agama, ras, dan golongan dalam manajemen kepegawaian maupun pelayanan masyarakat.',
        },
        {
          key: 'C',
          text: 'Penyelenggara diplomasi internasional bebas aktif di kawasan regional ASEAN',
          optionAnalysis:
            'Salah. Diplomasi regional adalah tugas khusus kementerian luar negeri dan Presiden.',
        },
        {
          key: 'D',
          text: 'Penegak ketertiban yudisial militer dalam keadaan darurat bahaya perang',
          optionAnalysis:
            'Salah. Ini merupakan wewenang aparat penegak hukum militer/TNI.',
        },
        {
          key: 'E',
          text: 'Pengawas pemilihan umum independen yang mengawasi netralitas partai politik',
          optionAnalysis:
            'Salah. Itu merupakan fungsi lembaga Bawaslu, bukan fungsi ASN kementerian.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pasal 10 UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara (ASN) menetapkan 3 fungsi utama pegawai ASN: (1) Pelaksana kebijakan publik; (2) Pelayan publik; dan (3) **Perekat dan pemersatu bangsa**. Dalam menjalankan fungsinya, asas netralitas dan sistem merit (Pasal 2 dan Pasal 5 UU ASN) mewajibkan pengelolaan ASN bebas dari diskriminasi politik, ras, warna kulit, agama, asal usul, jenis kelamin, status pernikahan, atau disabilitas. Menolak penempatan pegawai berprestasi karena latar belakang etnis minoritas adalah pelanggaran berat etika profesi ASN dan komitmen keutuhan NKRI.',
        trapWarning:
          'Kuasai 3 fungsi mutlak ASN menurut UU ASN: Pelaksana Kebijakan Publik, Pelayan Publik, serta Perekat dan Pemersatu Bangsa.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TWK-06-01',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Kapan Deklarasi Djuanda dicetuskan dan apa signifikansi utamanya?',
      back: '13 Desember 1957 oleh PM Djuanda Kartawidjaja. Mengubah batas laut wilayah dari 3 mil (TZMKO 1939) menjadi 12 mil laut serta menyatukan pulau-pulau Nusantara menjadi satu kesatuan wilayah utuh (Negara Kepulauan).',
      memoryHook: '13-12-1957 = Djuanda: Laut bukan pemisah, tapi pemersatu nusa.',
    },
    {
      id: 'FC-TWK-06-02',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Apa bunyi Pasal 25A UUD 1945 hasil Amandemen Kedua tahun 2000?',
      back: '"Negara Kesatuan Republik Indonesia adalah sebuah negara kepulauan yang berciri Nusantara dengan wilayah yang batas-batas dan hak-haknya ditetapkan dengan undang-undang."',
      memoryHook: 'Pasal 25A = NKRI Negara Kepulauan berciri Nusantara.',
    },
    {
      id: 'FC-TWK-06-03',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Berapa jarak batas Laut Teritorial, Zona Tambahan, dan ZEE menurut UNCLOS 1982?',
      back: 'Laut Teritorial = hingga 12 mil laut (Kedaulatan penuh).\nZona Tambahan = hingga 24 mil laut (Pengawasan fiskal, bea cukai, imigrasi, sanitasi).\nZEE = hingga 200 mil laut (Hak berdaulat atas SDA).',
      memoryHook: '12 mil (Berdaulat) -> 24 mil (Pengawasan) -> 200 mil (Hak Berdaulat SDA).',
    },
    {
      id: 'FC-TWK-06-04',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Bedakan status hak di Laut Teritorial vs Zona Ekonomi Eksklusif (ZEE)!',
      back: 'Laut Teritorial = Kedaulatan penuh (Sovereignty) atas air, udara, dan dasar laut.\nZEE = Hak Berdaulat (Sovereign Rights) atas eksplorasi & eksploitasi SDA di kolom air; navigasi kapal asing bebas.',
      memoryHook: 'Teritorial = Daulat Penuh; ZEE = Daulat Sumber Daya Alam.',
    },
    {
      id: 'FC-TWK-06-05',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Sebutkan 6 Urusan Pemerintahan Absolut yang mutlak kewenangan pusat (UU 23/2014)!',
      back: '1. Politik Luar Negeri\n2. Pertahanan\n3. Keamanan\n4. Yustisi (Peradilan)\n5. Moneter dan Fiskal Nasional\n6. Agama',
      memoryHook: 'Mon-Fis-Ag-Han-Kam-Yus-Polneg (6 urusan absolut anti-desentralisasi).',
    },
    {
      id: 'FC-TWK-06-06',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Bedakan asas Desentralisasi, Dekonsentrasi, dan Tugas Pembantuan!',
      back: 'Desentralisasi = Penyerahan urusan ke daerah otonom.\nDekonsentrasi = Pelimpahan wewenang pusat ke Gubernur (GWPP) / instansi vertikal.\nTugas Pembantuan = Penugasan teknis urusan pusat/provinsi ke daerah bawahnya disertai dana.',
      memoryHook: 'Serah (Desentralisasi) -> Limpah (Dekonsentrasi) -> Tugas (Medebewind).',
    },
    {
      id: 'FC-TWK-06-07',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Sebutkan dasar hukum konstitusi otonomi khusus dan asimetris desentralisasi di Indonesia!',
      back: 'Pasal 18B UUD 1945: (1) Mengakui satuan pemda yang bersifat khusus atau istimewa (Aceh, DIY, Papua, DKJ/IKN); (2) Mengakui kesatuan masyarakat hukum adat beserta hak tradisionalnya.',
      memoryHook: 'Pasal 18B: Khusus/Istimewa (Ayat 1) & Masyarakat Adat (Ayat 2).',
    },
    {
      id: 'FC-TWK-06-08',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Mengapa dalam sistem presidensial Indonesia Presiden tidak dapat dijatuhkan oleh mosi tidak percaya?',
      back: 'Karena Presiden dipilih langsung oleh rakyat dan memiliki masa jabatan tetap (fixed term). Pemberhentian hanya sah melalui pemakzulan (impeachment) atas pelanggaran hukum Pasal 7A–7B UUD 1945 via MK dan MPR.',
      memoryHook: 'Presidensial = No Mosi Tidak Percaya; Pemakzulan wajib vonis hukum MK.',
    },
    {
      id: 'FC-TWK-06-09',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Dari mana semboyan Bhinneka Tunggal Ika dikutip dan apa bunyi teks aslinya?',
      back: 'Kakawin Sutasoma pupuh 139 bait 5 karya Mpu Tantular (Majapahit abad ke-14): "Bhinneka Tunggal Ika, tan hana dharma mangrwa" (Berbeda-beda itu satu, tiada kebenaran yang mendua).',
      memoryHook: 'Tantular - Sutasoma - Pupuh 139 - Tan hana dharma mangrwa.',
    },
    {
      id: 'FC-TWK-06-10',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Bedakan konsep Etnosentrisme vs Primordialisme!',
      back: 'Primordialisme = Ikatan fanatik pada kelompok asal sejak lahir (suku, ras, trah).\nEtnosentrisme = Menganggap kebudayaan sukunya sendiri paling unggul dan meremehkan budaya suku lain.',
      memoryHook: 'Primordial = Terikat asal-usul; Etnosentris = Merasa budayanya superior.',
    },
    {
      id: 'FC-TWK-06-11',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Sebutkan contoh pranata lokal perekat Bhinneka Tunggal Ika di Maluku dan Batak!',
      back: 'Maluku = Pela Gandong (persaudaraan lintas desa Muslim & Kristen).\nBatak = Dalihan Na Tolu (kekerabatan tiga tungku: Somba Marhula-hula, Elek Marboru, Manat Mardongan Tubu).',
      memoryHook: 'Pela Gandong (Maluku) & Dalihan Na Tolu (Batak) = Modal sosial anti-SARA.',
    },
    {
      id: 'FC-TWK-06-12',
      moduleId: 'TWK-06',
      category: 'TWK',
      front: 'Apa 3 fungsi utama Pegawai ASN menurut Pasal 10 UU No. 20 Tahun 2023?',
      back: '1. Pelaksana kebijakan publik\n2. Pelayan publik\n3. Perekat dan pemersatu bangsa',
      memoryHook: '3P ASN: Pelaksana Kebijakan, Pelayan Publik, Perekat Pemersatu.',
    },
  ],
};
