import { StudyModule } from '@/types/skd';

export const twk08Sejarah: StudyModule = {
  id: 'TWK-08',
  category: 'TWK',
  order: 8,
  title: 'Sejarah Perjuangan Bangsa',
  subtitle:
    'Politik Etis, Pergerakan Nasional, pendudukan Jepang, Proklamasi, diplomasi Linggarjati–KMB, hingga Reformasi.',
  estimatedMinutes: 70,
  blueprint: [
    {
      type: 'timeline',
      title: '1. Kronologi Tonggak Pergerakan Nasional & Sumpah Pemuda (1908–1942)',
      events: [
        {
          date: '17 September 1901',
          title: 'Politik Etis (Etische Politiek) Dicanangkan Ratu Wilhelmina',
          significance:
            'Dipicu tulisan C.Th. van Deventer "Een Eereschuld" (Utang Kehormatan) di majalah De Gids (1899). Melahirkan Trias van Deventer: Irigasi, Emigrasi/Transmigrasi, dan Edukasi. Unsur edukasi inilah yang secara tidak sengaja melahirkan kaum intelektual pribumi perintis pergerakan nasional.',
        },
        {
          date: '20 Mei 1908',
          title: 'Kelahiran Budi Utomo (Hari Kebangkitan Nasional)',
          significance:
            'Didirikan oleh para siswa STOVIA atas inisiasi Dr. Wahidin Sudirohusodo dan dipimpin oleh Dr. Soetomo di Batavia. Menjadi organisasi modern pertama di Hindia Belanda yang mengubah strategi perlawanan dari perjuangan fisik kedaerahan menjadi perjuangan terorganisasi berbasis pendidikan dan kebudayaan.',
        },
        {
          date: '1911–1912',
          title: 'Sarekat Dagang Islam (SDI) Bertransformasi Menjadi Sarekat Islam (SI)',
          significance:
            'Awalnya didirikan H. Samanhudi di Solo (1911) untuk membela pedagang batik pribumi dari monopoli pedagang Tionghoa. Di bawah kepemimpinan H.O.S. Tjokroaminoto (1912), bertransformasi menjadi organisasi massa Islam pertama yang berorientasi sosial-politik dan memiliki jutaan anggota lintas daerah.',
        },
        {
          date: '25 Desember 1912',
          title: 'Pendirian Indische Partij (IP) oleh Tiga Serangkai',
          significance:
            'Didirikan oleh E.F.E. Douwes Dekker (Danudirja Setiabudi), Dr. Tjipto Mangoenkoesoemo, dan Suwardi Suryaningrat (Ki Hajar Dewantara) di Bandung. Menjadi partai politik murni pertama yang secara tegas dan radikal menuntut kemerdekaan Hindia Belanda dengan semboyan "Indie voor Indiers".',
        },
        {
          date: '1925',
          title: 'Manifesto Politik Perhimpunan Indonesia (PI) di Belanda',
          significance:
            'Organisasi mahasiswa Hindia Belanda di Belanda (dipelopori Mohammad Hatta, Iwa Kusumasumantri, Ahmad Subardjo) mempopulerkan nama "Indonesia" di kancah internasional dan mengeluarkan Manifesto 1925 yang memuat 4 prinsip pokok: kesatuan nasional, solidaritas, non-kooperasi, dan kemandirian.',
        },
        {
          date: '28 Oktober 1928',
          title: 'Kongres Pemuda II & Ikrar Sumpah Pemuda',
          significance:
            'Digelar di Gedung Indonesische Clubgebouw (Jalan Kramat Raya 106, Jakarta) dipimpin Soegondo Djojopoespito (PPPI). Melahirkan ikrar bersejarah Satu Nusa, Satu Bangsa, dan Menjunjung Bahasa Persatuan Bahasa Indonesia, serta lagu "Indonesia Raya" ciptaan W.R. Supratman pertama kali diperdengarkan secara instrumental biola.',
        },
      ],
    },
    {
      type: 'comparison_table',
      title: '2. Komparasi Karakteristik Perjuangan Pra-1908 vs Pasca-1908',
      headers: [
        'Parameter Analisis',
        'Perjuangan Pra-1908 (Tradisional)',
        'Perjuangan Pasca-1908 (Modern)',
      ],
      rows: [
        [
          'Sifat Perjuangan',
          'Lokal / Kedaerahan (terfragmentasi di kerajaan/daerah masing-masing)',
          'Nasional (meliputi seluruh wilayah Hindia Belanda / Indonesia)',
        ],
        [
          'Bentuk Kepemimpinan',
          'Karismatik Feodal (raja, bangsawan, atau tokoh agama lokal)',
          'Organisatoris Kolektif oleh Kaum Cendekiawan / Terpelajar modern',
        ],
        [
          'Metode & Strategi',
          'Perlawanan bersenjata fisik frontal, mudah dipatahkan saat pemimpin ditangkap/gugur',
          'Diplomasi, organisasi modern, persuratkabaran, boikot, dan parlemen (Volksraad)',
        ],
        [
          'Tujuan Perjuangan',
          'Mengusir penjajah dari wilayah kedaerahan tertentu atau mempertahankan takhta',
          'Mewujudkan kemerdekaan bangsa Indonesia yang berdaulat secara menyeluruh',
        ],
        [
          'Kerentanan terhadap Devide et Impera',
          'Sangat rentan diadu domba antarkerajaan / antarsaudara',
          'Memiliki kesadaran persatuan identitas nasional lintas suku, etnis, dan agama',
        ],
      ],
    },
    {
      type: 'timeline',
      title: '3. Fase Pendudukan Jepang, Detik-Detik Proklamasi & Pembentukan Negara (1942–1945)',
      events: [
        {
          date: '8 Maret 1942',
          title: 'Perjanjian Kalijati — Belanda Menyerah Tanpa Syarat kepada Jepang',
          significance:
            'Gubernur Jenderal Tjarda van Starkenborgh Stachouwer dan Panglima KNIL Letjen Hein ter Poorten menandatangani kapitulasi tanpa syarat kepada Letjen Hitoshi Imamura di Kalijati, Subang, mengakhiri 3,5 abad kolonialisme Belanda.',
        },
        {
          date: '1943–1944',
          title: 'Pembentukan PETA (Pembela Tanah Air) & Janji Koiso',
          significance:
            'Jepang membentuk PETA (3 Oktober 1943) atas usulan Gatot Mangkoepradja untuk membantu pertahanan militer Jepang. Pada September 1944, PM Kuniaki Koiso mengumumkan Janji Koiso bahwa Hindia Timur akan dimerdekakan di kelak kemudian hari.',
        },
        {
          date: '1 Maret & 29 April 1945',
          title: 'Pembentukan BPUPKI (Dokuritsu Junbi Cosakai)',
          significance:
            'Diumumkan Letjen Kumakichi Harada (1 Maret 1945) dan resmi dilantik 28 Mei 1945 dengan ketua K.R.T. Radjiman Wedyodiningrat. Menghasilkan rumusan dasar negara (Pancasila) dan rancangan Undang-Undang Dasar.',
        },
        {
          date: '16 Agustus 1945',
          title: 'Peristiwa Rengasdengklok',
          significance:
            'Golongan muda (Sukarni, Chaerul Saleh, Wikana, Yusuf Kunto) mengamankan Soekarno-Hatta ke Rengasdengklok demi menjauhkan keduanya dari pengaruh janji kemerdekaan Jepang. Ahmad Subardjo menjadi penengah dan menjamin proklamasi akan dilaksanakan selambat-lambatnya 17 Agustus 1945.',
        },
        {
          date: '17 Agustus 1945',
          title: 'Proklamasi Kemerdekaan Indonesia',
          significance:
            'Naskah dirumuskan di kediaman Laksamana Tadashi Maeda (Jl. Imam Bonjol No. 1), diketik Sayuti Melik dengan perubahan redaksi, dan dibacakan oleh Soekarno didampingi Hatta di Jl. Pegangsaan Timur 56 Jakarta tepat pukul 10.00 WIB.',
        },
        {
          date: '18–19 Agustus 1945',
          title: 'Sidang PPKI I & II — Peletakan Fundamen Ketatanegaraan',
          significance:
            'Sidang 18 Agustus: Mengesahkan UUD 1945, memilih Ir. Soekarno sebagai Presiden dan Drs. Moh. Hatta sebagai Wakil Presiden, serta membentuk Komite Nasional (KNIP). Sidang 19 Agustus: Menetapkan pembagian 8 provinsi dan membentuk 12 kementerian negara.',
        },
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Komparasi 4 Perjanjian Diplomasi Mempertahankan Kemerdekaan (1946–1949)',
      headers: [
        'Nama Perundingan',
        'Waktu & Lokasi',
        'Delegasi Utama',
        'Substansi Pokok Kesepakatan',
        'Dampak & Pelanggaran',
      ],
      rows: [
        [
          'Perjanjian Linggarjati',
          '11–15 November 1946 (ditandatangani 25 Maret 1947), Kuningan, Jabar',
          'RI: Sutan Sjahrir\nBelanda: Wim Schermerhorn\nPenengah: Lord Killearn (Inggris)',
          'Belanda mengakui kekuasaan de facto RI atas Jawa, Madura, dan Sumatra; pembentukan Republik Indonesia Serikat (RIS); Uni Indonesia-Belanda dipimpin Ratu Belanda.',
          'Wilayah RI menyempit drastis. Belanda melanggar perjanjian dengan melancarkan Agresi Militer Belanda I (21 Juli 1947).',
        ],
        [
          'Perjanjian Renville',
          '8 Desember 1947 – 17 Januari 1948, Geladak Kapal USS Renville',
          'RI: Amir Sjarifuddin\nBelanda: R. Abdulkadir Widjojoatmodjo\nPenengah: KTN (AS, Belgia, Australia)',
          'Gencatan senjata; penetapan Garis Status Quo (Garis Van Mook); penarikan mundur pasukan TNI dari kantong-kantong gerilya ("Hijrah Siliwangi" ke Yogyakarta).',
          'Kabinet Amir Sjarifuddin jatuh karena mosi tidak percaya. Belanda melanggar dengan Agresi Militer Belanda II (19 Desember 1948) menduduki Yogyakarta.',
        ],
        [
          'Perjanjian Roem-Roijen',
          '14 April – 7 Mei 1949, Hotel Des Indes, Jakarta',
          'RI: Mohammad Roem\nBelanda: Dr. J.H. van Roijen\nPenengah: UNCI (Merle Cochran)',
          'Penghentian tembak-menembak; pengembalian Pemerintah RI ke Yogyakarta; pembebasan tawanan politik; Belanda menyetujui RI sebagai bagian RIS dan segera menggelar KMB.',
          'Soekarno-Hatta kembali ke Yogyakarta (6 Juli 1949), mandat PDRI dikembalikan oleh Sjafruddin Prawiranegara pada 13 Juli 1949.',
        ],
        [
          'Konferensi Meja Bundar (KMB)',
          '23 Agustus – 2 November 1949, Den Haag, Belanda',
          'RI: Mohammad Hatta\nBFO: Sultan Hamid II\nBelanda: J.H. van Maarseveen\nPenengah: UNCI (Chritchley)',
          'Belanda menyerahkan kedaulatan tanpa syarat kepada RIS selambatnya 30 Desember 1949; pembentukan Uni RIS-Belanda; RIS memikul utang Hindia Belanda; status Irian Barat ditunda 1 tahun.',
          'Penyerahan kedaulatan pada 27 Desember 1949 di Amsterdam & Jakarta. RIS bubar kembali ke NKRI pada 17 Agustus 1950.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '5. Dinamika Pasca-Kemerdekaan: Demokrasi Parlementer, Terpimpin, Orba, hingga Reformasi 1998',
      content:
        'Pemahaman transisi sistem pemerintahan pasca-kemerdekaan menjadi materi kunci TWK untuk menguji kemampuan analitis calon ASN terhadap pasang surut ketatanegaraan Indonesia.',
      keyPoints: [
        'Demokrasi Parlementer / Liberal (1950–1959): Menggunakan UUDS 1950. Ditandai dengan instabilitas politik ekstrem (terjadi pergantian 7 kabinet dalam 9 tahun: Natsir, Sukiman, Wilopo, Ali Sastroamidjojo I, Burhanuddin Harahap, Ali Sastroamidjojo II, dan Djuanda). Pemilu pertama 1955 sukses memilih DPR dan Konstituante.',
        'Dekrit Presiden 5 Juli 1959: Dikeluarkan Presiden Soekarno karena kebuntuan Konstituante dalam merumuskan UUD baru. Memuat 3 isi pokok: (1) Pembubaran Konstituante, (2) Berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950, (3) Pembentukan MPRS dan DPAS.',
        'Demokrasi Terpimpin (1959–1965): Kekuasaan terpusat di tangan Presiden Soekarno. Terjadi sejumlah deviasi konstitusional: pengangkatan Presiden Seumur Hidup (Tap MPRS No. III/MPRS/1963), pembubaran DPR hasil Pemilu 1955 dan pembentukan DPR-GR, ajaran NASAKOM, konfrontasi Dwikora (ganyang Malaysia), dan keluarnya Indonesia dari PBB (1965). Berakhir pasca-Tragedi G30S/PKI 1965.',
        'Masa Transisi & Orde Baru (1966–1998): Diawali dengan Supersemar (11 Maret 1966) yang memberi mandat kepada Letjen Soeharto untuk memulihkan keamanan. Mengusung tekad melaksanakan Pancasila dan UUD 1945 secara murni dan konsekuen. Berfokus pada stabilitas politik, Trilogi Pembangunan (Stabilitas, Pertumbuhan, Pemerataan), fusi partai politik 1973 menjadi 3 kontestan (PPP, Golkar, PDI), dan program Repelita.',
        'Gerakan Reformasi 1998: Dipicu oleh krisis moneter Asia 1997, inflasi tinggi, korupsi-kolusi-nepotisme (KKN), dan tewasnya 4 mahasiswa Universitas Trisakti (12 Mei 1998). Puncaknya pendudukan Gedung DPR/MPR oleh mahasiswa dan pengunduran diri Soeharto pada 21 Mei 1998 di Istana Merdeka, digantikan B.J. Habibie.',
        '6 Agenda Pokok Reformasi 1998: (1) Suksesi kepemimpinan nasional, (2) Amandemen UUD 1945, (3) Pemberantasan KKN, (4) Penghapusan Dwi Fungsi ABRI, (5) Penegakan supremasi hukum dan HAM, serta (6) Pelaksanaan Otonomi Daerah seluas-luasnya.',
      ],
    },
    {
      type: 'comparison_table',
      title: '6. Matriks Kronologi Peristiwa & Tokoh Kunci Pergerakan Nasional hingga Proklamasi & Pertahanan Kemerdekaan (1908–1949)',
      headers: [
        'Periode / Tanggal',
        'Peristiwa / Organisasi & Tokoh Kunci',
        'Makna Historis & Nilai Strategis Kebangsaan',
      ],
      rows: [
        [
          '20 Mei 1908',
          'Berdirinya Budi Utomo (dr. Wahidin Sudirohusodo sebagai penggagas; dr. Soetomo sebagai ketua; pelajar STOVIA Batavia)',
          'Organisasi modern pertama di Indonesia dengan struktur pengurus, AD/ART, dan kongres; menandai peralihan dari perlawanan fisik kedaerahan ke perjuangan terorganisasi berbasis pendidikan & kesadaran nasional (Hari Kebangkitan Nasional).',
        ],
        [
          '1911–1912',
          'Sarekat Dagang Islam / Sarekat Islam (H. Samanhudi di Solo -> H.O.S. Tjokroaminoto di Surabaya)',
          'Berawal dari perlindungan pedagang batik pribumi, berkembang menjadi organisasi massa Islam dan politik pertama yang menggalang solidaritas rakyat secara luas (kemudian terpecah menjadi SI Putih dan SI Merah akibat infiltrasi ISDV).',
        ],
        [
          '18 Nov 1912 & 31 Jan 1926',
          'Muhammadiyah (K.H. Ahmad Dahlan di Yogyakarta) & Nahdlatul Ulama (K.H. Hasyim Asy’ari di Surabaya)',
          'Dua pilar gerakan sosial-keagamaan Islam Nusantara: Muhammadiyah menggerakkan pembaruan pendidikan, kesehatan, dan amal usaha modern; NU memelihara tradisi pesantren, Ahlussunnah wal Jamaah, dan kelak mengobarkan Resolusi Jihad (22 Oktober 1945).',
        ],
        [
          '25 Desember 1912',
          'Indische Partij / IP (Tiga Serangkai: E.F.E. Douwes Dekker, dr. Tjipto Mangoenkoesoemo, Suwardi Suryaningrat)',
          'Partai politik murni pertama di Hindia Belanda yang berhaluan nasionalisme inklusif (non-diskriminatif) dengan semboyan "Indie voor Indiers" (Hindia untuk orang Hindia) dan menuntut kemerdekaan penuh secara terbuka; korannya De Expres.',
        ],
        [
          '3 Juli 1922',
          'Perguruan Nasional Taman Siswa (Suwardi Suryaningrat / Ki Hajar Dewantara di Yogyakarta)',
          'Melawan diskriminasi pendidikan kolonial melalui pendidikan kebangsaan yang merdeka dengan trilogi kepemimpinan: Ing ngarsa sung tulada, Ing madya mangun karsa, Tut wuri handayani (hari lahirnya diperingati sebagai Hari Pendidikan Nasional 2 Mei).',
        ],
        [
          '1922–1925',
          'Perhimpunan Indonesia / PI di Belanda (Mohammad Hatta, Nazir Dt. Pamontjak, Ahmad Subardjo, Ali Sastroamidjojo)',
          'Mengubah nama Indische Vereeniging menjadi Perhimpunan Indonesia, menerbitkan majalah Indonesia Merdeka, serta merumuskan Manifesto Politik 1925 (4 prinsip: kesatuan nasional, solidaritas, non-kooperasi, kemandirian) sebagai pelopor istilah "Indonesia" di panggung dunia.',
        ],
        [
          '4 Juli 1927',
          'Partai Nasional Indonesia / PNI (Ir. Soekarno, dr. Tjipto Mangoenkoesoemo, Sartono, Mr. Iskaq Tjokroadisuryo)',
          'Partai nasionalis radikal non-kooperatif yang mengusung ideologi Marhaenisme dan kemandirian ekonomi-politik. Penangkapan Soekarno (1929) melahirkan pleidoi legendaris "Indonesia Menggugat" di Pengadilan Negeri Bandung (1930).',
        ],
        [
          '28 Oktober 1928 & 22 Desember 1928',
          'Kongres Pemuda II / Sumpah Pemuda (Ketua: Soegondo Djojopoespito, Sekretaris: Moh. Yamin, Lagu Indonesia Raya: W.R. Supratman) & Kongres Perempuan I',
          'Melebur sentimen organisasi pemuda kedaerahan (Jong Java, Jong Sumatranen Bond, Jong Celebes, dll.) dalam ikrar Satu Tanah Air, Satu Bangsa, dan Bahasa Persatuan Bahasa Indonesia. Disusul Kongres Perempuan I di Yogyakarta (Hari Ibu 22 Desember) yang menyatukan gerakan emansipasi perempuan Indonesia.',
        ],
        [
          '1939',
          'Gabungan Politik Indonesia / GAPI (Mohammad Husni Thamrin, Amir Sjarifuddin, Abikoesno Tjokrosoejoso)',
          'Payung koalisi partai-partai nasionalis yang menuntut "Indonesia Berparlemen" menjelang Perang Dunia II dengan Kongres Rakyat Indonesia menetapkan Bendera Merah Putih, Bahasa Indonesia, dan Indonesia Raya sebagai simbol persatuan.',
        ],
        [
          '8 Maret 1942 – 1944',
          'Pendudukan Jepang: Perjanjian Kalijati, Putera (Empat Serangkai), PETA (3 Oktober 1943, Gatot Mangkoepradja), & Janji Koiso (7 September 1944)',
          'Belanda menyerah tanpa syarat kepada Letjen Hitoshi Imamura di Kalijati. Meskipun menindas lewat romusha, Jepang memfasilitasi pelatihan militer pribumi (PETA/Heiho) yang kelak menjadi tulang punggung BKR/TNI, serta mengeluarkan Janji Koiso karena terdesak Sekutu di Pasifik.',
        ],
        [
          '29 Mei – 17 Juli 1945',
          'Sidang BPUPKI I & II serta Piagam Jakarta 22 Juni 1945 (Ketua BPUPKI: dr. Radjiman Wedyodiningrat; Panitia Sembilan diketuai Soekarno)',
          'Sidang I (29 Mei–1 Juni) membahas dasar negara oleh Yamin, Soepomo, dan Soekarno (pidato Pancasila 1 Juni). Panitia Sembilan menghasilkan Piagam Jakarta (22 Juni). Sidang II (10–17 Juli) menyusun rancangan UUD (Panitia Perancang UUD diketuai Soekarno, Panitia Kecil diketuai Soepomo).',
        ],
        [
          '15–17 Agustus 1945',
          'Berita Jepang Menyerah, Peristiwa Rengasdengklok (16 Ags), Perumusan & Proklamasi Kemerdekaan (17 Ags 1945)',
          'Sutan Sjahrir & golongan muda (Sukarni, Wikana, Chaerul Saleh) mendesak proklamasi tanpa campur tangan Jepang; Ahmad Subardjo menengahi di Rengasdengklok. Teks dirumuskan Soekarno-Hatta-Subardjo di rumah Laksamana Maeda, diketik Sayuti Melik, dibacakan di Jl. Pegangsaan Timur 56 pukul 10.00 WIB, bendera dijahit Fatmawati dan dikibarkan Latief Hendraningrat & Suhud, didokumentasikan Frans & Alex Mendur.',
        ],
        [
          '18–22 Agustus 1945',
          'Sidang PPKI I, II, & III (Ir. Soekarno & Drs. Moh. Hatta)',
          '18 Ags: Mengesahkan UUD 1945 (dengan kompromi 7 kata Piagam Jakarta diubah menjadi Ketuhanan YME), memilih Soekarno-Hatta sebagai Presiden & Wapres, membentuk KNIP. 19 Ags: Membentuk 8 provinsi dan 12 kementerian. 22 Ags: Membentuk KNI Daerah, PNI, dan BKR (cikal bakal TNI).',
        ],
        [
          '1945–1949 (Perjuangan Fisik & PDRI)',
          'Pertempuran Surabaya 10 Nov 1945 (Bung Tomo, Hasyim Asy’ari), Palagan Ambarawa (Kol. Soedirman), Bandung Lautan Api (Moh. Toha), Puputan Margarana (I Gusti Ngurah Rai), PDRI 19 Des 1948 (Sjafruddin Prawiranegara), & Serangan Umum 1 Maret 1949 (Sri Sultan HB IX & Letkol Soeharto)',
          'Membuktikan kepada dunia internasional dan PBB bahwa RI dan TNI masih eksis secara de facto maupun de jure meski ibu kota Yogyakarta sempat diduduki Belanda saat Agresi Militer II (19 Desember 1948) dan Soekarno-Hatta ditawan.',
        ],
        [
          '1946–27 Des 1949 (Jalur Diplomasi)',
          'Linggarjati (Sutan Sjahrir, 1946/1947) -> Renville (Amir Sjarifuddin, 1948) -> Roem-Roijen (Moh. Roem, Mei 1949) -> KMB Den Haag (Moh. Hatta, Nov–Des 1949)',
          'Memperjuangkan pengakuan kedaulatan melalui mediasi Inggris, KTN, dan UNCI hingga Belanda menyerahkan kedaulatan kepada RIS pada 27 Desember 1949 (kecuali Irian Barat yang ditunda 1 tahun), sebelum Indonesia kembali menjadi NKRI pada 17 Agustus 1950.',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TWK-08-MD-01',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kebijakan Kolonial Politik Etis',
      stem: 'Kebijakan Politik Etis yang diumumkan Ratu Wilhelmina pada pidato pembukaan parlemen Belanda tahun 1901 berpijak pada artikel terkenal "Een Eereschuld" (Utang Kehormatan). Kebijakan tersebut mencakup program Trias van Deventer yang terdiri dari ....',
      options: [
        {
          key: 'A',
          text: 'Irigasi, Emigrasi, dan Edukasi',
          optionAnalysis:
            'Benar. Trias van Deventer digagas oleh Conrad Theodor van Deventer, mencakup Irigasi (pengairan sawah), Emigrasi (pemindahan penduduk ke luar Jawa), dan Edukasi (pendidikan bagi kaum pribumi).',
        },
        {
          key: 'B',
          text: 'Industri, Transmigrasi, dan Monopoli',
          optionAnalysis:
            'Salah. Industri dan monopoli bukan bagian dari pilar Politik Etis melainkan karakteristik eksploitasi ekonomi kolonial.',
        },
        {
          key: 'C',
          text: 'Vrijgaji, Landrente, dan Cultuurstelsel',
          optionAnalysis:
            'Salah. Cultuurstelsel (Tanam Paksa) adalah sistem eksploitasi van den Bosch abad ke-19 yang justru dikritik oleh penganut Politik Etis.',
        },
        {
          key: 'D',
          text: 'Edukasi, Kolonisasi, dan Agraria',
          optionAnalysis:
            'Salah. Agraria dan kolonisasi bukan nama resmi tiga pilar van Deventer.',
        },
        {
          key: 'E',
          text: 'Sanitasi, Vaksinasi, dan Birokrasi',
          optionAnalysis:
            'Salah. Ketiganya merupakan aspek pelayanan publik teknis kolonial, bukan rumusan Trias van Deventer.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Politik Etis dicanangkan Ratu Wilhelmina pada September 1901 setelah dipengaruhi pemikiran C.Th. van Deventer dalam esainya "Een Eereschuld" (1899). Gagasan ini diwujudkan dalam **Trias van Deventer**, yaitu: (1) Irigasi untuk perbaikan sektor pertanian, (2) Emigrasi untuk pemerataan tenaga kerja ke luar Jawa, dan (3) Edukasi untuk memperluas pengajaran pribumi yang kelak melahirkan kaum terpelajar motor penggerak kebangkitan nasional.',
        trapWarning:
          'Jangan tertukar antara istilah Trias Politica (Montesquieu: legislatif, eksekutif, yudikatif) dengan Trias van Deventer (Irigasi, Emigrasi, Edukasi).',
      },
    },
    {
      id: 'TWK-08-MD-02',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Organisasi Pergerakan Budi Utomo',
      stem: 'Organisasi Budi Utomo yang didirikan pada tanggal 20 Mei 1908 diakui sebagai tonggak Hari Kebangkitan Nasional karena meletakkan perubahan mendasar pada paradigma perjuangan bangsa Indonesia, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Menjadi organisasi pertama yang secara terang-terangan mengangkat senjata melawan Gubernur Jenderal Belanda',
          optionAnalysis:
            'Salah. Budi Utomo tidak menggunakan perjuangan senjata, melainkan berfokus pada jalur pendidikan, sosial, dan kebudayaan yang bersifat moderat.',
        },
        {
          key: 'B',
          text: 'Mengubah strategi perlawanan dari perjuangan kedaerahan bersenjata menjadi pergerakan modern berbasis organisasi terstruktur dan wawasan kebangsaan',
          optionAnalysis:
            'Benar. Budi Utomo memelopori perjuangan modern melalui organisasi berstruktur (ada anggaran dasar, kepengurusan, kongres, dan iuran anggota) dan fokus memajukan martabat bangsa lewat pendidikan.',
        },
        {
          key: 'C',
          text: 'Langsung menuntut kemerdekaan penuh Hindia Belanda melalui aksi pemberontakan serentak',
          optionAnalysis:
            'Salah. Tuntutan kemerdekaan radikal diajukan pertama kali oleh Indische Partij (1912) dan Perhimpunan Indonesia (1925), bukan Budi Utomo 1908.',
        },
        {
          key: 'D',
          text: 'Membentuk persekutuan militer gabungan seluruh keraton di tanah Jawa untuk mengusir Belanda',
          optionAnalysis:
            'Salah. Pembentukan aliansi keraton adalah karakteristik perlawanan abad ke-18 dan ke-19, bukan strategi Budi Utomo.',
        },
        {
          key: 'E',
          text: 'Menolak kerja sama dengan kalangan priyayi dan menuntut penghapusan sistem birokrasi kolonial saat itu juga',
          optionAnalysis:
            'Salah. Anggota dan pengurus awal Budi Utomo justru berasal dari kalangan priyayi dan siswa bangsawan STOVIA.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pendirian Budi Utomo pada 20 Mei 1908 di Gedung STOVIA Batavia oleh Dr. Soetomo dan kawan-kawan atas dorongan Dr. Wahidin Sudirohusodo menjadi awal pergerakan modern. Budi Utomo menandai transformasi strategi perjuangan dari yang semula **sporadis, kedaerahan, dan bertumpu pada perlawanan fisik feodal**, berganti menjadi **perjuangan modern terorganisasi, berkelanjutan, dan menitikberatkan pada penguatan intelektual serta kesadaran kolektif**.',
      },
    },
    {
      id: 'TWK-08-MD-03',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Peristiwa Rengasdengklok',
      stem: 'Penculikan Soekarno dan Mohammad Hatta ke Rengasdengklok oleh para pemuda pada tanggal 16 Agustus 1945 dini hari didorong oleh motif strategis utama, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Meminta uang tebusan dan persenjataan dari pihak Garnisun PETA di Karawang',
          optionAnalysis:
            'Salah. Golongan muda tidak memiliki motif materiil atau tebusan; tindakan murni bermotif idealisme politik kemerdekaan.',
        },
        {
          key: 'B',
          text: 'Menjauhkan Soekarno-Hatta dari tekanan dan pengaruh Jepang agar proklamasi diproklamasikan atas kekuatan bangsa sendiri tanpa campur tangan PPKI bentukan Jepang',
          optionAnalysis:
            'Benar. Golongan pemuda menginginkan kemerdekaan bukan sebagai "hadiah" dari pemerintah militer Jepang atau hasil rapat PPKI, melainkan murni kehendak independen bangsa Indonesia.',
        },
        {
          key: 'C',
          text: 'Menyerahkan kepemimpinan revolusi kepada Sutan Sjahrir dan Chaerul Saleh di Karawang',
          optionAnalysis:
            'Salah. Golongan muda tetap mengakui dwitunggal Soekarno-Hatta sebagai figur paling kredibel untuk membacakan teks proklamasi.',
        },
        {
          key: 'D',
          text: 'Menghindari penangkapan massal oleh tentara Sekutu yang sudah mendarat di pelabuhan Tanjung Priok',
          optionAnalysis:
            'Salah. Tentara Sekutu (AFNEI) baru tiba di Tanjung Priok pada akhir September 1945, bukan 16 Agustus 1945.',
        },
        {
          key: 'E',
          text: 'Menolak pembacaan proklamasi di Jakarta dan memindahkannya secara permanen ke Rengasdengklok',
          optionAnalysis:
            'Salah. Para pemuda akhirnya sepakat membawa Soekarno-Hatta kembali ke Jakarta pada sore hari setelah dicapai kesepakatan lewat mediasi Ahmad Subardjo.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Peristiwa Rengasdengklok (16 Agustus 1945) terjadi karena adanya perbedaan pandangan antara golongan muda (Sukarni, Wikana, Chaerul Saleh) dan golongan tua (Soekarno, Hatta). Golongan muda mendesak proklamasi segera dilakukan setelah Jepang menyerah kepada Sekutu (14 Agustus 1945). Mereka membawa dwitunggal ke markas PETA Rengasdengklok untuk **mengisolasi keduanya dari pengaruh Marsekal Terauchi dan Gunseikan**, memastikan proklamasi dilakukan atas dasar tekad mandiri bangsa Indonesia, bukan pemberian Jepang.',
        trapWarning:
          'Ingat peran Mr. Ahmad Subardjo sebagai penjamin: ia meyakinkan para pemuda di Rengasdengklok bahwa proklamasi akan dilakukan di Jakarta selambat-lambatnya pukul 12.00 WIB tanggal 17 Agustus 1945.',
      },
    },
    {
      id: 'TWK-08-MD-04',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Perjanjian Linggarjati',
      stem: 'Salah satu hasil terpenting sekaligus menjadi sumber kontroversi internal dalam Perjanjian Linggarjati (1946–1947) adalah terkait pengakuan wilayah de facto Republik Indonesia oleh Belanda, yang hanya meliputi ....',
      options: [
        {
          key: 'A',
          text: 'Jawa, Sumatra, dan Madura',
          optionAnalysis:
            'Benar. Berdasarkan Pasal 1 Perjanjian Linggarjati, Belanda mengakui secara de facto wilayah kekuasaan Republik Indonesia meliputi Jawa, Madura, dan Sumatra saja.',
        },
        {
          key: 'B',
          text: 'Seluruh bekas wilayah Hindia Belanda dari Sabang sampai Merauke',
          optionAnalysis:
            'Salah. Pengakuan seluruh bekas Hindia Belanda baru dicapai saat KMB 1949 (kecuali Irian Barat yang ditangguhkan).',
        },
        {
          key: 'C',
          text: 'Jawa dan Bali saja',
          optionAnalysis:
            'Salah. Bali tidak termasuk dalam wilayah de facto yang diakui di Linggarjati; wilayah yang diakui adalah Jawa, Madura, dan Sumatra.',
        },
        {
          key: 'D',
          text: 'Sumatra, Kalimantan, dan Sulawesi',
          optionAnalysis:
            'Salah. Kalimantan dan Sulawesi dijadikan Belanda sebagai bagian dari negara-negara boneka (seperti Negara Indonesia Timur).',
        },
        {
          key: 'E',
          text: 'Hanya Daerah Istimewa Yogyakarta dan Surakarta',
          optionAnalysis:
            'Salah. Yogyakarta adalah ibu kota darurat RI, bukan batas wilayah yang disepakati di Linggarjati.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Perjanjian Linggarjati (draf disepakati 15 November 1946, ditandatangani 25 Maret 1947) dipimpin oleh Perdana Menteri Sutan Sjahrir. Pada Pasal 1, Belanda mengakui kekuasaan **de facto Republik Indonesia hanya atas Jawa, Madura, dan Sumatra**. Pasal berikutnya mengatur pembentukan Republik Indonesia Serikat (RIS) dan Uni Indonesia-Belanda. Klausul penyempitan wilayah ini menuai kritik tajam di dalam negeri namun bernilai strategis karena membuka pengakuan kedaulatan internasional (de jure) pertama kali oleh Mesir, Suriah, dan negara-negara Arab.',
      },
    },
    {
      id: 'TWK-08-MD-05',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Dekrit Presiden 5 Juli 1959',
      stem: 'Presiden Soekarno mengeluarkan Dekrit Presiden pada tanggal 5 Juli 1959 yang mengakhiri era Demokrasi Parlementer dan memberlakukan kembali UUD 1945. Latar belakang utama dikeluarkannya dekrit tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Terjadinya Agresi Militer Belanda III yang mengepung Jakarta',
          optionAnalysis:
            'Salah. Agresi Militer Belanda hanya berlangsung dua kali (1947 dan 1948). Tahun 1959 Belanda sudah mengakui kedaulatan Indonesia.',
        },
        {
          key: 'B',
          text: 'Kegagalan Dewan Konstituante dalam menetapkan Undang-Undang Dasar baru pengganti UUDS 1950',
          optionAnalysis:
            'Benar. Konstituante hasil Pemilu 1955 mengalami kebuntuan politik berkepanjangan (deadlock) akibat perdebatan mengenai dasar negara antara kubu Pancasila dan kubu Islam, sehingga gagal mencapai kuorum dua pertiga suara.',
        },
        {
          key: 'C',
          text: 'Keluarnya Indonesia dari keanggotaan Perserikatan Bangsa-Bangsa (PBB)',
          optionAnalysis:
            'Salah. Indonesia keluar dari PBB terjadi pada 7 Januari 1965 sebagai protes terhadap diterimanya Malaysia sebagai anggota tidak tetap DK PBB.',
        },
        {
          key: 'D',
          text: 'Kemenangan mutlak Partai Komunis Indonesia dalam Pemilihan Umum 1955',
          optionAnalysis:
            'Salah. Pemilu 1955 dimenangkan oleh 4 partai besar secara berimbang: PNI, Masyumi, Nahdlatul Ulama, dan PKI; tidak ada pemenang mutlak.',
        },
        {
          key: 'E',
          text: 'Tuntutan Tritura yang disuarakan oleh KAMI dan KAPI di depan Istana Merdeka',
          optionAnalysis:
            'Salah. Tritura (Tri Tuntutan Rakyat) disuarakan pada 10 Januari 1966 pasca-G30S, bukan tahun 1959.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Dekrit Presiden 5 Juli 1959 dilatarbelakangi oleh **kegagalan Dewan Konstituante** merumuskan konstitusi definitif pengganti UUDS 1950. Perdebatan ideologis antara dasar negara Islam dan Pancasila tidak pernah mencapai voting kuorum 2/3 suara yang disyaratkan Pasal 137 UUDS 1950. Demi mencegah krisis ketatanegaraan dan instabilitas politik yang berlarut-larut, Presiden Soekarno mengeluarkan dekrit yang berisi: (1) Pembubaran Konstituante, (2) Berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950, serta (3) Pembentukan MPRS dan DPAS.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TWK-08-HOTS-01',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Politik Etis & Dialektika Intelektual',
      stem: 'Kebijakan Politik Etis (1901) yang dijalankan pemerintah kolonial Belanda pada mulanya dirancang untuk memenuhi kebutuhan tenaga administrasi rendahan yang murah (ambtenaar) bagi perkebunan dan kantor pemerintahan kolonial. Namun, dalam perkembangannya, kebijakan edukasi tersebut menjadi senjata makan tuan bagi pemerintah kolonial karena ....',
      options: [
        {
          key: 'A',
          text: 'Lulusan sekolah kedokteran STOVIA dan sekolah pamong praja OSVIA memicu pemberontakan bersenjata serentak di seluruh keresidenan Jawa',
          optionAnalysis:
            'Salah. Para lulusan sekolah modern tidak melakukan pemberontakan bersenjata, melainkan membangun organisasi pergerakan modern, persuratkabaran, dan kesadaran politik.',
        },
        {
          key: 'B',
          text: 'Kaum terpelajar pribumi menyerap nilai-nilai modernitas barat tentang demokrasi, hak asasi, dan nasionalisme, lalu memanfaatkannya untuk merumuskan konsep kebangsaan dan melawan kolonialisme melalui organisasi modern',
          optionAnalysis:
            'Benar. Pendidikan Barat membekali generasi priyayi baru dengan literasi hukum, bahasa, dan filsafat emansipasi bangsa, mengubah nasib Hindia dari sekadar wilayah jajahan menjadi cita-cita "Indonesia Merdeka".',
        },
        {
          key: 'C',
          text: 'Pemerintah Belanda mengalami kebangkrutan keuangan karena biaya mendirikan sekolah-sekolah rakyat (Volksschool) melampaui pendapatan perkebunan swasta',
          optionAnalysis:
            'Salah. Anggaran pendidikan kolonial sesungguhnya sangat kecil dan diskriminatif; kebangkrutan kolonial bukan disebabkan oleh biaya pendidikan.',
        },
        {
          key: 'D',
          text: 'Seluruh lulusan sekolah kolonial langsung menolak tawaran menjadi pegawai negeri dan memilih mendirikan serikat buruh militan bawah tanah',
          optionAnalysis:
            'Salah. Sebagian besar lulusan tetap bekerja sebagai pegawai administrasi, guru, atau dokter, namun mereka aktif berorganisasi di waktu luang.',
        },
        {
          key: 'E',
          text: 'Ratu Wilhelmina secara sepihak mencabut hak monopoli VOC atas sistem pendidikan di Hindia Belanda',
          optionAnalysis:
            'Salah. VOC telah bangkrut dan dibubarkan pada 31 Desember 1799, jauh sebelum Politik Etis 1901 dicanangkan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Secara sosiologis dan historis, Politik Etis melahirkan paradoks kolonial. Niat awal pemerintah kolonial membuka sekolah seperti STOVIA, OSVIA, Kweekschool, dan THS (ITB) adalah untuk **mencetak tenaga administrasi murah (cheap labor)** yang terdidik dan loyal. Akan tetapi, akses terhadap pendidikan modern dan literatur pencerahan Eropa (seperti Revolusi Prancis, gagasan kedaulatan rakyat John Locke dan Rousseau) justru membuka wawasan kaum intelektual bumiputra (seperti Gunawan Mangunkusumo, Soetomo, Tjipto Mangoenkoesoemo) tentang persamaan hak. Mereka sadar bahwa sistem kolonialisme bersifat eksploitatif, lalu mendirikan organisasi modern untuk memperjuangkan kedaulatan bangsa.',
      },
    },
    {
      id: 'TWK-08-HOTS-02',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Evolusi Budi Utomo & Pergeseran Paradigma',
      stem: 'Meskipun Budi Utomo (1908) diakui sebagai pelopor pergerakan nasional, organisasi ini sempat mengalami kritik internal karena keanggotaannya pada awal berdiri hanya terbatas pada suku Jawa dan Madura, serta cenderung elitis. Pergeseran signifikan yang menunjukkan adaptasi Budi Utomo terhadap dinamika politik nasional terjadi ketika ....',
      options: [
        {
          key: 'A',
          text: 'Budi Utomo menyatakan diri berfusi dengan Partai Komunis Indonesia dan menolak jalur parlemen Volksraad',
          optionAnalysis:
            'Salah. Budi Utomo beraliran nasionalis moderat dan tidak pernah berfusi dengan PKI yang beraliran Marxis revolusioner.',
        },
        {
          key: 'B',
          text: 'Budi Utomo memprakarsai pembentukan Volksraad, memperluas jangkauan keanggotaan lintas etnis, hingga akhirnya berfusi dengan PBI mendirikan Partai Indonesia Raya (Parindra) pada 1935',
          optionAnalysis:
            'Benar. Budi Utomo berevolusi dari organisasi sosial-budaya elitis Jawa menjadi partai politik yang aktif di Dewan Rakyat (Volksraad) dan pada 1935 berfusi dengan Persatuan Bangsa Indonesia (PBI) pimpinan dr. Soetomo menjadi Parindra.',
        },
        {
          key: 'C',
          text: 'Budi Utomo memboikot total seluruh sekolah kolonial dan melarang anggotanya menggunakan bahasa Belanda',
          optionAnalysis:
            'Salah. Pemboikotan sistemik dan pendirian sekolah tandingan nasional dipelopori oleh Ki Hajar Dewantara melalui Perguruan Tamansiswa (1922).',
        },
        {
          key: 'D',
          text: 'Budi Utomo mengubah asas perjuangannya menjadi gerakan keagamaan militan anti-monarki Eropa',
          optionAnalysis:
            'Salah. Asas keagamaan massa dipelopori oleh Sarekat Islam (SI), bukan Budi Utomo.',
        },
        {
          key: 'E',
          text: 'Para pendiri Budi Utomo mengundurkan diri secara massal dan menyerahkan seluruh aset organisasi kepada pemerintah kolonial Belanda',
          optionAnalysis:
            'Salah. Organisasi Budi Utomo terus aktif hingga bermutasi menjadi Parindra pada 1935.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Budi Utomo mengalami metamorfosis bertahap. Kongres I Budi Utomo di Yogyakarta (Oktober 1908) menetapkan fokus gerakannya pada pendidikan dan kebudayaan untuk wilayah Jawa dan Madura di bawah kepemimpinan Adipati Tirtokusumo. Namun seiring munculnya Indische Partij dan Sarekat Islam yang lebih dinamis, Budi Utomo mulai membuka diri bagi seluruh rakyat Nusantara, menuntut milisi bumiputra (*Indie Weerbaar*), mengirim wakilnya ke Volksraad (Dewan Rakyat) tahun 1918, hingga akhirnya pada Desember 1935 **berfusi dengan Persatuan Bangsa Indonesia (PBI) membentuk Partai Indonesia Raya (Parindra)** yang berwawasan nasional.',
      },
    },
    {
      id: 'TWK-08-HOTS-03',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Indische Partij & Gagasan Nasionalisme Inklusif',
      stem: 'Indische Partij didirikan di Bandung pada 25 Desember 1912 oleh Tiga Serangkai (Douwes Dekker, dr. Tjipto Mangoenkoesoemo, dan Suwardi Suryaningrat). Karakteristik paling revolusioner dari Indische Partij yang membedakannya secara radikal dari organisasi pergerakan sezamannya adalah ....',
      options: [
        {
          key: 'A',
          text: 'Membatasi keanggotaan hanya untuk kaum Indo-Eropa keturunan Belanda murni guna menjaga kemurnian ideologi partai',
          optionAnalysis:
            'Salah. Indische Partij justru mengusung konsep kebangsaan inklusif yang terbuka bagi semua orang yang mengakui Hindia sebagai tanah airnya (baik Indo, pribumi bumiputra, maupun Tionghoa/Arab).',
        },
        {
          key: 'B',
          text: 'Menjadi partai politik pertama yang secara eksplisit mencantumkan tujuan kemerdekaan nasional (Indie los van Holland) dan menolak diskriminasi rasial melalui konsep "Indische Nationalisme"',
          optionAnalysis:
            'Benar. Indische Partij adalah pelopor partai politik sejati di Hindia Belanda yang secara tegas dan tanpa kompromi menuntut pemisahan diri/kemerdekaan dari Belanda ("Indie los van Holland") dengan asas nasionalisme Hindia yang menyatukan semua ras.',
        },
        {
          key: 'C',
          text: 'Mendapat restu dan subsidi anggaran penuh dari Gubernur Jenderal Idenburg untuk menjadi oposisi loyal di parlemen',
          optionAnalysis:
            'Salah. Pemerintah kolonial menolak pendaftaran status badan hukum Indische Partij pada Maret 1913 karena dianggap membahayakan ketertiban umum.',
        },
        {
          key: 'D',
          text: 'Memfokuskan perjuangan semata-mata pada bidang perdagangan rempah-rempah internasional',
          optionAnalysis:
            'Salah. Perjuangan dagang merupakan ciri Sarekat Dagang Islam (SDI), bukan Indische Partij.',
        },
        {
          key: 'E',
          text: 'Menyetujui perayaan 100 tahun kemerdekaan Belanda dari Prancis dan menggalang dana rakyat untuk pesta perayaan tersebut',
          optionAnalysis:
            'Salah. Suwardi Suryaningrat justru menulis pamflet satir pedas *"Als ik eens Nederlander was"* (Seandainya Aku Seorang Belanda) mengecam pungutan dana rakyat jajahan untuk merayakan kemerdekaan penjajah.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Indische Partij (IP) memiliki kedudukan istimewa dalam historiografi Indonesia karena merupakan **partai politik pertama** yang menyatakan tujuan politik secara gamblang: **Kemerdekaan Hindia dari Belanda (*Indie los van Holland*)**. Semboyannya *"Indie voor Indiers"* meletakkan fondasi nasionalisme modern yang melampaui sekat-sekat etnis dan ras, menyatukan penduduk bumiputra dan peranakan. Akibat radikalismenya dan pamflet satir Suwardi Suryaningrat *"Als ik eens Nederlander was"*, Tiga Serangkai diasingkan oleh pemerintah kolonial ke Belanda pada 1913.',
      },
    },
    {
      id: 'TWK-08-HOTS-04',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Manifesto Politik Perhimpunan Indonesia 1925',
      stem: 'Perhimpunan Indonesia (PI) yang berpusat di Belanda memegang peranan krusial sebagai "duta pergerakan" di fora internasional. Pada tahun 1925, Mohammad Hatta dan kawan-kawan mendeklarasikan Manifesto Politik 1925. Esensi filosofis terpenting dari Manifesto Politik 1925 tersebut bagi masa depan diplomasi Indonesia adalah ....',
      options: [
        {
          key: 'A',
          text: 'Kemerdekaan Indonesia harus dicapai dengan menggantungkan nasib sepenuhnya pada pertolongan tentara Sekutu di Liga Bangsa-Bangsa',
          optionAnalysis:
            'Salah. PI menganut prinsip kemandirian (self-reliance) dan non-kooperasi, bukan memohon belas kasihan bangsa asing.',
        },
        {
          key: 'B',
          text: 'Menegaskan bahwa masa depan rakyat Indonesia hanya dapat diwujudkan melalui kemerdekaan mutlak yang diperjuangkan sendiri oleh seluruh elemen bangsa yang bersatu, menolak ketergantungan pada kolonial (self-reliance), dan memopulerkan nama "Indonesia" di tingkat global',
          optionAnalysis:
            'Benar. Manifesto 1925 memuat empat pilar: Persatuan Nasional, Solidaritas, Non-kooperasi, dan Kemandirian (self-help). PI mengganti nama dari Indische Vereeniging menjadi Indonesische Vereeniging lalu Perhimpunan Indonesia untuk menegaskan identitas entitas politik berdaulat.',
        },
        {
          key: 'C',
          text: 'Menuntut agar Indonesia dimasukkan ke dalam wilayah Persemakmuran Kerajaan Belanda setara dengan Suriname',
          optionAnalysis:
            'Salah. PI menolak integrasi dalam Kerajaan Belanda dan menuntut pemisahan total menjadi negara merdeka.',
        },
        {
          key: 'D',
          text: 'Menolak pembentukan negara kesatuan dan mengusulkan federasi monarki di bawah kendali Sri Sultan Hamengkubuwono',
          optionAnalysis:
            'Salah. PI berorientasi republik demokratis modern.',
        },
        {
          key: 'E',
          text: 'Membubarkan seluruh serikat buruh di tanah air demi menjaga stabilitas harga komoditas ekspor',
          optionAnalysis:
            'Salah. PI justru menjalin hubungan erat dengan Liga Anti-Imperialisme dan serikat-serikat buruh internasional.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Manifesto Politik 1925 oleh Perhimpunan Indonesia di bawah kepemimpinan Mohammad Hatta merupakan **cetak biru ideologi kemerdekaan Indonesia**. Empat prinsip pokok manifesto ini adalah: (1) **Kesatuan Nasional** (mengesampingkan perbedaan sempit demi persatuan melawan penjajah), (2) **Solidaritas** (kesetiakawanan kaum terjajah sedunia), (3) **Non-kooperasi** (kemerdekaan bukan hadiah melainkan hak yang harus direbut dengan menolak bekerja sama dengan penjajah), dan (4) **Kemandirian (Self-reliance)**. PI juga berjasa besar memperkenalkan istilah ilmiah "Indonesia" (ciptaan J.R. Logan dan Adolf Bastian) menjadi entitas politik resmi penantang sebutan "Hindia Belanda".',
      },
    },
    {
      id: 'TWK-08-HOTS-05',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Kongres Pemuda II & Ikrar Sumpah Pemuda 1928',
      stem: 'Kongres Pemuda II tanggal 27–28 Oktober 1928 di Batavia membuahkan ikrar Sumpah Pemuda. Salah satu aspek paling visioner dalam ikrar tersebut adalah penetapan Bahasa Indonesia sebagai bahasa persatuan. Secara sosiologis dan politis, pemilihan Bahasa Melayu yang bertransformasi menjadi Bahasa Indonesia (bukan Bahasa Jawa yang mayoritas dituturkan pemuda saat itu) membuktikan kedewasaan sikap para pemuda karena ....',
      options: [
        {
          key: 'A',
          text: 'Pemerintah kolonial Belanda mewajibkan seluruh persidangan organisasi pergerakan menggunakan bahasa Melayu pasar',
          optionAnalysis:
            'Salah. Pemerintah kolonial lebih mengutamakan bahasa Belanda untuk elite birokrasi dan tidak mendikte hasil Kongres Pemuda.',
        },
        {
          key: 'B',
          text: 'Menghindari kesan hegemoni atau dominasi mayoritas suku tertentu, serta bahasa Melayu telah lama berfungsi sebagai lingua franca perdagangan antarpulau yang egaliter dan fleksibel',
          optionAnalysis:
            'Benar. Meskipun etnis Jawa merupakan mayoritas penduduk, para pemuda (termasuk wakil Jong Java) dengan legawa memilih Bahasa Melayu Riau sebagai cikal bakal Bahasa Indonesia agar tidak menciptakan tirani mayoritas kultural dan menjaga kohesi kesetaraan antarsuku.',
        },
        {
          key: 'C',
          text: 'Bahasa Jawa dilarang secara mutlak oleh panitia kongres pimpinan Soegondo Djojopoespito',
          optionAnalysis:
            'Salah. Kongres berlangsung demokratis dan tidak melarang penuturan bahasa daerah dalam pergaulan personal.',
        },
        {
          key: 'D',
          text: 'Bahasa Melayu memiliki kosakata teknis kedokteran dan hukum yang jauh lebih lengkap daripada seluruh bahasa Eropa saat itu',
          optionAnalysis:
            'Salah. Saat itu kosakata teknis modern Bahasa Melayu justru sedang dalam tahap perintisan dan adopsi.',
        },
        {
          key: 'E',
          text: 'Keputusan tersebut diambil atas mandat resmi dari perwakilan Ratu Belanda yang hadir di lokasi kongres',
          optionAnalysis:
            'Salah. Kongres diawasi ketat oleh polisi rahasia Belanda (PID) yang justru mencurigai ikrar persatuan tersebut.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Keputusan menetapkan Bahasa Indonesia sebagai bahasa persatuan pada butir ketiga Sumpah Pemuda 1928 mencerminkan **kebijaksanaan kenegarawanan tingkat tinggi**. Pemuda Jawa yang merupakan mayoritas anggota kongres tidak memaksakan bahasa daerahnya menjadi bahasa nasional demi mencegah kecemburuan etnis dan dominasi kelompok mayoritas. Bahasa Melayu dipilih karena status historisnya sebagai ***lingua franca*** (bahasa pergaulan dan perniagaan) di kepulauan Nusantara selama berabad-abad, tidak mengenal kasta/tingkatan tutur feodal yang kaku, serta bersifat inklusif bagi suku-suku lain.',
      },
    },
    {
      id: 'TWK-08-HOTS-06',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pendudukan Militer Jepang & Modal Fisik Kemerdekaan',
      stem: 'Pendudukan militer fasis Jepang (1942–1945) mendatangkan penderitaan dahsyat bagi rakyat Indonesia melalui romusha, jugun ianfu, dan pemerasan sumber daya alam. Namun demikian, secara tidak langsung pendudukan Jepang juga memberikan sumbangan krusial yang kelak sangat menentukan keberhasilan Indonesia dalam mempertahankan kemerdekaan secara bersenjata, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Jepang membangun ribuan pabrik amunisi dan senjata nuklir modern di pedalaman Jawa yang dihibahkan sepenuhnya kepada pemuda',
          optionAnalysis:
            'Salah. Jepang tidak membangun pabrik senjata nuklir di Indonesia.',
        },
        {
          key: 'B',
          text: 'Pelatihan militer dan semi-militer modern melalui PETA, Heiho, Keibodan, dan Seinendan yang melahirkan perwira-perwira tangguh cikal bakal Tentara Nasional Indonesia (TNI)',
          optionAnalysis:
            'Benar. Berbeda dengan Belanda yang tidak memberikan pendidikan militer komprehensif bagi pribumi jelata, Jepang melatih doktrin perang, strategi komando, dan kedisiplinan fisik ketat kepada ratusan ribu pemuda melalui PETA dan Heiho yang kemudian menjadi tulang punggung BKR/TKR/TNI (seperti Soedirman, Ahmad Yani, Soeharto).',
        },
        {
          key: 'C',
          text: 'Pemberian kemerdekaan secara cuma-cuma oleh Kaisar Hirohito sebelum bom atom dijatuhkan di Hiroshima',
          optionAnalysis:
            'Salah. Jepang tidak pernah memberikan kemerdekaan resmi kepada Indonesia sebelum menyerah pada 14 Agustus 1945.',
        },
        {
          key: 'D',
          text: 'Pembubaran paksa seluruh organisasi pergerakan Islam dan penghancuran pesantren-pesantren tradisional',
          optionAnalysis:
            'Salah. Jepang justru merangkul tokoh Islam dengan membentuk Masyumi dan kantor Shumubu untuk menggalang simpati umat Islam.',
        },
        {
          key: 'E',
          text: 'Penggantian seluruh birokrasi pemerintahan kolonial dengan pegawai berkebangsaan Jerman dan Italia',
          optionAnalysis:
            'Salah. Karena orang Belanda ditawan di kamp interniran, Jepang terpaksa menaikkan pangkat para pegawai bumiputra untuk memegang jabatan administrasi puncak.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Selama 350 tahun kolonialisme Belanda, rakyat pribumi dibatasi secara ketat dari kepemilikan senjata dan pelatihan taktik tempur (hanya segelintir yang direkrut menjadi serdadu rendahan KNIL). Sebaliknya, terdesak oleh Perang Pasifik, Jepang mendirikan badan-badan militer dan semi-militer seperti **PETA (Pembela Tanah Air)**, **Heiho**, **Seinendan**, dan **Fujinkai**. Pelatihan disiplin ksatria Jepang (*Bushido*), strategi perang gerilya, dan penguasaan senjata ini menjadi **modal militer konkret** bagi para pemuda saat membentuk Badan Keamanan Rakyat (BKR) / Tentara Keamanan Rakyat (TKR) untuk melucuti senjata tentara Jepang dan menghadapi agresi Sekutu/NICA.',
      },
    },
    {
      id: 'TWK-08-HOTS-07',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Dialektika Golongan Muda vs Golongan Tua Menuju Proklamasi',
      stem: 'Perbedaan sikap antara Golongan Muda (Chaerul Saleh, Sukarni, Wikana) dan Golongan Tua (Soekarno, Hatta) menjelang 17 Agustus 1945 bukanlah persoalan setuju atau menolak kemerdekaan, melainkan perdebatan mengenai tata cara dan legitimasi proklamasi. Mengapa Golongan Muda menolak keras pembacaan proklamasi dilakukan melalui rapat Panitia Persiapan Kemerdekaan Indonesia (PPKI)?',
      options: [
        {
          key: 'A',
          text: 'Karena Golongan Muda tidak diberi kursi anggota dalam struktur kepengurusan PPKI',
          optionAnalysis:
            'Salah. Penolakan bukan bermotif ambisi jabatan pribadi melainkan kalkulasi politis dan kehormatan bangsa di mata dunia internasional.',
        },
        {
          key: 'B',
          text: 'Karena PPKI dibentuk oleh pemerintah militer Jepang, sehingga proklamasi melalui PPKI akan dicap oleh Sekutu sebagai boneka/hadiah buatan fasis Jepang yang tidak sah secara hukum internasional',
          optionAnalysis:
            'Benar. Jika proklamasi diputuskan oleh PPKI (Dokuritsu Junbi Inkai), tentara Sekutu yang memenangkan Perang Dunia II berhak menganulir kemerdekaan tersebut sebagai rekayasa pihak fasis yang kalah perang. Kemerdekaan harus lahir murni dari revolusi rakyat Indonesia sendiri.',
        },
        {
          key: 'C',
          text: 'Karena ketua PPKI dijabat langsung oleh Jenderal Terauchi dari Markas Komando Asia Tenggara di Dalat',
          optionAnalysis:
            'Salah. Ketua PPKI adalah Ir. Soekarno dan wakilnya Drs. Moh. Hatta, bukan Jenderal Terauchi.',
        },
        {
          key: 'D',
          text: 'Karena anggota PPKI menolak Pancasila dan ingin memberlakukan kembali Undang-Undang Hindia Belanda',
          optionAnalysis:
            'Salah. Anggota PPKI adalah tokoh-tokoh pejuang kebangsaan yang justru mengesahkan UUD 1945 pada 18 Agustus 1945.',
        },
        {
          key: 'E',
          text: 'Karena naskah proklamasi telah ditandatangani terlebih dahulu oleh Kaisar Jepang di Tokyo',
          optionAnalysis:
            'Salah. Naskah proklamasi dirumuskan di Jakarta pada 17 Agustus 1945 dini hari oleh Soekarno, Hatta, dan Subardjo.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Golongan Muda menghendaki agar proklamasi dilakukan di luar kerangka PPKI. Pertimbangan strategisnya adalah **aspek hukum dan legitimasi internasional di mata Sekutu**. Jepang telah menyerah tanpa syarat kepada Sekutu pada 14 Agustus 1945, sehingga Jepang di Hindia Belanda terikat status quo (tidak boleh mengubah peta politik). Apabila proklamasi dilakukan melalui PPKI (badan yang diresmikan Marsekal Terauchi pada 7 Agustus 1945), Belanda dan Sekutu akan dengan mudah mendelegitimasi kemerdekaan Indonesia sebagai "produk kolaborator fasis buatan Jepang". Oleh sebab itu, naskah proklamasi akhirnya ditandatangani atas nama "Bangsa Indonesia", bukan atas nama PPKI.',
      },
    },
    {
      id: 'TWK-08-HOTS-08',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Sidang PPKI 18–19 Agustus 1945 & Kelengkapan Negara',
      stem: 'Setelah Proklamasi Kemerdekaan 17 Agustus 1945 dikumandangkan, Indonesia secara de facto telah merdeka, namun belum memiliki struktur pemerintahan dan konstitusi yang definitif. Sidang PPKI tanggal 18 Agustus 1945 mengambil tiga keputusan historis untuk memenuhi syarat formal berdirinya suatu negara, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Membentuk DPR hasil pemilu, mendirikan Bank Indonesia, dan mengangkat Jenderal Soedirman sebagai Panglima Besar TKR',
          optionAnalysis:
            'Salah. DPR hasil pemilu baru terbentuk tahun 1955, Bank Indonesia berdiri tahun 1953 menggantikan De Javasche Bank, dan Soedirman terpilih pada November 1945.',
        },
        {
          key: 'B',
          text: 'Mengesahkan UUD 1945, memilih Ir. Soekarno sebagai Presiden dan Drs. Moh. Hatta sebagai Wakil Presiden, serta membentuk Komite Nasional Indonesia Pusat (KNIP) untuk membantu presiden sebelum MPR terbentuk',
          optionAnalysis:
            'Benar. Tiga keputusan mutlak sidang PPKI 18 Agustus 1945 adalah: (1) Mengesahkan UUD 1945, (2) Memilih Presiden dan Wakil Presiden Republik Indonesia secara aklamasi atas usulan Otto Iskandardinata, dan (3) Membentuk Komite Nasional.',
        },
        {
          key: 'C',
          text: 'Membagi wilayah Indonesia menjadi 8 provinsi, menetapkan 12 departemen kementerian, dan membubarkan laskar pemuda',
          optionAnalysis:
            'Salah. Pembagian 8 provinsi dan 12 departemen adalah hasil sidang PPKI hari kedua pada 19 Agustus 1945.',
        },
        {
          key: 'D',
          text: 'Menandatangani nota perdamaian dengan komandan militer Sekutu dan memulangkan seluruh warga sipil Jepang',
          optionAnalysis:
            'Salah. PPKI tidak menandatangani nota perdamaian dengan Sekutu pada 18 Agustus 1945.',
        },
        {
          key: 'E',
          text: 'Menetapkan mata uang ORI (Oeang Republik Indonesia) dan membentuk Komisi Yudisial',
          optionAnalysis:
            'Salah. ORI resmi beredar pada Oktober 1946 dan Komisi Yudisial baru dibentuk pasca-Amandemen UUD 1945 tahun 2001.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Berdasarkan teori hukum tata negara, berdirinya negara berdaulat memerlukan wilayah, rakyat, pemerintah yang berdaulat, dan pengakuan negara lain. Pada sidang **18 Agustus 1945**, PPKI melengkapi instrumen konstitusional tersebut dengan: (1) **Mengesahkan UUD 1945** (setelah merevisi tujuh kata Piagam Jakarta dan beberapa pasal terkait), (2) **Memilih Ir. Soekarno sebagai Presiden dan Drs. Mohammad Hatta sebagai Wakil Presiden** atas usul Otto Iskandardinata, dan (3) **Membentuk Komite Nasional** untuk membantu tugas presiden sementara waktu sesuai Aturan Peralihan Pasal IV UUD 1945 sebelum terbentuknya MPR/DPR.',
      },
    },
    {
      id: 'TWK-08-HOTS-09',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Perjanjian Renville & Tragedi Politik Internal',
      stem: 'Perjanjian Renville (17 Januari 1948) yang ditandatangani di atas kapal perang Amerika Serikat menimbulkan gejolak sosial-politik yang sangat dahsyat di dalam negeri Republik Indonesia. Dampak politik paling kritis di ranah domestik pasca-penandatanganan perjanjian tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Pengunduran diri Mohammad Hatta dari jabatan Wakil Presiden RI dan pembubaran Markas Besar TNI',
          optionAnalysis:
            'Salah. Mohammad Hatta tidak mundur; justru Hatta ditunjuk Presiden Soekarno memimpin kabinet presidensial darurat menggantikan Amir Sjarifuddin.',
        },
        {
          key: 'B',
          text: 'Jatuhnya Kabinet Amir Sjarifuddin akibat mosi tidak percaya partai-partai oposisi (Masyumi & PNI), yang kemudian memicu Amir Sjarifuddin membentuk Front Demokrasi Rakyat (FDR) dan berujung pada Pemberontakan PKI Madiun 1948',
          optionAnalysis:
            'Benar. Kesepakatan Renville yang sangat merugikan wilayah RI membuat Amir Sjarifuddin kehilangan legitimasi politik dan jatuh dari kursi PM. Amir yang kecewa lalu memimpin oposisi radikal bersama Musso dalam FDR-PKI hingga meletus pemberontakan berdarah di Madiun pada September 1948.',
        },
        {
          key: 'C',
          text: 'Belanda langsung menarik seluruh tentaranya dari wilayah Jawa Barat dan mengakui kedaulatan RI 100%',
          optionAnalysis:
            'Salah. Belanda justru memperluas wilayah pendudukannya di balik Garis Van Mook dan kemudian melancarkan Agresi Militer Belanda II pada Desember 1948.',
        },
        {
          key: 'D',
          text: 'Pembatalan status Daerah Istimewa Yogyakarta dan pemindahan ibu kota kembali ke Jakarta secara paksa',
          optionAnalysis:
            'Salah. Ibu kota RI tetap bertahan di Yogyakarta hingga Agresi Militer II Belanda melumpuhkannya pada akhir 1948.',
        },
        {
          key: 'E',
          text: 'Bergabungnya Divisi Siliwangi ke dalam dinas ketentaraan Kerajaan Belanda (KNIL)',
          optionAnalysis:
            'Salah. Divisi Siliwangi mematuhi perintah hijrah berjalan kaki (long march) dari Jawa Barat menuju kantong pertahanan RI di Yogyakarta dan Jawa Tengah, tetap setia kepada NKRI.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Klausul Perjanjian Renville sangat merugikan pihak Republik Indonesia karena mengakui **Garis Status Quo Van Mook**, yang mengharuskan sekitar 35.000 prajurit TNI (khususnya Divisi Siliwangi) ditarik mundur ("hijrah") dari daerah-daerah kantong di Jawa Barat dan Jawa Timur ke wilayah RI yang tersisa di Yogyakarta dan sekitarnya. Akibat kompromi yang dianggap memalukan ini, koalisi partai pendukung menarik dukungan hingga **Kabinet Amir Sjarifuddin jatuh pada 23 Januari 1948**. Amir Sjarifuddin bergeser ke kubu oposisi garis keras dengan mendirikan Front Demokrasi Rakyat (FDR) yang bersekutu dengan Musso, dan pada September 1948 meletuskan Pemberontakan PKI Madiun di tengah ancaman agresi Belanda.',
      },
    },
    {
      id: 'TWK-08-HOTS-10',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Eksistensi PDRI & Serangan Umum 1 Maret 1949',
      stem: 'Ketika Yogyakarta diserbu dalam Agresi Militer Belanda II (19 Desember 1948) dan para pemimpin tertinggi negara (Soekarno, Hatta, Sjahrir) ditawan, Republik Indonesia tidak runtuh. Penyelamatan kontinuitas eksistensi kedaulatan negara secara hukum tatanegara dan diplomasi internasional saat itu bertumpu pada ....',
      options: [
        {
          key: 'A',
          text: 'Intervensi militer langsung pasukan perdamaian PBB yang mendarat di Lapangan Udara Maguwo',
          optionAnalysis:
            'Salah. Pasukan PBB tidak pernah mengirim kontingen militer bersenjata untuk berperang melawan Belanda di Yogyakarta.',
        },
        {
          key: 'B',
          text: 'Pemberian mandat kawat radio kepada Mr. Sjafruddin Prawiranegara di Bukittinggi untuk membentuk Pemerintah Darurat Republik Indonesia (PDRI), didukung instruksi cadangan kepada Maramis dan Palar di New Delhi',
          optionAnalysis:
            'Benar. Sebelum ditawan, Presiden Soekarno dan Wapres Hatta menggelar sidang kabinet kilat dan mengirim mandat radio kepada Sjafruddin Prawiranegara untuk mendirikan PDRI di Sumatra Barat. Keberadaan PDRI mematahkan propaganda Belanda di forum Dewan Keamanan PBB bahwa Republik Indonesia sudah punah.',
        },
        {
          key: 'C',
          text: 'Penyerahan kekuasaan eksekutif kepada Jenderal Simon Spoor selaku pimpinan tentara Belanda di Batavia',
          optionAnalysis:
            'Salah. Jenderal Spoor adalah komandan operasi agresi militer Belanda yang memusuhi kedaulatan RI.',
        },
        {
          key: 'D',
          text: 'Penggabungan sisa kabinet RI ke dalam struktur militer Uni Soviet di Moskow',
          optionAnalysis:
            'Salah. Pemerintah RI tidak mengungsi ke Moskow; jalur diplomasi internasional berpusat di New Delhi dan forum PBB di Lake Success/New York.',
        },
        {
          key: 'E',
          text: 'Keputusan Sri Sultan Hamengkubuwono IX untuk membubarkan Kesultanan Yogyakarta dan bergabung ke pihak Belanda',
          optionAnalysis:
            'Salah. Sri Sultan Hamengkubuwono IX teguh menolak bujukan Belanda, mengunci pintu keraton, dan menyokong logistik gerilya Panglima Besar Soedirman.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Keberadaan **PDRI (Pemerintah Darurat Republik Indonesia)** di bawah Mr. Sjafruddin Prawiranegara (22 Desember 1948 – 13 Juli 1949) merupakan mata rantai penyelamat kedaulatan NKRI yang paling menentukan. Di saat Belanda mengklaim bahwa "Republik Indonesia telah musnah dan Soekarno-Hatta telah ditangkap", PDRI menjalankan roda pemerintahan dari rimba Sumatra Barat dan memimpin perlawanan bersenjata. Dipadukan dengan **Serangan Umum 1 Maret 1949** di Yogyakarta (diprakarsai Sri Sultan HB IX dan dipimpin Letkol Soeharto) yang menduduki ibu kota selama 6 jam, dunia internasional tersentak dan Dewan Keamanan PBB memaksa Belanda kembali ke meja perundingan (Roem-Roijen).',
      },
    },
    {
      id: 'TWK-08-HOTS-11',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Konferensi Meja Bundar & Beban Finansial RIS',
      stem: 'Konferensi Meja Bundar (KMB) di Den Haag tahun 1949 berhasil memaksa Belanda mengakui kedaulatan Republik Indonesia Serikat (RIS). Meskipun merupakan kemenangan diplomasi puncak, delegasi RIS yang dipimpin Drs. Mohammad Hatta terpaksa menyetujui kompromi ekonomi-finansial yang sangat berat, yaitu ....',
      options: [
        {
          key: 'A',
          text: 'Menyerahkan kepemilikan seluruh ladang minyak di Sumatra Selatan kepada perusahaan negara Belanda secara cuma-cuma',
          optionAnalysis:
            'Salah. Tidak ada klausul penyerahan ladang minyak secara cuma-cuma dalam kesepakatan KMB.',
        },
        {
          key: 'B',
          text: 'Menanggung beban pengalihan utang pemerintah Hindia Belanda sebesar 4,3 miliar gulden serta penundaan penyelesaian status Irian Barat selama satu tahun',
          optionAnalysis:
            'Benar. Poin paling alot dalam KMB adalah masalah utang Hindia Belanda. Belanda menuntut RIS menanggung 6,5 miliar gulden, yang setelah negosiasi alot dipangkas menjadi 4,3 miliar gulden (termasuk biaya operasi militer Belanda melawan rakyat Indonesia). Selain itu masalah status kedaulatan Irian Barat ditangguhkan perundingannya 1 tahun kemudian.',
        },
        {
          key: 'C',
          text: 'Membayar ganti rugi seluruh kapal perang Belanda yang tenggelam selama Perang Dunia II di Laut Jawa',
          optionAnalysis:
            'Salah. RIS tidak dibebani ganti rugi kapal perang Perang Dunia II yang tenggelam oleh tentara Jepang.',
        },
        {
          key: 'D',
          text: 'Mengadopsi mata uang gulden sebagai satu-satunya alat pembayaran yang sah di seluruh wilayah RIS hingga tahun 1999',
          optionAnalysis:
            'Salah. RIS memiliki hak menerbitkan mata uang sendiri (uang Republik Indonesia Serikat / uang De Javasche Bank).',
        },
        {
          key: 'E',
          text: 'Menempatkan tentara marinir Belanda sebagai pengawal tetap Istana Kepresidenan di Jakarta',
          optionAnalysis:
            'Salah. Pasukan KNIL dibubarkan dan tentara Belanda ditarik mundur bertahap dari tanah air.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'KMB (23 Agustus – 2 November 1949) menghasilkan pengakuan kedaulatan tanpa syarat kepada Republik Indonesia Serikat selambat-lambatnya akhir Desember 1949. Namun, terdapat **dua kompromi pahit** yang terpaksa diterima Mohammad Hatta demi tercapainya kedaulatan politik: (1) **Beban Utang Finansial**: RIS diwajibkan menanggung utang peninggalan pemerintah kolonial Hindia Belanda sebesar 4,3 miliar gulden yang membebani kas APBN awal kemerdekaan, dan (2) **Status Irian Barat**: Belanda menolak menyerahkan Papua Barat secara langsung dan memaksakan klausul bahwa status wilayah tersebut akan diselesaikan dalam waktu 1 tahun setelah penyerahan kedaulatan (yang kelak diingkari Belanda hingga memicu konfrontasi Trikora 1961–1962).',
      },
    },
    {
      id: 'TWK-08-HOTS-12',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Pembubaran RIS Menuju Kembali ke NKRI 1950',
      stem: 'Bentuk negara Republik Indonesia Serikat (RIS) bentukan Belanda pasca-KMB hanya mampu bertahan kurang dari 8 bulan (Desember 1949 hingga Agustus 1950). Alasan sosiopolitik mendasar mengapa negara-negara bagian RIS (seperti Negara Pasundan, Negara Madura, Negara Sumatra Timur) secara sukarela membubarkan diri dan melebur kembali ke dalam Negara Kesatuan Republik Indonesia (NKRI) adalah ....',
      options: [
        {
          key: 'A',
          text: 'Adanya ancaman serangan militer besar-besaran dari angkatan bersenjata Amerika Serikat jika menolak bersatu',
          optionAnalysis:
            'Salah. Amerika Serikat tidak pernah mengancam militer terhadap negara-negara bagian RIS.',
        },
        {
          key: 'B',
          text: 'Rakyat di negara-negara bagian menyadari bahwa sistem federal adalah strategi "Devide et Impera" bentukan Van Mook untuk memecah belah bangsa, serta kuatnya aspirasi persatuan nasional yang dijiwai Proklamasi 17 Agustus 1945',
          optionAnalysis:
            'Benar. Negara-negara federal bentukan Belanda tidak memiliki akar legitimasi kultural di mata rakyat bumiputra. Rakyat memandang negara boneka tersebut sebagai rekayasa kolonial untuk mengepung RI Yogyakarta. Tokoh seperti Mohammad Natsir melalui "Mosi Integral Natsir" (3 April 1950) berhasil meyakinkan parlemen RIS untuk melebur kembali menjadi NKRI pada 17 Agustus 1950.',
        },
        {
          key: 'C',
          text: 'Keputusan sepihak Ratu Juliana dari Belanda yang membatalkan seluruh piagam pembentukan RIS',
          optionAnalysis:
            'Salah. Belanda justru menghendaki RIS tetap bertahan dalam bentuk federal agar pengaruh politiknya tidak hilang.',
        },
        {
          key: 'D',
          text: 'Terjadinya kebangkrutan ekonomi massal di mana seluruh negara bagian kehabisan stok beras',
          optionAnalysis:
            'Salah. Masalah utama adalah legitimasi politik dan tuntutan integrasi nasional rakyat, bukan krisis kelaparan beras.',
        },
        {
          key: 'E',
          text: 'Instruksi dari Mahkamah Internasional di Den Haag yang menyatakan sistem federasi di Asia Tenggara ilegal',
          optionAnalysis:
            'Salah. Mahkamah Internasional tidak pernah mengeluarkan putusan tentang status ilegalitas federasi RIS.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Negara federal RIS dibentuk melalui politik pecah belah (*divide et impera*) Letnan Gubernur Jenderal H.J. van Mook melalui Konferensi Malino (1946) untuk memperlemah posisi RI. Pasca-penyerahan kedaulatan, gelombang demonstrasi rakyat di berbagai negara bagian menuntut pembubaran negara federal dan kembali ke NKRI. Puncaknya pada 3 April 1950, Ketua Fraksi Masyumi di Parlemen RIS, **Mohammad Natsir, menyampaikan pidato legendaris "Mosi Integral Natsir"** yang menawarkan solusi kompromi bermartabat agar seluruh negara bagian melebur kembali. Pada **17 Agustus 1950**, Presiden Soekarno secara resmi mengumumkan pembubaran RIS dan kembalinya Indonesia ke bentuk **Negara Kesatuan Republik Indonesia (NKRI)** dengan konstitusi UUDS 1950.',
      },
    },
    {
      id: 'TWK-08-HOTS-13',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Penyimpangan Konstitusional Era Demokrasi Terpimpin',
      stem: 'Era Demokrasi Terpimpin (1959–1965) dimulai dengan semangat mengembalikan kemurnian UUD 1945 pasca-Dekrit Presiden 5 Juli 1959. Namun dalam praktiknya, kekuasaan negara bergeser menjadi sangat sentralistik di tangan presiden dan melahirkan sejumlah penyimpangan konstitusional berat terhadap UUD 1945, antara lain ....',
      options: [
        {
          key: 'A',
          text: 'Pengangkatan Presiden Soekarno sebagai Presiden Seumur Hidup melalui Tap MPRS No. III/MPRS/1963 dan pembubaran DPR hasil Pemilu 1955 oleh Presiden pada 1960',
          optionAnalysis:
            'Benar. UUD 1945 (asli) Pasal 7 menegaskan masa jabatan presiden adalah 5 tahun dan dapat dipilih kembali. Mengangkat presiden seumur hidup adalah pelanggaran terang-terangan. Selain itu, presiden tidak memiliki wewenang membubarkan DPR; pembubaran DPR Pemilu 1955 karena menolak RAPBN yang diajukan pemerintah lalu menggantinya dengan DPR-GR bentukan presiden merupakan distorsi prinsip check and balances.',
        },
        {
          key: 'B',
          text: 'Pemberian otonomi daerah seluas-luasnya hingga setiap kabupaten memiliki wewenang mencetak uang rupiah sendiri',
          optionAnalysis:
            'Salah. Era Demokrasi Terpimpin bersifat ultra-sentralistik, bukan desentralistis.',
        },
        {
          key: 'C',
          text: 'Penyerahan kendali peradilan pidana nasional kepada hakim-hakim Mahkamah Militer Belanda',
          optionAnalysis:
            'Salah. Pengaruh Belanda telah diputus total pasca-nasionalisasi perusahaan Belanda tahun 1957–1958.',
        },
        {
          key: 'D',
          text: 'Penerapan sistem monarki konstitusional dengan menobatkan Soekarno sebagai Raja Nusantara',
          optionAnalysis:
            'Salah. Indonesia tetap berbentuk republik, bukan monarki.',
        },
        {
          key: 'E',
          text: 'Pelaksanaan pemilihan umum langsung secara serentak setiap 2 tahun sekali di bawah pengawasan KPU',
          optionAnalysis:
            'Salah. Sepanjang era Demokrasi Terpimpin tidak pernah diselenggarakan pemilihan umum sama sekali.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Penyimpangan konstitusional pada masa Demokrasi Terpimpin (1959–1965) yang paling mendasar adalah: (1) **Pelanggaran Pasal 7 UUD 1945**: Pengangkatan Ir. Soekarno sebagai Presiden Seumur Hidup berdasarkan Tap MPRS No. III/MPRS/1963, (2) **Pelanggaran Kedudukan Lembaga Perwakilan**: Presiden membubarkan DPR hasil Pemilu 1955 melalui Penpres No. 3/1960 karena menolak RAPBN 1960 dan membentuk DPR-GR yang anggotanya ditunjuk presiden, (3) **Perangkapan Jabatan Kehakiman & Legislatif**: Pimpinan MPRS dan DPR-GR serta Ketua Mahkamah Agung diangkat menjadi menteri kabinet (pelanggaran pemisahan trias politica), dan (4) **Konsep Nasakon** (Nasionalis, Agama, Komunis) yang dipaksakan sebagai doktrin mutlak kenegaraan.',
      },
    },
    {
      id: 'TWK-08-HOTS-14',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Trilogi Pembangunan & Dinamika Orde Baru',
      stem: 'Pemerintahan Orde Baru di bawah Presiden Soeharto menaruh prioritas absolut pada pencapaian stabilitas politik demi menggerakkan pertumbuhan ekonomi melalui konsep Trilogi Pembangunan. Dampak struktural dari penerapan konsep "Massa Mengambang" (Floating Mass) dan kebijakan Fusi Partai Politik tahun 1973 pada masa tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Terbukanya kebebasan seluas-luasnya bagi pembentukan ratusan partai politik baru hingga ke tingkat desa',
          optionAnalysis:
            'Salah. Kebijakan Orde Baru justru membatasi partai politik secara ketat menjadi hanya 3 kontestan dan melarang aktivitas politik praktis di tingkat pedesaan.',
        },
        {
          key: 'B',
          text: 'Depolitisasi masyarakat di tingkat pedesaan agar fokus pada sektor pertanian/ekonomi tanpa gangguan ideologi partisan, serta penyederhanaan partai politik menjadi 3 kontestan (PPP, PDI, dan Golkar) yang memperkuat dominasi hegemoni kekuasaan pemerintah',
          optionAnalysis:
            'Benar. Kebijakan "floating mass" melarang partai politik mendirikan cabang di tingkat kecamatan dan desa (rakyat desa hanya boleh menyalurkan suara saat pemilu 5 tahun sekali). Fusi 1973 menggabungkan 4 partai Islam ke PPP dan 5 partai non-Islam ke PDI, sementara Golkar didukung penuh oleh birokrasi dan ABRI (jalur A-B-G) sehingga memenangkan seluruh pemilu Orde Baru.',
        },
        {
          key: 'C',
          text: 'Terjadinya pergantian kabinet dan perdana menteri setiap enam bulan sekali akibat oposisi parlemen',
          optionAnalysis:
            'Salah. Pergantian kabinet berkala adalah ciri Demokrasi Parlementer (1950–1959), bukan Orde Baru yang sangat stabil.',
        },
        {
          key: 'D',
          text: 'Dihapuskannya lembaga kepresidenan dan penyerahan kekuasaan eksekutif kepada Majelis Pertimbangan Agung',
          optionAnalysis:
            'Salah. Lembaga kepresidenan justru menjadi poros kekuasaan tertinggi yang sangat dominan (executive heavy).',
        },
        {
          key: 'E',
          text: 'Pemberlakuan kembali Konstitusi RIS 1949 untuk mengakomodasi aspirasi otonomi daerah',
          optionAnalysis:
            'Salah. Orde Baru mengklaim melaksanakan UUD 1945 secara murni dan konsekuen; Konstitusi RIS tidak pernah dihidupkan lagi.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Trilogi Pembangunan Orde Baru (Stabilitas Politik dan Keamanan, Pertumbuhan Ekonomi, serta Pemerataan Pembangunan) diiringi oleh rekayasa politik ketat: (1) **Fusi Partai Politik 1973** melalui UU No. 3 Tahun 1975 menyederhanakan kontestan pemilu menjadi 3 wadah: **PPP** (peleburan NU, Parmusi, PSII, Perti), **PDI** (peleburan PNI, Parkindo, Partai Katolik, IPKI, Murba), dan **Golongan Karya (Golkar)**. (2) **Kebijakan Massa Mengambang (*Floating Mass*)** melarang rakyat di tingkat desa terlibat dalam politik kepartaian di luar masa kampanye pemilu dengan dalih agar mereka tidak terpolarisasi dan berkonsentrasi pada program swasembada pangan. Mekanisme ini memastikan hegemoni kekuasaan Orde Baru bertahan stabil selama 32 tahun.',
      },
    },
    {
      id: 'TWK-08-HOTS-15',
      moduleId: 'TWK-08',
      category: 'TWK',
      tier: 'HOTS',
      subTopicTag: 'Enam Agenda Pokok Reformasi 1998',
      stem: 'Krisis multidimensi yang memuncak pada Mei 1998 memicu gerakan demonstrasi mahasiswa secara masif yang berhasil memaksa Presiden Soeharto mengundurkan diri pada 21 Mei 1998. Gerakan mahasiswa merumuskan "Enam Agenda Reformasi 1998". Agenda reformasi yang bertujuan utama menghentikan dominasi peran militer dalam kancah perpolitikan sipil dan birokrasi pemerintahan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Penghapusan Dwi Fungsi ABRI',
          optionAnalysis:
            'Benar. Konsep Dwi Fungsi ABRI (pertahanan keamanan sekaligus kekuatan sosial-politik) yang dicetuskan Jenderal A.H. Nasution pada masa Orde Baru memungkinkan perwira militer aktif menjabat bupati, gubernur, menteri, hingga anggota DPR Fraksi ABRI. Penghapusan Dwi Fungsi ABRI mengembalikan tentara menjadi kekuatan profesional pertahanan negara (TNI) dan memisahkan Polri dari ABRI (Tap MPR No. VI/MPR/2000).',
        },
        {
          key: 'B',
          text: 'Pemberian amnesti massal bagi narapidana kejahatan korporasi perbankan BLBI',
          optionAnalysis:
            'Salah. Reformasi justru menuntut penegakan hukum dan pemberantasan KKN, bukan memberi pengampunan koruptor.',
        },
        {
          key: 'C',
          text: 'Pembubaran Dewan Perwakilan Daerah (DPD) dan pembentukan senat federal',
          optionAnalysis:
            'Salah. DPD justru lahir sebagai produk Amandemen UUD 1945 pasca-reformasi tahun 2001 untuk mewakili daerah.',
        },
        {
          key: 'D',
          text: 'Pelaksanaan swastanisasi seluruh Badan Usaha Milik Negara kepada pihak investor asing',
          optionAnalysis:
            'Salah. Swastanisasi/privatisasi BUMN bukan salah satu dari 6 agenda pokok Reformasi 1998.',
        },
        {
          key: 'E',
          text: 'Pemberlakuan kembali Piagam Jakarta sebagai naskah resmi Pembukaan UUD 1945',
          optionAnalysis:
            'Salah. Kesepakatan dasar MPR dalam amandemen konstitusi reformasi menegaskan untuk tidak mengubah Pembukaan UUD 1945.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Gerakan Reformasi Mei 1998 melahirkan **6 Agenda Pokok Reformasi**: (1) **Suksesi kepemimpinan nasional**, (2) **Amandemen UUD 1945** untuk membatasi kekuasaan presiden yang *executive heavy*, (3) **Pemberantasan Korupsi, Kolusi, dan Nepotisme (KKN)**, (4) **Penghapusan Dwi Fungsi ABRI** untuk menegakkan supremasi sipil (*civilian supremacy*), (5) **Penegakan supremasi hukum dan jaminan HAM**, serta (6) **Pelaksanaan Otonomi Daerah** seluas-luasnya guna mencegah disintegrasi bangsa. Agenda penghapusan Dwi Fungsi ABRI berhasil direalisasikan dengan penarikan fraksi TNI/Polri dari parlemen, pemisahan kelembagaan TNI dan Polri, serta larangan bagi perwira aktif menduduki jabatan struktural birokrasi sipil.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TWK-08-01',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Sebutkan 3 pilar Politik Etis (Trias van Deventer) tahun 1901!',
      back: '1. Irigasi (pengairan sawah)\n2. Emigrasi (pemindahan penduduk ke luar Jawa)\n3. Edukasi (pendidikan bagi kaum pribumi)',
      memoryHook: 'Trias van Deventer = I-E-E (Irigasi, Emigrasi, Edukasi). Edukasi melahirkan kaum terpelajar.',
    },
    {
      id: 'FC-TWK-08-02',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Mengapa tanggal 20 Mei (kelahiran Budi Utomo 1908) ditetapkan sebagai Hari Kebangkitan Nasional?',
      back: 'Menandai pergeseran strategi perjuangan dari fisik-kedaerahan menjadi perjuangan modern berbasis organisasi terstruktur dan kesadaran nasional.',
      memoryHook: '20 Mei 1908 = Budi Utomo = Awal Pergerakan Modern Berorganisasi.',
    },
    {
      id: 'FC-TWK-08-03',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Siapa tokoh Tiga Serangkai pendiri Indische Partij (1912) dan apa semboyannya?',
      back: '1. E.F.E. Douwes Dekker (Danudirja Setiabudi)\n2. dr. Tjipto Mangoenkoesoemo\n3. Suwardi Suryaningrat (Ki Hajar Dewantara)\nSemboyan: "Indie voor Indiers" (Hindia untuk orang Hindia).',
      memoryHook: 'Tiga Serangkai IP = Douwes Dekker + Tjipto + Suwardi (Partai politik pertama menuntut merdeka).',
    },
    {
      id: 'FC-TWK-08-04',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Sebutkan 4 prinsip utama Manifesto Politik Perhimpunan Indonesia (PI) tahun 1925 di Belanda!',
      back: '1. Kesatuan Nasional (mengikis kedaerahan)\n2. Solidaritas (kesetiakawanan bangsa terjajah)\n3. Non-kooperasi (menolak kerja sama dengan penjajah)\n4. Kemandirian / Self-reliance (kemerdekaan diraih atas kekuatan sendiri)',
      memoryHook: 'PI 1925 = K-S-N-K (Kesatuan, Solidaritas, Non-kooperasi, Kemandirian) + populerkan kata "Indonesia".',
    },
    {
      id: 'FC-TWK-08-05',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Tuliskan bunyi lengkap ikrar tiga butir Sumpah Pemuda 28 Oktober 1928!',
      back: '1. Bertumpah darah yang satu, tanah Indonesia.\n2. Berbangsa yang satu, bangsa Indonesia.\n3. Menjunjung bahasa persatuan, bahasa Indonesia.',
      memoryHook: 'Satu Nusa (Tanah), Satu Bangsa, Menjunjung Bahasa Persatuan (Bahasa Indonesia).',
    },
    {
      id: 'FC-TWK-08-06',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Apa tujuan utama para pemuda membawa Soekarno-Hatta ke Rengasdengklok pada 16 Agustus 1945?',
      back: 'Menjauhkan dwitunggal dari pengaruh janji kemerdekaan Jepang, memastikan proklamasi dilakukan atas kekuatan bangsa sendiri, bukan via PPKI bentukan Jepang.',
      memoryHook: 'Rengasdengklok = Mengisolasi Soekarno-Hatta dari campur tangan Jepang agar merdeka mandiri.',
    },
    {
      id: 'FC-TWK-08-07',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Sebutkan 3 keputusan pokok Sidang PPKI pertama pada 18 Agustus 1945!',
      back: '1. Mengesahkan UUD 1945\n2. Memilih Ir. Soekarno sebagai Presiden & Drs. Moh. Hatta sebagai Wapres\n3. Membentuk Komite Nasional (KNIP) untuk membantu tugas presiden sementara',
      memoryHook: 'PPKI 18 Ags = UUD 1945 Sah + Presiden/Wapres Terpilih + KNIP Dibentuk.',
    },
    {
      id: 'FC-TWK-08-08',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Berapakah wilayah kekuasaan de facto RI yang diakui Belanda dalam Perjanjian Linggarjati (1946–1947)?',
      back: 'Hanya 3 pulau: Jawa, Madura, dan Sumatra.',
      memoryHook: 'Linggarjati = De facto J-M-S (Jawa, Madura, Sumatra).',
    },
    {
      id: 'FC-TWK-08-09',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Apa konsekuensi militer dan politik dari Perjanjian Renville (1948) bagi Republik Indonesia?',
      back: '1. Militer: TNI terpaksa hijrah (mundur) dari kantong gerilya di balik Garis Van Mook ke Yogyakarta.\n2. Politik: Jatuhnya Kabinet Amir Sjarifuddin akibat mosi tidak percaya.',
      memoryHook: 'Renville = Garis Van Mook + Hijrah Siliwangi + Kabinet Amir Sjarifuddin tumbang.',
    },
    {
      id: 'FC-TWK-08-10',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Siapa ketua PDRI di Bukittinggi dan apa peran vitalnya pasca-Agresi Militer Belanda II (1948)?',
      back: 'Mr. Sjafruddin Prawiranegara. Menjaga kesinambungan pemerintahan yang sah dan mematahkan klaim propaganda Belanda bahwa Republik Indonesia sudah bubar.',
      memoryHook: 'PDRI = Sjafruddin Prawiranegara di Bukittinggi menyelamatkan nyawa RI saat Yogyakarta diduduki.',
    },
    {
      id: 'FC-TWK-08-11',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Sebutkan 3 isi pokok Dekrit Presiden 5 Juli 1959 yang dikeluarkan Presiden Soekarno!',
      back: '1. Pembubaran Dewan Konstituante\n2. Berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950\n3. Pembentukan MPRS dan DPAS',
      memoryHook: 'Dekrit 5 Juli = Bubarkan Konstituante + Kembali ke UUD 1945 + Bentuk MPRS/DPAS.',
    },
    {
      id: 'FC-TWK-08-12',
      moduleId: 'TWK-08',
      category: 'TWK',
      front: 'Sebutkan 6 Agenda Pokok Reformasi yang diperjuangkan gerakan mahasiswa Mei 1998!',
      back: '1. Suksesi kepemimpinan nasional\n2. Amandemen UUD 1945\n3. Pemberantasan KKN\n4. Penghapusan Dwi Fungsi ABRI\n5. Penegakan supremasi hukum & HAM\n6. Pelaksanaan Otonomi Daerah',
      memoryHook: '6 Agenda = Suksesi, Amandemen, Stop KKN, Hapus Dwi Fungsi ABRI, Hukum/HAM, Otda.',
    },
  ],
};
