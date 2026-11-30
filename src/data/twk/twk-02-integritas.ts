import { StudyModule } from '@/types/skd';

export const twk02Integritas: StudyModule = {
  id: 'TWK-02',
  category: 'TWK',
  order: 2,
  title: 'Integritas & Anti-Korupsi',
  subtitle:
    '9 nilai integritas KPK, perbedaan suap vs gratifikasi vs pemerasan, benturan kepentingan, dan BerAKHLAK.',
  estimatedMinutes: 55,
  blueprint: [
    {
      type: 'summary',
      title: '1. Pengelompokan 9 Nilai Integritas KPK & Nilai Dasar ASN BerAKHLAK',
      content:
        '**Integritas** artinya ucapan, pikiran, dan perbuatan selalu sama dan jujur dalam keadaan apa pun. Di soal SKD CPNS, materi integritas memakai dua acuan utama. Pertama, **9 Nilai Anti-Korupsi KPK** yang dibagi menjadi **3 kelompok**. Kedua, nilai dasar (**Core Values**) ASN **BerAKHLAK** dalam **UU No. 20 Tahun 2023** tentang Aparatur Sipil Negara (ASN).',
      keyPoints: [
        'Singkatan hafalan KPK **"JUMAT BERSEPEDA KK"**: **Jujur**, **Mandiri**, **Tanggung Jawab**, **Berani**, **Sederhana**, **Peduli**, **Disiplin**, **Adil**, dan **Kerja Keras**.',
        '**Kelompok 1 — Nilai Inti**: (1) **Jujur**, tidak berbohong, tidak curang, dan terbuka; (2) **Tanggung Jawab**, siap menanggung akibat dari tugas yang diberikan dan tidak menyalahkan orang lain; (3) **Disiplin**, patuh pada aturan dan tepat waktu.',
        '**Kelompok 2 — Nilai Etos Kerja** (semangat kerja): (4) **Mandiri**, menyelesaikan tugas sendiri tanpa bergantung pada orang lain; (5) **Kerja Keras**, tekun dan bersungguh-sungguh sampai tugas selesai; (6) **Sederhana**, hidup wajar sesuai kebutuhan, tidak boros, dan tidak pamer harta.',
        '**Kelompok 3 — Nilai Sikap**: (7) **Berani**, berani menolak pelanggaran dan melaporkannya demi kebenaran; (8) **Peduli**, memperhatikan dan cepat membantu orang di sekitar; (9) **Adil**, tidak memihak dan memberi hak setiap orang secara sama.',
        '**7 Nilai Dasar ASN BerAKHLAK** (UU No. 20 Tahun 2023): **Berorientasi Pelayanan** (ramah, cepat, dan memberi jalan keluar), **Akuntabel** (jujur, disiplin, dan tidak menyalahgunakan jabatan), **Kompeten** (terus belajar dan bekerja sebaik mungkin), **Harmonis** (saling peduli dan menghargai perbedaan), **Loyal** (setia pada Pancasila, UUD 1945, NKRI, dan menjaga rahasia negara), **Adaptif** (cepat menyesuaikan diri dengan perubahan), dan **Kolaboratif** (bekerja sama antarbagian untuk tujuan bersama).',
        'Beda **Suap**, **Pemerasan**, dan **Gratifikasi**: **Suap** terjadi jika pemberi dan penerima sepakat tukar-menukar kepentingan di awal. **Pemerasan** terjadi jika pejabat memaksa atau mengancam agar diberi sesuatu. **Gratifikasi** adalah pemberian dalam bentuk apa pun tanpa janji di awal, dan penerima wajib melapor ke KPK paling lambat **30 hari kerja**.',
      ],
    },
    {
      type: 'comparison_table',
      title: '2. Perbandingan Hukum Korupsi: Suap, Gratifikasi, dan Pemerasan',
      headers: [
        'Dimensi Pembeda',
        'Penyuapan (Bribery)',
        'Gratifikasi (Gratification)',
        'Pemerasan Jabatan (Extortion)',
      ],
      rows: [
        [
          'Dasar Hukum (UU 31/1999 jo UU 20/2001)',
          'Pasal 5, 6, 11, 12 huruf a, b, c, d, Pasal 13',
          'Pasal 12B dan Pasal 12C',
          'Pasal 12 huruf e, f, dan g',
        ],
        [
          'Inisiatif Pemberian',
          'Dapat berasal dari pihak pemberi (swasta) maupun pihak penerima (ASN/pejabat).',
          'Inisiatif murni dari pihak ketiga (pemberi) sebagai tanda terima kasih/penghormatan.',
          'Inisiatif AKTIF dan memaksa datang dari pegawai negeri/pejabat yang menyalahgunakan kekuasaan.',
        ],
        [
          'Kesepakatan Awal (Meeting of Minds / Quid Pro Quo)',
          'ADA kesepakatan transaksional di muka (*quid pro quo*): "memberikan sesuatu agar berbuat/tidak berbuat sesuatu yang bertentangan dengan kewajibannya".',
          'TIDAK ADA kesepakatan transaksional di muka. Diberikan setelah urusan dinas selesai atau pada momen seremonial/personal.',
          'TIDAK ADA kesepakatan sukarela; pihak korban terpaksa menyerahkan uang/barang karena intimidasi atau ancaman hambatan birokrasi.',
        ],
        [
          'Status Pidana bagi Pemberi',
          'Pemberi dan penerima SAMA-SAMA dipidana (suap aktif dan suap pasif).',
          'Pemberi gratifikasi pada prinsipnya tidak dipidana dalam delik Pasal 12B; delik menyasar penerima yang tidak melapor.',
          'Pemberi berstatus sebagai KORBAN kejahatan pemerasan dan tidak dipidana.',
        ],
        [
          'Peluang Pengguguran Pidana',
          'TIDAK BISA gugur meskipun uang suap dikembalikan ke kas negara (Pasal 4 UU Tipikor).',
          'PIDANA GUGUR jika penerima melapor secara resmi ke KPK paling lambat 30 hari kerja sejak tanggal penerimaan (Pasal 12C ayat 2).',
          'TIDAK BISA gugur. Pelaku pemerasan tetap diancam pidana penjara seumur hidup atau 4–20 tahun.',
        ],
      ],
    },
    {
      type: 'timeline',
      title: '3. Sejarah Aturan & Lembaga Pemberantasan Korupsi di Indonesia',
      events: [
        {
          date: 'Tahun 1957–1967',
          title: 'Panitia Retooling Aparatur Negara (Paran) & Operasi Budhi',
          significance:
            'Dimulai oleh Jenderal A.H. Nasution lewat **Keppres No. 275/1957**. Pejabat negara wajib mengisi daftar harta kekayaan. Setelah itu, **Operasi Budhi (1963)** dijalankan untuk menyita harta hasil korupsi pada masa Orde Lama.',
        },
        {
          date: 'Tahun 1970–1977',
          title: 'Komisi Empat & Operasi Tertib (Opstib)',
          significance:
            'Presiden Soeharto membentuk **Komisi Empat** (Wilopo, I.J. Kasimo, Prof. Johannes, dan Anwar Tjokroaminoto) dengan penasihat Bung Hatta. Tugasnya memeriksa dugaan korupsi di **Pertamina** dan **Bulog**, lalu dilanjutkan dengan **Opstib** di bawah Laksamana Soedomo.',
        },
        {
          date: 'Tahun 1999',
          title: 'Ketetapan MPR No. XI/MPR/1998 & Lahirnya UU No. 28 dan UU No. 31 Tahun 1999',
          significance:
            'Pada masa Reformasi, terbit **UU No. 28 Tahun 1999** tentang pejabat negara yang bersih dari KKN. Aturan ini membentuk komisi pemeriksa kekayaan pejabat (**KPKPN**) yang memulai wajib lapor harta (**LHKPN**). Selain itu, terbit **UU No. 31 Tahun 1999** yang menetapkan **30 jenis perbuatan korupsi**.',
        },
        {
          date: 'Tahun 2001',
          title: 'Pengesahan UU No. 20 Tahun 2001 (Perubahan UU Tipikor)',
          significance:
            'Aturan ini menambah pasal tentang **gratifikasi** (**Pasal 12B** dan **12C**). Jika nilai gratifikasi **Rp10 juta ke atas**, penerima yang wajib membuktikan barang itu bukan suap (**pembuktian terbalik**). **Pasal 4** juga menegaskan bahwa mengembalikan uang negara **tidak menghapus hukuman pidana**.',
        },
        {
          date: '27 Desember 2002',
          title: 'Pembentukan Komisi Pemberantasan Korupsi (UU No. 30 Tahun 2002)',
          significance:
            '**KPK** resmi berdiri sebagai lembaga negara yang mandiri. KPK bertugas mendorong penegak hukum lain (**trigger mechanism**), menyelidiki, menyidik, dan menuntut kasus korupsi yang merugikan negara di atas **Rp1 miliar** atau melibatkan aparat hukum dan pejabat negara.',
        },
        {
          date: 'Tahun 2019–2023',
          title: 'Perubahan UU KPK (UU No. 19 Tahun 2019) & UU No. 20 Tahun 2023 (UU ASN Baru)',
          significance:
            '**UU No. 19/2019** mengubah status pegawai KPK menjadi ASN dan membentuk **Dewan Pengawas KPK**. Berikutnya, **UU No. 20/2023** memasukkan nilai integritas ke dalam nilai dasar ASN **BerAKHLAK** serta memakai **sistem merit** berbasis digital (penilaian prestasi dan kemampuan secara terbuka) untuk mencegah suap jabatan.',
        },
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Contoh Benturan Kepentingan & Cara Mengendalikan Gratifikasi',
      headers: ['Aspek / Situasi', 'Indikator Potensi Pelanggaran', 'Prosedur Mitigasi Etika Sesuai Regulasi'],
      rows: [
        [
          'Pengadaan Barang/Jasa (Pasal 12 huruf i UU Tipikor)',
          'Pejabat pengadaan/PPK memiliki hubungan afiliasi darah, perkawinan, atau kepemilikan saham pada perusahaan peserta lelang.',
          'Wajib mendeklarasikan benturan kepentingan secara tertulis dan mengundurkan diri (*recusal*) dari kepanitiaan tender.',
        ],
        [
          'Hadiah Pernikahan / Momen Personal Pejabat',
          'Pemberian karangan bunga, uang tunai, atau perhiasan bernilai lebih dari batas wajar (Rp1.000.000 per orang/rekanan berdasarkan Peraturan KPK No. 2/2019).',
          'Wajib dilaporkan ke Unit Pengendalian Gratifikasi (UPG) instansi atau aplikasi GOL (Gratifikasi Online) KPK maksimal 30 hari kerja.',
        ],
        [
          'Pemberian Terkait Kedinasan (Honor/Fasilitas Dobel)',
          'Menerima uang saku atau tiket transport dari pihak penyelenggara swasta padahal biaya perjalanan dinas sudah ditanggung APBN/APBD.',
          'Dilarang menerima pembiayaan ganda (*double funding*); kelebihan wajib ditolak atau disetorkan kembali ke kas negara.',
        ],
        [
          'Pintu Putar (Revolving Door Post-Public Employment)',
          'Mantan pejabat regulator yang baru pensiun langsung direkrut menjadi konsultan/direktur di perusahaan swasta yang pernah diawasinya.',
          'Pemberlakuan masa jeda (*cooling-off period*) minimal 1–2 tahun untuk mencegah kebocoran rahasia negara dan benturan kepentingan.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Ringkasan UU Anti-Korupsi & Kode Etik ASN (Tipikor, 9 Nilai KPK, & UU ASN 2023)',
      headers: [
        'Instrumen Hukum / Kerangka Etik',
        'Substansi & Klasifikasi Norma Utama',
        'Pasal Kunci, Sanksi & Implikasi Praktis bagi ASN',
      ],
      rows: [
        [
          'UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 (UU Tipikor)',
          'Mengatur 30 bentuk tindak pidana korupsi yang diringkas menjadi 7 klaster delik: (1) Kerugian keuangan negara (Pasal 2 & 3), (2) Suap-menyuap (Pasal 5, 6, 11, 12a–d, 13), (3) Penggelapan dalam jabatan (Pasal 8–10), (4) Pemerasan (Pasal 12e–g), (5) Perbuatan curang (Pasal 7 & 12h), (6) Benturan kepentingan dalam pengadaan (Pasal 12i), (7) Gratifikasi (Pasal 12B & 12C).',
          'Pasal 4 menegaskan pengembalian kerugian keuangan negara TIDAK menghapuskan dipidananya pelaku. Pembuktian terbalik terbatas berlaku bagi terdakwa penerima gratifikasi bernilai Rp10.000.000 atau lebih (Pasal 12B ayat 1 huruf a).',
        ],
        [
          '9 Nilai Integritas KPK (3 Klaster: JUMAT BERSEPEDA KK)',
          'Klaster Nilai Inti: Jujur, Tanggung Jawab, Disiplin. Klaster Etos Kerja: Mandiri, Kerja Keras, Sederhana. Klaster Sikap: Berani, Peduli, Adil.',
          'Menjadi tolok ukur perilaku anti-korupsi harian: menolak kecurangan/manipulasi laporan (Jujur), menolak gaya hidup mewah/hedonisme (Sederhana), berani melapor pelanggaran/whistleblowing (Berani), dan memberi layanan publik tanpa pilih kasih (Adil).',
        ],
        [
          'Pembeda Tegas Delik: Suap vs Gratifikasi vs Pemerasan',
          'Suap: ada kesepakatan transaksional awal (meeting of minds/quid pro quo) antara pemberi dan penerima. Gratifikasi: pemberian dalam arti luas tanpa kesepakatan awal namun berhubungan dengan jabatan. Pemerasan: pejabat memaksa/mengancam meminta sesuatu dengan menyalahgunakan kekuasaan.',
          'Pada Suap, pemberi & penerima sama-sama dipidana. Pada Pemerasan, pemberi berstatus KORBAN dan tidak dipidana. Pada Gratifikasi, ancaman pidana Pasal 12B GUGUR bila penerima melapor ke KPK paling lambat 30 hari kerja sejak diterima (Pasal 12C ayat 2).',
        ],
        [
          'UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara (UU ASN)',
          'Menggantikan UU No. 5/2014. Menyatukan PNS & PPPK dalam manajemen berbasis Sistem Merit, menetapkan Core Values BerAKHLAK (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif), serta kewajiban menjaga netralitas politik dan rahasia jabatan.',
          'Pasal 24 mewajibkan ASN setia pada Pancasila, UUD NRI 1945, NKRI, dan pemerintahan sah, menaati kode etik/perilaku, serta bersedia ditempatkan di seluruh wilayah NKRI. Pelanggaran netralitas atau penyalahgunaan wewenang berujung sanksi disiplin hingga pemberhentian.',
        ],
        [
          'UU No. 28 Tahun 1999 & PP No. 94 Tahun 2021 (Disiplin PNS)',
          'UU No. 28/1999 menetapkan Asas Umum Pemerintahan yang Baik (AUPB) dan kewajiban LHKPN bagi penyelenggara negara bebas KKN. PP No. 94/2021 membagi hukuman disiplin PNS menjadi Ringan (teguran lisan/tertulis/pernyataan tidak puas), Sedang (potong tukin 25% selama 6/9/12 bulan), dan Berat (penurunan/pembebasan jabatan 12 bulan hingga pemberhentian).',
          'Jebakan PP 94/2021: Tidak masuk kerja tanpa alasan sah selama 3 hari = teguran lisan; 4–6 hari = teguran tertulis; 7–10 hari = pernyataan tidak puas; 11–20 hari = hukuman sedang; 28 hari kumulatif dalam 1 tahun atau 10 hari kerja berturut-turut = pemberhentian dengan hormat tidak atas permintaan sendiri.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '6. Daftar Undang-Undang & Aturan Langganan TWK',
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
      id: 'TWK-02-MD-01',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: '9 Nilai Integritas KPK - Klasterisasi',
      stem: 'Komisi Pemberantasan Korupsi (KPK) mengelompokkan 9 nilai integritas anti-korupsi ke dalam tiga klaster utama: Nilai Inti, Nilai Etos Kerja, dan Nilai Sikap. Nilai-nilai integritas yang seluruhnya termasuk ke dalam kelompok "Nilai Inti" adalah ....',
      options: [
        {
          key: 'A',
          text: 'Jujur, Disiplin, dan Tanggung Jawab',
          optionAnalysis:
            'Benar. Tiga nilai yang membentuk fondasi moral terdalam individu dalam klaster "Nilai Inti" adalah Jujur, Tanggung Jawab, dan Disiplin.',
        },
        {
          key: 'B',
          text: 'Kerja Keras, Mandiri, dan Sederhana',
          optionAnalysis:
            'Salah. Kerja Keras, Mandiri, dan Sederhana merupakan kelompok "Nilai Etos Kerja".',
        },
        {
          key: 'C',
          text: 'Berani, Peduli, dan Adil',
          optionAnalysis:
            'Salah. Berani, Peduli, dan Adil merupakan kelompok "Nilai Sikap" terhadap lingkungan luar dan masyarakat.',
        },
        {
          key: 'D',
          text: 'Jujur, Mandiri, dan Adil',
          optionAnalysis:
            'Salah. Mandiri termasuk Nilai Etos Kerja, sedangkan Adil termasuk Nilai Sikap.',
        },
        {
          key: 'E',
          text: 'Disiplin, Kerja Keras, dan Berani',
          optionAnalysis:
            'Salah. Kerja Keras adalah Nilai Etos Kerja dan Berani adalah Nilai Sikap.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'KPK membagi 9 Nilai Integritas ke dalam 3 klaster strategis:\n1. **Nilai Inti**: Jujur, Tanggung Jawab, Disiplin.\n2. **Nilai Etos Kerja**: Mandiri, Kerja Keras, Sederhana.\n3. **Nilai Sikap**: Berani, Peduli, Adil.\nKetiga klaster ini dirangkum dalam jembatan keledai edukasi KPK: *"Jumat Bersepeda KK"* (Jujur, Mandiri, Tanggung Jawab, Berani, Sederhana, Peduli, Disiplin, Adil, Kerja Keras).',
        trapWarning:
          'Jangan tertukar antara Nilai Inti (karakter dasar diri) dengan Nilai Sikap (interaksi sosial: berani, peduli, adil).',
      },
    },
    {
      id: 'TWK-02-MD-02',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Batas Waktu Pelaporan Gratifikasi (Pasal 12C UU 20/2001)',
      stem: 'Seorang pejabat pembuat komitmen (PPK) menerima bingkisan laptop dan ponsel pintar dari pihak swasta rekanan pemenang tender pengadaan barang. Berdasarkan Pasal 12C Undang-Undang Nomor 20 Tahun 2001, ancaman pidana gratifikasi menjadi tidak berlaku apabila pejabat tersebut melaporkan penerimaan tersebut kepada Komisi Pemberantasan Korupsi (KPK) dalam jangka waktu paling lambat ....',
      options: [
        {
          key: 'A',
          text: '7 hari kalender sejak tanggal penerimaan gratifikasi',
          optionAnalysis:
            'Salah. Batas 7 hari biasanya terkait pelaporan internal ke Unit Pengendalian Gratifikasi (UPG) di beberapa instansi, bukan batas yuridis gugurnya pidana di UU Tipikor.',
        },
        {
          key: 'B',
          text: '14 hari kerja sejak tanggal penyerahan barang',
          optionAnalysis:
            'Salah. Angka 14 hari tidak tercantum dalam klausul Pasal 12C UU Tipikor.',
        },
        {
          key: 'C',
          text: '30 hari kerja sejak tanggal penerimaan gratifikasi',
          optionAnalysis:
            'Benar. Pasal 12C ayat (2) UU No. 20 Tahun 2001 secara tegas menetapkan batas waktu penyampaian laporan ke KPK adalah paling lambat 30 hari kerja terhitung sejak tanggal gratifikasi diterima.',
        },
        {
          key: 'D',
          text: '30 hari kalender sejak akhir tahun anggaran berjalan',
          optionAnalysis:
            'Salah. Ketentuan perundang-undangan menggunakan satuan "hari kerja", bukan "hari kalender", dan dihitung sejak tanggal penerimaan, bukan akhir tahun anggaran.',
        },
        {
          key: 'E',
          text: '60 hari kerja setelah dilakukan audit oleh inspektorat daerah',
          optionAnalysis:
            'Salah. Pelaporan gratifikasi tidak bergantung pada jadwal audit APIP/Inspektorat.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Berdasarkan **Pasal 12C ayat (1) dan (2) UU No. 31 Tahun 1999 jo UU No. 20 Tahun 2001**: Ketentuan pidana gratifikasi dalam Pasal 12B ayat (1) tidak berlaku jika penerima melaporkan gratifikasi yang diterimanya kepada KPK. Penyampaian laporan tersebut wajib dilakukan paling lambat **30 (tiga puluh) hari kerja** terhitung sejak tanggal gratifikasi diterima. Selanjutnya, KPK dalam waktu 30 hari kerja menetapkan status barang gratifikasi tersebut menjadi milik negara atau milik penerima.',
      },
    },
    {
      id: 'TWK-02-MD-03',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Elemen Delik Suap vs Gratifikasi',
      stem: 'Unsur yuridis paling mendasar yang membedakan tindak pidana penyuapan (bribery) dengan gratifikasi (gratification) dalam Undang-Undang Tindak Pidana Korupsi adalah ....',
      options: [
        {
          key: 'A',
          text: 'Adanya kesepakatan transaksional di muka (meeting of minds / quid pro quo) untuk berbuat atau tidak berbuat sesuatu yang bertentangan dengan kewajiban',
          optionAnalysis:
            'Benar. Pada penyuapan selalu terdapat kesepakatan timbal balik (*quid pro quo*) sebelum atau saat tindakan jabatan dilakukan, sedangkan gratifikasi tidak ada kesepakatan di muka.',
        },
        {
          key: 'B',
          text: 'Bentuk objek yang diberikan, di mana suap hanya berupa uang sedangkan gratifikasi berupa barang dan fasilitas',
          optionAnalysis:
            'Salah. Objek suap dan gratifikasi sama-sama mencakup uang, barang, diskon, tiket perjalanan, fasilitas penginapan, dan fasilitas lainnya (makna pemberian dalam arti luas).',
        },
        {
          key: 'C',
          text: 'Besaran nominal yang diberikan, di mana suap bernilai di atas Rp10 juta sedangkan gratifikasi di bawah Rp10 juta',
          optionAnalysis:
            'Salah. Angka Rp10 juta adalah ambang batas beban pembuktian terbalik pada Pasal 12B ayat (1), bukan batas pembeda suap dan gratifikasi.',
        },
        {
          key: 'D',
          text: 'Status kelembagaan penerima, di mana suap hanya menyasar menteri sedangkan gratifikasi menyasar staf ASN pelaksana',
          optionAnalysis:
            'Salah. Kedua delik sama-sama mengikat pegawai negeri dan penyelenggara negara di semua tingkatan pangkat dan jabatan.',
        },
        {
          key: 'E',
          text: 'Lokasi penyerahan dana yang dilakukan di dalam kantor atau di luar lingkungan dinas',
          optionAnalysis:
            'Salah. Tempat terjadinya tindak pidana (*locus delicti*) tidak mempengaruhi unsur pembeda delik suap dan gratifikasi.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Pembeda utama suap dan gratifikasi terletak pada **kesepakatan di awal (transaksionalitas / *quid pro quo*)**:\n- **Suap**: Terjadi pertemuan kehendak (*meeting of minds*) antara pemberi dan penerima; uang diserahkan agar pegawai negeri melakukan atau tidak melakukan sesuatu yang menjadi kewajiban jabatannya.\n- **Gratifikasi**: Pemberian dalam arti luas yang tidak disertai kesepakatan transaksional sebelumnya; diberikan karena hubungan jabatan (*tanda terima kasih* pasca-layanan atau momen hari raya), yang dapat memicu benih benturan kepentingan (*tanam budi*).',
      },
    },
    {
      id: 'TWK-02-MD-04',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Delik Pemerasan oleh Pegawai Negeri (Pasal 12 huruf e)',
      stem: 'Seorang petugas pelayanan publik mengancam tidak akan memproses penerbitan izin usaha seorang pelaku UMKM kecuali jika pelaku usaha tersebut membayarkan sejumlah uang tunai tidak resmi sebesar Rp2.000.000 kepadanya. Tindakan oknum petugas tersebut memenuhi unsur tindak pidana korupsi kategori ....',
      options: [
        {
          key: 'A',
          text: 'Gratifikasi kedinasan yang belum dilaporkan ke KPK',
          optionAnalysis:
            'Salah. Gratifikasi tidak mengandung unsur paksaan atau ancaman dari pihak pejabat penerima.',
        },
        {
          key: 'B',
          text: 'Pemerasan dalam jabatan (extortion) sebagaimana diatur dalam Pasal 12 huruf e UU Tipikor',
          optionAnalysis:
            'Benar. Unsur pegawai negeri yang dengan maksud menguntungkan diri sendiri secara melawan hukum menyalahgunakan kekuasaannya memaksa seseorang memberikan sesuatu merupakan delik pemerasan.',
        },
        {
          key: 'C',
          text: 'Penyuapan pasif karena petugas menerima pembayaran dari warga masyarakat',
          optionAnalysis:
            'Salah. Pada suap pasif tidak ada paksaan/intimidasi, melainkan penerimaan atas kesepakatan sukarela.',
        },
        {
          key: 'D',
          text: 'Penggelapan dalam jabatan karena petugas memakai uang pelayanan masyarakat',
          optionAnalysis:
            'Salah. Penggelapan dalam jabatan (Pasal 8) berkaitan dengan menggelapkan uang atau surat berharga yang ada dalam penguasaannya karena jabatan.',
        },
        {
          key: 'E',
          text: 'Perbuatan curang pengadaan barang dan jasa pemerintah',
          optionAnalysis:
            'Salah. Perbuatan curang (Pasal 7) berkaitan dengan pemborong, pengawas, atau rekanan pengadaan fisik/konstruksi.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          '**Pasal 12 huruf e UU No. 31 Tahun 1999 jo UU No. 20 Tahun 2001** merumuskan tindak pidana pemerasan dalam jabatan: *"Pegawai negeri atau penyelenggara negara yang dengan maksud menguntungkan diri sendiri atau orang lain secara melawan hukum, atau dengan menyalahgunakan kekuasaannya memaksa seseorang memberikan sesuatu, membayar, atau menerima pembayaran dengan potongan, atau untuk mengerjakan sesuatu bagi dirinya sendiri."* Inisiatif aktif dan penyalahgunaan wewenang untuk menekan masyarakat adalah delik pemerasan.',
      },
    },
    {
      id: 'TWK-02-MD-05',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'UU ASN No. 20 Tahun 2023 & Core Values Akuntabel',
      stem: 'Undang-Undang Nomor 20 Tahun 2023 tentang Aparatur Sipil Negara secara yuridis mewajibkan seluruh ASN menginternalisasi nilai dasar "BerAKHLAK". Nilai dasar "Akuntabel" dalam undang-undang tersebut dijabarkan melalui panduan perilaku ....',
      options: [
        {
          key: 'A',
          text: 'Melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, dan berintegritas tinggi serta tidak menyalahgunakan kewenangan jabatan',
          optionAnalysis:
            'Benar. Ini merupakan rumusan harfiah panduan perilaku nilai Akuntabel dalam core values ASN.',
        },
        {
          key: 'B',
          text: 'Memberikan pelayanan yang prima dan ramah kepada seluruh lapisan masyarakat tanpa memandang status sosial',
          optionAnalysis:
            'Salah. Ini adalah panduan perilaku untuk nilai "Berorientasi Pelayanan".',
        },
        {
          key: 'C',
          text: 'Meningkatkan kompetensi diri untuk menjawab tantangan zaman yang selalu berubah serta membantu orang lain belajar',
          optionAnalysis:
            'Salah. Ini adalah panduan perilaku untuk nilai "Kompeten".',
        },
        {
          key: 'D',
          text: 'Menghargai setiap orang apa pun latar belakangnya serta suka menolong orang lain',
          optionAnalysis:
            'Salah. Ini adalah panduan perilaku untuk nilai "Harmonis".',
        },
        {
          key: 'E',
          text: 'Memegang teguh ideologi Pancasila dan setia kepada Negara Kesatuan Republik Indonesia',
          optionAnalysis:
            'Salah. Ini adalah panduan perilaku untuk nilai "Loyal".',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Dalam panduan Core Values ASN BerAKHLAK (ditegaskan dalam UU No. 20 Tahun 2023 dan SE MenPANRB No. 20 Tahun 2021), panduan perilaku **Akuntabel** terdiri atas:\n1. Melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, dan berintegritas tinggi.\n2. Menggunakan kekayaan dan barang milik negara secara bertanggung jawab, efektif, dan efisien.\n3. Tidak menyalahgunakan kewenangan jabatan.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TWK-02-HOTS-01',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Gratifikasi Pernikahan & Batas Kewajaran KPK',
      stem: 'Seorang pejabat pimpinan tinggi pratama menyelenggarakan resepsi pernikahan putrinya. Di antara para undangan, beberapa pimpinan perusahaan kontraktor yang sedang mengerjakan proyek pembangunan gedung kantor di instansi pejabat tersebut hadir dan memberikan amplop berisi uang tunai masing-masing senilai Rp25.000.000 serta perhiasan emas. Berdasarkan Peraturan KPK No. 2 Tahun 2019 tentang Pelaporan Gratifikasi dan ketentuan UU Tipikor, tindakan paling tepat yang wajib diambil oleh pejabat tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menerima amplop tersebut karena diberikan pada acara adat keluarga yang sah, lalu menyimpannya sebagai tabungan keluarga mempelai',
          optionAnalysis:
            'Salah. Meskipun terjadi pada hajatan keluarga, pemberian bernilai fantastis dari rekanan dinas terkait langsung dengan jabatan dan melebihi batas kewajaran, sehingga berstatus gratifikasi terlarang.',
        },
        {
          key: 'B',
          text: 'Melaporkan seluruh penerimaan uang tunai dan perhiasan tersebut kepada KPK atau Unit Pengendalian Gratifikasi (UPG) instansi dalam waktu paling lambat 30 hari kerja',
          optionAnalysis:
            'Benar. Pemberian hadiah pernikahan dari pihak yang memiliki hubungan kerja/kedinasan yang melampaui batas kewajaran (Rp1.000.000 per pihak menurut regulasi KPK) wajib dilaporkan ke KPK/UPG maksimal 30 hari kerja untuk ditetapkan status kepemilikannya.',
        },
        {
          key: 'C',
          text: 'Membagikan uang tunai tersebut secara langsung kepada warga fakir miskin di sekitar kantor agar bernilai sedekah dan tidak dinilai korupsi',
          optionAnalysis:
            'Salah. Menyalurkan gratifikasi secara mandiri tanpa penetapan status dari KPK tidak menghapus sifat melawan hukum dan berpotensi dianggap menikmati/menguasai barang haram.',
        },
        {
          key: 'D',
          text: 'Mengembalikan sebagian uang kepada kontraktor dan mempertahankan sisanya sebesar batas penghasilan tidak kena pajak (PTKP)',
          optionAnalysis:
            'Salah. PTKP adalah istilah perpajakan dan tidak ada hubungannya dengan batas kepemilikan hadiah gratifikasi kedinasan.',
        },
        {
          key: 'E',
          text: 'Menolak secara terbuka di pelaminan dan memviralkannya ke media sosial untuk membuktikan bahwa dirinya adalah pejabat berintegritas tinggi',
          optionAnalysis:
            'Salah. Sikap mempermalukan tamu di depan umum melanggar etika kesantunan dan bukan prosedur formal pengendalian gratifikasi yang diatur oleh KPK.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan **Peraturan KPK Nomor 2 Tahun 2019 tentang Pelaporan Gratifikasi**, hadiah atau sumbangan dalam acara pernikahan/keagamaan/adat yang berasal dari pihak yang memiliki hubungan kedinasan, rekanan, atau bawahan dibatasi nilai kewajarannya maksimal **Rp1.000.000,00 (satu juta rupiah)** per pemberi dalam satu acara. Apabila nilainya melebihi batas tersebut, penerima **wajib melaporkannya kepada KPK secara langsung atau melalui Unit Pengendalian Gratifikasi (UPG)** dalam waktu **paling lambat 30 hari kerja** sejak tanggal penerimaan (Pasal 12C UU No. 20/2001) agar KPK memverifikasi dan menetapkan apakah barang/uang tersebut menjadi milik negara atau milik penerima.',
        trapWarning:
          'Jangan berasumsi bahwa acara personal/keluarga otomatis membebaskan pejabat dari delik gratifikasi jika pihak pemberi memiliki relasi kerja kedinasan.',
      },
    },
    {
      id: 'TWK-02-HOTS-02',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pembedaan Kasus Pemerasan vs Suap',
      stem: 'Seorang pengusaha logistik telah memenuhi seluruh persyaratan dokumen untuk mengajukan perpanjangan izin operasional armadanya di kantor dinas perhubungan. Namun, berkas izin tersebut sengaja tidak ditandatangani selama dua bulan oleh kepala seksi perizinan dengan alasan "sistem sedang lambat", seraya menyampaikan bahwa berkas baru dapat selesai dalam waktu 24 jam jika pengusaha menyetorkan dana administrasi khusus sebesar Rp10.000.000 di luar ketentuan retribusi resmi daerah. Pengusaha tersebut akhirnya mentransfer dana tersebut karena armada truknya terancam tidak dapat beroperasi dan merugi miliaran rupiah. Dalam analisis hukum pidana korupsi, kualifikasi perbuatan dan status para pihak adalah ....',
      options: [
        {
          key: 'A',
          text: 'Kepala seksi dan pengusaha sama-sama melakukan tindak pidana penyuapan aktif dan pasif karena terjadi transaksi penyerahan uang',
          optionAnalysis:
            'Salah (pengecoh umum). Pengusaha menyerahkan uang di bawah tekanan hambatan birokrasi yang disengaja (paksaan jabatan), bukan atas kesepakatan sukarela untuk mendapatkan keuntungan ilegal.',
        },
        {
          key: 'B',
          text: 'Kepala seksi melakukan pemerasan jabatan (Pasal 12 huruf e UU Tipikor), sedangkan pengusaha berstatus sebagai korban kejahatan pemerasan',
          optionAnalysis:
            'Benar. Petugas menyalahgunakan wewenang secara sewenang-wenang menahan hak warga masyarakat untuk memeras uang. Korban yang terpaksa membayar demi mendapatkan hak sahnya tidak dipidana suap.',
        },
        {
          key: 'C',
          text: 'Kepala seksi menerima gratifikasi, sedangkan pengusaha dinyatakan bersalah karena memberi gratifikasi terlarang',
          optionAnalysis:
            'Salah. Kasus ini bukan gratifikasi karena ada paksaan/intimidasi aktif dari pejabat publik.',
        },
        {
          key: 'D',
          text: 'Kepala seksi melakukan perbuatan curang (Pasal 7), sedangkan pengusaha dikenai sanksi pelanggaran administrasi perizinan',
          optionAnalysis:
            'Salah. Pasal 7 mengatur kecurangan fisik/konstruksi rekanan pemborong, bukan pungutan liar perizinan.',
        },
        {
          key: 'E',
          text: 'Perbuatan tersebut bukan ranah hukum pidana melainkan sengketa tata usaha negara yang harus diselesaikan di PTUN',
          optionAnalysis:
            'Salah. Meminta uang secara melawan hukum dengan menyalahgunakan jabatan adalah tindak pidana korupsi pemerasan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Dalam praktik hukum pidana, kunci membedakan **Suap (Pasal 5)** dan **Pemerasan (Pasal 12 huruf e)** adalah posisi kehendak pihak pemberi:\n- Jika pemberi secara aktif dan sukarela menyuap pejabat agar memperoleh izin yang sebenarnya **tidak layak/ilegal** atau melompati antrean secara tidak adil, maka perbuatan tersebut adalah **Suap** (keduanya dipidana).\n- Jika pengusaha telah memenuhi seluruh syarat legal (berhak mendapatkan izin), namun pejabat **sengaja mempersulit/menahan berkas** guna memaksa penyerahan uang, maka perbuatan pejabat tersebut memenuhi unsur **Pemerasan Jabatan** (*extortion*). Pihak pengusaha berkedudukan sebagai **korban kejahatan**, bukan penyuap.',
      },
    },
    {
      id: 'TWK-02-HOTS-03',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Benturan Kepentingan dalam Pengadaan (Pasal 12 huruf i)',
      stem: 'Dalam proyek pengadaan sistem informasi laboratorium di dinas kesehatan, seorang Pejabat Pembuat Komitmen (PPK) secara diam-diam memasukkan perusahaan rintisan teknologi milik adik kandungnya sebagai salah satu peserta lelang dengan menggunakan nama orang lain (nominee). Meskipun harga penawaran perusahaan tersebut setara dengan harga pasar dan spesifikasi barang sesuai kontrak, tindakan PPK tersebut tetap dikategorikan sebagai tindak pidana korupsi karena melanggar ketentuan ....',
      options: [
        {
          key: 'A',
          text: 'Kerugian keuangan negara murni (Pasal 2), karena seluruh tender dengan pihak keluarga otomatis menimbulkan kerugian finansial kas daerah',
          optionAnalysis:
            'Salah. Pasal 2 mensyaratkan adanya kerugian nyata/pasti pada keuangan negara, sedangkan di sini harga penawaran sesuai harga pasar.',
        },
        {
          key: 'B',
          text: 'Benturan kepentingan dalam pengadaan (Pasal 12 huruf i UU Tipikor), yaitu turut serta langsung maupun tidak langsung dalam pemborongan/pengadaan yang ditugaskan untuk diaturnya',
          optionAnalysis:
            'Benar. Pasal 12 huruf i UU No. 31/1999 jo UU No. 20/2001 memidanakan pegawai negeri yang sengaja turut serta dalam pengadaan yang menjadi tugasnya untuk mengurus atau mengawasinya, tanpa perlu membuktikan kerugian negara.',
        },
        {
          key: 'C',
          text: 'Penggelapan dalam jabatan (Pasal 8), karena mengalihkan aset perangkat lunak laboratorium kepada keluarga',
          optionAnalysis:
            'Salah. Pasal 8 berkaitan dengan menggelapkan uang atau surat berharga dinas.',
        },
        {
          key: 'D',
          text: 'Pemberian gratifikasi kepada pihak ketiga yang tidak berhak menerima pekerjaan pemerintah',
          optionAnalysis:
            'Salah. Kasus ini mengenai kepemilikan tersembunyi dalam proyek pengadaan publik (conflict of interest), bukan delik gratifikasi.',
        },
        {
          key: 'E',
          text: 'Pemerasan terhadap penyedia jasa lainnya agar mundur dari kepesertaan tender',
          optionAnalysis:
            'Salah. Tidak ada unsur pemaksaan/pemerasan terhadap penyedia lain yang diceritakan dalam kasus.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan **Pasal 12 huruf i UU No. 31 Tahun 1999 jo UU No. 20 Tahun 2001**, pegawai negeri atau penyelenggara negara dipidana apabila: *"baik langsung maupun tidak langsung dengan sengaja turut serta dalam pemborongan, pengadaan, atau persewaan, yang pada saat dilakukan perbuatan, untuk seluruh atau sebagian ditugaskan untuk mengurus atau mengawasinya."*\nDelik ini merupakan delik formil mengenai **Benturan Kepentingan (Conflict of Interest)**. Pelanggaran terjadi seketika saat pejabat ikut serta dalam bisnis pengadaan yang ia kelola/awasi, terlepas dari apakah ada kerugian keuangan negara atau apakah barang yang dipasok berkualitas baik.',
      },
    },
    {
      id: 'TWK-02-HOTS-04',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Nilai Berani & Dilema Perintah Atasan Ilegal',
      stem: 'Seorang bendahara pengeluaran pembantu yang baru diangkat sebagai CPNS diperintahkan oleh kepala dinasnya untuk menandatangani bukti kuitansi pertanggungjawaban Surat Perintah Perjalanan Dinas (SPPD) fiktif bernilai puluhan juta rupiah. Kepala dinas mengancam bahwa jika menolak menandatangani, penilaian kinerja CPNS-nya akan diberi nilai buruk sehingga dapat menggagalkan pengangkatannya menjadi PNS penuh. Ditinjau dari 9 nilai integritas KPK dan etika profesi ASN, sikap yang paling mencerminkan integritas tinggi adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menandatangani kuitansi tersebut demi menyelamatkan status CPNS-nya, namun menyisihkan sebagian dana cadangan untuk berjaga-jaga jika ada pemeriksaan BPK',
          optionAnalysis:
            'Salah. Turut serta menandatangani dokumen pertanggungjawaban fiktif menjadikannya pelaku tindak pidana korupsi pemalsuan buku (Pasal 9 UU Tipikor).',
        },
        {
          key: 'B',
          text: 'Menolak secara tegas menandatangani dokumen fiktif tersebut dan segera melaporkan intimidasi serta indikasi penyelewengan dana melalui Saluran Pengaduan Internal (Whistleblowing System / WBS) Inspektorat',
          optionAnalysis:
            'Benar. Menolak perintah yang bertentangan dengan hukum mencerminkan nilai integritas "Berani" dan "Jujur". Perlindungan bagi pelapor diatur dalam sistem whistleblowing.',
        },
        {
          key: 'C',
          text: 'Mengundurkan diri secara sepihak dari status CPNS karena lingkungan kerja instansi sudah tidak sehat dan sarat korupsi',
          optionAnalysis:
            'Salah. Mengundurkan diri adalah sikap lari dari tanggung jawab dan membiarkan kejahatan terus berlangsung.',
        },
        {
          key: 'D',
          text: 'Menandatangani dokumen tersebut sambil merekam pembicaraan secara rahasia untuk diunggah ke media sosial agar menjadi viral',
          optionAnalysis:
            'Salah. Ikut menandatangani tetap menjadikannya pelaku tindak pidana, dan membocorkan rahasia dinas ke media sosial melanggar kode etik ASN.',
        },
        {
          key: 'E',
          text: 'Meminta uang bagian dari pencairan SPPD fiktif tersebut sebagai kompensasi risiko ancaman pemecatan',
          optionAnalysis:
            'Salah. Perilaku ini merupakan bentuk korupsi murni dan melanggar seluruh nilai integritas.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan UU No. 20 Tahun 2023 tentang ASN dan UU Tipikor, ASN tidak berkewajiban mematuhi perintah atasan yang nyata-nyata melanggar peraturan perundang-undangan. Menolak perintah ilegal tersebut mengimplementasikan nilai integritas KPK klaster sikap, yaitu **"Berani"** (berani menolak gratifikasi/tekanan kejahatan) serta nilai inti **"Jujur"** dan **"Tanggung Jawab"**. Pelaporan melalui **Whistleblowing System (WBS)** Inspektorat/APIP menjamin perlindungan kerahasiaan identitas saksi dan pelapor sesuai amanat UU No. 31 Tahun 2014.',
        trapWarning:
          'Loyalitas ASN (core values Loyal) berorientasi kepada Pancasila, UUD 1945, NKRI, dan hukum yang berlaku—bukan loyalitas buta kepada perintah atasan yang melawan hukum.',
      },
    },
    {
      id: 'TWK-02-HOTS-05',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Gratifikasi Kedinasan vs Gratifikasi Dianggap Suap',
      stem: 'Setelah seluruh rangkaian proyek audit keuangan daerah selesai dan laporan hasil pemeriksaan (LHP) diterbitkan dengan opini Wajar Tanpa Pengecualian (WTP), pimpinan instansi auditee menyerahkan voucer belanja barang mewah dan tiket wisata luar negeri kepada tim ketua auditor sebagai "ucapan terima kasih atas kerja keras selama dua bulan". Ketua auditor menerima voucer tersebut dengan alasan proyek audit telah selesai sehingga tidak ada lagi keputusan audit yang dapat dipengaruhi. Analisis yang paling tepat terhadap tindakan auditor tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Tindakan tersebut sah dan etis karena diberikan pasca-tugas dan tidak ada kesepakatan rahasia yang melanggar hukum selama proses audit',
          optionAnalysis:
            'Salah. Gratifikasi tidak memerlukan kesepakatan di muka; pemberian fasilitas pasca-audit tetap dilarang keras karena terkait erat dengan jabatan.',
        },
        {
          key: 'B',
          text: 'Merupakan gratifikasi yang dianggap suap berdasarkan Pasal 12B UU No. 20 Tahun 2001 karena berhubungan dengan jabatan dan berlawanan dengan kewajibannya',
          optionAnalysis:
            'Benar. Pasal 12B menegaskan bahwa setiap gratifikasi kepada pegawai negeri/penyelenggara negara dianggap suap apabila berhubungan dengan jabatannya dan yang berlawanan dengan kewajiban atau tugasnya.',
        },
        {
          key: 'C',
          text: 'Tindakan tersebut hanya merupakan pelanggaran kode etik ringan yang cukup diselesaikan dengan permintaan maaf di hadapan majelis kode etik instansi',
          optionAnalysis:
            'Salah. Gratifikasi bernilai fantastis (tiket wisata luar negeri dan barang mewah) yang dianggap suap adalah tindak pidana korupsi dengan ancaman penjara seumur hidup atau 4–20 tahun.',
        },
        {
          key: 'D',
          text: 'Termasuk dalam kategori pemerasan pasif karena pimpinan instansi auditee terpaksa menyediakan tiket wisata',
          optionAnalysis:
            'Salah. Dalam narasi tidak ada istilah "pemerasan pasif", dan inisiatif ucapan terima kasih datang dari pihak auditee.',
        },
        {
          key: 'E',
          text: 'Merupakan hak retribusi resmi auditor yang dilindungi oleh undang-undang keuangan negara',
          optionAnalysis:
            'Salah. Auditor negara dilarang keras menerima imbalan dalam bentuk apa pun di luar honor resmi APBN/APBD.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          '**Pasal 12B ayat (1) UU No. 31 Tahun 1999 jo UU No. 20 Tahun 2001** menyatakan: *"Setiap gratifikasi kepada pegawai negeri atau penyelenggara negara dianggap pemberian suap, apabila berhubungan dengan jabatannya dan yang berlawanan dengan kewajiban atau tugasnya."*\nMeskipun pemeriksaan telah selesai dan tidak ada *deal* di awal, menerima hadiah dari pihak yang diaudit merusak independensi profesi, mencemari integritas, dan berpotensi menjadi "investasi suap" untuk pemeriksaan tahun anggaran berikutnya. Oleh karena itu, perbuatan tersebut memenuhi delik gratifikasi yang dianggap suap.',
      },
    },
    {
      id: 'TWK-02-HOTS-06',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Penggelapan dalam Jabatan (Pasal 8 UU Tipikor)',
      stem: 'Seorang bendahara dinas pendidikan mengambil uang kas tunai operasional sekolah sebesar Rp150.000.000 dari brankas kantor tanpa izin untuk diputar dalam instrumen trading saham jangka pendek. Satu bulan kemudian, setelah memperoleh keuntungan dari pasar modal, ia mengembalikan seluruh pokok uang Rp150.000.000 tersebut ke dalam brankas sebelum audit tahunan internal dilakukan, sehingga kas daerah tidak mencatatkan selisih minus. Berdasarkan Undang-Undang Pemberantasan Tindak Pidana Korupsi, perbuatan bendahara tersebut ....',
      options: [
        {
          key: 'A',
          text: 'Bukan merupakan tindak pidana korupsi karena tidak ada kerugian keuangan negara yang nyata dan pasti setelah uang dikembalikan utuh',
          optionAnalysis:
            'Salah. Penggelapan dalam jabatan adalah delik formil; perbuatan menguasai/menggunakan uang dinas untuk kepentingan pribadi telah melanggar Pasal 8 secara sempurna.',
        },
        {
          key: 'B',
          text: 'Tetap merupakan tindak pidana korupsi penggelapan dalam jabatan (Pasal 8 UU Tipikor) karena pegawai negeri secara melawan hukum menggelapkan uang yang dikuasai karena jabatannya',
          optionAnalysis:
            'Benar. Pasal 8 mengkriminalisasi pegawai negeri yang menggelapkan uang atau membiarkan uang tersebut diambil/digunakan orang lain. Pengembalian uang tidak menghapuskan sifat pidananya.',
        },
        {
          key: 'C',
          text: 'Hanya merupakan pelanggaran administrasi perbankan internal instansi karena keuntungan saham menjadi hak pribadi bendahara',
          optionAnalysis:
            'Salah. Memakai uang kas negara tanpa wewenang adalah tindak pidana korupsi, bukan sekadar pelanggaran administrasi.',
        },
        {
          key: 'D',
          text: 'Dapat dibenarkan secara hukum apabila sebagian dividen/keuntungan disumbangkan ke panti asuhan',
          optionAnalysis:
            'Salah. Motif amal tidak menghapus delik pidana penggelapan uang negara.',
        },
        {
          key: 'E',
          text: 'Tergolong sebagai tindak pidana perbuatan curang pengadaan barang dan jasa',
          optionAnalysis:
            'Salah. Kasus ini mengenai penyalahgunaan uang kas dinas dalam penguasaan bendahara, bukan pengadaan barang.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan **Pasal 8 UU No. 31 Tahun 1999 jo UU No. 20 Tahun 2001**, dipidana dengan pidana penjara paling singkat 3 tahun dan paling lama 15 tahun pegawai negeri atau orang selain pegawai negeri yang ditugaskan menjalankan suatu jabatan umum secara terus menerus atau untuk sementara waktu, yang dengan sengaja **menggelapkan uang atau surat berharga yang disimpan karena jabatannya**, atau membiarkan uang atau surat berharga tersebut diambil atau digelapkan oleh orang lain.\nDelik ini terjadi seketika saat uang kas kantor diambil keluar dari peruntukan resminya. Meskipun uang pokok telah dikembalikan utuh sebelum audit, sesuai **Pasal 4 UU Tipikor**, pengembalian kerugian keuangan negara tidak menghapuskan pidana pelaku, melainkan hanya dapat dipertimbangkan sebagai hal yang meringankan dalam penjatuhan hukuman oleh hakim.',
      },
    },
    {
      id: 'TWK-02-HOTS-07',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Perbuatan Curang (Fraud) Rekanan & Pengawas (Pasal 7)',
      stem: 'Dalam pembangunan jembatan penghubung antardesa yang dibiayai dana APBN, kontraktor pelaksana sengaja mengurangi diameter besi tulangan dan mutu beton dari standar K-350 menjadi K-200 demi meraup keuntungan berlebih. Pejabat pengawas konstruksi dari dinas teknis mengetahui kejanggalan tersebut namun membiarkannya dan menandatangani berita acara serah terima pekerjaan (BAST) 100% setelah diajak makan malam mewah di hotel berbintang. Akibatnya, jembatan mengalami keretakan struktural enam bulan kemudian. Bentuk tindak pidana korupsi yang dilakukan oleh kontraktor dan pengawas tersebut secara spesifik diatur dalam ....',
      options: [
        {
          key: 'A',
          text: 'Pasal 7 UU Tipikor tentang Perbuatan Curang oleh pemborong dan pengawas bangunan',
          optionAnalysis:
            'Benar. Pasal 7 ayat (1) huruf a dan b secara eksplisit memidanakan pemborong/rekanan yang berbuat curang saat membuat bangunan serta pengawas bangunan yang membiarkan perbuatan curang tersebut.',
        },
        {
          key: 'B',
          text: 'Pasal 12 huruf e UU Tipikor tentang Pemerasan jabatan dalam perizinan jembatan',
          optionAnalysis:
            'Salah. Tidak ada unsur pemerasan atau paksaan dalam kasus ini.',
        },
        {
          key: 'C',
          text: 'Pasal 8 UU Tipikor tentang Penggelapan inventaris jembatan',
          optionAnalysis:
            'Salah. Pasal 8 mengatur penggelapan uang atau surat berharga dalam penguasaan.',
        },
        {
          key: 'D',
          text: 'Pasal 12 huruf i UU Tipikor tentang Benturan kepentingan pengawas dalam kepemilikan saham jembatan',
          optionAnalysis:
            'Salah. Pengawas bukan pemilik perusahaan kontraktor, melainkan lalai/sengaja membiarkan pengurangan spesifikasi teknis.',
        },
        {
          key: 'E',
          text: 'Pasal 13 UU Tipikor tentang Penyerobotan lahan sempadan sungai',
          optionAnalysis:
            'Salah. Pasal 13 berkaitan dengan pemberian janji kepada pegawai negeri, bukan sengketa lahan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          '**Pasal 7 ayat (1) UU No. 31/1999 jo UU No. 20/2001** merumuskan kelompok tindak pidana korupsi **Perbuatan Curang** (*Fraudulent Act*):\n- **Huruf a**: Pemborong, ahli bangunan yang pada waktu membuat bangunan, atau penjual bahan bangunan yang melakukan perbuatan curang yang dapat membahayakan keamanan orang atau barang, atau keselamatan negara dalam keadaan perang.\n- **Huruf b**: Setiap orang yang bertugas mengawasi pembangunan atau penyerahan bahan bangunan, sengaja membiarkan dilakukannya perbuatan curang tersebut.\nKeduanya diancam pidana penjara paling singkat 2 tahun dan paling lama 7 tahun.',
      },
    },
    {
      id: 'TWK-02-HOTS-08',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Core Values BerAKHLAK - Akuntabel vs Loyalitas Buta',
      stem: 'Seorang pejabat pimpinan unit kerja meminta salah seorang bawahannya yang mengelola arsip kepegawaian untuk merekayasa data rekam jejak kedisiplinan keponakannya agar dapat dipromosikan menduduki jabatan struktural tertentu. Pimpinan tersebut menekankan bahwa seorang ASN sejati harus menjunjung tinggi nilai "Loyal" kepada pimpinan unit kerjanya. Analisis nilai dasar ASN BerAKHLAK yang paling tepat untuk membedah situasi tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Pimpinan tersebut benar, karena loyalitas kepada perintah pimpinan merupakan hierarki kepatuhan tertinggi bagi seorang bawahan dalam birokrasi',
          optionAnalysis:
            'Salah. Loyalitas ASN tidak bersifat membabi buta kepada pimpinan pribadi, melainkan tunduk pada hukum dan konstitusi.',
        },
        {
          key: 'B',
          text: 'Pimpinan tersebut menyalahartikan nilai "Loyal", karena loyalitas ASN sejatinya ditujukan kepada ideologi Pancasila, UUD 1945, NKRI, dan etika hukum, bukan kepada kepentingan pribadi pimpinan yang melanggar nilai "Akuntabel"',
          optionAnalysis:
            'Benar. Core values Loyalitas ASN berakar pada kesetiaan terhadap negara dan peraturan perundang-undangan. Memanipulasi dokumen jabatan melanggar nilai Akuntabel dan prinsip meritokrasi.',
        },
        {
          key: 'C',
          text: 'Bawahan sebaiknya menyetujui permintaan tersebut asalkan ada imbalan kenaikan pangkat reguler baginya sebagai wujud nilai "Kolaboratif"',
          optionAnalysis:
            'Salah. Kolaboratif adalah kerja sama positif demi kepentingan publik, bukan konspirasi penyimpangan aturan.',
        },
        {
          key: 'D',
          text: 'Permintaan tersebut mencerminkan nilai "Harmonis" karena pimpinan berupaya menjaga kerukunan tali persaudaraan keluarga di tempat kerja',
          optionAnalysis:
            'Salah. Nepotisme melanggar UU No. 28 Tahun 1999 dan bertolak belakang dengan etika birokrasi profesional.',
        },
        {
          key: 'E',
          text: 'Bawahan wajib mematuhi pimpinan terlebih dahulu, kemudian melaporkan kesalahan pimpinan setelah SK promosi diterbitkan',
          optionAnalysis:
            'Salah. Rekayasa data sejak awal adalah perbuatan melanggar hukum yang wajib ditolak seketika.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Dalam konsep **Core Values ASN BerAKHLAK (UU No. 20 Tahun 2023)**:\n- **Loyal** memiliki panduan perilaku: (1) Memegang teguh ideologi Pancasila, UUD 1945, setia kepada NKRI serta pemerintahan yang sah; (2) Menjaga nama baik sesama ASN, pimpinan, instansi, dan negara; (3) Menjaga rahasia jabatan dan negara.\nLoyalitas kepada pimpinan dibatasi oleh koridor hukum. Perintah memalsukan arsip melanggar nilai **Akuntabel** (melaksanakan tugas secara jujur dan tidak menyalahgunakan wewenang) dan prinsip **Sistem Merit**. Menolak perintah atasan yang bertentangan dengan undang-undang justru merupakan wujud loyalitas tertinggi kepada negara.',
      },
    },
    {
      id: 'TWK-02-HOTS-09',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Nilai Sederhana & Kepatuhan LHKPN UU No. 28 Tahun 1999',
      stem: 'Seorang pejabat eselon II di kementerian teknis sering memamerkan perhiasan berlian, tas bermerek seharga ratusan juta rupiah, dan liburan mewah ke berbagai negara di media sosial pribadinya. Berdasarkan investigasi KPK, pejabat tersebut tidak pernah melaporkan Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) selama tiga tahun berturut-turut, dan lonjakan kekayaannya tidak sebanding dengan profil penghasilan resminya (illicit enrichment). Ditinjau dari kerangka integritas dan UU No. 28 Tahun 1999, pelanggaran yang dilakukan pejabat tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Melanggar asas akuntabilitas dan kewajiban hukum penyampaian LHKPN serta mengabaikan nilai integritas "Sederhana" yang mencederai keadilan sosial',
          optionAnalysis:
            'Benar. UU No. 28/1999 mewajibkan penyelenggara negara melaporkan harta kekayaan sebelum, selama, dan setelah menjabat. Gaya hidup mewah tidak wajar mencerminkan pelanggaran nilai Sederhana dan potensi tindak pidana pencucian uang/korupsi.',
        },
        {
          key: 'B',
          text: 'Hanya melanggar etika pergaulan media sosial tanpa ada konsekuensi hukum karena LHKPN bersifat sukarela bagi ASN',
          optionAnalysis:
            'Salah. LHKPN adalah kewajiban hukum imperatif menurut UU No. 28 Tahun 1999, bukan dokumen sukarela.',
        },
        {
          key: 'C',
          text: 'Tindakan tersebut sah selama pajak penghasilan barang mewah tersebut dibayar lunas',
          optionAnalysis:
            'Salah. Kepatuhan pajak tidak menghapuskan kewajiban transparansi asal-usul perolehan harta pejabat publik.',
        },
        {
          key: 'D',
          text: 'Melanggar hak cipta merek luar negeri karena dipublikasikan tanpa izin pemegang lisensi barang',
          optionAnalysis:
            'Salah. Tidak relevan dengan hukum anti-korupsi dan integritas ASN.',
        },
        {
          key: 'E',
          text: 'Merupakan pencemaran nama baik instansi yang sanksinya sebatas teguran lisan oleh sekretaris jenderal',
          optionAnalysis:
            'Salah. Harta tidak wajar yang tidak dilaporkan dapat memicu pemeriksaan LHKPN lanjutan oleh KPK dan aparat penegak hukum.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Berdasarkan **UU No. 28 Tahun 1999 tentang Penyelenggara Negara yang Bersih dan Bebas dari KKN**, Pasal 5 angka 3 menyatakan bahwa setiap Penyelenggara Negara berkewajiban untuk melaporkan dan mengumumkan harta kekayaannya sebelum dan setelah menjabat. Di samping kewajiban hukum transparansi melalui LHKPN, perilaku memamerkan kemewahan (*hedonisme / flexing*) bertentangan dengan nilai integritas KPK klaster etos kerja, yakni **"Sederhana"** (hidup bersahaja dan proporsional), serta SE MenPANRB No. 1 Tahun 2023 tentang pengendalian gaya hidup ASN.',
      },
    },
    {
      id: 'TWK-02-HOTS-10',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Parsel Hari Raya & Surat Edaran KPK',
      stem: 'Menjelang Hari Raya Idul Fitri, sebuah asosiasi rekanan penyedia jasa logistik mengirimkan puluhan parsel mewah berupa barang elektronik dan voucer belanja senilai belasan juta rupiah ke rumah pribadi para pejabat pengadaan barang/jasa di suatu instansi pemerintah daerah. Bersama parsel tersebut disisipkan kartu ucapan yang memohon arahan agar kerja sama yang sudah terjalin dapat terus berlanjut pada lelang proyek tahun anggaran mendatang. Sikap yang paling tepat dan berintegritas sesuai Surat Edaran KPK tentang Pencegahan Korupsi Terkait Hari Raya adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menerima parsel tersebut karena tradisi saling berbagi pada hari raya keagamaan dilindungi oleh nilai toleransi Sila ke-1 Pancasila',
          optionAnalysis:
            'Salah. Nilai toleransi agama tidak boleh dijadikan dalih untuk menerima gratifikasi ilegal dari pihak yang memiliki kepentingan bisnis kedinasan.',
        },
        {
          key: 'B',
          text: 'Menolak parsel tersebut secara sopan; apabila pengiriman tidak dapat ditolak secara langsung, segera menyerahkan dan melaporkannya kepada UPG instansi atau KPK',
          optionAnalysis:
            'Benar. SE KPK secara tegas melarang ASN menerima gratifikasi hari raya dari rekanan/bawahan. Jika telanjur diantar ke rumah tanpa sepengetahuan, wajib diserahkan dan dilaporkan ke UPG/KPK paling lambat 30 hari kerja.',
        },
        {
          key: 'C',
          text: 'Menerima parsel elektronik untuk digunakan di ruang kerja dinas dan membagikan voucer belanja kepada staf honorer kantor',
          optionAnalysis:
            'Salah. Memanfaatkan barang gratifikasi tanpa persetujuan status resmi dari KPK tetap melanggar etika dan hukum anti-korupsi.',
        },
        {
          key: 'D',
          text: 'Menyimpan parsel tersebut di gudang kantor sampai proses tender tahun depan selesai agar terhindar dari benturan kepentingan',
          optionAnalysis:
            'Salah. Menyimpan tanpa melapor melewati batas waktu 30 hari kerja menjadikan perbuatan tersebut pidana gratifikasi.',
        },
        {
          key: 'E',
          text: 'Meminta rekanan mengganti parsel barang mewah tersebut menjadi uang tunai melalui rekening kas daerah sebagai pendapatan asli daerah (PAD)',
          optionAnalysis:
            'Salah. Mekanisme PAD memiliki tata kelola regulasi resmi; pejabat tidak boleh mengarahkan gratifikasi menjadi sumbangan informal.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'KPK secara berkala menerbitkan **Surat Edaran Pencegahan Korupsi dan Pengendalian Gratifikasi terkait Hari Raya Keagamaan**. Penyelenggara negara dan pegawai negeri dilarang menerima gratifikasi dalam bentuk apa pun (uang, bingkisan/parsel, fasilitas) dari rekanan, pengusaha, atau pihak ketiga yang berhubungan dengan jabatan. Jika dalam kondisi tertentu hadiah tidak dapat ditolak (misalnya dikirim ke alamat rumah tanpa identitas pengantar), penerima **wajib melaporkannya kepada UPG instansi atau KPK dalam jangka waktu 30 hari kerja**.',
      },
    },
    {
      id: 'TWK-02-HOTS-11',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Whistleblower vs Justice Collaborator (SEMA No. 4/2011)',
      stem: 'Dalam skandal suap perizinan pertambangan yang melibatkan kepala daerah dan sejumlah pejabat kementerian, seorang staf kasir perusahaan tambang swasta yang mengetahui aliran dana suap secara terperinci mengajukan diri untuk membongkar seluruh bukti transaksi perbankan dan rekaman percakapan para pelaku utama. Staf tersebut bukan merupakan pelaku utama dan bersedia memberikan keterangan di bawah sumpah di persidangan. Status hukum yang paling tepat bagi staf tersebut berdasarkan Surat Edaran Mahkamah Agung (SEMA) No. 4 Tahun 2011 dan UU LPSK adalah ....',
      options: [
        {
          key: 'A',
          text: 'Saksi Pelaku yang Bekerjasama (Justice Collaborator), yang berhak atas perlindungan hukum, penuntutan terpisah, dan keringanan hukuman pidana',
          optionAnalysis:
            'Benar. SEMA No. 4/2011 dan UU No. 31/2014 mengakui status Justice Collaborator bagi pihak yang terlibat dalam tindak pidana tetapi bukan pelaku utama dan bersedia membongkar tindak pidana korupsi yang terorganisasi.',
        },
        {
          key: 'B',
          text: 'Pelaku intelektual (dader) yang harus dijatuhi vonis pidana maksimal karena menguasai seluruh bukti kejahatan',
          optionAnalysis:
            'Salah. Staf pelaksana yang membuka kejahatan bukan dader (pelaku intelektual).',
        },
        {
          key: 'C',
          text: 'Whistleblower murni yang otomatis bebas dari seluruh penyelidikan tanpa perlu menjalani proses peradilan',
          optionAnalysis:
            'Salah. Jika staf tersebut ikut serta dalam rantai perbuatan (misal mencairkan uang suap), statusnya adalah Justice Collaborator (bukan whistleblower murni dari luar yang bebas pidana), dan keringanan vonis ditetapkan oleh majelis hakim.',
        },
        {
          key: 'D',
          text: 'Pihak ketiga yang tidak memiliki hak imunitas dan dapat digugat balik atas pencemaran nama baik oleh terdakwa',
          optionAnalysis:
            'Salah. Saksi yang bekerja sama dilindungi oleh LPSK dan Pasal 10 UU No. 31/2014 melarang tuntutan hukum balik kepada saksi/pelapor tindak pidana korupsi yang beritikad baik.',
        },
        {
          key: 'E',
          text: 'Tahanan rumah yang status hukumnya ditangguhkan sampai kepala daerah terpilih kembali',
          optionAnalysis:
            'Salah. Tidak berdasar secara hukum acara pidana.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Berdasarkan **SEMA No. 4 Tahun 2011** dan **UU No. 31 Tahun 2014 tentang Perlindungan Saksi dan Korban**:\n- **Whistleblower** (Penyingkap Fakta): Seseorang yang mengetahui dugaan korupsi dan melapor kepada penegak hukum, tetapi dirinya **sama sekali bukan pelaku** kejahatan tersebut.\n- **Justice Collaborator (Saksi Pelaku yang Bekerjasama)**: Seseorang yang **merupakan salah satu pelaku** tindak pidana, mengakui perbuatannya, **bukan pelaku utama**, serta memberikan keterangan dan bukti signifikan di pengadilan untuk membongkar sindikat tindak pidana yang lebih besar.\nHak Justice Collaborator meliputi perlindungan fisik, penuntutan pidana terpisah (*splitsing*), serta perlakuan khusus berupa tuntutan dan putusan pidana yang paling ringan di antara terdakwa lainnya.',
      },
    },
    {
      id: 'TWK-02-HOTS-12',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Nilai Adil & Imparsialitas Penyaluran Bantuan Sosial',
      stem: 'Seorang pejabat pengelola bantuan sosial di dinas sosial mencoret nama sejumlah warga lanjut usia miskin yang telah diverifikasi resmi masuk dalam Data Terpadu Kesejahteraan Sosial (DTKS), lalu menggantinya dengan daftar nama tetangga dan kerabat dekatnya sendiri yang secara ekonomi tergolong mampu agar mereka mendapatkan paket sembako dan modal usaha tunai. Dilihat dari taksonomi 9 nilai integritas KPK dan etika birokrasi, perilaku pejabat tersebut mencerminkan pelanggaran fatal terhadap nilai ....',
      options: [
        {
          key: 'A',
          text: 'Adil dan Peduli, karena menyalahgunakan diskresi untuk bertindak diskriminatif serta merampas hak warga rentan demi keuntungan kelompok kekerabatan',
          optionAnalysis:
            'Benar. Nilai "Adil" menuntut perlakuan objektif tanpa nepotisme/diskriminasi sesuai hak warga negara, sedangkan nilai "Peduli" menuntut empati kepada warga yang benar-benar membutuhkan.',
        },
        {
          key: 'B',
          text: 'Mandiri, karena pejabat tersebut terlalu bergantung pada pasokan bantuan dari pemerintah pusat',
          optionAnalysis:
            'Salah. Konteks mandiri dalam etos kerja integritas adalah berdiri di atas kaki sendiri dalam bekerja, bukan penyelewengan hak bansos.',
        },
        {
          key: 'C',
          text: 'Disiplin, karena pejabat terlambat mengunggah berkas penerima bansos ke server kementerian',
          optionAnalysis:
            'Salah. Inti pelanggaran adalah manipulasi data demi kerabat (nepotisme/ketidakadilan), bukan keterlambatan waktu.',
        },
        {
          key: 'D',
          text: 'Kerja Keras, karena pejabat tidak melakukan survei lapangan ulang secara mandiri',
          optionAnalysis:
            'Salah. Masalah utama bukan kekurangan jam kerja, melainkan kesengajaan berbuat curang yang mencederai keadilan.',
        },
        {
          key: 'E',
          text: 'Sederhana, karena pejabat membagikan paket sembako dalam jumlah yang berlebihan kepada warga',
          optionAnalysis:
            'Salah. Sederhana terkait dengan gaya hidup pribadi pejabat, bukan distribusi hak publik.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Dalam 9 Nilai Integritas KPK, **"Adil"** (klaster sikap) berarti tidak berat sebelah, tidak memihak (*imparsial*), dan menempatkan segala sesuatu secara proporsional sesuai hak dan aturan yang berlaku. Mengganti penerima hak yang sah dengan kerabat sendiri merupakan praktik nepotisme yang melanggar nilai Adil serta nilai **"Peduli"** (kepekaan terhadap penderitaan kaum rentan). Perbuatan ini juga melanggar UU No. 28 Tahun 1999 tentang larangan KKN.',
      },
    },
    {
      id: 'TWK-02-HOTS-13',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Fenomena Pintu Putar (Revolving Door) & Benturan Kepentingan',
      stem: 'Seorang direktur pengawasan industri farmasi di kementerian kesehatan memutuskan pensiun dini. Tepat dua minggu setelah surat pemberhentian resminya terbit, ia langsung menerima tawaran posisi sebagai wakil presiden direktur di sebuah perusahaan farmasi multinasional yang sebelumnya sering ia periksa dan berikan izin edar obat. Dalam studi tata kelola anti-korupsi modern dan OECD Guidelines on Managing Conflict of Interest, fenomena ini disebut ....',
      options: [
        {
          key: 'A',
          text: 'Revolving Door Phenomenon (Fenomena Pintu Putar), yang memicu benturan kepentingan pasca-jabatan publik (post-public employment) karena potensi pemanfaatan informasi rahasia dinas demi keuntungan korporasi',
          optionAnalysis:
            'Benar. Fenomena pintu putar terjadi ketika individu berpindah secara cepat antara jabatan regulator publik dan posisi eksekutif swasta di sektor yang sama, membawa risiko kebocoran rahasia negara dan lobi terselubung.',
        },
        {
          key: 'B',
          text: 'Whistleblowing Action, karena mantan pejabat dapat membantu mengawasi kejahatan industri farmasi dari dalam perusahaan',
          optionAnalysis:
            'Salah. Perekrutan mantan regulator ke korporasi swasta bukan aksi penyingkapan fakta (whistleblowing).',
        },
        {
          key: 'C',
          text: 'Double Budgeting, karena mantan pejabat menerima gaji ganda dari negara dan swasta',
          optionAnalysis:
            'Salah. Pensiunan yang telah diberhentikan resmi tidak lagi menerima gaji pokok pegawai aktif.',
        },
        {
          key: 'D',
          text: 'Penyuapan aktif korporasi yang seketika membatalkan status pensiun sang mantan pejabat',
          optionAnalysis:
            'Salah. Tanpa bukti adanya kesepakatan suap saat masih menjabat, ini adalah isu benturan kepentingan pasca-jabatan publik.',
        },
        {
          key: 'E',
          text: 'Program pertukaran keahlian tenaga ahli publik-swasta yang diwajibkan dalam reformasi birokrasi',
          optionAnalysis:
            'Salah. Ini adalah risiko etika integritas, bukan program pertukaran resmi pemerintah.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          '**Revolving Door Phenomenon (Fenomena Pintu Putar)** adalah pergerakan personel antara jabatan regulator/pengambil kebijakan di sektor publik dengan posisi di sektor swasta yang terafiliasi. Kerawanan integritas yang muncul meliputi:\n1. Pejabat publik saat menjabat cenderung bersikap "lunak" kepada calon perusahaan yang akan merekrutnya kelak.\n2. Saat pindah ke swasta, mantan pejabat membawa jaringan orang dalam, pengaruh politik, serta informasi rahasia negara (*insider information*) yang merugikan persaingan usaha sehat.\nUntuk memitigasi risiko ini, standar integritas internasional mewajibkan aturan **cooling-off period (masa jeda)** minimal 1 hingga 2 tahun sebelum mantan pejabat regulator dapat bekerja di industri yang pernah diawasinya.',
      },
    },
    {
      id: 'TWK-02-HOTS-14',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Nilai Tanggung Jawab & Pengawasan Melekat (Waskat)',
      stem: 'Seorang kepala kantor pelayanan pertanahan mengetahui adanya keluhan masyarakat di media sosial mengenai praktik pungutan liar sertifikat tanah di loket pendaftaran yang dipimpinnya. Namun, kepala kantor tersebut tidak pernah melakukan inspeksi mendadak, tidak memeriksa buku mutasi, dan membiarkan loket berjalan tanpa pengawasan dengan dalih mempercayai penuh bawahan dan tidak ingin dicap otoriter. Sikap pembiaran oleh atasan tersebut melanggar nilai integritas KPK dan etika kepemimpinan ASN, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Tanggung Jawab, karena seorang pemimpin birokrasi memikul kewajiban Pengawasan Melekat (Waskat) untuk mengendalikan sistem kerja dan mencegah celah korupsi di unitnya',
          optionAnalysis:
            'Benar. Nilai Tanggung Jawab menuntut pimpinan tidak lepas tangan terhadap apa yang terjadi di unit kerjanya. Pengawasan melekat (Inpres No. 1/1989 dan UU No. 20/2023) adalah kewajiban manajerial pimpinan.',
        },
        {
          key: 'B',
          text: 'Mandiri, karena pimpinan gagal mengerjakan seluruh pelayanan loket secara mandiri tanpa bantuan staf',
          optionAnalysis:
            'Salah. Tugas pimpinan adalah memimpin dan mengawasi, bukan menggantikan seluruh pekerjaan operasional staf pelaksana.',
        },
        {
          key: 'C',
          text: 'Sederhana, karena pimpinan terlalu banyak menggunakan anggaran operasional untuk memasang kamera CCTV',
          optionAnalysis:
            'Salah. Kasus ini justru menunjukkan ketiadaan pengawasan, bukan penggunaan anggaran berlebih.',
        },
        {
          key: 'D',
          text: 'Kerja Keras, karena pimpinan pulang kerja lebih awal dari jam operasional yang ditentukan',
          optionAnalysis:
            'Salah. Pokok persoalan adalah kelalaian fungsi kontrol pengawasan (*lack of oversight*), bukan durasi jam kerja.',
        },
        {
          key: 'E',
          text: 'Harmonis, karena pimpinan tidak menegur bawahan demi menjaga kehangatan suasana kekeluargaan di kantor',
          optionAnalysis:
            'Salah. Membiarkan kejahatan dengan dalih kehangatan hubungan adalah salah kaprah yang merusak integritas organisasi.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Dalam 9 Nilai Integritas KPK, **"Tanggung Jawab"** (klaster inti) bermakna berani menanggung segala akibat dari amanah yang diemban. Dalam ranah kepemimpinan birokrasi, pimpinan tidak dapat bersembunyi di balik dalih ketidaktahuan atas perbuatan bawahan. Berdasarkan prinsip **Pengawasan Melekat (Waskat)** dan sistem kepemimpinan meritokrasi, atasan langsung memiliki kewajiban manajerial untuk melakukan pembinaan, pemantauan, mitigasi risiko korupsi, serta menindak tegas segala bentuk pungli yang terjadi di wilayah otoritasnya.',
      },
    },
    {
      id: 'TWK-02-HOTS-15',
      moduleId: 'TWK-02',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pengembalian Kerugian Negara (Pasal 4 UU Tipikor)',
      stem: 'Seorang pejabat pembuat komitmen (PPK) terbukti melakukan manipulasi harga satuan (mark-up) pengadaan alat kesehatan yang mengakibatkan kerugian keuangan negara sebesar Rp3.000.000.000. Saat berkas perkara mulai disidik oleh kejaksaan tinggi, tersangka beritikad baik dengan menjual seluruh aset pribadinya dan mengembalikan uang tunai sebesar Rp3.000.000.000 secara utuh ke kas negara melalui rekening penampungan titipan kejaksaan. Berdasarkan Pasal 4 Undang-Undang Nomor 31 Tahun 1999 tentang Pemberantasan Tindak Pidana Korupsi, dampak hukum pengembalian dana tersebut terhadap proses pidana tersangka adalah ....',
      options: [
        {
          key: 'A',
          text: 'Penyidikan perkara pidana otomatis dihentikan (SP3) karena unsur kerugian keuangan negara telah dipulihkan secara sempurna',
          optionAnalysis:
            'Salah. Menentang secara langsung ketentuan Pasal 4 UU Tipikor yang melarang penghentian pidana akibat pemulihan kerugian.',
        },
        {
          key: 'B',
          text: 'Status tindak pidana korupsi gugur dan berubah menjadi sanksi pelanggaran administratif kepegawaian ringan',
          optionAnalysis:
            'Salah. Delik korupsi yang telah sempurna tidak dapat diubah statusnya menjadi sekadar sanksi administratif kepegawaian.',
        },
        {
          key: 'C',
          text: 'Pengembalian kerugian keuangan negara tidak menghapuskan dipidananya pelaku tindak pidana, melainkan hanya menjadi salah satu keadaan yang meringankan dalam penjatuhan hukuman',
          optionAnalysis:
            'Benar. Bunyi harfiah Pasal 4 UU No. 31 Tahun 1999 menegaskan bahwa pengembalian kerugian keuangan negara tidak menghapuskan pidana pelaku, tetapi hanya diperhitungkan sebagai faktor yang meringankan hukuman.',
        },
        {
          key: 'D',
          text: 'Tersangka dibebaskan dari ancaman pidana pokok penjara dan hanya dikenai pidana denda administratif oleh pengadilan',
          optionAnalysis:
            'Salah. Hakim tetap dapat dan lazimnya menjatuhkan pidana penjara; pengembalian uang menggugurkan pidana tambahan uang pengganti, bukan pidana penjara pokok.',
        },
        {
          key: 'E',
          text: 'Jaksa penuntut umum diwajibkan menuntut bebas demi hukum karena negara tidak lagi menderita kerugian materiil',
          optionAnalysis:
            'Salah. Jaksa penuntut umum tetap melanjutkan penuntutan sesuai berkas perkara tindak pidana korupsi.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          '**Pasal 4 UU No. 31 Tahun 1999 tentang Pemberantasan Tindak Pidana Korupsi** berbunyi: *"Pengembalian kerugian keuangan negara atau perekonomian negara tidak menghapuskan dipidananya pelaku tindak pidana sebagaimana dimaksud dalam Pasal 2 dan Pasal 3."*\nPenjelasan Pasal 4 menegaskan bahwa itikad baik pelaku dalam mengembalikan kerugian negara yang telah dikorupsi **hanya dapat dijadikan salah satu hal yang meringankan (*mitigating factors*)** dalam tuntutan penuntut umum dan amar putusan majelis hakim di pengadilan tipikor. Selain itu, pengembalian tersebut membebaskan terpidana dari beban pidana tambahan pembayaran uang pengganti (*asset recovery*) sebesar nilai yang telah dikembalikan.',
        trapWarning:
          'Salah satu jebakan klasik di TWK adalah anggapan umum bahwa mengembalikan uang korupsi bisa membatalkan pidana. Tegaskan selalu: Pasal 4 UU Tipikor tidak menghapuskan pidana!',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TWK-02-01',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Sebutkan 9 Nilai Integritas Anti-Korupsi KPK beserta jembatan keledainya!',
      back: 'Jujur, Mandiri, Tanggung Jawab, Berani, Sederhana, Peduli, Disiplin, Adil, Kerja Keras.\n(Jembatan keledai KPK: "Jumat Bersepeda KK").',
      memoryHook: 'Jumat Bersepeda KK (Ju-Ma-T Ber-Se-Pe-D-A KK)',
    },
    {
      id: 'FC-TWK-02-02',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Bagaimana pembagian 3 Klaster dalam 9 Nilai Integritas KPK?',
      back: '1. Nilai Inti: Jujur, Tanggung Jawab, Disiplin.\n2. Nilai Etos Kerja: Mandiri, Kerja Keras, Sederhana.\n3. Nilai Sikap: Berani, Peduli, Adil.',
      memoryHook: 'Inti (JTD), Kerja (MKS), Sikap (BPA)',
    },
    {
      id: 'FC-TWK-02-03',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Apa perbedaan mendasar antara Suap (Bribery) dan Gratifikasi?',
      back: 'Suap: Ada kesepakatan transaksional di muka (meeting of minds / quid pro quo). Keduanya dipidana.\nGratifikasi: Tidak ada kesepakatan di muka; tanda terima kasih pasca-layanan/hari raya. Pidana gugur jika lapor ke KPK ≤ 30 hari kerja.',
      memoryHook: 'Suap = Ada Deal Awal; Gratifikasi = Tanam Budi Tanpa Janji',
    },
    {
      id: 'FC-TWK-02-04',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Berapa batas waktu pelaporan gratifikasi ke KPK agar ancaman pidana gugur sesuai Pasal 12C UU 20/2001?',
      back: 'Paling lambat 30 (tiga puluh) HARI KERJA terhitung sejak tanggal gratifikasi tersebut diterima oleh pegawai negeri/penyelenggara negara.',
      memoryHook: '30 Hari KERJA (Bukan hari kalender)',
    },
    {
      id: 'FC-TWK-02-05',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Apakah pengembalian kerugian keuangan negara menghapuskan status pidana korupsi pelaku?',
      back: 'TIDAK. Berdasarkan Pasal 4 UU No. 31/1999, pengembalian kerugian negara tidak menghapuskan pidana, melainkan HANYA menjadi faktor yang meringankan hukuman.',
      memoryHook: 'Pasal 4 Tipikor: Balik Uang ≠ Bebas Pidana',
    },
    {
      id: 'FC-TWK-02-06',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Apa isi dan sanksi dari delik Benturan Kepentingan dalam Pengadaan (Pasal 12 huruf i UU Tipikor)?',
      back: 'Pegawai negeri/pejabat yang sengaja turut serta langsung/tidak langsung dalam pemborongan, pengadaan, atau persewaan yang ditugaskan untuk diurus/diawasinya. Pidana penjara 4–20 tahun.',
      memoryHook: 'Pasal 12i = Dilarang Ikut Bisnis Tender Sendiri',
    },
    {
      id: 'FC-TWK-02-07',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Sebutkan 7 Klasifikasi Tindak Pidana Korupsi dalam UU No. 31/1999 jo UU No. 20/2001!',
      back: '1. Kerugian Keuangan Negara\n2. Suap Menyuap\n3. Penggelapan dalam Jabatan\n4. Pemerasan\n5. Perbuatan Curang\n6. Benturan Kepentingan Pengadaan\n7. Gratifikasi',
      memoryHook: '7 Tipikor: Rugi-Suap-Gelap-Peras-Curang-Bentur-Gratifikasi',
    },
    {
      id: 'FC-TWK-02-08',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Apa panduan perilaku nilai dasar "Akuntabel" dalam Core Values ASN BerAKHLAK (UU No. 20/2023)?',
      back: '1. Melaksanakan tugas dengan jujur, bertanggung jawab, cermat, disiplin, dan berintegritas tinggi.\n2. Menggunakan kekayaan dan BMN secara bertanggung jawab, efektif, dan efisien.\n3. Tidak menyalahgunakan kewenangan jabatan.',
      memoryHook: 'Akuntabel = Jujur + Tanggung Jawab BMN + Anti-Salah Wewenang',
    },
    {
      id: 'FC-TWK-02-09',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Apa perbedaan yuridis antara Whistleblower dan Justice Collaborator (SEMA No. 4/2011)?',
      back: 'Whistleblower: Mengetahui dugaan korupsi dan melapor, BUKAN bagian dari pelaku.\nJustice Collaborator: Mengakui diri sebagai pelaku, BUKAN pelaku utama, dan bekerja sama membongkar kejahatan sindikat.',
      memoryHook: 'Whistleblower = Saksi Murni; JC = Pelaku Kooperatif',
    },
    {
      id: 'FC-TWK-02-10',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Apa inti rumusan delik Penggelapan dalam Jabatan (Pasal 8 UU Tipikor)?',
      back: 'Pegawai negeri atau penyelenggara negara yang dengan sengaja menggelapkan uang atau surat berharga yang disimpan karena jabatannya, atau membiarkan uang/surat tersebut diambil orang lain.',
      memoryHook: 'Pasal 8 = Pakai Kas/Surat Berharga Dinas Tanpa Hak',
    },
    {
      id: 'FC-TWK-02-11',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Apa batas nilai kewajaran penerimaan hadiah pernikahan/adat menurut Peraturan KPK No. 2/2019?',
      back: 'Maksimal Rp1.000.000,00 (satu juta rupiah) per pemberi untuk setiap acara. Jika melampaui batas ini dan ada hubungan kedinasan, wajib dilaporkan ke KPK/UPG ≤ 30 hari kerja.',
      memoryHook: 'Batas Hadiah Nikah Rekanan = Rp1 Juta',
    },
    {
      id: 'FC-TWK-02-12',
      moduleId: 'TWK-02',
      category: 'TWK',
      front: 'Apa undang-undang yang menjadi tonggak kewajiban pelaporan LHKPN bagi Penyelenggara Negara?',
      back: 'Undang-Undang Nomor 28 Tahun 1999 tentang Penyelenggara Negara yang Bersih dan Bebas dari Korupsi, Kolusi, dan Nepotisme (KKN).',
      memoryHook: 'UU 28/1999 = Lahirnya Kewajiban LHKPN & Asas AUPB',
    },
  ],
};
