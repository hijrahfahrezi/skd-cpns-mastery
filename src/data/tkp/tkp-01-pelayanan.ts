import { StudyModule } from '@/types/skd';

export const tkp01Pelayanan: StudyModule = {
  id: 'TKP-01',
  category: 'TKP',
  order: 22,
  title: 'Pelayanan Publik',
  subtitle:
    'Kalibrasi pola pikir skor 5 pada dilema kecepatan layanan, keadilan tanpa diskriminasi, penanganan keluhan, dan kepatuhan SOP.',
  estimatedMinutes: 45,
  blueprint: [
    {
      type: 'summary',
      title: '1. Pengertian & Ciri Utama Aspek Pelayanan Publik (PermenPAN-RB)',
      content:
        'Aspek Pelayanan Publik menilai sikap ramah dan cara kerja yang sigap dalam melayani orang lain. Tujuannya agar kebutuhan dan kepuasan warga terpenuhi dengan baik, tetap sesuai tugas dan wewenang yang Anda miliki.',
      keyPoints: [
        '**Cepat Tanggap & Memberi Jalan Keluar:** Segera tanggapi kebutuhan warga dengan tindakan nyata. Jangan hanya menyuruh mereka mengurus ke bagian lain tanpa bantuan yang jelas.',
        '**Adil & Tidak Membeda-bedakan:** Layani semua warga secara setara tanpa melihat kedudukan, hubungan pribadi, suku, atau agama. Tetap dahulukan **kelompok rentan** sesuai aturan resmi, yaitu lansia, ibu hamil, dan penyandang disabilitas.',
        '**Patuh SOP di Atas Cara Tidak Resmi:** Sikap ramah tidak boleh melanggar hukum atau **SOP** (aturan kerja resmi). Pilihan yang **menolak suap atau percepatan tidak sah dengan sopan** sambil menjelaskan alur resmi selalu mendapat **skor 5**.',
        '**Peduli & Sabar Menghadapi Warga:** Saat berhadapan dengan warga yang marah atau belum paham memakai aplikasi digital, tetaplah tenang. Dengarkan keluhannya dengan sungguh-sungguh, lalu bantu dan pandu langkah demi langkah.',
        '**Aturan Utama Soal TKP:** **Jangan pernah melanggar SOP** hanya karena ingin cepat atau merasa kasihan. Berikan cara lain yang tetap **sah menurut aturan** dan **langsung membantu memudahkan warga atau rekan kerja**.',
        '**Rumus Cepat Memilih Skor 5:** **Skor 5 = Inisiatif Membantu + Masalah Selesai Tuntas + Sesuai SOP + Mengajak atau Membimbing Orang Lain**. Jika pilihan jawaban hanya diam menunggu, menyalahkan, atau menyuruh warga membaca dan mengurus sendiri, nilainya turun ke **skor 4 atau 3**.',
      ],
    },
    {
      type: 'comparison_table',
      title: '2. Perbandingan Jawaban Skor 5 dan Jebakan Skor 4',
      headers: ['Situasi Dilema', 'Ciri Opsi Skor 5 (Optimal)', 'Ciri Opsi Skor 4 (Pengecoh Terkuat)'],
      rows: [
        [
          'Loket penuh saat jam istirahat tiba',
          'Mengatur bergantian dengan rekan atau menyelesaikan antrean mendesak terlebih dahulu sebelum beristirahat agar layanan tidak terputus.',
          'Meminta warga menunggu dengan ramah hingga jam istirahat selesai.',
        ],
        [
          'Warga marah karena berkas tidak lengkap',
          'Menenangkan dengan empati, menjelaskan kekurangan berkas secara rinci, dan memberi panduan/opsi tercepat untuk melengkapinya.',
          'Tetap tersenyum sabar dan meminta warga kembali lagi esok hari setelah berkas lengkap.',
        ],
        [
          'Kerabat/atasan meminta jalur cepat tanpa antre',
          'Menolak secara santun dengan menjelaskan asas keadilan bagi seluruh pemohon, lalu mengarahkannya mengikuti alur antrean resmi.',
          'Menolak permintaan tersebut secara tegas tanpa memberikan penjelasan lebih lanjut.',
        ],
        [
          'Sistem/jaringan pelayanan tiba-tiba gangguan',
          'Segera menginformasikan kendala secara transparan, mencatat data pemohon secara manual agar antrean tetap berjalan, dan berkoordinasi dengan tim IT.',
          'Melaporkan gangguan kepada tim IT dan meminta masyarakat menunggu hingga sistem pulih.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '3. Urutan Sikap Pelayanan Publik dari Skor 5 sampai Skor 1',
      headers: ['Skor', 'Karakteristik Sikap & Tindakan', 'Indikator Kalimat Kunci'],
      rows: [
        [
          'Skor 5',
          'Responsif, empatik, solutif melampaui ekspektasi, tetap patuh pada SOP/regulasi, dan memprioritaskan kelompok rentan secara adil.',
          '"Segera membantu sesuai prosedur...", "Memberikan penjelasan ramah dan solusi alternatif...", "Memprioritaskan lansia/disabilitas sesuai ketentuan..."',
        ],
        [
          'Skor 4',
          'Ramah dan patuh aturan, tetapi masih bersifat normatif/pasif atau kurang memberikan pendampingan solusi lanjutan kepada pemohon.',
          '"Menjelaskan persyaratan sesuai aturan yang berlaku...", "Meminta pemohon melengkapi berkas terlebih dahulu..."',
        ],
        [
          'Skor 3',
          'Birokratis kaku atau ragu mengambil inisiatif pelayanan; mengarahkan pemohon ke loket/petugas lain tanpa pendampingan jelas.',
          '"Menyarankan pemohon bertanya ke bagian informasi...", "Menunggu arahan atasan sebelum melayani..."',
        ],
        [
          'Skor 2',
          'Kurang sabar, melayani secara tergesa-gesa tanpa empati, atau menunda pelayanan dengan alasan jam istirahat/beban kerja.',
          '"Meminta pemohon kembali besok...", "Melayani dengan nada ketus karena antrean panjang..."',
        ],
        [
          'Skor 1',
          'Diskriminatif, melanggar SOP demi kepentingan pribadi/relasi, menerima imbalan percepatan, atau mengabaikan warga yang membutuhkan.',
          '"Mendahulukan kenalan agar cepat selesai...", "Menolak melayani karena dianggap bukan tugas utama..."',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Daftar Aturan ASN, BerAKHLAK, PDP, Disiplin PNS & SKB Radikalisme',
      headers: ['Regulasi / Kerangka', 'Poin Inti & Ketentuan Teknis', 'Implikasi Pilihan Skor 5 di TKP'],
      rows: [
        [
          'UU No. 20 Tahun 2023 (UU ASN)',
          'Menggantikan UU No. 5/2014. Pegawai ASN terdiri dari **PNS & PPPK** dengan hak & kewajiban setara berbasis **Sistem Merit**. Menegaskan netralitas ASN dari politik praktis, transformasi digital manajemen ASN, pengembangan kompetensi berkelanjutan (*learning organization*), dan nilai dasar **BerAKHLAK**.',
          'Selalu pilih opsi yang menjunjung **profesionalitas, netralitas, sistem merit, dan peningkatan kompetensi** tanpa diskriminasi status PNS/PPPK.',
        ],
        [
          'Core Values ASN **BerAKHLAK**',
          '**Ber**orientasi Pelayanan, **A**kuntabel, **K**ompeten, **H**armonis, **L**oyal, **A**daptif, **K**olaboratif. *Employer Branding*: **"Bangga Melayani Bangsa"**.',
          'Jadikan 7 kata kunci BerAKHLAK sebagai kompas saat memilih tindakan: melayani prima, jujur transparan, mau belajar, menghargai perbedaan, setia Pancasila/NKRI, inovatif teknologi, dan sinergis lintas tim.',
        ],
        [
          'UU No. 25 Tahun 2009 (Pelayanan Publik)',
          'Mengatur **12 asas pelayanan publik** (kepentingan umum, kepastian hukum, kesamaan hak, keseimbangan hak & kewajiban, keprofesionalan, partisipatif, persamaan perlakuan/tidak diskriminatif, keterbukaan, akuntabilitas, fasilitas & perlakuan khusus kelompok rentan, ketepatan waktu, kecepatan/kemudahan/keterjangkauan). Wajib ada **Standar Pelayanan** & **Maklumat Pelayanan**.',
          'Prioritaskan kelompok rentan (lansia, disabilitas, ibu hamil) sesuai SOP, selesaikan keluhan masyarakat hingga tuntas secara sopan, dan tolak pungli/jalur cepat ilegal.',
        ],
        [
          'UU No. 27 Tahun 2022 (Pelindungan Data Pribadi / PDP)',
          'Memisahkan **Data Pribadi Umum** (nama, jenis kelamin, kewarganegaraan, agama, status perkawinan) dan **Data Pribadi Spesifik** (kesehatan, biometrik, genetika, catatan kejahatan, data anak, keuangan pribadi). Pemrosesan wajib atas **persetujuan sah eksplisit**, prinsip minimalisasi, akurasi, kerahasiaan, dan pemberitahuan kebocoran maks. $3 \\times 24$ jam.',
          'Pada soal TIK (`TKP-04`), jangan pernah membagikan data warga/dokumen internal melalui kanal tidak aman atau akun pribadi; wajib jaga enkripsi, otorisasi akses, dan privasi.',
        ],
        [
          'PP No. 94 Tahun 2021 (Disiplin PNS)',
          'Tingkat hukuman disiplin: **Ringan** (teguran lisan, tertulis, pernyataan tidak puas); **Sedang** (pemotongan tukin $25\\%$ selama 6, 9, atau 12 bulan); **Berat** (penurunan jabatan setingkat 12 bulan, pembebasan dari jabatan menjadi pelaksana 12 bulan, pemberhentian dengan hormat tidak atas permintaan sendiri). Bolos kerja kumulatif: **3 hari** (teguran lisan), **4–6 hari** (tertulis), **7–10 hari** (tidak puas), **11–20 hari** (sedang), **28 hari kumulatif / 10 hari kerja berturut-turut** tanpa alasan $\\to$ **pemberhentian**!',
          'Menolak titip absen, menjaga jam kerja, menolak gratifikasi/konflik kepentingan, serta menaati atasan yang sah selama tidak melanggar hukum.',
        ],
        [
          'SKB 11 Kementerian/Lembaga (Penanganan Radikalisme ASN)',
          'Ditandatangani 11 K/L (2019) untuk menangani paham intoleransi & radikalisme di lingkungan ASN. Melarang ASN menyebarkan ujaran kebencian terhadap Pancasila/UUD 1945/NKRI/Bhinneka, konten hoaks/provokasi SARA di medsos, atau bergabung dalam organisasi terlarang. Pelaporan dapat melalui atasan berwenang / portal **aduanasn.id**.',
          'Jika rekan menyebarkan konten intoleran/radikal: **tabayyun/verifikasi & edukasi persuasif** terlebih dahulu dengan tetap menjaga keharmonisan, namun jika terindikasi terorganisir/membahayakan, **laporkan berjenjang lewat mekanisme resmi** (bukan main hakim sendiri atau diam saja!).',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Panduan Skor 5 dan Jebakan Skor 4 pada 6 Aspek TKP',
      headers: ['Aspek TKP', 'Pola Jawaban SKOR 5 (Optimal & Tuntas)', 'Jebakan SKOR 4 (Tampak Baik tapi Kurang Lengkap)'],
      rows: [
        [
          '1. Pelayanan Publik (`TKP-01`)',
          'Mendengarkan keluhan dengan empati, **langsung membantu/memberi solusi konkret** sesuai SOP hingga tuntas, atau menyediakan fasilitas/jalur khusus kelompok rentan secara tertib.',
          'Bersikap ramah dan meminta maaf saja lalu mengarahkan pemohon membaca papan pengumuman / melempar ke loket lain tanpa memastikan masalahnya tertangani.',
        ],
        [
          '2. Jejaring Kerja (`TKP-02`)',
          'Membuka komunikasi aktif lintas unit, **mendiskusikan perbedaan secara konstruktif**, menyelaraskan peran, dan mendahulukan keberhasilan target tim bersama.',
          'Menghindari konflik dengan diam/mengalah pasif atau bekerja sendirian menyelesaikan bagian orang lain tanpa komunikasi agar cepat selesai.',
        ],
        [
          '3. Sosial Budaya (`TKP-03`)',
          'Menghargai dan **berpartisipasi aktif secara proporsional** dalam adaptasi adat/budaya lokal, memediasi gesekan secara inklusif tanpa mengorbankan prinsip netralitas ASN.',
          'Menghormati keberagaman secara pasif (sekadar tidak mengganggu) tetapi menjaga jarak atau enggan membaur dengan lingkungan baru.',
        ],
        [
          '4. TIK & Digitalisasi (`TKP-04`)',
          'Mengadopsi sistem digital baru, **mempelajarinya cepat sekaligus membimbing rekan yang gagap teknologi**, serta menerapkan keamanan & kerahasiaan data (PDP).',
          'Menggunakan sistem digital hanya untuk pekerjaan pribadi dan menyuruh rekan yang kesulitan untuk membaca buku panduan sendiri atau meminta bantuan tim IT terus-menerus.',
        ],
        [
          '5. Profesionalisme (`TKP-05`)',
          'Menjaga **integritas & tanggung jawab utama** di bawah tekanan/tenggat waktu, menyusun skala prioritas kerja, menolak gratifikasi/intervensi dengan tegas namun santun.',
          'Mengeluhkan beban kerja terlebih dahulu baru mengerjakan, atau menunda tugas utama demi membantu hal sekunder yang kurang mendesak.',
        ],
        [
          '6. Anti Radikalisme (`TKP-06`)',
          'Proaktif **verifikasi fakta (saring sebelum sharing)**, memberi pemahaman moderat/berbasis Pancasila secara dialogis, serta **melaporkan indikasi ancaman serius ke jalur resmi/atasan**.',
          'Langsung keluar dari grup tanpa meluruskan hoaks/provokasi atau hanya menghapus pesan tanpa melakukan edukasi maupun pelaporan saat ada indikasi bahaya nyata.',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TKP-01-MD-01',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Keadilan Antrean vs Relasi Pribadi',
      stem: 'Anda bertugas sebagai petugas loket pelayanan administrasi kependudukan yang sedang ramai pemohon. Tiba-tiba sahabat dekat Anda datang dan meminta berkasnya didahulukan karena ia harus segera kembali bekerja. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menolak permintaannya secara santun dengan menjelaskan bahwa semua pemohon memiliki hak yang sama dan membantunya mengambil nomor antrean reguler',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Tegas menegakkan keadilan dan SOP tanpa diskriminasi, disampaikan secara santun sekaligus tetap membantu mengarahkan ke prosedur resmi.',
        },
        {
          key: 'B',
          text: 'Menolak permintaannya dan memintanya untuk mengantre seperti masyarakat lainnya tanpa banyak bicara',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Adil dan patuh aturan, tetapi kurang menampilkan keramahtamahan dan komunikasi persuasif.',
        },
        {
          key: 'C',
          text: 'Memintanya menunggu hingga jam pelayanan berakhir agar berkasnya dapat Anda proses secara khusus di luar antrean',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Tidak memotong antrean saat jam ramai, tetapi masih memberikan perlakuan istimewa berbasis kedekatan pribadi.',
        },
        {
          key: 'D',
          text: 'Memproses berkasnya secara diam-diam di sela-sela waktu melayani pemohon lain agar tidak menimbulkan keributan',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Melanggar asas keadilan dan mencederai integritas pelayanan publik.',
        },
        {
          key: 'E',
          text: 'Langsung mendahulukan berkas sahabat Anda karena ia memiliki keperluan pekerjaan yang mendesak',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Diskriminatif secara terang-terangan di depan publik dan memicu konflik sosial.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam Pelayanan Publik, prinsip **keadilan dan non-diskriminasi** mutlak dijunjung tinggi. Menolak permintaan jalur khusus dari kerabat/sahabat harus dilakukan secara **santun, edukatif, dan tetap solutif** (mengarahkan ke alur resmi), bukan dengan sikap ketus (Skor 4) ataupun kompromi istimewa (Skor 1–3).',
      },
    },
    {
      id: 'TKP-01-MD-02',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Pelayanan Kelompok Rentan (Lansia)',
      stem: 'Saat Anda bertugas di meja informasi kantor pelayanan publik, seorang warga lanjut usia terlihat kebingungan membaca alur pengisian formulir digital pada mesin anjungan mandiri sementara antrean di belakangnya mulai panjang. Tindakan yang paling tepat Anda lakukan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menghampiri warga lansia tersebut dengan ramah, membantunya mengisikan data pada mesin anjungan, sekaligus mengarahkan pemohon lain ke loket cadangan',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Sangat responsif terhadap kelompok rentan sekaligus menjaga kelancaran antrean pemohon lainnya.',
        },
        {
          key: 'B',
          text: 'Segera membantunya mengisikan formulir pada mesin anjungan hingga selesai agar ia tidak kebingungan',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Sangat empatik dan membantu lansia, namun belum mengantisipasi penumpukan antrean di belakangnya.',
        },
        {
          key: 'C',
          text: 'Menjelaskan langkah-langkah pengisian formulir secara perlahan dari meja informasi agar ia dapat mencobanya sendiri',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Cukup ramah, tetapi kurang efektif bagi lansia yang kesulitan mengoperasikan perangkat digital.',
        },
        {
          key: 'D',
          text: 'Meminta pemohon di belakangnya untuk bersabar menunggu sampai warga lansia tersebut selesai',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Pasif dan tidak memberikan bantuan langsung kepada pemohon yang kesulitan.',
        },
        {
          key: 'E',
          text: 'Memintanya untuk datang kembali bersama anggota keluarga yang lebih paham teknologi',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Menolak memberikan layanan dan menyulitkan masyarakat kelompok rentan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pelayanan publik prima menuntut **afirmasi terhadap kelompok rentan** (lansia, penyandang disabilitas, ibu hamil) tanpa mengorbankan hak pemohon lain. Opsi A menggabungkan pendampingan langsung yang ramah dengan manajemen antrean.',
      },
    },
    {
      id: 'TKP-01-MD-03',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Transparansi Informasi Persyaratan',
      stem: 'Seorang warga datang dari desa yang cukup jauh untuk mengurus perizinan usaha, tetapi setelah diperiksa ternyata masih ada satu dokumen lampiran yang kurang. Warga tersebut tampak kecewa dan lelah. Respons terbaik Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menyampaikan permohonan maaf atas ketidaknyamanannya, mencatat dan menjelaskan dokumen yang kurang secara rinci, serta menginformasikan kanal pengunggahan daring sehingga ia tidak perlu datang jauh-jauh lagi',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Empatik, informatif, dan memberikan solusi efisien yang meringankan beban masyarakat.',
        },
        {
          key: 'B',
          text: 'Menjelaskan dengan ramah dokumen yang masih kurang dan menuliskan daftarnya di kertas agar tidak lupa saat kembali nanti',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Ramah dan jelas, tetapi belum menawarkan alternatif efisiensi jika tersedia layanan jarak jauh/penjadwalan.',
        },
        {
          key: 'C',
          text: 'Memintanya melengkapi dokumen terlebih dahulu sesuai daftar persyaratan yang terpampang di papan pengumuman',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Sesuai prosedur, namun terkesan kaku dan kurang menunjukkan empati terhadap kondisi warga.',
        },
        {
          key: 'D',
          text: 'Menerima berkasnya terlebih dahulu dengan janji akan memprosesnya jika ia mengirimkan susulan dokumen melalui pesan pribadi Anda',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Menyalahi prosedur penerimaan berkas resmi dan berisiko menimbulkan maladministrasi.',
        },
        {
          key: 'E',
          text: 'Menyalahkan warga tersebut karena tidak membaca persyaratan secara teliti sebelum berangkat dari rumah',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Tidak empatik, arogan, dan merusak citra pelayanan instansi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Kunci skor 5 dalam menghadapi kekurangan berkas pemohon adalah kombinasi antara **empati komunikasi**, **kejelasan informasi**, dan **solusi yang memudahkan warga tanpa melanggar SOP**.',
      },
    },
    {
      id: 'TKP-01-MD-04',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Manajemen Waktu Istirahat & Antrean',
      stem: 'Waktu menunjukkan pukul 12.00 WIB yang merupakan jadwal istirahat kantor, tetapi masih tersisa tiga orang pemohon yang telah mengantre sejak pagi di depan loket Anda. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menyelesaikan pelayanan bagi ketiga pemohon yang sudah mengantre tersebut terlebih dahulu dengan ramah sebelum beristirahat',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Mengutamakan kepuasan dan hak masyarakat yang sudah menunggu tanpa menunda-nunda.',
        },
        {
          key: 'B',
          text: 'Berkoordinasi dengan rekan kerja untuk bergantian jam istirahat sehingga loket tetap buka melayani ketiga pemohon tersebut',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Sangat baik dan menjaga keberlanjutan layanan, sedikit di bawah opsi A yang menunjukkan tanggung jawab langsung menyelesaikan antrean di depan mata.',
        },
        {
          key: 'C',
          text: 'Meminta izin secara sopan kepada ketiga pemohon untuk beristirahat sejenak dan berjanji segera melayani tepat pukul 13.00 WIB',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Sopan dan sesuai jam kerja formal, tetapi kurang fleksibel terhadap pemohon yang tinggal sedikit.',
        },
        {
          key: 'D',
          text: 'Menutup loket tepat pukul 12.00 WIB dan memasang papan tanda istirahat agar mereka mengerti aturan jam kerja',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Kaku dan mengabaikan kenyamanan masyarakat yang sudah menunggu lama.',
        },
        {
          key: 'E',
          text: 'Melayani dengan terburu-buru dan wajah kesal karena waktu istirahat Anda tersita',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Tidak profesional dan menghilangkan keramahan pelayanan publik.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam TKP Pelayanan Publik, **orientasi kepada masyarakat** selalu ditempatkan di atas kenyamanan pribadi ketika situasinya mendesak dan jumlah antrean tinggal sedikit.',
      },
    },
    {
      id: 'TKP-01-MD-05',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penolakan Gratifikasi Layanan',
      stem: 'Setelah Anda selesai membantu mengurus penerbitan surat keterangan sesuai prosedur tanpa dipungut biaya, seorang pemohon menyelipkan amplop berisi uang di atas meja Anda sebagai tanda terima kasih. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menolak dan mengembalikan amplop tersebut secara halus dengan tersenyum serta menjelaskan bahwa seluruh pelayanan ini gratis dan sudah menjadi kewajiban Anda',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Berintegritas tinggi, edukatif mengenai layanan bebas pungutan, dan tetap menjaga keramahan.',
        },
        {
          key: 'B',
          text: 'Mengembalikan amplop tersebut dengan tegas dan mengatakan bahwa menerima uang dari pemohon dilarang oleh aturan',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Berintegritas dan menolak gratifikasi, namun penyampaiannya belum sehalus dan seedukatif opsi A.',
        },
        {
          key: 'C',
          text: 'Menyarankan pemohon tersebut untuk memasukkan uangnya ke kotak amal atau kotak saran yang tersedia di ruang tunggu',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Tidak mengambil untuk diri sendiri, tetapi kurang tepat mengarahkan pemohon memberi uang atas layanan publik.',
        },
        {
          key: 'D',
          text: 'Menerimanya agar tidak menyinggung perasaan pemohon, lalu membagikan uang tersebut kepada petugas kebersihan kantor',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Tetap merupakan penerimaan gratifikasi yang dilarang bagi ASN.',
        },
        {
          key: 'E',
          text: 'Menyimpannya di laci meja karena pemohon memberikannya secara sukarela tanpa paksaan',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Pelanggaran integritas dan berpotensi menjadi gratifikasi/pungutan liar.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Setiap bentuk pemberian dari pengguna layanan berhubungan dengan jabatan wajib **ditolak sejak awal secara santun** sambil menegaskan bahwa pelayanan publik bebas biaya.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TKP-01-HOTS-01',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Penanganan Warga Emosional di Ruang Publik',
      stem: 'Seorang pemohon berteriak marah di ruang tunggu karena pengajuan dokumennya ditolak sistem akibat kesalahan penginputan data yang sebenarnya dilakukan oleh pemohon sendiri saat mendaftar daring. Suasana ruang tunggu mulai tidak kondusif. Langkah pertama dan paling efektif yang Anda ambil adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengajaknya berbicara di ruang konsultasi terpisah dengan tenang, mendengarkan keluhannya tanpa memotong, lalu menunjukkan letak kesalahan data dan membantu proses perbaikan pengajuannya',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Mengisolasi eskalasi emosi agar tidak mengganggu ruang tunggu, berempati, dan langsung memberikan solusi perbaikan.',
        },
        {
          key: 'B',
          text: 'Menenangkan pemohon tersebut di depan loket dengan suara lembut dan menjelaskan bahwa kesalahan berasal dari data yang ia input sendiri',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Tenang dan jujur, tetapi menanganinya di ruang terbuka berisiko membuat pemohon merasa dipermalukan dan makin emosional.',
        },
        {
          key: 'C',
          text: 'Meminta bantuan petugas keamanan untuk menenangkan pemohon agar tidak mengganggu kenyamanan pengunjung lain',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Menjaga ketertiban ruang tunggu, tetapi terkesan defensif sebelum mencoba pendekatan persuasif.',
        },
        {
          key: 'D',
          text: 'Membiarkannya meluapkan kemarahan sampai reda sendiri baru kemudian menjelaskan prosedur pengajuan ulang',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Pasif dan membiarkan kenyamanan seluruh ruang pelayanan terganggu.',
        },
        {
          key: 'E',
          text: 'Menegurnya dengan suara keras agar tidak membuat keributan karena kesalahan tersebut murni kelalaiannya sendiri',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Membalas emosi dengan emosi, memperburuk konflik, dan mencederai standar pelayanan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Teknik de-eskalasi konflik dalam pelayanan publik terdiri dari tiga tahap: (1) **pindahkan dari keramaian** ke ruang konsultasi/mediasi, (2) **dengarkan dengan tenang tanpa menyalahkan**, dan (3) **berikan solusi konkret** atas masalahnya.',
      },
    },
    {
      id: 'TKP-01-HOTS-02',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Gangguan Sistem Jaringan (Business Continuity)',
      stem: 'Jaringan internet pusat di kantor pelayanan Anda mengalami gangguan mendadak sehingga aplikasi penerbitan surat tidak dapat diakses, sementara puluhan warga sudah menunggu di ruang pelayanan. Sebagai koordinator layanan hari itu, tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Segera mengumumkan permohonan maaf dan estimasi perbaikan secara terbuka, mencatat nomor kontak serta memverifikasi berkas fisik pemohon secara manual agar dokumen langsung dikirimkan begitu sistem pulih',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Transparan, proaktif menjaga keberlangsungan layanan melalui pencatatan manual, dan mencegah warga harus bolak-balik.',
        },
        {
          key: 'B',
          text: 'Menginformasikan gangguan sistem kepada seluruh pemohon dan meminta tim IT segera memperbaikinya sambil menyarankan warga menunggu dengan nyaman',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Komunikatif dan berkoordinasi dengan IT, namun belum memiliki skema mitigasi layanan manual.',
        },
        {
          key: 'C',
          text: 'Meminta para pemohon untuk pulang terlebih dahulu dan menjadwalkan kedatangan ulang pada keesokan harinya',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Mengurangi kepadatan ruangan, tetapi merugikan waktu dan biaya transportasi masyarakat.',
        },
        {
          key: 'D',
          text: 'Menutup loket sementara sampai jaringan kembali normal agar petugas tidak terus-menerus ditanyai warga',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Menghindari komunikasi dengan masyarakat saat terjadi kendala teknis.',
        },
        {
          key: 'E',
          text: 'Menyampaikan bahwa gangguan berasal dari server pusat sehingga unit kerja Anda tidak bisa berbuat apa-apa',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Melempar tanggung jawab tanpa inisiatif solusi sama sekali.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam kondisi krisis teknis, pelayanan publik tidak boleh berhenti total. **Transparansi informasi + solusi darurat (pencatatan manual/pengiriman hasil)** selalu menjadi indikator skor tertinggi.',
      },
    },
    {
      id: 'TKP-01-HOTS-03',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Kendala Bahasa Daerah & Komunikasi Inklusif',
      stem: 'Seorang warga dari daerah pedalaman datang mengurus dokumen penting, tetapi ia hanya fasih berbahasa daerah setempat yang kurang Anda kuasai sehingga terjadi hambatan komunikasi. Langkah terbaik yang Anda lakukan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menyambutnya dengan ramah, mencari rekan pegawai yang memahami bahasa daerah tersebut untuk membantu menerjemahkan, serta mendampingi proses pengurusannya hingga tuntas',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Kolaboratif, menghargai keberagaman warga, dan memastikan hak layanan terpenuhi tanpa hambatan bahasa.',
        },
        {
          key: 'B',
          text: 'Berusaha berkomunikasi menggunakan bahasa isyarat dan tulisan sederhana di kertas secara sabar sampai maksudnya terpahami',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Sangat sabar dan berusaha membantu mandiri, tetapi kurang akurat dibanding melibatkan penerjemah rekan kerja untuk dokumen penting.',
        },
        {
          key: 'C',
          text: 'Menanyakan kepada pengunjung lain di ruang tunggu apakah ada yang berasal dari daerah yang sama untuk membantu menerjemahkan',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Cukup solutif, namun berisiko membuka kerahasiaan data pribadi pemohon kepada pengunjung lain.',
        },
        {
          key: 'D',
          text: 'Memberikan brosur bergambar tentang alur pelayanan agar ia dapat mempelajarinya sendiri',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Pasif dan tidak menyelesaikan kebutuhan layanan secara langsung.',
        },
        {
          key: 'E',
          text: 'Memintanya pulang dan kembali lagi jika sudah membawa pendamping yang bisa berbahasa Indonesia',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Diskriminatif terhadap warga yang memiliki keterbatasan bahasa Indonesia.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pelayanan publik harus **inklusif dan melindungi privasi pemohon**. Memanfaatkan sumber daya internal kantor (rekan pegawai yang menguasai bahasa daerah) menjaga akurasi informasi sekaligus kerahasiaan data warga.',
      },
    },
    {
      id: 'TKP-01-HOTS-04',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Rekan Kerja Meninggalkan Loket Tanpa Izin',
      stem: 'Rekan kerja yang bertugas di loket sebelah Anda meninggalkan mejanya cukup lama untuk urusan pribadi tanpa pemberitahuan, sehingga antrean di loketnya menumpuk dan pemohon mulai mengeluh kepada Anda. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menenangkan pemohon di loket sebelah dengan ramah, membantu melayani antrean mereka secara paralel sesuai kewenangan, lalu mengingatkan rekan tersebut secara pribadi setelah situasi kondusif',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Mengutamakan pelayanan masyarakat agar tidak terbengkalai sekaligus menjaga etika komunikasi internal dengan rekan kerja.',
        },
        {
          key: 'B',
          text: 'Segera menghubungi rekan tersebut melalui telepon untuk segera kembali ke loket sambil meminta pemohon bersabar menunggu',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Bertindak cepat memanggil rekan, tetapi membiarkan antrean menunggu tanpa upaya pengalihan layanan sementara.',
        },
        {
          key: 'C',
          text: 'Melaporkan ketidakhadiran rekan tersebut kepada atasan agar segera ditindaklanjuti',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Sesuai jalur struktural, namun belum menyelesaikan keluhan pemohon di depan mata secara cepat.',
        },
        {
          key: 'D',
          text: 'Menjelaskan kepada para pemohon bahwa loket sebelah bukan bagian tanggung jawab Anda dan meminta mereka menunggu petugasnya kembali',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Ego sektoral dan melempar tanggung jawab pelayanan instansi.',
        },
        {
          key: 'E',
          text: 'Ikut mengeluhkan kebiasaan buruk rekan tersebut di depan para pemohon agar masyarakat tahu bahwa bukan Anda yang bersalah',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Menjelekkan rekan kerja di depan publik dan merusak kredibilitas institusi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Di mata masyarakat, seluruh petugas mewakili satu wajah instansi. Ketika terjadi kekosongan petugas, langkah paling tepat adalah **mengambil alih pelayanan yang memungkinkan**, baru kemudian memberikan umpan balik konstruktif kepada rekan kerja secara personal.',
      },
    },
    {
      id: 'TKP-01-HOTS-05',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Keluhan Publik di Media Sosial Resmi Instansi',
      stem: 'Anda ditunjuk sebagai admin media sosial resmi unit pelayanan publik. Suatu hari seorang warganet menulis komentar bernada kecewa karena merasa dipersulit saat mengurus layanan di kantor Anda, dan unggahan tersebut mulai ramai dibagikan. Tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Membalas komentar tersebut secara terbuka dengan santun dan empatik, memintanya mengirimkan detail kendala melalui pesan langsung untuk segera ditindaklanjuti bersama unit terkait, serta melaporkan evaluasinya kepada pimpinan',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Responsif di ruang publik, menjaga privasi data pelapor melalui DM, menindaklanjuti akar masalah, dan menjadikannya bahan evaluasi internal.',
        },
        {
          key: 'B',
          text: 'Segera menghubungi warganet tersebut melalui pesan pribadi untuk meminta maaf dan membantu menyelesaikan pengurusannya',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Solutif dan cepat, tetapi tanpa balasan resmi di kolom komentar publik warganet lain bisa menganggap instansi abai.',
        },
        {
          key: 'C',
          text: 'Menjelaskan secara panjang lebar di kolom komentar bahwa prosedur di kantor Anda sudah sesuai aturan dan kemungkinan pelapor kurang teliti',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Defensif di ruang publik sehingga berpotensi memicu perdebatan berkepanjangan.',
        },
        {
          key: 'D',
          text: 'Melaporkan komentar tersebut kepada atasan dan menunggu arahan resmi sebelum memberikan tanggapan apa pun',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Terlalu lambat merespons krisis komunikasi digital.',
        },
        {
          key: 'E',
          text: 'Menghapus komentar tersebut dan memblokir akun warganet agar tidak merusak reputasi kantor',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Anti-kritik dan memicu krisis kepercayaan publik yang lebih besar.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Standar pengelolaan pengaduan digital ASN menuntut **respons publik yang santun dan cepat**, pemindahan detail data pribadi ke kanal privat, serta tindak lanjut nyata.',
      },
    },
    {
      id: 'TKP-01-HOTS-06',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Permintaan Pengecualian Syarat oleh Pejabat Daerah',
      stem: 'Seorang staf pejabat daerah datang membawa berkas pengajuan izin milik kenalannya dan meminta Anda meloloskannya meskipun ada satu persyaratan wajib yang belum terpenuhi, dengan alasan berkas tersebut merupakan titipan pimpinan daerah. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menolak meloloskan berkas yang belum lengkap secara santun dan hormat, menjelaskan konsekuensi hukumnya bagi kedua belah pihak, serta membantu mengecek cara tercepat melengkapi syarat tersebut sesuai prosedur',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Menjaga integritas dan kepatuhan SOP tanpa rasa takut, disampaikan dengan etika komunikasi yang baik dan tetap membantu memberikan arahan prosedur.',
        },
        {
          key: 'B',
          text: 'Menolak permintaan tersebut secara tegas karena tidak sesuai dengan standar operasional prosedur yang berlaku di instansi Anda',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Teguh pada integritas dan SOP, namun penyampaiannya belum disertai edukasi/solusi kelengkapan berkas.',
        },
        {
          key: 'C',
          text: 'Meminta staf tersebut menghadap langsung kepada atasan Anda untuk meminta disposisi pengecualian tertulis',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Menghindari keputusan ilegal secara pribadi, tetapi melimpahkan tekanan kepada atasan.',
        },
        {
          key: 'D',
          text: 'Menerima berkas tersebut untuk diproses sementara sambil menunggu kekurangan syaratnya disusulkan bulan depan',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Tetap melanggar SOP verifikasi kelengkapan berkas.',
        },
        {
          key: 'E',
          text: 'Langsung meloloskan berkas tersebut demi menjaga hubungan baik dengan pejabat daerah',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Penyalahgunaan wewenang dan maladministrasi berat.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Integritas dalam pelayanan publik berarti **SOP berlaku sama untuk semua warga**, termasuk titipan pejabat. Kuncinya adalah menolak dengan **bahasa yang diplomatis dan solutif**.',
      },
    },
    {
      id: 'TKP-01-HOTS-07',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Inovasi Layanan untuk Mengurangi Antrean',
      stem: 'Anda mengamati bahwa setiap hari Senin pagi ruang tunggu pelayanan selalu penuh sesak karena banyak pemohon datang hanya untuk menanyakan status penyelesaian berkas mereka. Gagasan pelayanan publik yang paling tepat Anda usulkan kepada pimpinan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengusulkan fitur pelacakan status berkas secara daring atau notifikasi pesan otomatis disertai papan informasi alur digital sehingga pemohon cukup datang saat dokumen siap diambil',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Solusi sistemik, inovatif, memanfaatkan teknologi informasi, dan menyelesaikan akar masalah penumpukan antrean.',
        },
        {
          key: 'B',
          text: 'Membuka meja informasi khusus di pintu masuk setiap hari Senin pagi untuk menjawab pertanyaan status berkas pemohon',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Responsif dan membantu mengurai kerumunan di loket utama, meskipun pemohon masih harus datang ke kantor.',
        },
        {
          key: 'C',
          text: 'Membatasi kuota nomor antrean harian agar kapasitas ruang tunggu tetap nyaman dan tidak terlalu padat',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Menjaga ketertiban ruangan, tetapi mengurangi akses layanan bagi masyarakat yang sudah datang.',
        },
        {
          key: 'D',
          text: 'Memasang pengumuman tertulis bahwa pengecekan status berkas hanya dilayani pada hari Rabu dan Jumat',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Membatasi hak informasi masyarakat tanpa solusi alternatif.',
        },
        {
          key: 'E',
          text: 'Menambah kursi plastik di luar ruangan agar pemohon yang mengantre tidak berdiri kelelahan',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Hanya menangani gejala permukaan tanpa menyelesaikan penyebab antrean.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pelayanan publik modern mengutamakan **perbaikan sistem yang berkelanjutan**. Mengurangi keharusan warga datang berulang kali hanya untuk mengecek status berkas melalui kanal informasi digital adalah solusi bernilai tertinggi.',
      },
    },
    {
      id: 'TKP-01-HOTS-08',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Kesalahan Administrasi oleh Petugas Sendiri',
      stem: 'Seorang warga kembali ke loket Anda dengan nada kesal karena terdapat kesalahan penulisan nama pada dokumen yang baru saja Anda terbitkan sepuluh menit lalu. Setelah dicek, kesalahan ketik tersebut memang berasal dari kelalaian Anda saat menginput data. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Segera mengakui kekeliruan dan meminta maaf dengan tulus, lalu langsung memprioritaskan pencetakan ulang dokumen yang benar tanpa meminta pemohon mengantre ulang',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Bertanggung jawab penuh, rendah hati meminta maaf, dan langsung memberikan pemulihan layanan (service recovery) secara cepat.',
        },
        {
          key: 'B',
          text: 'Meminta maaf atas kesalahan ketik tersebut dan memintanya menunggu sebentar sementara Anda memperbaiki data di sistem',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Bertanggung jawab dan sopan, sedikit di bawah opsi A yang secara tegas memastikan pemohon tidak perlu mengantre ulang.',
        },
        {
          key: 'C',
          text: 'Segera mencetak ulang dokumen yang benar tanpa banyak berbicara agar masalah cepat selesai',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Cepat memperbaiki kesalahan, tetapi mengabaikan etika permohonan maaf atas kelalaian petugas.',
        },
        {
          key: 'D',
          text: 'Memintanya mengambil nomor antrean perbaikan agar tertib sesuai urutan pemohon lainnya',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Tidak adil membebankan waktu tunggu tambahan kepada warga akibat kesalahan petugas sendiri.',
        },
        {
          key: 'E',
          text: 'Mengatakan bahwa tulisan tangan pemohon pada formulir kurang jelas sehingga wajar terjadi salah baca',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Defensif, menyalahkan masyarakat atas kesalahan sendiri, dan tidak bertanggung jawab.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam konsep **Service Recovery**, kesalahan yang berasal dari penyedia layanan wajib dipulihkan secara **segera, tulus, dan tanpa membebani pengguna layanan** dengan antrean atau biaya tambahan.',
      },
    },
    {
      id: 'TKP-01-HOTS-09',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Pemohon Datang Menjelang Jam Tutup Pelayanan',
      stem: 'Lima menit sebelum loket pelayanan ditutup pada pukul 16.00 WIB, seorang pemohon datang terengah-engah membawa berkas lengkap untuk mengurus dokumen yang masa berlakunya habis hari ini. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menyambutnya dengan ramah dan segera memproses berkasnya hingga selesai karena ia tiba sebelum jam pelayanan resmi berakhir',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Patuh pada komitmen jam layanan (selama belum pukul 16.00 WIB tetap hak pemohon) dengan sikap ramah dan sigap.',
        },
        {
          key: 'B',
          text: 'Menerima berkasnya untuk diverifikasi hari ini dan menginformasikan bahwa dokumen jadinya dapat diambil esok pagi pukul 08.00 WIB',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Tetap melayani penerimaan berkas sebelum tutup dan memberi kepastian waktu penyelesaian.',
        },
        {
          key: 'C',
          text: 'Memproses berkasnya sambil mengingatkan bahwa lain kali sebaiknya ia datang lebih awal sebelum jam tutup loket',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Tetap melayani, tetapi disertai teguran yang kurang perlu.',
        },
        {
          key: 'D',
          text: 'Menyarankannya datang kembali esok pagi karena komputer loket sudah bersiap untuk dimatikan',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Mengurangi hak waktu pelayanan masyarakat sebelum jam tutup resmi.',
        },
        {
          key: 'E',
          text: 'Menolak berkasnya karena waktu lima menit tidak cukup untuk memproses dokumen apa pun',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Kaku, tidak solutif, dan mengecewakan warga yang membutuhkan layanan mendesak.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Selama masyarakat datang dalam rentang waktu jam pelayanan yang ditetapkan, petugas wajib memberikan layanan terbaik secara ramah dan profesional.',
      },
    },
    {
      id: 'TKP-01-HOTS-10',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Layanan Lintas Unit / Koordinasi Internal',
      stem: 'Seorang pemohon datang ke loket Anda menanyakan proses lanjutan berkas yang ternyata ditangani oleh bidang lain di lantai dua gedung kantor Anda. Pemohon tersebut tampak bingung karena sebelumnya sudah diarahkan ke beberapa meja. Tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Meminta maaf atas kebingungan yang dialaminya, menghubungi petugas bidang terkait di lantai dua untuk memastikan kesiapan layanan, lalu mengantarkan atau memberikan petunjuk ruang yang jelas kepadanya',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Memutus rantai ping-pong birokrasi dengan memastikan kepastian petugas penerima di unit tujuan.',
        },
        {
          key: 'B',
          text: 'Menjelaskan dengan ramah letak ruangan bidang terkait di lantai dua beserta nama petugas yang dapat ia temui',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Ramah dan informatif, meskipun belum memastikan langsung kesiapan petugas di lantai dua.',
        },
        {
          key: 'C',
          text: 'Mengarahkannya ke bagian resepsionis utama agar mendapatkan pendampingan menuju unit yang tepat',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Cukup membantu, tetapi menambah satu tahap perpindahan lagi bagi pemohon.',
        },
        {
          key: 'D',
          text: 'Memberitahunya bahwa loket Anda hanya mengurus tahap awal sehingga ia harus naik ke lantai dua untuk bertanya sendiri',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Berpotensi membuat pemohon kembali kebingungan mencari ruangan.',
        },
        {
          key: 'E',
          text: 'Menyampaikan bahwa urusan tersebut bukan wewenang bagian Anda sambil kembali melanjutkan pekerjaan',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Acuh tak acuh dan mencerminkan budaya birokrasi yang kaku.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Salah satu keluhan terbesar masyarakat terhadap birokrasi adalah dilempar dari satu meja ke meja lain. Petugas berorientasi pelayanan publik memutus rantai tersebut dengan **melakukan koordinasi langsung ke unit tujuan**.',
      },
    },
    {
      id: 'TKP-01-HOTS-11',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Kerahasiaan Data Pribadi Pemohon',
      stem: 'Seseorang menelepon ke meja layanan Anda dan mengaku sebagai anggota keluarga salah satu pemohon, lalu meminta Anda membacakan rincian data kependudukan dan status pengajuan dokumen pemohon tersebut. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menolak memberikan rincian data pribadi secara santun demi melindungi kerahasiaan data pemohon, serta menjelaskan mekanisme pengecekan resmi menggunakan nomor registrasi atau surat kuasa',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Melindungi keamanan data pribadi warga sesuai regulasi, disampaikan secara santun beserta alternatif jalur verifikasi sah.',
        },
        {
          key: 'B',
          text: 'Menolak permintaan tersebut karena informasi data pemohon tidak boleh diberikan melalui sambungan telepon',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Tepat menjaga kerahasiaan data, namun belum memberikan arahan prosedur pengecekan yang sah.',
        },
        {
          key: 'C',
          text: 'Hanya menyampaikan status dokumen sudah selesai atau belum tanpa membacakan rincian biodata pemohon',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Membatasi kebocoran biodata, tetapi tetap memberikan informasi status permohonan kepada pihak yang belum terverifikasi.',
        },
        {
          key: 'D',
          text: 'Menanyakan beberapa pertanyaan seputar alamat rumah penelepon; jika cocok baru membacakan data yang diminta',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Verifikasi informal melalui telepon tidak memenuhi standar keamanan pelindungan data pribadi.',
        },
        {
          key: 'E',
          text: 'Langsung membacakan data yang diminta untuk mempermudah urusan keluarga pemohon',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Pelanggaran serius terhadap Undang-Undang Pelindungan Data Pribadi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pelayanan publik yang berkualitas wajib menjaga **keamanan dan kerahasiaan data pribadi masyarakat**. Kemudahan layanan tidak boleh mengorbankan prinsip verifikasi identitas yang sah.',
      },
    },
    {
      id: 'TKP-01-HOTS-12',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Tindak Lanjut Survei Kepuasan Masyarakat',
      stem: 'Hasil survei kepuasan masyarakat triwulan ini menunjukkan bahwa indikator kecepatan waktu tunggu di unit pelayanan Anda memperoleh nilai paling rendah dibandingkan indikator lainnya. Sebagai anggota tim pelayanan, sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengajak tim mengevaluasi titik hambatan pada alur verifikasi berkas dan mengusulkan penyederhanaan tahapan kerja agar waktu tunggu pemohon jauh lebih singkat',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Berorientasi pada perbaikan berkelanjutan berbasis data survei dan proaktif mencari efisiensi alur.',
        },
        {
          key: 'B',
          text: 'Berusaha bekerja lebih cepat saat melayani di loket masing-masing agar antrean tidak terlalu lama',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Komitmen individu yang baik, namun perbaikan sistemik bersama tim berdampak jauh lebih besar.',
        },
        {
          key: 'C',
          text: 'Menerima hasil survei tersebut sebagai bahan evaluasi dan menunggu kebijakan baru dari kepala unit',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Terbuka terhadap kritik, tetapi bersikap pasif menunggu instruksi.',
        },
        {
          key: 'D',
          text: 'Menjelaskan kepada masyarakat melalui papan pengumuman bahwa proses verifikasi memang membutuhkan ketelitian sehingga memakan waktu',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Cenderung membenarkan kelemahan kinerja tanpa upaya perbaikan.',
        },
        {
          key: 'E',
          text: 'Menganggap hasil survei tersebut kurang objektif karena responden biasanya mengisi kuesioner secara terburu-buru',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Menolak umpan balik masyarakat dan anti terhadap evaluasi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Survei kepuasan masyarakat adalah instrumen evaluasi wajib bagi instansi pemerintah. Respons optimal adalah **menganalisis akar hambatan (bottleneck)** dan merancang penyederhanaan proses kerja.',
      },
    },
    {
      id: 'TKP-01-HOTS-13',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Pendampingan Masyarakat Gagap Teknologi pada Layanan Daring',
      stem: 'Instansi Anda baru saja menerapkan sistem pendaftaran antrean sepenuhnya berbasis aplikasi ponsel pintar. Namun, masih banyak warga di wilayah Anda yang belum terbiasa menggunakan aplikasi tersebut dan datang langsung ke kantor dengan wajah bingung. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menyediakan pojok pendampingan digital di lobi kantor untuk membantu warga mengunduh dan mendaftar di aplikasi sambil tetap menyediakan kuota darurat bagi warga yang tidak memiliki ponsel pintar',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Transisi digital yang inklusif—mengedukasi warga memakai aplikasi baru sekaligus menjaga akses layanan bagi warga tanpa perangkat.',
        },
        {
          key: 'B',
          text: 'Membantu mendaftarkan akun mereka melalui ponsel masing-masing secara sabar di depan pintu masuk',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Sangat membantu dan edukatif, namun belum memikirkan solusi bagi warga yang sama sekali tidak punya ponsel pintar.',
        },
        {
          key: 'C',
          text: 'Memasang poster panduan bergambar berukuran besar tentang cara penggunaan aplikasi di ruang tunggu',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Informatif, tetapi kurang efektif bagi kelompok masyarakat yang membutuhkan bimbingan langsung.',
        },
        {
          key: 'D',
          text: 'Mendaftarkan mereka secara manual seperti biasa tanpa perlu menjelaskan penggunaan aplikasi karena akan memakan waktu lama',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Menghambat keberhasilan program digitalisasi layanan instansi.',
        },
        {
          key: 'E',
          text: 'Meminta warga pulang terlebih dahulu untuk mendaftar lewat aplikasi karena kantor sudah tidak menerima pendaftaran luring',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Kaku dan menciptakan kesenjangan akses pelayanan publik.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Transformasi digital pelayanan publik harus berjalan **inklusif**. Masa transisi memerlukan pendampingan langsung serta kanal cadangan bagi warga yang memiliki keterbatasan perangkat.',
      },
    },
    {
      id: 'TKP-01-HOTS-14',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Permintaan Informasi di Luar Jam Kerja via Kontak Pribadi',
      stem: 'Seorang pemohon yang pernah Anda layani menghubungi nomor telepon pribadi Anda pada malam hari untuk menanyakan persyaratan pengajuan dokumen baru yang akan ia urus minggu depan. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Merespons pesannya secara singkat dan ramah, memberikan tautan laman informasi resmi persyaratan layanan, serta menginformasikan kanal layanan informasi kantor yang aktif pada jam kerja',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Tetap ramah dan membantu memberikan rujukan resmi, sekaligus mengarahkan komunikasi selanjutnya ke kanal resmi kantor.',
        },
        {
          key: 'B',
          text: 'Menjelaskan seluruh rincian persyaratan secara lengkap melalui pesan pribadi malam itu juga',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Sangat membantu, tetapi berisiko membiasakan pemohon menggunakan jalur komunikasi pribadi di luar prosedur resmi.',
        },
        {
          key: 'C',
          text: 'Membalas pesannya keesokan pagi saat Anda sudah berada di kantor pada jam kerja',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Menjaga batas waktu kerja dengan wajar, meskipun respons singkat mengarahkan ke situs resmi bisa dilakukan lebih cepat.',
        },
        {
          key: 'D',
          text: 'Membalas bahwa Anda sedang beristirahat dan memintanya datang langsung ke kantor minggu depan untuk bertanya',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Kurang informatif padahal informasi persyaratan bisa diakses lewat kanal resmi.',
        },
        {
          key: 'E',
          text: 'Mengabaikan pesan tersebut dan memblokir nomornya karena mengganggu privasi di luar jam kerja',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Tidak ramah dan meninggalkan kesan buruk terhadap pelayanan instansi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Keseimbangan antara keramahan dan tata kelola profesional dicapai dengan **memberikan rujukan informasi resmi yang mudah diakses** sembari mengedukasi penggunaan kanal komunikasi institusi.',
      },
    },
    {
      id: 'TKP-01-HOTS-15',
      moduleId: 'TKP-01',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Dilema Antrean Prioritas Ibu Hamil vs Pemohon Terburu-buru',
      stem: 'Di loket pelayanan, seorang ibu hamil tua baru saja tiba dan hendak mengurus dokumen, sementara seorang pemohon reguler yang sudah mengantre selama dua puluh menit memprotes ketika Anda mempersilakan ibu hamil tersebut ke loket prioritas. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menjelaskan secara tenang dan santun kepada pemohon reguler mengenai kebijakan layanan prioritas bagi kelompok rentan sesuai standar pelayanan publik, sembari tetap memproses antreannya dengan sigap',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Teguh menjalankan standar layanan ramah kelompok rentan, mengedukasi pemohon lain dengan santun, dan menjaga kecepatan layanan.',
        },
        {
          key: 'B',
          text: 'Meminta izin secara sopan kepada pemohon reguler tersebut agar berkenan memberikan kesempatan lebih dulu kepada ibu hamil',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Santun dan empatik, tetapi layanan prioritas kelompok rentan adalah hak yang dijamin aturan, bukan sekadar belas kasihan.',
        },
        {
          key: 'C',
          text: 'Meminta rekan petugas lain membuka meja sementara untuk melayani ibu hamil tersebut agar tidak terjadi perdebatan di antrean',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Solutif meredam protes, namun tidak memberikan edukasi mengenai hak kelompok rentan.',
        },
        {
          key: 'D',
          text: 'Menyelesaikan pelayanan pemohon reguler tersebut terlebih dahulu baru kemudian melayani ibu hamil agar tidak menimbulkan keributan',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Mengorbankan hak prioritas kelompok rentan akibat tekanan protes.',
        },
        {
          key: 'E',
          text: 'Menegur pemohon reguler tersebut karena dianggap tidak memiliki rasa empati terhadap ibu hamil',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Menghakimi pengguna layanan secara emosional dan memicu pertengkaran.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Undang-Undang Pelayanan Publik mewajibkan penyediaan **perlakuan khusus bagi kelompok rentan** (penyandang disabilitas, lanjut usia, wanita hamil, anak-anak, dan korban bencana). Tugas petugas adalah menegakkannya dengan **komunikasi edukatif yang menenangkan**.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TKP-01-01',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Apa 4 kata kunci utama penentu Skor 5 pada aspek Pelayanan Publik?',
      back: '1. Responsif & Solutif\n2. Adil / Non-Diskriminatif (afirmasi kelompok rentan)\n3. Patuh SOP (tolak jalan pintas ilegal secara santun)\n4. Empatik & Tenang menghadapi keluhan',
      memoryHook: 'R-A-P-E: Responsif, Adil, Patuh SOP, Empatik.',
    },
    {
      id: 'FC-TKP-01-02',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Bagaimana pola jawaban Skor 5 jika ada sahabat/atasan meminta didahulukan tanpa antre?',
      back: 'Tolak secara SANTUN + jelaskan asas KEADILAN bagi semua pemohon + arahkan/bantu mengambil alur antrean resmi.',
      memoryHook: 'Tolak santun + edukasi + arahkan ke jalur resmi (bukan menolak ketus!).',
    },
    {
      id: 'FC-TKP-01-03',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Siapa saja kelompok rentan yang wajib mendapat pelayanan prioritas menurut UU Pelayanan Publik?',
      back: 'Penyandang disabilitas, lanjut usia (lansia), wanita hamil, anak-anak, dan korban bencana.',
      memoryHook: 'Disabilitas, Lansia, Ibu Hamil, Anak, Korban Bencana.',
    },
    {
      id: 'FC-TKP-01-04',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Apa langkah terbaik saat menghadapi pemohon yang marah besar di ruang tunggu pelayanan?',
      back: '1. Ajak ke ruang konsultasi terpisah (isolasi emosi).\n2. Dengarkan dengan tenang tanpa menyalahkan.\n3. Berikan solusi konkret sesuai prosedur.',
      memoryHook: 'Pindahkan dari keramaian -> Dengarkan -> Beri solusi.',
    },
    {
      id: 'FC-TKP-01-05',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Bagaimana sikap Skor 5 jika sistem komputer/jaringan mati saat antrean ramai?',
      back: 'Sampaikan permohonan maaf & info transparan, catat berkas/kontak pemohon secara manual (business continuity), dan koordinasi dengan tim IT.',
      memoryHook: 'Jangan suruh warga pulang tangan kosong—aktifkan pencatatan manual!',
    },
    {
      id: 'FC-TKP-01-06',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Bagaimana prinsip Service Recovery jika kesalahan pengetikan dokumen berasal dari petugas sendiri?',
      back: 'Akui kekeliruan dan minta maaf dengan tulus, lalu langsung cetak ulang dokumen yang benar tanpa meminta pemohon mengantre ulang.',
      memoryHook: 'Salah petugas = prioritas perbaikan langsung tanpa antre ulang.',
    },
    {
      id: 'FC-TKP-01-07',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Apa yang harus dilakukan jika jam istirahat tiba namun masih ada 2–3 orang yang sudah mengantre di loket?',
      back: 'Selesaikan pelayanan bagi pemohon yang sudah mengantre tersebut terlebih dahulu dengan ramah sebelum beristirahat.',
      memoryHook: 'Tuntaskan antrean yang tersisa di depan mata dulu.',
    },
    {
      id: 'FC-TKP-01-08',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Bagaimana memutus rantai "ping-pong birokrasi" ketika pemohon salah loket/unit?',
      back: 'Hubungi petugas unit tujuan terlebih dahulu untuk memastikan kesiapannya, lalu berikan arahan ruang/nama petugas secara jelas.',
      memoryHook: 'Pastikan penerima di unit sebelah siap sebelum mengarahkan warga.',
    },
    {
      id: 'FC-TKP-01-09',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Bagaimana sikap terbaik ketika warganet mengeluhkan layanan instansi di kolom komentar media sosial resmi?',
      back: 'Balas santun secara terbuka di komentar, ajak kirim detail via pesan pribadi (DM) untuk menjaga privasi data, dan tindak lanjuti ke unit terkait.',
      memoryHook: 'Respon publik santun + detail data lewat DM (jangan dihapus/debat!).',
    },
    {
      id: 'FC-TKP-01-10',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Bolehkah membacakan data pemohon melalui telepon kepada orang yang mengaku keluarganya?',
      back: 'Tidak boleh. Tolak dengan santun demi pelindungan data pribadi, lalu jelaskan prosedur pengecekan resmi dengan surat kuasa/nomor registrasi.',
      memoryHook: 'Kerahasiaan data pribadi warga tidak bisa dikompromikan lewat telepon.',
    },
    {
      id: 'FC-TKP-01-11',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Bagaimana solusi Skor 5 untuk transisi layanan digital bagi warga yang belum paham aplikasi?',
      back: 'Sediakan pojok pendampingan digital untuk mengedukasi warga memakai aplikasi + sediakan kuota darurat bagi warga yang tidak punya ponsel pintar.',
      memoryHook: 'Edukasi digital + tetap inklusif bagi yang tidak punya gawai.',
    },
    {
      id: 'FC-TKP-01-12',
      moduleId: 'TKP-01',
      category: 'TKP',
      front: 'Apa yang membedakan opsi Skor 5 dan Skor 4 pada soal Pelayanan Publik?',
      back: 'Opsi Skor 4 biasanya sudah ramah dan patuh aturan, tetapi pasif. Opsi Skor 5 selalu menambahkan tindakan proaktif/solutif yang tuntas.',
      memoryHook: 'Skor 4 = Ramah & Patuh; Skor 5 = Ramah + Patuh + Solusi Proaktif.',
    },
  ],
};
