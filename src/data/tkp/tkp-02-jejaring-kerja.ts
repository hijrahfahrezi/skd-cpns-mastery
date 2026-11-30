import { StudyModule } from '@/types/skd';

export const tkp02JejaringKerja: StudyModule = {
  id: 'TKP-02',
  category: 'TKP',
  order: 23,
  title: 'Jejaring Kerja & Kolaborasi',
  subtitle:
    'Sinergi lintas unit, komunikasi efektif, keterbukaan terhadap kritik, dan mendahulukan tujuan tim.',
  estimatedMinutes: 45,
  blueprint: [
    {
      type: 'summary',
      title: '1. Pengertian & Ciri Utama Aspek Jejaring Kerja (PermenPAN-RB & BerAKHLAK)',
      content:
        'Aspek Jejaring Kerja menilai kemampuan ASN dalam memulai dan menjaga hubungan kerja, bekerja sama, serta berbagi informasi dengan orang lain secara lancar. Kerja sama ini dilakukan di dalam bagian sendiri, antarbagian, antarinstansi, maupun dengan pihak luar kantor. Dalam nilai dasar (**Core Values**) ASN **BerAKHLAK** sesuai **UU No. 20 Tahun 2023** (Undang-Undang tentang ASN), aspek ini berkaitan langsung dengan dua nilai utama. Pertama, nilai **Kolaboratif**, yaitu memberi kesempatan kepada banyak pihak untuk ikut membantu, terbuka bekerja sama agar hasilnya lebih baik, dan memakai tenaga, alat, atau sarana secara bersama-sama. Kedua, nilai **Harmonis**, yaitu menghargai perbedaan latar belakang, suka menolong, dan menjaga suasana kerja tetap nyaman.',
      keyPoints: [
        '**Menahan Ego Pribadi dan Ego Sektoral**: Utamakan tujuan bersama kantor di atas keinginan pribadi, rasa gengsi, atau kepentingan bagian sendiri saja (**ego sektoral** artinya hanya mementingkan bagian kerja sendiri).',
        '**Cara Bicara yang Tegas, Sopan, dan Peduli**: Sampaikan perbedaan pendapat, perbaikan, atau teguran dengan kalimat yang sopan dan membangun. Sertakan bukti atau data nyata, lalu bicarakan di tempat yang tepat agar tidak mempermalukan rekan di depan umum.',
        '**Terbuka Menerima Kritik dan Masukan**: Dengarkan kritik dengan tenang tanpa marah. Periksa kebenarannya secara adil dan apa adanya, lalu pakai masukan itu untuk memperbaiki hasil kerja tim.',
        '**Berbagi Pengetahuan dan Kerja Sama Antarpegawai**: Aktiflah membagikan ilmu atau cara kerja kepada rekan satu kantor maupun antarbagian. Jaga kepercayaan rekan di dalam dan di luar kantor, serta selaraskan perbedaan cara kerja antarpegawai beda usia agar tugas bersama tetap lancar.',
        'Aturan wajib di semua soal TKP: **Jangan pernah melanggar SOP** (Standar Operasional Prosedur atau aturan kerja resmi) hanya demi cepat selesai atau karena kasihan. Berikan jalan keluar lain yang tetap **sah sesuai aturan dan aktif memudahkan warga atau rekan kerja**.',
        'Rumus cepat memilih jawaban TKP: **Skor 5 = Aktif Bertindak Duluan + Menyelesaikan Masalah Sampai Tuntas + Tetap Ikut SOP + Mengajak dan Membantu Orang Lain Agar Mampu**. Jika pilihan jawaban hanya diam atau menunggu, langsung memarahi, atau mengalihkan tugas ke orang lain (misalnya menyuruh baca sendiri), nilainya turun menjadi 4 atau 3.',
      ],
    },
    {
      type: 'comparison_table',
      title: '2. Perbandingan Jawaban Skor 5 dan Pengecoh Skor 4 pada Masalah Jejaring Kerja',
      headers: ['Situasi Dilema Kolaborasi', 'Ciri Opsi Skor 5 (Optimal & Sinergis)', 'Ciri Opsi Skor 4 (Pengecoh Terkuat)'],
      rows: [
        [
          'Usulan Anda ditolak mayoritas tim dalam rapat',
          'Menerima keputusan mufakat dengan lapang dada, tetap berkomitmen penuh menyukseskan opsi terpilih, dan menawarkan bantuan teknis agar eksekusinya optimal.',
          'Menerima keputusan rapat secara tenang dan mengikuti arahan ketua tim tanpa protes.',
        ],
        [
          'Rekan kerja lambat/pasif mengerjakan bagian proyek tim',
          'Mengajak berdiskusi secara personal untuk memahami kendalanya, mencari solusi pembagian ulang atau pendampingan agar target tim tetap tercapai tepat waktu.',
          'Mengingatkan rekan tersebut secara sopan mengenai batas waktu proyek agar ia segera menyelesaikannya.',
        ],
        [
          'Diminta membantu tugas mendesak unit kerja lain',
          'Mengatur prioritas waktu secara proporsional atau berkoordinasi dengan atasan langsung agar dapat membantu unit lain tanpa mengorbankan tugas utama.',
          'Bersedia membantu setelah seluruh pekerjaan pribadi selesai meski waktunya mepet.',
        ],
        [
          'Kritik keras terhadap hasil kerja Anda di forum rapat',
          'Mendengarkan dengan tenang, berterima kasih atas masukan, mengklarifikasi berbasis data jika perlu, dan segera menindaklanjuti poin perbaikan.',
          'Menerima kritik tersebut dengan sabar dan diam agar rapat tetap berjalan kondusif.',
        ],
        [
          'Konflik personal antaranggota yang menghambat kerja tim',
          'Menjadi penengah yang netral, mengajak kedua pihak berdialog berfokus pada tujuan bersama organisasi, dan menyepakati alur komunikasi profesional.',
          'Menasihati keduanya secara terpisah agar mengesampingkan urusan pribadi saat jam kerja.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '3. Urutan Sikap Jejaring Kerja dari Skor 5 sampai Skor 1',
      headers: ['Dimensi Kolaborasi', 'Skor 5 (Kolaborator Proaktif)', 'Skor 3 (Kooperatif Pasif)', 'Skor 1 (Egois / Destruktif)'],
      rows: [
        [
          'Berbagi Informasi & Data',
          'Proaktif membagikan data valid lintas unit disertai konteks agar keputusan bersama cepat dan akurat.',
          'Memberikan data hanya jika diminta secara resmi dan sesuai format standar.',
          'Menahan informasi strategis sebagai alat tawar atau karena takut dikritisi unit lain.',
        ],
        [
          'Relasi dengan Mitra Eksternal',
          'Menjaga komunikasi transparan, membangun kepercayaan jangka panjang, dan mencari solusi saling menguntungkan.',
          'Berkomunikasi seperlunya sesuai teks surat perjanjian tanpa membangun relasi lebih lanjut.',
          'Menyalahkan mitra secara sepihak atau memutus komunikasi saat terjadi hambatan teknis.',
        ],
        [
          'Adaptasi di Lingkungan/Tim Baru',
          'Aktif memperkenalkan diri, mempelajari budaya kerja tim, menawarkan kontribusi nyata, dan menjalin keakraban sehat.',
          'Menunggu diajak berinteraksi oleh rekan senior dan fokus mengerjakan tugas meja sendiri.',
          'Menutup diri, mengkritik budaya tim baru secara terbuka, atau membanding-bandingkannya dengan unit lama.',
        ],
        [
          'Tanggung Jawab Kegagalan Bersama',
          'Mendorong evaluasi berbasis sistem (*no-blame culture*), mengakui peran perbaikan unit sendiri, dan menyusun langkah korektif bersama.',
          'Menerima hasil evaluasi tim dan menunggu arahan pimpinan untuk langkah perbaikan berikutnya.',
          'Melempar kesalahan sepenuhnya ke bagian lain di hadapan pimpinan atau mitra eksternal.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Daftar Aturan Penting: UU ASN, BerAKHLAK, PDP, Disiplin PNS, dan SKB Radikalisme',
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
      title: '5. Panduan Ciri Skor 5 dan Jebakan Skor 4 pada 6 Aspek TKP',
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
      id: 'TKP-02-MD-01',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penerimaan Kritik Terbuka dalam Rapat Tim',
      stem: 'Dalam rapat evaluasi mingguan, seorang rekan kerja mengkritik cukup tajam konsep laporan yang Anda susun karena dinilai kurang memuat data pendukung dari lapangan. Sikap Anda yang paling tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mendengarkan kritik tersebut dalam diam dan mencatatnya tanpa banyak menanggapi agar rapat cepat selesai',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Terbuka dan mampu menahan emosi, tetapi kurang aktif mengajak berdiskusi untuk melengkapi data secara kolaboratif.',
        },
        {
          key: 'B',
          text: 'Menerima masukan tersebut dengan tenang, mengucapkan terima kasih, serta mengajak rekan tersebut berdiskusi setelah rapat untuk mengintegrasikan data lapangan yang ia miliki',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Menunjukkan kedewasaan emosional, keterbukaan terhadap kritik, dan langsung mengubahnya menjadi kolaborasi perbaikan nyata.',
        },
        {
          key: 'C',
          text: 'Menjelaskan bahwa keterbatasan waktu penyusunan membuat Anda hanya dapat menggunakan data sekunder yang tersedia di kantor',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Memberikan klarifikasi yang wajar, namun terkesan defensif sebelum mengakui perlunya perbaikan.',
        },
        {
          key: 'D',
          text: 'Meminta rekan tersebut menyusun ulang bagian laporan yang ia kritik karena ia yang lebih memahami kondisi lapangan',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Bersikap reaktif dan melempar tanggung jawab tugas yang menjadi amanah Anda.',
        },
        {
          key: 'E',
          text: 'Membantah kritikannya di hadapan forum rapat karena merasa ia tidak menghargai kerja keras Anda menyusun laporan',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Anti-kritik, emosional, dan merusak iklim kolaborasi tim.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam aspek Jejaring Kerja, **keterbukaan terhadap kritik** tidak cukup hanya dengan diam menerima (Skor 4), melainkan diikuti **apresiasi terhadap masukan dan ajakan kolaborasi** untuk menghasilkan kualitas kerja tim yang lebih baik (Skor 5).',
      },
    },
    {
      id: 'TKP-02-MD-02',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Berbagi Pengetahuan & Keterampilan (Knowledge Sharing)',
      stem: 'Seorang rekan satu bidang terlihat kesulitan mengolah data menggunakan fitur pivot table pada aplikasi lembar kerja baru, padahal Anda sendiri juga sedang mengejar tenggat penyelesaian laporan harian. Tindakan yang paling tepat Anda lakukan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menyelesaikan seluruh pekerjaan Anda terlebih dahulu dengan tenang, lalu baru menemuinya apabila masih tersisa waktu kerja',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Mengutamakan tanggung jawab pribadi dengan wajar, namun kurang sigap membantu kesulitan rekan satu tim.',
        },
        {
          key: 'B',
          text: 'Mengirimkan tautan video tutorial di internet agar ia dapat mempelajarinya secara mandiri tanpa mengganggu pekerjaan Anda',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Tetap memberikan solusi bantuan yang praktis, tetapi sentuhan kolaborasi dan pendampingan langsungnya lebih rendah.',
        },
        {
          key: 'C',
          text: 'Mengambil alih sementara fail datanya agar cepat selesai tanpa sempat menjelaskan cara penggunaannya',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Terlihat membantu, tetapi tidak memberdayakan kompetensi rekan dan berisiko mengganggu fokus tugas Anda sendiri.',
        },
        {
          key: 'D',
          text: 'Menyisihkan waktu sejenak di sela jeda kerja untuk mengajarkan langkah intinya secara ringkas dan berbagi templat agar ia bisa langsung mempraktikkannya sendiri',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Menerapkan knowledge sharing yang memberdayakan rekan sekaligus menjaga manajemen waktu agar tugas sendiri tetap terkendali.',
        },
        {
          key: 'E',
          text: 'Menyarankannya bertanya kepada staf IT atau mengikuti pelatihan resmi kantor karena Anda tidak punya waktu luang',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Individualistis dan enggan berbagi pengetahuan kepada rekan satu tim.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pilar **Kolaboratif** dan **Harmonis** ASN menuntut budaya *knowledge sharing* (berbagi pengetahuan). Solusi Skor 5 selalu menyeimbangkan **pemberdayaan rekan** (mengajari cara/templat, bukan mengambil alih total) dengan **ketuntasan tugas pribadi**.',
      },
    },
    {
      id: 'TKP-02-MD-03',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Sinergi Lintas Unit Tanpa Ego Sektoral',
      stem: 'Kepala subbagian dari unit kerja lain datang meminta dukungan tenaga dari tim Anda untuk membantu verifikasi data acara lintas instansi yang mendesak sore ini. Saat itu pekerjaan rutin Anda tidak terlalu mendesak. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Membantu sebatas memberi masukan teknis dari meja kerja Anda tanpa terlibat langsung dalam tim mereka',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Ada itikad membantu, tetapi masih menjaga jarak dari kebutuhan sinergi lintas unit.',
        },
        {
          key: 'B',
          text: 'Langsung membantu pekerjaan unit lain tersebut sepenuh hati tanpa perlu memberi tahu atasan langsung Anda',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Sangat antusias berkolaborasi lintas unit, namun mengabaikan etika koordinasi struktur dengan atasan langsung.',
        },
        {
          key: 'C',
          text: 'Menyambut baik permintaan tersebut, berkoordinasi singkat dengan atasan langsung untuk izin penugasan, lalu segera bergabung membantu unit tersebut hingga tuntas',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Memadukan semangat sinergi lintas unit tanpa ego sektoral dengan tata kelola koordinasi struktural yang tertib.',
        },
        {
          key: 'D',
          text: 'Meminta unit tersebut mengajukan surat permohonan bantuan personel secara resmi terlebih dahulu agar jelas pertanggungjawabannya',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Terlalu birokratis dan kaku ketika menghadapi kebutuhan kolaborasi mendesak.',
        },
        {
          key: 'E',
          text: 'Menolak permintaan tersebut karena tugas verifikasi data acara bukan merupakan uraian tugas pokok dan fungsi bagian Anda',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Ego sektoral tinggi dan menghambat keberhasilan program organisasi secara keseluruhan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Hilangkan **ego sektoral**! Organisasi pemerintahan bekerja sebagai satu kesatuan sistem. Ketika tugas utama aman dan ada koordinasi izin dengan atasan langsung, membantu unit lain adalah cerminan jejaring kerja unggul.',
      },
    },
    {
      id: 'TKP-02-MD-04',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Adaptasi & Membangun Jejaring di Tim Baru',
      stem: 'Anda baru saja dimutasi ke unit kerja baru yang sebagian besar pegawainya sudah bekerja bersama selama bertahun-tahun dan tampak cukup canggung berinteraksi dengan pendatang baru. Langkah awal yang paling efektif Anda lakukan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Proaktif memperkenalkan diri dengan ramah, mempelajari ritme kerja serta kebiasaan positif tim, dan menawarkan bantuan pada pekerjaan bersama untuk membangun kepercayaan',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Inisiatif sosial tinggi, rendah hati mempelajari kultur baru, dan membuktikan nilai tambah lewat kontribusi kerja.',
        },
        {
          key: 'B',
          text: 'Bersikap ramah, menyapa setiap rekan yang berpapasan, dan menunggu waktu agar hubungan mencair secara alami',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Sopan dan positif, tetapi masih cenderung menunggu pencairan suasana daripada proaktif berkolaborasi.',
        },
        {
          key: 'C',
          text: 'Fokus mengerjakan tugas pribadi dengan hasil sebaik mungkin agar rekan-rekan baru segan dan menghormati kinerja Anda',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Profesional secara individu, tetapi belum membangun jejaring relasi interpersonal di dalam tim.',
        },
        {
          key: 'D',
          text: 'Lebih sering berkomunikasi dengan rekan dari unit lama Anda agar tetap merasa nyaman selama masa penyesuaian',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Menghambat integrasi diri dengan lingkungan kerja yang baru.',
        },
        {
          key: 'E',
          text: 'Mengeluhkan sikap tertutup tim baru tersebut kepada atasan agar atasan menegur mereka supaya lebih ramah',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Memicu ketegangan sejak awal dan menunjukkan ketidakmampuan beradaptasi sosial.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Kemampuan membangun jejaring kerja diawali dengan **proaktif membuka komunikasi** dan **adaptasi budaya kerja**. Kepercayaan tim baru tidak diminta, melainkan dibangun melalui keramahan dan kontribusi nyata.',
      },
    },
    {
      id: 'TKP-02-MD-05',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Komunikasi Asertif saat Terjadi Salah Paham Kerja',
      stem: 'Menjelang tenggat pengumpulan proposal bersama, Anda mendapati bahwa bagian analisis anggaran yang dikerjakan rekan tim Anda menggunakan asumsi tahun lalu sehingga tidak sinkron dengan bagian program yang Anda susun. Tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Langsung memperbaiki angka anggaran tersebut sendiri tanpa memberi tahu rekan Anda agar proposal cepat terkirim',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Menyelamatkan tenggat, namun melewati komunikasi dengan pemilik tugas sehingga berisiko memicu salah paham lanjutan.',
        },
        {
          key: 'B',
          text: 'Menegurnya di grup percakapan tim agar anggota lain juga mengetahui ketidaktelitian tersebut dan segera waspada',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Mempermalukan rekan di ruang bersama tim sehingga merusak keharmonisan.',
        },
        {
          key: 'C',
          text: 'Mengumpulkan proposal apa adanya sesuai tenggat lalu menyampaikan kepada pimpinan bahwa kesalahan angka berasal dari rekan Anda',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Membiarkan hasil kerja tim cacat demi menyalahkan rekan kerja.',
        },
        {
          key: 'D',
          text: 'Mengirimkan pesan singkat berisi rincian asumsi terbaru dan memintanya segera merevisi bagian anggaran sebelum sore',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Jelas dan sopan, tetapi komunikasi satu arah via pesan berisiko kurang cepat dibanding sinkronisasi langsung.',
        },
        {
          key: 'E',
          text: 'Segera menghubungi rekan tersebut secara pribadi dengan bahasa yang santun, menyamakan persepsi asumsi tahun berjalan, dan menawarkan bekerja bersama menyinkronkan angkanya',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Komunikasi asertif di jalur privat (menjaga muka rekan), fokus menyamakan persepsi, dan langsung berkolaborasi menuntaskan perbaikan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Prinsip emas komunikasi tim: **"Puji di depan umum, koreksi secara pribadi"**. Mengklarifikasi salah paham secara personal dengan nada kolaboratif mempercepat perbaikan tanpa menimbulkan luka relasi.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TKP-02-HOTS-01',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Benturan Jadwal Rapat Lintas Instansi',
      stem: 'Anda ditunjuk menjadi penanggung jawab koordinasi untuk dua program kerja sama dengan instansi eksternal yang berbeda. Mendadak kedua instansi tersebut mengundang rapat finalisasi nota kesepahaman pada hari dan jam yang persis bersamaan, dan kehadiran unit Anda sangat menentukan keputusan. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menghadiri rapat pertama secara penuh dan mengirim pesan singkat ke rapat kedua untuk meminta penjadwalan ulang di lain hari',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Menjaga salah satu mitra, tetapi berisiko menunda agenda mitra kedua tanpa menyiapkan delegasi atau opsi sinkron.',
        },
        {
          key: 'B',
          text: 'Meminta salah satu instansi mengalah dan mengganti jadwal karena unit Anda sudah lebih dulu mengonfirmasi instansi lainnya',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Kaku dan kurang menunjukkan keluwesan diplomasi dalam menjaga hubungan antarlembaga.',
        },
        {
          key: 'C',
          text: 'Melaporkan kondisi tersebut kepada pimpinan, menugaskan rekan tim yang menguasai materi sebagai delegasi terbriefing di satu forum sementara Anda memimpin forum lainnya, atau mengatur rapat paralel dengan komunikasi awal yang santun ke kedua mitra',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Solusi manajemen jejaring yang matang—melibatkan pimpinan, memberdayakan delegasi tim dengan bekal lengkap, dan menjaga kedua mitra tetap terlayani tanpa penundaan.',
        },
        {
          key: 'D',
          text: 'Menghadiri setengah jam pertama di instansi satu lalu berpindah ke instansi dua agar kedua pihak tetap melihat kehadiran Anda',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Berusaha adil hadir di keduanya, namun berisiko tertinggal substansi keputusan krusial di kedua forum.',
        },
        {
          key: 'E',
          text: 'Memutuskan tidak menghadiri kedua rapat tersebut dan meminta kedua mitra mengirimkan notulensi tertulis saja untuk Anda pelajari',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Melepas tanggung jawab koordinasi dan merusak kepercayaan mitra eksternal.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam jejaring kerja lintas instansi, pemimpin koordinasi harus mengandalkan **kekuatan tim (delegasi terstruktur)** dan **transparansi komunikasi**. Membekali rekan setim dengan mandat dan poin keputusan yang jelas membuat dua forum strategis berjalan serentak.',
        trapWarning:
          'Waspadai opsi D (berpindah-pindah setengah waktu): terdengar heroik, tetapi dalam rapat finalisasi MoU, meninggalkan ruang sebelum kesepakatan tuntas justru rawan salah keputusan.',
      },
    },
    {
      id: 'TKP-02-HOTS-02',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Anggota Tim Pasif / Free-Rider dalam Proyek Bersama',
      stem: 'Anda tergabung dalam tim penyusunan kajian kebijakan lintas seksi. Menjelang tiga hari sebelum presentasi ke pimpinan, satu anggota tim belum juga menyerahkan bagian analisisnya dan cenderung sulit dihubungi di ruang kerja bersama. Langkah terbaik yang Anda lakukan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengingatkannya kembali melalui pesan teks resmi bahwa tenggat tinggal tiga hari dan bagiannya sangat ditunggu tim',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Sopan dan mengingatkan komitmen, tetapi kurang proaktif menggali hambatan atau menyiapkan mitigasi bersama.',
        },
        {
          key: 'B',
          text: 'Mendatanginya secara pribadi dengan pendekatan empatik untuk mengetahui kendala yang ia hadapi, lalu menyepakati langkah pendampingan atau pembagian ulang beban kerja bersama ketua tim agar kajian selesai tepat waktu',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Menggabungkan empati personal, pencarian akar masalah, pelibatan koordinator tim, dan penyelamatan target organisasi.',
        },
        {
          key: 'C',
          text: 'Langsung melaporkan ketidakkooperatifan anggota tersebut kepada pimpinan agar ia mendapat teguran disiplin',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Langsung melakukan eskalasi hukuman tanpa komunikasi persuasif internal terlebih dahulu.',
        },
        {
          key: 'D',
          text: 'Mengisi kekosongan bagian analisisnya dengan data seadanya agar naskah tetap bisa dikumpulkan',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Berinisiatif menutup lubang tim, tetapi menurunkan kualitas kajian dan tidak menyelesaikan perilaku pasif anggota.',
        },
        {
          key: 'E',
          text: 'Membiarkan bagian analisisnya tetap kosong pada draf final sebagai bukti di depan pimpinan siapa yang tidak bekerja',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Sabotase pasif terhadap kinerja tim demi membuktikan kesalahan satu individu.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Sebelum menghakimi anggota tim yang pasif sebagai pemalas, kolaborator sejati **menggali akar hambatan secara personal** (bisa jadi ia kewalahan beban tugas lain atau bingung metodologi) lalu bersama tim mencari skema penyelamatan target.',
      },
    },
    {
      id: 'TKP-02-HOTS-03',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Usulan Brilian Anda Ditolak Mayoritas Anggota Tim',
      stem: 'Anda telah merancang ide alur kerja digital yang menurut perhitungan Anda mampu memangkas waktu pengerjaan tim hingga separuhnya. Namun, dalam rapat tim, mayoritas anggota justru memilih mempertahankan metode lama dengan beberapa penyesuaian kecil karena dianggap lebih minim risiko. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menerima keputusan rapat dengan tenang dan tetap menjalankan tugas bagian Anda sesuai metode yang disepakati mayoritas',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Demokratis dan patuh keputusan tim, tetapi belum berupaya memberi kontribusi ekstra atau ruang uji coba yang konstruktif.',
        },
        {
          key: 'B',
          text: 'Tetap menggunakan metode baru Anda secara diam-diam khusus untuk pekerjaan Anda sendiri untuk membuktikan bahwa ide Anda lebih unggul',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Berjalan sendiri di luar kesepakatan tim dan berpotensi menimbulkan ketidaksinkronan alur kerja.',
        },
        {
          key: 'C',
          text: 'Menerima keputusan forum dengan berat hati dan memilih bersikap pasif dalam diskusi proyek berikutnya',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Tidak membangkang, tetapi memendam kekecewaan sehingga menurunkan partisipasi kolaboratif.',
        },
        {
          key: 'D',
          text: 'Menerima keputusan mufakat dengan lapang dada, mendukung penuh kesuksesan metode terpilih, serta mengusulkan secara santun agar ide digitalisasi Anda dicatat sebagai bahan uji coba skala kecil pada evaluasi tahap berikutnya',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Menjunjung tinggi komitmen tim (disagree and commit), tetap antusias berkontribusi, dan menjaga ruang inovasi secara elegan tanpa memaksa.',
        },
        {
          key: 'E',
          text: 'Menyatakan bahwa tim Anda tertinggal pola pikirnya dan enggan bertanggung jawab jika target waktu nanti meleset',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Arogan, memecah kekompakan tim, dan lepas tangan terhadap hasil bersama.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Prinsip kolaborasi profesional dikenal dengan **"Disagree and Commit"**: beradu argumen berbasis data saat diskusi adalah hal sehat, namun begitu keputusan bersama diambil, seluruh anggota berkomitmen penuh menyukseskannya.',
      },
    },
    {
      id: 'TKP-02-HOTS-04',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Konflik Personal Dua Rekan Kunci Menghambat Sinergi',
      stem: 'Anda menjadi koordinator teknis proyek pengadaan sistem yang melibatkan dua staf ahli berkinerja tinggi. Belakangan keduanya terlibat kesalahpahaman pribadi di luar kantor sehingga di ruang rapat mereka saling menolak berdiskusi langsung dan membuat integrasi modul terhambat. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengajak keduanya berdialog dalam suasana netral secara terpisah maupun bersama, mengingatkan kembali visi bersama proyek, dan menyepakati protokol komunikasi profesional agar integrasi modul tetap berjalan',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Memainkan peran mediator aktif, memisahkan isu pribadi dari tujuan organisasi, dan membangun kesepakatan tata komunikasi kerja.',
        },
        {
          key: 'B',
          text: 'Menjadi perantara pesan di antara keduanya dengan meneruskan seluruh kebutuhan data dari satu pihak ke pihak lainnya',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Menjaga pekerjaan tetap jalan sementara, tetapi memelihara tembok pemisah dan membuat alur komunikasi tidak efisien.',
        },
        {
          key: 'C',
          text: 'Meminta keduanya secara profesional mengesampingkan ego pribadi masing-masing di dalam rapat tim',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Tegas menjaga profesionalisme, namun tanpa memfasilitasi mediasi dialog yang benar-benar mencairkan kebuntuan.',
        },
        {
          key: 'D',
          text: 'Mengusulkan kepada pimpinan agar salah satu dari mereka segera dipindahkan ke proyek lain supaya tim kembali tenang',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Mengorbankan talenta ahli yang dibutuhkan proyek sebelum berupaya melakukan resolusi konflik.',
        },
        {
          key: 'E',
          text: 'Membiarkan mereka menyelesaikan masalah pribadinya sendiri sambil menunda jadwal integrasi sistem sampai mereka akur',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Abai terhadap kepemimpinan koordinasi dan membiarkan target organisasi tersandera konflik pribadi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Resolusi konflik dalam jejaring kerja menuntut kemampuan **mediasi yang netral dan berfokus pada tujuan bersama (*common goal*)**. Memfasilitasi dialog dengan aturan main profesional jauh lebih efektif daripada menjadi "kurir pesan" (Skor 3) atau menyingkirkan salah satu pihak (Skor 2).',
      },
    },
    {
      id: 'TKP-02-HOTS-05',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Kolaborasi dengan Mitra Eksternal Berbeda Budaya Kerja',
      stem: 'Instansi Anda menggandeng tim relawan teknologi dari komunitas startup untuk membangun portal informasi publik. Gaya komunikasi mereka sangat santai dan serba cepat lewat aplikasi pesan instan, yang sering membuat sebagian pejabat struktural di kantor Anda merasa kurang nyaman karena terbiasa dengan alur surat formal. Peran Anda sebagai penghubung tim adalah ....',
      options: [
        {
          key: 'A',
          text: 'Meminta tim komunitas startup sepenuhnya mengikuti tata persuratan birokrasi pemerintah sejak hari pertama tanpa kompromi',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Kaku dan berpotensi mematikan kelincahan kolaborasi mitra eksternal.',
        },
        {
          key: 'B',
          text: 'Meminta pejabat di kantor Anda memaklumi gaya komunikasi anak muda startup demi kelancaran proyek',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Memahami sisi eksternal, tetapi kurang memperhatikan kebutuhan tata kelola akuntabilitas formal birokrasi.',
        },
        {
          key: 'C',
          text: 'Mewakili seluruh komunikasi teknis sendirian tanpa mempertemukan langsung kedua pihak agar tidak terjadi gesekan budaya',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Mencegah gesekan jangka pendek, tetapi membuat kolaborasi bergantung pada satu individu (*single point of failure*).',
        },
        {
          key: 'D',
          text: 'Mengusulkan pemutusan kerja sama jika komunitas tersebut tidak bisa menyesuaikan etika birokrasi instansi',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Menutup peluang kolaborasi pentahelix yang sangat bermanfaat bagi publik.',
        },
        {
          key: 'E',
          text: 'Menyepakati aturan main hibrida bersama kedua pihak: diskusi teknis harian dilakukan cepat lewat kanal digital, sementara keputusan final dan serah terima fitur tetap didokumentasikan secara formal untuk akuntabilitas',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Menjembatani dua budaya kerja secara cerdas—mempertahankan kelincahan inovasi sekaligus memenuhi akuntabilitas administrasi pemerintah.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam kolaborasi lintas sektor (pemerintah, akademisi, bisnis, komunitas, media), peran ASN adalah menjadi **jembatan adaptif** yang menggabungkan **kelincahan eksekusi** dan **ketertiban akuntabilitas hukum**.',
      },
    },
    {
      id: 'TKP-02-HOTS-06',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Kredit Kerja Tim Diklaim Sepihak oleh Rekan',
      stem: 'Dalam rapat paparan hasil kerja di hadapan kepala dinas, seorang rekan satu tim yang mendapat giliran presentasi menjelaskan rancangan inovasi yang sebenarnya Anda susun bersama tim seolah-olah seluruh ide dan pengerjaannya berasal dari dirinya sendiri. Sikap Anda yang paling bijaksana adalah ....',
      options: [
        {
          key: 'A',
          text: 'Langsung memotong presentasinya di hadapan kepala dinas untuk mengklarifikasi peran besar Anda dalam menyusun inovasi tersebut',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Reaktif di forum pimpinan dan menciptakan drama internal yang merusak citra kekompakan tim.',
        },
        {
          key: 'B',
          text: 'Berdiam diri saja sepanjang rapat dan tidak lagi mau terlibat dalam tim jika ia masih menjadi anggotanya',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Menyimpan dendam pasif yang merusak kolaborasi jangka panjang.',
        },
        {
          key: 'C',
          text: 'Menjaga fokus rapat tetap produktif dengan menambahkan penjelasan teknis kolaboratif pada sesi tanya jawab tanpa mempermalukannya, lalu berbicara secara pribadi setelah rapat untuk mengingatkan pentingnya saling menghargai kontribusi tim',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Menjaga marwah tim di depan pimpinan, menunjukkan penguasaan substansi secara elegan, dan menyelesaikan etika kredit tim secara asertif di ruang privat.',
        },
        {
          key: 'D',
          text: 'Menerima situasi tersebut dengan ikhlas tanpa perlu membahasnya lagi karena yang terpenting hasil kerja tim diterima pimpinan',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Berjiwa besar mendahulukan keberhasilan program, tetapi tidak memberikan umpan balik korektif agar budaya saling mengakui kontribusi tetap sehat.',
        },
        {
          key: 'E',
          text: 'Mengirimkan email khusus kepada kepala dinas berisi tangkapan layar riwayat file untuk membuktikan siapa penyusun aslinya',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Menyampaikan fakta, tetapi melewati komunikasi langsung dengan rekan kerja terlebih dahulu.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Menghadapi pengakuan sepihak di forum pimpinan memerlukan **kecerdasan emosional tinggi**. Menahan diri dari konflik terbuka di depan pimpinan menjaga fokus pada kualitas substansi, sementara pembicaraan asertif secara pribadi setelah rapat mendidik etika kolaborasi.',
      },
    },
    {
      id: 'TKP-02-HOTS-07',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Ego Sektoral Antarbidang dalam Pengelolaan Data Terpadu',
      stem: 'Anda ditugaskan membangun pusat data kinerja terpadu instansi. Namun, kepala seksi dari bidang lain tampak enggan menyerahkan data mentah bidangnya karena khawatir data yang belum sempurna tersebut akan memicu kritik dari pimpinan terhadap kinerja unitnya. Langkah Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menegaskan bahwa pengumpulan data ini adalah perintah langsung pimpinan sehingga bidang tersebut wajib segera menyerahkannya',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Mengandalkan tekanan otoritas formal tanpa membangun rasa aman dan kepercayaan antarunit.',
        },
        {
          key: 'B',
          text: 'Berdiskusi secara persuasif untuk memahami kekhawatirannya, menegaskan bahwa tujuan integrasi data adalah perbaikan bersama bukan mencari kesalahan, serta menawarkan pendampingan verifikasi awal sebelum data tampil di dasbor pimpinan',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Membangun psychological safety antarunit, menyamakan tujuan bersama, dan memberikan dukungan teknis konkret agar mitra percaya.',
        },
        {
          key: 'C',
          text: 'Menunggu kesediaan bidang tersebut sambil tetap menampilkan dasbor dengan data bidang lain yang sudah siap saja',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Pasif dan membiarkan pusat data instansi tidak lengkap.',
        },
        {
          key: 'D',
          text: 'Menjelaskan manfaat pusat data terpadu bagi kemudahan pelaporan bidangnya di masa depan melalui surat dinas resmi',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Persuasif secara formal dan menonjolkan manfaat bersama, meskipun belum meredakan kekhawatiran teknis terkait data mentah.',
        },
        {
          key: 'E',
          text: 'Melaporkan kepada pimpinan bahwa bidang tersebut sengaja menutupi data kinerja agar pimpinan langsung menegurnya',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Memicu permusuhan antarbidang dan memperkeras ego sektoral.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Kunci menembus **ego sektoral dan siloing data** adalah membangun **rasa percaya (*trust*)**. Ketika unit lain merasa aman bahwa integrasi data bertujuan membantu mereka memperbaiki layanan—bukan menjadi alat penghakiman—kolaborasi akan terbuka.',
      },
    },
    {
      id: 'TKP-02-HOTS-08',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Membangun Jejaring Kerja Lintas Daerah / Lintas Sektor',
      stem: 'Anda mendapat mandat membentuk jejaring penanganan sampah terpadu yang melibatkan dinas lingkungan hidup kabupaten tetangga, asosiasi bank sampah warga, dan pelaku usaha lokal. Pada pertemuan perdana, masing-masing pihak cenderung hanya menyoroti beban biaya dan kepentingan kelompoknya sendiri. Tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Membagikan draf pembagian tugas yang sudah Anda siapkan dari kantor agar semua pihak tinggal menyetujui',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Terstruktur, tetapi pendekatan top-down sering kurang memunculkan rasa memiliki dari mitra eksternal.',
        },
        {
          key: 'B',
          text: 'Mendengarkan seluruh keluhan setiap pihak dan memutuskan untuk menunda pembahasan teknis sampai masing-masing membawa anggaran sendiri',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Pasif dan membuat momentum pembentukan jejaring kehilangan arah.',
        },
        {
          key: 'C',
          text: 'Memfokuskan kerja sama hanya dengan dinas kabupaten tetangga terlebih dahulu karena sesama instansi pemerintah lebih mudah diatur',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Menggugurkan prinsip jejaring inklusif lintas pemangku kepentingan.',
        },
        {
          key: 'D',
          text: 'Memfasilitasi pemetaan masalah bersama, menyoroti manfaat langsung yang diperoleh tiap pihak jika bersinergi, lalu merumuskan pembagian peran yang adil sesuai kapasitas sumber daya masing-masing',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Menerapkan prinsip kolaborasi win-win (nilai tambah bersama) dan membagi peran secara proporsional sesuai kekuatan tiap mitra.',
        },
        {
          key: 'E',
          text: 'Mengingatkan seluruh peserta forum tentang urgensi isu lingkungan agar mereka bersedia berkorban demi kepentingan masyarakat',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Menggugah kesadaran bersama yang baik, tetapi belum memetakan skema manfaat timbal balik yang berkelanjutan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Jejaring kerja lintas sektor hanya akan berkelanjutan apabila dibangun di atas **prinsip nilai tambah bersama (*mutual benefit*)** dan **pemetaan kontribusi sesuai kapasitas** masing-masing pihak.',
      },
    },
    {
      id: 'TKP-02-HOTS-09',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Perbedaan Gaya Kerja Generasi Senior vs Junior',
      stem: 'Di seksi Anda terdapat kesenjangan cara kerja: pegawai senior lebih nyaman berkoordinasi melalui diskusi tatap muka dan catatan cetak, sedangkan CPNS muda lebih mengandalkan penyuntingan dokumen daring bersama dan grup chat, sehingga sering terjadi versi file yang tidak sinkron. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengajak kedua kelompok bersepakat membangun alur kerja jembatan—misalnya diskusi tatap muka singkat untuk menyepakati poin utama, lalu didokumentasikan pada satu tautan bersama dengan pendampingan santai bagi pegawai senior',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Menghormati preferensi senior sekaligus merawat efisiensi digital generasi muda melalui pendampingan inklusif tanpa memihak.',
        },
        {
          key: 'B',
          text: 'Meminta pegawai senior wajib belajar menggunakan aplikasi dokumen daring karena instansi menuntut transformasi digital',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Berorientasi modernisasi, tetapi kurang empatik dan berisiko memicu resistensi generasi senior.',
        },
        {
          key: 'C',
          text: 'Mengikuti cara kerja dokumen cetak agar pegawai senior tetap nyaman karena mereka lebih berpengalaman di kantor',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Mengorbankan efisiensi kolaborasi modern demi menghindari penyesuaian.',
        },
        {
          key: 'D',
          text: 'Menjadi sukarelawan yang setiap sore merangkum catatan cetak pegawai senior ke dalam dokumen daring milik tim muda',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Sangat peduli menjaga harmoni dan sinkronisasi data, tetapi kurang membangun kemandirian kolaborasi lintas generasi.',
        },
        {
          key: 'E',
          text: 'Memisahkan pembagian tugas agar kelompok senior dan junior bekerja pada proyek yang berbeda supaya tidak sering bentrok',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Memecah kohesi tim dan menghilangkan peluang transfer pengalaman lintas generasi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Sinergi antargenerasi membutuhkan **saling menghargai kekuatan masing-masing**: kebijaksanaan dan ketelitian senior dipadukan dengan kecepatan teknologi junior melalui **pendampingan yang santun**.',
      },
    },
    {
      id: 'TKP-02-HOTS-10',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Menjaga Kepercayaan Mitra Saat Terjadi Keterlambatan Internal',
      stem: 'Unit Anda berjanji mengirimkan draf final dokumen perjanjian kerja sama kepada mitra universitas pada hari Rabu. Namun, proses telaah hukum di internal kantor Anda ternyata membutuhkan tambahan waktu hingga hari Jumat. Sebagai penghubung utama dengan universitas tersebut, tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menghubungi pihak universitas pada hari Jumat saat dokumen benar-benar sudah siap disertai permohonan maaf atas keterlambatan',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Membiarkan mitra menunggu dalam ketidakpastian selama dua hari tanpa kabar apa pun.',
        },
        {
          key: 'B',
          text: 'Mengirimkan draf kasar yang belum selesai ditelaah bagian hukum pada hari Rabu agar terkesan tetap menepati janji',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Berisiko hukum tinggi dan dapat memicu revisi berulang yang merusak kredibilitas instansi.',
        },
        {
          key: 'C',
          text: 'Memberi kabar pada hari Rabu bahwa proses penandatanganan mundur ke hari Jumat karena kendala bagian hukum kantor Anda',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Memberi informasi tepat waktu, namun cenderung menyalahkan bagian internal lain di hadapan pihak luar.',
        },
        {
          key: 'D',
          text: 'Menginformasikan lebih awal sebelum hari Rabu mengenai perlunya pendalaman telaah demi keamanan bersama serta memastikan tanggal baru penyerahan pada hari Jumat',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Transparan lebih awal dan menjaga nama baik internal kantor, sedikit di bawah opsi E yang turut melibatkan mitra dalam persiapan paralel.',
        },
        {
          key: 'E',
          text: 'Segera menghubungi narahubung universitas sebelum hari Rabu dengan bahasa santun untuk menyampaikan perpanjangan waktu hingga Jumat demi ketelitian klausul bersama, sekaligus membagikan poin ringkasan substansi agar tim universitas tetap bisa mempersiapkan agenda lanjutannya',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Menjaga kepercayaan mitra melalui komunikasi proaktif sebelum tenggat, melindungi reputasi internal instansi, dan menjaga momentum kerja mitra tetap jalan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam menjaga jejaring mitra, **kepercayaan (*trust*)** tidak hancur karena keterlambatan yang terkomunikasikan lebih awal, melainkan hancur karena **diam tanpa kabar** atau **saling menyalahkan unit internal di depan pihak luar**.',
      },
    },
    {
      id: 'TKP-02-HOTS-11',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Menjadi Ketua Tim Ad-Hoc dengan Anggota Lebih Senior',
      stem: 'Anda ditunjuk pimpinan memimpin tim ad-hoc percepatan akreditasi layanan yang beranggotakan beberapa pejabat fungsional yang usia dan masa kerjanya jauh lebih senior daripada Anda. Pada awal rapat, terasa suasana canggung dan beberapa anggota senior tampak ragu terhadap arah kerja tim. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menegaskan surat keputusan penunjukan Anda sebagai ketua tim agar seluruh anggota mematuhi jadwal kerja yang telah Anda susun',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Mengedepankan kekuasaan formal secara kaku yang dapat memicu penolakan psikologis.',
        },
        {
          key: 'B',
          text: 'Meminta salah satu anggota paling senior untuk mengambil alih pimpinan rapat agar Anda tidak merasa sungkan mengarahkan mereka',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Melepas mandat kepemimpinan yang telah dipercayakan organisasi kepada Anda.',
        },
        {
          key: 'C',
          text: 'Membuka rapat dengan menghargai pengalaman para senior, memaparkan kerangka target bersama secara jelas, lalu mengajak mereka berdiskusi merumuskan pembagian peran yang mengoptimalkan keahlian masing-masing',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Kepemimpinan kolaboratif yang rendah hati namun tetap terarah—mengakui nilai senioritas sekaligus menjaga kejelasan target organisasi.',
        },
        {
          key: 'D',
          text: 'Menyusun pembagian tugas secara tertulis dan langsung membagikannya agar setiap orang bekerja di bagian masing-masing tanpa banyak rapat',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Menghindari kecanggungan rapat, tetapi melewatkan proses penyelarasan visi dan keterlibatan anggota.',
        },
        {
          key: 'E',
          text: 'Mendekati para anggota senior secara santun sebelum rapat resmi untuk meminta masukan dan dukungan atas rencana kerja tim',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Langkah lobi informal yang sangat baik, meski tetap perlu dilengkapi fasilitasi pembagian peran kolektif yang jelas di forum tim.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Memimpin rekan yang lebih senior menuntut **kepemimpinan partisipatif (*servant & collaborative leadership*)**: tetap memegang kejelasan target dan koridor organisasi, sambil **menghormati rekam jejak serta melibatkan pengalaman mereka** dalam pengambilan keputusan teknis.',
      },
    },
    {
      id: 'TKP-02-HOTS-12',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Kolaborasi Kerja Jarak Jauh / Tim Hibrida Lintas Zona Waktu',
      stem: 'Anda tergabung dalam gugus tugas nasional yang anggotanya tersebar di wilayah WIB, WITA, dan WIT. Perbedaan jam kerja efektif sering membuat pesan di grup koordinasi tertumpuk dan beberapa anggota wilayah timur merasa tertinggal keputusan penting. Tindakan yang Anda usulkan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menetapkan seluruh rapat koordinasi harus mengikuti jam kerja kantor pusat di WIB agar standar waktunya seragam',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Tidak inklusif terhadap anggota tim di zona waktu tengah dan timur.',
        },
        {
          key: 'B',
          text: 'Mengusulkan kesepakatan jendela jam rapat inti yang adil bagi semua zona waktu, menggunakan papan tugas daring terpusat, dan membudayakan rangkuman keputusan tertulis setelah setiap sesi agar anggota lintas zona selalu sinkron',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Solusi kolaborasi asinkron-sinkron yang adil, inklusif lintas wilayah, dan memastikan transparansi informasi bagi seluruh tim.',
        },
        {
          key: 'C',
          text: 'Membentuk sub-grup percakapan terpisah untuk masing-masing wilayah agar diskusi lebih fokus',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Mengurangi kepadatan chat, tetapi berisiko memecah keterpaduan informasi antarkantor wilayah.',
        },
        {
          key: 'D',
          text: 'Menulis rangkuman hasil rapat harian secara rutin di grup percakapan agar anggota yang tertinggal dapat membacanya',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Sangat membantu pemerataan informasi, namun belum membenahi keadilan penjadwalan rapat inti dan sistem pelacakan tugas.',
        },
        {
          key: 'E',
          text: 'Meminta anggota wilayah timur lebih aktif menggulir riwayat pesan grup di luar jam kerja agar tidak ketinggalan berita',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Membebankan ketidaknyamanan sistem secara sepihak kepada sebagian anggota tim.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Kolaborasi tim terdistribusi menuntut **desain komunikasi inklusif**: irisan jam sinkron yang adil (*overlapping hours*) dipadukan dengan **dokumentasi asinkron yang rapi** (*single source of truth*).',
      },
    },
    {
      id: 'TKP-02-HOTS-13',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Menjaga Profesionalisme Kolaborasi di Tengah Persaingan Promosi',
      stem: 'Menjelang pengisian formasi jabatan fungsional ahli madya di unit Anda, suasana kerja di antara beberapa pegawai yang memenuhi syarat mendadak menjadi kaku dan mereka mulai enggan saling berbagi referensi regulasi maupun data kerja. Anda termasuk salah satu kandidat yang memenuhi syarat. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menjaga jarak sementara dari persaingan tersebut dan hanya fokus menyiapkan berkas portofolio pribadi Anda',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Menghindari konflik secara netral, tetapi ikut menghentikan arus berbagi pengetahuan di dalam unit.',
        },
        {
          key: 'B',
          text: 'Tetap berbagi referensi pekerjaan rutin, tetapi menyimpan strategi dan inovasi unggulan hanya untuk diri sendiri agar unggul saat seleksi',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Membiarkan persaingan jabatan menggerus keterbukaan kolaborasi tim.',
        },
        {
          key: 'C',
          text: 'Mengingatkan rekan-rekan kandidat bahwa penilaian seleksi seharusnya objektif sehingga tidak perlu bersikap saling mencurigai',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Menyuarakan pesan positif untuk menjaga keharmonisan, meski akan lebih kuat jika ditunjukkan lewat keteladanan tindakan nyata.',
        },
        {
          key: 'D',
          text: 'Tetap konsisten bersikap profesional dengan terbuka berbagi data serta referensi regulasi demi kelancaran tugas unit, dan menjadikan kompetisi seleksi sebagai motivasi berprestasi secara sehat dan sportif',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Memisahkan kepentingan karier pribadi dari kewajiban kolaborasi organisasi, menjadi teladan sportivitas dan jejaring kerja sehat.',
        },
        {
          key: 'E',
          text: 'Ikut menahan data yang Anda miliki sebagai langkah antisipasi karena rekan lain juga melakukan hal yang sama',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Ikut larut dalam budaya saling menjatuhkan dan merugikan kinerja organisasi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Kompetisi karier yang sehat di lingkungan ASN **tidak boleh memutus kolaborasi kerja harian**. Pemimpin berkarakter justru menjadi pemecah kebekuan dengan tetap terbuka dan sportif.',
      },
    },
    {
      id: 'TKP-02-HOTS-14',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Menyelaraskan Ekspektasi Pimpinan yang Berubah Saat Eksekusi Tim',
      stem: 'Di tengah proses pengerjaan buku panduan layanan publik oleh tim lintas subbagian, pimpinan mendadak meminta penambahan satu bab baru terkait integrasi pengaduan daring karena adanya kebijakan terbaru dari kementerian, sementara tenggat cetak tidak berubah. Rekan-rekan tim tampak mulai kewalahan. Tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengumpulkan tim dengan tenang untuk memetakan ulang prioritas bab yang masih bisa disederhanakan, menghubungi subbagian pengaduan untuk pasokan materi cepat, dan membagi beban penyusunan tambahan secara proporsional',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Tenang menghadapi perubahan mendadak, menggerakkan kolaborasi lintas subbagian untuk efisiensi sumber materi, dan menjaga keadilan beban tim.',
        },
        {
          key: 'B',
          text: 'Langsung meminta tambahan waktu kepada pimpinan karena penambahan bab baru di tengah jalan dinilai tidak realistis',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Berupaya melindungi tim, tetapi menolak sebelum mencoba merancang ulang strategi kolaborasi internal.',
        },
        {
          key: 'C',
          text: 'Mengambil alih penyusunan bab baru tersebut sendirian di waktu lembur agar anggota tim lain tidak terbebani',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Berjiwa berkorban tinggi untuk tim, namun pendekatan solo berisiko membuat kualitas bab kurang terintegrasi dibanding melibatkan unit pengaduan.',
        },
        {
          key: 'D',
          text: 'Memasukkan salinan peraturan kementerian mentah-mentah ke dalam lampiran agar memenuhi permintaan bab baru secara cepat',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Menurunkan kualitas keterbacaan panduan publik demi asal memenuhi syarat.',
        },
        {
          key: 'E',
          text: 'Mengeluhkan perubahan instruksi pimpinan di depan tim sehingga semangat kerja anggota makin menurun',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Menyebarkan kepanikan dan demotivasi di dalam jejaring tim.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Saat menghadapi perubahan target mendadak (*agile collaboration*), langkah terbaik bukan langsung menyerah (Skor 3) atau bekerja sendirian (Skor 4), melainkan **memanfaatkan jejaring lintas unit pemilik materi** dan **merestrukturisasi beban tim secara tenang**.',
      },
    },
    {
      id: 'TKP-02-HOTS-15',
      moduleId: 'TKP-02',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Evaluasi Pasca-Kegagalan Program Kerja Bersama (No-Blame Culture)',
      stem: 'Program sosialisasi layanan terpadu yang dikerjakan bersama tiga unit kerja gagal mencapai target jumlah peserta tahun ini. Dalam rapat evaluasi bersama, suasana memanas karena masing-masing perwakilan unit mulai menyalahkan metode publikasi maupun kesiapan logistik unit lainnya. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Memilih diam menunggu pemimpin rapat menenangkan suasana agar tidak memperkeruh perdebatan antarunit',
          tkpScore: 3,
          optionAnalysis: 'Skor 3: Tidak memperburuk konflik, tetapi pasif dan tidak membantu forum kembali produktif.',
        },
        {
          key: 'B',
          text: 'Membela unit kerja Anda dengan memaparkan bukti bahwa bagian tugas unit Anda sudah berjalan sesuai jadwal',
          tkpScore: 2,
          optionAnalysis: 'Skor 2: Defensif dan ikut memperkuat budaya saling lempar tanggung jawab.',
        },
        {
          key: 'C',
          text: 'Menyalahkan unit kehumasan karena kegagalan jumlah peserta pasti berakar dari lemahnya strategi promosi mereka',
          tkpScore: 1,
          optionAnalysis: 'Skor 1: Menyerang unit mitra secara sepihak dan merusak jejaring kerja ke depan.',
        },
        {
          key: 'D',
          text: 'Mengusulkan agar seluruh perwakilan unit menuliskan evaluasi masing-masing secara tertutup kepada pimpinan supaya rapat tidak memanas',
          tkpScore: 4,
          optionAnalysis: 'Skor 4: Meredam eskalasi emosi dengan baik, namun melewatkan kesempatan membangun kesepakatan solusi bersama lintas unit.',
        },
        {
          key: 'E',
          text: 'Mengajak forum menenangkan diri dan menggeser fokus dari saling menyalahkan ke analisis akar masalah bersama, dimulai dengan mengakui hal yang bisa diperbaiki dari unit Anda sendiri lalu merancang rencana tindak lanjut lintas unit',
          tkpScore: 5,
          optionAnalysis: 'Skor 5: Memelopori no-blame culture, memberi teladan akuntabilitas dengan introspeksi unit sendiri lebih dulu, dan menyatukan kembali tiga unit dalam rencana korektif bersama.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam jejaring kerja yang matang, evaluasi kegagalan menganut **No-Blame Culture** (budaya belajar dari sistem, bukan mencari kambing hitam). Memulai refleksi perbaikan dari unit sendiri adalah pemicu paling efektif untuk mencairkan ketegangan antarunit.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TKP-02-01',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Apa 4 pilar utama penentu Skor 5 pada aspek Jejaring Kerja & Kolaborasi?',
      back: '1. Tanpa Ego Sektoral (utamakan tujuan organisasi)\n2. Komunikasi Asertif & Privat saat koreksi\n3. Terbuka terhadap Kritik + tindak lanjut kolaboratif\n4. Proaktif Berbagi Pengetahuan & Membangun Kepercayaan Mitra',
      memoryHook: 'TEKA-PRO: Tanpa Ego, Kritik terbuka, Asertif privat, Proaktif berbagi.',
    },
    {
      id: 'FC-TKP-02-02',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Bagaimana sikap Skor 5 jika usulan terbaik Anda ditolak mayoritas anggota tim dalam rapat?',
      back: 'Menerima keputusan mufakat dengan lapang dada, mendukung penuh eksekusi opsi terpilih ("disagree and commit"), dan mengusulkan secara santun pencatatan ide untuk evaluasi tahap berikutnya.',
      memoryHook: 'Disagree and Commit: berargumen saat diskusi, bersatu penuh saat eksekusi.',
    },
    {
      id: 'FC-TKP-02-03',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Apa prinsip komunikasi emas saat mendapati kesalahan rekan kerja dalam tugas tim?',
      back: 'Hubungi secara PRIBADI (jangan tegur di grup/forum terbuka), gunakan bahasa santun, samakan persepsi, dan ajak selesaikan bersama.',
      memoryHook: 'Puji di depan umum, koreksi di ruang privat.',
    },
    {
      id: 'FC-TKP-02-04',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Bagaimana menghadapi anggota tim proyek yang pasif atau terlambat menyerahkan tugasnya?',
      back: 'Dekati secara personal dengan empati untuk menggali kendala riilnya, lalu koordinasikan pendampingan atau pembagian ulang tugas bersama ketua tim demi target bersama.',
      memoryHook: 'Gali kendala -> Dampingi/Atur ulang -> Selamatkan target tim (jangan langsung lapor/sabotase!).',
    },
    {
      id: 'FC-TKP-02-05',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Mengapa opsi "mengambil alih seluruh tugas rekan yang kesulitan" bukan Skor 5?',
      back: 'Karena tidak memberdayakan kompetensi rekan (knowledge sharing) dan berisiko mengorbankan kualitas tugas utama Anda sendiri. Skor 5 = ajari/beri templat secara ringkas agar rekan mandiri.',
      memoryHook: 'Beri kail dan ajari memancing, jangan ambil alih pancingnya.',
    },
    {
      id: 'FC-TKP-02-06',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Apa sikap terbaik ketika unit kerja lain meminta bantuan mendesak saat pekerjaan rutin Anda longgar?',
      back: 'Menyambut baik, meminta izin/koordinasi singkat dengan atasan langsung, lalu membantu hingga tuntas tanpa ego sektoral.',
      memoryHook: 'Sinergi lintas unit + koordinasi atasan langsung = Skor 5.',
    },
    {
      id: 'FC-TKP-02-07',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Bagaimana sikap Skor 5 saat karya tim Anda diklaim sepihak oleh rekan saat presentasi di depan pimpinan?',
      back: 'Tetap jaga produktivitas rapat (tambahkan kontribusi teknis pada tanya jawab tanpa mempermalukannya), lalu sampaikan secara pribadi setelah rapat tentang etika menghargai kerja tim.',
      memoryHook: 'Jangan buat drama di depan pimpinan; selesaikan asertif usai rapat.',
    },
    {
      id: 'FC-TKP-02-08',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Bagaimana menjembatani perbedaan gaya kerja generasi senior (tatap muka/cetak) dan junior (digital/cloud)?',
      back: 'Bangun alur kerja jembatan: sepakati poin inti lewat diskusi singkat tatap muka, dokumentasikan di satu tautan bersama, dan beri pendampingan digital yang santun bagi senior.',
      memoryHook: 'Hibrida inklusif: hormati ketelitian senior + dampingi adopsi digital.',
    },
    {
      id: 'FC-TKP-02-09',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Apa langkah Skor 5 jika terjadi benturan dua jadwal rapat strategis lintas instansi secara bersamaan?',
      back: 'Lapor pimpinan, bekali rekan tim yang menguasai materi sebagai delegasi resmi di satu forum sementara Anda memimpin forum lainnya, disertai komunikasi awal ke kedua mitra.',
      memoryHook: 'Berdayakan delegasi terbriefing + komunikasi transparan.',
    },
    {
      id: 'FC-TKP-02-10',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Bagaimana menjaga kepercayaan mitra eksternal jika dokumen instansi terlambat karena proses internal?',
      back: 'Komunikasikan lebih awal SEBELUM tenggat jatuh dengan alasan profesional tanpa menyalahkan unit internal lain, tetapkan tanggal pasti, dan beri bahan persiapan paralel.',
      memoryHook: 'Kabar lebih awal + lindungi reputasi internal + jaga momentum mitra.',
    },
    {
      id: 'FC-TKP-02-11',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Apa makna No-Blame Culture saat evaluasi kegagalan program kolaborasi lintas unit?',
      back: 'Menggeser fokus dari saling menyalahkan ke analisis akar masalah sistem, memulai refleksi perbaikan dari unit sendiri lebih dulu, lalu menyusun rencana tindak lanjut bersama.',
      memoryHook: 'Mulai koreksi dari unit sendiri -> fokus solusi sistem bersama.',
    },
    {
      id: 'FC-TKP-02-12',
      moduleId: 'TKP-02',
      category: 'TKP',
      front: 'Apa pembeda utama Skor 5 dan Skor 4 pada soal Jejaring Kerja?',
      back: 'Skor 4 umumnya sopan, patuh, dan tidak berkonflik (kooperatif pasif). Skor 5 selalu proaktif menjembatani, memberdayakan rekan, membangun sistem komunikasi, dan menjaga target bersama.',
      memoryHook: 'Skor 4 = Sopan & Patuh Diam; Skor 5 = Proaktif Menjembatani & Memberdayakan.',
    },
  ],
};
