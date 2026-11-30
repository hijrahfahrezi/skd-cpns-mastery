import { StudyModule } from '@/types/skd';

export const tkp04Tik: StudyModule = {
  id: 'TKP-04',
  category: 'TKP',
  order: 25,
  title: 'Teknologi Informasi & Komunikasi (TIK)',
  subtitle:
    'Digitalisasi birokrasi, efisiensi kerja berbasis sistem, pendampingan rekan gagap teknologi, dan keamanan data.',
  estimatedMinutes: 45,
  blueprint: [
    {
      type: 'summary',
      title: '1. Pengertian & Ukuran Penilaian Resmi Aspek TIK (PermenPAN-RB, SPBE & UU PDP)',
      content:
        'Aspek Teknologi Informasi dan Komunikasi (TIK) mengukur kemampuan Anda memakai teknologi dengan tepat, hemat waktu, aman, dan bermanfaat bagi semua orang. Tujuannya agar mutu kerja kantor dan layanan kepada warga meningkat. Penilaian ini mengacu pada aturan **PermenPAN-RB** (Peraturan Menteri Pendayagunaan Aparatur Negara dan Reformasi Birokrasi) serta **Sistem Pemerintahan Berbasis Elektronik (SPBE)**, yaitu penyelenggaraan kerja pemerintah memakai sistem digital. Acuan lainnya adalah **Core Values ASN BerAKHLAK** sebagai nilai dasar kerja ASN (terutama **Adaptif** atau mau menyesuaikan diri, **Kompeten** atau terus belajar, dan **Akuntabel** atau jujur dan dapat dipertanggungjawabkan), serta **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)** yang mewajibkan kerahasiaan data warga. Karena itu, setiap ASN wajib menjalankan cara kerja digital sambil tetap menjaga sopan santun di dunia digital dan keamanan data negara.',
      keyPoints: [
        '**Aktif memakai sistem digital lebih dulu:** Bersemangat belajar aplikasi baru di kantor sejak awal. Beralihlah dari cara kertas ke sistem elektronik, seperti **e-Office** (aplikasi surat kantor daring), **Tanda Tangan Elektronik (TTE)**, dan **cloud** (penyimpanan berkas daring), supaya kerja lebih cepat dan hasilnya jelas.',
        '**Membantu rekan dan warga tanpa membeda-bedakan:** Jangan mengejek rekan senior atau warga yang belum lancar memakai teknologi. Buatlah panduan ringkas yang mudah dibaca, lalu bimbing mereka pelan-pelan sampai bisa melakukannya sendiri.',
        '**Menjaga keamanan digital dan rahasia data tanpa tawar-menawar:** Dilarang memberi tahu kata sandi, kode verifikasi sekali pakai (**OTP**), atau PIN **Tanda Tangan Elektronik (TTE)** kepada siapa pun. Jangan mengunggah dokumen rahasia negara ke layanan kecerdasan buatan (**AI**) umum yang gratis, dan jangan memakai aplikasi bajakan.',
        '**Sopan saat berkomunikasi digital dan anti berita bohong (hoaks):** Periksa kebenaran kabar sebelum meneruskannya di grup dinas. Jaga grup pesan kantor agar tetap tertib untuk urusan kerja, dan pakai media sosial secara bijak dengan menjaga **netralitas ASN** (tidak memihak kepentingan politik).',
        '**Aturan utama di semua soal TKP:** Jangan pernah melanggar aturan kerja resmi (**SOP**) dengan alasan ingin cepat atau merasa kasihan. Carilah jalan keluar lain yang sah, sesuai aturan, dan tetap memudahkan warga atau rekan kerja.',
        '**Rumus cepat memilih jawaban Skor 5:** **Aktif Bertindak + Menyelesaikan Masalah sampai Tuntas + Sesuai Aturan (SOP) + Membimbing Orang Lain hingga Mandiri**. Jika pilihan jawaban hanya diam menunggu, menyalahkan, atau menyuruh orang lain membaca panduan sendiri, nilainya turun ke 4 atau 3.',
      ],
    },
    {
      type: 'comparison_table',
      title: '2. Perbandingan Jawaban Skor 5 dan Pengecoh Skor 4 pada Masalah TIK',
      headers: [
        'Situasi Dilema TIK',
        'Ciri Opsi Skor 5 (Adaptif, Aman & Solutif)',
        'Ciri Opsi Skor 4 (Pengecoh Terkuat)',
      ],
      rows: [
        [
          'Rekan senior kesulitan beradaptasi dengan aplikasi kerja baru',
          'Mengajaknya belajar bersama secara sabar, menyusun panduan visual langkah demi langkah, dan mendampingi praktik langsung hingga ia percaya diri.',
          'Membantu menginputkan pekerjaannya terlebih dahulu agar target unit tidak terhambat.',
        ],
        [
          'Atasan/rekan meminta kata sandi akun atau PIN TTE karena sedang sibuk',
          'Menolak berbagi kredensial secara santun dengan menjelaskan risiko audit dan keamanan sistem, lalu menawarkan alternatif pengiriman draf untuk diotorisasi mandiri oleh pemilik akun.',
          'Menolak memberikan kata sandi secara tegas karena melanggar aturan keamanan TI instansi.',
        ],
        [
          'Aplikasi baru mengalami bug/lambat saat peluncuran perdana',
          'Mendokumentasikan galat secara rinci (tangkapan layar & kronologi) untuk dilaporkan ke tim IT, sembari menyiapkan skema cadangan agar layanan tidak macet.',
          'Melaporkan gangguan kepada tim IT dan menginformasikan kepada rekan agar bersabar menunggu perbaikan.',
        ],
        [
          'Ditemukan dokumen berisi data pribadi warga terbuka untuk umum di tautan cloud',
          'Segera membatasi hak akses tautan menjadi privat, mengaudit riwayat akses dan melaporkan insiden ke pengelola TI/atasan, serta memperbaiki tata kelola berbagi berkas tim.',
          'Langsung mengubah pengaturan tautan menjadi privat atau menghapus berkas tersebut agar tidak diakses orang lain.',
        ],
        [
          'Pekerjaan rekap data berulang menyita waktu dan rawan salah hitung',
          'Merancang templat/otomasi sederhana berbasis sistem yang aman, menguji akurasinya, lalu berbagi dan melatih rekan tim agar seluruh unit bekerja lebih efisien.',
          'Menggunakan rumus atau alat bantu digital untuk mempercepat pekerjaan diri sendiri agar selesai tepat waktu.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '3. Tingkatan Sikap TIK ASN (Skor 5 sampai Skor 1)',
      headers: [
        'Dimensi TIK',
        'Skor 5 (Transformasional & Aman)',
        'Skor 3 (Pengguna Pasif)',
        'Skor 1 (Resisten / Berisiko Siber)',
      ],
      rows: [
        [
          'Penerapan Sistem & Aplikasi Baru',
          'Cepat mempelajari sistem baru, memberi umpan balik perbaikan berbasis temuan, dan membimbing rekan lain beradaptasi.',
          'Menggunakan fitur dasar aplikasi sebatas kewajiban minimal tanpa minat mengeksplorasi efisiensi.',
          'Menolak beralih ke sistem digital, bertahan di cara manual, atau mengeluhkan pembaruan teknologi.',
        ],
        [
          'Keamanan Data, Perangkat & AI',
          'Menjaga kerahasiaan akun/OTP, memakai perangkat lunak berlisensi resmi, dan memfilter data sensitif sebelum memakai AI atau cloud.',
          'Menggunakan aplikasi standar kantor tetapi kurang peduli pada pembaruan keamanan atau izin akses tautan.',
          'Memakai software bajakan, berbagi password/PIN TTE, menyambungkan USB asing, atau mengunggah data rahasia ke AI publik.',
        ],
        [
          'Kolaborasi & Komunikasi Daring',
          'Menata repositori bersama secara rapi, disiplin penamaan berkas, serta menjaga kanal komunikasi tim tetap terfokus dan terverifikasi.',
          'Hadir di rapat daring dan membalas pesan grup kerja seperlunya tanpa inisiatif merapikan alur digital.',
          'Mengabaikan koordinasi daring, mengirim hoaks/pesan berantai tak terverifikasi, atau merusak berkas bersama.',
        ],
        [
          'Pendampingan Kesenjangan Digital',
          'Empatik, melatih rekan/warga secara bertahap tanpa merendahkan, dan membangun kemandirian pengguna.',
          'Mengambil alih pekerjaan rekan yang gagap teknologi terus-menerus tanpa mengajarkan caranya.',
          'Menyalahkan, menertawakan, atau mengucilkan rekan/warga yang kurang mahir menggunakan perangkat digital.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Daftar Aturan Resmi ASN, BerAKHLAK, PDP, Disiplin PNS & SKB Radikalisme',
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
      id: 'TKP-04-MD-01',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Adaptasi Sistem Kerja Digital Baru',
      stem: 'Instansi Anda mulai mewajibkan penggunaan aplikasi persuratan elektronik baru untuk menggantikan disposisi kertas mulai minggu depan. Banyak pegawai mengeluhkan tampilannya yang terasa rumit. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menunggu jadwal pelatihan resmi dari bagian kepegawaian agar tidak salah mengoperasikan aplikasi tersebut',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Patuh pada aturan, tetapi bersikap pasif menunggu pelatihan sebelum mencoba belajar mandiri.',
        },
        {
          key: 'B',
          text: 'Tetap membuat surat secara manual terlebih dahulu lalu meminta bantuan staf administrasi untuk menginputkannya ke aplikasi',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Tidak mau beradaptasi dengan teknologi baru dan membebani pekerjaan rekan lain.',
        },
        {
          key: 'C',
          text: 'Mempelajari buku panduan dan mencoba fitur-fitur aplikasi tersebut secara mandiri lebih awal, serta mengajak rekan terdekat berdiskusi jika ada kendala alur',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Adaptif, proaktif menguasai sistem baru sejak dini, sekaligus membangun budaya belajar kolaboratif di tim.',
        },
        {
          key: 'D',
          text: 'Mempelajari bagian fitur yang berkaitan langsung dengan tugas harian Anda saja agar cepat bisa digunakan saat hari pertama penerapan',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Adaptif dan bertanggung jawab atas tugas pribadi, namun kurang antusias menguasai alur menyeluruh atau membantu rekan.',
        },
        {
          key: 'E',
          text: 'Mengusulkan penundaan penggunaan aplikasi karena sistem disposisi kertas selama ini dinilai sudah berjalan lancar',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Resisten terhadap perubahan dan menghambat program digitalisasi birokrasi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam aspek TIK, **kecepatan adaptasi proaktif** menjadi pembeda utama. Pegawai bernilai 5 tidak menunggu disuapi pelatihan, melainkan mempelajari panduan lebih awal dan membangun kesiapan bersama rekan kerja.',
      },
    },
    {
      id: 'TKP-04-MD-02',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kerahasiaan Akun & Kata Sandi Sistem',
      stem: 'Anda sedang mengambil cuti tahunan di luar kota ketika rekan satu tim menelepon dan meminta kata sandi akun portal pelaporan milik Anda karena ia perlu mengunduh satu data mendesak untuk bahan rapat pimpinan. Sikap terbaik Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Memberikan kata sandi sementara tersebut melalui telepon lalu segera menggantinya setelah ia selesai mengunduh data',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Tetap melanggar prinsip kerahasiaan akun pribadi dan jejak audit sistem (audit trail).',
        },
        {
          key: 'B',
          text: 'Menolak memberikan kata sandi secara santun karena berisiko terhadap keamanan akun, lalu meminta ia berkoordinasi dengan admin sistem atau Anda bantu unduhkan dan kirimkan data tersebut melalui kanal resmi kantor',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjaga prinsip zero-trust keamanan akun tanpa mengorbankan kelancaran rapat pimpinan melalui solusi aman yang sesuai otorisasi.',
        },
        {
          key: 'C',
          text: 'Menolak memberikan kata sandi karena aturan keamanan melarang berbagi akun dan memintanya menunggu Anda masuk kerja kembali',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Patuh pada keamanan informasi, namun kaku dan tidak menawarkan solusi agar kebutuhan mendesak rapat pimpinan tetap terpenuhi.',
        },
        {
          key: 'D',
          text: 'Menolak memberikan kata sandi secara sopan dan memintanya menghubungi kepala unit agar dibuatkan akses data oleh tim TI',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Aman dan mengarahkan ke prosedur akses resmi, sedikit di bawah opsi B yang langsung membantu mengeksekusi solusi tercepat tanpa membuka kredensial.',
        },
        {
          key: 'E',
          text: 'Mengirimkan nama pengguna dan kata sandi melalui pesan singkat karena rekan tersebut sudah sangat Anda percaya',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Pelanggaran serius keamanan siber dan mengabaikan akuntabilitas jejak akses elektronik.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Keamanan siber ASN menegaskan bahwa **akun dan kata sandi bersifat personal dan tidak dapat dipindahtangankan** meski kepada rekan tepercaya. Skor 5 selalu memadukan penolakan berbagi kredensial secara tegas-santun dengan **solusi akses resmi yang cepat**.',
      },
    },
    {
      id: 'TKP-04-MD-03',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Pendampingan Rekan Kerja Gagap Teknologi',
      stem: 'Seorang pegawai senior di ruangan Anda tampak kesulitan dan hampir putus asa mengunggah laporan kinerja ke sistem aplikasi daring yang baru, padahal batas waktu pengumpulan tinggal dua jam lagi. Tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menawarkan bantuan dengan ramah, duduk di sampingnya, dan memandu langkah demi langkah cara mengunggah laporan agar ia bisa melakukannya sendiri sambil mencatat poin penting untuk pegangannya',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Empatik, memberdayakan kemandirian rekan senior tanpa mengambil alih sepenuhnya, serta memastikan target batas waktu tercapai.',
        },
        {
          key: 'B',
          text: 'Mengambil alih laptopnya dan langsung mengunggah seluruh berkas laporan miliknya supaya cepat selesai sebelum tenggat waktu',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Sangat cepat membantu mengejar tenggat waktu, tetapi tidak melatih kemandirian rekan sehingga ketergantungan akan berulang bulan depan.',
        },
        {
          key: 'C',
          text: 'Mengirimkan tautan video tutorial penggunaan aplikasi ke ponselnya agar ia dapat mengikutinya secara perlahan',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Cukup membantu, namun kurang efektif di situasi mendesak dua jam menjelang tenggat waktu bagi pegawai yang kesulitan teknis.',
        },
        {
          key: 'D',
          text: 'Menyarankannya untuk segera menghubungi petugas helpdesk TI kantor sebelum jam istirahat dimulai',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Pasif dan melemparkan masalah sederhana yang sebenarnya bisa dibantu langsung oleh rekan seruangan.',
        },
        {
          key: 'E',
          text: 'Fokus menyelesaikan laporan Anda sendiri dan menyayangkan mengapa pegawai senior tersebut tidak belajar teknologi sejak lama',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Individualistis, merendahkan rekan kerja, dan mengabaikan kerja sama tim.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam mendampingi rekan yang mengalami kesenjangan digital, **memberdayakan (mentoring langsung langkah demi langkah)** lebih bernilai daripada sekadar mengerjakan seluruhnya untuk mereka (Skor 4).',
      },
    },
    {
      id: 'TKP-04-MD-04',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Verifikasi Tautan & Keamanan Pesan Grup',
      stem: 'Di grup WhatsApp pegawai kantor Anda, seseorang dengan nomor tak dikenal yang menggunakan foto profil kepala dinas tiba-tiba membagikan berkas berformat ".apk" bertuliskan "Daftar Mutasi & Tunjangan Terbaru". Beberapa rekan hampir mengunduhnya. Langkah paling tepat yang Anda ambil adalah ....',
      options: [
        {
          key: 'A',
          text: 'Segera memperingatkan rekan-rekan di grup agar tidak mengunduh atau membuka berkas tersebut karena berpotensi penipuan siber (phishing/malware), sekaligus mengonfirmasi keabsahan akun ke admin kepegawaian atau pimpinan',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Tanggap darurat keamanan siber—mencegah korban massal di grup secara cepat dan melakukan verifikasi resmi.',
        },
        {
          key: 'B',
          text: 'Tidak mengunduh berkas tersebut dan mengabaikannya agar tidak ikut menyebarkan kepanikan di grup',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Aman bagi diri sendiri, tetapi membiarkan rekan kerja lain berisiko menjadi korban peretasan perangkat.',
        },
        {
          key: 'C',
          text: 'Menghubungi pengirim pesan secara pribadi untuk menanyakan kebenaran isi daftar mutasi sebelum mengunduh berkasnya',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Kurang peka terhadap modus penipuan file .apk dan justru membuka celah komunikasi dengan pelaku kejahatan siber.',
        },
        {
          key: 'D',
          text: 'Menulis pesan singkat di grup bahwa berkas .apk tersebut mencurigakan dan menyarankan rekan untuk berhati-hati',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Peduli mengingatkan rekan kerja, namun belum disertai langkah verifikasi dan pelaporan resmi kepada admin/pimpinan terkait penyalahgunaan foto profil.',
        },
        {
          key: 'E',
          text: 'Segera mengunduh berkas tersebut di ponsel pribadi karena penasaran apakah nama Anda tercantum dalam daftar mutasi',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Lalai terhadap literasi keamanan siber dasar sehingga membahayakan data pribadi dan akses grup kantor.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Literasi keamanan siber menuntut kesigapan mengenali **rekayasa sosial (*social engineering*)** seperti berkas `.apk` dari nomor asing. Tindakan skor 5 adalah **memutus risiko di ruang kolektif (peringatan cepat) + verifikasi resmi**.',
      },
    },
    {
      id: 'TKP-04-MD-05',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Efisiensi Rapat & Koordinasi Berbasis Cloud',
      stem: 'Tim Anda harus menyusun laporan evaluasi bulanan secara kolaboratif dari tiga ruangan berbeda. Selama ini setiap anggota mengirim berkas melalui email secara terpisah sehingga sering terjadi tumpang tindih versi dokumen. Inisiatif Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengajukan penggunaan satu dokumen kolaboratif daring berbasis cloud resmi instansi dengan pembagian bagian kerja yang jelas, aturan penamaan versi, dan batas waktu pengisian',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Solusi TIK modern yang terstruktur, menghapus duplikasi versi, dan menetapkan tata kelola kolaborasi tim yang akuntabel.',
        },
        {
          key: 'B',
          text: 'Menawarkan diri menjadi koordinator pengumpul berkas yang menggabungkan seluruh file email dari rekan-rekan secara manual',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Bertanggung jawab dan membantu merapikan laporan, tetapi masih memakai metode manual yang boros waktu dan rentan salah salin.',
        },
        {
          key: 'C',
          text: 'Meminta seluruh anggota mengirimkan berkas dalam format seragam lewat grup percakapan agar lebih mudah dilihat siapa yang sudah setor',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Memudahkan pemantauan penyetoran, namun tetap tidak menyelesaikan masalah penggabungan isi dan versi ganda.',
        },
        {
          key: 'D',
          text: 'Mengusulkan rapat tatap muka penuh selama setengah hari hanya untuk mengetik laporan bersama di satu komputer',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Tidak efisien dan mengabaikan potensi alat kolaborasi digital yang tersedia.',
        },
        {
          key: 'E',
          text: 'Tetap mengirim bagian Anda lewat email lebih awal agar jika terjadi kesalahan penggabungan bukan menjadi tanggung jawab Anda',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Tidak solutif dan hanya mementingkan keselamatan individu tanpa memperbaiki sistem kerja tim.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pemanfaatan **dokumen kolaboratif berbasis cloud (*single source of truth*)** dilengkapi aturan struktur dan hak akses adalah standar efisiensi kerja ASN era digital.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TKP-04-HOTS-01',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Implementasi AI Generatif & Keamanan Dokumen Negara',
      stem: 'Anda mendapati seorang rekan kerja menyalin naskah rancangan peraturan daerah yang masih bersifat rahasia beserta data profil pemohon izin ke situs kecerdasan buatan (AI) generatif publik versi gratis untuk diringkas dengan cepat. Sebagai rekan yang memahami keamanan informasi, sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menegurnya secara pribadi dengan santun mengenai risiko kebocoran data negara pada platform AI publik yang menyimpan riwayat input, membantunya menghapus riwayat bila memungkinkan, dan mengusulkan pemanfaatan AI lokal/terbatas atau penyamaran data (anonimisasi) jika membutuhkan bantuan penyuntingan',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Edukatif tanpa mempermalukan, sigap memitigasi risiko kebocoran data sensitif, sekaligus tetap adaptif memberi cara pemanfaatan AI yang aman.',
        },
        {
          key: 'B',
          text: 'Memperingatkannya agar segera menghentikan aktivitas tersebut karena mengunggah dokumen rahasia ke situs publik melanggar aturan keamanan data instansi',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Tegas menjaga kerahasiaan data negara, namun belum memberikan solusi penggunaan teknologi yang aman dan produktif.',
        },
        {
          key: 'C',
          text: 'Melaporkan perbuatan rekan tersebut kepada atasan dan tim keamanan siber agar segera diberikan sanksi disiplin',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Peduli keamanan, tetapi langsung eskalasi hukuman tanpa menegur dan mengedukasi rekan yang mungkin belum paham risiko teknis AI publik.',
        },
        {
          key: 'D',
          text: 'Menyarankannya untuk menyalin sebagian kecil naskah saja per sesi agar sistem AI tidak mengenali konteks utuh dokumen kantor',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Tetap membocorkan penggalan data rahasia dan data pribadi ke server pihak ketiga.',
        },
        {
          key: 'E',
          text: 'Membiarkannya dan ikut menggunakan situs AI gratis tersebut untuk meringkas dokumen internal lain karena terbukti mempercepat kerja tim',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Mengorbankan keamanan informasi negara dan pelindungan data pribadi demi kepraktisan sesaat.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pemanfaatan kecerdasan buatan (AI) di lingkungan pemerintahan harus tunduk pada prinsip **klasifikasi informasi dan UU PDP**. Skor 5 tidak anti-AI, melainkan mengedukasi prinsip **jangan pernah memasukkan data rahasia/pribadi ke AI publik** dan menawarkan teknik anonimisasi atau kanal resmi.',
      },
    },
    {
      id: 'TKP-04-HOTS-02',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Permintaan PIN Tanda Tangan Elektronik (TTE) oleh Atasan',
      stem: 'Atasan Anda sedang dinas luar kota di wilayah yang sinyalnya kurang stabil. Ia menghubungi Anda lewat telepon dan meminta Anda masuk ke akunnya serta memasukkan frasa sandi (passphrase) Tanda Tangan Elektronik (TTE) miliknya agar surat pencairan anggaran segera terbit hari ini. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menolak permintaan tersebut secara sangat santun dan hormat dengan menjelaskan bahwa passphrase TTE setara dengan tanda tangan hukum pribadi yang tidak boleh diwakilkan demi melindungi atasan dan diri Anda dari risiko hukum, lalu menawarkan koordinasi untuk penyiapan draf agar ia tinggal menekan otorisasi saat mendapat sinyal sesaat atau penunjukan Plh. sesuai aturan',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Berintegritas tinggi menjaga keabsahan hukum TTE, berkomunikasi santun kepada pimpinan dengan fokus melindungi pertanggungjawaban hukumnya, dan memberi solusi prosedural.',
        },
        {
          key: 'B',
          text: 'Menolak dengan sopan karena sesuai peraturan pengamanan TTE, pemilik akun wajib memasukkan sendiri frasa sandinya dan tidak boleh dibagikan kepada staf',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Patuh aturan dan sopan menolak, namun belum memberikan opsi solusi operasional agar pencairan anggaran tetap bisa tertangani.',
        },
        {
          key: 'C',
          text: 'Meminta atasan mengirimkan perintah tertulis melalui pesan singkat agar Anda memiliki bukti jika suatu saat dilakukan audit internal',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Perintah atasan melalui chat tidak membenarkan pelanggaran otorisasi identitas elektronik pribadi dalam TTE.',
        },
        {
          key: 'D',
          text: 'Menyarankan agar pencairan anggaran ditunda saja hingga atasan kembali ke kantor minggu depan tanpa mencari alternatif lain',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Aman dari sisi TTE, tetapi pasif dan tidak membantu mencari jalan keluar prosedural seperti pelimpahan wewenang (Plh.) atau sinkronisasi waktu sinyal.',
        },
        {
          key: 'E',
          text: 'Segera melaksanakan perintah atasan karena Anda percaya penuh kepadanya dan surat anggaran tersebut sangat mendesak',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Pelanggaran berat prinsip non-repudiation (nir-sangkal) dalam Tanda Tangan Elektronik.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Tanda Tangan Elektronik tersertifikasi memiliki kekuatan hukum setara tanda tangan basah dan prinsip **nir-sangkal (*non-repudiation*)**. Tidak ada bawahan yang boleh memakai *passphrase* atasan. Skor 5 menolak dengan alasan melindungi akuntabilitas hukum pimpinan sekaligus menawarkan mekanisme sah (seperti Plh. atau penyiapan draf).',
      },
    },
    {
      id: 'TKP-04-HOTS-03',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Kebocoran Hak Akses Tautan Data Pribadi di Cloud',
      stem: 'Saat memeriksa tautan Google Drive atau penyimpanan cloud yang dibagikan unit Anda di situs pengumuman resmi instansi, Anda terkejut karena berkas rekapitulasi yang dapat diunduh publik ternyata memuat kolom tersembunyi berisi NIK, nomor telepon, dan alamat lengkap ratusan warga penerima bantuan. Tindakan pertama dan menyeluruh yang Anda lakukan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Segera membatasi izin akses tautan menjadi privat atau menurunkan sementara tautan tersebut, berkoordinasi dengan admin situs dan atasan untuk melaporkan insiden serta menggantinya dengan berkas baru yang telah disamarkan (masking) data pribadinya, lalu menyusun daftar periksa verifikasi sebelum publikasi dokumen',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Penanganan insiden pelindungan data pribadi secara cepat (containment), transparan melapor ke pengelola, memulihkan layanan informasi secara aman (masking), dan mencegah terulang (preventif).',
        },
        {
          key: 'B',
          text: 'Segera mengubah pengaturan tautan menjadi tertutup dan menghapus kolom NIK serta alamat pada file tersebut lalu mengunggahnya kembali',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Cepat menghentikan kebocoran dan memperbaiki file, tetapi melewatkan prosedur pelaporan insiden kebocoran data dan audit akses.',
        },
        {
          key: 'C',
          text: 'Melaporkan temuan tersebut kepada kepala unit dan menunggu arahan resmi sebelum menyentuh file yang diunggah oleh rekan bidang lain',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Tertib hierarki, namun menunda tindakan penutupan akses berarti membiarkan data pribadi warga terus terbuka di internet.',
        },
        {
          key: 'D',
          text: 'Mengirim pesan pribadi kepada pegawai yang mengunggah berkas tersebut agar segera menyembunyikan kolom NIK dari tampilan lembar kerja',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Sekadar menyembunyikan (hide) kolom di spreadsheet tidak mengamankan data karena tetap bisa dibuka jika file diunduh.',
        },
        {
          key: 'E',
          text: 'Membiarkannya karena yang dibagikan adalah pengumuman resmi pemerintah dan masyarakat memang perlu mengecek kevalidan penerima bantuan',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Mengabaikan pelanggaran UU Pelindungan Data Pribadi dan membahayakan warga dari penyalahgunaan identitas.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam insiden kebocoran data pribadi (*data breach*), detik pertama sangat krusial: **tutup akses publik segera**, ganti dengan **data teranonimisasi/tersamarkan**, **laporkan insiden sesuai tata kelola keamanan**, dan **buat SOP pengecekan pra-publikasi**.',
      },
    },
    {
      id: 'TKP-04-HOTS-04',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Penolakan Perangkat Lunak Bajakan di Unit Kerja',
      stem: 'Tim Anda diminta membuat video sosialisasi kebijakan publik dalam waktu tiga hari. Karena perangkat lunak penyuntingan video berbayar milik kantor hanya terpasang di satu komputer yang sedang dipakai bidang lain, seorang rekan mengusulkan mengunduh aplikasi bajakan (cracked) agar seluruh tim bisa ikut mengedit dari laptop masing-masing. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menolak penggunaan perangkat lunak bajakan karena ilegal dan rentan membawa malware ke jaringan kantor, lalu mengajak tim memakai perangkat lunak penyuntingan legal gratis/open-source atau membagi tahapan kerja (naskah, aset, penyusunan) secara paralel di komputer berlisensi',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menegakkan kepatuhan HAKI serta keamanan siber, sekaligus proaktif menawarkan alternatif perangkat legal gratis dan manajemen pembagian kerja paralel.',
        },
        {
          key: 'B',
          text: 'Menolak usulan pemasangan aplikasi bajakan demi keamanan komputer kantor dan meminta bidang lain bergantian jadwal memakai komputer berlisensi',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Berintegritas dan menjaga keamanan TI, namun belum memanfaatkan alternatif software legal gratis/open-source untuk mempercepat target tiga hari.',
        },
        {
          key: 'C',
          text: 'Mengusulkan pemasangan aplikasi bajakan di laptop pribadi saja agar tidak mencemari komputer jaringan resmi milik instansi',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Tetap melanggar hukum hak cipta dan tetap membawa risiko malware saat file dipindahkan ke komputer kantor.',
        },
        {
          key: 'D',
          text: 'Mengajukan permohonan pembelian lisensi tambahan kepada bagian pengadaan walaupun prosesnya memakan waktu dua minggu',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Patuh prosedur pengadaan, tetapi tidak menyelesaikan kebutuhan proyek mendesak berbatas waktu tiga hari.',
        },
        {
          key: 'E',
          text: 'Menyetujui pemasangan aplikasi bajakan sementara waktu dan berjanji segera menghapusnya setelah video sosialisasi selesai dibuat',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Melanggar hukum dan membuka celah serangan siber (ransomware/trojan) di lingkungan instansi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'ASN wajib menjadi teladan kepatuhan hukum digital: **nol toleransi terhadap perangkat lunak bajakan** karena melanggar HAKI dan menjadi pintu masuk utama *malware*. Solusi cerdasnya adalah **software *open-source*/gratis resmi + pembagian kerja paralel**.',
      },
    },
    {
      id: 'TKP-04-HOTS-05',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Mitigasi Kegagalan Aplikasi Saat Peluncuran (Go-Live)',
      stem: 'Anda ditunjuk sebagai penanggung jawab peluncuran sistem antrean dan perizinan daring versi baru di dinas Anda. Pada pagi hari pertama peluncuran, sistem tiba-tiba melambat parah dan beberapa pemohon gagal mengunggah berkas, sementara pimpinan meminta layanan tetap berjalan lancar. Langkah Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Segera berkoordinasi dengan tim pengembang TI untuk melacak penyebab beban server berdasarkan log galat, mengaktifkan prosedur kontingensi penerimaan berkas sementara agar layanan warga tidak terhenti, dan menyampaikan pembaruan informasi secara transparan kepada pimpinan serta pemohon',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menggabungkan ketenangan teknis (log galat ke TI), keberlangsungan layanan (kontingensi), dan komunikasi krisis yang transparan ke atas dan ke masyarakat.',
        },
        {
          key: 'B',
          text: 'Menghubungi tim pengembang TI agar langsung memperbaiki bug secepat mungkin dan meminta loket layanan memproses berkas secara manual sepanjang hari itu',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Cepat memisahkan urusan perbaikan teknis dan keberlanjutan layanan, tetapi belum menyertakan laporan status transparan dan data log kendala spesifik.',
        },
        {
          key: 'C',
          text: 'Mengusulkan kepada pimpinan untuk menghentikan total sistem baru dan kembali ke aplikasi lama sampai semua masalah teknis benar-benar hilang',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Langkah aman sementara (rollback), tetapi jika terburu-buru menghentikan sistem tanpa diagnosis awal justru memperlambat adopsi SPBE.',
        },
        {
          key: 'D',
          text: 'Mengunggah pengumuman pemeliharaan sistem (maintenance) di situs web tanpa batasan waktu hingga tim TI berhasil mengatasinya',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Mematikan layanan tanpa kepastian waktu dan tanpa alternatif layanan sementara.',
        },
        {
          key: 'E',
          text: 'Menyalahkan vendor pengembang aplikasi di hadapan pimpinan dan warga karena tidak menguji sistem secara maksimal sebelum peluncuran',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Saling menyalahkan saat krisis tanpa fokus pada pemulihan sistem dan pelayanan publik.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam manajemen insiden TIK pemerintahan, prioritas utama saat *go-live* bermasalah adalah **pemulihan bertahap (*troubleshooting* berbasis data) + pengaktifan layanan cadangan + transparansi komunikasi**.',
      },
    },
    {
      id: 'TKP-04-HOTS-06',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Keamanan Perangkat Asing (USB Flashdisk & BYOD)',
      stem: 'Seorang tamu mitra kerja eksternal datang membawa flashdisk pribadi dan meminta izin mencolokkannya langsung ke komputer loket utama yang terhubung ke jaringan database kependudukan untuk menyalin lampiran permohonan berukuran besar. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menolak penyambungan flashdisk ke komputer database secara santun dengan menjelaskan standar keamanan jaringan kantor, lalu memfasilitasi pemindahan berkas melalui komputer isolasi (karantina/pemindaian antivirus) atau portal unggah resmi yang aman',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Disiplin menjaga keamanan endpoint jaringan inti instansi, namun tetap melayani kebutuhan mitra lewat jalur karantina/portal aman.',
        },
        {
          key: 'B',
          text: 'Menolak permintaan tersebut karena komputer layanan dilarang dipasangi flashdisk eksternal dan memintanya mengirimkan file lewat email resmi dinas',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Aman dan patuh aturan siber, sedikit di bawah opsi A yang juga langsung memfasilitasi opsi transfer aman jika file terlalu besar untuk email.',
        },
        {
          key: 'C',
          text: 'Memindai flashdisk tersebut dengan antivirus standar yang terpasang di komputer loket utama sebelum membuka isinya',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Ada kesadaran memindai virus, tetapi mencolokkan langsung ke komputer jaringan inti sudah membuka risiko eksekusi otomatis (autorun/USB exploit).',
        },
        {
          key: 'D',
          text: 'Mengizinkannya mencolokkan flashdisk sebentar saja dengan syarat ia langsung mencabutnya setelah berkas selesai disalin',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Serangan malware/ransomware dari media eksternal hanya butuh hitungan detik untuk menyebar ke jaringan.',
        },
        {
          key: 'E',
          text: 'Meminjamkan komputer loket kepada tamu tersebut agar ia bisa menyalin dan menata sendiri berkas yang dibutuhkannya',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Kelalaian fatal terhadap keamanan fisik dan digital sistem data kependudukan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Komputer yang terhubung ke basis data sensitif tidak boleh menerima media penyimpanan eksternal tak dikenal secara langsung. Prinsip **isolasi/karantina perangkat atau transfer melalui kanal aman** menjaga keamanan jaringan tanpa menghambat pelayanan.',
      },
    },
    {
      id: 'TKP-04-HOTS-07',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Otomasi Kerja & Kekhawatiran Rekan Tergantikan Teknologi',
      stem: 'Anda melihat proses rekapitulasi laporan bulanan dari 20 kecamatan masih dilakukan secara salin-tempel manual selama tiga hari penuh dan sering salah hitung. Ketika Anda mengusulkan pembuatan dasbor dan skrip rekap otomatis sederhana, beberapa staf senior tampak khawatir tugas mereka akan dianggap tidak dibutuhkan lagi. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengajak berdialog secara empatik untuk meluruskan bahwa otomasi justru membebaskan mereka dari pekerjaan repetitif yang melelahkan agar dapat fokus pada tugas analisis dan verifikasi berkualitas tinggi, melibatkan mereka dalam merancang alur dasbor, dan melatih mereka mengoperasikannya',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Inovatif sekaligus cerdas secara psikologis—meredam kecemasan resistensi perubahan dengan melibatkan staf senior sebagai pengawas/analis kualitas dan melatih mereka.',
        },
        {
          key: 'B',
          text: 'Menjelaskan kepada pimpinan tentang efisiensi waktu dasbor otomatis tersebut agar pimpinan memerintahkan seluruh staf mulai menggunakannya bulan depan',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Berorientasi efisiensi, tetapi pendekatan instruksi dari atas tanpa merangkul keresahan rekan kerja dapat memicu resistensi pasif.',
        },
        {
          key: 'C',
          text: 'Tetap meyakinkan rekan-rekan dengan menunjukkan uji coba dasbor dan membuktikan bahwa tidak ada pegawai yang dikurangi karena adanya teknologi baru',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Menenangkan dan berbasis bukti, namun belum secara aktif melibatkan mereka dalam perancangan dan peningkatan peran kerja.',
        },
        {
          key: 'D',
          text: 'Menggunakan sistem otomatis tersebut secara diam-diam hanya untuk rekapitulasi bagian wilayah Anda agar rekan senior tidak merasa tersaingi',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Menghambat skala manfaat inovasi bagi organisasi secara keseluruhan.',
        },
        {
          key: 'E',
          text: 'Membatalkan ide dasbor otomatis dan kembali melakukan rekap manual demi menjaga perasaan dan keharmonisan dengan staf senior',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Mengorbankan efisiensi, akurasi data, dan kemajuan birokrasi hanya karena takut menghadapi perubahan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Hambatan terbesar transformasi TIK sering kali bukan teknologi, melainkan **ketakutan manusia akan kehilangan relevansi kerja**. Skor 5 mengelola perubahan (*change management*) dengan **empati, pelibatan tim, dan peningkatan nilai peran kerja**.',
      },
    },
    {
      id: 'TKP-04-HOTS-08',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Serah Terima Akses Admin Digital Saat Mutasi Pegawai',
      stem: 'Anda baru saja ditugaskan menggantikan posisi admin pengelola situs web dan akun media sosial resmi instansi yang pegawai lamanya baru dimutasi ke daerah lain. Setelah dicek, seluruh akun resmi masih tertaut ke nomor ponsel dan email pribadi pegawai lama tersebut. Langkah pertama Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Segera menghubungi pegawai lama secara baik-baik dan melapor ke atasan/tim TI untuk melakukan serah terima akses resmi, memindahkan verifikasi dua langkah ke nomor dan email dinas resmi institusi, mengganti seluruh kata sandi, serta mencatat log serah terima aset digital',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menata tata kelola aset digital institusi secara profesional—menghubungi dengan etis, memindahkan kontrol ke akun kedinasan resmi, memperbarui kredensial, dan mendokumentasikan serah terima.',
        },
        {
          key: 'B',
          text: 'Meminta kata sandi dan kode verifikasi dari pegawai lama melalui telepon untuk sementara waktu agar akun tetap bisa dioperasikan',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Bisa segera jalan, tetapi ketergantungan akun dinas pada nomor pribadi mantan pegawai merupakan celah keamanan permanen.',
        },
        {
          key: 'C',
          text: 'Membuat akun media sosial baru atas nama instansi menggunakan email kantor agar tidak perlu repot menghubungi pegawai yang sudah mutasi',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Menciptakan duplikasi akun resmi yang membingungkan masyarakat dan membiarkan akun lama tanpa kendali institusi.',
        },
        {
          key: 'D',
          text: 'Menghubungi pegawai lama untuk mengganti email pemulihan ke email kantor dan memperbarui kata sandi baru',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Langkah teknis pengalihan yang benar, sedikit di bawah opsi A yang juga mengamankan verifikasi dua langkah ke nomor kedinasan dan membuat berita acara serah terima.',
        },
        {
          key: 'E',
          text: 'Membiarkan pengaturan akun seperti semula selama pegawai lama masih bersedia mengirimi kode OTP setiap kali Anda perlu masuk',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Berisiko tinggi kehilangan kendali aset publikasi resmi instansi sewaktu-waktu.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Aset digital negara (situs web, media sosial resmi, cloud) wajib terikat pada **identitas/kontak kedinasan institusi**, bukan kontak pribadi pegawai, disertai proses rotasi sandi dan pencatatan serah terima saat mutasi.',
      },
    },
    {
      id: 'TKP-04-HOTS-09',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Etika Grup Komunikasi Kerja & Kebisingan Informasi',
      stem: 'Grup percakapan resmi tim kerja Anda di aplikasi pesan singkat belakangan ini dipenuhi pesan berantai pribadi, stiker berlebihan, dan diskusi di luar pekerjaan sehingga instruksi mendesak dari pimpinan sering tenggelam dan terlewat oleh anggota tim. Sikap konstruktif Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengusulkan dengan sopan kepada pimpinan dan tim agar menyepakati tata tertib penggunaan grup kerja (memisahkan grup khusus koordinasi resmi dan grup santai), serta memanfaatkan fitur pesan tersemat (pinned message) atau kanal tugas resmi untuk instruksi penting',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjaga keharmonisan sosial rekan kerja dengan tetap menertibkan kanal informasi profesional melalui pemisahan ruang dan fitur pinned/kanal tugas.',
        },
        {
          key: 'B',
          text: 'Mengingatkan anggota tim di grup agar tidak mengirim pesan di luar urusan kantor selama jam kerja supaya informasi tidak tenggelam',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Berani menegakkan fokus kerja, tetapi tanpa menyediakan ruang alternatif (grup santai) dan mekanisme pinned/kanal tugas bisa terasa kaku.',
        },
        {
          key: 'C',
          text: 'Mengaktifkan mode senyap (mute) pada grup tersebut dan hanya membukanya setiap sore untuk mencari pesan dari pimpinan',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Berisiko membuat Anda terlambat merespons instruksi mendesak pimpinan.',
        },
        {
          key: 'D',
          text: 'Secara pribadi rajin menyalin ulang instruksi pimpinan setiap kali tertimbun obrolan agar rekan lain bisa membacanya kembali',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Membantu rekan kerja, tetapi tidak menyelesaikan akar masalah tata kelola komunikasi digital tim.',
        },
        {
          key: 'E',
          text: 'Keluar dari grup kerja tersebut sebagai bentuk protes agar pimpinan menyadari kondisi grup sudah tidak profesional',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Memutus jalur koordinasi resmi tim dan bersikap emosional.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Komunikasi digital ASN yang sehat memisahkan **kanal koordinasi formal yang terstruktur** dari obrolan sosial santai, serta memanfaatkan fitur teknologi (seperti *pinned message* atau *task tracker*) agar instruksi krusial tidak terlewat.',
      },
    },
    {
      id: 'TKP-04-HOTS-10',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Pengarsipan Digital Terstruktur untuk Kesiapan Audit',
      stem: 'Menjelang audit tahunan, tim Anda sering panik mencari dokumen bukti dukung kegiatan karena berkas tersimpan terpencar di komputer pribadi berbagai pegawai dengan nama file acak seperti "revisi final banget 2.pdf". Sebagai pegawai baru yang melek teknologi, langkah nyata Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Merancang struktur folder repositori digital terpusat sesuai standar klasifikasi arsip instansi lengkap dengan konvensi penamaan berkas baku (tanggal-kode-versi) dan hak akses berjenjang, lalu menyosialisasikannya bersama tim agar pengarsipan berjalan tertib sepanjang tahun',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Solusi sistemik jangka panjang—menyatukan arsip terpusat, membakukan penamaan berkas, menjaga hak akses, dan membangun kebiasaan kolektif tim.',
        },
        {
          key: 'B',
          text: 'Mengumpulkan seluruh file dari komputer rekan-rekan menjelang audit dan mengganti namanya secara rapi di satu folder penyimpanan bersama',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Sangat membantu penyelamatan arsip menjelang audit, tetapi masih bersifat reaktif tahunan dan belum menetapkan konvensi kerja harian tim.',
        },
        {
          key: 'C',
          text: 'Menerapkan penamaan file yang rapi dan pencadangan berkala untuk seluruh dokumen yang Anda kerjakan sendiri agar mudah dicari saat diminta',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Disiplin secara individu, namun belum mengangkat kinerja manajemen arsip digital satu unit kerja.',
        },
        {
          key: 'D',
          text: 'Meminta seluruh pegawai mencetak seluruh dokumen digital ke dalam map kertas ordner agar lebih aman dan mudah dilihat auditor',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Mundur ke pola kerja boros kertas dan tidak mendukung efisiensi arsip elektronik.',
        },
        {
          key: 'E',
          text: 'Membiarkan cara penyimpanan seperti biasa karena setiap staf sudah hafal di mana masing-masing menyimpan berkasnya',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Mengabaikan risiko kehilangan data institusi jika pegawai berhalangan atau mutasi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Tata kelola informasi yang akuntabel bertumpu pada **repositori tunggal terpusat, konvensi penamaan baku, dan pembagian hak akses** agar jejak arsip tetap terjaga meski terjadi pergantian pegawai.',
      },
    },
    {
      id: 'TKP-04-HOTS-11',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Verifikasi Disinformasi Kebijakan di Media Digital',
      stem: 'Beredar tangkapan layar pesan berantai di media sosial yang mencatut logo instansi Anda terkait pengumuman palsu rekrutmen pegawai kontrak dengan imbalan sejumlah uang. Beberapa kenalan dan warga mulai menanyakannya kepada Anda. Tindakan Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Tidak meneruskan pesan tersebut, mengonfirmasi cepat kepada unit humas/kepegawaian, lalu menyebarluaskan klarifikasi resmi instansi (stempel hoaks & tautan kanal resmi) melalui kanal komunikasi Anda agar masyarakat tidak tertipu',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Memutus rantai hoaks, mengonfirmasi ke otoritas berwenang, dan proaktif mengedukasi masyarakat dengan rujukan kanal resmi.',
        },
        {
          key: 'B',
          text: 'Menjawab kepada kenalan yang bertanya bahwa informasi tersebut kemungkinan besar penipuan dan menyarankan mereka mengecek situs resmi instansi',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Benar mengarahkan ke kanal resmi, namun belum berkoordinasi dengan humas untuk langkah klarifikasi yang lebih luas.',
        },
        {
          key: 'C',
          text: 'Melaporkan tangkapan layar tersebut ke pimpinan unit agar ditangani oleh tim humas tanpa berkomentar apa pun kepada siapa pun',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Tertib melapor internal, tetapi membiarkan kenalan yang bertanya tanpa jawaban pencegahan cepat berisiko membuat mereka telanjur menjadi korban.',
        },
        {
          key: 'D',
          text: 'Membagikan tangkapan layar tersebut ke grup alumni sambil menuliskan "hati-hati info ini sepertinya palsu" sebelum mendapat kepastian dari kantor',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Membagikan ulang materi hoaks tanpa label resmi dan konfirmasi valid justru berpotensi memperluas kebingungan.',
        },
        {
          key: 'E',
          text: 'Membiarkannya saja karena urusan klarifikasi hoaks sepenuhnya merupakan tugas bidang hubungan masyarakat, bukan tugas pokok Anda',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Apatis terhadap penipuan yang mencatut nama institusi dan merugikan masyarakat.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Menghadapi hoaks atau penipuan digital yang mencatut instansi, ASN harus menerapkan langkah **Saring-Konfirmasi-Sebar Klarifikasi Resmi** untuk melindungi publik secara cepat.',
      },
    },
    {
      id: 'TKP-04-HOTS-12',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Keabsahan Tanda Tangan Elektronik (QR Code) di Mitra Eksternal',
      stem: 'Sebuah lembaga mitra eksternal mengembalikan surat izin digital ber-Tanda Tangan Elektronik (TTE) yang Anda kirimkan karena staf administrasi mitra tersebut menganggap surat tanpa tanda tangan basah dan stempel tinta biru tidak sah. Respons Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menghubungi pihak mitra dengan ramah dan profesional, menjelaskan dasar hukum keabsahan TTE tersertifikasi sesuai UU ITE dan regulasi SPBE, serta memandu mereka cara memindai QR Code pada dokumen untuk memverifikasi keaslian sertifikat elektronik secara langsung',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Edukatif, menguasai landasan hukum digitalisasi birokrasi, dan membuktikan validitas secara teknis (verifikasi QR Code) tanpa mengorbankan standar paperless.',
        },
        {
          key: 'B',
          text: 'Mengirimkan salinan surat edaran peraturan instansi tentang penggunaan TTE melalui email agar mitra tersebut bersedia menerimanya',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Tetap mempertahankan standar TTE dengan dasar aturan tertulis, tetapi kurang memberikan pendampingan praktis cara verifikasi keaslian QR Code.',
        },
        {
          key: 'C',
          text: 'Mencetak surat tersebut lalu meminta pimpinan menandatangani ulang secara basah dan membubuhkan stempel kantor khusus untuk mitra tersebut agar urusan cepat selesai',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Cepat menyelesaikan komplain mitra secara jangka pendek, namun mencederai konsistensi transformasi digital dan membuat pekerjaan ganda.',
        },
        {
          key: 'D',
          text: 'Menegaskan lewat balasan email bahwa seluruh instansi kini sudah memakai TTE dan mitra wajib mematuhinya tanpa perlu dijelaskan lagi',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Kaku dan kurang komunikatif dalam membangun pemahaman mitra eksternal.',
        },
        {
          key: 'E',
          text: 'Meminta mitra mengurus sendiri verifikasi keaslian surat ke dinas komunikasi dan informatika jika mereka tidak percaya',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Melempar tanggung jawab pelayanan dan merusak hubungan kelembagaan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam ekosistem SPBE, ASN tidak boleh mudah mundur kembali ke tanda tangan basah hanya karena ketidaktahuan mitra. Kuncinya adalah **mengedukasi dasar hukum UU ITE dan mendemonstrasikan cara verifikasi keabsahan TTE/QR Code**.',
      },
    },
    {
      id: 'TKP-04-HOTS-13',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Kedisiplinan & Produktivitas Kerja Jarak Jauh (Hybrid/WFA)',
      stem: 'Instansi Anda sedang mengujicobakan pola kerja fleksibel (hybrid working) dua hari dalam seminggu dengan memanfaatkan aplikasi presensi geolokasi dan pelaporan harian daring. Namun, beberapa anggota tim tampak lambat merespons koordinasi saat bekerja dari rumah sehingga target mingguan nyaris meleset. Sebagai bagian dari tim, sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menjaga kedisiplinan respons pribadi selama jam kerja daring, serta mengusulkan kesepakatan ritme kerja hybrid kepada tim—seperti rapat singkat pagi (daily stand-up 10 menit), pembaruan status progres di papan tugas digital, dan waktu respons maksimal—agar kepercayaan terhadap pola kerja fleksibel terjaga',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjadi teladan disiplin diri sekaligus membangun sistem akuntabilitas digital tim (stand-up & task board) agar budaya kerja fleksibel tetap produktif.',
        },
        {
          key: 'B',
          text: 'Memastikan diri Anda sendiri selalu aktif di jam kerja dan menyelesaikan tugas tepat waktu agar menjadi contoh baik bagi rekan lainnya',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Berintegritas tinggi secara individu, namun belum berkontribusi memperbaiki ritme koordinasi tim secara kolektif.',
        },
        {
          key: 'C',
          text: 'Mengusulkan kepada pimpinan agar pola kerja hybrid dihentikan saja dan seluruh pegawai kembali wajib masuk kantor penuh setiap hari',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Mengutamakan pencapaian target, tetapi langsung membatalkan inovasi fleksibilitas kerja sebelum memperbaiki tata kelola koordinasinya.',
        },
        {
          key: 'D',
          text: 'Mencatat daftar rekan yang lambat membalas pesan selama kerja dari rumah untuk dilaporkan kepada pimpinan di akhir uji coba',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Fokus mencari kesalahan rekan tanpa upaya memperbaiki komunikasi tim sejak dini.',
        },
        {
          key: 'E',
          text: 'Ikut bersantai saat hari kerja dari rumah karena menganggap beban kerja memang lebih ringan dibandingkan hari masuk kantor',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Menyalahgunakan kepercayaan sistem kerja fleksibel dan merusak kinerja unit.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Keberhasilan kerja berbasis teknologi (*hybrid/remote work*) bertumpu pada **transparansi progres kerja** dan **ritme sinkronisasi singkat**, bukan pengawasan fisik semata.',
      },
    },
    {
      id: 'TKP-04-HOTS-14',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Etika Bermedia Sosial & Jejak Digital ASN',
      stem: 'Di tengah proses transisi sistem aplikasi layanan publik baru yang belum sepenuhnya stabil, seorang rekan kerja mengunggah keluhan bernada sindiran pedas tentang bobroknya sistem TI instansi sendiri melalui akun media sosial pribadinya yang terbuka untuk umum. Sikap Anda adalah ....',
      options: [
        {
          key: 'A',
          text: 'Menghubungi rekan tersebut secara pribadi dengan empati untuk mendengarkan kekesalannya, lalu mengingatkannya secara halus mengenai etika bermedia sosial ASN dan dampaknya bagi kepercayaan publik, serta mengajaknya menyalurkan daftar kendala sistem secara konstruktif melalui kanal umpan balik internal/tim TI',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjaga etika komunikasi internal, melindungi citra institusi di ruang digital publik, dan mengarahkan kritik menjadi masukan perbaikan sistemik yang nyata.',
        },
        {
          key: 'B',
          text: 'Mengingatkan rekan tersebut lewat pesan pribadi agar segera menghapus unggahannya karena berpotensi melanggar kode etik ASN',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Peduli menjaga etika digital rekan dan reputasi kantor, tetapi belum mengarahkan penyaluran keluhan ke kanal perbaikan internal.',
        },
        {
          key: 'C',
          text: 'Memberikan komentar di unggahan tersebut secara terbuka bahwa sistem sedang dalam proses perbaikan agar warganet tidak salah paham',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Niat baik mengklarifikasi ke publik, tetapi berdebat atau membahas masalah internal di kolom komentar akun pribadi justru memperbesar sorotan.',
        },
        {
          key: 'D',
          text: 'Mengambil tangkapan layar unggahan tersebut lalu menyebarkannya ke grup internal kantor agar menjadi pelajaran bagi pegawai lain',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Mempermalukan rekan secara terbuka di internal dan memicu ketegangan suasana kerja.',
        },
        {
          key: 'E',
          text: 'Memberikan tanda suka (like) pada unggahan tersebut karena keluhannya memang sesuai dengan kenyataan di lapangan',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Ikut menyebarkan citra negatif instansi di ruang publik alih-alih memperbaiki masalah dari dalam.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'ASN memiliki tanggung jawab menjaga **martabat institusi dan kepercayaan publik di ruang digital**. Kritik terhadap sistem teknologi internal harus disalurkan melalui **mekanisme evaluasi resmi**, bukan keluh kesah terbuka di media sosial.',
      },
    },
    {
      id: 'TKP-04-HOTS-15',
      moduleId: 'TKP-04',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Pemanfaatan Data & Kesenjangan Akses Layanan Digital Warga',
      stem: 'Berdasarkan analitik dasbor layanan daring kantor Anda selama tiga bulan terakhir, terlihat bahwa 80% pendaftar berasal dari wilayah perkotaan, sedangkan warga di kecamatan kepulauan dan pinggiran nyaris tidak mengakses aplikasi karena kendala sinyal serta literasi digital. Langkah strategis berbasis TIK yang Anda usulkan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Mengusulkan pengembangan layanan digital ringan (ramah sinyal rendah/integrasi pesan singkat atau formulir offline-sync) disertai penempatan agen pendamping desa atau loket jemput bola terintegrasi, sehingga data analitik menjadi dasar pemerataan akses layanan',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Memanfaatkan analitik data untuk mengambil keputusan kebijakan inklusif—mengadaptasi teknologi agar ramah keterbatasan sinyal sekaligus memadukannya dengan pendampingan lokal.',
        },
        {
          key: 'B',
          text: 'Mengusulkan pengiriman tim sosialisasi langsung ke kecamatan pinggiran untuk mengajari warga cara mengunduh dan menggunakan aplikasi kantor',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Proaktif menjangkau wilayah tertinggal dengan edukasi literasi digital, meskipun belum menyentuh solusi teknis jika kendala utamanya adalah sinyal lemah.',
        },
        {
          key: 'C',
          text: 'Melaporkan temuan data dasbor tersebut kepada pimpinan dan menyarankan tetap membuka layanan tatap muka penuh bagi warga pinggiran',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menjaga hak layanan warga pinggiran, tetapi belum berupaya mengoptimalkan solusi teknologi adaptif.',
        },
        {
          key: 'D',
          text: 'Menganggap hasil dasbor sudah wajar karena penetrasi internet di wilayah perkotaan memang lebih tinggi dibandingkan daerah pinggiran',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Melihat data ketimpangan tanpa inisiatif perbaikan layanan publik.',
        },
        {
          key: 'E',
          text: 'Mengusulkan pengurangan kuota loket fisik karena sebagian besar pendaftar dari kota sudah lancar menggunakan aplikasi daring',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Membaca data secara keliru dan justru memperparah ketimpangan digital bagi warga pinggiran.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Puncak kematangan literasi TIK ASN adalah **keputusan berbasis data (*data-driven decision making*) yang inklusif**: membaca kesenjangan pada dasbor analitik lalu merancang solusi teknologi adaptif agar transformasi digital tidak meninggalkan wilayah terluar.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TKP-04-01',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Apa 4 kata kunci penentu Skor 5 pada aspek Teknologi Informasi & Komunikasi (TIK)?',
      back: '1. Adaptif Proaktif pada sistem baru\n2. Inklusif Membimbing rekan/warga gagap teknologi\n3. Keamanan Siber & Data Pribadi tanpa kompromi\n4. Inovatif & Efisien berbasis data dan kolaborasi cloud',
      memoryHook: 'A-I-K-E: Adaptif, Inklusif membimbing, Keamanan siber ketat, Efisien inovatif.',
    },
    {
      id: 'FC-TKP-04-02',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Bagaimana sikap Skor 5 saat instansi meluncurkan aplikasi kerja baru yang dianggap rumit oleh pegawai?',
      back: 'Pelajari panduan lebih awal secara mandiri, eksplorasi fitur, dan ajak rekan berdiskusi/berlatih bersama.',
      memoryHook: 'Jangan tunggu pelatihan resmi—kuasai lebih dulu dan bantu tim!',
    },
    {
      id: 'FC-TKP-04-03',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Mengapa membantu langsung menginputkan seluruh pekerjaan rekan senior yang gagap teknologi hanya bernilai Skor 4?',
      back: 'Karena tidak melatih kemandirian. Skor 5 adalah duduk mendampingi, memandu langkah demi langkah, dan memberi catatan panduan agar ia mampu mandiri.',
      memoryHook: 'Skor 4 = kerjakan untuknya; Skor 5 = bimbing langkah demi langkah sampai mandiri.',
    },
    {
      id: 'FC-TKP-04-04',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Bolehkah meminjamkan password akun sistem atau passphrase TTE kepada rekan/atasan saat kondisi darurat?',
      back: 'Tidak boleh. Tolak secara santun demi keamanan audit dan prinsip nir-sangkal hukum, lalu tawarkan solusi resmi (bantu unduh lewat akun sendiri/penyiapan draf/Plh.).',
      memoryHook: 'Password & TTE = identitas hukum pribadi; tolak santun + beri solusi prosedural.',
    },
    {
      id: 'FC-TKP-04-05',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Apa risiko mengunggah dokumen rahasia negara atau data pribadi warga ke platform AI generatif publik gratis?',
      back: 'Risiko kebocoran data karena input dapat tersimpan/dipakai melatih model pihak ketiga dan melanggar UU PDP. Gunakan penyamaran data (anonimisasi) atau kanal resmi yang aman.',
      memoryHook: 'Data rahasia & NIK dilarang masuk AI publik—anonimisasi dulu!',
    },
    {
      id: 'FC-TKP-04-06',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Apa urutan tindakan Skor 5 ketika menemukan berkas berisi NIK/data pribadi warga terbuka untuk publik di cloud?',
      back: '1. Tutup/batasi akses tautan menjadi privat segera\n2. Lapor insiden ke admin TI/atasan & ganti dengan file tersamarkan (masking)\n3. Buat daftar periksa verifikasi pra-publikasi',
      memoryHook: 'Tutup akses -> Lapor & Masking data -> Ceklis pencegahan.',
    },
    {
      id: 'FC-TKP-04-07',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Bagaimana solusi Skor 5 jika rekan mengusulkan memakai software bajakan karena keterbatasan lisensi?',
      back: 'Tolak tegas karena melanggar hukum & berisiko malware, lalu tawarkan software legal gratis/open-source atau bagi alur kerja paralel di komputer berlisensi.',
      memoryHook: 'Anti software bajakan -> beralih ke open-source resmi + kerja paralel.',
    },
    {
      id: 'FC-TKP-04-08',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Apa bahaya mencolokkan USB flashdisk tamu secara langsung ke komputer jaringan database inti kantor?',
      back: 'Berisiko menyebarkan malware/ransomware dalam hitungan detik. Tolak santun dan arahkan ke komputer karantina/pemindaian terisolasi atau portal unggah resmi.',
      memoryHook: 'Jangan colok USB asing ke jaringan inti—gunakan komputer karantina atau portal aman.',
    },
    {
      id: 'FC-TKP-04-09',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Bagaimana sikap Skor 5 jika rekan senior takut pekerjaannya tergantikan oleh inovasi otomasi/dasbor data?',
      back: 'Berempati, jelaskan bahwa otomasi membebaskan dari kerja repetitif menuju analisis bernilai tinggi, libatkan mereka dalam perancangan, dan latih pengoperasiannya.',
      memoryHook: 'Kelola kecemasan perubahan: libatkan + tingkatkan peran ke analisis + latih.',
    },
    {
      id: 'FC-TKP-04-10',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Bagaimana tata kelola akun resmi instansi (situs web/medsos) saat terjadi mutasi pegawai pengelola?',
      back: 'Lakukan serah terima resmi, pindahkan email pemulihan & 2FA dari kontak pribadi ke kontak dinas resmi, ganti kata sandi, dan catat log serah terima.',
      memoryHook: 'Aset digital instansi wajib tertaut ke email & nomor resmi kantor, bukan pribadi.',
    },
    {
      id: 'FC-TKP-04-11',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Bagaimana merespons mitra eksternal yang menolak surat ber-Tanda Tangan Elektronik (TTE) karena menginginkan tanda tangan basah?',
      back: 'Edukasi dasar hukum keabsahan TTE (UU ITE & SPBE) dengan ramah dan pandu cara memindai QR Code untuk verifikasi keaslian dokumen secara langsung.',
      memoryHook: 'Jangan mundur ke kertas—edukasi UU ITE + pandu verifikasi QR Code.',
    },
    {
      id: 'FC-TKP-04-12',
      moduleId: 'TKP-04',
      category: 'TKP',
      front: 'Apa pembeda utama opsi Skor 5 dan Skor 4 pada soal TIK CPNS?',
      back: 'Opsi Skor 4 biasanya sudah patuh aturan keamanan atau mau memakai teknologi untuk diri sendiri. Opsi Skor 5 selalu melangkah lebih jauh: aman + solutif bagi tim/publik + membangun sistem jangka panjang.',
      memoryHook: 'Skor 4 = Aman/Adaptif Individu; Skor 5 = Aman + Berbagi Solusi Sistemik Tim.',
    },
  ],
};
