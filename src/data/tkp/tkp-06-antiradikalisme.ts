import { StudyModule } from '@/types/skd';

export const tkp06Antiradikalisme: StudyModule = {
  id: 'TKP-06',
  category: 'TKP',
  order: 27,
  title: 'Anti Radikalisme',
  subtitle:
    'Deteksi dini paham intoleran/ekstremis, verifikasi informasi provokatif, dan pelaporan sesuai prosedur.',
  estimatedMinutes: 45,
  blueprint: [
    {
      type: 'summary',
      title: '1. Pengertian & Ciri Resmi Sikap Anti Radikalisme (PermenPAN-RB & SKB 11 K/L)',
      content:
        'Penilaian **Anti Radikalisme** mengukur kesetiaan ASN kepada **Pancasila**, **UUD NRI Tahun 1945**, **NKRI**, dan **Bhinneka Tunggal Ika**. Bagian ini juga menguji kepekaan Anda dalam mengenali, mencegah, dan menangani paham yang tidak menghargai perbedaan (intoleran), paham keras yang membenarkan kekerasan (ekstremis), serta ajakan mengganti dasar negara yang melanggar UUD 1945. Berdasarkan **UU No. 20 Tahun 2023 tentang ASN** (undang-undang tentang pegawai negeri), **SKB 11 Kementerian/Lembaga** (aturan bersama penanganan paham radikal di lingkungan ASN), dan nilai dasar **BerAKHLAK** (terutama **Loyal** berarti setia pada negara dan **Harmonis** berarti menjaga kerukunan), setiap ASN wajib menjaga persatuan bangsa dengan sikap waspada, wajar, dan patuh pada aturan resmi.',
      keyPoints: [
        '**Kenali Tanda Awal dan Tetap Waspada**: Peka terhadap perubahan sikap yang mengarah pada kekerasan, ucapan kebencian, sikap mudah menuduh sesama warga kafir atau sesat, serta penyebaran ajaran anti-Pancasila di kantor maupun media sosial.',
        '**Cek Kebenaran dan Beri Penjelasan**: Jangan cepat marah dan jangan ikut menyebarkan berita yang memicu perpecahan. Segera **periksa kebenaran kabar tersebut**, perbaiki informasi yang salah dengan bahasa sopan sesuai UUD 1945, dan cegah pertengkaran antarkelompok.',
        '**Lapor ke Atasan Sesuai Aturan Resmi**: Jangan menghukum pelaku sendiri dan jangan menyerang secara sepihak. Kumpulkan **bukti nyata** (seperti foto, tangkapan layar, atau dokumen temuan), lalu laporkan secara berurutan kepada atasan atau tim resmi penanganan radikalisme di instansi.',
        '**Bersikap Adil dan Melayani Semua Warga**: Layani seluruh warga negara tanpa membeda-bedakan suku, agama, ras, atau kelompok. Ciptakan suasana kerja yang tenang, terbuka terhadap perbedaan, dan rukun.',
        '**Aturan Utama Semua Soal TKP**: **Jangan pernah melanggar SOP** (aturan kerja resmi) hanya karena ingin cepat selesai atau merasa kasihan. Berikan **cara lain yang tetap sah menurut aturan** agar warga atau rekan kerja tetap terbantu dengan sigap.',
        '**Rumus Cepat Memilih Jawaban Skor 5**: **Skor 5 = Sigap Bertindak + Masalah Selesai Tuntas + Sesuai SOP + Membantu dan Mengajak Orang Lain**. Jika pilihan jawaban hanya diam menunggu, memarahi orang lain, atau mengalihkan tanggung jawab (seperti menyuruh rekan membaca panduan sendiri), nilainya turun ke **skor 4 atau 3**.',
      ],
    },
    {
      type: 'comparison_table',
      title: '2. Matriks Kalibrasi Skor 5 vs Pengecoh Skor 4 pada Dilema Anti Radikalisme',
      headers: [
        'Situasi Dilema Anti Radikalisme',
        'Ciri Opsi Skor 5 (Waspada, Edukatif & Prosedural)',
        'Ciri Opsi Skor 4 (Pengecoh Terkuat)',
      ],
      rows: [
        [
          'Rekan kerja menyebarkan pesan provokatif bernuansa kebencian di grup komunikasi kantor',
          'Mengingatkan secara santun agar menghentikan penyebaran informasi yang belum terverifikasi dan berpotensi memecah belah, meluruskan fakta secara objektif, serta melaporkan ke admin/pimpinan bila berulang.',
          'Langsung menghapus pesan tersebut dan meminta rekan tidak lagi mengirim konten sensitif di grup.',
        ],
        [
          'Menemukan selebaran atau buku berideologi ekstremis anti-Pancasila di ruang kerja',
          'Mengamankan temuan tersebut sebagai bukti awal secara hati-hati tanpa memicu kepanikan, lalu segera melaporkannya secara berjenjang kepada pimpinan unit untuk ditindaklanjuti.',
          'Membuang atau memusnahkan selebaran tersebut agar tidak dibaca oleh pegawai maupun tamu kantor.',
        ],
        [
          'Rekan sekantor mengajak mengikuti kajian tertutup yang mempertanyakan keabsahan NKRI',
          'Menolak ajakan secara santun namun tegas dengan menegaskan komitmen pada Pancasila dan sumpah ASN, serta melaporkan indikasi penyebaran paham tersebut kepada pimpinan.',
          'Menolak ajakan tersebut secara sopan dengan alasan kesibukan pekerjaan dan keluarga.',
        ],
        [
          'Warga pemohon layanan melontarkan hasutan antipemerintah di ruang tunggu pelayanan',
          'Tetap melayani pemohon secara tenang dan profesional sesuai SOP, sekaligus meredam provokasi dengan penjelasan faktual agar tidak memicu kegaduhan antrean.',
          'Tetap memproses berkas pemohon dengan wajah datar tanpa menanggapi ucapannya sama sekali.',
        ],
        [
          'Anggota keluarga mulai terpapar konten radikalisme daring dan membenarkan kekerasan',
          'Membuka ruang dialog empatik tanpa menghakimi, meluruskan pemahaman keagamaan dan kebangsaan dengan rujukan moderat, serta berkonsultasi dengan tokoh/lembaga pendamping deradikalisasi.',
          'Memblokir akses internet dan gawai anggota keluarga tersebut agar tidak lagi membuka situs radikal.',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '3. Peta Spektrum Perilaku Anti Radikalisme (Skor 5 hingga Skor 1)',
      headers: ['Skor', 'Karakteristik Sikap & Tindakan', 'Indikator Kalimat Kunci'],
      rows: [
        [
          'Skor 5',
          'Setia penuh pada Pancasila/NKRI, melakukan deteksi dini, edukasi persuasif, verifikasi fakta, dan pelaporan prosedural.',
          '"Mengamankan bukti dan melapor berjenjang...", "Meluruskan narasi secara santun dan melaporkan ke pimpinan..."',
        ],
        [
          'Skor 4',
          'Menolak paham radikal secara pribadi, namun kurang tuntas dalam langkah pencegahan sistemik atau pelaporan resmi.',
          '"Menolak dengan alasan sibuk...", "Membuang materi provokatif tanpa melapor..."',
        ],
        [
          'Skor 3',
          'Bersikap netral pasif atau menghindar dengan alasan tidak ingin mencampuri urusan keyakinan/privasi orang lain.',
          '"Membiarkan selama tidak mengganggu pekerjaan...", "Keluar dari grup tanpa mengingatkan..."',
        ],
        [
          'Skor 2',
          'Reaktif emosional, main hakim sendiri, atau menyebarkan balik isu sensitif untuk mempertanyakannya secara terbuka.',
          '"Mempermalukan rekan di depan umum...", "Meneruskan pesan ke grup lain untuk menanyakan kebenarannya..."',
        ],
        [
          'Skor 1',
          'Simpatik, memaklumi, atau ikut menyebarkan narasi intoleran, ujaran kebencian, dan penolakan terhadap ideologi negara.',
          '"Menghormati pendapat yang menolak Pancasila...", "Ikut menghadiri kajian untuk menjaga pertemanan..."',
        ],
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Katalog Regulasi ASN, BerAKHLAK, PDP, Disiplin PNS & SKB Radikalisme',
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
      title: '5. Kamus Skor 5 vs Jebakan Skor 4 pada 6 Aspek TKP',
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
      id: 'TKP-06-MD-01',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Pesan Provokatif SARA di Grup Kantor',
      stem: 'Seorang rekan kerja meneruskan pesan berantai di grup percakapan unit yang berisi narasi provokatif bahwa kebijakan pemerintah sengaja meminggirkan kelompok agama tertentu dan mengajak pegawai melakukan boikot diam-diam. Sikap paling tepat yang Anda lakukan adalah...',
      options: [
        {
          key: 'A',
          text: 'Langsung meninggalkan grup percakapan tersebut agar tidak dianggap ikut mendukung gerakan boikot yang disebarkan.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menjaga jarak dari provokasi, tetapi bersikap pasif dan membiarkan narasi berbahaya terus memengaruhi rekan kerja lain.',
        },
        {
          key: 'B',
          text: 'Mengingatkan secara santun di grup agar menghentikan penyebaran informasi provokatif yang tidak berdasar, menyajikan klarifikasi fakta regulasi yang benar, serta melaporkan insiden tersebut kepada pimpinan unit.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menggabungkan penangkalan informasi keliru secara edukatif, menjaga ketertiban kanal komunikasi kerja, dan pelaporan prosedural kepada pimpinan.',
        },
        {
          key: 'C',
          text: 'Meneruskan pesan tersebut ke grup keluarga dan alumni untuk menanyakan apakah isi informasi tersebut benar terjadi.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Justru memperluas penyebaran disinformasi provokatif ke luar lingkungan kerja.',
        },
        {
          key: 'D',
          text: 'Membalas pesan tersebut dengan nada marah dan melabeli rekan tersebut sebagai pengkhianat negara di hadapan seluruh anggota grup.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Merespons secara emosional dan memperkeruh suasana kerja alih-alih melakukan penangkalan yang terukur.',
        },
        {
          key: 'E',
          text: 'Menghubungi rekan tersebut secara pribadi untuk menyarankan agar pesan tersebut segera ditarik sebelum dibaca oleh atasan.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Berupaya menghentikan penyebaran pesan secara persuasif, namun kurang lengkap karena belum meluruskan informasi di grup maupun melaporkannya untuk pembinaan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Penanganan disinformasi provokatif di lingkungan ASN menuntut tiga langkah serentak: menghentikan penyebaran secara santun, meluruskan fakta agar rekan lain tidak terpengaruh, dan melaporkan indikasi pelanggaran netralitas/loyalitas kepada pimpinan.',
      },
    },
    {
      id: 'TKP-06-MD-02',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Ajakan Kajian Tertutup Anti-Pancasila',
      stem: 'Rekan satu tim mengajak Anda mengikuti pertemuan kajian rutin tertutup di luar kantor dengan menyampaikan bahwa dalam forum tersebut dibahas konsep sistem pemerintahan alternatif karena Pancasila dianggap tidak lagi relevan. Sikap Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Menolak ajakan tersebut secara sopan dengan alasan memiliki jadwal olahraga rutin setiap akhir pekan.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Menolak keterlibatan secara pribadi dengan santun, namun tidak menyampaikan sikap ideologis yang jelas maupun melaporkan potensi penyebaran paham anti-Pancasila.',
        },
        {
          key: 'B',
          text: 'Menolak ajakan tersebut secara santun namun tegas dengan menyatakan kesetiaan pada Pancasila dan NKRI sebagai konsensus final ASN, serta melaporkan indikasi penyebaran paham tersebut kepada pimpinan.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menunjukkan ketegasan ideologis ASN tanpa sikap kasar sekaligus menjalankan kewajiban deteksi dini dan pelaporan berjenjang.',
        },
        {
          key: 'C',
          text: 'Hadir sekali saja untuk menghormati ajakan teman dekat sambil berniat mendengarkan isinya tanpa ikut berkomentar.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Mengikuti forum yang secara terang-terangan mempertanyakan ideologi negara melanggar sumpah setia ASN.',
        },
        {
          key: 'D',
          text: 'Membiarkan ajakan tersebut tanpa menjawab pesannya dan menghindari percakapan dengan rekan tersebut di kantor.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menghindar secara pasif sehingga membiarkan rekrutmen jaringan radikal terus berjalan di lingkungan instansi.',
        },
        {
          key: 'E',
          text: 'Mengunggah tangkapan layar ajakan rekan tersebut ke media sosial pribadi agar publik mengetahui bahaya radikalisme di instansi.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Membuka perkara internal ke ruang publik tanpa prosedur resmi dapat mencemarkan institusi dan merusak proses penanganan intelijen/pembinaan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pancasila adalah ideologi final bagi setiap ASN. Penolakan terhadap gerakan penggantian ideologi negara harus tegas, beradab, dan ditindaklanjuti melalui pelaporan internal resmi.',
      },
    },
    {
      id: 'TKP-06-MD-03',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Penolakan Penghormatan Simbol Negara saat Upacara',
      stem: 'Saat mengikuti upacara peringatan hari besar nasional di halaman kantor, Anda melihat seorang pegawai baru berdiri di barisan belakang namun sengaja tidak mengangkat tangan untuk memberi hormat kepada bendera Merah Putih dan tidak ikut menyanyikan lagu Indonesia Raya. Langkah yang paling tepat adalah...',
      options: [
        {
          key: 'A',
          text: 'Menegurnya dengan suara keras di tengah barisan upacara agar ia segera mengikuti tata upacara sebagaimana peserta lainnya.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Mengganggu kekhidmatan jalannya upacara dan mempermalukan rekan di depan umum sebelum mengklarifikasi penyebabnya.',
        },
        {
          key: 'B',
          text: 'Mengajak berdialog secara pribadi dan santun setelah upacara selesai untuk memahami alasannya, mengingatkan kewajiban ASN menghormati simbol negara, serta melaporkan hasilnya kepada atasan untuk pembinaan.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjaga ketertiban upacara, melakukan klarifikasi persuasif berbasis aturan disiplin ASN, dan meneruskannya ke jalur pembinaan pimpinan.',
        },
        {
          key: 'C',
          text: 'Membiarkan perilaku tersebut karena menganggap cara menghormati negara merupakan ekspresi pribadi masing-masing pegawai.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Menghormati lambang dan simbol negara merupakan kewajiban hukum setiap ASN (UU No. 24 Tahun 2009 dan PP Disiplin PNS).',
        },
        {
          key: 'D',
          text: 'Merekam tindakan pegawai tersebut menggunakan ponsel selama upacara berlangsung lalu menyebarkannya ke grup pegawai.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Peka terhadap kejanggalan perilaku, tetapi menyebarkannya ke grup pegawai bukan mekanisme pembinaan yang tepat.',
        },
        {
          key: 'E',
          text: 'Menyampaikan secara pribadi setelah upacara bahwa sikap tersebut dapat berdampak buruk pada penilaian disiplin kepegawaiannya.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Sudah mengingatkan secara pribadi setelah upacara dengan sopan, meski belum disertai pelaporan berjenjang untuk pembinaan wawasan kebangsaan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Penghormatan terhadap bendera dan lagu kebangsaan adalah kewajiban ASN. Klarifikasi dilakukan secara tenang setelah acara selesai, diikuti pelaporan berjenjang bila terindikasi penolakan ideologis.',
      },
    },
    {
      id: 'TKP-06-MD-04',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Konten Ujaran Kebencian di Media Sosial Rekan ASN',
      stem: 'Saat menjelajah media sosial, Anda menemukan akun publik milik rekan satu bidang yang mencantumkan identitas instansi pada profilnya kerap menyukai dan membagikan unggahan yang merendahkan pemeluk agama lain serta membenarkan tindakan perusakan rumah ibadah. Sikap Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Menuliskan komentar balasan terbuka di unggahan tersebut agar warganet mengetahui bahwa pernyataan itu tidak mewakili instansi.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Memicu perdebatan terbuka di ruang publik yang justru memperbesar eksposur konten intoleran dengan atribut instansi.',
        },
        {
          key: 'B',
          text: 'Mendokumentasikan tangkapan layar unggahan tersebut sebagai bukti objektif, mengingatkan rekan secara pribadi terkait etika bermedia sosial ASN, dan melaporkannya kepada atasan/tim kode etik.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjalankan deteksi dini ruang digital ASN secara sistematis, mendokumentasikan bukti digital secara sah, dan menempuh jalur pembinaan resmi.',
        },
        {
          key: 'C',
          text: 'Memblokir akun rekan tersebut agar lini masa media sosial Anda kembali nyaman dan bebas dari konten sensitif.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Mengabaikan ancaman pelanggaran kode etik dan radikalisme digital yang membawa nama institusi pemerintah.',
        },
        {
          key: 'D',
          text: 'Menghubungi rekan tersebut secara pribadi untuk menyarankan agar menghapus identitas instansi dari profil media sosialnya.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Hanya menyembunyikan identitas instansi tanpa menghentikan penyebaran paham ekstremis/intoleran yang dilarang bagi setiap ASN.',
        },
        {
          key: 'E',
          text: 'Menyampaikan secara pribadi kepada rekan tersebut bahwa unggahannya melanggar netralitas ASN dan memintanya segera menghapus konten tersebut.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Berani menegur secara langsung dan santun, namun belum mengamankan dokumentasi bukti dan pelaporan berjenjang sesuai SKB penanganan radikalisme ASN.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam SKB 11 Kementerian/Lembaga, penyebaran ujaran kebencian SARA dan pembenaran kekerasan di media sosial oleh ASN merupakan indikator terpapar radikalisme yang wajib didokumentasikan dan dilaporkan secara berjenjang.',
      },
    },
    {
      id: 'TKP-06-MD-05',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Provokasi Antipemerintah di Loket Pelayanan Publik',
      stem: 'Saat Anda bertugas di loket pelayanan administrasi kependudukan, seorang pemohon berbicara dengan nada tinggi di ruang tunggu bahwa seluruh aturan negara adalah produk zalim yang tidak wajib ditaati dan mengajak warga lain menolak perekaman data biometrik. Tindakan Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Menghentikan proses layanan pemohon tersebut dan memintanya keluar dari gedung pelayanan karena dianggap menghasut masyarakat.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Berupaya meredam gangguan ketertiban, tetapi menolak pelayanan hak administratif warga tanpa upaya edukasi dan koordinasi keamanan yang proporsional.',
        },
        {
          key: 'B',
          text: 'Tetap bersikap tenang, mempersilakan pemohon ke meja layanan untuk dijelaskan manfaat dan dasar hukum administrasi kependudukan secara ramah, serta berkoordinasi dengan petugas keamanan bila ketertiban terganggu.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menunjukkan ketenangan pelayanan publik, memisahkan pemohon dari kerumunan untuk edukasi persuasif, serta menyiagakan prosedur keamanan secara proporsional.',
        },
        {
          key: 'C',
          text: 'Membalas ucapannya dengan berdebat keras di ruang tunggu agar warga lain tidak terpengaruh oleh hasutan tersebut.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Berdebat emosional di depan umum justru meningkatkan ketegangan dan mengganggu kenyamanan seluruh pemohon layanan.',
        },
        {
          key: 'D',
          text: 'Memproses dokumen pemohon tersebut secepat mungkin dalam diam tanpa memberikan penjelasan apa pun agar ia segera meninggalkan kantor.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Tetap memberikan hak layanan publik secara profesional, meski melewatkan kesempatan meluruskan disinformasi kepada warga.',
        },
        {
          key: 'E',
          text: 'Menutup loket sementara dan meninggalkan ruang pelayanan hingga pemohon tersebut tenang dengan sendirinya.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Menghentikan pelayanan publik secara sepihak dan membiarkan ruang tunggu tanpa kendali.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'ASN pelayanan publik menghadapi provokasi masyarakat dengan ketenangan emosional, edukasi persuasif mengenai manfaat regulasi negara, dan koordinasi keamanan apabila ketertiban umum terancam.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TKP-06-HOTS-01',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Temuan Selebaran Ideologi Ekstremis di Ruang Kerja',
      stem: 'Saat merapikan lemari arsip bersama di ruang kerja unit Anda pada sore hari, Anda menemukan tumpukan selebaran cetak tanpa identitas penerbit yang berisi seruan mengganti sistem demokrasi Pancasila dengan ideologi khilafah/negara berbasis kelompok tertentu serta ajakan tidak mematuhi pimpinan instansi. Langkah paling tepat adalah...',
      options: [
        {
          key: 'A',
          text: 'Langsung mengumpulkan seluruh selebaran tersebut dan membakarnya di halaman belakang agar tidak satu pun pegawai sempat membacanya.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Bermaksud mencegah penyebaran paham radikal, namun memusnahkan barang bukti menghambat penelusuran sumber penyebarannya oleh pihak berwenang.',
        },
        {
          key: 'B',
          text: 'Mengamankan selebaran tersebut secara hati-hati sebagai barang bukti, tidak menyebarkan isinya kepada pegawai lain, dan segera melaporkannya secara berjenjang kepada pimpinan unit.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menerapkan protokol penanganan temuan materi radikal: mengamankan bukti autentik, mencegah kepanikan/penyebaran, dan melapor berjenjang sesuai prosedur.',
        },
        {
          key: 'C',
          text: 'Memotret selebaran tersebut lalu membagikannya ke grup kantor sambil menanyakan siapa pemilik tumpukan kertas di lemari arsip.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Justru menyebarluaskan materi propaganda radikal ke seluruh anggota grup dan memberi kesempatan pelaku menghilangkan jejak.',
        },
        {
          key: 'D',
          text: 'Mengembalikan selebaran tersebut ke posisi semula agar pelakunya tidak curiga sambil Anda mengawasi sendiri siapa yang mengambilnya.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Membiarkan materi berbahaya tetap berada di ruang publik kantor dan bertindak sendiri tanpa koordinasi pimpinan.',
        },
        {
          key: 'E',
          text: 'Menyimpan selebaran tersebut di laci meja pribadi Anda dan berencana melaporkannya apabila menemukan bukti tambahan di kemudian hari.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Sudah mengamankan materi agar tidak tersebar, namun menunda pelaporan dini mengurangi kecepatan mitigasi pimpinan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Dalam penanganan ancaman ideologi ekstremis di lingkungan kerja, barang bukti fisik wajib diamankan secara utuh tanpa disebarluaskan dan segera dilaporkan kepada pimpinan unit untuk ditindaklanjuti oleh tim berwenang.',
      },
    },
    {
      id: 'TKP-06-HOTS-02',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Dialog Persuasif & Pelaporan Rekan yang Melabeli Negara Thaghut',
      stem: 'Dalam diskusi makan siang bersama beberapa staf muda, seorang rekan kerja berpendapat bahwa pegawai negeri yang menjalankan hukum positif negara sebenarnya mengabdi pada sistem yang batil sehingga aturan kantor boleh dilanggar selama tidak bertentangan dengan keyakinan kelompoknya. Sikap Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Mengalihkan pembicaraan ke topik olahraga atau kuliner agar suasana makan siang tetap santai dan tidak menimbulkan ketegangan.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menghindari konflik sesaat, tetapi membiarkan doktrin delegitimasi hukum negara ditanamkan kepada pegawai-pegawai muda.',
        },
        {
          key: 'B',
          text: 'Meluruskan pandangan tersebut secara tenang dengan menegaskan bahwa hukum positif Indonesia disusun melalui konsensus konstitusional yang melindungi seluruh warga dan wajib ditaati ASN, lalu melaporkan indikasi pemahaman ekstrem tersebut kepada pimpinan.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Memberikan counter-narrative konstitusional yang berwibawa di hadapan staf muda agar tidak terpengaruh, sekaligus menindaklanjuti melalui pelaporan resmi.',
        },
        {
          key: 'C',
          text: 'Mengatakan bahwa setiap orang berhak memiliki pandangan ideologis masing-masing selama target pekerjaan hariannya tetap selesai.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Memaklumi paham penolakan terhadap kedaulatan hukum negara yang bertentangan langsung dengan sumpah jabatan ASN.',
        },
        {
          key: 'D',
          text: 'Mengajak rekan tersebut berdebat panjang di ruang makan hingga ia mengakui kesalahan pandangannya di depan seluruh staf.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Debat konfrontatif berkepanjangan di ruang umum justru memicu resistensi keras dan polarisasi antarpegawai.',
        },
        {
          key: 'E',
          text: 'Menegaskan kepada rekan-rekan staf muda bahwa aturan kantor wajib dipatuhi sebagai komitmen profesional ASN tanpa memperpanjang perdebatan.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Melindungi staf muda dengan penegasan kepatuhan aturan, namun belum disertai pelaporan berjenjang atas indikasi paham anti-konstitusi.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Narasi yang mendelegitimasi hukum negara di hadapan pegawai muda harus segera diluruskan secara tenang dan rasional berbasis konsensus kebangsaan, diikuti pelaporan untuk pembinaan wawasan kebangsaan.',
      },
    },
    {
      id: 'TKP-06-HOTS-03',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Verifikasi Legalitas Donasi Kemanusiaan di Lingkungan Kantor',
      stem: 'Seorang rekan kerja mengedarkan kotak dan tautan transfer penggalangan dana kemanusiaan untuk wilayah konflik luar negeri ke seluruh ruangan kantor atas nama solidaritas, namun lembaga penyalur yang tercantum tidak memiliki izin resmi dari Kementerian Sosial dan sempat diberitakan terafiliasi dengan jaringan ekstremis. Tindakan Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Ikut menyumbang sekadarnya sebagai bentuk empati kemanusiaan karena niat membantu korban konflik merupakan perbuatan mulia.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Menyalurkan dana ke lembaga tidak berizin yang terindikasi terafiliasi jaringan ekstremis berisiko mendukung pendanaan terorisme.',
        },
        {
          key: 'B',
          text: 'Menolak berdonasi melalui lembaga tersebut, mengingatkan rekan secara santun pentingnya menyalurkan bantuan lewat lembaga resmi berizin pemerintah, dan melaporkan aktivitas penggalangan dana tanpa izin itu kepada pimpinan.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjaga kepedulian kemanusiaan tetap berada pada koridor hukum yang aman dan mencegah lingkungan kantor dimanfaatkan untuk pengumpulan dana ilegal.',
        },
        {
          key: 'C',
          text: 'Menolak memberikan sumbangan dengan alasan kondisi keuangan pribadi sedang terbatas.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menghindari keterlibatan pribadi, tetapi membiarkan rekan kerja lain di kantor berisiko menyalurkan dana ke jaringan terlarang.',
        },
        {
          key: 'D',
          text: 'Menyampaikan secara pribadi kepada rekan tersebut bahwa lembaga penyalurnya belum resmi dan menyarankan penggalangan dana dialihkan ke Baznas atau PMI.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Memberikan edukasi dan alternatif lembaga resmi secara persuasif, meski belum melaporkan aktivitas tersebut kepada pimpinan unit.',
        },
        {
          key: 'E',
          text: 'Menuduh rekan tersebut sebagai pengumpul dana teroris di hadapan pegawai lain agar tidak ada yang menyumbang.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Melontarkan tuduhan pidana secara terbuka tanpa kewenangan investigasi dapat memicu fitnah dan keributan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pencegahan pendanaan ekstremisme di instansi pemerintah dilakukan dengan memastikan seluruh penghimpunan dana kemanusiaan memiliki izin pimpinan dan disalurkan melalui lembaga filantropi resmi terdaftar.',
      },
    },
    {
      id: 'TKP-06-HOTS-04',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Tata Kelola Kajian Keagamaan Kantor yang Moderat',
      stem: 'Anda ditunjuk sebagai koordinator kegiatan pembinaan mental dan kerohanian di unit kerja. Salah seorang anggota panitia mengusulkan mengundang penceramah dari luar kota yang dikenal memiliki gaya ceramah berapi-api, namun rekam jejak digitalnya kerap merendahkan kelompok agama lain dan mengkritik dasar negara. Sikap Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Menyetujui usulan tersebut dengan syarat panitia berpesan terlebih dahulu agar penceramah tidak menyinggung isu politik selama acara berlangsung.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Memberikan panggung resmi instansi pemerintah kepada figur berrekam jejak intoleran sangat berisiko menyebarkan paham radikal.',
        },
        {
          key: 'B',
          text: 'Menolak usulan tersebut secara bijak di forum panitia dengan mengacu pada pedoman moderasi beragama instansi, lalu mengusulkan daftar narasumber kredibel yang menyejukkan dan memperkuat kerukunan.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menerapkan tata kelola pencegahan radikalisme secara sistemik melalui seleksi narasumber yang moderat, berwawasan kebangsaan, dan sesuai regulasi.',
        },
        {
          key: 'C',
          text: 'Membiarkan panitia lain melakukan pemungutan suara agar keputusan penentuan penceramah sepenuhnya berdasarkan suara terbanyak.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Prinsip moderasi beragama dan kesetiaan pada ideologi negara tidak boleh dikompromikan melalui pemungutan suara.',
        },
        {
          key: 'D',
          text: 'Menolak usulan penceramah tersebut tanpa menjelaskan alasannya secara rinci dan langsung menetapkan narasumber pilihan Anda sendiri.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Keputusan menjaga kegiatan tetap moderat sudah tepat, namun pendekatan yang kurang dialogis dapat menimbulkan resistensi di internal panitia.',
        },
        {
          key: 'E',
          text: 'Menunda pelaksanaan kegiatan kerohanian hingga bulan depan untuk menghindari perdebatan pemilihan narasumber di dalam panitia.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menghindari pengambilan keputusan yang semestinya menjadi tanggung jawab koordinator.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Salah satu instrumen utama SKB Penanganan Radikalisme ASN adalah pengawasan dan seleksi narasumber kegiatan keagamaan di lingkungan instansi pemerintah agar selaras dengan nilai moderasi beragama dan Pancasila.',
      },
    },
    {
      id: 'TKP-06-HOTS-05',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Inklusivitas Tim Kerja Menghadapi Sikap Eksklusif Pegawai',
      stem: 'Seorang pegawai pindahan di unit Anda secara terang-terangan meminta kepada ketua tim agar tidak ditempatkan dalam satu kelompok kerja dengan rekan-rekan yang berbeda keyakinan maupun berbeda suku dengan alasan ingin menjaga kemurnian pergaulan. Sikap Anda sebagai ketua tim adalah...',
      options: [
        {
          key: 'A',
          text: 'Memenuhi permintaannya untuk sementara waktu agar ia merasa nyaman beradaptasi di lingkungan kerja yang baru.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Mengakomodasi segregasi berbasis SARA di dalam birokrasi bertentangan langsung dengan prinsip Bhinneka Tunggal Ika dan netralitas ASN.',
        },
        {
          key: 'B',
          text: 'Menolak permintaan segregasi tersebut secara santun dengan menjelaskan bahwa pembagian tim didasarkan pada kompetensi serta semangat Bhinneka Tunggal Ika, dan membimbingnya berkolaborasi secara profesional.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menegakkan prinsip inklusivitas ASN tanpa diskriminasi sekaligus melakukan pembinaan humanis agar pegawai tersebut mampu bekerja sama lintas keberagaman.',
        },
        {
          key: 'C',
          text: 'Menugaskannya bekerja sendirian pada proyek terpisah agar tidak terjadi gesekan dengan anggota tim lainnya.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Membiarkan eksklusivitas berkembang dan gagal membangun kerja sama tim yang harmonis.',
        },
        {
          key: 'D',
          text: 'Menolak permintaannya secara tegas dengan menyatakan bahwa ASN dilarang memilih-milih rekan kerja berdasarkan latar belakang pribadi.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Keputusan mempertahankan komposisi tim inklusif sudah tepat, meski kurang dilengkapi pendampingan persuasif agar ia beradaptasi.',
        },
        {
          key: 'E',
          text: 'Menanyakan kepada anggota tim lain apakah ada yang bersedia bertukar kelompok demi memenuhi keinginan pegawai baru tersebut.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Membuka peluang kompromi terhadap sikap intoleran yang seharusnya diluruskan sejak awal.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Birokrasi publik merupakan miniatur Indonesia yang majemuk. ASN wajib mampu bekerja sama secara profesional dengan siapa pun tanpa memandang suku, agama, ras, maupun golongan.',
      },
    },
    {
      id: 'TKP-06-HOTS-06',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Peran ASN Meredam Polarisasi SARA di Lingkungan Masyarakat',
      stem: 'Menjelang pemilihan kepala daerah, beredar isu hasutan di lingkungan tempat tinggal Anda yang mengajak warga menolak layanan kesehatan dari puskesmas setempat karena kepala puskesmasnya berasal dari kelompok minoritas. Sebagai seorang ASN yang tinggal di lingkungan tersebut, tindakan Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Berdiam diri di rumah agar tidak dianggap ikut campur dalam dinamika politik lokal menjelang pemilihan.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Bersikap pasif saat terjadi ancaman disintegrasi sosial dan gangguan layanan publik dasar di masyarakat.',
        },
        {
          key: 'B',
          text: 'Berkoordinasi dengan ketua RT/tokoh masyarakat setempat untuk meluruskan disinformasi secara menyejukkan dan menegaskan bahwa layanan publik diberikan secara profesional bagi seluruh warga.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjalankan peran ASN sebagai perekat dan pemersatu bangsa secara terukur melalui kolaborasi tokoh masyarakat dan edukasi netral.',
        },
        {
          key: 'C',
          text: 'Mengunggah status bernada menyindir warga yang mudah terprovokasi isu SARA di media sosial pribadi Anda.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Sindiran di media sosial justru memperkeruh emosi warga dan melanggar etika komunikasi ASN.',
        },
        {
          key: 'D',
          text: 'Tetap memeriksakan diri ke puskesmas tersebut sebagai bentuk keteladanan tanpa perlu berbicara dengan warga sekitar.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Memberikan contoh nyata kepercayaan pada layanan publik, namun belum aktif meredam penyebaran hasutan bersama pengurus lingkungan.',
        },
        {
          key: 'E',
          text: 'Melaporkan seluruh warga yang membicarakan isu tersebut ke pihak kepolisian agar segera diproses hukum.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Mengambil langkah represif secara langsung tanpa mengedepankan mediasi sosial bersama pengurus lingkungan setempat.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'UU ASN mengamanatkan setiap ASN berfungsi sebagai perekat dan pemersatu bangsa dengan mengedepankan dialog menyejukkan bersama tokoh masyarakat untuk menangkal polarisasi SARA.',
      },
    },
    {
      id: 'TKP-06-HOTS-07',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Mitigasi Akun Anonim Provokatif di Forum Internal Instansi',
      stem: 'Pada papan diskusi intranet internal instansi muncul sebuah akun anonim yang mengunggah tulisan berisi ajakan melawan kebijakan reformasi birokrasi dan menyebut pimpinan negara sebagai musuh rakyat. Sebagai pegawai yang pertama kali melihat unggahan tersebut, tindakan Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Mengambil tangkapan layar beserta tautan unggahan sebagai bukti awal, lalu segera melaporkannya kepada administrator sistem informasi dan pimpinan unit untuk ditangani.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Bertindak cepat mengamankan jejak digital dan melaporkannya ke pengelola sistem serta pimpinan agar konten segera diturunkan dan ditelusuri.',
        },
        {
          key: 'B',
          text: 'Menuliskan komentar panjang di bawah unggahan tersebut untuk membantah setiap poin argumen akun anonim itu.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Berinteraksi di kolom komentar justru menaikkan visibilitas unggahan provokatif di forum internal.',
        },
        {
          key: 'C',
          text: 'Mengabaikan unggahan tersebut karena meyakini administrator sistem pasti akan menemukannya sendiri.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Bersikap pasif sehingga memberi waktu lebih lama bagi narasi subversif dibaca oleh banyak pegawai.',
        },
        {
          key: 'D',
          text: 'Membagikan tautan papan diskusi tersebut kepada rekan-rekan satu ruangan untuk menebak siapa pegawai di balik akun anonim itu.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Menyebarkan tautan konten provokatif dan memicu spekulasi liar di lingkungan kerja.',
        },
        {
          key: 'E',
          text: 'Menghubungi administrator sistem secara lisan untuk meminta unggahan tersebut segera dihapus dari intranet.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Cepat berkoordinasi untuk penghapusan konten, namun belum mendokumentasikan bukti tangkapan layar dan melapor berjenjang kepada pimpinan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pada insiden siber internal bermuatan radikalisme atau subversi, pengamanan bukti digital (tangkapan layar/URL) dan pelaporan cepat ke admin serta pimpinan mencegah penyebaran sekaligus menjaga jejak audit.',
      },
    },
    {
      id: 'TKP-06-HOTS-08',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Pendampingan Deradikalisasi Humanis pada Anggota Keluarga',
      stem: 'Anda mendapati adik kandung Anda yang masih mahasiswa belakangan ini sering mengurung diri, mengonsumsi video ceramah ekstremis dari kanal anonim, dan mulai melontarkan pernyataan bahwa aksi kekerasan terhadap aparat negara dapat dibenarkan. Sikap Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Memarahi dan menyita seluruh gawainya secara paksa sambil mengancam akan menghentikan biaya kuliahnya jika tidak segera berubah.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Pendekatan otoriter dan ancaman keras cenderung memicu sikap defensif serta mendorongnya mencari jaringan radikal secara lebih sembunyi-sembunyi.',
        },
        {
          key: 'B',
          text: 'Membangun komunikasi hangat tanpa menghakimi, mengajak berdiskusi secara rasional dengan rujukan tokoh moderat yang kredibel, serta berkonsultasi dengan pendamping deradikalisasi/psikolog bila diperlukan.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menerapkan pendekatan kontra-radikalisasi keluarga yang empatik, dialogis, berbasis literasi moderat, serta terbuka pada pendampingan ahli.',
        },
        {
          key: 'C',
          text: 'Membiarkannya karena menganggap fase pemikiran kritis mahasiswa merupakan hal wajar yang akan hilang seiring bertambahnya usia.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Pembenaran terhadap kekerasan merupakan tanda bahaya ekstremisme yang tidak boleh diabaikan.',
        },
        {
          key: 'D',
          text: 'Membatasi akses internet di rumah dan mengajaknya lebih sering mengikuti kegiatan olahraga keluarga pada akhir pekan.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Menciptakan pengalihan aktivitas positif yang baik, meski belum menyentuh pelurusan cara berpikir ideologis secara dialogis.',
        },
        {
          key: 'E',
          text: 'Meminta orang tua menegurnya secara keras sementara Anda memilih menjaga jarak agar tidak ikut terbawa masalah.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menghindari peran aktif mendampingi anggota keluarga yang sedang rentan terpapar paham berbahaya.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pencegahan radikalisme di lingkup keluarga membutuhkan kepekaan deteksi dini, komunikasi empatik yang menjaga kepercayaan emosional, serta pelurusan pemikiran melalui rujukan moderat.',
      },
    },
    {
      id: 'TKP-06-HOTS-09',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Counter-Narrative Faktual di Grup Alumni Kedinasan',
      stem: 'Dalam grup percakapan alumni diklat CPNS lintas instansi, seorang anggota menyebarkan artikel opini dari situs tidak terverifikasi yang mengklaim bahwa program penguatan wawasan kebangsaan hanyalah alat membungkam kebebasan beragama pegawai. Langkah yang paling tepat Anda ambil adalah...',
      options: [
        {
          key: 'A',
          text: 'Mengirimkan klarifikasi santun berbasis regulasi resmi yang menjelaskan bahwa wawasan kebangsaan justru menjamin kebebasan beribadah setiap warga secara setara, serta mengingatkan agar berbagi dari sumber kredibel.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menghadirkan narasi tandingan yang rasional, konstruktif, dan berlandaskan konstitusi di komunitas sesama ASN.',
        },
        {
          key: 'B',
          text: 'Menyukai unggahan tersebut sebagai bentuk dukungan terhadap kebebasan berpendapat antaralumni.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Mendukung disinformasi yang membenturkan wawasan kebangsaan dengan kebebasan beragama.',
        },
        {
          key: 'C',
          text: 'Meminta admin grup langsung mengeluarkan anggota tersebut tanpa memberikan penjelasan apa pun di forum.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menghentikan penyebaran dari satu akun, tetapi membiarkan klaim keliru tersebut menggantung tanpa pelurusan bagi anggota alumni lainnya.',
        },
        {
          key: 'D',
          text: 'Mengirimkan tautan berita resmi pemerintah mengenai kegiatan moderasi beragama tanpa memberikan komentar pengantar.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Menyediakan rujukan kredibel, namun penyampaian dialogis yang langsung meluruskan kesalahpahaman akan jauh lebih efektif.',
        },
        {
          key: 'E',
          text: 'Mendiamkan unggahan tersebut karena tidak ingin terlihat paling menggurui di hadapan rekan-rekan angkatan.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Bersikap pasif ketika nilai dasar kebangsaan ASN didiskreditkan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Narasi yang membenturkan Pancasila/wawasan kebangsaan dengan agama merupakan pola klasik propaganda radikal yang harus diluruskan dengan penjelasan konstitusional yang jernih dan santun.',
      },
    },
    {
      id: 'TKP-06-HOTS-10',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Perlindungan Hak Konstitusional Kegiatan Sosial Budaya Inklusif',
      stem: 'Unit kerja Anda menyelenggarakan festival budaya daerah dan bakti sosial lintas komunitas di alun-alun kota. Sehari sebelum acara, sekelompok orang mendatangi kantor dan mendesak pembatalan acara karena menganggap salah satu pertunjukan seni tradisional bertentangan dengan pandangan kelompok mereka. Sikap Anda sebagai ketua panitia adalah...',
      options: [
        {
          key: 'A',
          text: 'Langsung membatalkan pertunjukan seni tradisional tersebut demi menghindari potensi gesekan dengan kelompok massa.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Tunduk pada tekanan intoleransi dengan mengorbankan pelestarian budaya bangsa dan hak konstitusional warga.',
        },
        {
          key: 'B',
          text: 'Menerima perwakilan mereka untuk berdialog secara santun guna menjelaskan tujuan persatuan acara, sekaligus berkoordinasi dengan pimpinan dan aparat keamanan agar acara tetap berjalan tertib sesuai izin resmi.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Mengombinasikan komunikasi persuasif yang beradab dengan ketegasan menjaga keberagaman budaya melalui koordinasi keamanan resmi.',
        },
        {
          key: 'C',
          text: 'Menolak menemui perwakilan kelompok tersebut dan menantang mereka melalui pengeras suara bahwa pemerintah tidak takut terhadap ancaman apa pun.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Sikap konfrontatif dan provokatif berisiko memicu kericuhan fisik di ruang publik.',
        },
        {
          key: 'D',
          text: 'Melaporkan kedatangan kelompok tersebut kepada pimpinan dan aparat keamanan serta tetap menjalankan acara sesuai jadwal yang telah ditetapkan.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Ketegasan menjaga kelangsungan acara dan koordinasi keamanan sudah baik, meski membuka ruang dialog persuasif dapat mencegah eskalasi lebih dini.',
        },
        {
          key: 'E',
          text: 'Memindahkan lokasi acara secara mendadak ke ruang tertutup di dalam gedung kantor agar tidak terlihat oleh kelompok tersebut.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Berupaya menyelamatkan kegiatan, tetapi mundur dari ruang publik akibat intimidasi intoleran.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Negara tidak boleh kalah oleh tekanan intoleransi. ASN mengelola dinamika lapangan melalui dialog santun disertai koordinasi pengamanan terpadu dengan aparat berwenang.',
      },
    },
    {
      id: 'TKP-06-HOTS-11',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Netralitas & Non-Diskriminasi Pelayanan Terhadap Kelompok Minoritas',
      stem: 'Seorang rekan petugas loket di samping Anda tampak sengaja memperlambat proses verifikasi berkas seorang pemohon yang mengenakan simbol identitas agama minoritas, lalu berbisik kepada Anda agar pemohon tersebut dibuat bolak-balik supaya enggan mengurus izin di kantor ini. Tindakan Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Segera mengambil alih atau membantu memproses berkas pemohon tersebut secara ramah sesuai SOP, lalu mengingatkan rekan secara pribadi dan melaporkan tindakan diskriminatif tersebut kepada atasan.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menyelamatkan hak pelayanan publik warga secara langsung, menegakkan prinsip non-diskriminasi, dan menindaklanjuti pelanggaran sikap intoleran ke jalur pimpinan.',
        },
        {
          key: 'B',
          text: 'Tidak ikut mempersulit pemohon tersebut, namun memilih diam dan fokus melayani antrean di loket Anda sendiri.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Tidak berbuat diskriminatif secara pribadi, tetapi membiarkan praktik intoleransi pelayanan terjadi tepat di depan mata.',
        },
        {
          key: 'C',
          text: 'Mengikuti saran rekan tersebut karena ingin menjaga kekompakan sesama petugas loket.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Melakukan maladministrasi dan diskriminasi pelayanan publik yang melanggar sumpah ASN.',
        },
        {
          key: 'D',
          text: 'Menegur rekan tersebut dengan suara keras di depan pemohon agar ia segera memproses berkas dengan benar.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Mempermalukan rekan di hadapan pengguna layanan dapat merusak citra profesionalitas instansi secara keseluruhan.',
        },
        {
          key: 'E',
          text: 'Membantu menyelesaikan berkas pemohon tersebut hingga tuntas sesuai SOP, lalu menegur rekan secara pribadi setelah loket tutup.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Sudah melindungi hak warga dan menegur rekan secara etis, meski pelaporan kepada atasan tetap diperlukan untuk pencegahan berulang.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pelayanan publik ASN wajib bebas dari diskriminasi. Ketika rekan melakukan tindakan intoleran yang merugikan warga, kewajiban pertama adalah memulihkan layanan warga, lalu menempuh pembinaan prosedural.',
      },
    },
    {
      id: 'TKP-06-HOTS-12',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Waspada Grup Percakapan Tertutup Penyebar Doktrin Ekstrem',
      stem: 'Anda tanpa sengaja dimasukkan oleh seorang kenalan ke dalam grup percakapan daring beranggotakan puluhan orang yang ternyata rutin membagikan modul doktrin pengafiran aparatur negara dan tata cara menghindari pengawasan aparat. Sikap Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Segera keluar dari grup tersebut dan menghapus seluruh riwayat pesannya dari ponsel agar tidak ditemukan bila ada pemeriksaan.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Menjauhkan diri dari jaringan ekstremis, tetapi menghapus jejak tanpa melapor menghilangkan informasi penting bagi deteksi dini negara.',
        },
        {
          key: 'B',
          text: 'Mendokumentasikan informasi identitas grup serta pesan kunci sebagai bahan laporan, segera keluar dari grup, dan melaporkannya kepada pimpinan/otoritas penanganan radikalisme.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menjaga kebersihan diri dari jaringan terlarang sekaligus berkontribusi aktif pada deteksi dini keamanan negara sesuai prosedur.',
        },
        {
          key: 'C',
          text: 'Tetap berada di dalam grup tersebut secara diam-diam selama berbulan-bulan untuk melakukan penyamaran intelijen pribadi tanpa memberi tahu siapa pun.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Bertindak sendiri tanpa mandat resmi berisiko tinggi menimbulkan kesalahpahaman hukum bahwa Anda bagian dari jaringan tersebut.',
        },
        {
          key: 'D',
          text: 'Menuliskan pesan peringatan keras di grup tersebut bahwa seluruh anggotanya akan segera ditangkap aparat sebelum Anda keluar.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Memberikan peringatan dini kepada pelaku jaringan ekstremis sehingga mereka dapat menghapus jejak dan berpindah kanal.',
        },
        {
          key: 'E',
          text: 'Segera keluar dari grup tersebut dan menanyakan secara pribadi kepada kenalan yang memasukkan Anda mengapa ia bergabung di sana.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Cepat memutus keterlibatan dan mengklarifikasi secara personal, namun belum meneruskan informasi indikasi jaringan tersebut kepada otoritas berwenang.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'ASN tidak boleh berada dalam jaringan komunikasi ekstremis tanpa otorisasi. Langkah paling aman adalah mengamankan bukti informasi awal, keluar segera, dan melapor melalui jalur resmi.',
      },
    },
    {
      id: 'TKP-06-HOTS-13',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Pencegahan Sistemik Penguatan Nilai Kebangsaan di Unit Kerja',
      stem: 'Sebagai ketua tim kerja lintas generasi di instansi pemerintah, Anda mengamati bahwa interaksi antarpegawai cenderung terkotak-kotak berdasarkan kesamaan daerah asal dan latar belakang komunitas sehingga rawan memicu prasangka. Langkah pencegahan sistemik yang paling efektif adalah...',
      options: [
        {
          key: 'A',
          text: 'Membiarkan pengelompokan sosial tersebut karena setiap pegawai merasa lebih nyaman berinteraksi dengan rekan yang memiliki kesamaan latar belakang.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Membiarkan segregasi informal tumbuh berpotensi melemahkan kohesi tim dan membuka celah intoleransi.',
        },
        {
          key: 'B',
          text: 'Merancang rotasi tim proyek lintas latar belakang, menyelenggarakan diskusi rutin nilai kebangsaan dan moderasi beragama yang interaktif, serta membiasakan budaya saling menghormati.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Membangun kekebalan sosial organisasi secara struktural melalui kolaborasi kerja inklusif dan internalisasi nilai kebangsaan yang hidup.',
        },
        {
          key: 'C',
          text: 'Menerbitkan larangan tertulis bagi pegawai untuk menggunakan bahasa daerah saat jam istirahat di lingkungan kantor.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Pendekatan kaku yang justru membatasi ekspresi kekayaan budaya Nusantara dan memicu resistensi.',
        },
        {
          key: 'D',
          text: 'Mengadakan acara makan bersama seluruh pegawai setiap akhir bulan untuk mencairkan suasana antarbidang.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Membangun keakraban sosial yang positif, meski belum menyentuh integrasi kolaborasi kerja sehari-hari dan penguatan nilai kebangsaan.',
        },
        {
          key: 'E',
          text: 'Memasang poster slogan Pancasila dan Bhinneka Tunggal Ika di setiap sudut dinding ruangan kerja.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Bersifat simbolis administratif tanpa mengubah pola interaksi dan kerja sama nyata antarpegawai.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Pencegahan intoleransi paling kokoh di birokrasi dibangun melalui kolaborasi kerja lintas latar belakang yang rutin serta internalisasi nilai kebangsaan yang dialogis.',
      },
    },
    {
      id: 'TKP-06-HOTS-14',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Reintegrasi Tanpa Stigma Terhadap Rekan Pasca-Pembinaan',
      stem: 'Seorang rekan kerja baru saja kembali bertugas di unit Anda setelah menyelesaikan program pembinaan wawasan kebangsaan dan moderasi beragama akibat pernah terpapar konten intoleran di masa lalu. Beberapa pegawai tampak menjauhinya dan menolak berbagi meja kerja dengannya. Sikap Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Ikut menjaga jarak dengannya karena khawatir dicurigai sebagai bagian dari kelompoknya apabila terlihat akrab.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Memperkuat stigma sosial yang justru dapat mendorong seseorang kembali terisolasi dan rentan direkrut ulang oleh kelompok ekstrem.',
        },
        {
          key: 'B',
          text: 'Menyambutnya secara profesional dan wajar dalam kerja sama tim, mengajak rekan lain mendukung proses reintegrasinya tanpa stigma berlebihan, sambil tetap menjaga kewaspadaan.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menyeimbangkan dukungan reintegrasi sosial yang sehat agar pembinaan berhasil tuntas dengan kewaspadaan profesional yang proporsional.',
        },
        {
          key: 'C',
          text: 'Mengajukan keberatan kepada pimpinan unit agar pegawai tersebut dimutasi ke kantor cabang lain saja.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Menolak keputusan pembinaan resmi instansi dan menghambat pemulihan sosial rekan sejawat.',
        },
        {
          key: 'D',
          text: 'Bersikap ramah dan membantunya beradaptasi kembali dalam pekerjaan sehari-hari secara pribadi.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Menunjukkan sikap inklusif dan empatik secara individual, namun belum merangkul lingkungan tim untuk menghilangkan stigma kolektif.',
        },
        {
          key: 'E',
          text: 'Bersikap netral dengan hanya berbicara kepadanya apabila ada urusan tanda tangan berkas yang sangat mendesak.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Tetap kaku dan dingin sehingga belum menciptakan iklim kerja yang mendukung pemulihan wawasan kebangsaan.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Keberhasilan program deradikalisasi dan pembinaan wawasan kebangsaan sangat ditentukan oleh penerimaan lingkungan kerja yang inklusif tanpa stigma berlebihan, disertai pengawasan wajar.',
      },
    },
    {
      id: 'TKP-06-HOTS-15',
      moduleId: 'TKP-06',
      category: 'TKP',
      tier: 'HOTS',
      subTopicTag: 'Penegakan Sumpah Setia ASN di Atas Loyalitas Kelompok',
      stem: 'Anda diundang menghadiri pertemuan silaturahmi sebuah organisasi kemasyarakatan yang diikuti banyak kerabat dekat Anda. Di tengah acara, pimpinan organisasi meminta seluruh peserta menandatangani petisi yang menolak penerapan asas tunggal Pancasila dalam kehidupan berorganisasi dan mengajak memboikot program pemerintah. Tindakan Anda adalah...',
      options: [
        {
          key: 'A',
          text: 'Menandatangani petisi tersebut sekadar untuk menghormati kerabat yang mengundang, lalu berniat tidak menjalankan isi boikotnya.',
          tkpScore: 1,
          optionAnalysis:
            'Skor 1: Menandatangani petisi penolakan Pancasila merupakan bentuk pembangkangan ideologis yang melanggar sumpah setia ASN.',
        },
        {
          key: 'B',
          text: 'Menolak menandatangani petisi secara santun dengan menegaskan posisi Anda sebagai ASN yang terikat sumpah setia pada Pancasila dan NKRI, serta pamit meninggalkan forum tersebut secara tertib.',
          tkpScore: 5,
          optionAnalysis:
            'Skor 5: Menunjukkan integritas ideologis yang kokoh di tengah tekanan relasi kekerabatan tanpa memicu keributan.',
        },
        {
          key: 'C',
          text: 'Pura-pura menerima panggilan telepon mendesak lalu meninggalkan ruangan tanpa memberikan sikap apa pun terhadap petisi tersebut.',
          tkpScore: 4,
          optionAnalysis:
            'Skor 4: Berhasil menghindari penandatanganan petisi dengan cara halus, meski kurang tegas menyatakan komitmen kebangsaan ASN.',
        },
        {
          key: 'D',
          text: 'Merebut mikrofon panitia dan memarahi seluruh peserta pertemuan karena dianggap melakukan makar terhadap negara.',
          tkpScore: 2,
          optionAnalysis:
            'Skor 2: Tindakan emosional dan konfrontatif yang membahayakan keselamatan diri serta tidak sesuai prosedur pelaporan.',
        },
        {
          key: 'E',
          text: 'Menandatangani petisi dengan menggunakan tanda tangan dan nama yang disamarkan agar tidak dapat dilacak oleh instansi.',
          tkpScore: 3,
          optionAnalysis:
            'Skor 3: Tidak autentik dan tetap terlihat memberikan legitimasi jumlah peserta dalam pertemuan anti-Pancasila.',
        },
      ],
      explanation: {
        fundamentalApproach:
          'Loyalitas ASN kepada Pancasila, UUD 1945, dan NKRI bersifat mutlak dan berada di atas ikatan kekerabatan maupun organisasi mana pun, yang diwujudkan melalui penolakan santun namun tegas.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TKP-06-01',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Apa 3 pilar utama tindakan ASN saat mendeteksi indikasi radikalisme di lingkungan kerja?',
      back: 'Deteksi dini & amankan bukti objektif, lakukan edukasi/counter-narrative santun berbasis konstitusi, dan laporkan berjenjang sesuai prosedur tanpa main hakim sendiri.',
      memoryHook: 'Amankan Bukti -> Edukasi Santun -> Lapor Berjenjang.',
    },
    {
      id: 'FC-TKP-06-02',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Bagaimana respons Skor 5 saat rekan menyebarkan pesan provokatif bernuansa SARA di grup kantor?',
      back: 'Mengingatkan secara santun untuk menghentikan penyebaran, meluruskan fakta secara objektif di grup, dan melaporkan kepada pimpinan unit.',
      memoryHook: 'Hentikan -> Luruskan Fakta -> Lapor Pimpinan.',
    },
    {
      id: 'FC-TKP-06-03',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Apa tindakan wajib jika menemukan selebaran atau buku berideologi ekstremis anti-Pancasila di kantor?',
      back: 'Mengamankannya sebagai barang bukti tanpa disebarkan kepada pegawai lain, lalu segera melapor secara berjenjang kepada pimpinan.',
      memoryHook: 'Jangan Bakar, Jangan Sebar—Amankan & Lapor!',
    },
    {
      id: 'FC-TKP-06-04',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Bagaimana menyikapi ajakan mengikuti kajian tertutup yang mempertanyakan keabsahan Pancasila?',
      back: 'Menolak secara santun namun tegas dengan menegaskan kesetiaan pada Pancasila dan NKRI, lalu melaporkan indikasi perekrutan tersebut ke pimpinan.',
      memoryHook: 'Tolak Tegas Berbasis Pancasila + Lapor Deteksi Dini.',
    },
    {
      id: 'FC-TKP-06-05',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Apa langkah tepat melihat rekan baru tidak menghormati bendera Merah Putih saat upacara berlangsung?',
      back: 'Menjaga kekhidmatan upacara, mengklarifikasi secara pribadi dan santun setelah selesai, mengingatkan kewajiban ASN, dan melapor untuk pembinaan.',
      memoryHook: 'Jaga Khidmat Upacara -> Klarifikasi Privat -> Lapor Pembinaan.',
    },
    {
      id: 'FC-TKP-06-06',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Bagaimana menangani rekan ASN yang mengunggah ujaran kebencian SARA di media sosial publik?',
      back: 'Dokumentasikan tangkapan layar sebagai bukti, ingatkan etika bermedia sosial ASN secara pribadi, dan laporkan ke atasan/tim kode etik.',
      memoryHook: 'Screenshot Bukti -> Ingatkan -> Lapor Kode Etik.',
    },
    {
      id: 'FC-TKP-06-07',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Bagaimana sikap ASN pelayanan publik menghadapi warga yang menghasut antipemerintah di ruang tunggu?',
      back: 'Tetap tenang, ajak ke meja layanan untuk dijelaskan dasar hukum dan manfaat layanan secara ramah, serta siagakan petugas keamanan bila perlu.',
      memoryHook: 'Tenang, Pisahkan dari Kerumunan, Edukasi & Siaga.',
    },
    {
      id: 'FC-TKP-06-08',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Apa sikap ASN terhadap penggalangan dana kemanusiaan di kantor dari lembaga tak berizin yang terindikasi ekstremis?',
      back: 'Menolak berdonasi, mengarahkan penyaluran ke lembaga resmi berizin pemerintah, dan melaporkan penggalangan dana ilegal itu kepada pimpinan.',
      memoryHook: 'Tolak Lembaga Ilegal -> Arahkan ke Lembaga Resmi -> Lapor.',
    },
    {
      id: 'FC-TKP-06-09',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Bagaimana menyeleksi narasumber kegiatan keagamaan kantor agar terhindar dari paham intoleran?',
      back: 'Mengacu pada pedoman moderasi beragama instansi dan memilih narasumber kredibel yang menyejukkan serta memperkuat persatuan bangsa.',
      memoryHook: 'Seleksi Narasumber Moderat & Perekat Bangsa.',
    },
    {
      id: 'FC-TKP-06-10',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Bagaimana merespons permintaan rekan kerja yang menolak satu tim dengan pegawai berbeda agama/suku?',
      back: 'Menolak segregasi secara santun berlandaskan kompetensi dan Bhinneka Tunggal Ika, serta membimbingnya berkolaborasi secara profesional.',
      memoryHook: 'Anti-Segregasi SARA + Bimbing Kolaborasi Inklusif.',
    },
    {
      id: 'FC-TKP-06-11',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Apa tindakan aman jika tidak sengaja dimasukkan ke dalam grup percakapan jaringan ekstremis?',
      back: 'Dokumentasikan identitas grup/pesan kunci sebagai bahan laporan, segera keluar dari grup, dan laporkan kepada otoritas/pimpinan berwenang.',
      memoryHook: 'Catat Bukti -> Keluar Segera -> Lapor Otoritas.',
    },
    {
      id: 'FC-TKP-06-12',
      moduleId: 'TKP-06',
      category: 'TKP',
      front: 'Bagaimana sikap yang benar terhadap rekan kerja yang baru selesai mengikuti program pembinaan deradikalisasi?',
      back: 'Menyambutnya secara profesional tanpa stigma berlebihan agar reintegrasi berhasil, sembari tetap menjaga kewaspadaan wajar.',
      memoryHook: 'Reintegrasi Tanpa Stigma + Kewaspadaan Proporsional.',
    },
  ],
};
