import { StudyModule } from '@/types/skd';

export const tkp03SosialBudaya: StudyModule = {
  id: 'TKP-03',
  category: 'TKP',
  order: 24,
  title: 'Sosial Budaya & Keberagaman',
  subtitle:
    'Adaptasi lingkungan baru, penghormatan adat dan agama, inklusivitas disabilitas, serta penyelesaian gesekan kultural sebagai ASN perekat bangsa.',
  estimatedMinutes: 45,
  blueprint: [
    {
      type: 'summary',
      title: '1. Pengertian & Ciri Penilaian Resmi Aspek Sosial Budaya (PermenPAN-RB & UU ASN)',
      content:
        'Aspek Sosial Budaya menilai kemampuan Anda menyesuaikan diri dan bekerja dengan baik di tengah masyarakat yang beragam agama, suku, budaya, bahasa, serta kondisi fisik. Dalam **Core Values ASN BerAKHLAK** (nilai dasar pegawai negeri sesuai **UU No. 20 Tahun 2023** tentang ASN) dan peran ASN sebagai **Perekat dan Pemersatu Bangsa**, pegawai wajib menerapkan dua nilai utama. Pertama, nilai **Harmonis**, yaitu menghargai setiap orang tanpa memandang latar belakang dan menjaga suasana kerja tetap nyaman serta rukun. Kedua, nilai **Adaptif**, yaitu cepat menyesuaikan diri dengan kebiasaan dan budaya di lingkungan baru tanpa melanggar aturan hukum dan kejujuran kerja.',
      keyPoints: [
        '**Menyesuaikan Diri secara Aktif:** Pelajari bahasa daerah, sopan santun, dan kebiasaan baik warga setempat saat bertugas di tempat baru. Jangan memaksakan kebiasaan dari daerah asal Anda kepada warga di sana.',
        '**Toleransi Aktif dan Terbuka (Inklusif):** Jangan hanya diam atau tidak mengganggu. Ikut bantu memenuhi hak beribadah orang lain, kebutuhan **penyandang disabilitas** (warga dengan keterbatasan fisik atau sensorik), dan keikutsertaan kelompok yang jumlahnya lebih sedikit.',
        '**Membedakan Adat dan Aturan Hukum Negara:** Hormati kebiasaan adat dan tokoh adat dengan sopan. Namun, tolak dengan tegas tindakan yang melanggar hukum, seperti **gratifikasi** (pemberian hadiah terkait jabatan) yang memakai alasan adat, layanan yang membeda-bedakan warga, atau perusakan alam. Berikan penjelasan yang sopan agar warga paham alasan aturannya.',
        '**Menolak Prasangka dan Kelompok Tertutup:** Tolak candaan yang mengejek suku, agama, ras, atau golongan (**SARA**). Cegah terbentuknya kelompok kerja tertutup di kantor yang hanya memakai satu bahasa atau asal daerah tertentu. Jadilah penengah yang adil dan tidak memihak saat muncul perselisihan karena perbedaan budaya.',
        '**Aturan Utama Soal TKP:** **Jangan pernah melanggar SOP** (aturan kerja resmi) hanya karena ingin cepat selesai atau merasa kasihan. Berikan cara lain yang tetap **sah menurut aturan** dan **langsung membantu memudahkan warga atau rekan kerja**.',
        '**Rumus Cepat Memilih Skor 5:** **Skor 5 = Aktif Bertindak Duluan + Masalah Selesai Tuntas + Sesuai SOP + Mengajak atau Membantu Orang Lain**. Jika pilihan jawaban hanya diam menunggu, menyalahkan atau memarahi, atau mengalihkan tugas secara halus (seperti menyuruh orang lain baca sendiri), nilainya turun menjadi **skor 4 atau 3**.',
      ],
    },
    {
      type: 'comparison_table',
      title: '2. Perbandingan Jawaban Skor 5 dan Jebakan Skor 4 pada Masalah Sosial Budaya',
      headers: [
        'Situasi Dilema Kultural',
        'Ciri Opsi Skor 5 (Inklusif & Perekat Bangsa)',
        'Ciri Opsi Skor 4 (Pengecoh Terkuat)',
      ],
      rows: [
        [
          'Ditempatkan di daerah dengan bahasa dan adat berbeda',
          'Proaktif belajar tata krama dan kosakata dasar setempat, berbaur dengan warga serta rekan lokal, dan menyesuaikan pendekatan kerja tanpa meninggalkan SOP.',
          'Bersikap sopan, menghormati budaya lokal, dan menjalankan tugas kantor sesuai aturan baku.',
        ],
        [
          'Ditawari hidangan adat yang dilarang agama pribadi',
          'Menolak secara halus dan penuh penghargaan atas niat baik tuan rumah, menjelaskan batasan keyakinan dengan santun, lalu tetap menikmati hidangan lain yang halal/sesuai serta menjaga keakraban.',
          'Menolak dengan sopan agar tidak melanggar aturan agama lalu mengalihkan pembicaraan ke topik lain.',
        ],
        [
          'Rapat tim berbenturan dengan jadwal ibadah rutin anggota',
          'Mengatur ulang jadwal atau memberi jeda waktu istirahat ibadah agar semua anggota tetap dapat beribadah dengan tenang tanpa mengurangi efektivitas rapat.',
          'Mempersilakan anggota yang bersangkutan meninggalkan rapat lebih awal untuk beribadah.',
        ],
        [
          'Candaan bernuansa stereotip suku/logat di ruang kerja',
          'Menegur secara santun namun jelas bahwa candaan tersebut berpotensi melukai perasaan, mengalihkan suasana ke topik profesional, dan mengingatkan budaya saling menghormati.',
          'Tidak ikut tertawa agar pelaku menyadari candaan tersebut kurang pantas.',
        ],
        [
          'Warga adat menolak program pemerintah karena mitos/tradisi',
          'Berdialog terbuka bersama tokoh adat dengan penuh hormat, mendengarkan kekhawatiran warga, dan mencari titik temu kultural agar tujuan program diterima tanpa merendahkan nilai lokal.',
          'Menjelaskan manfaat program pemerintah secara logis dan berulang kali kepada warga setempat.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '3. Urutan Sikap Sosial Budaya dari Skor 5 sampai Skor 1',
      headers: [
        'Dimensi Keberagaman',
        'Skor 5 (Inklusif & Adaptif)',
        'Skor 3 (Toleran Pasif)',
        'Skor 1 (Etnosentris / Diskriminatif)',
      ],
      rows: [
        [
          'Bahasa & Komunikasi Lintas Suku',
          'Menggunakan bahasa Indonesia yang jelas di forum majemuk serta mempelajari istilah lokal untuk membangun kedekatan empatik.',
          'Berbicara hanya seperlunya dengan bahasa formal dan menghindari obrolan lintas budaya.',
          'Menggunakan bahasa daerah eksklusif di forum campuran atau menertawakan logat rekan lain.',
        ],
        [
          'Inklusivitas Penyandang Disabilitas',
          'Menyediakan pendampingan yang bermartabat, akses informasi ramah difabel, dan memberi kesempatan setara dalam tim.',
          'Memperlakukan sama rata secara prosedural tanpa memperhatikan kebutuhan akses khusus yang wajar.',
          'Menganggap penyandang disabilitas sebagai beban kerja tim atau membatasi hak layanannya.',
        ],
        [
          'Konflik & Hoaks Bernuansa SARA',
          'Meredam emosi, memverifikasi fakta lintas pihak, merangkul tokoh masyarakat, dan menjaga netralitas ASN.',
          'Menghindari diskusi isu sensitif tersebut dan menunggu instruksi tertulis dari pimpinan.',
          'Ikut menyebarkan narasi provokatif atau berpihak pada kelompok budaya/agama sendiri.',
        ],
        [
          'Tradisi Lokal vs Aturan Hukum/Gratifikasi',
          'Menghormati niat baik budaya setempat sembari mengedukasi batas hukum secara santun agar adat dan integritas berjalan selaras.',
          'Menolak secara kaku aturan adat dengan membacakan pasal peraturan tanpa pendekatan persuasif.',
          'Melanggar aturan hukum/gratifikasi dengan dalih menghormati adat istiadat setempat.',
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
      id: 'TKP-03-MD-01',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Adaptasi Penempatan Tugas di Daerah Adat Baru',
      stem: 'Anda baru saja dilantik sebagai CPNS dan ditempatkan di unit pelayanan kabupaten terpencil yang memiliki bahasa daerah serta adat istiadat sangat berbeda dari daerah asal Anda. Pada minggu pertama bertugas, warga sekitar tampak canggung berinteraksi dengan Anda. Sikap yang paling tepat Anda lakukan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menunggu warga terbiasa dengan kehadiran Anda sambil tetap melayani di meja kerja sesuai prosedur standar kantor',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Profesional dalam tugas formal, namun pasif dalam membangun kedekatan sosial-kultural dengan masyarakat setempat.',
        },
        {
          key: 'B',
          text: 'Aktif mempelajari kosakata sapaan dan tata krama dasar setempat dari rekan lokal, tersenyum ramah menyapa warga lebih dulu, serta mengikuti kegiatan kemasyarakatan yang wajar',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menunjukkan kecerdasan adaptasi kultural proaktif, rendah hati menghargai budaya lokal, dan membangun kepercayaan sosial.',
        },
        {
          key: 'C',
          text: 'Meminta warga selalu menggunakan bahasa Indonesia baku saat berurusan di kantor agar komunikasi berjalan cepat dan tidak salah paham',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Terlalu kaku dan berisiko menciptakan jarak psikologis antara aparatur dan warga desa.',
        },
        {
          key: 'D',
          text: 'Bersikap sopan dan ramah saat melayani warga di kantor serta sesekali mengobrol ringan jika warga mengajak berbicara lebih dulu',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Sudah menampilkan sikap ramah dan terbuka, tetapi belum proaktif mempelajari budaya dan bahasa setempat.',
        },
        {
          key: 'E',
          text: 'Mengajukan permohonan mutasi ke kota asal karena merasa sulit beradaptasi dengan kebiasaan masyarakat di daerah terpencil',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Tidak memiliki ketahanan adaptasi sosial budaya dan mengingkari komitmen penempatan ASN.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Sebagai ASN perekat bangsa, penempatan di wilayah baru menuntut **adaptasi aktif**, bukan sikap menunggu. Mempelajari sapaan lokal dan memahami tata krama setempat mencairkan kecanggungan sekaligus meningkatkan efektivitas pelayanan publik.',
      },
    },
    {
      id: 'TKP-03-MD-02',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penghormatan Waktu Ibadah Lintas Agama dalam Tim',
      stem: 'Anda memimpin rapat penyusunan jadwal kegiatan lintas bidang pada hari Jumat siang. Di tengah diskusi, waktu salat Jumat hampir tiba, sementara terdapat pula anggota tim beragama lain yang memiliki agenda ibadah sore hari pada akhir pekan. Langkah terbaik yang Anda ambil adalah ....',
      options: [
        {
          key: 'A',
          text: 'Memberikan jeda waktu istirahat ibadah yang memadai saat rapat berlangsung dan menyepakati penyusunan jadwal kegiatan agar tidak berbenturan dengan waktu ibadah utama seluruh anggota tim',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Toleransi aktif yang adil bagi semua keyakinan, menjaga hak beribadah sekaligus memastikan koordinasi tim tetap tuntas.',
        },
        {
          key: 'B',
          text: 'Mempersilakan anggota yang akan salat Jumat meninggalkan rapat lebih awal sementara rapat tetap dilanjutkan hingga selesai',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Menghormati hak ibadah, namun membuat anggota yang beribadah tertinggal pengambilan keputusan penting rapat.',
        },
        {
          key: 'C',
          text: 'Menyelesaikan seluruh agenda rapat secara cepat sebelum waktu salat Jumat meski beberapa detail pembahasan harus dipotong',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Berupaya menghargai waktu ibadah, tetapi mengorbankan kualitas substansi pembahasan tim dan belum mengakomodasi jadwal ibadah akhir pekan.',
        },
        {
          key: 'D',
          text: 'Tetap melanjutkan rapat sampai tuntas karena tugas kedinasan bersifat mendesak dan ibadah dapat disesuaikan setelah pekerjaan beres',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Mengabaikan hak kebebasan beribadah rekan kerja dan merusak iklim kerja harmonis.',
        },
        {
          key: 'E',
          text: 'Menunda rapat hingga hari Senin pekan depan agar tidak menyinggung jadwal ibadah siapa pun',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Menghindari benturan ibadah secara berlebihan hingga mengorbankan ketepatan waktu pekerjaan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam manajemen tim majemuk, skor 5 selalu menggabungkan **penghormatan penuh terhadap hak beribadah seluruh agama** dengan **pengaturan ritme kerja yang tetap produktif** melalui jeda dan penjadwalan inklusif.',
      },
    },
    {
      id: 'TKP-03-MD-03',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penolakan Santun Jamuan Adat Terkait Keyakinan Agama',
      stem: 'Saat melakukan kunjungan kerja bersama tokoh masyarakat di sebuah kampung adat, tuan rumah menyuguhkan hidangan khas daerah sebagai tanda penghormatan tertinggi. Namun, salah satu menu utama mengandung bahan yang dilarang oleh ajaran agama Anda. Sikap Anda yang paling tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Memakan sedikit hidangan tersebut demi menghormati tuan rumah agar tidak dianggap sombong atau menolak budaya lokal',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Mengorbankan keyakinan agama pribadi padahal toleransi sejati tidak menuntut seseorang melanggar ajaran agamanya.',
        },
        {
          key: 'B',
          text: 'Menolak menyentuh semua makanan yang dihidangkan di meja sambil meminta disediakan air minum kemasan saja',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Kaku dan berpotensi menyinggung ketulusan tuan rumah tanpa penjelasan komunikatif.',
        },
        {
          key: 'C',
          text: 'Menyampaikan terima kasih dengan tulus atas sambutan hangat tuan rumah, menjelaskan secara halus batasan keyakinan Anda terhadap menu tertentu, lalu antusias menikmati hidangan lain yang sesuai',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjaga prinsip keyakinan pribadi secara teguh sekaligus menghormati ketulusan budaya tuan rumah melalui komunikasi santun dan apresiatif.',
        },
        {
          key: 'D',
          text: 'Menolak menu tersebut dengan sopan tanpa menjelaskan alasannya agar suasana makan bersama tetap berjalan wajar',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Sopan dan menjaga keyakinan, namun tuan rumah bisa salah paham mengira makanannya tidak layak jika tidak dijelaskan secara hangat.',
        },
        {
          key: 'E',
          text: 'Menjelaskan dengan ramah bahwa Anda tidak dapat menyantap menu utama tersebut karena aturan agama, lalu tetap berbincang akrab selama acara berlangsung',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Sangat baik, jujur, dan sopan, sedikit di bawah opsi C yang juga mengapresiasi serta menikmati hidangan pendamping lain.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Prinsip toleransi timbal balik berarti **menghormati budaya orang lain tanpa harus melanggar keyakinan agama sendiri**. Komunikasi yang hangat, jujur, dan mengapresiasi bagian lain dari jamuan tuan rumah adalah kunci skor 5.',
      },
    },
    {
      id: 'TKP-03-MD-04',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Menghadapi Candaan Stereotip Suku dan Logat Daerah',
      stem: 'Saat makan siang di kantin kantor, beberapa rekan kerja melontarkan lelucon dengan menirukan logat bicara daerah asal salah satu pegawai baru sambil mengaitkannya dengan stereotip sifat tertentu. Pegawai baru tersebut tampak tersenyum canggung dan tidak nyaman. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Ikut tersenyum tipis agar tidak merusak suasana santai jam makan siang bersama rekan kerja',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Ikut menormalisasi perundungan kultural dan stereotip SARA di lingkungan kerja.',
        },
        {
          key: 'B',
          text: 'Memilih diam dan melanjutkan makan siang agar tidak terlibat perselisihan dengan rekan-rekan sekantor',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Bersikap permisif (bystander pasif) ketika ada rekan yang mengalami ketidaknyamanan kultural.',
        },
        {
          key: 'C',
          text: 'Menegur rekan-rekan tersebut secara santun namun asertif bahwa logat dan stereotip daerah bukan bahan lelucon yang pantas, lalu merangkul pegawai baru ke topik obrolan yang setara',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Berani menghentikan mikro-agresi kultural dengan cara elegan dan langsung memulihkan rasa aman psikologis rekan baru.',
        },
        {
          key: 'D',
          text: 'Mengalihkan pembicaraan ke topik pekerjaan atau hobi umum agar lelucon stereotip tersebut segera berhenti',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Efektif menghentikan situasi tidak nyaman dengan halus, meskipun belum memberikan edukasi bahwa stereotip suku tidak pantas dijadikan candaan.',
        },
        {
          key: 'E',
          text: 'Mendatangi pegawai baru tersebut setelah makan siang dan menasihatinya agar tidak terlalu memikirkan gurauan rekan kantor',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Berempati kepada korban, tetapi tidak mengoreksi perilaku pelaku dan terkesan memaklumi candaan stereotip.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Lingkungan kerja ASN yang harmonis bebas dari **stereotip dan mikro-agresi berbasis suku/logat**. Opsi terbaik adalah mengintervensi secara **asertif tanpa memicu permusuhan**, serta memulihkan kenyamanan pihak yang menjadi sasaran.',
      },
    },
    {
      id: 'TKP-03-MD-05',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Perayaan Hari Besar Keagamaan di Kantor Majemuk',
      stem: 'Unit kerja Anda memiliki pegawai dari beragam latar belakang agama. Menjelang hari besar keagamaan salah satu kelompok minoritas di kantor, rekan-rekan lain berinisiatif menghias ruang kerja bersama dan menyiapkan ucapan selamat, namun ada satu pegawai yang ragu terlibat karena khawatir mengganggu akidahnya. Sebagai koordinator kebersamaan unit, sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menghormati batasan keyakinan pegawai tersebut tanpa memaksanya ikut memasang atribut keagamaan, sekaligus mengarahkannya berpartisipasi dalam wujud kepedulian sosial yang netral seperti menjaga ketertiban atau berbagi bingkisan kemanusiaan',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menyeimbangkan hak kebebasan berkeyakinan individu dengan semangat kebersamaan sosial-kemanusiaan yang inklusif.',
        },
        {
          key: 'B',
          text: 'Membebaskan pegawai tersebut untuk tidak terlibat dalam kegiatan perayaan apa pun di kantor dan memastikan tidak ada rekan yang menyindirnya',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Sangat menghormati kebebasan berkeyakinan dan mencegah perundungan, sedikit di bawah opsi A yang tetap merangkul dalam bentuk solidaritas sosial netral.',
        },
        {
          key: 'C',
          text: 'Meyakinkan pegawai tersebut bahwa menghias kantor hanyalah bentuk solidaritas sosial biasa sehingga tidak perlu dikhawatirkan',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Berniat merangkul kebersamaan, namun kurang sensitif terhadap batas keyakinan pribadi orang lain.',
        },
        {
          key: 'D',
          text: 'Membatalkan rencana menghias ruang kerja bersama agar tidak menimbulkan polemik keyakinan di antara pegawai',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Menghilangkan ekspresi penghormatan bagi kelompok minoritas demi menghindari perbedaan.',
        },
        {
          key: 'E',
          text: 'Mewajibkan seluruh pegawai tanpa terkecuali berpartisipasi menghias ruangan atas nama loyalitas dan kekompakan kantor',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Memaksakan kehendak atas nama toleransi justru melanggar prinsip kebebasan beragama.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Toleransi sejati tidak pernah bersifat memaksa. Solusi paling bijaksana adalah **menghormati batasan keyakinan individu** sambil menyediakan **kanal partisipasi sosial yang netral** agar semua pihak tetap merasa menjadi bagian dari keluarga besar unit kerja.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TKP-03-HOTS-01',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Penolakan Program Pemerintah oleh Warga Berbasis Tradisi Leluhur',
      stem: 'Tim dinas Anda ditugaskan membangun fasilitas sanitasi dan air bersih modern di desa adat. Namun, sebagian warga menolak lokasi pembangunan karena khawatir proyek tersebut mengusik kawasan sumber mata air yang dianggap sakral oleh leluhur mereka. Ketegangan mulai muncul antara petugas teknis lapangan dan warga. Langkah strategis Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menghentikan sementara aktivitas alat berat, mengundang tokoh adat dan perwakilan warga untuk dialog terbuka dengan penuh hormat, mendengarkan batas kawasan sakral versi adat, lalu merancang penyesuaian titik teknis instalasi bersama mereka',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Mengutamakan de-eskalasi, menghormati kearifan lokal melalui dialog partisipatif bersama tokoh adat, dan mencari titik temu teknis tanpa menggagalkan program air bersih.',
        },
        {
          key: 'B',
          text: 'Meminta kepala desa memanggil warga untuk mendengarkan sosialisasi ilmiah mengenai manfaat sanitasi modern bagi kesehatan anak-anak mereka',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Mengedepankan edukasi dan jalur pemerintahan desa, namun belum mengakomodasi dialog perlindungan kawasan sakral adat.',
        },
        {
          key: 'C',
          text: 'Melaporkan penolakan warga kepada pimpinan daerah dan menunda proyek sampai ada jaminan keamanan dari aparat setempat',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Berhati-hati menghindari bentrokan fisik, tetapi cenderung bergantung pada pendekatan keamanan alih-alih pendekatan kultural.',
        },
        {
          key: 'D',
          text: 'Memindahkan seluruh proyek air bersih ke desa tetangga yang lebih terbuka agar anggaran negara tetap terserap tepat waktu',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Mengabaikan hak warga desa adat atas air bersih karena enggan menempuh dialog budaya.',
        },
        {
          key: 'E',
          text: 'Tetap melanjutkan pembangunan sesuai titik awal karena tanah tersebut secara hukum tercatat sebagai aset negara dan mitos lokal tidak memiliki dasar hukum',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Arogan secara kultural, merendahkan kepercayaan warga, dan berpotensi memicu konflik sosial horizontal.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pembangunan publik di wilayah adat menuntut **pendekatan sosio-kultural (bottom-up)**. Melibatkan **tokoh adat** untuk menyelaraskan desain teknis dengan batas kearifan lokal menjaga harmoni sosial sekaligus memastikan layanan publik terwujud.',
      },
    },
    {
      id: 'TKP-03-HOTS-02',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Eksklusivitas Kelompok Daerah di Lingkungan Kerja',
      stem: 'Di kantor cabang daerah tempat Anda bertugas, mayoritas pegawai berasal dari suku setempat dan terbiasa membahas keputusan kerja sehari-hari menggunakan bahasa daerah, bahkan di rapat tim informal. Akibatnya, dua pegawai pindahan dari luar provinsi kerap tertinggal informasi penting dan merasa terasing. Sikap Anda sebagai bagian dari pegawai senior di kantor tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengingatkan secara santun dalam forum internal untuk selalu memakai bahasa Indonesia saat membahas urusan pekerjaan maupun saat ada rekan luar daerah, serta aktif melibatkan kedua pegawai pindahan dalam diskusi dan kegiatan kebersamaan',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Membangun budaya kerja inklusif, menegakkan bahasa persatuan dalam konteks kerja profesional, dan aktif menjembatani integrasi pegawai pendatang.',
        },
        {
          key: 'B',
          text: 'Secara rutin menerjemahkan dan menyampaikan ulang ringkasan informasi penting kepada kedua pegawai pindahan tersebut setiap selesai rapat informal',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Peduli dan membantu agar informasi tidak tertinggal, namun membiarkan kebiasaan eksklusif di forum kerja terus berlanjut.',
        },
        {
          key: 'C',
          text: 'Menyarankan kedua pegawai pindahan untuk segera mengikuti kursus singkat bahasa daerah agar lebih cepat menyatu dengan mayoritas tim',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Mendorong adaptasi pendatang, tetapi membebankan tanggung jawab inklusivitas hanya kepada kelompok minoritas.',
        },
        {
          key: 'D',
          text: 'Membiarkan kebiasaan tersebut karena penggunaan bahasa daerah merupakan kekayaan budaya dan wajar terjadi di kantor daerah',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Mengabaikan dampak eksklusi sosial yang mengganggu keadilan akses informasi kerja.',
        },
        {
          key: 'E',
          text: 'Melarang keras siapa pun berbicara bahasa daerah di lingkungan kantor termasuk saat jam istirahat agar tidak terbentuk kelompok kedaerahan',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Kebijakan represif berlebihan yang justru menekan ekspresi budaya di luar konteks kerja formal.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Bahasa Indonesia adalah **bahasa pemersatu dalam tata kelola kerja profesional**. Skor 5 membedakan ranah santai dan ranah kerja: mendorong penggunaan bahasa Indonesia saat berkoordinasi kerja agar tidak ada pihak yang termarjinalkan, sembari tetap merangkul pendatang.',
      },
    },
    {
      id: 'TKP-03-HOTS-03',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Penyelarasan Aturan Kerja dengan Atribut Ibadah Pegawai',
      stem: 'Instansi Anda baru saja menerbitkan ketentuan tata tertib penampilan seragam petugas garda depan yang berfokus pada kerapian, namun beberapa pegawai berhijab panjang atau mengenakan atribut keyakinan tertentu khawatir ketentuan tersebut membatasi ekspresi keagamaan mereka. Sebagai bagian dari tim penyusun pedoman SDM, langkah Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengusulkan peninjauan ulang redaksi pedoman melalui diskusi perwakilan pegawai lintas agama agar standar kerapian seragam tetap terjaga tanpa membatasi atribut ibadah yang diakui',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Solusi regulatif yang inklusif, partisipatif, serta menjaga keselarasan antara profesionalisme seragam dinas dan kebebasan beragama.',
        },
        {
          key: 'B',
          text: 'Meminta pegawai yang merasa keberatan untuk mengajukan surat permohonan pengecualian khusus secara tertulis kepada kepala bagian SDM',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Memberi ruang akomodasi hukum secara tertib, tetapi kurang membenahi akar masalah pada redaksi aturan yang ambigu.',
        },
        {
          key: 'C',
          text: 'Menjelaskan kepada para pegawai bahwa aturan tersebut hanya bertujuan untuk kerapian visual dan bukan bermaksud melarang ibadah',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menenangkan situasi secara verbal, namun tidak memberikan kepastian hukum tertulis dalam pedoman.',
        },
        {
          key: 'D',
          text: 'Memindahkan seluruh pegawai yang mengenakan atribut keagamaan khusus ke bagian administrasi belakang layar agar tidak melanggar ketentuan seragam garda depan',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Diskriminasi terselubung berbasis penampilan keagamaan di ruang publik.',
        },
        {
          key: 'E',
          text: 'Menyarankan pegawai mengikuti aturan seragam secara ketat saat jam dinas dan mengenakan atribut keyakinan di luar jam kantor',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Kaku dan mengabaikan hak konstitusional pegawai menjalankan ajaran agamanya.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Kebijakan internal instansi tidak boleh bersifat diskriminatif. Memperbaiki rumusan pedoman secara **partisipatif lintas keyakinan** menjamin standar kerapian dinas sekaligus melindungi hak beragama seluruh pegawai.',
      },
    },
    {
      id: 'TKP-03-HOTS-04',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Inklusivitas Rekan Kerja dan Pemohon Penyandang Disabilitas',
      stem: 'Unit kerja Anda menerima seorang pegawai baru penyandang tunarungu yang akan bertugas mengelola pengarsipan digital bersama tim Anda. Sebagian rekan merasa khawatir proses komunikasi instruksi harian akan terhambat dan berniat tidak melibatkannya dalam rapat mingguan tim. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengajak tim menyepakati pola komunikasi inklusif—seperti penggunaan catatan tertulis, papan visual, teks ringkasan rapat, dan mempelajari isyarat dasar—serta memastikan ia dilibatkan setara sesuai kompetensinya',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Mendorong akomodasi yang layak (reasonable accommodation), memberdayakan kompetensi rekan difabel, dan mengedukasi tim secara kolaboratif.',
        },
        {
          key: 'B',
          text: 'Mengajukan diri menjadi penghubung komunikasi yang menuliskan ulang semua hasil rapat mingguan agar pegawai baru tersebut tetap memahami tugasnya',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Sangat peduli dan membantu secara pribadi, namun belum membangun sistem kerja tim yang inklusif agar ia berpartisipasi langsung dalam rapat.',
        },
        {
          key: 'C',
          text: 'Meminta pegawai baru tersebut tetap hadir di rapat meski tanpa penyesuaian khusus agar ia belajar membaca situasi tim secara mandiri',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Tidak mengecualikannya secara fisik, tetapi gagal menyediakan aksesibilitas komunikasi yang adil.',
        },
        {
          key: 'D',
          text: 'Menyetujui usulan rekan-rekan untuk memberinya tugas tertulis saja di luar rapat agar alur koordinasi mingguan tidak melambat',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Mengucilkan pegawai difabel dari forum pengambilan keputusan dan interaksi tim.',
        },
        {
          key: 'E',
          text: 'Mengusulkan kepada pimpinan agar pegawai baru tersebut dipindahkan ke unit lain yang pekerjaannya sepenuhnya individual',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Penolakan diskriminatif terhadap hak kesetaraan kerja penyandang disabilitas.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Sesuai UU No. 8 Tahun 2016 tentang Penyandang Disabilitas, inklusivitas menuntut **akomodasi yang layak** dalam komunikasi kerja, bukan memindahkan atau mengisolasi pegawai difabel dari forum tim.',
      },
    },
    {
      id: 'TKP-03-HOTS-05',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Mitigasi Hoaks Bernuansa SARA di Wilayah Kerja',
      stem: 'Sebuah pesan berantai di grup warga wilayah kerja Anda menuduh bahwa penyaluran bantuan sosial dari instansi Anda sengaja diprioritaskan hanya untuk kelompok etnis tertentu. Pesan tersebut mulai memancing komentar emosional antarkelompok warga dan berpotensi memicu kericuhan. Sebagai koordinator lapangan instansi, tindakan paling efektif Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Segera melaporkan kepada pimpinan dan berkoordinasi dengan tokoh lintas kelompok warga untuk menggelar klarifikasi terbuka berbasis data penerima resmi yang transparan, disertai penegasan komitmen keadilan tanpa diskriminasi',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Cepat melakukan verifikasi faktual, transparan menyajikan data objektif, dan merangkul tokoh lintas kelompok untuk meredam eskalasi SARA.',
        },
        {
          key: 'B',
          text: 'Mengunggah klarifikasi tertulis di media sosial resmi instansi bahwa tuduhan tersebut tidak benar dan meminta warga tidak terpancing provokasi',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Cepat membantah hoaks lewat kanal resmi, namun tanpa transparansi data lapangan dan pelibatan tokoh masyarakat setempat efek peredamannya kurang kuat.',
        },
        {
          key: 'C',
          text: 'Melaporkan akun penyebar pesan berantai tersebut ke pihak kepolisian terlebih dahulu sebelum menemui warga di lapangan',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menempuh jalur hukum yang sah, tetapi lambat meredam ketegangan sosial yang sedang memanas di masyarakat.',
        },
        {
          key: 'D',
          text: 'Menghentikan sementara penyaluran bantuan sosial di wilayah tersebut sampai suasana warga kembali tenang dengan sendirinya',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Mengorbankan hak penerima bantuan yang membutuhkan serta membiarkan isu SARA berkembang tanpa klarifikasi.',
        },
        {
          key: 'E',
          text: 'Menonaktifkan kolom komentar akun instansi dan membiarkan isu tersebut karena biasanya kabar burung cepat reda dengan sendirinya',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Abai terhadap krisis sosial bernuansa SARA dan terkesan menutupi fakta.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Menghadapi disinformasi bernuansa SARA menuntut tiga langkah serentak: **kecepatan klarifikasi berbasis data transparan**, **netralitas ASN**, dan **kolaborasi tokoh lintas elemen masyarakat**.',
      },
    },
    {
      id: 'TKP-03-HOTS-06',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Dilema Pemberian Bingkisan Adat vs Aturan Anti-Gratifikasi',
      stem: 'Setelah Anda selesai memfasilitasi penyelesaian sengketa batas lahan fasilitas umum secara adil di sebuah desa adat, para tetua adat menggelar upacara syukur dan menyerahkan bingkisan bernilai cukup tinggi sebagai simbol penghormatan adat. Mereka menegaskan bahwa menolak pemberian adat dianggap tidak menghargai leluhur. Sikap Anda yang paling tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengikuti upacara syukur dengan penuh hormat dan mengucapkan terima kasih atas ketulusan warga, lalu menjelaskan secara santun aturan integritas ASN yang melarang penerimaan barang bernilai terkait tugas serta mengembalikannya dengan cara penuh takzim',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menyeimbangkan penghormatan terhadap prosesi budaya (tetap hadir menghargai upacara) dengan kepatuhan mutlak terhadap integritas anti-gratifikasi melalui komunikasi kultural yang sangat santun.',
        },
        {
          key: 'B',
          text: 'Menolak menerima bingkisan tersebut sejak awal di hadapan warga karena regulasi ASN melarang segala bentuk pemberian yang berhubungan dengan jabatan',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Berintegritas tinggi dan patuh hukum, tetapi kurang halus dalam merawat perasaan tetua adat saat upacara berlangsung.',
        },
        {
          key: 'C',
          text: 'Menerima bingkisan tersebut di atas panggung agar tidak merusak kesakralan upacara adat, lalu menyumbangkannya langsung ke panti asuhan tanpa melaporkannya ke kantor',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Tetap menyalahi prosedur pelaporan gratifikasi resmi (seharusnya ditolak sejak awal atau dilaporkan ke UPG/KPK dalam 30 hari kerja jika terpaksa diterima dalam kondisi tertentu).',
        },
        {
          key: 'D',
          text: 'Menerima bingkisan tersebut di depan tetua adat untuk menghormati tradisi lalu segera melaporkannya kepada Unit Pengendalian Gratifikasi (UPG) instansi sesuai mekanisme resmi',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Patuh pada mekanisme pelaporan UPG jika kondisi benar-benar tidak memungkinkan menolak di tempat, namun penolakan santun sambil tetap menghormati upacara adat lebih preventif dan utama.',
        },
        {
          key: 'E',
          text: 'Menerima dan menyimpannya sebagai kenang-kenangan pribadi karena diberikan secara terbuka oleh masyarakat sebagai tanda adat, bukan suap rahasia',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Melanggar aturan gratifikasi dengan membenarkan penerimaan melalui dalih budaya.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Penghormatan budaya **tidak boleh mengalahkan integritas hukum**, dan penegakan aturan **tidak boleh disampaikan secara arogan**. Hadir menghormati upacara adat sementara menolak bingkisan secara takzim dan edukatif menjaga kehormatan kedua pihak.',
      },
    },
    {
      id: 'TKP-03-HOTS-07',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Benturan Gaya Komunikasi Lintas Budaya dalam Tim',
      stem: 'Anda bekerja dalam satu proyek bersama dua rekan dari latar belakang budaya yang kontras: Rekan X terbiasa berkomunikasi lugas dan blak-blakan tanpa basa-basi, sedangkan Rekan Y berasal dari budaya yang sangat menjaga kehalusan tutur kata sehingga kerap merasa tersinggung oleh ucapan Rekan X. Ketegangan keduanya mulai menghambat penyelesaian tugas. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengajak keduanya berdialog santai secara terbuka untuk menjembatani perbedaan gaya komunikasi—membantu Rekan Y memahami bahwa ketegasan Rekan X bukan bermaksud menyerang pribadi, serta mengajak Rekan X menyampaikan masukan secara lebih empatik',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjadi jembatan lintas budaya (cultural mediator) yang objektif, empatik kepada kedua sisi, dan memulihkan sinergi kerja tim.',
        },
        {
          key: 'B',
          text: 'Menasihati Rekan X secara pribadi agar memperhalus tutur katanya saat berinteraksi di kantor supaya tidak menyinggung perasaan rekan lain',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Peduli menjaga keharmonisan, namun hanya menekan satu gaya budaya tanpa membangun pemahaman timbal balik di kedua pihak.',
        },
        {
          key: 'C',
          text: 'Menenangkan Rekan Y dan memintanya untuk tidak terlalu sensitif menghadapi gaya bicara Rekan X yang memang sudah bawaan daerah asalnya',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Berusaha meredakan konflik, tetapi kurang adil karena hanya meminta satu pihak mengalah.',
        },
        {
          key: 'D',
          text: 'Mengusulkan kepada ketua tim agar pembagian tugas Rekan X dan Rekan Y dipisahkan total supaya mereka tidak perlu sering berkomunikasi langsung',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Menghindari konflik alih-alih membangun kecerdasan lintas budaya di dalam tim.',
        },
        {
          key: 'E',
          text: 'Membela salah satu rekan yang gaya komunikasinya paling mirip dengan budaya daerah asal Anda sendiri',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Bersikap subjektif (etnosentris) dan memperuncing polarisasi budaya dalam tim.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam tim multikultural, konflik sering lahir bukan dari niat buruk, melainkan perbedaan **konteks komunikasi (low-context vs high-context)**. Peran mediator yang adil adalah membangun **saling pengertian dua arah**.',
      },
    },
    {
      id: 'TKP-03-HOTS-08',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Tuntutan Privilese Status Sosial Adat di Loket Publik',
      stem: 'Seorang tokoh masyarakat bergelar adat terhormat datang ke kantor pelayanan Anda untuk mengurus izin usaha pribadi. Pengiringnya meminta Anda melompati antrean puluhan warga biasa sebagai bentuk penghormatan terhadap kedudukan adat sang tokoh di daerah tersebut. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menyapa sang tokoh dengan tata krama penghormatan lokal yang santun, sambil menjelaskan secara rendah hati bahwa sistem layanan publik menjamin kesetaraan hak antrean seluruh warga, lalu membantunya mengambil nomor antrean dengan sigap',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Memisahkan penghormatan budaya (tata krama sapaan) dengan kesetaraan hukum di loket layanan publik secara elegan dan persuasif.',
        },
        {
          key: 'B',
          text: 'Menolak permintaan pengiring tersebut dengan tegas dan menyatakan bahwa di kantor pemerintah semua warga memiliki kedudukan yang sama di depan aturan',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Menegakkan prinsip non-diskriminasi dengan benar, namun penyampaiannya kurang luwes secara kultural.',
        },
        {
          key: 'C',
          text: 'Mempersilakan tokoh tersebut menunggu di ruang tamu berpendingin udara sembari berkasnya tetap mengikuti urutan nomor antrean reguler',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Tidak melompati urutan proses berkas, tetapi tetap memberi fasilitas ruang tunggu khusus berbasis status sosial.',
        },
        {
          key: 'D',
          text: 'Meminta izin kepada pemohon di barisan terdepan apakah mereka rela mendahulukan tokoh adat tersebut demi menjaga ketenangan sosial',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Membebankan tekanan sosial kepada warga biasa untuk melepaskan hak antreannya.',
        },
        {
          key: 'E',
          text: 'Langsung memproses berkas tokoh adat tersebut lebih dulu demi menjaga hubungan baik antara instansi dan pemangku adat setempat',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Melakukan diskriminasi pelayanan berbasis status sosial di hadapan masyarakat umum.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pelayanan publik modern menganut asas **kesamaan di hadapan hukum**. Kita tetap wajib menunjukkan **takzim dan sopan santun budaya** dalam bertutur kepada tokoh adat, namun hak antrean warga tetap setara tanpa privilese.',
      },
    },
    {
      id: 'TKP-03-HOTS-09',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Penolakan Program Kesehatan/Teknologi Karena Kepercayaan Lokal',
      stem: 'Dalam program penyuluhan kesehatan ibu dan anak di wilayah pedalaman, mayoritas keluarga masih enggan melakukan pemeriksaan medis di puskesmas pembantu karena meyakini tradisi pantangan tertentu serta lebih memercayai dukun kampung. Jika program dipaksakan, warga memilih menutup pintu rumah saat petugas datang. Pendekatan sosial budaya terbaik yang Anda lakukan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mendekati para dukun kampung, tokoh adat, dan kader perempuan lokal sebagai mitra sejajar untuk menyelaraskan pesan kesehatan modern dengan nilai budaya setempat tanpa merendahkan tradisi yang tidak membahayakan nyawa',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Strategi kolaborasi kultural yang memberdayakan figur tepercaya masyarakat lokal (kultural-komplementer) agar layanan kesehatan diterima secara sukarela.',
        },
        {
          key: 'B',
          text: 'Mengadakan pertemuan desa yang menghadirkan dokter dan pejabat kecamatan untuk memaparkan bahaya medis jika warga tidak memeriksakan diri ke fasilitas kesehatan',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Informatif dan melibatkan otoritas medis, namun pendekatan top-down tanpa menggandeng dukun kampung/tokoh adat kurang efektif mengubah kepercayaan lokal.',
        },
        {
          key: 'C',
          text: 'Membagikan paket sembako kepada setiap ibu yang bersedia datang melakukan pemeriksaan medis di puskesmas pembantu',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Mendorong kepatuhan jangka pendek melalui insentif materi, tetapi tidak membangun kesadaran kultural jangka panjang.',
        },
        {
          key: 'D',
          text: 'Meminta pemerintah desa menerbitkan aturan wajib periksa dengan sanksi penundaan layanan surat keterangan desa bagi warga yang menolak',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Pemaksaan administratif yang memperlebar jarak psikologis antara petugas negara dan warga adat.',
        },
        {
          key: 'E',
          text: 'Menghentikan kunjungan rumah dan melayani warga yang datang atas kesadaran sendiri saja demi menghormati pilihan budaya masing-masing',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Pasif dan membiarkan risiko keselamatan ibu serta anak tanpa upaya pendekatan edukatif.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Perubahan perilaku masyarakat tradisional paling berhasil bila menggunakan **jembatan figur lokal tepercaya**. Menggandeng dukun kampung dan tokoh adat sebagai mitra kemitraan kesehatan jauh lebih efektif daripada menentangnya secara frontal.',
      },
    },
    {
      id: 'TKP-03-HOTS-10',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Keterbatasan Fasilitas Ibadah & Ramah Budaya di Ruang Publik Kantor',
      stem: 'Gedung kantor pelayanan Anda masih tergolong sempit sehingga belum memiliki ruang ibadah khusus maupun ruang laktasi terpisah. Belakangan muncul keluhan dari beberapa pemohon lintas agama dan ibu menyusui mengenai keterbatasan fasilitas tersebut. Sebagai pengelola sarana prasarana unit, tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengusulkan penataan ulang ruang non-esensial agar tersedia area privat yang layak bagi ibu menyusui dan ruang tenang lintas kebutuhan ibadah, sembari berkoordinasi dengan pimpinan untuk penganggaran fasilitas ramah kelompok rentan tahun berikutnya',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Solutif jangka pendek dengan optimalisasi ruang yang ada sekaligus merencanakan perbaikan sistemik jangka panjang secara inklusif.',
        },
        {
          key: 'B',
          text: 'Mengajukan proposal pengadaan ruang ibadah dan ruang laktasi dalam rencana anggaran tahun depan sambil meminta maaf atas keterbatasan gedung saat ini',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Responsif secara administratif jangka panjang, namun belum menghadirkan solusi darurat di lapangan saat ini.',
        },
        {
          key: 'C',
          text: 'Mempersilakan pemohon yang membutuhkan ruang ibadah atau menyusui menggunakan ruang rapat pimpinan sementara saat ruangan sedang kosong',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Cukup membantu secara insidental, tetapi tidak menjamin ketersediaan serta privasi yang konsisten setiap hari.',
        },
        {
          key: 'D',
          text: 'Memasang papan informasi lokasi rumah ibadah dan fasilitas umum terdekat di sekitar kompleks kantor agar warga mudah mengaksesnya',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Hanya mengarahkan keluar gedung tanpa berupaya membenahi standar layanan inklusif instansi.',
        },
        {
          key: 'E',
          text: 'Menjelaskan kepada para pemohon bahwa gedung kantor merupakan bangunan lama sehingga masyarakat harus memaklumi keterbatasan fasilitas yang ada',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Defensif dan tidak memiliki kepekaan terhadap kebutuhan dasar keberagaman dan kelompok rentan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Keterbatasan infrastruktur tidak boleh menjadi alasan mengabaikan inklusivitas. Skor 5 menggabungkan **kreativitas pemanfaatan ruang saat ini** dengan **perencanaan anggaran jangka panjang**.',
      },
    },
    {
      id: 'TKP-03-HOTS-11',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Penghormatan Privasi Gaya Hidup Minoritas di Luar Pekerjaan',
      stem: 'Seorang rekan kerja yang berasal dari latar belakang budaya berbeda memiliki kebiasaan seni dan gaya berpakaian kasual di luar jam kantor yang tampak tidak lazim bagi sebagian besar pegawai di lingkungan kantor Anda yang konservatif. Beberapa rekan mulai membicarakannya di belakang dan mengusulkan agar ia ditegur secara kolektif. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengingatkan rekan-rekan dengan tenang bahwa selama kinerja, etika dinas, dan kepatuhan kode etik ASN di jam kerja terjaga baik, pilihan ekspresi budaya pribadi di luar kantor adalah ranah privasi yang patut dihormati',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menegakkan prinsip objektivitas kinerja, menolak penghakiman mayoritas atas perbedaan budaya privat, dan meredam pergunjingan secara dewasa.',
        },
        {
          key: 'B',
          text: 'Menolak ikut bergunjing dan tetap bekerja secara profesional bersama rekan tersebut seperti biasa',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Menjaga netralitas dan tidak mendiskriminasi, tetapi belum meluruskan sikap rekan-rekan lain yang hendak menegur ranah privasi.',
        },
        {
          key: 'C',
          text: 'Menasihati rekan tersebut secara pribadi agar menyesuaikan gaya berpakaiannya di luar kantor juga demi menghindari gunjingan warga sekitar',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Bermaksud melindunginya dari gunjingan, namun secara tidak langsung membenarkan tekanan homogenitas budaya di luar jam dinas.',
        },
        {
          key: 'D',
          text: 'Menyarankan rekan-rekan menyampaikan keluhan tersebut kepada atasan langsung agar pimpinan yang menilai pantas tidaknya gaya hidup pegawai tersebut',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Mendorong campur tangan struktural atas ranah pribadi yang tidak melanggar aturan ASN.',
        },
        {
          key: 'E',
          text: 'Ikut menegurnya bersama rekan-rekan lain karena ASN harus selalu mencerminkan kebiasaan budaya mayoritas masyarakat setempat di mana pun berada',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Memaksakan keseragaman kultural pada ranah privat dan melakukan intimidasi sosial.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Penilaian terhadap rekan kerja dalam masyarakat majemuk harus berlandaskan **kinerja profesional dan kode etik resmi**, bukan keseragaman selera budaya di luar jam dinas.',
      },
    },
    {
      id: 'TKP-03-HOTS-12',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Desain Acara Resmi Instansi yang Inklusif Lintas Keyakinan & Budaya',
      stem: 'Anda ditunjuk menjadi ketua panitia rapat koordinasi nasional yang akan dihadiri perwakilan pegawai dari seluruh provinsi di Indonesia dengan keragaman agama, pantangan makan, dan latar belakang budaya. Pada rapat persiapan, sebagian panitia mengusulkan susunan acara mengikuti kebiasaan daerah tuan rumah saja agar praktis. Keputusan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menggunakan kerangka acara nasional yang netral dan inklusif—seperti doa sesuai keyakinan masing-masing atau perwakilan lintas agama yang proporsional, penandaan jelas menu halal maupun khusus/vegetarian, serta menampilkan ragam unsur budaya Nusantara secara setara',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Merancang kegiatan publik yang sensitif terhadap kebutuhan ibadah, konsumsi, dan representasi budaya seluruh peserta Nusantara.',
        },
        {
          key: 'B',
          text: 'Menyediakan pilihan menu makanan yang aman bagi semua keyakinan dan meniadakan sesi kesenian daerah agar acara berjalan ringkas serta netral',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Aman dan akomodatif dalam hal konsumsi serta menghindari bias daerah, namun kehilangan kesempatan merayakan keberagaman Nusantara secara setara.',
        },
        {
          key: 'C',
          text: 'Mengikuti susunan acara khas daerah tuan rumah sebagai bentuk penghormatan kepada tuan rumah, namun tetap menyediakan sudut makanan khusus bagi peserta yang meminta',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Cukup sopan secara lokal, tetapi kurang mencerminkan sifat inklusif kegiatan berskala nasional.',
        },
        {
          key: 'D',
          text: 'Menyerahkan seluruh keputusan konsumsi dan doa kepada pihak penyedia katering serta pembawa acara profesional agar panitia fokus pada materi rapat',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Melepas tanggung jawab sensitivitas keberagaman kepada pihak ketiga.',
        },
        {
          key: 'E',
          text: 'Menetapkan susunan acara sepenuhnya berdasarkan tradisi mayoritas panitia karena peserta dari daerah lain pasti memakluminya',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Etnosentris dan mengabaikan kenyamanan peserta dari latar belakang agama/budaya berbeda.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Penyelenggaraan forum publik majemuk menuntut **inklusivitas sejak tahap perencanaan**: akomodasi konsumsi yang jelas, doa yang menghormati semua keyakinan, dan representasi budaya yang adil.',
      },
    },
    {
      id: 'TKP-03-HOTS-13',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Pendampingan Rekan Mutasi dari Wilayah Konflik atau Trauma Sosial',
      stem: 'Seorang pegawai mutasi dari wilayah yang baru saja mengalami ketegangan sosial mulai bertugas di unit kerja Anda. Ia terlihat sangat berhati-hati, pendiam, dan canggung saat berinteraksi dalam kelompok besar karena trauma sosial di tempat tugas lamanya. Sebagai rekan satu tim, sikap terbaik Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Membangun keakraban bertahap melalui percakapan empatik satu lawan satu, menghormati ruang nyamannya tanpa mengorek pengalaman traumatisnya, memperkenalkannya perlahan pada ritme tim, serta menyediakan dukungan informasi kerja yang jelas',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menunjukkan empati psikososial yang matang—sabar, menghargai batasan privasi trauma, dan memfasilitasi integrasi secara aman dan bertahap.',
        },
        {
          key: 'B',
          text: 'Mengajaknya makan siang bersama seluruh anggota tim di hari pertama dan melibatkannya langsung ke banyak proyek agar ia cepat melupakan masa lalunya',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Berniat baik merangkul, tetapi memaksa interaksi kelompok besar secara mendadak dapat membuat individu dengan trauma sosial semakin tertekan.',
        },
        {
          key: 'C',
          text: 'Menyambutnya dengan ramah saat bertemu di ruang kerja lalu membiarkannya menyesuaikan diri sesuai kecepatannya sendiri tanpa mencampuri urusannya',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Sopan dan menghargai ruang pribadinya, tetapi kurang memberikan pendampingan hangat agar ia merasa diterima di lingkungan baru.',
        },
        {
          key: 'D',
          text: 'Menanyakan secara rinci kronologi ketegangan sosial di tempat lamanya agar rekan-rekan di kantor bisa lebih memahami kondisinya',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Tidak sensitif terhadap privasi trauma dan berisiko memicu kembali tekanan emosionalnya.',
        },
        {
          key: 'E',
          text: 'Menjaga jarak sementara karena khawatir sifat pendiamnya menandakan ia sulit diajak bekerja sama dalam tim yang dinamis',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Memberi stigma negatif tanpa empati terhadap latar belakang psikososial rekan kerja.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Kepekaan sosial budaya mencakup **empati terhadap kondisi psikososial rekan dari latar belakang berbeda**. Pendekatan personal yang sabar dan menghargai batasan privasi membantu pemulihan rasa aman di lingkungan baru.',
      },
    },
    {
      id: 'TKP-03-HOTS-14',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Mediasi Prioritas Program Antar-Kampung Berbeda Etnis/Kultur',
      stem: 'Anda ditugaskan memfasilitasi musyawarah pembagian anggaran pemberdayaan masyarakat di kecamatan yang dihuni dua kampung dengan latar belakang budaya berbeda. Kampung A menginginkan anggaran dipusatkan untuk pembangunan balai upacara adat, sedangkan Kampung B mendesak anggaran dipakai membangun pasar tani modern. Perdebatan mulai mengarah pada sentimen asal-usul kelompok. Tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menengahi forum secara netral untuk meredakan sentimen identitas, memandu kedua kampung merumuskan indikator kebutuhan mendesak bersama berdasarkan data manfaat ekonomi-sosial, dan memfasilitasi skema kompromi bertahap atau fasilitas bersama yang menguntungkan kedua kampung',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjaga netralitas ASN, mengalihkan perdebatan dari sentimen etnis ke data kebutuhan objektif, dan merancang solusi win-win lintas budaya.',
        },
        {
          key: 'B',
          text: 'Mengusulkan pemungutan suara (voting) terbuka di akhir musyawarah agar keputusan diambil secara demokratis berdasarkan suara terbanyak',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Prosedural secara demokratis, tetapi pada dua kelompok etnis dengan jumlah penduduk timpang, voting berisiko melanggengkan dominasi mayoritas dan memperdalam konflik.',
        },
        {
          key: 'C',
          text: 'Membagi anggaran persis 50:50 di tempat tanpa membahas skala prioritas proyek agar kedua kampung merasa diperlakukan sama rata',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Adil secara matematis dan cepat meredam ketegangan, namun berisiko membuat kedua proyek setengah matang jika anggaran terpecah tanpa kajian manfaat.',
        },
        {
          key: 'D',
          text: 'Menunda musyawarah dan menyerahkan penentuan proyek sepenuhnya kepada camat agar Anda tidak dianggap berpihak pada salah satu kampung',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Menghindari peran fasilitator dan membiarkan kebuntuan sosial berlarut.',
        },
        {
          key: 'E',
          text: 'Mendukung usulan pasar tani modern secara sepihak karena kegiatan ekonomi lebih rasional daripada pembangunan balai upacara adat',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Menghakimi nilai budaya salah satu kelompok dan menghancurkan netralitas fasilitator.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam mediasi konflik sumber daya lintas komunitas budaya, ASN tidak boleh memakai pendekatan mayoritas-minoritas (*voting* buta) ataupun menghakimi nilai adat. Kuncinya adalah **objektivitas data kebutuhan + kompromi yang saling menguntungkan**.',
      },
    },
    {
      id: 'TKP-03-HOTS-15',
      moduleId: 'TKP-03',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Tradisi Masyarakat Lokal yang Bertentangan dengan Regulasi Lingkungan',
      stem: 'Di wilayah binaan dinas lingkungan hidup tempat Anda bertugas, sebagian warga memiliki kebiasaan adat turun-temurun membuka lahan dengan cara membakar serentak pada musim kemarau. Kebiasaan tersebut kini dilarang oleh peraturan perundang-undangan karena kerap memicu kabut asap lintas wilayah. Sebagai penyuluh lapangan, pendekatan sosial budaya yang paling tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menghargai nilai kebersamaan dalam tradisi pembukaan lahan warga sambil berdialog bersama tokoh masyarakat untuk memperkenalkan teknik olah lahan tanpa bakar yang praktis, dibantu pendampingan alat dan percontohan nyata agar aturan negara dipahami tanpa melukai martabat adat',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Memisahkan substansi nilai luhur adat (gotong royong) dari metode yang melanggar hukum, lalu menawarkan alternatif teknologi ramah lingkungan melalui figur lokal.',
        },
        {
          key: 'B',
          text: 'Mengadakan sosialisasi mengenai ancaman pidana dan denda berat bagi pembakar lahan sesuai undang-undang agar warga segera menghentikan kebiasaan tersebut',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Tegas menyampaikan aturan hukum, tetapi pendekatan ancaman semata tanpa solusi alternatif sering memicu perlawanan terselubung warga.',
        },
        {
          key: 'C',
          text: 'Menjelaskan bahaya asap pembakaran lahan bagi kesehatan anak-anak dan lansia di desa secara sabar serta mengajak warga mencoba metode tebas tanpa bakar',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Edukatif dan persuasif dengan menyentuh kepentingan kesehatan keluarga warga, sedikit di bawah opsi A yang juga menggandeng tokoh adat serta memfasilitasi dukungan teknis.',
        },
        {
          key: 'D',
          text: 'Melaporkan setiap warga yang kedapatan membuka lahan dengan api kepada aparat penegak hukum tanpa perlu sosialisasi lagi karena aturannya sudah lama berlaku',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Represif dan mengabaikan fungsi pembinaan penyuluhan sosial budaya.',
        },
        {
          key: 'E',
          text: 'Membiarkan pembakaran lahan skala kecil tetap dilakukan warga demi menghormati kearifan lokal yang sudah ada sebelum undang-undang terbit',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Membiarkan pelanggaran hukum yang merusak lingkungan dan membahayakan kesehatan publik.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Ketika tradisi lokal berbenturan dengan hukum negara dan keselamatan publik, solusi tertinggi adalah **transformasi kultural**: mempertahankan semangat nilai sosialnya (gotong royong), mengganti metode destruktifnya melalui **edukasi tokoh lokal dan solusi teknis alternatif**.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TKP-03-01',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Apa 4 kata kunci penentu Skor 5 pada aspek Sosial Budaya & Keberagaman?',
      back: '1. Adaptif Proaktif di lingkungan baru\n2. Toleransi Aktif & Inklusif (agama, suku, difabel)\n3. Netral & Menjembatani konflik kultural\n4. Hormat Adat tanpa melanggar Hukum/Integritas',
      memoryHook: 'A-T-N-H: Adaptif proaktif, Toleran inklusif, Netral menjembatani, Hormat adat patuh hukum.',
    },
    {
      id: 'FC-TKP-03-02',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Bagaimana sikap Skor 5 saat baru ditempatkan di daerah dengan bahasa dan adat yang asing?',
      back: 'Aktif mempelajari sapaan dan tata krama dasar setempat, menyapa warga lebih dulu dengan ramah, dan berbaur wajar tanpa meninggalkan SOP kerja.',
      memoryHook: 'Jangan menunggu warga menyesuaikan diri; kita yang aktif belajar budaya lokal.',
    },
    {
      id: 'FC-TKP-03-03',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Bagaimana cara menolak jamuan adat yang dilarang keyakinan agama pribadi tanpa menyinggung tuan rumah?',
      back: 'Ucapkan terima kasih dengan tulus, jelaskan batasan agama secara halus dan santun, lalu antusias menikmati hidangan pendamping lain yang sesuai.',
      memoryHook: 'Teguh prinsip keyakinan + hangat menghargai ketulusan tuan rumah.',
    },
    {
      id: 'FC-TKP-03-04',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Apa langkah terbaik menghadapi candaan stereotip suku/logat daerah terhadap rekan kerja?',
      back: 'Tegur secara santun namun asertif bahwa stereotip tidak pantas dijadikan lelucon, lalu alihkan suasana dengan merangkul korban ke percakapan setara.',
      memoryHook: 'Jangan jadi bystander diam; koreksi elegan + pulihkan kenyamanan korban.',
    },
    {
      id: 'FC-TKP-03-05',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Bagaimana mengatasi penggunaan bahasa daerah yang eksklusif saat rapat kerja di kantor majemuk?',
      back: 'Ingatkan secara santun agar memakai bahasa Indonesia dalam koordinasi kerja supaya semua pegawai mendapat akses informasi setara, dan aktif libatkan pegawai pendatang.',
      memoryHook: 'Bahasa Indonesia di forum kerja = keadilan informasi bagi semua pegawai.',
    },
    {
      id: 'FC-TKP-03-06',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Apa prinsip Skor 5 ketika tokoh adat menyerahkan bingkisan bernilai tinggi dalam upacara resmi?',
      back: 'Tetap hadiri upacara dengan takzim untuk menghormati niat baik budaya, lalu tolak bingkisan secara santun dan edukatif mengenai aturan anti-gratifikasi ASN.',
      memoryHook: 'Hormati upacaranya, tolak santun barangnya (adat tidak membenarkan gratifikasi).',
    },
    {
      id: 'FC-TKP-03-07',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Bagaimana menyikapi program pemerintah yang ditolak warga karena dianggap mengusik kawasan sakral adat?',
      back: 'Hentikan sementara aktivitas teknis, ajak dialog terbuka tokoh adat dengan penuh hormat, dan sesuaikan titik teknis bersama tanpa menggagalkan manfaat program.',
      memoryHook: 'Dialog tokoh adat + penyesuaian titik teknis = program jalan, adat terjaga.',
    },
    {
      id: 'FC-TKP-03-08',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Apa yang harus dilakukan jika rekan kerja penyandang disabilitas (misal tunarungu) bergabung dalam tim?',
      back: 'Sepakati akomodasi komunikasi yang layak (catatan tertulis, papan visual, ringkasan rapat, isyarat dasar) dan libatkan ia setara sesuai kompetensinya.',
      memoryHook: 'Beri akomodasi akses, jangan pisahkan atau keluarkan dari rapat tim.',
    },
    {
      id: 'FC-TKP-03-09',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Bagaimana menjembatani gesekan gaya komunikasi blak-blakan (low-context) vs halus (high-context) di tim?',
      back: 'Mediasi dialog terbuka dua arah agar pihak sensitif tidak merasa diserang secara pribadi dan pihak blak-blakan belajar menyampaikan kritik secara lebih empatik.',
      memoryHook: 'Cultural mediator membangun saling pengertian dua arah, bukan menyalahkan satu budaya.',
    },
    {
      id: 'FC-TKP-03-10',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Bagaimana menyikapi tradisi lokal yang bertentangan dengan hukum negara (seperti membakar lahan)?',
      back: 'Hargai nilai kebersamaan warga, gandeng tokoh lokal untuk mengedukasi risiko, serta tawarkan solusi teknologi alternatif ramah lingkungan secara bertahap.',
      memoryHook: 'Pertahankan nilai gotong royongnya, ganti metode destruktifnya dengan solusi teknis.',
    },
    {
      id: 'FC-TKP-03-11',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Mengapa pendekatan voting (suara terbanyak) bukan Skor 5 dalam mediasi konflik antar-kelompok etnis?',
      back: 'Voting pada dua kelompok berbeda ukuran berisiko melanggengkan dominasi mayoritas. Skor 5 mencari musyawarah berbasis data kebutuhan objektif dan solusi win-win.',
      memoryHook: 'Konflik identitas butuh musyawarah win-win berbasis data, bukan voting mayoritas.',
    },
    {
      id: 'FC-TKP-03-12',
      moduleId: 'TKP-03',
      category: 'TKP',
      front: 'Apa pembeda utama opsi Skor 5 dan Skor 4 pada aspek Sosial Budaya?',
      back: 'Opsi Skor 4 biasanya toleran dan sopan secara pasif (membiarkan/tidak mengganggu). Opsi Skor 5 selalu proaktif menjembatani, mengakomodasi keberagaman, dan menyatukan pihak yang berbeda.',
      memoryHook: 'Skor 4 = Toleran Pasif & Sopan; Skor 5 = Inklusif Aktif & Perekat Bangsa.',
    },
  ],
};
