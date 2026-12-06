export interface WorkedExampleItem { pattern?: string; question: string; options: string[]; answer: string; explanation: string; }
export const WORKED_EXAMPLES: Record<string, Record<number, WorkedExampleItem[]>> = {
  "TWK-01": {
    "0": [
      {
        "question": "Deklarasi Djuanda tanggal 13 Desember 1957 menegaskan bahwa laut di antara pulau-pulau Indonesia bukan pemisah, melainkan penghubung wilayah. Keputusan pemerintah saat itu bertujuan untuk ....",
        "options": [
          "A. memperluas batas zona ekonomi eksklusif sejauh tiga ratus mil laut",
          "B. menyatukan wilayah darat dan laut Indonesia menjadi satu kesatuan utuh",
          "C. membatalkan seluruh perjanjian dagang maritim dengan negara tetangga",
          "D. menutup seluruh perairan Indonesia dari pelayaran kapal dagang asing",
          "E. menghapus kewenangan pengawasan bea cukai di pelabuhan perbatasan"
        ],
        "answer": "B",
        "explanation": "**Deklarasi Djuanda 1957** mengubah aturan kolonial lama sehingga perairan di antara pulau-pulau Indonesia menjadi bagian sah dari wilayah NKRI, bukan laut bebas."
      },
      {
        "question": "Perjuangan diplomasi Indonesia agar konsep negara kepulauan diakui secara resmi oleh dunia internasional akhirnya membuahkan hasil melalui ....",
        "options": [
          "A. penandatanganan Konvensi Hukum Laut PBB tahun 1982",
          "B. pengesahan Piagam Perserikatan Bangsa-Bangsa tahun 1945",
          "C. kesepakatan batas wilayah laut bersama Australia tahun 1971",
          "D. pembentukan organisasi negara-negara Asia Tenggara tahun 1967",
          "E. penyelenggaraan Konferensi Asia Afrika di Bandung tahun 1955"
        ],
        "answer": "A",
        "explanation": "Konsep negara kepulauan Indonesia diakui secara internasional dalam **UNCLOS 1982** (Konvensi Hukum Laut PBB) dan kemudian diratifikasi melalui **UU No. 17 Tahun 1985**."
      }
    ],
    "1": [
      {
        "pattern": "Ernest Renan",
        "question": "Masyarakat Indonesia berasal dari ratusan suku, bahasa, dan agama yang berbeda, tetapi tetap sepakat hidup dalam satu negara karena pengalaman sejarah perjuangan yang sama. Pandangan kebangsaan ini sejalan dengan pemikiran ....",
        "options": [
          "A. Rudolf Kjellen tentang negara sebagai makhluk hidup",
          "B. Friedrich Ratzel tentang kebutuhan ruang hidup negara",
          "C. Otto Bauer tentang kesamaan watak akibat satu keturunan",
          "D. Ernest Renan tentang kehendak bersama untuk bersatu",
          "E. Hans Kohn tentang ikatan darah dan tradisi leluhur"
        ],
        "answer": "D",
        "explanation": "Menurut **Ernest Renan**, syarat utama terbentuknya bangsa bukanlah kesamaan suku atau bahasa, melainkan **kehendak untuk bersatu** karena rasa senasib sepenanggungan."
      },
      {
        "pattern": "Otto Bauer",
        "question": "Menurut Otto Bauer, kesatuan karakter atau watak yang dimiliki oleh suatu bangsa terbentuk dari ....",
        "options": [
          "A. pengalaman nasib yang dijalani bersama dalam sejarah",
          "B. tingkat kemajuan teknologi industri di dalam negeri",
          "C. jumlah penduduk usia produktif yang tinggal di kota",
          "D. kesamaan warna kulit dan ciri fisik masyarakatnya",
          "E. luas wilayah geografis yang dikuasai oleh pemerintah"
        ],
        "answer": "A",
        "explanation": "**Otto Bauer** menjelaskan bahwa bangsa adalah kelompok manusia yang memiliki **kesatuan karakter** yang tumbuh dari persamaan pengalaman nasib bersama."
      },
      {
        "pattern": "Benedict Anderson",
        "question": "Warga di Aceh dan warga di Papua mungkin tidak pernah saling bertemu secara langsung, tetapi keduanya merasa sebagai saudara sebangsa Indonesia. Kondisi ini sesuai dengan konsep bangsa menurut ....",
        "options": [
          "A. Hans Kohn tentang nasionalisme berbasis kontrak sosial",
          "B. Ernest Renan tentang kesepakatan hukum harian",
          "C. Karl Haushofer tentang pembagian wilayah kekuasaan",
          "D. Benedict Anderson tentang komunitas yang dibayangkan",
          "E. Otto Bauer tentang kesatuan tempat tinggal tetap"
        ],
        "answer": "D",
        "explanation": "**Benedict Anderson** menyebut bangsa sebagai **komunitas terbayang** (*imagined communities*), karena setiap anggotanya merasakan persaudaraan meski tidak saling kenal secara langsung."
      },
      {
        "pattern": "Hans Kohn",
        "question": "Perbedaan utama antara nasionalisme Barat dan nasionalisme Timur menurut pemikiran Hans Kohn terletak pada ....",
        "options": [
          "A. nasionalisme Barat bertumpu pada hukum, sedangkan Timur pada perlawanan",
          "B. nasionalisme Barat bersifat tertutup, sedangkan Timur bersifat terbuka",
          "C. nasionalisme Barat mengutamakan agama, sedangkan Timur mengutamakan ras",
          "D. nasionalisme Barat menolak demokrasi, sedangkan Timur menolak budaya",
          "E. nasionalisme Barat lahir dari penjajahan, sedangkan Timur dari perdagangan"
        ],
        "answer": "A",
        "explanation": "Menurut **Hans Kohn**, nasionalisme Barat berdasar pada **hukum dan kewarganegaraan**, sedangkan nasionalisme Timur tumbuh dari **ikatan budaya dan perlawanan terhadap penjajahan**."
      },
      {
        "pattern": "Patriotisme vs Chauvinisme",
        "question": "Seorang atlet nasional tetap menghormati lagu kebangsaan negara lawan setelah bertanding dan tidak merendahkan kemampuan peserta dari negara lain. Sikap atlet tersebut menunjukkan ....",
        "options": [
          "A. kosmopolitanisme yang melupakan identitas asal",
          "B. separatisme yang ingin memisahkan diri dari negara",
          "C. patriotisme yang menghargai martabat bangsa lain",
          "D. chauvinisme yang mengunggulkan negara sendiri",
          "E. etnosentrisme yang membanggakan suku asalnya"
        ],
        "answer": "C",
        "explanation": "**Patriotisme** adalah cinta tanah air yang sehat dan tetap menghormati bangsa lain, sedangkan **chauvinisme** adalah rasa bangga berlebihan yang merendahkan bangsa lain."
      }
    ],
    "2": [
      {
        "question": "Pesatnya perkembangan teknologi kecerdasan buatan dan tingginya jumlah penduduk usia produktif menuntut Indonesia meningkatkan keterampilan tenaga kerja agar mampu bersaing. Dalam konsep Astagrata Lemhannas, kondisi ini termasuk kategori ....",
        "options": [
          "A. sabotase karena merusak fasilitas umum negara",
          "B. ancaman karena bertujuan mengganti dasar negara",
          "C. gangguan karena berasal dari serangan militer asing",
          "D. tantangan karena menuntut kemampuan baru untuk maju",
          "E. hambatan karena dipicu oleh konflik antardaerah"
        ],
        "answer": "D",
        "explanation": "**Tantangan** adalah keadaan baru yang menguji kemampuan bangsa untuk berkembang, seperti perubahan teknologi dan **bonus demografi**."
      },
      {
        "question": "Dalam konsep Ketahanan Nasional, unsur Pancagatra disebut bersifat dinamis atau mudah berubah dibandingkan Trigatra karena ....",
        "options": [
          "A. ditentukan oleh luas wilayah laut dan jumlah pulau",
          "B. bergantung sepenuhnya pada kondisi cuaca dan iklim tropis",
          "C. berkaitan langsung dengan kehidupan sosial dan kebijakan manusia",
          "D. dipengaruhi oleh letak garis lintang dan garis bujur",
          "E. bersumber dari cadangan mineral yang tersimpan di bumi"
        ],
        "answer": "C",
        "explanation": "**Pancagatra** (Ideologi, Politik, Ekonomi, Sosial Budaya, Pertahanan Keamanan) adalah unsur sosial buatan manusia sehingga mudah berubah, berbeda dengan **Trigatra** yang bersifat alamiah."
      }
    ],
    "3": [
      {
        "pattern": "Satu Kesatuan Politik",
        "question": "Seluruh wilayah Indonesia dari Sabang sampai Merauke tunduk pada satu hukum dasar nasional yang sama, yaitu UUD 1945. Hal ini merupakan wujud Wawasan Nusantara sebagai satu kesatuan ....",
        "options": [
          "A. politik yang menyatukan hukum dan kedaulatan bangsa",
          "B. geografis yang membagi wilayah menurut zona waktu",
          "C. sosial budaya yang melestarikan kesenian daerah setempat",
          "D. pertahanan yang mengerahkan seluruh warga saat darurat",
          "E. ekonomi yang mengatur pemerataan harga kebutuhan pokok"
        ],
        "answer": "A",
        "explanation": "Satu **kesatuan politik** berarti seluruh wilayah nusantara merupakan satu kesatuan hukum, ideologi Pancasila, dan kedaulatan nasional."
      },
      {
        "pattern": "Satu Kesatuan Ekonomi",
        "question": "Pemerintah menerapkan kebijakan Bahan Bakar Minyak (BBM) Satu Harga agar masyarakat di pedalaman Papua dan Kalimantan menikmati harga yang sama dengan di Pulau Jawa. Kebijakan ini mewujudkan Wawasan Nusantara di bidang ....",
        "options": [
          "A. politik melalui penyeragaman struktur pemerintah desa",
          "B. pertahanan melalui penambahan pos penjagaan perbatasan",
          "C. ekonomi melalui pemerataan hasil pembangunan nasional",
          "D. sosial budaya melalui pertukaran pelajar antarpulau",
          "E. hukum melalui penyederhanaan aturan perizinan usaha"
        ],
        "answer": "C",
        "explanation": "Pemerataan harga dan pembangunan antardaerah merupakan penerapan **satu kesatuan ekonomi** sesuai amanat **Pasal 33 UUD 1945**."
      },
      {
        "pattern": "Satu Kesatuan Sosial Budaya",
        "question": "Pemerintah daerah mewajibkan pelajaran bahasa daerah di sekolah sekaligus membiasakan penggunaan Bahasa Indonesia yang baik di ruang publik. Langkah ini mencerminkan Wawasan Nusantara sebagai satu kesatuan ....",
        "options": [
          "A. keamanan yang menertibkan penggunaan media sosial warga",
          "B. pertahanan yang menyiapkan warga menghadapi ancaman asing",
          "C. politik yang membatasi masuknya budaya dari luar negeri",
          "D. sosial budaya yang merawat keragaman tanpa memecah persatuan",
          "E. ekonomi yang mendorong pertumbuhan industri kreatif lokal"
        ],
        "answer": "D",
        "explanation": "Melestarikan bahasa dan budaya daerah sambil menjunjung **Bahasa Indonesia** sebagai pemersatu adalah wujud **satu kesatuan sosial budaya**."
      },
      {
        "pattern": "Satu Kesatuan Pertahanan & Keamanan",
        "question": "Ketika terjadi gangguan keamanan di salah satu pulau terluar Indonesia, pasukan TNI dari berbagai daerah segera dikerahkan untuk membantu. Tindakan ini sesuai dengan prinsip Wawasan Nusantara di bidang ....",
        "options": [
          "A. politik karena pemerintah daerah belum memiliki peraturan sendiri",
          "B. hukum karena wilayah perbatasan diatur langsung oleh mahkamah",
          "C. pertahanan dan keamanan karena ancaman daerah adalah ancaman bangsa",
          "D. ekonomi karena pulau terluar memiliki cadangan sumber daya besar",
          "E. sosial budaya karena warga perbatasan membutuhkan bantuan logistik"
        ],
        "answer": "C",
        "explanation": "Dalam **satu kesatuan pertahanan dan keamanan**, ancaman terhadap satu pulau atau daerah pada hakikatnya adalah ancaman terhadap seluruh bangsa Indonesia."
      }
    ],
    "4": [
      {
        "pattern": "Sumpah Pemuda (28 Oktober 1928)",
        "question": "Perubahan penting dalam perjuangan kemerdekaan setelah Kongres Pemuda II tanggal 28 Oktober 1928 adalah ....",
        "options": [
          "A. dimulainya perundingan batas wilayah laut dengan pemerintah Belanda",
          "B. berdirinya badan penyelidik persiapan kemerdekaan bentukan Jepang",
          "C. dibentuknya tentara keamanan rakyat di seluruh wilayah provinsi",
          "D. disahkannya undang-undang dasar sementara negara serikat",
          "E. meleburnya gerakan pemuda kedaerahan ke dalam persatuan nasional"
        ],
        "answer": "E",
        "explanation": "**Sumpah Pemuda 1928** menyatukan organisasi pemuda yang sebelumnya bersifat kedaerahan (*Jong Java*, *Jong Sumatranen Bond*, dll.) ke dalam satu kesadaran nasional Indonesia."
      },
      {
        "pattern": "UU No. 12 Tahun 2006 tentang Kewarganegaraan RI",
        "question": "Seorang anak hasil perkawinan campuran yang memiliki kewarganegaraan ganda terbatas wajib menyatakan memilih salah satu kewarganegaraannya paling lambat pada usia ....",
        "options": [
          "A. tiga puluh tahun atau setelah bekerja tetap di dalam negeri",
          "B. tujuh belas tahun atau tepat saat memperoleh kartu tanda penduduk",
          "C. dua puluh satu tahun atau tiga tahun setelah usia delapan belas tahun",
          "D. lima belas tahun atau dengan persetujuan tertulis dari pengadilan",
          "E. dua puluh lima tahun atau setelah menyelesaikan pendidikan tinggi"
        ],
        "answer": "C",
        "explanation": "Berdasarkan **Pasal 6 UU No. 12 Tahun 2006**, anak berkewarganegaraan ganda terbatas wajib memilih pada usia 18 tahun atau sudah kawin, dengan batas maksimal **usia 21 tahun**."
      },
      {
        "pattern": "UU No. 5 Tahun 2017 tentang Pemajuan Kebudayaan",
        "question": "Berdasarkan UU No. 5 Tahun 2017 tentang Pemajuan Kebudayaan, empat langkah strategis yang dilakukan pemerintah untuk memajukan kebudayaan nasional adalah ....",
        "options": [
          "A. penelitian, pendanaan, pemasaran, dan ekspor barang",
          "B. pendaftaran, sertifikasi, penarikan pajak, dan penyitaan",
          "C. pencatatan, pelarangan, pemusnahan, dan penggantian",
          "D. pengawasan, pembatasan, perizinan, dan penertiban",
          "E. pelindungan, pengembangan, pemanfaatan, dan pembinaan"
        ],
        "answer": "E",
        "explanation": "**UU No. 5 Tahun 2017** menetapkan empat langkah pemajuan kebudayaan, yaitu **Pelindungan, Pengembangan, Pemanfaatan, dan Pembinaan**."
      },
      {
        "pattern": "Wawasan Nusantara & Kedaulatan Wilayah (Pasal 25A UUD 1945 & UU No. 43/2008)",
        "question": "Batas wilayah laut Indonesia tempat negara memiliki hak berdaulat untuk mengelola dan memanfaatkan sumber daya ikan serta kekayaan alam di air diukur sejauh ....",
        "options": [
          "A. dua belas mil laut dari garis pangkal sebagai batas laut teritorial penuh",
          "B. tiga ratus lima puluh mil laut sebagai batas pengawasan imigrasi",
          "C. dua ratus mil laut dari garis pangkal kepulauan sebagai Zona Ekonomi Eksklusif",
          "D. tiga mil laut dari setiap pulau sesuai aturan kolonial sebelum kemerdekaan",
          "E. dua puluh empat mil laut dari garis pantai sebagai zona tambahan bea cukai"
        ],
        "answer": "C",
        "explanation": "**Zona Ekonomi Eksklusif (ZEE)** diukur hingga **200 mil laut** dari garis pangkal kepulauan, tempat Indonesia berhak memanfaatkan sumber daya alam di perairannya."
      },
      {
        "pattern": "UU No. 24 Tahun 2009 tentang Identitas & Simbol Pemersatu Bangsa",
        "question": "Sesuai ketentuan UU No. 24 Tahun 2009, penggunaan Bahasa Indonesia bersifat wajib dalam dokumen atau kegiatan berikut, kecuali ....",
        "options": [
          "A. nama bangunan atau gedung yang didirikan oleh warga Indonesia",
          "B. percakapan sehari-hari antarwarga di lingkungan keluarga daerah",
          "C. perjanjian resmi yang melibatkan lembaga pemerintah Indonesia",
          "D. naskah peraturan perundang-undangan dan dokumen resmi negara",
          "E. rambu umum, penunjuk jalan, dan fasilitas publik di seluruh wilayah"
        ],
        "answer": "B",
        "explanation": "**UU No. 24 Tahun 2009** mewajibkan Bahasa Indonesia dalam dokumen resmi negara, peraturan, perjanjian, dan fasilitas umum, sementara bahasa daerah tetap dihormati dalam pergaulan sehari-hari."
      }
    ],
    "5": [
      {
        "pattern": "UU No. 24 Tahun 2009",
        "question": "Saat mengibarkan bendera Merah Putih setengah tiang sebagai tanda berkabung nasional, tata cara yang benar menurut UU No. 24 Tahun 2009 adalah ....",
        "options": [
          "A. dinaikkan hingga puncak tiang terlebih dahulu lalu diturunkan ke tengah",
          "B. dinaikkan langsung dari bawah hingga berhenti tepat di tengah tiang",
          "C. dinaikkan seperempat tiang lalu dibiarkan hingga waktu penurunan tiba",
          "D. dikibarkan terbalik terlebih dahulu sebelum diposisikan di tengah tiang",
          "E. diturunkan langsung dari puncak tiang tanpa menyentuh ujung atas"
        ],
        "answer": "A",
        "explanation": "Menurut **UU No. 24 Tahun 2009**, bendera setengah tiang wajib **dinaikkan hingga puncak tiang dulu** baru diturunkan ke tengah, dan saat diturunkan harus dinaikkan ke puncak dulu."
      },
      {
        "pattern": "UU No. 3 Tahun 2002",
        "question": "Dalam UU No. 3 Tahun 2002 tentang Pertahanan Negara, pihak yang ditetapkan sebagai Komponen Utama dalam menghadapi ancaman militer adalah ....",
        "options": [
          "A. Badan Nasional Penanggulangan Bencana di tingkat pusat",
          "B. Satuan Polisi Pamong Praja yang bertugas di pemerintah daerah",
          "C. Kepolisian Negara Republik Indonesia di seluruh daerah",
          "D. Resimen Mahasiswa yang dibentuk di lingkungan perguruan tinggi",
          "E. Tentara Nasional Indonesia yang terdiri dari tiga matra"
        ],
        "answer": "E",
        "explanation": "**UU No. 3 Tahun 2002** menetapkan **TNI** (AD, AL, AU) sebagai **Komponen Utama** pertahanan negara, sedangkan Polri bertugas menjaga keamanan dan ketertiban masyarakat."
      },
      {
        "pattern": "UU No. 23 Tahun 2019",
        "question": "Ketentuan keikutsertaan warga negara sipil dalam Komponen Cadangan (Komcad) menurut UU No. 23 Tahun 2019 adalah ....",
        "options": [
          "A. dilakukan tanpa seleksi kesehatan maupun pelatihan dasar kemiliteran",
          "B. bersifat sukarela bagi warga usia delapan belas sampai tiga puluh lima tahun",
          "C. bersifat wajib militer bagi seluruh lulusan perguruan tinggi negeri",
          "D. berlaku otomatis bagi setiap pegawai swasta yang bekerja di ibu kota",
          "E. dapat dikerahkan langsung oleh kepala daerah tanpa persetujuan pusat"
        ],
        "answer": "B",
        "explanation": "Menurut **UU No. 23 Tahun 2019**, pendaftaran **Komcad bersifat sukarela** bagi warga berusia **18–35 tahun** yang lulus seleksi dan mengikuti pelatihan dasar militer selama 3 bulan."
      },
      {
        "pattern": "UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001",
        "question": "Seorang pegawai negeri menerima bingkisan bernilai tinggi dari rekanan kerja tanpa kesepakatan sebelumnya. Agar tidak dipidana sebagai penerima suap, pegawai tersebut wajib melapor ke KPK paling lambat ....",
        "options": [
          "A. tujuh hari kalender sejak bingkisan dibuka di kantor",
          "B. empat belas hari kerja setelah diperiksa oleh atasan",
          "C. enam puluh hari kerja setelah tahun anggaran berakhir",
          "D. tiga puluh hari kerja sejak tanggal penerimaan bingkisan",
          "E. sembilan puluh hari kalender sejak laporan pajak diserahkan"
        ],
        "answer": "D",
        "explanation": "Berdasarkan **Pasal 12C UU Tipikor**, ancaman pidana gratifikasi gugur jika penerima melapor secara resmi ke KPK paling lambat **30 hari kerja** sejak diterima."
      },
      {
        "pattern": "UU No. 23 Tahun 2014",
        "question": "Menurut UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, urusan berikut yang menjadi kewenangan mutlak pemerintah pusat (urusan absolut) adalah ....",
        "options": [
          "A. pendidikan dasar, kesehatan masyarakat, pekerjaan umum, dan perumahan",
          "B. politik luar negeri, pertahanan, keamanan, yustisi, moneter, dan agama",
          "C. ketenteraman umum, perlindungan masyarakat, dan bantuan sosial daerah",
          "D. tenaga kerja, pemberdayaan perempuan, pangan, dan lingkungan hidup",
          "E. kelautan, pariwisata, pertanian, kehutanan, dan perdagangan lokal"
        ],
        "answer": "B",
        "explanation": "Enam **urusan absolut** pemerintah pusat (**PO-PER-KA-YUS-MON-A**) meliputi **Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter/fiskal, dan Agama**. Pendidikan dan kesehatan masuk urusan konkuren."
      },
      {
        "pattern": "UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022",
        "question": "Apabila isi sebuah Peraturan Daerah Provinsi bertentangan dengan Peraturan Presiden yang masih berlaku, aturan yang harus dimenangkan menurut hierarki perundang-undangan adalah ....",
        "options": [
          "A. Peraturan Daerah karena disusun langsung bersama perwakilan rakyat daerah",
          "B. peraturan yang diusulkan lebih dulu oleh kementerian terkait",
          "C. kedua peraturan dibatalkan otomatis tanpa melalui pengujian hukum",
          "D. peraturan yang tanggal pengesahannya lebih baru di lembaran negara",
          "E. Peraturan Presiden karena kedudukannya lebih tinggi dari Peraturan Daerah"
        ],
        "answer": "E",
        "explanation": "Dalam **Pasal 7 ayat (1) UU No. 12 Tahun 2011**, **Peraturan Presiden (Perpres)** berada satu tingkat di atas **Perda Provinsi**, sehingga peraturan yang lebih tinggi mengalahkan yang lebih rendah."
      }
    ]
  },
  "TWK-02": {
    "0": [
      {
        "question": "Seorang pegawai menyelesaikan seluruh laporan keuangannya sendiri tanpa membebankan tugasnya kepada rekan kerja dan hidup wajar sesuai penghasilan resminya. Perilaku tersebut mencerminkan nilai integritas KPK kelompok ....",
        "options": [
          "A. nilai sikap melalui tindakan berani dan peduli",
          "B. etos kerja melalui sikap mandiri dan sederhana",
          "C. pelayanan publik melalui keramahan kepada warga",
          "D. nilai inti melalui sikap jujur dan tepat waktu",
          "E. kolaborasi melalui pembagian tugas antarbagian"
        ],
        "answer": "B",
        "explanation": "Klaster **Etos Kerja** dalam 9 Nilai KPK terdiri atas **Mandiri, Kerja Keras, dan Sederhana**."
      },
      {
        "question": "Ketika sistem antrean manual di kantor pelayanan mengalami gangguan, seorang ASN segera mengusulkan penggunaan formulir pendaftaran daring sederhana agar warga tidak menunggu lama. Sikap ini mencerminkan nilai dasar ASN BerAKHLAK yaitu ....",
        "options": [
          "A. loyal karena menjaga kerahasiaan data internal instansi pemerintah",
          "B. akuntabel karena mencatat seluruh penggunaan barang milik negara",
          "C. adaptif karena cepat menyesuaikan diri dan berinovasi menghadapi masalah",
          "D. kompeten karena mengikuti pelatihan teknis di luar jam kerja",
          "E. harmonis karena menghargai perbedaan latar belakang pengunjung"
        ],
        "answer": "C",
        "explanation": "**Adaptif** berarti cepat menyesuaikan diri menghadapi perubahan dan terus berinovasi untuk menyelesaikan hambatan pelayanan."
      }
    ],
    "1": [
      {
        "pattern": "Dasar Hukum (UU 31/1999 jo UU 20/2001)",
        "question": "Dalam UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001, ketentuan mengenai tindak pidana gratifikasi dan tata cara pelaporannya diatur secara khusus pada ....",
        "options": [
          "A. Pasal 12 huruf i tentang benturan kepentingan dalam pengadaan barang",
          "B. Pasal 12B dan Pasal 12C tentang penerimaan hadiah pegawai negeri",
          "C. Pasal 2 dan Pasal 3 tentang perbuatan yang merugikan keuangan negara",
          "D. Pasal 8 dan Pasal 9 tentang penggelapan uang dan pemalsuan buku",
          "E. Pasal 12 huruf e tentang penyalahgunaan kekuasaan untuk memaksa"
        ],
        "answer": "B",
        "explanation": "Delik **gratifikasi** beserta kewajiban pelaporannya dalam 30 hari kerja diatur secara khusus dalam **Pasal 12B dan Pasal 12C** UU Tipikor."
      },
      {
        "pattern": "Inisiatif Pemberian",
        "question": "Perbedaan mencolok antara tindak pidana gratifikasi dan pemerasan jabatan dilihat dari pihak yang berinisiatif adalah ....",
        "options": [
          "A. gratifikasi berasal dari inisiatif pemberi, sedangkan pemerasan dipaksa pejabat",
          "B. gratifikasi diminta secara tertulis, sedangkan pemerasan dilakukan secara lisan",
          "C. gratifikasi hanya berupa uang tunai, sedangkan pemerasan berupa fasilitas",
          "D. gratifikasi dilakukan antarpejabat, sedangkan pemerasan melibatkan pihak swasta",
          "E. gratifikasi terjadi sebelum urusan selesai, sedangkan pemerasan sesudahnya"
        ],
        "answer": "A",
        "explanation": "Pada **gratifikasi**, inisiatif pemberian murni datang dari pihak ketiga, sedangkan pada **pemerasan**, pejabatlah yang aktif memaksa atau mengancam agar diberi sesuatu."
      },
      {
        "pattern": "Kesepakatan Awal (Meeting of Minds / Quid Pro Quo)",
        "question": "Seorang kontraktor menjanjikan komisi lima persen kepada pejabat dinas sebelum pengumuman pemenang lelang agar perusahaannya diloloskan. Perbuatan ini dikategorikan sebagai penyuapan karena ....",
        "options": [
          "A. diberikan setelah seluruh proyek pembangunan selesai diaudit oleh negara",
          "B. dilakukan tanpa sepengetahuan panitia pengadaan barang dan jasa instansi",
          "C. nilainya melebihi batas maksimal hadiah pernikahan yang diatur pemerintah",
          "D. diserahkan dalam bentuk transfer rekening bank bukan uang tunai langsung",
          "E. terdapat kesepakatan tukar-menukar kepentingan sejak awal sebelum keputusan"
        ],
        "answer": "E",
        "explanation": "Ciri utama **suap** adalah adanya **kesepakatan awal** (*quid pro quo*) antara pemberi dan penerima untuk memengaruhi kewajiban jabatan."
      },
      {
        "pattern": "Status Pidana bagi Pemberi",
        "question": "Dalam kasus pemerasan jabatan di mana seorang warga terpaksa menyerahkan sejumlah uang karena diancam berkas izinnya akan dipersulit oleh oknum pejabat, status hukum warga tersebut adalah ....",
        "options": [
          "A. pelaku suap aktif yang dijatuhi hukuman sama dengan oknum pejabat",
          "B. turut serta melakukan tindak pidana korupsi karena menyerahkan uang",
          "C. penerima gratifikasi ilegal yang wajib mengganti kerugian keuangan daerah",
          "D. korban kejahatan pemerasan sehingga tidak dikenai sanksi pidana",
          "E. saksi ahli yang dibebaskan dari kewajiban memberikan keterangan di sidang"
        ],
        "answer": "D",
        "explanation": "Pada delik **pemerasan** (Pasal 12 huruf e), pihak yang menyerahkan uang karena dipaksa atau diancam berstatus sebagai **korban** dan tidak dipidana."
      },
      {
        "pattern": "Peluang Pengguguran Pidana",
        "question": "Seorang pejabat tertangkap tangan menerima uang suap untuk meloloskan izin usaha, lalu keesokan harinya ia mengembalikan seluruh uang tersebut kepada pemberi. Dampak hukum pengembalian itu adalah ....",
        "options": [
          "A. perkara diubah menjadi pelanggaran disiplin ringan oleh inspektorat",
          "B. proses pidana tetap berjalan karena delik suap tidak bisa gugur",
          "C. ancaman hukuman langsung dihapus selama belum melewati tiga puluh hari",
          "D. pidana hanya dijatuhkan kepada pihak swasta yang memberikan uang suap",
          "E. pejabat dibebaskan dari tuntutan asalkan membuat surat pernyataan maaf"
        ],
        "answer": "B",
        "explanation": "Berbeda dengan gratifikasi yang dilaporkan dalam 30 hari kerja, **tindak pidana suap tidak dapat gugur** meskipun uang suap dikembalikan."
      }
    ],
    "2": [
      {
        "question": "Pada masa awal Orde Baru tahun 1967, pemerintah membentuk Tim Pemberantasan Korupsi (TPK) yang dipimpin oleh Jaksa Agung Sugih Arto. Namun, kinerja lembaga ini kurang efektif karena ....",
        "options": [
          "A. dibubarkan oleh mahkamah konstitusi setelah baru bekerja satu bulan",
          "B. belum adanya undang-undang pidana yang mengatur kejahatan korupsi",
          "C. hanya berwenang memeriksa pelanggaran administrasi di tingkat desa",
          "D. seluruh anggotanya berasal dari kalangan pengusaha swasta asing",
          "E. tidak memiliki kewenangan penyidikan penuh dan terhambat pengaruh politik"
        ],
        "answer": "E",
        "explanation": "Lembaga pemberantasan korupsi sebelum era reformasi seperti **TPK 1967** dan **Opstib** kurang efektif karena tidak independen dan terbatas kewenangan penyidikannya."
      },
      {
        "question": "Landasan hukum utama era Reformasi yang mengamanatkan penyelenggaraan negara yang bersih dan bebas dari korupsi, kolusi, dan nepotisme (KKN) adalah ....",
        "options": [
          "A. Keputusan Presiden Nomor 52 Tahun 1995 tentang reklamasi wilayah pantai",
          "B. Ketetapan MPR Nomor XI/MPR/1998 yang melahirkan UU Tipikor dan KPK",
          "C. Peraturan Pemerintah Pengganti Undang-Undang Nomor 24 Tahun 1960",
          "D. Undang-Undang Nomor 5 Tahun 1974 tentang pokok pemerintahan di daerah",
          "E. Ketetapan MPRS Nomor XXV/MPRS/1966 tentang larangan ajaran terlarang"
        ],
        "answer": "B",
        "explanation": "**Tap MPR No. XI/MPR/1998** menjadi tonggak awal reformasi anti-korupsi yang kemudian melahirkan **UU No. 28/1999**, **UU No. 31/1999**, dan **UU No. 30/2002** tentang KPK."
      }
    ],
    "3": [
      {
        "pattern": "Pengadaan Barang/Jasa (Pasal 12 huruf i UU Tipikor)",
        "question": "Seorang ketua panitia lelang mengetahui bahwa salah satu perusahaan peserta pengadaan komputer adalah milik sepupunya. Langkah pencegahan benturan kepentingan yang wajib ia lakukan adalah ....",
        "options": [
          "A. menyerahkan keputusan penilaian hanya kepada anggota panitia lainnya",
          "B. meminta perusahaan sepupunya menurunkan harga penawaran di bawah pasar",
          "C. tetap memimpin proses lelang selama perusahaan sepupunya tidak menang",
          "D. merahasiakan hubungan keluarga tersebut agar proses lelang berjalan cepat",
          "E. melaporkan hubungan keluarga secara tertulis dan mundur dari kepanitiaan"
        ],
        "answer": "E",
        "explanation": "Untuk mencegah **benturan kepentingan** (Pasal 12 huruf i UU Tipikor), pejabat wajib **mendeklarasikannya secara tertulis dan mengundurkan diri** (*recusal*) dari panitia."
      },
      {
        "pattern": "Hadiah Pernikahan / Momen Personal Pejabat",
        "question": "Berdasarkan Peraturan KPK No. 2 Tahun 2019, batas nilai wajar pemberian hadiah pernikahan kepada penyelenggara negara yang tidak wajib dilaporkan sebagai gratifikasi adalah ....",
        "options": [
          "A. paling banyak lima ratus ribu rupiah khusus untuk kerabat dekat",
          "B. tidak ada batasan nominal selama diberikan di luar jam kantor",
          "C. paling banyak sepuluh juta rupiah per pemberi selama satu tahun",
          "D. paling banyak satu juta rupiah per pemberi dalam setiap acara",
          "E. paling banyak lima juta rupiah jika diberikan dalam bentuk barang"
        ],
        "answer": "D",
        "explanation": "Menurut **Peraturan KPK No. 2 Tahun 2019**, hadiah acara personal seperti pernikahan di atas **Rp1.000.000** per pemberi wajib dilaporkan ke UPG atau KPK."
      },
      {
        "pattern": "Pemberian Terkait Kedinasan (Honor/Fasilitas Dobel)",
        "question": "Seorang ASN ditugaskan menjadi narasumber seminar dengan biaya tiket pesawat dan hotel yang sudah dibayar penuh oleh kantornya. Saat di lokasi, panitia swasta kembali memberikan amplop uang pengganti tiket pesawat. Sikap yang benar adalah ....",
        "options": [
          "A. menerima uang tersebut lalu membagikannya kepada seluruh staf di kantor",
          "B. menerima uang tersebut asalkan panitia tidak meminta kuitansi tanda terima",
          "C. menerima uang tersebut sebagai tambahan uang saku selama perjalanan dinas",
          "D. menyimpan uang tersebut untuk mengganti biaya makan di luar jadwal acara",
          "E. menolak uang pengganti tiket tersebut agar tidak terjadi pembiayaan ganda"
        ],
        "answer": "E",
        "explanation": "ASN dilarang menerima **pembiayaan ganda** (*double funding*) atas perjalanan dinas yang sudah ditanggung APBN/APBD."
      },
      {
        "pattern": "Pintu Putar (Revolving Door Post-Public Employment)",
        "question": "Tujuan utama penerapan masa jeda (*cooling-off period*) selama satu hingga dua tahun bagi mantan pejabat pengawas sebelum bekerja di perusahaan swasta yang pernah diawasinya adalah ....",
        "options": [
          "A. memudahkan instansi pemerintah menarik kembali pegawai yang sudah pensiun",
          "B. memberi waktu bagi mantan pejabat untuk menghabiskan dana pensiunnya",
          "C. mencegah kebocoran rahasia negara dan penyalahgunaan pengaruh jabatan lama",
          "D. mengurangi jumlah pelamar kerja pada perusahaan swasta berskala besar",
          "E. membatasi hak warga negara untuk memperoleh pekerjaan baru yang layak"
        ],
        "answer": "C",
        "explanation": "Masa jeda mencegah fenomena **pintu putar** (*revolving door*), yaitu pemanfaatan informasi rahasia atau jaringan regulasi untuk keuntungan perusahaan swasta."
      }
    ],
    "4": [
      {
        "pattern": "UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 (UU Tipikor)",
        "question": "Dalam perkara penerimaan gratifikasi yang nilainya mencapai sepuluh juta rupiah atau lebih, ketentuan pembuktian di pengadilan menurut Pasal 12B UU Tipikor adalah ....",
        "options": [
          "A. terdakwa wajib membuktikan bahwa pemberian tersebut bukan merupakan suap",
          "B. perkara diselesaikan di luar pengadilan melalui denda administrasi kantor",
          "C. jaksa penuntut umum dilarang menghadirkan saksi dari pihak pemberi hadiah",
          "D. pembuktian cukup dilakukan melalui surat keterangan dari atasan langsung",
          "E. hakim langsung membebaskan terdakwa jika uang sudah disita oleh penyidik"
        ],
        "answer": "A",
        "explanation": "Berdasarkan **Pasal 12B ayat (1) huruf a**, gratifikasi bernilai **Rp10.000.000 atau lebih** menggunakan sistem **pembuktian terbalik**, sehingga terdakwa harus membuktikan pemberian itu bukan suap."
      },
      {
        "pattern": "9 Nilai Integritas KPK (3 Klaster: JUMAT BERSEPEDA KK)",
        "question": "Seorang petugas loket pelayanan tetap melayani masyarakat sesuai nomor antrean meskipun ada kerabat dekatnya yang meminta didahulukan. Perilaku petugas ini menunjukkan nilai integritas KPK yaitu ....",
        "options": [
          "A. peduli karena memahami kesibukan kerabat yang datang ke kantor",
          "B. adil karena memberikan hak pelayanan yang sama tanpa pilih kasih",
          "C. sederhana karena tidak menuntut imbalan tambahan dari pengunjung",
          "D. mandiri karena mampu menyelesaikan pekerjaan loket tanpa bantuan rekan",
          "E. kerja keras karena tetap bertugas hingga seluruh antrean habis dilayani"
        ],
        "answer": "B",
        "explanation": "**Adil** berarti tidak memihak dan memberikan hak pelayanan yang sama kepada setiap warga tanpa membedakan kerabat atau orang lain."
      },
      {
        "pattern": "Pembeda Tegas Delik: Suap vs Gratifikasi vs Pemerasan",
        "question": "Jika seorang pengusaha memberikan uang kepada pejabat dengan kesepakatan agar izin usahanya diterbitkan tanpa survei lapangan, sanksi pidana menurut UU Tipikor berlaku bagi ....",
        "options": [
          "A. tidak keduanya apabila izin usaha tersebut belum sempat digunakan",
          "B. pejabat saja karena pengusaha dianggap sebagai korban birokrasi",
          "C. pengusaha saja karena pejabat hanya menjalankan perintah atasan",
          "D. pejabat saja asalkan pengusaha bersedia menjadi saksi di pengadilan",
          "E. pengusaha sebagai pemberi suap dan pejabat sebagai penerima suap"
        ],
        "answer": "E",
        "explanation": "Karena terdapat kesepakatan transaksional di awal, perbuatan ini termasuk **suap**, sehingga **pemberi maupun penerima sama-sama dipidana**."
      },
      {
        "pattern": "UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara (UU ASN)",
        "question": "Salah satu kewajiban utama setiap ASN yang ditegaskan dalam Pasal 24 UU No. 20 Tahun 2023 adalah ....",
        "options": [
          "A. memilih lokasi penempatan kerja sesuai domisili keluarga masing-masing",
          "B. menolak mutasi jabatan apabila tidak disertai kenaikan tunjangan daerah",
          "C. mempublikasikan seluruh dokumen rahasia instansi ke media sosial pribadi",
          "D. menjaga netralitas dan bersedia ditempatkan di seluruh wilayah NKRI",
          "E. mendukung salah satu pasangan calon kepala daerah pada masa kampanye"
        ],
        "answer": "D",
        "explanation": "**Pasal 24 UU No. 20 Tahun 2023** mewajibkan seluruh ASN (PNS dan PPPK) setia pada Pancasila/UUD 1945, **menjaga netralitas**, menaati kode etik, dan **bersedia ditempatkan di seluruh wilayah NKRI**."
      },
      {
        "pattern": "UU No. 28 Tahun 1999 & PP No. 94 Tahun 2021 (Disiplin PNS)",
        "question": "Berdasarkan PP No. 94 Tahun 2021 tentang Disiplin PNS, seorang PNS yang tidak masuk kerja tanpa alasan yang sah selama sepuluh hari kerja berturut-turut dijatuhi hukuman disiplin berupa ....",
        "options": [
          "A. penundaan kenaikan gaji berkala selama satu tahun anggaran berjalan",
          "B. pemberhentian dengan hormat tidak atas permintaan sendiri sebagai PNS",
          "C. teguran lisan dari atasan langsung disertai pembinaan kinerja",
          "D. pemotongan tunjangan kinerja sebesar dua puluh lima persen selama enam bulan",
          "E. pernyataan tidak puas secara tertulis yang dicatat dalam berkas pegawai"
        ],
        "answer": "B",
        "explanation": "Menurut **PP No. 94 Tahun 2021**, tidak masuk kerja tanpa alasan sah selama **10 hari kerja berturut-turut** atau **28 hari kumulatif dalam 1 tahun** dikenai sanksi **pemberhentian dengan hormat tidak atas permintaan sendiri**."
      }
    ],
    "5": [
      {
        "pattern": "UU No. 24 Tahun 2009",
        "question": "Ukuran standar bendera negara Sang Merah Putih yang digunakan untuk pemasangan di dalam ruangan menurut UU No. 24 Tahun 2009 adalah ....",
        "options": [
          "A. dua ratus sentimeter kali tiga ratus sentimeter seperti di lapangan upacara",
          "B. seratus dua puluh sentimeter kali dua ratus sentimeter untuk gedung tinggi",
          "C. seratus sentimeter kali seratus lima puluh sentimeter dengan rasio dua banding tiga",
          "D. tiga puluh sentimeter kali empat puluh lima sentimeter seperti di mobil dinas",
          "E. sepuluh sentimeter kali lima belas sentimeter seperti di meja kerja"
        ],
        "answer": "C",
        "explanation": "**UU No. 24 Tahun 2009** menetapkan ukuran bendera ruangan sebesar **$100 \\times 150\\text{ cm}$** (tetap mengikuti rasio baku **$2:3$**)."
      },
      {
        "pattern": "UU No. 3 Tahun 2002",
        "question": "Berdasarkan UU No. 3 Tahun 2002, tiga komponen kekuatan dalam sistem pertahanan semesta Indonesia terdiri atas ....",
        "options": [
          "A. Komponen Pusat, Komponen Provinsi, dan Komponen Pemerintah Desa",
          "B. Komponen Inti, Komponen Teritorial, dan Komponen Cadangan Sipil",
          "C. Komponen Militer, Komponen Kepolisian, dan Komponen Pengamanan Swasta",
          "D. Komponen Darat, Komponen Maritim, dan Komponen Pertahanan Udara",
          "E. Komponen Utama, Komponen Cadangan, dan Komponen Pendukung"
        ],
        "answer": "E",
        "explanation": "**Pasal 7 UU No. 3 Tahun 2002** membagi kekuatan pertahanan negara menjadi **Komponen Utama** (TNI), **Komponen Cadangan**, dan **Komponen Pendukung**."
      },
      {
        "pattern": "UU No. 23 Tahun 2019",
        "question": "Lama masa pelatihan dasar kemiliteran wajib yang harus diikuti oleh calon anggota Komponen Cadangan setelah lulus seleksi menurut UU No. 23 Tahun 2019 adalah ....",
        "options": [
          "A. dua tahun penuh sebagai prajurit aktif sebelum kembali ke masyarakat",
          "B. enam bulan di wilayah perbatasan negara tanpa tunjangan kesehatan",
          "C. satu tahun penuh dengan kewajiban melepas status sebagai ASN atau karyawan",
          "D. tiga bulan penuh dengan status tetap mempertahankan pekerjaan sipilnya",
          "E. dua minggu secara daring melalui modul pendidikan kewarganegaraan"
        ],
        "answer": "D",
        "explanation": "Berdasarkan **UU No. 23 Tahun 2019**, calon Komcad menjalani pelatihan dasar kemiliteran selama **3 bulan** dan setelah lulus kembali ke profesi sipilnya sampai ada mobilisasi darurat."
      },
      {
        "pattern": "UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001",
        "question": "Sebanyak tiga puluh jenis tindak pidana korupsi dalam UU Tipikor dikelompokkan ke dalam tujuh kategori utama, salah satunya adalah ....",
        "options": [
          "A. kelalaian administrasi surat menyurat yang tidak merugikan negara",
          "B. perbuatan curang dan benturan kepentingan dalam pengadaan barang",
          "C. pelanggaran lalu lintas dan keterlambatan pembayaran pajak kendaraan",
          "D. perselisihan hubungan kerja antara karyawan swasta dan perusahaan",
          "E. perbedaan pendapat kebijakan antara kepala daerah dan dewan perwakilan"
        ],
        "answer": "B",
        "explanation": "Tujuh klaster korupsi dalam UU Tipikor meliputi kerugian keuangan negara, suap, penggelapan dalam jabatan, pemerasan, **perbuatan curang**, **benturan kepentingan dalam pengadaan**, dan gratifikasi."
      },
      {
        "pattern": "UU No. 23 Tahun 2014",
        "question": "Urusan pemerintahan di bidang pendidikan dan kesehatan menurut UU No. 23 Tahun 2014 termasuk ke dalam klasifikasi ....",
        "options": [
          "A. urusan khusus yang diserahkan pengelolaannya kepada pihak swasta",
          "B. urusan absolut yang sepenuhnya dikelola oleh pemerintah pusat tanpa daerah",
          "C. urusan konkuren wajib yang berkaitan dengan pelayanan dasar masyarakat",
          "D. urusan pemerintahan umum yang menjadi kewenangan langsung mahkamah",
          "E. urusan pilihan yang hanya dijalankan oleh daerah berpenghasilan tinggi"
        ],
        "answer": "C",
        "explanation": "Menurut **UU No. 23 Tahun 2014**, pendidikan dan kesehatan termasuk **urusan konkuren wajib pelayanan dasar** yang dibagi antara pemerintah pusat, provinsi, dan kabupaten/kota."
      },
      {
        "pattern": "UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022",
        "question": "Dalam Pasal 2 UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan ditegaskan bahwa kedudukan Pancasila adalah sebagai ....",
        "options": [
          "A. ketetapan tertinggi yang setara dengan Peraturan Pemerintah",
          "B. aturan sementara sebelum disahkannya undang-undang baru",
          "C. pedoman teknis penyusunan peraturan daerah tingkat kabupaten",
          "D. peraturan pelaksana di bawah Undang-Undang Dasar 1945",
          "E. sumber dari segala sumber hukum negara di Indonesia"
        ],
        "answer": "E",
        "explanation": "**Pasal 2 UU No. 12 Tahun 2011** menegaskan bahwa **Pancasila merupakan sumber segala sumber hukum negara**, sehingga seluruh peraturan di bawahnya tidak boleh bertentangan dengan Pancasila."
      }
    ]
  },
  "TWK-03": {
    "0": [
      {
        "question": "Dalam keadaan darurat militer atau perang, pengerahan Komponen Cadangan untuk memperbesar kekuatan TNI hanya sah dilakukan apabila ....",
        "options": [
          "A. diputuskan oleh Panglima TNI bersama kepala kepolisian daerah setempat",
          "B. diperintahkan langsung oleh Menteri Pertahanan tanpa sidang dewan",
          "C. ditetapkan oleh Presiden setelah memperoleh persetujuan dari DPR",
          "D. diusulkan oleh gubernur di wilayah perbatasan yang sedang berkonflik",
          "E. disepakati oleh pimpinan partai politik dalam rapat konsultasi nasional"
        ],
        "answer": "C",
        "explanation": "Menurut **UU No. 23 Tahun 2019**, mobilisasi Komcad ditetapkan oleh **Presiden dengan persetujuan DPR**."
      },
      {
        "question": "Berdasarkan Pasal 30 ayat (3) dan ayat (4) UUD 1945, pembagian tugas utama antara TNI dan Polri dalam menjaga negara adalah ....",
        "options": [
          "A. TNI menegakkan hukum pidana umum, sedangkan Polri menjaga perbatasan laut",
          "B. TNI mengatur ketertiban lalu lintas, sedangkan Polri menghadapi agresi asing",
          "C. TNI mengawasi lembaga peradilan, sedangkan Polri menyusun anggaran pertahanan",
          "D. TNI mempertahankan kedaulatan negara, sedangkan Polri menjaga kamtibmas",
          "E. TNI mengelola administrasi penduduk, sedangkan Polri memimpin operasi perang"
        ],
        "answer": "D",
        "explanation": "**Pasal 30 ayat (3) dan (4) UUD 1945** memisahkan tugas secara tegas: **TNI** untuk pertahanan dan kedaulatan negara, sedangkan **Polri** untuk keamanan, ketertiban masyarakat, dan penegakan hukum."
      }
    ],
    "1": [
      {
        "pattern": "Upaya Bela Negara (Pasal 27 ayat 3)",
        "question": "Seorang guru honorer mengabdi mengajar anak-anak di daerah terpencil dengan penuh tanggung jawab agar mereka melek huruf dan mencintai Indonesia. Tindakan guru tersebut merupakan pelaksanaan dari ....",
        "options": [
          "A. Pasal 27 ayat (3) UUD 1945 tentang hak dan kewajiban bela negara",
          "B. Pasal 30 ayat (3) UUD 1945 tentang tugas pokok tentara nasional",
          "C. Pasal 33 ayat (1) UUD 1945 tentang perekonomian berdasarkan kekeluargaan",
          "D. Pasal 29 ayat (2) UUD 1945 tentang kebebasan menjalankan ibadah",
          "E. Pasal 28A UUD 1945 tentang hak setiap orang untuk mempertahankan hidup"
        ],
        "answer": "A",
        "explanation": "**Pasal 27 ayat (3) UUD 1945** mencakup upaya bela negara yang luas bagi seluruh warga negara, termasuk pengabdian melalui profesi pendidikan."
      },
      {
        "pattern": "Pertahanan & Keamanan Negara (Pasal 30)",
        "question": "Dalam sistem pertahanan dan keamanan rakyat semesta (Sishankamrata) menurut Pasal 30 ayat (2) UUD 1945, kedudukan rakyat adalah sebagai ....",
        "options": [
          "A. lembaga penegak hukum yang berhak menahan pelaku tindak kriminal",
          "B. pasukan cadangan tetap yang menerima gaji bulanan dari anggaran negara",
          "C. pengawas tunggal yang berwenang mengatur mutasi perwira tinggi militer",
          "D. kekuatan pendukung yang memperkuat TNI dan Polri sebagai kekuatan utama",
          "E. kekuatan utama yang menggantikan peran tentara di garis depan pertempuran"
        ],
        "answer": "D",
        "explanation": "**Pasal 30 ayat (2) UUD 1945** menetapkan **TNI dan Polri sebagai kekuatan utama**, sedangkan **rakyat sebagai kekuatan pendukung**."
      },
      {
        "pattern": "Komponen Utama (Komtama)",
        "question": "Ciri khusus Komponen Utama dalam sistem pertahanan negara Indonesia menurut UU No. 3 Tahun 2002 adalah ....",
        "options": [
          "A. kekuatan militer profesional yang siap siaga setiap saat menjaga kedaulatan",
          "B. warga sipil sukarela yang hanya dilatih selama tiga bulan saat masa damai",
          "C. satuan pengamanan lingkungan yang dibentuk oleh pengurus rukun warga",
          "D. perusahaan swasta penyedia jasa keamanan di kawasan industri nasional",
          "E. organisasi pramuka dan relawan yang membantu logistik saat bencana alam"
        ],
        "answer": "A",
        "explanation": "**Komponen Utama** adalah **TNI** yang merupakan alat pertahanan negara profesional dan siap dikerahkan kapan saja."
      },
      {
        "pattern": "Komponen Cadangan (Komcad)",
        "question": "Selain warga negara yang lulus seleksi, unsur lain yang dapat ditetapkan menjadi Komponen Cadangan menurut UU No. 23 Tahun 2019 adalah ....",
        "options": [
          "A. seluruh anggota partai politik yang memiliki kursi di parlemen pusat",
          "B. bangunan kedutaan besar negara sahabat yang berada di ibu kota",
          "C. seluruh mahasiswa baru yang sedang mengikuti masa orientasi kampus",
          "D. sumber daya alam, sumber daya buatan, serta sarana dan prasarana nasional",
          "E. seluruh tenaga kerja asing yang bekerja pada proyek strategis nasional"
        ],
        "answer": "D",
        "explanation": "Menurut **UU No. 23 Tahun 2019**, Komcad terdiri atas **warga negara**, **sumber daya alam**, **sumber daya buatan**, serta **sarana dan prasarana nasional** yang disiapkan untuk memperkuat TNI."
      },
      {
        "pattern": "Komponen Pendukung (Komduk)",
        "question": "Satuan Polisi Pamong Praja (Satpol PP), Polisi Khusus Kehutanan, dan anggota Pramuka dalam struktur pertahanan negara UU No. 23 Tahun 2019 dikelompokkan ke dalam ....",
        "options": [
          "A. Komponen Utama yang memimpin operasi militer perang di perbatasan",
          "B. pasukan khusus kepolisian yang bertugas menangani kejahatan siber",
          "C. Komponen Pendukung yang meningkatkan kekuatan pertahanan negara",
          "D. Komponen Cadangan yang wajib mengikuti latihan tempur setiap bulan",
          "E. badan intelijen negara yang bertugas menyadap komunikasi asing"
        ],
        "answer": "C",
        "explanation": "Warga terlatih seperti **Polsus, Satpol PP, Menwa, dan Pramuka** termasuk dalam **Komponen Pendukung (Komduk)**."
      }
    ],
    "2": [
      {
        "pattern": "1. Cinta Tanah Air",
        "question": "Seorang pelaku usaha kuliner lokal memilih menggunakan rempah dan bahan baku dari petani dalam negeri serta mempromosikan kekayaan kuliner Nusantara ke wisatawan mancanegara. Sikap ini mencerminkan nilai bela negara ....",
        "options": [
          "A. kemampuan awal bela negara melalui latihan kebugaran fisik rutin",
          "B. rela berkorban melalui pemberian bantuan dana bagi korban bencana",
          "C. setia pada Pancasila melalui musyawarah mufakat di lingkungan kerja",
          "D. cinta tanah air melalui kebanggaan terhadap produk dan aset bangsa",
          "E. sadar berbangsa melalui kepatuhan membayar pajak tepat pada waktunya"
        ],
        "answer": "D",
        "explanation": "Bangga memakai **produk dalam negeri** dan menjaga nama baik bangsa merupakan indikator utama nilai **Cinta Tanah Air**."
      },
      {
        "pattern": "2. Sadar Berbangsa & Bernegara",
        "question": "Meskipun berbeda pilihan calon pemimpin dengan tetangganya, seorang warga tetap menggunakan hak pilihnya secara tertib di TPS dan menaati aturan lalu lintas saat berangkat. Perilaku ini menunjukkan nilai ....",
        "options": [
          "A. sadar berbangsa dan bernegara dengan menaati hukum serta ikut pemilu",
          "B. setia pada Pancasila dengan menghafal seluruh pembukaan undang-undang",
          "C. rela berkorban dengan menyumbangkan seluruh penghasilan untuk negara",
          "D. cinta tanah air dengan melestarikan lingkungan pekarangan rumah tinggal",
          "E. kemampuan awal bela negara dengan menjaga kesehatan jasmani dan rohani"
        ],
        "answer": "A",
        "explanation": "Ikut serta dalam **pemilihan umum** dan **menaati peraturan perundang-undangan** merupakan perwujudan nilai **Sadar Berbangsa dan Bernegara**."
      },
      {
        "pattern": "3. Setia pada Pancasila sebagai Ideologi Negara",
        "question": "Ketika terjadi perbedaan pendapat dalam rapat warga mengenai penggunaan dana desa, ketua rapat mengutamakan musyawarah mufakat agar persatuan warga tetap terjaga. Tindakan ini mengamalkan nilai bela negara ....",
        "options": [
          "A. rela berkorban melalui kesediaan bertugas di wilayah terluar negara",
          "B. kemampuan awal bela negara melalui penguasaan keterampilan bela diri",
          "C. setia pada Pancasila sebagai ideologi pemersatu kehidupan bermasyarakat",
          "D. cinta tanah air melalui pemanfaatan lahan kosong untuk tanaman pangan",
          "E. sadar bernegara melalui pendaftaran diri sebagai anggota komponen cadangan"
        ],
        "answer": "C",
        "explanation": "Mengamalkan sila-sila Pancasila (seperti musyawarah mufakat) dan menjadikannya **pemersatu bangsa** adalah wujud nilai **Setia pada Pancasila sebagai Ideologi Negara**."
      },
      {
        "pattern": "4. Rela Berkorban untuk Bangsa & Negara",
        "question": "Seorang relawan medis merelakan waktu libur akhir pekannya tanpa bayaran untuk membantu pengobatan gratis bagi warga terdampak banjir di daerah terpencil. Sikap ini mencerminkan nilai bela negara ....",
        "options": [
          "A. setia pada Pancasila melalui penyuluhan hukum di kantor pemerintah",
          "B. cinta tanah air melalui penelitian tanaman obat tradisional Indonesia",
          "C. sadar berbangsa melalui keanggotaan resmi dalam organisasi profesi medis",
          "D. rela berkorban waktu, tenaga, dan pikiran demi membantu sesama warga",
          "E. kemampuan awal bela negara melalui pemeriksaan kesehatan rutin pribadi"
        ],
        "answer": "D",
        "explanation": "Kesediaan mengorbankan **waktu, tenaga, dan pikiran** untuk membantu sesama dan kemajuan bangsa adalah ciri nilai **Rela Berkorban untuk Bangsa dan Negara**."
      },
      {
        "pattern": "5. Mempunyai Kemampuan Awal Bela Negara",
        "question": "Seorang calon ASN rutin berolahraga lari setiap sore agar tubuhnya bugar serta melatih ketenangan emosi dalam menghadapi tekanan pekerjaan. Kebiasaan ini mencerminkan nilai dasar bela negara ....",
        "options": [
          "A. mempunyai kemampuan awal bela negara secara fisik maupun psikis",
          "B. cinta tanah air dengan menggunakan perlengkapan olahraga buatan lokal",
          "C. rela berkorban untuk negara dengan meninggalkan kepentingan keluarga",
          "D. sadar bernegara dengan mematuhi jadwal jam kerja kantor pemerintah",
          "E. setia pada Pancasila dengan mengikuti upacara peringatan hari besar"
        ],
        "answer": "A",
        "explanation": "Menjaga **kebugaran jasmani** (fisik) dan **kecerdasan emosional/mental** (psikis) merupakan indikator **Mempunyai Kemampuan Awal Bela Negara**."
      }
    ],
    "3": [
      {
        "pattern": "Ciri Sishankamrata: Kerakyatan",
        "question": "Ciri kerakyatan dalam Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) mengandung makna bahwa ....",
        "options": [
          "A. anggaran pertahanan negara dikelola sepenuhnya oleh organisasi masyarakat",
          "B. keputusan perang diambil melalui pemungutan suara langsung di setiap desa",
          "C. seluruh upaya pertahanan diabdikan oleh, bersama, dan untuk kepentingan rakyat",
          "D. tentara nasional dibebaskan dari kewajiban mematuhi hukum sipil negara",
          "E. setiap warga sipil wajib memiliki senjata api untuk menjaga rumahnya sendiri"
        ],
        "answer": "C",
        "explanation": "Ciri **kerakyatan** berarti orientasi pertahanan dan keamanan negara diabdikan **oleh, bersama, dan untuk seluruh rakyat Indonesia**."
      },
      {
        "pattern": "Ciri Sishankamrata: Kesemestaan",
        "question": "Dalam menghadapi situasi darurat perang, pemerintah dapat mendayagunakan jaringan telekomunikasi, rumah sakit sipil, serta armada transportasi nasional untuk mendukung pertahanan. Hal ini sesuai dengan ciri Sishankamrata yaitu ....",
        "options": [
          "A. kesemestaan karena mengerahkan seluruh sumber daya nasional secara terpadu",
          "B. kewilayahan karena membagi pasukan berdasarkan batas garis pantai pulau",
          "C. keterbukaan karena melaporkan posisi pasukan kepada publik secara bebas",
          "D. kemandirian karena menolak seluruh bantuan logistik dari negara sahabat",
          "E. kerakyatan karena mengutamakan keselamatan warga sipil di pengungsian"
        ],
        "answer": "A",
        "explanation": "Ciri **kesemestaan** berarti **seluruh sumber daya nasional** (manusia, alam, buatan, serta sarana prasarana) didayagunakan untuk pertahanan."
      },
      {
        "pattern": "Ciri Sishankamrata: Kewilayahan",
        "question": "Penempatan komando daerah militer dan pangkalan TNI di berbagai pulau dari barat hingga timur Indonesia disesuaikan dengan kondisi geografis kepulauan. Kebijakan ini menerapkan ciri Sishankamrata yaitu ....",
        "options": [
          "A. efisiensi karena memusatkan seluruh alat tempur hanya di pulau terpadat",
          "B. kewilayahan karena kekuatan pertahanan digelar merata di seluruh NKRI",
          "C. kerakyatan karena setiap daerah berhak membentuk tentara lokal sendiri",
          "D. otonomi karena gubernur memegang komando tertinggi atas pasukan daerah",
          "E. kesemestaan karena melibatkan seluruh perusahaan swasta di daerah pesisir"
        ],
        "answer": "B",
        "explanation": "Ciri **kewilayahan** berarti gelar kekuatan pertahanan dilaksanakan secara merata di seluruh wilayah NKRI sesuai bentuk negara kepulauan."
      },
      {
        "pattern": "Spektrum Ancaman: Militer",
        "question": "Tindakan kapal perang asing yang memasuki wilayah laut Indonesia tanpa izin dan melakukan penghadangan terhadap jalur pelayaran nasional termasuk dalam spektrum ancaman ....",
        "options": [
          "A. militer karena menggunakan kekuatan bersenjata yang mengancam kedaulatan",
          "B. budaya karena memengaruhi pola kehidupan nelayan di sekitar perbatasan",
          "C. ideologi karena menyebarkan paham asing kepada penduduk pulau terluar",
          "D. ekonomi karena menghambat pengiriman barang dagangan antarprovinsi",
          "E. non-militer karena tidak menimbulkan korban jiwa di wilayah daratan"
        ],
        "answer": "A",
        "explanation": "Pelanggaran wilayah kedaulatan menggunakan kekuatan bersenjata (seperti invasi, blokade, atau agresi) termasuk **ancaman militer**."
      },
      {
        "pattern": "Spektrum Ancaman: Non-Militer",
        "question": "Kelangkaan pasokan energi global yang memicu lonjakan harga kebutuhan pokok dan berpotensi melumpuhkan aktivitas ekonomi dalam negeri diklasifikasikan sebagai ancaman ....",
        "options": [
          "A. spionase karena membocorkan rahasia cadangan energi kepada pihak asing",
          "B. teritorial karena mengubah batas wilayah daratan antardaerah penghasil",
          "C. non-militer di bidang ekonomi yang tidak menggunakan kekuatan bersenjata",
          "D. hibrida karena melibatkan serangan fisik terhadap kilang minyak negara",
          "E. militer karena berdampak langsung pada kesiapan bahan bakar kendaraan"
        ],
        "answer": "C",
        "explanation": "Krisis pangan, energi, wabah penyakit, dan serangan siber tanpa kontak senjata termasuk dalam **ancaman non-militer**."
      },
      {
        "pattern": "Spektrum Ancaman: Hibrida",
        "question": "Suatu kelompok melancarkan serangan peretasan sistem perbankan bersamaan dengan penyebaran berita bohong massal dan aksi sabotase bersenjata di perbatasan. Pola serangan terpadu ini disebut ancaman ....",
        "options": [
          "A. komunal karena muncul murni dari perselisihan antarwarga desa setempat",
          "B. administratif karena disebabkan oleh kelalaian pengawasan sistem jaringan",
          "C. konvensional karena hanya mengandalkan pertempuran terbuka antar-tentara",
          "D. hibrida karena menggabungkan serangan bersenjata, siber, dan informasi",
          "E. alamiah karena dipicu oleh perubahan iklim ekstrem di kawasan perbatasan"
        ],
        "answer": "D",
        "explanation": "**Ancaman hibrida** adalah kombinasi terkoordinasi antara kekuatan **militer/bersenjata** dengan instrumen **non-militer** seperti serangan siber dan perang informasi."
      }
    ],
    "4": [
      {
        "pattern": "Pasal 27 Ayat (3) UUD NRI 1945",
        "question": "Ketentuan mengenai hak dan kewajiban setiap warga negara untuk ikut serta dalam upaya pembelaan negara dimasukkan ke dalam UUD 1945 pada saat ....",
        "options": [
          "A. Amandemen Keempat tahun 2002 pada bab tentang perekonomian nasional",
          "B. Amandemen Pertama tahun 1999 pada bab tentang kekuasaan pemerintahan",
          "C. Amandemen Kedua tahun 2000 pada bab tentang warga negara dan penduduk",
          "D. pengesahan naskah asli UUD 1945 oleh panitia persiapan kemerdekaan",
          "E. Amandemen Ketiga tahun 2001 pada bab tentang pemilihan umum nasional"
        ],
        "answer": "C",
        "explanation": "**Pasal 27 ayat (3)** ditambahkan pada **Amandemen Kedua UUD 1945 (tahun 2000)** dalam Bab X tentang Warga Negara dan Penduduk."
      },
      {
        "pattern": "Pasal 30 Ayat (1)–(5) UUD NRI 1945",
        "question": "Menurut Pasal 30 ayat (5) UUD 1945, ketentuan mengenai susunan, kedudukan, serta hubungan kewenangan antara TNI dan Polri diatur lebih lanjut melalui ....",
        "options": [
          "A. keputusan presiden yang ditetapkan setiap awal masa jabatan pemerintahan",
          "B. peraturan pemerintah pengganti undang-undang tanpa persetujuan dewan",
          "C. peraturan panglima tentara nasional bersama kepala kepolisian negara",
          "D. undang-undang yang disahkan bersama oleh DPR dan Presiden",
          "E. peraturan daerah provinsi yang disesuaikan dengan kondisi keamanan lokal"
        ],
        "answer": "D",
        "explanation": "**Pasal 30 ayat (5) UUD 1945** mengamanatkan bahwa susunan, kedudukan, dan hubungan kewenangan TNI–Polri diatur dengan **undang-undang**."
      },
      {
        "pattern": "UU No. 3 Tahun 2002 tentang Pertahanan Negara",
        "question": "Apabila Indonesia menghadapi ancaman non-militer seperti wabah penyakit menular skala luas, pihak yang bertindak sebagai unsur utama penanganan menurut UU No. 3 Tahun 2002 adalah ....",
        "options": [
          "A. kementerian dan lembaga pemerintah di luar bidang pertahanan sesuai fungsinya",
          "B. pasukan tempur angkatan darat sebagai pemegang komando tunggal kesehatan",
          "C. anggota komponen cadangan yang baru lulus pelatihan dasar kemiliteran",
          "D. organisasi masyarakat swasta tanpa keterlibatan instansi pemerintah pusat",
          "E. komisi pemilihan umum daerah bersama badan pengawas pemilu setempat"
        ],
        "answer": "A",
        "explanation": "Menurut **UU No. 3 Tahun 2002**, menghadapi **ancaman non-militer**, **kementerian/lembaga pemerintah di luar bidang pertahanan** menjadi unsur utama dibantu unsur kekuatan bangsa lainnya."
      },
      {
        "pattern": "UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara (PSDN)",
        "question": "Tiga pilar utama pengelolaan sumber daya nasional untuk pertahanan negara yang diatur dalam UU No. 23 Tahun 2019 adalah ....",
        "options": [
          "A. pembentukan pengadilan militer, lembaga pemasyarakatan, dan badan narkotika",
          "B. pengawasan batas laut, pemungutan pajak ekspor, dan pengelolaan dana desa",
          "C. pengadaan alat utama sistem senjata, pembangunan pangkalan, dan rekrutmen polisi",
          "D. pembinaan kesadaran bela negara, penataan komponen pendukung, dan komponen cadangan",
          "E. penyusunan kurikulum sekolah, sertifikasi guru, dan akreditasi rumah sakit"
        ],
        "answer": "D",
        "explanation": "**UU No. 23 Tahun 2019** mengatur tiga pilar utama: **Pembinaan Kesadaran Bela Negara (PKBN)**, **Penataan Komponen Pendukung (Komduk)**, dan **Pembentukan Komponen Cadangan (Komcad)**."
      },
      {
        "pattern": "5 Nilai Dasar Bela Negara (Pasal 7 Ayat 3 UU No. 23/2019)",
        "question": "Dalam pelatihan dasar CPNS, peserta dibekali lima nilai dasar bela negara yang ditetapkan dalam Pasal 7 ayat (3) UU No. 23 Tahun 2019 agar mampu ....",
        "options": [
          "A. mengelola anggaran pertahanan negara secara mandiri di unit kerjanya",
          "B. mengaktualisasikan sikap patriotik dalam tugas profesi dan layanan publik",
          "C. menjalankan penyidikan tindak pidana korupsi di lingkungan instansinya",
          "D. menggantikan tugas prajurit TNI dalam menjaga wilayah perbatasan darat",
          "E. menyusun peraturan daerah tanpa melalui persetujuan dewan perwakilan"
        ],
        "answer": "B",
        "explanation": "Penanaman **5 Nilai Dasar Bela Negara** bertujuan agar ASN mengaktualisasikan nilai patriotisme melalui pelayanan publik yang jujur, taat hukum, dan profesional."
      }
    ],
    "5": [
      {
        "pattern": "UU No. 24 Tahun 2009",
        "question": "Jumlah bulu pada lambang negara Garuda Pancasila melambangkan tanggal kemerdekaan Indonesia, yaitu tujuh belas bulu pada masing-masing sayap dan delapan bulu pada ....",
        "options": [
          "A. bagian pangkal ekor di bawah perisai yang berjumlah sembilan belas",
          "B. bagian kepala Garuda yang menoleh lurus ke arah sebelah kanan",
          "C. bagian leher Garuda Pancasila yang berjumlah empat puluh lima helai",
          "D. bagian ekor Garuda Pancasila yang melambangkan bulan kedelapan",
          "E. bagian pita putih yang dicengkeram erat oleh kedua kaki Garuda"
        ],
        "answer": "D",
        "explanation": "Menurut **UU No. 24 Tahun 2009**, Garuda Pancasila memiliki **17 bulu sayap**, **8 bulu ekor**, **19 bulu pangkal ekor**, dan **45 bulu leher** (17-8-1945)."
      },
      {
        "pattern": "UU No. 3 Tahun 2002",
        "question": "Sifat penyelenggaraan pertahanan negara Indonesia menurut UU No. 3 Tahun 2002 adalah semesta, yang artinya dilaksanakan secara ....",
        "options": [
          "A. dini, terpadu, terarah, dan berlanjut dengan melibatkan seluruh warga negara",
          "B. terpisah oleh masing-masing pemerintah daerah tanpa koordinasi pusat",
          "C. sementara hingga perjanjian perdamaian ditandatangani oleh pihak asing",
          "D. terbatas pada kalangan prajurit aktif tanpa melibatkan sumber daya sipil",
          "E. mendadak hanya ketika pasukan asing sudah mendarat di ibu kota negara"
        ],
        "answer": "A",
        "explanation": "**UU No. 3 Tahun 2002** menegaskan pertahanan semesta melibatkan seluruh warga negara, wilayah, dan sumber daya secara **dini, terpadu, terarah, dan berlanjut**."
      },
      {
        "pattern": "UU No. 23 Tahun 2019",
        "question": "Setelah menyelesaikan masa pelatihan dasar militer dan kembali ke pekerjaannya sebagai pegawai swasta, anggota Komponen Cadangan berstatus ....",
        "options": [
          "A. tenaga honorer militer yang dilarang bekerja di perusahaan swasta",
          "B. anggota kepolisian khusus yang berwenang melakukan penangkapan warga",
          "C. prajurit TNI aktif yang wajib mengenakan seragam dinas setiap hari kerja",
          "D. pejabat struktural kementerian yang mendapat fasilitas rumah dinas negara",
          "E. warga sipil tidak aktif kecuali sedang dalam masa mobilisasi darurat"
        ],
        "answer": "E",
        "explanation": "Anggota **Komcad** hanya berstatus militer saat mengikuti pelatihan dan saat **dimobilisasi** dalam keadaan darurat; di luar itu mereka kembali menjadi warga sipil."
      },
      {
        "pattern": "UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001",
        "question": "Tindakan seorang pejabat yang meminta atau memaksa warga membayar biaya tambahan di luar ketentuan resmi dengan ancaman tidak akan menandatangani surat izin termasuk kategori ....",
        "options": [
          "A. perbuatan curang kontraktor dalam mengurangi kualitas bangunan publik",
          "B. pemerasan dalam jabatan yang diatur dalam Pasal 12 huruf e UU Tipikor",
          "C. gratifikasi personal yang tidak perlu dilaporkan apabila nilainya kecil",
          "D. benturan kepentingan dalam proses lelang pengadaan barang pemerintah",
          "E. penggelapan dokumen arsip negara yang dilakukan oleh bendahara kantor"
        ],
        "answer": "B",
        "explanation": "Pejabat yang memaksa seseorang membayar sesuatu dengan menyalahgunakan kekuasaannya dijerat delik **pemerasan** (**Pasal 12 huruf e** UU Tipikor)."
      },
      {
        "pattern": "UU No. 23 Tahun 2014",
        "question": "Urusan pemerintahan yang menjadi kewenangan Presiden sebagai kepala pemerintahan di daerah dan dilaksanakan oleh gubernur serta bupati/wali kota disebut ....",
        "options": [
          "A. urusan pemerintahan umum yang meliputi pembinaan ideologi dan kesatuan bangsa",
          "B. urusan pembantuan yang biayanya ditanggung penuh oleh pihak swasta",
          "C. urusan absolut yang hanya boleh ditangani oleh kementerian di ibu kota",
          "D. urusan otonomi khusus yang berlaku seragam di seluruh kabupaten kota",
          "E. urusan pilihan daerah yang disesuaikan dengan potensi unggulan wilayah"
        ],
        "answer": "A",
        "explanation": "**UU No. 23 Tahun 2014** membagi urusan pemerintahan menjadi **Absolut**, **Konkuren**, dan **Pemerintahan Umum** (kewenangan Presiden di daerah terkait pembinaan wawasan kebangsaan dan kerukunan)."
      },
      {
        "pattern": "UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022",
        "question": "Dalam urutan hierarki peraturan perundang-undangan menurut Pasal 7 ayat (1) UU No. 12 Tahun 2011, peraturan yang berada tepat satu tingkat di bawah Undang-Undang/Perppu adalah ....",
        "options": [
          "A. Peraturan Menteri yang diterbitkan untuk mengatur teknis kementerian",
          "B. Peraturan Pemerintah yang ditetapkan Presiden untuk menjalankan undang-undang",
          "C. Ketetapan Majelis Permusyawaratan Rakyat yang masih berlaku secara sah",
          "D. Peraturan Presiden yang disusun untuk mengatur urusan pemerintahan tertentu",
          "E. Peraturan Daerah Provinsi yang disahkan oleh gubernur bersama dewan"
        ],
        "answer": "B",
        "explanation": "Urutan hierarki **Pasal 7 ayat (1) UU No. 12 Tahun 2011**: (1) UUD 1945, (2) Tap MPR, (3) UU/Perppu, **(4) Peraturan Pemerintah (PP)**, (5) Perpres, (6) Perda Provinsi, (7) Perda Kabupaten/Kota."
      }
    ]
  },
  "TWK-04": {
    "0": [
      {
        "question": "Panitia Sembilan berhasil merumuskan naskah rancangan pembukaan hukum dasar yang dikenal sebagai Piagam Jakarta pada tanggal ....",
        "options": [
          "A. 1 Juni 1945 setelah pidato rumusan dasar negara Soekarno",
          "B. 29 Mei 1945 saat pembukaan sidang pertama BPUPKI",
          "C. 22 Juni 1945 melalui kesepakatan sembilan tokoh bangsa",
          "D. 18 Agustus 1945 dalam sidang pertama Panitia Persiapan Kemerdekaan",
          "E. 17 Agustus 1945 bertepatan dengan pembacaan teks proklamasi"
        ],
        "answer": "C",
        "explanation": "**Piagam Jakarta** dirumuskan oleh **Panitia Sembilan** pada **22 Juni 1945** sebagai jembatan kompromi sebelum disahkan pada 18 Agustus 1945."
      },
      {
        "question": "Tokoh yang menyampaikan lima asas dasar negara yaitu Peri Kebangsaan, Peri Kemanusiaan, Peri Ketuhanan, Peri Kerakyatan, dan Kesejahteraan Rakyat pada sidang BPUPKI 29 Mei 1945 adalah ....",
        "options": [
          "A. Ahmad Soebardjo ketika merumuskan naskah proklamasi kemerdekaan",
          "B. Soepomo pada hari ketiga sidang pembahasan dasar negara",
          "C. Mohammad Hatta saat menyusun rancangan mukadimah undang-undang",
          "D. Soekarno pada hari terakhir sidang pertama badan penyelidik",
          "E. Mohammad Yamin pada hari pertama sidang badan penyelidik"
        ],
        "answer": "E",
        "explanation": "**Mohammad Yamin** menyampaikan usulan lima asas dasar negara tersebut secara lisan pada **29 Mei 1945** dalam sidang pertama BPUPKI."
      }
    ],
    "1": [
      {
        "pattern": "I",
        "question": "Dalam pidato Ir. Soekarno tanggal 1 Juni 1945, urutan pertama dasar negara yang diusulkan sebelum diubah menjadi Ketuhanan Yang Maha Esa adalah ....",
        "options": [
          "A. Ketuhanan yang Berkebudayaan dan saling menghormati umat",
          "B. Mufakat atau Demokrasi melalui badan perwakilan rakyat",
          "C. Kebangsaan Indonesia yang meliputi seluruh wilayah nusantara",
          "D. Internasionalisme atau Perikemanusiaan bagi seluruh bangsa",
          "E. Kesejahteraan Sosial tanpa kemiskinan di dalam negara merdeka"
        ],
        "answer": "C",
        "explanation": "Pada rumusan **1 Juni 1945**, Ir. Soekarno menempatkan **Kebangsaan Indonesia** pada urutan pertama dan Ketuhanan pada urutan kelima."
      },
      {
        "pattern": "II",
        "question": "Rumusan sila kedua dalam pidato Soekarno tanggal 1 Juni 1945 berbunyi Internasionalisme atau Perikemanusiaan, yang kemudian diubah dalam Piagam Jakarta menjadi ....",
        "options": [
          "A. Kesejahteraan sosial bagi seluruh rakyat di daerah",
          "B. Ketuhanan Yang Maha Esa menurut dasar kemanusiaan",
          "C. Kerakyatan yang dipimpin oleh hikmat kebijaksanaan",
          "D. Kemanusiaan yang adil dan beradab bagi semua manusia",
          "E. Persatuan Indonesia dalam bingkai negara kesatuan"
        ],
        "answer": "D",
        "explanation": "Sejak **Piagam Jakarta (22 Juni 1945)** hingga **Pembukaan UUD 1945**, bunyi sila kedua tetap **Kemanusiaan yang adil dan beradab**."
      },
      {
        "pattern": "III",
        "question": "Pada rumusan 1 Juni 1945, sila ketiga berbunyi Mufakat atau Demokrasi, sedangkan pada Piagam Jakarta dan Pembukaan UUD 1945 sila ketiga ditetapkan berbunyi ....",
        "options": [
          "A. Ketuhanan yang Berkebudayaan bagi pemeluk agama",
          "B. Kebangsaan Indonesia yang bersatu dan berdaulat penuh",
          "C. Persatuan Indonesia sebagai pengikat seluruh wilayah",
          "D. Kemanusiaan yang adil dan beradab di tengah dunia",
          "E. Keadilan sosial bagi seluruh rakyat di kepulauan"
        ],
        "answer": "C",
        "explanation": "Pada **Piagam Jakarta** dan **Pembukaan UUD 1945**, sila ketiga ditetapkan berbunyi **Persatuan Indonesia**."
      },
      {
        "pattern": "IV",
        "question": "Dalam rumusan 1 Juni 1945, Ir. Soekarno menempatkan Kesejahteraan Sosial pada urutan keempat, sedangkan pada Pembukaan UUD 1945 urutan keempat diisi oleh sila ....",
        "options": [
          "A. Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
          "B. Ketuhanan Yang Maha Esa sebagai sumber nilai moral",
          "C. Persatuan Indonesia yang berlandaskan musyawarah mufakat",
          "D. Keadilan sosial bagi seluruh rakyat di Indonesia",
          "E. Kemanusiaan yang adil dan beradab bagi warga negara"
        ],
        "answer": "A",
        "explanation": "Pada **Pembukaan UUD 1945**, sila keempat berbunyi **Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan**."
      },
      {
        "pattern": "V",
        "question": "Pada pidato 1 Juni 1945 sila kelima berbunyi Ketuhanan yang Berkebudayaan, lalu dalam Piagam Jakarta dan Pembukaan UUD 1945 sila kelima dirumuskan menjadi ....",
        "options": [
          "A. Kemanusiaan yang adil dan beradab tanpa penjajahan",
          "B. Kesejahteraan sosial bagi seluruh penduduk nusantara",
          "C. Keadilan sosial bagi seluruh rakyat Indonesia",
          "D. Ketuhanan Yang Maha Esa menurut kepercayaan masing-masing",
          "E. Persatuan Indonesia atas dasar gotong royong bersama"
        ],
        "answer": "C",
        "explanation": "Sila kelima sejak **Piagam Jakarta** hingga **Pembukaan UUD 1945** berbunyi **Keadilan sosial bagi seluruh rakyat Indonesia**."
      }
    ],
    "2": [
      {
        "question": "Sebagai ideologi terbuka, Pancasila mampu menyesuaikan aturan pelaksanaannya dengan perkembangan zaman tanpa mengubah nilai dasarnya. Menurut Dr. Alfian, kemampuan ini disebut dimensi ....",
        "options": [
          "A. fleksibilitas karena mampu menerima pemikiran baru yang relevan",
          "B. realitas karena nilai Pancasila berasal dari budaya nyata bangsa",
          "C. instrumental karena langsung berbentuk pasal undang-undang teknis",
          "D. dogmatis karena melarang segala bentuk perubahan peraturan baru",
          "E. idealitas karena memberi harapan masa depan yang lebih maju"
        ],
        "answer": "A",
        "explanation": "**Dimensi fleksibilitas** adalah keluwesan ideologi terbuka untuk mengembangkan pemikiran baru yang sesuai zaman tanpa mengubah hakikat nilai dasarnya."
      },
      {
        "question": "Dalam kehidupan sehari-hari, seorang warga menggunakan nilai Pancasila sebagai pegangan sikap untuk membedakan perilaku yang baik dan buruk. Fungsi Pancasila tersebut adalah sebagai ....",
        "options": [
          "A. peraturan teknis pelaksanaan pemilihan umum di daerah",
          "B. sumber dari segala sumber hukum tertulis negara",
          "C. pandangan hidup bangsa dalam bersikap dan bermasyarakat",
          "D. perjanjian luhur saat sidang badan penyelidik kemerdekaan",
          "E. alat kekuasaan pemerintah untuk membatasi kebebasan warga"
        ],
        "answer": "C",
        "explanation": "Sebagai **pandangan hidup bangsa** (*Weltanschauung*), Pancasila menjadi pedoman sikap dan pegangan warga dalam menjalani kehidupan sehari-hari."
      }
    ],
    "3": [
      {
        "pattern": "Sila 1: Ketuhanan Yang Maha Esa (7 Butir)",
        "question": "Seorang pimpinan kantor selalu memberi kesempatan kepada pegawainya untuk beribadah tepat waktu sesuai agama masing-masing dan tidak pernah memaksakan keyakinannya kepada bawahan. Sikap ini sesuai dengan pengamalan Pancasila ....",
        "options": [
          "A. Sila keempat karena tidak memaksakan pendapat pribadi saat rapat",
          "B. Sila pertama karena menghormati kebebasan beribadah dan tidak memaksa agama",
          "C. Sila kedua karena menghormati persamaan derajat antarpegawai",
          "D. Sila kelima karena menyeimbangkan hak dan kewajiban seluruh pegawai",
          "E. Sila ketiga karena menjaga kerukunan tim di lingkungan kerja"
        ],
        "answer": "B",
        "explanation": "Menghormati kebebasan menjalankan ibadah dan **tidak memaksakan agama** kepada orang lain merupakan butir pengamalan **Sila ke-1**."
      },
      {
        "pattern": "Sila 2: Kemanusiaan yang Adil dan Beradab (10 Butir)",
        "question": "Ketika melihat seorang saksi di persidangan ditekan agar memberikan keterangan palsu, seorang pegawai berani tampil membela kebenaran sesuai fakta yang diketahuinya. Perilaku ini mengamalkan Pancasila ....",
        "options": [
          "A. Sila ketiga karena menjaga nama baik instansi di depan umum",
          "B. Sila pertama karena takut terhadap dosa di hadapan Tuhan",
          "C. Sila kedua karena berani membela kebenaran dan keadilan",
          "D. Sila keempat karena menaati keputusan bersama lembaga hukum",
          "E. Sila kelima karena bekerja keras menyelesaikan tugas penyidikan"
        ],
        "answer": "C",
        "explanation": "**Berani membela kebenaran dan keadilan** tercantum secara tegas dalam 10 butir pengamalan **Sila ke-2**."
      },
      {
        "pattern": "Sila 3: Persatuan Indonesia (7 Butir)",
        "question": "Seorang pegawai lebih memilih membeli sepatu dan pakaian buatan pengrajin lokal Indonesia dibandingkan produk impor demi mendukung kemajuan ekonomi bangsa. Sikap tersebut mencerminkan pengamalan ....",
        "options": [
          "A. Sila ketiga melalui rasa cinta dan bangga bertanah air Indonesia",
          "B. Sila pertama melalui rasa syukur atas kekayaan alam dalam negeri",
          "C. Sila kelima melalui pola hidup sederhana tanpa pemborosan harta",
          "D. Sila kedua melalui kepedulian terhadap nasib pekerja pabrik lokal",
          "E. Sila keempat melalui dukungan terhadap kebijakan perdagangan nasional"
        ],
        "answer": "A",
        "explanation": "Mengembangkan **rasa cinta tanah air** dan kebanggaan berkebangsaan Indonesia (seperti memakai produk dalam negeri) adalah butir **Sila ke-3**."
      },
      {
        "pattern": "Sila 4: Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan (10 Butir)",
        "question": "Dalam rapat penyusunan jadwal piket kantor, seorang pegawai tidak memaksakan jadwal keinginannya dan menerima hasil kesepakatan bersama dengan penuh tanggung jawab. Sikap ini mengamalkan Pancasila ....",
        "options": [
          "A. Sila ketiga karena menempatkan kepentingan tim di atas pribadi",
          "B. Sila pertama karena menjaga kerukunan antarpegawai di kantor",
          "C. Sila keempat karena mengutamakan musyawarah dan menerima hasilnya",
          "D. Sila kelima karena menghormati hak istirahat rekan kerja lainnya",
          "E. Sila kedua karena bertenggang rasa terhadap kesibukan anggota lain"
        ],
        "answer": "C",
        "explanation": "Tidak memaksakan kehendak serta **menerima dan melaksanakan hasil keputusan musyawarah** dengan iktikad baik adalah butir **Sila ke-4**."
      },
      {
        "pattern": "Sila 5: Keadilan Sosial bagi Seluruh Rakyat Indonesia (11 Butir)",
        "question": "Sebuah yayasan memberikan pelatihan menjahit serta bantuan mesin jahit kepada warga kurang mampu agar mereka bisa bekerja dan mencukupi kebutuhan hidupnya sendiri. Kegiatan ini mengamalkan Pancasila ....",
        "options": [
          "A. Sila kelima karena memberi pertolongan agar orang lain dapat berdiri sendiri",
          "B. Sila ketiga karena mempererat persaudaraan warga di lingkungan desa",
          "C. Sila pertama karena menjalankan perintah agama untuk berbuat baik",
          "D. Sila keempat karena melibatkan warga dalam pengambilan keputusan desa",
          "E. Sila kedua karena memberikan santunan langsung kepada korban bencana"
        ],
        "answer": "A",
        "explanation": "Memberi pertolongan kepada orang lain **agar dapat berdiri sendiri** (pemberdayaan) merupakan ciri khas butir **Sila ke-5**."
      }
    ],
    "4": [
      {
        "pattern": "Arsitektur Utuh Garuda Pancasila",
        "question": "Garis hitam tebal yang melintang tepat di bagian tengah perisai lambang negara Garuda Pancasila memiliki makna filosofis berupa ....",
        "options": [
          "A. perlawanan bangsa Indonesia terhadap penjajahan asing",
          "B. garis khatulistiwa yang melintasi wilayah Indonesia",
          "C. batas wilayah laut teritorial dengan negara tetangga",
          "D. persatuan lima pulau besar dari barat sampai timur",
          "E. ketegasan hukum yang memisahkan hak dan kewajiban"
        ],
        "answer": "B",
        "explanation": "Garis hitam tebal yang melintang di tengah perisai melambangkan **garis khatulistiwa** yang melintasi wilayah Indonesia."
      },
      {
        "pattern": "Sila 1: Ketuhanan Yang Maha Esa",
        "question": "Pada perisai Garuda Pancasila, lambang bintang bersudut lima berwarna kuning emas diletakkan di atas latar belakang berwarna hitam yang melambangkan ....",
        "options": [
          "A. warna alam yang abadi dan berkah dari Tuhan Yang Maha Esa",
          "B. keberanian bangsa Indonesia dalam merebut kemerdekaan",
          "C. kesuburan tanah pertanian di seluruh kepulauan nusantara",
          "D. kesucian niat para pendiri bangsa saat merumuskan hukum",
          "E. kekuatan pertahanan rakyat dalam menghadapi ancaman luar"
        ],
        "answer": "A",
        "explanation": "Latar **warna hitam** di belakang bintang tunggal melambangkan **warna alam yang abadi** dan berkah dari Tuhan Yang Maha Esa."
      },
      {
        "pattern": "Sila 2: Kemanusiaan yang Adil dan Beradab",
        "question": "Rantai emas pada perisai Garuda Pancasila tersusun dari mata rantai berbentuk persegi dan bulatan yang saling berkait, yang melambangkan ....",
        "options": [
          "A. kerja sama antara pemerintah pusat dan pemerintah daerah",
          "B. persatuan antara pulau besar dan pulau kecil di Indonesia",
          "C. hubungan timbal balik antara laki-laki dan perempuan yang setara",
          "D. keseimbangan antara pertumbuhan ekonomi dan kelestarian alam",
          "E. keterikatan antara aturan undang-undang dan adat istiadat"
        ],
        "answer": "C",
        "explanation": "Mata rantai **persegi** melambangkan **laki-laki** dan **bulatan** melambangkan **perempuan** yang saling terhubung dan setara."
      },
      {
        "pattern": "Sila 3: Persatuan Indonesia",
        "question": "Pohon beringin pada perisai sila ketiga memiliki akar gantung (sulur) yang menjuntai dari ranting-rantingnya, yang melambangkan ....",
        "options": [
          "A. keberagaman suku, budaya, dan agama yang menyatu dalam NKRI",
          "B. banyaknya peraturan daerah yang tunduk pada hukum pusat",
          "C. kekuatan pasukan pertahanan yang menjaga wilayah perbatasan",
          "D. kekayaan hasil hutan yang menopang perekonomian negara",
          "E. pertumbuhan penduduk muda yang menjadi modal pembangunan"
        ],
        "answer": "A",
        "explanation": "Sulur atau akar gantung pada **pohon beringin** melambangkan **keberagaman suku, agama, dan budaya** yang tetap menyatu dalam NKRI."
      },
      {
        "pattern": "Sila 4: Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan",
        "question": "Sila keempat Pancasila dilambangkan dengan kepala banteng pada bagian kiri atas perisai karena banteng memiliki sifat sosial yaitu ....",
        "options": [
          "A. memiliki tenaga besar untuk mengolah lahan pertanian warga",
          "B. gemar berkumpul dan bergerak bersama dalam mengambil keputusan",
          "C. mampu bertahan hidup di wilayah pegunungan yang terpencil",
          "D. berani menghadapi bahaya sendirian tanpa bantuan kelompoknya",
          "E. selalu berpindah tempat mengikuti perubahan musim sepanjang tahun"
        ],
        "answer": "B",
        "explanation": "**Banteng** adalah hewan sosial yang **suka berkumpul**, melambangkan rakyat Indonesia yang bermusyawarah untuk mencapai mufakat."
      },
      {
        "pattern": "Sila 5: Keadilan Sosial bagi Seluruh Rakyat Indonesia",
        "question": "Lambang padi dan kapas pada perisai sila kelima Pancasila mencerminkan tujuan keadilan sosial bagi seluruh rakyat Indonesia dalam bentuk ....",
        "options": [
          "A. terpenuhinya kebutuhan dasar pangan dan sandang secara merata",
          "B. kerukunan antarumat beragama dalam menjalankan ibadah",
          "C. kesetaraan hak pilih dalam pemilihan umum nasional",
          "D. kebebasan berpendapat dan berserikat di ruang publik",
          "E. penguasaan teknologi industri dan pertahanan modern"
        ],
        "answer": "A",
        "explanation": "**Padi** melambangkan **pangan** dan **kapas** melambangkan **sandang**, sebagai simbol terpenuhinya kebutuhan dasar seluruh rakyat secara merata."
      }
    ]
  },
  "TWK-05": {
    "0": [
      {
        "question": "Melalui Dekrit Presiden tanggal 5 Juli 1959, pemerintah menetapkan berlakunya kembali UUD 1945 dan menyatakan tidak berlakunya ....",
        "options": [
          "A. Konstitusi Republik Indonesia Serikat tahun 1949",
          "B. Undang-Undang Dasar Sementara tahun 1950",
          "C. Piagam Jakarta tanggal 22 Juni tahun 1945",
          "D. Ketetapan Majelis Permusyawaratan Rakyat Sementara",
          "E. Maklumat Wakil Presiden nomor X tahun 1945"
        ],
        "answer": "B",
        "explanation": "**Dekrit Presiden 5 Juli 1959** membubarkan Konstituante, memberlakukan kembali **UUD 1945**, dan menyatakan **UUDS 1950** tidak berlaku."
      },
      {
        "question": "Rangkaian perubahan atau amandemen UUD 1945 oleh MPR pada era Reformasi dilaksanakan sebanyak empat kali berturut-turut pada rentang tahun ....",
        "options": [
          "A. 1997 sampai dengan 2000 pasca krisis ekonomi nasional",
          "B. 2000 sampai dengan 2003 dalam sidang tahunan",
          "C. 1998 sampai dengan 2001 dalam sidang istimewa",
          "D. 1999 sampai dengan 2002 dalam empat tahap sidang",
          "E. 1999 sampai dengan 2004 menjelang pemilu langsung"
        ],
        "answer": "D",
        "explanation": "Amandemen UUD 1945 berlangsung empat kali pada tahun **1999 (I), 2000 (II), 2001 (III), dan 2002 (IV)**."
      }
    ],
    "1": [
      {
        "pattern": "Lembaga Tertinggi Negara",
        "question": "Perubahan kedudukan Majelis Permusyawaratan Rakyat (MPR) setelah amandemen UUD 1945 adalah ....",
        "options": [
          "A. berkedudukan setara dengan lembaga negara lain tanpa lembaga tertinggi",
          "B. memiliki hak membatalkan putusan mahkamah konstitusi dan mahkamah agung",
          "C. menjadi satu-satunya lembaga tertinggi pemegang kedaulatan penuh",
          "D. bertugas menyusun rancangan anggaran pendapatan negara setiap tahun",
          "E. berwenang memberhentikan menteri negara tanpa persetujuan presiden"
        ],
        "answer": "A",
        "explanation": "Pasca-amandemen, **tidak ada lagi lembaga tertinggi negara**; MPR berkedudukan setara (*horizontal checks and balances*) dengan lembaga negara lainnya."
      },
      {
        "pattern": "Pemilihan Presiden & Wapres",
        "question": "Perbedaan tata cara pengisian jabatan Presiden dan Wakil Presiden sebelum dan sesudah amandemen UUD 1945 adalah ....",
        "options": [
          "A. sebelum amandemen dipilih rakyat, sesudah amandemen dipilih daerah",
          "B. sebelum amandemen dipilih DPR, sesudah amandemen dipilih MPR",
          "C. sebelum amandemen dibatasi dua periode, sesudah amandemen tidak dibatasi",
          "D. sebelum amandemen dipilih MPR tanpa batas periode, sesudah amandemen dipilih rakyat",
          "E. sebelum amandemen dipilih secara terpisah, sesudah amandemen oleh mahkamah"
        ],
        "answer": "D",
        "explanation": "Sebelum amandemen Presiden dipilih **MPR** tanpa batas periode tegas, sedangkan sesudah amandemen **dipilih langsung oleh rakyat** maksimal 2 periode."
      },
      {
        "pattern": "Kekuasaan Membentuk UU",
        "question": "Sebelum amandemen UUD 1945, kekuasaan membentuk undang-undang berada di tangan Presiden, namun setelah amandemen kekuasaan tersebut dialihkan kepada ....",
        "options": [
          "A. Badan Pemeriksa Keuangan bersama kementerian hukum dan perundang-undangan",
          "B. Majelis Permusyawaratan Rakyat melalui ketetapan sidang tahunan",
          "C. Dewan Perwakilan Rakyat dengan persetujuan bersama Presiden",
          "D. Mahkamah Konstitusi setelah melalui proses pengujian rancangan aturan",
          "E. Dewan Perwakilan Daerah khusus untuk seluruh undang-undang nasional"
        ],
        "answer": "C",
        "explanation": "Berdasarkan **Pasal 20 ayat (1) dan (2)** pasca-amandemen, **DPR** memegang kekuasaan membentuk UU yang dibahas bersama Presiden untuk mendapat persetujuan bersama."
      },
      {
        "pattern": "Kekuasaan Kehakiman",
        "question": "Setelah amandemen UUD 1945, pelaku kekuasaan kehakiman di Indonesia dijalankan oleh Mahkamah Agung dan badan peradilan di bawahnya bersama dengan ....",
        "options": [
          "A. Kejaksaan Agung sebagai lembaga pengawas hakim di seluruh daerah",
          "B. Mahkamah Konstitusi yang berwenang menguji undang-undang terhadap UUD",
          "C. Komisi Yudisial sebagai pemutus perkara pidana tingkat banding",
          "D. Dewan Pertimbangan Agung yang memberi nasihat hukum kepada presiden",
          "E. Kementerian Hukum sebagai pemutus sengketa hasil pemilihan umum"
        ],
        "answer": "B",
        "explanation": "**Pasal 24 ayat (2)** menetapkan kekuasaan kehakiman dilakukan oleh **Mahkamah Agung (MA)** dan **Mahkamah Konstitusi (MK)**, sementara Komisi Yudisial adalah lembaga penunjang."
      },
      {
        "pattern": "Lembaga Penasihat Negara",
        "question": "Perubahan struktur lembaga penasihat negara pada Amandemen Keempat UUD 1945 (Pasal 16) dilakukan dengan cara ....",
        "options": [
          "A. menghapus Dewan Pertimbangan Agung dan menggantinya dengan dewan di bawah Presiden",
          "B. mengubah Dewan Pertimbangan Agung menjadi lembaga pengawas keuangan negara",
          "C. menyerahkan fungsi nasihat pemerintahan kepada Dewan Perwakilan Daerah",
          "D. memperluas wewenang Dewan Pertimbangan Agung untuk menguji peraturan pemerintah",
          "E. menggabungkan Dewan Pertimbangan Agung ke dalam struktur pimpinan MPR"
        ],
        "answer": "A",
        "explanation": "Amandemen IV menghapus **DPA** sebagai lembaga tinggi mandiri dan mengubah **Pasal 16** sehingga Presiden membentuk dewan pertimbangan (Wantimpres) di bawah Presiden."
      },
      {
        "pattern": "Sistematika Naskah UUD",
        "question": "Perubahan sistematika naskah resmi UUD 1945 setelah Amandemen Keempat dibandingkan naskah aslinya adalah ....",
        "options": [
          "A. pengurangan jumlah pasal dari tujuh puluh tiga menjadi tiga puluh tujuh",
          "B. peniadaan bagian Penjelasan sehingga naskah hanya terdiri atas Pembukaan dan Pasal-pasal",
          "C. penghapusan Aturan Peralihan dan Aturan Tambahan dari naskah konstitusi",
          "D. penggabungan naskah Pembukaan ke dalam bagian pertama batang tubuh",
          "E. penambahan bagian Penjelasan Resmi agar pasal lebih mudah ditafsirkan"
        ],
        "answer": "B",
        "explanation": "Pasca-Amandemen IV, bagian **Penjelasan resmi ditiadakan**, sehingga naskah UUD 1945 hanya terdiri atas **Pembukaan** dan **Pasal-pasal** (21 bab, 73 pasal, 170 ayat)."
      }
    ],
    "2": [
      {
        "question": "Alasan utama mengapa MPR sepakat tidak boleh mengubah Pembukaan UUD 1945 meskipun memiliki wewenang mengubah pasal-pasal UUD adalah karena ....",
        "options": [
          "A. mengubah pembukaan berarti membubarkan negara kesatuan yang diproklamasikan",
          "B. jumlah kata dalam pembukaan tidak boleh dikurangi oleh lembaga mana pun",
          "C. perubahan pembukaan memerlukan persetujuan dari negara anggota PBB",
          "D. pembukaan hanya berisi sejarah perjuangan tanpa kekuatan hukum mengikat",
          "E. kalimat di dalam pembukaan sudah disesuaikan dengan peraturan daerah"
        ],
        "answer": "A",
        "explanation": "**Pembukaan UUD 1945** adalah *Staatsfundamentalnorm* yang memuat dasar berdirinya NKRI, sehingga mengubahnya sama dengan membubarkan negara."
      },
      {
        "question": "Dalam Pembukaan UUD 1945, Pokok Pikiran Kedua menyatakan bahwa negara hendak mewujudkan keadilan sosial bagi seluruh rakyat Indonesia, yang merupakan penjabaran dari Pancasila ....",
        "options": [
          "A. Sila pertama tentang ketuhanan yang maha esa",
          "B. Sila kedua tentang kemanusiaan yang adil dan beradab",
          "C. Sila ketiga tentang persatuan seluruh bangsa Indonesia",
          "D. Sila keempat tentang kerakyatan yang dipimpin hikmat kebijaksanaan",
          "E. Sila kelima tentang keadilan sosial bagi seluruh rakyat"
        ],
        "answer": "E",
        "explanation": "**Pokok Pikiran II** (keadilan sosial) merupakan pancaran langsung dari **Sila ke-5** Pancasila."
      }
    ],
    "3": [
      {
        "pattern": "MPR (Majelis Permusyawaratan Rakyat)",
        "question": "Setelah amandemen UUD 1945, wewenang yang tidak lagi dimiliki oleh Majelis Permusyawaratan Rakyat (MPR) adalah ....",
        "options": [
          "A. menetapkan Garis-Garis Besar Haluan Negara dan memilih Presiden",
          "B. memilih pengganti jika Presiden dan Wakil Presiden mangkat bersamaan",
          "C. melantik pasangan Presiden dan Wakil Presiden hasil pemilu",
          "D. memberhentikan Presiden dalam masa jabatannya menurut UUD",
          "E. mengubah dan menetapkan pasal-pasal Undang-Undang Dasar"
        ],
        "answer": "A",
        "explanation": "Pasca-amandemen, **MPR tidak lagi menetapkan GBHN** dan tidak lagi memilih Presiden dalam kondisi normal karena Presiden dipilih langsung oleh rakyat."
      },
      {
        "pattern": "Presiden & Wakil Presiden",
        "question": "Dalam menjalankan kewenangan mengangkat duta dan menerima penempatan duta negara lain menurut Pasal 13 UUD 1945, Presiden wajib memperhatikan pertimbangan dari ....",
        "options": [
          "A. Dewan Perwakilan Daerah dari seluruh provinsi",
          "B. Dewan Perwakilan Rakyat sebagai lembaga perwakilan",
          "C. Mahkamah Agung sebagai lembaga tertinggi peradilan",
          "D. Mahkamah Konstitusi sebelum surat tugas diterbitkan",
          "E. Majelis Permusyawaratan Rakyat dalam sidang tahunan"
        ],
        "answer": "B",
        "explanation": "Berdasarkan **Pasal 13 UUD 1945**, Presiden mengangkat duta dan menerima penempatan duta negara lain dengan **memperhatikan pertimbangan DPR**."
      },
      {
        "pattern": "DPR (Dewan Perwakilan Rakyat)",
        "question": "Hak DPR untuk melakukan penyelidikan terhadap pelaksanaan suatu undang-undang atau kebijakan pemerintah yang diduga bertentangan dengan peraturan disebut ....",
        "options": [
          "A. hak angket untuk menyelidiki dugaan pelanggaran kebijakan",
          "B. hak imunitas untuk kebal dari tuntutan hukum saat rapat",
          "C. hak inisiatif untuk mengajukan rancangan undang-undang baru",
          "D. hak anggaran untuk menyusun rincian belanja kementerian",
          "E. hak interpelasi untuk meminta keterangan kebijakan pemerintah"
        ],
        "answer": "A",
        "explanation": "**Hak angket** adalah hak DPR untuk melakukan **penyelidikan** terhadap pelaksanaan UU/kebijakan pemerintah yang diduga bertentangan dengan peraturan perundang-undangan."
      },
      {
        "pattern": "DPD (Dewan Perwakilan Daerah)",
        "question": "Batas kewenangan Dewan Perwakilan Daerah (DPD) dalam proses pembentukan undang-undang terkait otonomi daerah menurut Pasal 22D UUD 1945 adalah ....",
        "options": [
          "A. dapat membubarkan dewan perwakilan rakyat daerah di tingkat provinsi",
          "B. berwenang menetapkan peraturan pemerintah pengganti undang-undang",
          "C. dapat mengajukan dan ikut membahas RUU tetapi tidak memberi persetujuan akhir",
          "D. memiliki hak veto untuk membatalkan undang-undang yang disetujui DPR",
          "E. berhak mengesahkan undang-undang secara sepihak tanpa presiden"
        ],
        "answer": "C",
        "explanation": "**DPD** berhak mengajukan dan ikut membahas RUU tertentu (otda, pusat-daerah, SDA), tetapi **tidak memiliki hak persetujuan akhir** pengesahan UU."
      },
      {
        "pattern": "BPK (Badan Pemeriksa Keuangan)",
        "question": "Keanggotaan Badan Pemeriksa Keuangan (BPK) menurut Pasal 23F UUD 1945 ditetapkan melalui mekanisme ....",
        "options": [
          "A. ditetapkan oleh MPR berdasarkan usulan seluruh gubernur di Indonesia",
          "B. dipilih oleh DPR dengan memperhatikan pertimbangan DPD lalu diresmikan Presiden",
          "C. diusulkan oleh Komisi Yudisial untuk disetujui oleh Mahkamah Agung",
          "D. diangkat langsung oleh Presiden atas usulan dari Menteri Keuangan",
          "E. dipilih langsung oleh rakyat bersamaan dengan pelaksanaan pemilu legislatif"
        ],
        "answer": "B",
        "explanation": "Menurut **Pasal 23F ayat (1)**, anggota BPK **dipilih oleh DPR dengan memperhatikan pertimbangan DPD** dan diresmikan oleh Presiden."
      },
      {
        "pattern": "MA (Mahkamah Agung)",
        "question": "Apabila sebuah Peraturan Pemerintah dinilai bertentangan dengan Undang-Undang yang ada di atasnya, lembaga yang berwenang menguji dan membatalkannya adalah ....",
        "options": [
          "A. Majelis Permusyawaratan Rakyat dalam sidang paripurna khusus",
          "B. Dewan Perwakilan Rakyat melalui penggunaan hak menyatakan pendapat",
          "C. Komisi Yudisial melalui sidang kode etik perilaku hakim",
          "D. Mahkamah Agung melalui kewenangan uji materiil di bawah UU",
          "E. Mahkamah Konstitusi melalui putusan pengujian konstitusi"
        ],
        "answer": "D",
        "explanation": "**Mahkamah Agung (MA)** berwenang menguji peraturan perundang-undangan **di bawah undang-undang terhadap undang-undang** (Pasal 24A ayat 1)."
      },
      {
        "pattern": "MK (Mahkamah Konstitusi)",
        "question": "Sembilan orang hakim konstitusi pada Mahkamah Konstitusi menurut Pasal 24C ayat (3) UUD 1945 diajukan secara berimbang oleh ....",
        "options": [
          "A. empat oleh Presiden, tiga oleh DPR, dan dua oleh Komisi Yudisial",
          "B. tiga oleh Mahkamah Agung, tiga oleh DPR, dan tiga oleh Presiden",
          "C. lima oleh Mahkamah Agung, dua oleh Presiden, dan dua oleh BPK",
          "D. tiga oleh MPR, tiga oleh DPR, dan tiga oleh Dewan Perwakilan Daerah",
          "E. tiga oleh Komisi Yudisial, tiga oleh Mahkamah Agung, dan tiga oleh MPR"
        ],
        "answer": "B",
        "explanation": "Sembilan hakim konstitusi diajukan masing-masing **3 orang oleh MA, 3 orang oleh DPR, dan 3 orang oleh Presiden**, lalu ditetapkan Presiden."
      },
      {
        "pattern": "KY (Komisi Yudisial)",
        "question": "Tugas utama Komisi Yudisial yang diatur dalam Pasal 24B ayat (1) UUD 1945 adalah ....",
        "options": [
          "A. mengusulkan pengangkatan hakim agung dan menjaga kehormatan hakim",
          "B. memeriksa pengelolaan anggaran seluruh pengadilan negeri di daerah",
          "C. memutus permohonan kasasi dan peninjauan kembali perkara pidana",
          "D. menyelesaikan sengketa hasil pemilihan kepala daerah secara final",
          "E. menguji kesesuaian undang-undang terhadap Undang-Undang Dasar"
        ],
        "answer": "A",
        "explanation": "**Komisi Yudisial (KY)** berwenang **mengusulkan pengangkatan hakim agung** kepada DPR serta **menjaga dan menegakkan kehormatan, keluhuran martabat, dan perilaku hakim**."
      }
    ],
    "4": [
      {
        "pattern": "Non-Derogable Rights (Pasal 28I ayat 1)",
        "question": "Seseorang tidak boleh dituntut menggunakan undang-undang baru atas perbuatan yang dilakukan sebelum undang-undang tersebut disahkan. Prinsip HAM dalam Pasal 28I ayat (1) UUD 1945 ini disebut ....",
        "options": [
          "A. asas keterbukaan informasi publik bagi seluruh masyarakat",
          "B. asas praduga tak bersalah sebelum ada putusan pengadilan",
          "C. asas persamaan kedudukan warga negara di hadapan hukum",
          "D. asas kebebasan berkumpul dan mengeluarkan pendapat lisan",
          "E. asas non-retroaktif atau larangan hukum berlaku surut"
        ],
        "answer": "E",
        "explanation": "Hak untuk tidak dituntut atas dasar hukum yang berlaku surut (**non-retroaktif**) termasuk salah satu dari 7 *non-derogable rights* di **Pasal 28I ayat (1)**."
      },
      {
        "pattern": "Aturan Pembatasan Hak (Pasal 28J ayat 2)",
        "question": "Berdasarkan Pasal 28J ayat (2) UUD 1945, pembatasan terhadap pelaksanaan hak asasi manusia warga negara hanya sah apabila ditetapkan melalui ....",
        "options": [
          "A. undang-undang demi menghormati hak orang lain dan ketertiban umum",
          "B. surat edaran kepolisian yang berlaku sementara saat hari libur",
          "C. peraturan kepala daerah agar sesuai dengan kondisi wilayah setempat",
          "D. instruksi menteri untuk mempercepat penertiban ruang publik kota",
          "E. keputusan rapat pimpinan instansi pemerintah tanpa persetujuan dewan"
        ],
        "answer": "A",
        "explanation": "**Pasal 28J ayat (2)** menegaskan bahwa pembatasan hak asasi manusia hanya dapat ditetapkan dengan **undang-undang**."
      }
    ],
    "5": [
      {
        "pattern": "Pasal 1 (Ayat 1–3)",
        "question": "Penegasan bahwa Negara Indonesia adalah negara hukum (*rechtstaat*) secara resmi dimasukkan ke dalam Pasal 1 ayat (3) UUD 1945 pada saat ....",
        "options": [
          "A. pengesahan naskah asli UUD 1945 oleh panitia persiapan kemerdekaan",
          "B. Amandemen Keempat tahun 2002 bersama penghapusan dewan pertimbangan",
          "C. Amandemen Ketiga tahun 2001 bersama perubahan aturan kedaulatan rakyat",
          "D. Amandemen Kedua tahun 2000 bersama penambahan pasal hak asasi manusia",
          "E. Amandemen Pertama tahun 1999 bersama pembatasan masa jabatan presiden"
        ],
        "answer": "C",
        "explanation": "**Pasal 1 ayat (3)** (*Negara Indonesia adalah negara hukum*) ditambahkan pada **Amandemen Ketiga UUD 1945 (2001)**."
      },
      {
        "pattern": "Pasal 2–3",
        "question": "Frekuensi minimal persidangan Majelis Permusyawaratan Rakyat (MPR) di ibu kota negara menurut Pasal 2 ayat (2) UUD 1945 adalah ....",
        "options": [
          "A. sedikitnya dua kali dalam lima tahun pada awal dan akhir jabatan presiden",
          "B. hanya dilaksanakan apabila ada usulan pemberhentian presiden dari DPR",
          "C. sedikitnya satu kali setiap tahun bersama pembukaan masa sidang DPR",
          "D. setiap enam bulan sekali untuk mengevaluasi kinerja kementerian negara",
          "E. sedikitnya satu kali dalam lima tahun di ibu kota negara"
        ],
        "answer": "E",
        "explanation": "**Pasal 2 ayat (2) UUD 1945** menyatakan MPR bersidang **sedikitnya sekali dalam lima tahun** di ibu kota negara."
      },
      {
        "pattern": "Pasal 4–5",
        "question": "Untuk menjalankan undang-undang sebagaimana mestinya, Presiden berwenang menetapkan peraturan pelaksana yang diatur dalam Pasal 5 ayat (2) UUD 1945 berupa ....",
        "options": [
          "A. Peraturan Pemerintah Pengganti Undang-Undang dalam keadaan damai",
          "B. Peraturan Pemerintah yang dibentuk untuk melaksanakan undang-undang",
          "C. Peraturan Presiden yang berlaku khusus untuk lembaga kementerian",
          "D. Peraturan Daerah Provinsi yang disusun bersama gubernur setempat",
          "E. Ketetapan Majelis Permusyawaratan Rakyat tentang haluan negara"
        ],
        "answer": "B",
        "explanation": "**Pasal 5 ayat (2) UUD 1945** menetapkan bahwa Presiden menetapkan **Peraturan Pemerintah (PP)** untuk menjalankan undang-undang sebagaimana mestinya."
      },
      {
        "pattern": "Pasal 6 & 6A",
        "question": "Syarat agar pasangan calon Presiden dan Wakil Presiden langsung dinyatakan menang pada putaran pertama menurut Pasal 6A ayat (3) UUD 1945 adalah memperoleh suara ....",
        "options": [
          "A. minimal tiga puluh persen di setiap provinsi yang ada di Indonesia",
          "B. terbanyak secara nasional tanpa syarat sebaran kemenangan di provinsi",
          "C. minimal lima puluh persen suara di ibu kota dan separuh jumlah provinsi",
          "D. lebih dari enam puluh persen suara nasional di seluruh pulau besar",
          "E. lebih dari lima puluh persen total suara dengan minimal dua puluh persen di lebih dari separuh provinsi"
        ],
        "answer": "E",
        "explanation": "**Pasal 6A ayat (3)** mensyaratkan perolehan suara **$>50\\%$** dari jumlah suara nasional dengan sedikitnya **$20\\%$** di setiap provinsi yang tersebar di **lebih dari setengah jumlah provinsi**."
      },
      {
        "pattern": "Pasal 7 & 7A–7C",
        "question": "Batas waktu maksimal bagi Mahkamah Konstitusi untuk memeriksa, mengadili, dan memutus pendapat DPR terkait dugaan pelanggaran hukum Presiden menurut Pasal 7B ayat (4) adalah ....",
        "options": [
          "A. empat belas hari kerja tanpa melalui pemeriksaan saksi di persidangan",
          "B. sembilan puluh hari setelah permintaan DPR diterima oleh Mahkamah Konstitusi",
          "C. tiga puluh hari sejak sidang paripurna DPR menyetujui usulan pemakzulan",
          "D. seratus dua puluh hari sejak dibentuknya panitia khusus hak angket",
          "E. enam puluh hari sejak berkas bukti pelanggaran diserahkan oleh kejaksaan"
        ],
        "answer": "B",
        "explanation": "Menurut **Pasal 7B ayat (4)**, MK wajib memutus pendapat DPR paling lama **90 hari** setelah permintaan DPR diterima MK (lalu MPR bersidang maksimal 30 hari)."
      },
      {
        "pattern": "Pasal 8–9",
        "question": "Apabila Wakil Presiden mengalami kekosongan jabatan di tengah masa jabatan, Presiden mengusulkan dua calon Wakil Presiden untuk dipilih oleh MPR dalam waktu paling lambat ....",
        "options": [
          "A. tiga puluh hari sejak jabatan wakil presiden dinyatakan kosong",
          "B. sembilan puluh hari melalui penyelenggaraan pemilihan umum ulang",
          "C. enam puluh hari setelah usulan dua nama calon diterima oleh MPR",
          "D. empat belas hari berdasarkan keputusan rapat kabinet bersama DPR",
          "E. tujuh hari kerja setelah disetujui oleh ketua mahkamah konstitusi"
        ],
        "answer": "C",
        "explanation": "Menurut **Pasal 8 ayat (2) UUD 1945**, selambat-lambatnya dalam waktu **60 hari**, MPR menyelenggarakan sidang untuk memilih Wakil Presiden dari dua calon yang diusulkan Presiden."
      },
      {
        "pattern": "Pasal 10–12",
        "question": "Pasal-pasal dalam kelompok Pasal 10 sampai Pasal 12 UUD 1945 yang tetap dipertahankan keasliannya tanpa pernah diamandemen adalah ....",
        "options": [
          "A. Pasal 11 dan Pasal 12 tentang persetujuan dewan dalam keadaan darurat",
          "B. Pasal 11 tentang perjanjian internasional dan pernyataan perang",
          "C. Pasal 10 dan Pasal 11 tentang kekuasaan tertinggi angkatan perang",
          "D. Pasal 10 tentang panglima tertinggi TNI dan Pasal 12 tentang keadaan bahaya",
          "E. seluruh pasal dari Pasal 10 sampai Pasal 12 tidak pernah diamandemen"
        ],
        "answer": "D",
        "explanation": "**Pasal 10** dan **Pasal 12** tidak pernah diamandemen, sedangkan **Pasal 11** mengalami perubahan pada Amandemen III dan IV."
      },
      {
        "pattern": "Pasal 13–15",
        "question": "Pasangan hak prerogatif Presiden dalam Pasal 14 UUD 1945 yang pelaksanaannya wajib memperhatikan pertimbangan Mahkamah Agung adalah pemberian ....",
        "options": [
          "A. grasi dan rehabilitasi setelah mendapat pertimbangan Mahkamah Agung",
          "B. grasi dan amnesti setelah terpidana menjalani separuh masa hukuman",
          "C. gelar dan tanda jasa kehormatan kepada tokoh pejuang kemerdekaan",
          "D. amnesti dan abolisi kepada kelompok pelaku tindak pidana politik",
          "E. abolisi dan rehabilitasi sebelum proses penyidikan perkara dimulai"
        ],
        "answer": "A",
        "explanation": "Ingat rumus **MA-GR** dan **DPR-AA**: Presiden memberi **grasi dan rehabilitasi** dengan pertimbangan **MA** (Pasal 14 ayat 1), serta **amnesti dan abolisi** dengan pertimbangan **DPR** (Pasal 14 ayat 2)."
      },
      {
        "pattern": "Pasal 16–17",
        "question": "Ketentuan mengenai pembentukan, pengubahan, dan pembubaran kementerian negara menurut Pasal 17 ayat (4) UUD 1945 diatur melalui ....",
        "options": [
          "A. peraturan pemerintah yang disusun oleh sekretariat kabinet",
          "B. peraturan menteri pendayagunaan aparatur negara dan reformasi birokrasi",
          "C. keputusan presiden yang ditetapkan pada awal pembentukan kabinet",
          "D. undang-undang yang dibentuk bersama oleh DPR dan Presiden",
          "E. ketetapan majelis permusyawaratan rakyat setiap lima tahun sekali"
        ],
        "answer": "D",
        "explanation": "**Pasal 17 ayat (4) UUD 1945** menetapkan bahwa pembentukan, pengubahan, dan pembubaran kementerian negara diatur dalam **undang-undang** (UU No. 39 Tahun 2008)."
      },
      {
        "pattern": "Pasal 18, 18A, 18B",
        "question": "Pengakuan negara terhadap kesatuan-kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya menurut Pasal 18B ayat (2) UUD 1945 berlaku sepanjang ....",
        "options": [
          "A. tidak menggunakan anggaran pendapatan dan belanja daerah setiap tahun",
          "B. memiliki wilayah hutan lindung yang terpisah dari kabupaten setempat",
          "C. masih hidup dan sesuai dengan perkembangan masyarakat serta prinsip NKRI",
          "D. telah didaftarkan secara resmi ke mahkamah internasional sebelum merdeka",
          "E. disetujui oleh seluruh organisasi masyarakat di tingkat provinsi"
        ],
        "answer": "C",
        "explanation": "**Pasal 18B ayat (2)** mengakui masyarakat hukum adat beserta hak tradisionalnya sepanjang **masih hidup dan sesuai dengan perkembangan masyarakat dan prinsip NKRI**."
      },
      {
        "pattern": "Pasal 19–22B",
        "question": "Apabila sebuah Rancangan Undang-Undang (RUU) telah disetujui bersama oleh DPR dan Presiden tetapi tidak disahkan oleh Presiden dalam waktu 30 hari, status RUU tersebut menurut Pasal 20 ayat (5) adalah ....",
        "options": [
          "A. batal secara hukum dan harus dibahas ulang pada masa sidang berikutnya",
          "B. berubah status menjadi peraturan pemerintah pengganti undang-undang",
          "C. ditunda pemberlakuannya hingga masa jabatan presiden berikutnya",
          "D. sah menjadi undang-undang dan wajib segera diundangkan",
          "E. dikembalikan kepada Dewan Perwakilan Daerah untuk dimintakan persetujuan"
        ],
        "answer": "D",
        "explanation": "**Pasal 20 ayat (5) UUD 1945** menegaskan bahwa RUU yang sudah disetujui bersama namun tidak disahkan Presiden dalam **30 hari** otomatis **sah menjadi undang-undang** dan wajib diundangkan."
      },
      {
        "pattern": "Pasal 22C–22D",
        "question": "Jumlah seluruh anggota Dewan Perwakilan Daerah (DPD) menurut Pasal 22C ayat (2) UUD 1945 tidak boleh melebihi ....",
        "options": [
          "A. seperlima dari jumlah seluruh pemilih tetap pada pemilu nasional",
          "B. seperempat dari jumlah anggota Majelis Permusyawaratan Rakyat",
          "C. dua pertiga dari jumlah anggota dewan perwakilan rakyat daerah",
          "D. setengah dari jumlah seluruh anggota Dewan Perwakilan Rakyat",
          "E. sepertiga dari jumlah seluruh anggota Dewan Perwakilan Rakyat"
        ],
        "answer": "E",
        "explanation": "**Pasal 22C ayat (2)** menetapkan anggota DPD dipilih dari setiap provinsi dengan jumlah yang sama dan totalnya **tidak lebih dari sepertiga ($1/3$) jumlah anggota DPR**."
      },
      {
        "pattern": "Pasal 22E",
        "question": "Sifat komisi pemilihan umum yang menyelenggarakan pemilu setiap lima tahun sekali menurut Pasal 22E ayat (5) UUD 1945 adalah ....",
        "options": [
          "A. perwakilan, berjenjang, dan diawasi langsung oleh mahkamah agung",
          "B. nasional, tetap, dan mandiri dalam melaksanakan seluruh tahapan pemilu",
          "C. terpusat, ad hoc, dan dibentuk khusus menjelang hari pemungutan suara",
          "D. otonom, terbatas, dan bertanggung jawab langsung kepada pimpinan partai",
          "E. sementara, daerah, dan berada di bawah koordinasi kementerian dalam negeri"
        ],
        "answer": "B",
        "explanation": "**Pasal 22E ayat (5) UUD 1945** menyebutkan bahwa pemilihan umum diselenggarakan oleh suatu komisi pemilihan umum yang bersifat **nasional, tetap, dan mandiri**."
      },
      {
        "pattern": "Pasal 23 & 23A–23G",
        "question": "Jika Dewan Perwakilan Rakyat tidak menyetujui Rancangan Anggaran Pendapatan dan Belanja Negara (RAPBN) yang diusulkan Presiden, langkah yang ditempuh pemerintah menurut Pasal 23 ayat (3) adalah ....",
        "options": [
          "A. memberlakukan anggaran darurat melalui penetapan peraturan presiden",
          "B. mengajukan permohonan sengketa anggaran kepada mahkamah konstitusi",
          "C. membubarkan dewan perwakilan rakyat dan mempercepat jadwal pemilu",
          "D. menunda seluruh pembayaran gaji pegawai negeri hingga tahun berikutnya",
          "E. menjalankan Anggaran Pendapatan dan Belanja Negara tahun yang lalu"
        ],
        "answer": "E",
        "explanation": "**Pasal 23 ayat (3) UUD 1945** menyatakan apabila DPR tidak menyetujui RAPBN yang diusulkan Presiden, pemerintah **menjalankan APBN tahun yang lalu**."
      },
      {
        "pattern": "Pasal 24 & 24A–24C",
        "question": "Sifat putusan Mahkamah Konstitusi dalam memutus sengketa kewenangan lembaga negara maupun pengujian undang-undang terhadap UUD menurut Pasal 24C ayat (1) adalah ....",
        "options": [
          "A. sementara dan masih dapat diajukan upaya banding ke mahkamah agung",
          "B. rekomendasi hukum yang memerlukan persetujuan presiden sebelum berlaku",
          "C. mengikat khusus bagi pihak pemohon tanpa berlaku bagi warga lainnya",
          "D. final sehingga langsung memperoleh kekuatan hukum tetap sejak diucapkan",
          "E. dapat dibatalkan melalui ketetapan majelis permusyawaratan rakyat"
        ],
        "answer": "D",
        "explanation": "**Pasal 24C ayat (1)** menegaskan bahwa putusan Mahkamah Konstitusi bersifat **final** (pertama dan terakhir) serta langsung mengikat."
      },
      {
        "pattern": "Pasal 25 & 25A",
        "question": "Ketentuan yang menegaskan bahwa Negara Kesatuan Republik Indonesia adalah sebuah negara kepulauan yang berciri Nusantara tercantum dalam ....",
        "options": [
          "A. Pasal 25 UUD 1945 tentang syarat pengangkatan dan pemberhentian hakim",
          "B. Pasal 33 ayat (3) UUD 1945 tentang penguasaan bumi dan air oleh negara",
          "C. Pasal 26 ayat (1) UUD 1945 tentang status warga negara Indonesia asli",
          "D. Pasal 18 ayat (1) UUD 1945 tentang pembagian wilayah provinsi dan kota",
          "E. Pasal 25A UUD 1945 hasil Amandemen Kedua tentang wilayah negara"
        ],
        "answer": "E",
        "explanation": "**Pasal 25A UUD 1945** menegaskan bahwa NKRI adalah sebuah **negara kepulauan yang berciri Nusantara** dengan batas dan hak yang ditetapkan undang-undang."
      },
      {
        "pattern": "Pasal 26–27",
        "question": "Hak setiap warga negara untuk memperoleh pekerjaan dan penghidupan yang layak bagi kemanusiaan dijamin secara langsung dalam UUD 1945 pada ....",
        "options": [
          "A. Pasal 26 ayat (2) tentang ketentuan penduduk yang bertempat tinggal",
          "B. Pasal 28D ayat (2) tentang hak memperoleh imbalan kerja yang adil",
          "C. Pasal 27 ayat (3) tentang kewajiban ikut serta dalam pembelaan negara",
          "D. Pasal 27 ayat (2) tentang hak atas pekerjaan dan penghidupan layak",
          "E. Pasal 27 ayat (1) tentang kesamaan kedudukan di dalam hukum"
        ],
        "answer": "D",
        "explanation": "**Pasal 27 ayat (2) UUD 1945** berbunyi: *Tiap-tiap warga negara berhak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan*."
      },
      {
        "pattern": "Pasal 28 & 28A–28J",
        "question": "Jaminan hak setiap orang untuk berkomunikasi, memperoleh informasi, serta mencari, memiliki, dan menyampaikan informasi diatur dalam UUD 1945 pada ....",
        "options": [
          "A. Pasal 28F tentang hak berkomunikasi dan memperoleh informasi publik",
          "B. Pasal 28H tentang hak hidup sejahtera lahir dan batin serta kesehatan",
          "C. Pasal 28C tentang hak mengembangkan diri melalui pemenuhan kebutuhan",
          "D. Pasal 28A tentang hak mempertahankan hidup dan kehidupannya",
          "E. Pasal 28B tentang hak membentuk keluarga dan melanjutkan keturunan"
        ],
        "answer": "A",
        "explanation": "**Pasal 28F UUD 1945** mengatur hak setiap orang untuk berkomunikasi dan memperoleh informasi untuk mengembangkan pribadi dan lingkungan sosialnya."
      },
      {
        "pattern": "Pasal 29",
        "question": "Pasal 29 UUD 1945 merupakan salah satu pasal yang tidak pernah diubah dalam empat kali amandemen, yang pada ayat (2) berisi jaminan negara atas ....",
        "options": [
          "A. penyeragaman tata cara perayaan hari besar keagamaan di tingkat daerah",
          "B. larangan pendirian tempat ibadah baru di lingkungan permukiman warga",
          "C. kewajiban pemerintah membiayai seluruh perjalanan ibadah ke luar negeri",
          "D. kemerdekaan tiap penduduk memeluk agama dan beribadat menurut agamanya",
          "E. kewenangan pemerintah menentukan keyakinan pribadi setiap penduduk"
        ],
        "answer": "D",
        "explanation": "**Pasal 29 ayat (2)** menjamin kemerdekaan tiap-tiap penduduk untuk **memeluk agamanya masing-masing dan beribadat** menurut agama dan kepercayaannya itu."
      },
      {
        "pattern": "Pasal 30",
        "question": "Menurut Pasal 30 ayat (4) UUD 1945, tugas utama Kepolisian Negara Republik Indonesia sebagai alat negara adalah ....",
        "options": [
          "A. mengerahkan komponen cadangan pada saat negara dalam keadaan perang",
          "B. mengawasi pelaksanaan perjanjian pertahanan dengan negara tetangga",
          "C. memimpin operasi militer gabungan di wilayah perairan perbatasan",
          "D. mempertahankan dan memelihara keutuhan wilayah dari agresi militer",
          "E. menjaga keamanan dan ketertiban masyarakat serta menegakkan hukum"
        ],
        "answer": "E",
        "explanation": "**Pasal 30 ayat (4)** menetapkan Polri bertugas menjaga **keamanan dan ketertiban masyarakat**, melindungi, mengayomi, melayani masyarakat, serta **menegakkan hukum**."
      },
      {
        "pattern": "Pasal 31–32",
        "question": "Besaran minimal anggaran pendidikan yang wajib diprioritaskan negara dalam APBN maupun APBD menurut Pasal 31 ayat (4) UUD 1945 adalah ....",
        "options": [
          "A. sepuluh persen dari total belanja rutin pegawai pemerintah pusat",
          "B. dua puluh lima persen dari penerimaan pajak penghasilan nasional",
          "C. dua puluh persen dari anggaran pendapatan dan belanja negara serta daerah",
          "D. tiga puluh persen dari sisa lebih perhitungan anggaran tahun berjalan",
          "E. lima belas persen dari dana alokasi umum yang ditransfer ke daerah"
        ],
        "answer": "C",
        "explanation": "**Pasal 31 ayat (4) UUD 1945** mewajibkan negara memprioritaskan anggaran pendidikan **sekurang-kurangnya 20%** dari APBN dan APBD."
      },
      {
        "pattern": "Pasal 33–34",
        "question": "Tanggung jawab negara terhadap fakir miskin dan anak-anak yang terlantar ditegaskan dalam Pasal 34 ayat (1) UUD 1945 dengan rumusan bahwa mereka ....",
        "options": [
          "A. dipelihara oleh negara melalui sistem jaminan dan perlindungan sosial",
          "B. dikumpulkan di balai latihan kerja tanpa memperoleh jaminan kesehatan",
          "C. diwajibkan mengikuti program transmigrasi ke pulau yang masih kosong",
          "D. diserahkan sepenuhnya kepada lembaga amal swasta di tiap daerah",
          "E. dibebaskan dari kewajiban menaati peraturan ketertiban umum kota"
        ],
        "answer": "A",
        "explanation": "**Pasal 34 ayat (1) UUD 1945** menegaskan bahwa **fakir miskin dan anak-anak yang terlantar dipelihara oleh negara**."
      },
      {
        "pattern": "Pasal 35–36C",
        "question": "Ketentuan mengenai Lambang Negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika ditambahkan ke dalam UUD 1945 pada Amandemen Kedua melalui ....",
        "options": [
          "A. Pasal 36B tentang lagu kebangsaan Indonesia Raya ciptaan W.R. Supratman",
          "B. Pasal 35 tentang bentuk dan warna bendera negara Sang Merah Putih",
          "C. Pasal 36A tentang lambang negara Garuda Pancasila dan semboyannya",
          "D. Pasal 36C tentang aturan lanjutan mengenai penggunaan simbol negara",
          "E. Pasal 36 tentang kedudukan Bahasa Indonesia sebagai bahasa negara"
        ],
        "answer": "C",
        "explanation": "**Pasal 36A UUD 1945** berbunyi: *Lambang Negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika*."
      },
      {
        "pattern": "Pasal 37 + Aturan Peralihan & Tambahan",
        "question": "Syarat sah pengambilan putusan MPR untuk mengubah pasal-pasal Undang-Undang Dasar menurut Pasal 37 ayat (4) UUD 1945 adalah disetujui oleh ....",
        "options": [
          "A. sekurang-kurangnya lima puluh persen ditambah satu dari seluruh anggota MPR",
          "B. seluruh pimpinan fraksi partai politik yang memiliki kursi di MPR",
          "C. minimal sepertiga dari seluruh anggota dewan perwakilan rakyat",
          "D. minimal dua pertiga dari jumlah anggota MPR yang hadir di sidang",
          "E. minimal tiga perempat dari jumlah anggota dewan perwakilan daerah"
        ],
        "answer": "A",
        "explanation": "Menurut **Pasal 37 UUD 1945**, usul diajukan min. $1/3$ anggota MPR, sidang dihadiri min. $2/3$ anggota MPR, dan putusan disetujui min. **$50\\% + 1$ dari seluruh anggota MPR**."
      }
    ],
    "6": [
      {
        "pattern": "Amandemen I (19 Oktober 1999)",
        "question": "Fokus utama perubahan konstitusi pada Amandemen Pertama UUD 1945 tanggal 19 Oktober 1999 adalah ....",
        "options": [
          "A. menghapus Dewan Pertimbangan Agung dan menetapkan anggaran pendidikan",
          "B. membatasi kekuasaan Presiden dan memperkuat fungsi legislasi DPR",
          "C. membentuk Mahkamah Konstitusi dan Dewan Perwakilan Daerah baru",
          "D. memasukkan daftar lengkap hak asasi manusia ke dalam batang tubuh",
          "E. memisahkan fungsi pertahanan TNI dengan fungsi keamanan Polri"
        ],
        "answer": "B",
        "explanation": "**Amandemen I (1999)** berfokus mengakhiri kekuasaan Presiden yang terlalu dominan (*executive heavy*) dengan membatasi masa jabatan Presiden maks. 2 periode dan mengalihkan kuasa membuat UU ke **DPR**."
      },
      {
        "pattern": "Amandemen II (18 Agustus 2000)",
        "question": "Berikut ini merupakan terobosan ketatanegaraan yang disahkan pada Amandemen Kedua UUD 1945 tanggal 18 Agustus 2000, kecuali ....",
        "options": [
          "A. pemisahan peran pertahanan TNI dan keamanan masyarakat Polri",
          "B. penguatan otonomi daerah dan pengakuan masyarakat hukum adat",
          "C. penetapan pemilihan Presiden dan Wakil Presiden secara langsung oleh rakyat",
          "D. penegasan NKRI sebagai negara kepulauan berciri Nusantara di Pasal 25A",
          "E. pencantuman katalog lengkap hak asasi manusia pada Pasal 28A–28J"
        ],
        "answer": "C",
        "explanation": "Pemilihan Presiden dan Wakil Presiden secara langsung oleh rakyat (**Pasal 6A**) disahkan pada **Amandemen Ketiga (2001)**, bukan Amandemen Kedua."
      },
      {
        "pattern": "Amandemen III (9 November 2001)",
        "question": "Lembaga-lembaga negara baru yang lahir dari pengesahan Amandemen Ketiga UUD 1945 pada 9 November 2001 adalah ....",
        "options": [
          "A. Komisi Pemilihan Umum, Bank Indonesia, dan Komisi Nasional HAM",
          "B. Dewan Perwakilan Daerah, Mahkamah Konstitusi, dan Komisi Yudisial",
          "C. Mahkamah Agung, Badan Pemeriksa Keuangan, dan Dewan Perwakilan Rakyat",
          "D. Dewan Pertimbangan Presiden, Komisi Pemberantasan Korupsi, dan Ombudsman",
          "E. Majelis Permusyawaratan Rakyat, Dewan Pertimbangan Agung, dan Kejaksaan"
        ],
        "answer": "B",
        "explanation": "**Amandemen III (2001)** melahirkan tiga lembaga baru dalam UUD 1945, yaitu **DPD, Mahkamah Konstitusi (MK), dan Komisi Yudisial (KY)**."
      },
      {
        "pattern": "Amandemen IV (10 Agustus 2002)",
        "question": "Salah satu ketentuan penting yang disahkan pada Amandemen Keempat UUD 1945 tanggal 10 Agustus 2002 adalah ....",
        "options": [
          "A. pembentukan Dewan Perwakilan Daerah untuk mewakili setiap provinsi",
          "B. penambahan bab khusus mengenai wilayah negara kepulauan Nusantara",
          "C. pengaturan syarat pengajuan usul pemakzulan Presiden oleh DPR",
          "D. pembatasan masa jabatan Presiden maksimal untuk dua kali masa jabatan",
          "E. kewajiban anggaran pendidikan minimal dua puluh persen dan penghapusan DPA"
        ],
        "answer": "E",
        "explanation": "**Amandemen IV (2002)** menghapus **DPA**, mewajibkan anggaran pendidikan **minimal 20%**, mengatur pilpres putaran kedua, serta menghapus bagian Penjelasan UUD."
      }
    ],
    "7": [
      {
        "pattern": "Sumber Hukum & Hukum Dasar (Pasal 2–3)",
        "question": "Perbedaan kedudukan antara Pancasila dan UUD NRI Tahun 1945 menurut Pasal 2 dan Pasal 3 UU No. 12 Tahun 2011 adalah ....",
        "options": [
          "A. Pancasila adalah hukum dasar tertulis, sedangkan UUD adalah sumber hukum",
          "B. Pancasila dapat diubah oleh DPR, sedangkan UUD hanya diubah oleh Presiden",
          "C. keduanya memiliki kedudukan sejajar dalam daftar urutan peraturan daerah",
          "D. Pancasila adalah sumber segala sumber hukum, sedangkan UUD adalah hukum dasar",
          "E. UUD berlaku untuk warga sipil, sedangkan Pancasila berlaku untuk aparatur"
        ],
        "answer": "D",
        "explanation": "**Pasal 2** menetapkan **Pancasila sebagai sumber segala sumber hukum negara**, sedangkan **Pasal 3** menetapkan **UUD 1945 sebagai hukum dasar** dalam peraturan perundang-undangan."
      },
      {
        "pattern": "1. UUD NRI Tahun 1945 (Urutan ke-1)",
        "question": "Dalam hierarki peraturan perundang-undangan Indonesia, UUD NRI Tahun 1945 menempati urutan pertama yang berfungsi sebagai ....",
        "options": [
          "A. aturan khusus yang hanya berlaku bagi lembaga tinggi di ibu kota",
          "B. peraturan pelaksana teknis yang diterbitkan oleh pemerintah pusat",
          "C. tolok ukur pengujian undang-undang oleh Mahkamah Konstitusi",
          "D. keputusan administratif presiden dalam keadaan darurat keuangan",
          "E. pedoman sementara sebelum disahkannya peraturan daerah provinsi"
        ],
        "answer": "C",
        "explanation": "Sebagai hukum dasar tertinggi (urutan ke-1), **UUD 1945** menjadi batu uji konstitusionalitas undang-undang di **Mahkamah Konstitusi**."
      },
      {
        "pattern": "2. Ketetapan MPR (Urutan ke-2)",
        "question": "Kedudukan Ketetapan MPR dalam hierarki peraturan perundang-undangan menurut Pasal 7 ayat (1) UU No. 12 Tahun 2011 berada di ....",
        "options": [
          "A. luar urutan hierarki karena seluruh ketetapan lama sudah dicabut",
          "B. bawah Undang-Undang dan sejajar dengan Peraturan Pemerintah",
          "C. urutan paling atas menggantikan kedudukan Undang-Undang Dasar",
          "D. bawah UUD NRI Tahun 1945 dan tepat di atas Undang-Undang/Perppu",
          "E. bawah Peraturan Presiden dan di atas Peraturan Daerah Provinsi"
        ],
        "answer": "D",
        "explanation": "**Ketetapan MPR** dimasukkan kembali pada **urutan ke-2** dalam UU No. 12 Tahun 2011, tepat di bawah UUD 1945 dan di atas UU/Perppu."
      },
      {
        "pattern": "3. Undang-Undang / Perppu (Urutan ke-3)",
        "question": "Peraturan Pemerintah Pengganti Undang-Undang (Perppu) memiliki kedudukan yang setara dengan Undang-Undang, namun wajib diajukan kepada DPR pada masa sidang berikutnya untuk ....",
        "options": [
          "A. diserahkan pelaksanaannya kepada kepala daerah di seluruh provinsi",
          "B. disahkan menjadi ketetapan majelis permusyawaratan rakyat",
          "C. mendapat persetujuan menjadi undang-undang atau harus dicabut",
          "D. diubah menjadi peraturan presiden apabila keadaan darurat sudah reda",
          "E. diuji kesesuaiannya terhadap peraturan daerah oleh Mahkamah Agung"
        ],
        "answer": "C",
        "explanation": "Berdasarkan **Pasal 22 UUD 1945**, Perppu setara UU dan wajib diajukan ke DPR pada persidangan berikut untuk **disetujui menjadi UU atau dicabut**."
      },
      {
        "pattern": "4. Peraturan Pemerintah / PP (Urutan ke-4)",
        "question": "Sifat pembentukan Peraturan Pemerintah (PP) yang menempati urutan keempat dalam hierarki peraturan perundang-undangan adalah ....",
        "options": [
          "A. dapat menambah ketentuan pidana baru di luar perintah undang-undang",
          "B. berlaku menggantikan undang-undang apabila terjadi krisis ekonomi",
          "C. dibentuk oleh dewan perwakilan rakyat tanpa persetujuan presiden",
          "D. bersifat delegatif untuk menjalankan perintah undang-undang induknya",
          "E. memiliki kedudukan lebih rendah dibandingkan peraturan daerah provinsi"
        ],
        "answer": "D",
        "explanation": "**Peraturan Pemerintah (PP)** bersifat delegatif untuk menjalankan undang-undang sebagaimana mestinya dan tidak boleh menyimpangi UU induknya."
      },
      {
        "pattern": "5. Peraturan Presiden / Perpres (Urutan ke-5)",
        "question": "Dalam urutan hierarki Pasal 7 ayat (1) UU No. 12 Tahun 2011, posisi Peraturan Presiden (Perpres) dibandingkan dengan Peraturan Daerah Provinsi adalah ....",
        "options": [
          "A. berada satu tingkat di bawah Peraturan Daerah Provinsi",
          "B. hanya berlaku di ibu kota negara sehingga tidak mengikat provinsi",
          "C. berada satu tingkat lebih tinggi di atas Peraturan Daerah Provinsi",
          "D. dapat dibatalkan oleh gubernur apabila bertentangan dengan adat",
          "E. berkedudukan sejajar dan saling melengkapi di tingkat daerah"
        ],
        "answer": "C",
        "explanation": "**Perpres** menempati **urutan ke-5**, berada satu tingkat **di atas Perda Provinsi** (urutan ke-6) dan Perda Kabupaten/Kota (urutan ke-7)."
      },
      {
        "pattern": "6. Perda Provinsi (Urutan ke-6) & 7. Perda Kab/Kota (Urutan ke-7)",
        "question": "Peraturan Daerah Kabupaten/Kota menempati urutan ketujuh dalam hierarki perundang-undangan dan dibentuk oleh ....",
        "options": [
          "A. Menteri Dalam Negeri berdasarkan usulan dari camat dan kepala desa",
          "B. Bupati atau Wali Kota secara sepihak tanpa melibatkan anggota dewan",
          "C. Gubernur bersama DPRD Provinsi untuk seluruh wilayah kabupaten",
          "D. DPRD Kabupaten/Kota dengan persetujuan bersama Bupati atau Wali Kota",
          "E. DPRD Provinsi bersama seluruh bupati dalam rapat koordinasi daerah"
        ],
        "answer": "D",
        "explanation": "**Perda Kabupaten/Kota** (urutan ke-7) dibentuk oleh **DPRD Kabupaten/Kota dengan persetujuan bersama Bupati/Wali Kota**."
      },
      {
        "pattern": "Peraturan Lain yang Diakui (Pasal 8) & Pembaruan UU No. 13/2022",
        "question": "Salah satu pembaruan penting dalam UU No. 13 Tahun 2022 sebagai perubahan kedua atas UU No. 12 Tahun 2011 adalah ....",
        "options": [
          "A. mencabut kewenangan Mahkamah Agung dalam menguji peraturan menteri",
          "B. memindahkan urutan Peraturan Daerah ke atas Peraturan Pemerintah",
          "C. menghapus keberadaan Peraturan Menteri dari sistem hukum nasional",
          "D. melarang penggunaan tanda tangan elektronik dalam pengesahan aturan",
          "E. melegalkan penggunaan metode Omnibus dan partisipasi publik bermakna"
        ],
        "answer": "E",
        "explanation": "**UU No. 13 Tahun 2022** melegalkan metode **Omnibus** dalam penyusunan regulasi, proses elektronik, serta memperkuat **partisipasi masyarakat yang bermakna** (*meaningful participation*)."
      },
      {
        "pattern": "Asas-Asas Penyelesaian Konflik Norma",
        "question": "Apabila terdapat dua undang-undang yang sederajat mengatur hal yang sama, di mana satu bersifat umum dan satu lagi bersifat khusus untuk bidang tertentu, asas hukum yang berlaku adalah ....",
        "options": [
          "A. Lex Specialis Derogat Legi Generali yang memenangkan aturan khusus",
          "B. Lex Posterior Derogat Legi Priori yang memenangkan aturan lebih lama",
          "C. asas praduga sah hingga peraturan lama dicabut oleh pengadilan",
          "D. asas desentralisasi yang menyerahkan pilihan aturan kepada daerah",
          "E. Lex Superior Derogat Legi Inferiori yang memenangkan aturan lebih tinggi"
        ],
        "answer": "A",
        "explanation": "**Lex Specialis Derogat Legi Generali** berarti aturan hukum yang **bersifat khusus mengesampingkan aturan yang bersifat umum** pada tingkatan yang sederajat."
      }
    ]
  },
  "TWK-06": {
    "0": [
      {
        "question": "Undang-undang pertama yang mengesahkan prinsip negara kepulauan dari Deklarasi Djuanda 1957 ke dalam hukum nasional Indonesia adalah ....",
        "options": [
          "A. UU No. 17 Tahun 1985 tentang ratifikasi konvensi hukum laut PBB",
          "B. UU No. 24 Tahun 2009 tentang bendera, bahasa, dan lambang negara",
          "C. UU No. 4/Prp/1960 tentang perairan Indonesia selebar dua belas mil",
          "D. UU No. 43 Tahun 2008 tentang pengelolaan wilayah perbatasan negara",
          "E. UU No. 23 Tahun 2014 tentang pembagian urusan pemerintahan daerah"
        ],
        "answer": "C",
        "explanation": "Deklarasi Djuanda 13 Desember 1957 dikukuhkan pertama kali menjadi undang-undang melalui **UU No. 4/Prp/1960** tentang Perairan Indonesia."
      },
      {
        "question": "Dalam sejarah perjuangan penyatuan wilayah daratan NKRI setelah kemerdekaan, wilayah Irian Barat resmi kembali ke pangkuan Indonesia melalui pelaksanaan Penentuan Pendapat Rakyat (Pepera) pada tahun ....",
        "options": [
          "A. 1957 bertepatan dengan diumumkannya deklarasi wilayah perairan",
          "B. 1950 bersamaan dengan pembubaran negara serikat menjadi kesatuan",
          "C. 1976 ketika integrasi wilayah bekas koloni Portugis disahkan",
          "D. 1969 yang hasilnya kemudian dikukuhkan oleh Majelis Umum PBB",
          "E. 1962 saat penandatanganan persetujuan peralihan kekuasaan di New York"
        ],
        "answer": "D",
        "explanation": "Melalui Persetujuan New York 1962 dan **Pepera tahun 1969**, wilayah Irian Barat (Papua) resmi dikukuhkan PBB sebagai bagian sah dari NKRI."
      }
    ],
    "1": [
      {
        "pattern": "Perairan Pedalaman & Kepulauan (Internal & Archipelagic Waters)",
        "question": "Status kedaulatan Indonesia atas perairan yang berada di sisi dalam garis pangkal lurus kepulauan menurut UNCLOS 1982 adalah ....",
        "options": [
          "A. perairan bebas internasional yang boleh dilalui kapal perang tanpa aturan",
          "B. zona penyangga bersama dengan negara tetangga yang berbatasan langsung",
          "C. hak berdaulat terbatas hanya untuk penangkapan ikan oleh nelayan lokal",
          "D. yurisdiksi pengawasan khusus di bidang kepabeanan dan keimigrasian saja",
          "E. kedaulatan mutlak dan penuh meliputi air, ruang udara, dan dasar laut"
        ],
        "answer": "E",
        "explanation": "Pada **Perairan Pedalaman dan Kepulauan**, negara pantai memiliki **kedaulatan penuh** (*sovereignty*) atas kolom air, ruang udara, dasar laut, dan tanah di bawahnya."
      },
      {
        "pattern": "Laut Teritorial (Territorial Sea)",
        "question": "Batas lebar Laut Teritorial Indonesia diukur dari garis pangkal kepulauan menurut ketentuan UNCLOS 1982 adalah sejauh ....",
        "options": [
          "A. dua belas mil laut dengan kedaulatan penuh dan hak lintas damai asing",
          "B. dua puluh empat mil laut sebagai wilayah pengawasan bea cukai",
          "C. tiga mil laut mengikuti batas perairan kolonial sebelum merdeka",
          "D. dua ratus mil laut untuk pemanfaatan kekayaan sumber daya perikanan",
          "E. tiga ratus lima puluh mil laut mencakup seluruh dasar laut landas benua"
        ],
        "answer": "A",
        "explanation": "**Laut Teritorial** diukur hingga **12 mil laut** dari garis pangkal, di mana Indonesia berdaulat penuh namun kapal asing memiliki hak **lintas damai** (*innocent passage*)."
      },
      {
        "pattern": "Zona Tambahan (Contiguous Zone)",
        "question": "Pada wilayah Zona Tambahan yang membentang hingga 24 mil laut dari garis pangkal, kewenangan hukum yang dimiliki negara pantai meliputi pengawasan di bidang ....",
        "options": [
          "A. pertahanan udara, latihan tempur militer, dan penutupan jalur kapal",
          "B. penetapan pajak penghasilan bagi seluruh awak kapal dagang asing",
          "C. eksplorasi tambang minyak bumi dan pemasangan pipa bawah laut",
          "D. bea cukai, fiskal, imigrasi, dan sanitasi untuk mencegah pelanggaran",
          "E. larangan mutlak bagi pesawat sipil asing melintas di ruang udaranya"
        ],
        "answer": "D",
        "explanation": "Di **Zona Tambahan** (hingga **24 mil laut**), negara pantai memiliki yurisdiksi pengawasan khusus untuk **4 bidang: Bea Cukai, Fiskal, Imigrasi, dan Sanitasi**."
      },
      {
        "pattern": "Zona Ekonomi Eksklusif (ZEE)",
        "question": "Kewajiban negara pantai terhadap negara lain di wilayah Zona Ekonomi Eksklusif (ZEE) sejauh 200 mil laut menurut UNCLOS 1982 adalah tetap menghormati ....",
        "options": [
          "A. kebebasan pelayaran, penerbangan, dan pemasangan kabel bawah laut",
          "B. hak patroli bersenjata negara asing mengawal kapal dagang di zona itu",
          "C. hak perusahaan asing mengebor minyak lepas pantai tanpa kontrak kerja",
          "D. kewenangan negara asing membangun pulau buatan untuk pangkalan militer",
          "E. hak kapal nelayan asing menangkap ikan tanpa izin di zona tersebut"
        ],
        "answer": "A",
        "explanation": "Di **ZEE** (hingga **200 mil laut**), Indonesia memiliki **hak berdaulat** atas sumber daya alamnya, tetapi negara lain tetap bebas berlayar, terbang, dan memasang kabel/pipa bawah laut."
      },
      {
        "pattern": "Landas Kontinen (Continental Shelf)",
        "question": "Perbedaan utama objek hak berdaulat Indonesia pada Landas Kontinen dibandingkan dengan Zona Ekonomi Eksklusif (ZEE) adalah ....",
        "options": [
          "A. Landas Kontinen hanya mengatur ruang udara di atas laut lepas",
          "B. Landas Kontinen membatasi pelayaran kapal niaga negara sahabat",
          "C. Landas Kontinen berlaku paling jauh hanya dua puluh empat mil laut",
          "D. Landas Kontinen mencakup hak penangkapan ikan di permukaan laut",
          "E. Landas Kontinen berfokus pada dasar laut dan tanah di bawahnya hingga 350 mil"
        ],
        "answer": "E",
        "explanation": "**Landas Kontinen** memberikan **hak berdaulat** atas kekayaan alam di **dasar laut dan tanah di bawahnya** hingga 200 mil laut (dapat diperluas hingga **350 mil laut**)."
      }
    ],
    "2": [
      {
        "question": "Dalam sistem pemerintahan presidensial Indonesia, kedudukan menteri-menteri negara menurut Pasal 17 UUD 1945 adalah ....",
        "options": [
          "A. tidak dapat diberhentikan oleh Presiden sebelum masa jabatan lima tahun",
          "B. diangkat, diberhentikan, dan bertanggung jawab langsung kepada Presiden",
          "C. dipilih oleh partai pemenang pemilu dan bertanggung jawab kepada DPR",
          "D. diusulkan oleh Dewan Perwakilan Daerah dan dilantik oleh Ketua MPR",
          "E. memegang kekuasaan membentuk undang-undang bersama Mahkamah Agung"
        ],
        "answer": "B",
        "explanation": "Ciri sistem presidensial Indonesia (**Pasal 17 UUD 1945**) adalah menteri diangkat, diberhentikan, dan **bertanggung jawab langsung kepada Presiden**."
      },
      {
        "question": "Pemerintah pusat menugaskan pemerintah desa untuk melaksanakan program pendataan keluarga miskin lengkap dengan dana dan perlengkapannya. Asas pemerintahan daerah yang diterapkan adalah ....",
        "options": [
          "A. otonomi khusus karena desa memiliki sejarah keistimewaan tertentu",
          "B. dekonsentrasi karena dilimpahkan melalui gubernur sebagai wakil pusat",
          "C. sentralisasi karena seluruh petugas pendata didatangkan dari ibu kota",
          "D. tugas pembantuan karena ada penugasan dari pusat disertai pembiayaan",
          "E. desentralisasi karena desa berhak menentukan tarif pajak sendiri"
        ],
        "answer": "D",
        "explanation": "**Tugas pembantuan** (*medebewind*) adalah penugasan dari pemerintah pusat atau provinsi kepada daerah lebih rendah atau desa **disertai pembiayaan, sarana, dan SDM**."
      }
    ],
    "3": [
      {
        "pattern": "Makna Bhinneka Tunggal Ika",
        "question": "Semboyan Bhinneka Tunggal Ika diambil dari kitab Kakawin Sutasoma karangan Mpu Tantular pada masa Kerajaan Majapahit, yang pada awalnya ditulis untuk mengajarkan toleransi antara ....",
        "options": [
          "A. pemeluk agama Buddha dan pemeluk agama Hindu Siwa agar hidup rukun",
          "B. prajurit darat kerajaan dan pasukan laut yang menjaga selat perdagangan",
          "C. pedagang lokal nusantara dan pedagang asing yang singgah di pelabuhan",
          "D. golongan bangsawan istana dan masyarakat petani di wilayah pedesaan",
          "E. kerajaan-kerajaan maritim di Sumatra dan kerajaan agraris di Jawa"
        ],
        "answer": "A",
        "explanation": "Dalam **Kakawin Sutasoma** karya Mpu Tantular, *Bhinneka Tunggal Ika* awalnya merujuk pada kerukunan antara umat **Buddha** dan **Hindu Siwa** (*Jinatwa kalawan Siwatatwa tunggal*)."
      },
      {
        "pattern": "Primordialisme & Etnosentrisme",
        "question": "Sikap seseorang yang menilai kebiasaan dan budaya suku lain menggunakan ukuran budayanya sendiri serta menganggap budayanya paling tinggi disebut ....",
        "options": [
          "A. pluralisme yang mengakui keberadaan berbagai kelompok masyarakat",
          "B. etnosentrisme yang merendahkan budaya lain berdasarkan standar budayanya",
          "C. asimilasi yang meleburkan dua budaya menjadi satu kebudayaan baru",
          "D. integrasi sosial yang menyatukan perbedaan dalam kesepakatan bersama",
          "E. akulturasi yang memadukan dua unsur kebudayaan tanpa menghilangkan ciri asli"
        ],
        "answer": "B",
        "explanation": "**Etnosentrisme** adalah sikap menilai kebudayaan lain memakai standar budaya sendiri dan menganggap budayanya paling unggul."
      },
      {
        "pattern": "Stereotip & Prasangka Sosial",
        "question": "Memberikan cap atau pelabelan sifat negatif secara pukul rata kepada seluruh anggota suatu kelompok suku tertentu tanpa bukti objektif disebut ....",
        "options": [
          "A. mobilitas sosial yang mengubah kedudukan warga di masyarakat",
          "B. kearifan lokal yang diwariskan oleh para tetua adat daerah",
          "C. stereotip yang memicu prasangka dan keretakan antarwarga",
          "D. konsensus sosial yang lahir dari musyawarah antarwarga",
          "E. moderasi beragama yang menjaga keseimbangan hidup bersama"
        ],
        "answer": "C",
        "explanation": "**Stereotip** adalah pelabelan sifat tertentu secara serampangan terhadap suatu kelompok, yang dapat memicu **prasangka** (*prejudice*) dan konflik sosial."
      },
      {
        "pattern": "Kearifan Lokal Pengikat Bhinneka",
        "question": "Tradisi kearifan lokal masyarakat Dayak di Kalimantan Tengah yang mengajarkan hidup rukun berdampingan dalam satu bangunan besar meskipun berbeda agama dan latar belakang adalah ....",
        "options": [
          "A. Mapalus sebagai tradisi tolong-menolong masyarakat di Minahasa",
          "B. Rumah Betang sebagai simbol kebersamaan dan musyawarah warga",
          "C. Dalihan Na Tolu sebagai sistem kekerabatan adat masyarakat Batak",
          "D. Pela Gandong sebagai ikatan sumpah persaudaraan antarnegeri di Maluku",
          "E. Subak sebagai sistem pengairan sawah berbasis gotong royong di Bali"
        ],
        "answer": "B",
        "explanation": "**Rumah Betang** adalah kearifan lokal masyarakat **Dayak (Kalimantan Tengah)** yang melambangkan kerukunan dan toleransi dalam keberagaman."
      }
    ],
    "4": [
      {
        "pattern": "Pasal 18 UUD 1945 (Desentralisasi & Pemda)",
        "question": "Prinsip penyelenggaraan otonomi daerah yang diatur dalam Pasal 18 ayat (5) UUD 1945 adalah pemerintah daerah menjalankan ....",
        "options": [
          "A. otonomi sementara yang hanya berlaku pada masa transisi pemilu",
          "B. otonomi terbatas yang seluruh peraturannya disusun oleh pemerintah pusat",
          "C. otonomi seluas-luasnya kecuali urusan yang oleh UU menjadi urusan pusat",
          "D. otonomi khusus bagi seluruh kabupaten tanpa perbedaan kewenangan",
          "E. otonomi mutlak termasuk wewenang mencetak mata uang daerah sendiri"
        ],
        "answer": "C",
        "explanation": "**Pasal 18 ayat (5)** menetapkan pemerintah daerah menjalankan **otonomi seluas-luasnya**, kecuali urusan pemerintahan yang oleh UU ditentukan sebagai urusan Pemerintah Pusat."
      },
      {
        "pattern": "Pasal 18A & 18B UUD 1945 (Hubungan Pusat–Daerah & Pengakuan Khusus)",
        "question": "Berdasarkan Pasal 18A ayat (2) UUD 1945, hubungan keuangan, pelayanan umum, serta pemanfaatan sumber daya alam antara pemerintah pusat dan daerah diatur dan dilaksanakan secara ....",
        "options": [
          "A. sementara mengikuti keputusan asosiasi pemerintah kabupaten seluruh Indonesia",
          "B. adil dan selaras berdasarkan undang-undang yang berlaku nasional",
          "C. tertutup melalui perjanjian rahasia antara menteri dan kepala daerah",
          "D. seragam tanpa memperhatikan luas wilayah maupun jumlah penduduk",
          "E. terpisah sepenuhnya tanpa dana perimbangan dari anggaran negara"
        ],
        "answer": "B",
        "explanation": "**Pasal 18A ayat (2)** mengamanatkan hubungan keuangan, pelayanan umum, dan pemanfaatan SDA pusat–daerah diatur dan dilaksanakan secara **adil dan selaras berdasarkan UU**."
      },
      {
        "pattern": "3 Asas Penyelenggaraan Daerah (UU No. 23/2014)",
        "question": "Penyerahan urusan pemerintahan oleh pemerintah pusat kepada daerah otonom berdasarkan asas otonomi menurut UU No. 23 Tahun 2014 disebut ....",
        "options": [
          "A. tugas pembantuan kepada desa untuk kegiatan tertentu",
          "B. privatisasi layanan publik kepada badan usaha milik swasta",
          "C. dekonsentrasi kepada gubernur selaku wakil pemerintah pusat",
          "D. sentralisasi penuh pada kementerian teknis di ibu kota",
          "E. desentralisasi yang melahirkan daerah otonom mengatur urusannya"
        ],
        "answer": "E",
        "explanation": "**Desentralisasi** adalah penyerahan urusan pemerintahan oleh Pemerintah Pusat kepada **daerah otonom** berdasarkan asas otonomi."
      },
      {
        "pattern": "Klasifikasi Urusan Pemerintahan (Pasal 9–15 UU No. 23/2014)",
        "question": "Urusan pemerintahan di bidang pariwisata, pertanian, dan kelautan menurut klasifikasi dalam UU No. 23 Tahun 2014 termasuk ke dalam jenis ....",
        "options": [
          "A. urusan konkuren pilihan yang disesuaikan dengan potensi unggulan daerah",
          "B. urusan pemerintahan umum yang menjadi kewenangan langsung presiden",
          "C. urusan konkuren wajib yang berkaitan langsung dengan pelayanan dasar",
          "D. urusan khusus yang hanya boleh dijalankan oleh daerah istimewa",
          "E. urusan absolut yang sepenuhnya dikelola oleh pemerintah pusat"
        ],
        "answer": "A",
        "explanation": "Kelautan, pariwisata, pertanian, dan kehutanan masuk **urusan konkuren pilihan** yang dikembangkan sesuai potensi tiap daerah."
      },
      {
        "pattern": "Daerah Khusus & Istimewa: Aceh (UU No. 11/2006)",
        "question": "Kewenangan khusus yang dimiliki Provinsi Aceh berdasarkan UU No. 11 Tahun 2006 tentang Pemerintahan Aceh adalah ....",
        "options": [
          "A. menjalin perjanjian pertahanan militer langsung dengan negara asing",
          "B. menentukan kebijakan politik luar negeri tanpa persetujuan presiden",
          "C. menerbitkan mata uang lokal sendiri untuk transaksi perdagangan daerah",
          "D. menerapkan Syariat Islam dan membentuk partai politik lokal di Aceh",
          "E. menghapus kewenangan pengadilan negeri pada perkara pidana umum"
        ],
        "answer": "D",
        "explanation": "Berdasarkan **UU No. 11 Tahun 2006**, Aceh memiliki otonomi khusus untuk menerapkan **Syariat Islam** (Qanun & Mahkamah Syar'iyah), membentuk **partai politik lokal**, dan memiliki Wali Nanggroe."
      },
      {
        "pattern": "Daerah Istimewa: D.I. Yogyakarta (UU No. 13/2012)",
        "question": "Bentuk keistimewaan tata cara pengisian jabatan Kepala Daerah dan Wakil Kepala Daerah di Daerah Istimewa Yogyakarta menurut UU No. 13 Tahun 2012 adalah ....",
        "options": [
          "A. dijabat secara bergantian setiap tahun oleh para bupati di wilayah Yogyakarta",
          "B. ditunjuk langsung oleh Presiden setiap lima tahun tanpa pertimbangan rakyat",
          "C. ditetapkan langsung dari Sultan Hamengku Buwono dan Adipati Paku Alam yang bertakhta",
          "D. dipilih melalui pemilihan kepala daerah langsung dua putaran seperti provinsi lain",
          "E. dipilih oleh anggota dewan perwakilan rakyat daerah secara tertutup"
        ],
        "answer": "C",
        "explanation": "**UU No. 13 Tahun 2012** menetapkan Gubernur DIY dijabat melalui **penetapan** oleh **Sultan Hamengku Buwono** yang bertakhta dan Wakil Gubernur oleh **Adipati Paku Alam** yang bertakhta."
      },
      {
        "pattern": "Daerah Khusus: DKI Jakarta / DKJ (UU No. 29/2007 jo. UU No. 2/2024)",
        "question": "Kekhususan struktur pemerintahan daerah di wilayah Jakarta dibandingkan provinsi biasa di Indonesia adalah ....",
        "options": [
          "A. wali kota dipilih langsung oleh warga tanpa bertanggung jawab kepada gubernur",
          "B. setiap kecamatan memiliki dewan perwakilan rakyat daerah tersendiri",
          "C. pemerintah provinsi tidak wajib menyampaikan laporan keuangan kepada BPK",
          "D. otonomi berada di tingkat provinsi sehingga kota dan kabupaten bersifat administratif",
          "E. gubernur diangkat langsung oleh presiden tanpa melalui pemilihan umum"
        ],
        "answer": "D",
        "explanation": "Otonomi daerah di Jakarta berada **pada tingkat Provinsi**, sehingga wali kota/bupati bersifat administratif (diangkat Gubernur) dan tidak ada DPRD Kabupaten/Kota."
      },
      {
        "pattern": "Daerah Otsus Papua & DOB (UU No. 21/2001 jo. UU No. 2/2021) serta IKN (UU No. 3/2022 jo. UU No. 21/2023)",
        "question": "Lembaga representasi kultural Orang Asli Papua (OAP) yang memiliki wewenang khusus dalam perlindungan hak-hak adat di Tanah Papua menurut UU Otonomi Khusus Papua adalah ....",
        "options": [
          "A. Lembaga Wali Nanggroe yang mengatur hukum adat di seluruh provinsi",
          "B. Majelis Rakyat Papua sebagai perwakilan kultural masyarakat adat",
          "C. Komisi Pengawas Dana Otonomi Khusus tingkat kabupaten",
          "D. Otorita Khusus Pembangunan Wilayah Adat Papua Terpadu",
          "E. Dewan Perwakilan Daerah perwakilan wilayah timur Indonesia"
        ],
        "answer": "B",
        "explanation": "**Majelis Rakyat Papua (MRP)** adalah lembaga representasi kultural Orang Asli Papua yang berfungsi melindungi hak-hak masyarakat adat Papua."
      }
    ],
    "5": [
      {
        "pattern": "Arsitektur Sishankamrata (Pasal 30 UUD 1945, UU 3/2002, UU 23/2019)",
        "question": "Dalam struktur Sishankamrata, pihak yang ditetapkan sebagai Komponen Utama dalam menjaga keamanan dan ketertiban masyarakat serta menegakkan hukum adalah ....",
        "options": [
          "A. Satuan Polisi Pamong Praja di bawah komando kepala daerah",
          "B. anggota Komponen Cadangan yang telah lulus pelatihan dasar militer",
          "C. Tentara Nasional Indonesia Angkatan Darat di wilayah teritorial",
          "D. Kepolisian Negara Republik Indonesia di seluruh wilayah NKRI",
          "E. masyarakat sipil terlatih yang tergabung dalam organisasi pemuda"
        ],
        "answer": "D",
        "explanation": "Dalam **Pasal 30 UUD 1945**, **TNI** berperan utama dalam pertahanan negara, sedangkan **Polri** berperan utama menjaga kamtibmas dan menegakkan hukum."
      },
      {
        "pattern": "Ancaman Bidang Ideologi",
        "question": "Upaya penyebaran paham ekstrem yang mengajak warga menolak dasar negara Pancasila dan menggantinya dengan sistem ideologi lain termasuk dalam kategori ancaman di bidang ....",
        "options": [
          "A. ideologi yang mengancam dasar filsafat dan pemersatu bangsa",
          "B. ekonomi yang menghambat pertumbuhan investasi di dalam negeri",
          "C. sosial budaya yang mengikis pelestarian kesenian daerah",
          "D. teknologi informasi yang merusak perangkat keras pusat data",
          "E. pertahanan militer yang menyerang pos penjagaan perbatasan"
        ],
        "answer": "A",
        "explanation": "Gerakan atau paham ekstrem yang berupaya mengganti **Pancasila** sebagai dasar negara merupakan bentuk nyata **ancaman di bidang ideologi**."
      },
      {
        "pattern": "Ancaman Bidang Politik",
        "question": "Praktik politik uang saat pemilihan umum serta campur tangan negara asing yang menekan kebijakan dalam negeri Indonesia merupakan contoh ancaman pada dimensi ....",
        "options": [
          "A. ekonomi karena menyebabkan kenaikan harga kebutuhan pokok",
          "B. teknologi karena melumpuhkan jaringan telekomunikasi nasional",
          "C. geografis karena menggeser patok batas wilayah daratan",
          "D. politik karena merusak kedaulatan dan proses demokrasi negara",
          "E. sosial budaya karena mengubah pola pergaulan generasi muda"
        ],
        "answer": "D",
        "explanation": "Tekanan diplomatik/intervensi asing serta praktik politik uang dan separatisme politik termasuk **ancaman di bidang politik**."
      },
      {
        "pattern": "Ancaman Bidang Ekonomi",
        "question": "Strategi utama pemerintah Indonesia untuk mengatasi ancaman ketergantungan impor bahan baku dan meningkatkan nilai tambah sumber daya alam di dalam negeri adalah ....",
        "options": [
          "A. menghapus anggaran subsidi untuk sektor pangan dan energi rakyat",
          "B. menyerahkan pengelolaan seluruh sumber daya alam kepada asing",
          "C. membuka impor barang konsumsi seluas-luasnya tanpa bea masuk",
          "D. menghentikan seluruh kegiatan ekspor produk pertanian ke luar negeri",
          "E. melakukan hilirisasi industri nasional dan melindungi produk UMKM"
        ],
        "answer": "E",
        "explanation": "**Hilirisasi industri**, kemandirian pangan/energi, serta perlindungan **UMKM dan produk dalam negeri (P3DN)** adalah strategi menghadapi **ancaman ekonomi**."
      },
      {
        "pattern": "Ancaman Bidang Sosial Budaya",
        "question": "Gaya hidup konsumtif berlebihan, sikap individualistis yang mengikis gotong royong, serta lunturnya minat generasi muda terhadap bahasa daerah merupakan ancaman di bidang ....",
        "options": [
          "A. pertahanan militer karena melemahkan kesiapan pasukan cadangan",
          "B. hukum acara karena memperlambat penyelesaian perkara perdata",
          "C. politik luar negeri karena mengurangi pengaruh diplomasi negara",
          "D. sosial budaya karena menggerus jati diri dan kepribadian bangsa",
          "E. moneter karena menurunkan nilai tukar mata uang di pasar global"
        ],
        "answer": "D",
        "explanation": "Individualisme ekstrem, konsumerisme, dan lunturnya budaya lokal merupakan bentuk **ancaman di bidang sosial budaya**."
      },
      {
        "pattern": "Ancaman Bidang Pertahanan & Keamanan (Hankam) & Siber",
        "question": "Langkah pencegahan utama yang ditempuh pemerintah untuk menghadapi ancaman peretasan infrastruktur kritis dan pencurian data kependudukan warga negara adalah ....",
        "options": [
          "A. melarang instansi pemerintah menggunakan sistem layanan digital",
          "B. menghapus aturan perlindungan data pribadi agar mudah diakses",
          "C. mematikan seluruh layanan internet publik di wilayah perbatasan",
          "D. memindahkan seluruh server data negara ke perusahaan swasta asing",
          "E. menegakkan UU Pelindungan Data Pribadi dan memperkuat keamanan siber"
        ],
        "answer": "E",
        "explanation": "Ancaman siber dihadapi dengan penegakan **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)** dan penguatan pertahanan siber nasional (**BSSN**)."
      }
    ],
    "6": [
      {
        "pattern": "UU No. 24 Tahun 2009",
        "question": "Sikap yang wajib dilakukan oleh setiap orang yang hadir pada saat lagu kebangsaan Indonesia Raya diperdengarkan atau dinyanyikan dalam acara resmi menurut UU No. 24 Tahun 2009 adalah ....",
        "options": [
          "A. duduk tenang sambil tetap melanjutkan pencatatan jalannya rapat",
          "B. berdiri tegak dengan sikap hormat sempurna hingga lagu selesai",
          "C. menyanyikan bait pertama saja lalu langsung memberikan tepuk tangan",
          "D. mengangkat tangan kanan ke arah bendera meskipun di luar ruangan",
          "E. berjalan perlahan menuju tempat duduk yang telah disediakan panitia"
        ],
        "answer": "B",
        "explanation": "Berdasarkan **UU No. 24 Tahun 2009**, setiap orang yang hadir saat lagu kebangsaan berkumandang wajib **berdiri tegak dengan sikap hormat**."
      },
      {
        "pattern": "UU No. 3 Tahun 2002",
        "question": "Menurut UU No. 3 Tahun 2002 tentang Pertahanan Negara, perbedaan tugas utama antara TNI dan Polri dalam menjaga keselamatan bangsa adalah ....",
        "options": [
          "A. TNI mengatur lalu lintas kota, sedangkan Polri mengawal wilayah udara",
          "B. TNI menjaga ketertiban unjuk rasa, sedangkan Polri mengurus imigrasi",
          "C. TNI menghadapi ancaman pertahanan militer, sedangkan Polri menjaga kamtibmas",
          "D. TNI menyidik tindak pidana korupsi, sedangkan Polri memimpin operasi perang",
          "E. TNI menangani kejahatan jalanan, sedangkan Polri menjaga batas laut"
        ],
        "answer": "C",
        "explanation": "**UU No. 3 Tahun 2002** membedakan peran **TNI** sebagai alat **pertahanan negara** dan **Polri** sebagai penjaga **keamanan dan ketertiban masyarakat**."
      },
      {
        "pattern": "UU No. 23 Tahun 2019",
        "question": "Salah satu saluran keikutsertaan warga negara dalam upaya bela negara yang diatur dalam UU No. 23 Tahun 2019 adalah ....",
        "options": [
          "A. pembukaan usaha perdagangan bebas di kawasan perbatasan darat",
          "B. keanggotaan wajib dalam organisasi partai politik tingkat daerah",
          "C. pembentukan satuan pengamanan bersenjata di lingkungan perumahan",
          "D. pendidikan kewarganegaraan dan pengabdian sesuai dengan profesi",
          "E. pengelolaan anggaran dana desa secara mandiri oleh karang taruna"
        ],
        "answer": "D",
        "explanation": "**UU No. 23 Tahun 2019** menetapkan keikutsertaan bela negara melalui **pendidikan kewarganegaraan**, pelatihan dasar kemiliteran wajib, pengabdian prajurit TNI, dan **pengabdian sesuai profesi**."
      },
      {
        "pattern": "UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001",
        "question": "Penerimaan gratifikasi oleh pegawai negeri atau penyelenggara negara dianggap sebagai suap apabila berhubungan dengan jabatannya dan ....",
        "options": [
          "A. telah dilaporkan kepada Komisi Pemberantasan Korupsi dalam seminggu",
          "B. nilainya kurang dari lima ratus ribu rupiah dalam bentuk makanan",
          "C. berlawanan dengan kewajiban atau tugasnya serta tidak dilaporkan ke KPK",
          "D. diberikan oleh anggota keluarga inti pada saat acara keagamaan",
          "E. diserahkan di hadapan panitia pengawas internal instansi pemerintah"
        ],
        "answer": "C",
        "explanation": "Menurut **Pasal 12B UU Tipikor**, gratifikasi dianggap suap bila berhubungan dengan jabatan dan **berlawanan dengan kewajiban/tugasnya**, kecuali dilaporkan ke KPK paling lambat 30 hari kerja."
      },
      {
        "pattern": "UU No. 23 Tahun 2014",
        "question": "Berdasarkan UU No. 23 Tahun 2014, urusan pemerintahan yang sepenuhnya menjadi kewenangan mutlak pemerintah pusat dan tidak diserahkan ke daerah adalah ....",
        "options": [
          "A. penataan ruang wilayah kabupaten, perumahan rakyat, dan sosial",
          "B. pengembangan pariwisata lokal, pertanian rakyat, dan kelautan",
          "C. pengawasan tenaga kerja, ketahanan pangan, dan lingkungan hidup",
          "D. politik luar negeri, pertahanan, keamanan, yustisi, moneter, dan agama",
          "E. pengelolaan sekolah menengah, rumah sakit daerah, dan jalan provinsi"
        ],
        "answer": "D",
        "explanation": "Enam **urusan absolut** pemerintah pusat (**PO-PER-KA-YUS-MON-A**) adalah **Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter/fiskal, dan Agama**."
      },
      {
        "pattern": "UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022",
        "question": "Dalam hierarki peraturan perundang-undangan menurut Pasal 7 ayat (1) UU No. 12 Tahun 2011, posisi Peraturan Presiden (Perpres) dibandingkan Peraturan Daerah Provinsi adalah ....",
        "options": [
          "A. berada di bawah Peraturan Daerah Kabupaten dan Kota",
          "B. berkedudukan sejajar sehingga berlaku aturan yang lebih baru",
          "C. lebih rendah satu tingkat di bawah Peraturan Daerah Provinsi",
          "D. hanya berlaku apabila disetujui oleh dewan perwakilan daerah",
          "E. lebih tinggi satu tingkat di atas Peraturan Daerah Provinsi"
        ],
        "answer": "E",
        "explanation": "Urutan hierarki **Pasal 7 ayat (1)**: UUD 1945 $\\to$ Tap MPR $\\to$ UU/Perppu $\\to$ PP $\\to$ **Perpres (ke-5)** $\\to$ **Perda Provinsi (ke-6)** $\\to$ Perda Kab/Kota (ke-7)."
      }
    ]
  },
  "TWK-07": {
    "0": [
      {
        "question": "Peristiwa bersejarah yang mengukuhkan Bahasa Indonesia sebagai bahasa persatuan pada tanggal 28 Oktober 1928 adalah ....",
        "options": [
          "A. Kongres Pemuda kedua yang melahirkan ikrar Sumpah Pemuda",
          "B. Pengesahan Undang-Undang Dasar Negara Republik Indonesia 1945",
          "C. Sidang pertama badan penyelidik usaha persiapan kemerdekaan",
          "D. Peresmian pemberlakuan Ejaan Republik oleh Menteri Pendidikan",
          "E. Kongres Bahasa Indonesia pertama yang diselenggarakan di Surakarta"
        ],
        "answer": "A",
        "explanation": "Ikrar **Sumpah Pemuda** pada **Kongres Pemuda II tanggal 28 Oktober 1928** secara resmi menetapkan **Bahasa Indonesia** sebagai bahasa persatuan."
      },
      {
        "question": "Pedoman ejaan resmi Bahasa Indonesia yang diberlakukan oleh Badan Pengembangan dan Pembinaan Bahasa sejak tahun 2022 untuk menggantikan PUEBI adalah ....",
        "options": [
          "A. Ejaan van Ophuijsen yang disusun pada masa pemerintahan kolonial",
          "B. Ejaan Pembaharuan yang diusulkan dalam kongres bahasa di Medan",
          "C. Ejaan Suwandi atau Ejaan Republik yang terbit setelah kemerdekaan",
          "D. Ejaan Melindo yang dirancang bersama negara serumpun di kawasan",
          "E. Ejaan Bahasa Indonesia yang Disempurnakan Edisi Kelima (EYD V)"
        ],
        "answer": "E",
        "explanation": "Sejak tahun **2022**, pemerintah resmi memberlakukan **Ejaan Bahasa Indonesia yang Disempurnakan Edisi Kelima (EYD V)** menggantikan PUEBI."
      }
    ],
    "1": [
      {
        "pattern": "Monoftong Baru",
        "question": "Dalam pedoman EYD Edisi V, monoftong baru \"eu\" melambangkan bunyi vokal tunggal yang banyak ditemukan pada kosakata serapan bahasa daerah seperti ....",
        "options": [
          "A. geulis, eurih, sadeu, dan seuleukeut dari Sunda dan Aceh",
          "B. amboi, sepoi, koboi, dan boikot dari serapan umum",
          "C. autopsi, fauna, saudara, dan aula dalam istilah ilmiah",
          "D. survei, esai, gulai, dan ramai dalam ragam baku",
          "E. pulau, pantai, kerbau, dan harimau dari bahasa Melayu"
        ],
        "answer": "A",
        "explanation": "Monoftong **eu** dalam **EYD V** melambangkan vokal madya tertutup takbundar yang terdapat pada kata serapan daerah seperti **geulis, eurih, sadeu, dan seuleukeut**."
      },
      {
        "pattern": "Bentuk Terikat \"maha-\" dengan Kata Dasar",
        "question": "Menurut kaidah EYD Edisi V, penulisan bentuk terikat \"maha\" yang diikuti kata dasar sifat Tuhan berikut ini yang benar adalah ....",
        "options": [
          "A. Mahakuasa dan Mahaesa karena semuanya ditulis serangkai",
          "B. Mahakuasa dan Maha Esa karena kata Esa ditulis terpisah",
          "C. Mahapengasih dan Mahakuasa karena diikuti kata dasar",
          "D. Maha Kuasa dan Maha Esa karena keduanya harus dipisah",
          "E. Mahapengampun dan Maha Esa karena diawali huruf kapital"
        ],
        "answer": "B",
        "explanation": "Menurut **EYD V**, bentuk **maha** yang diikuti kata dasar sifat Tuhan ditulis serangkai (**Mahakuasa**, **Mahabijaksana**), kecuali kata **Esa** yang ditulis terpisah (**Maha Esa**)."
      },
      {
        "pattern": "Bentuk Terikat Berimbuhan (Maha + Kata Berimbuhan)",
        "question": "Penulisan gabungan bentuk terikat \"maha\" dengan kata berimbuhan yang mengacu pada sifat Tuhan sesuai pedoman EYD Edisi V adalah ....",
        "options": [
          "A. Tuhan Yang Mahapengasih dan Maha penyayang",
          "B. Tuhan Yang Maha-Pengampun dan Maha-Penyayang",
          "C. Tuhan Yang Maha pengampun dan Maha penyayang",
          "D. Tuhan Yang Mahapengampun dan Mahapenyayang",
          "E. Tuhan Yang Maha Pengampun dan Maha Penyayang"
        ],
        "answer": "E",
        "explanation": "Apabila **maha** diikuti kata berimbuhan yang mengacu pada sifat Tuhan, penulisannya **dipisah** dan huruf awal kata turunan ditulis kapital (**Maha Pengampun**, **Maha Penyayang**)."
      },
      {
        "pattern": "Penulisan Bentuk Terikat Umum (antar-, pasca-, sub-, non-, pro-)",
        "question": "Penerapan kaidah penulisan bentuk terikat umum yang seluruhnya tepat menurut EYD Edisi V terdapat pada deretan kata ....",
        "options": [
          "A. antar-kota, pasca-panen, dan nonASN",
          "B. antarkota, pasca panen, dan non-Asn",
          "C. antarkota, pascapanen, dan non-ASN",
          "D. antar kota, pascapanen, dan non ASN",
          "E. antar kota, pasca panen, dan non ASN"
        ],
        "answer": "C",
        "explanation": "Bentuk terikat ditulis serangkai dengan kata dasar (**antarkota**, **pascapanen**), dan memakai tanda hubung jika diikuti singkatan berhuruf kapital (**non-ASN**)."
      },
      {
        "pattern": "Huruf Kapital pada Nama Bangsa/Bahasa sebagai Bentuk Turunan",
        "question": "Penulisan kata turunan yang berasal dari nama bangsa atau bahasa berikut ini yang sesuai dengan aturan huruf kapital EYD Edisi V adalah ....",
        "options": [
          "A. Naskah pidato itu sudah di-Arabkan oleh panitia acara",
          "B. Istilah hukum tersebut perlu di-Belandakan terlebih dahulu",
          "C. Gaya bicaranya terdengar sangat ke-Inggris-inggrisan",
          "D. Tim penerjemah sedang meng-Indonesiakan istilah asing",
          "E. Gaya bicaranya terdengar sangat keinggris-inggrisan"
        ],
        "answer": "E",
        "explanation": "Menurut **EYD V**, huruf kapital **tidak dipakai** pada nama bangsa, suku, atau bahasa yang menjadi bentuk dasar kata turunan (**keinggris-inggrisan**, **mengindonesiakan**)."
      },
      {
        "pattern": "Tanda Titik Dua (:) pada Rincian",
        "question": "Penggunaan tanda titik dua (:) pada kalimat perincian berikut ini yang tepat sesuai kaidah EYD Edisi V adalah ....",
        "options": [
          "A. Panitia membutuhkan perlengkapan rapat: proyektor, layar, dan mikrofon",
          "B. Syarat pendaftaran pelamar antara lain: ijazah dan surat lamaran",
          "C. Dokumen yang harus diunggah terdiri atas: pasfoto dan kartu identitas",
          "D. Barang yang wajib dibawa peserta meliputi: kartu ujian dan pensil",
          "E. Perlengkapan rapat yang perlu disiapkan adalah: proyektor dan layar"
        ],
        "answer": "A",
        "explanation": "Tanda **titik dua (:)** dipakai pada akhir pernyataan lengkap yang diikuti perincian, dan **tidak dipakai** jika perincian menjadi pelengkap setelah kata *meliputi*, *adalah*, atau *terdiri atas*."
      }
    ],
    "2": [
      {
        "question": "Perhatikan kalimat berikut: \"Para hadirin sekalian dimohon berdiri ketika lagu kebangsaan dinyanyikan.\" Kesalahan kalimat tersebut dari segi keefektifan adalah ....",
        "options": [
          "A. penggunaan istilah asing yang belum diserap ke bahasa baku",
          "B. pemakaian kata kerja pasif yang tidak memiliki pelaku jelas",
          "C. penempatan keterangan waktu yang berada di akhir kalimat",
          "D. ketiadaan predikat utama sehingga gagasan menjadi terputus",
          "E. pemborosan kata karena memakai bentuk jamak secara ganda"
        ],
        "answer": "E",
        "explanation": "Kata **hadirin** sudah bermakna jamak, sehingga penambahan kata **para** dan **sekalian** menimbulkan **pleonasme** (pemborosan kata)."
      },
      {
        "question": "Sebuah paragraf diawali dengan rincian fakta penyebab banjir di perkotaan, lalu ditutup dengan kalimat \"Oleh karena itu, perbaikan saluran drainase menjadi prioritas utama pemerintah daerah.\" Berdasarkan letak kalimat utamanya, paragraf tersebut berjenis ....",
        "options": [
          "A. induktif karena kalimat utamanya berada di akhir paragraf",
          "B. deskriptif karena hanya menggambarkan suasana lingkungan kota",
          "C. deduktif karena gagasan utamanya terletak di awal paragraf",
          "D. campuran karena kalimat utamanya diulang pada awal dan akhir",
          "E. ineratif karena pokok pikirannya tersisip di tengah bacaan"
        ],
        "answer": "A",
        "explanation": "Paragraf yang menyajikan bukti khusus lebih dulu lalu menarik simpulan di akhir (ditandai konjungsi **oleh karena itu**) disebut paragraf **induktif**."
      }
    ],
    "3": [
      {
        "pattern": "Alamat Tujuan Surat Dinas",
        "question": "Penulisan alamat tujuan surat dinas yang benar sesuai kaidah tata naskah dinas dan EYD Edisi V adalah ....",
        "options": [
          "A. Kepada Yth. Bapak Kepala Badan Kepegawaian Negara di Jakarta",
          "B. Kepada Yth. Kepala Badan Kepegawaian Negara di Tempat",
          "C. Yth. Kepala Badan Kepegawaian Negara, di Jakarta.",
          "D. Yth. Ibu Kepala Badan Kepegawaian Negara di Tempat",
          "E. Yth. Kepala Badan Kepegawaian Negara di Jakarta"
        ],
        "answer": "E",
        "explanation": "Dalam surat dinas, kata **Kepada** dihapus karena sudah ada **Yth.**, sapaan **Bapak/Ibu** tidak dipakai sebelum nama jabatan, dan frasa **di Tempat** dihindari."
      },
      {
        "pattern": "Penulisan Tanggal Surat Dinas",
        "question": "Pada surat dinas yang sudah memiliki kepala surat (kop instansi) memuat nama kota, penulisan tanggal surat yang baku adalah ....",
        "options": [
          "A. 10 November 2026.",
          "B. Bandar Lampung, 10 November 2026.",
          "C. 10 November 2026",
          "D. Bandar Lampung, 10-11-2026",
          "E. 10 Nopember 2026"
        ],
        "answer": "C",
        "explanation": "Jika kop surat sudah mencantumkan kota instansi, nama kota tidak ditulis ulang sebelum tanggal, nama bulan ditulis lengkap (**November**), dan **tanpa tanda titik** di akhir."
      },
      {
        "pattern": "Penomoran Naskah & Lampiran",
        "question": "Penulisan kepala bagian identitas surat dinas di bawah kepala surat yang sesuai aturan tata naskah dinas adalah ....",
        "options": [
          "A. No. : 015/BKD/2026 dan Lamp. : 1 berkas",
          "B. Nomor: 015/BKD/2026 dan Lampiran: Satu berkas",
          "C. No: 015/BKD/2026 dan Lampiran: 1 (satu) berkas",
          "D. Nomor: 015/BKD/2026 dan Perihal: Undangan",
          "E. Nomor : 015/BKD/2026 dan Hal : Undangan"
        ],
        "answer": "B",
        "explanation": "Kata **Nomor**, **Lampiran**, dan **Hal** tidak disingkat, tanda titik dua diketik rapat tanpa spasi sebelum titik dua, serta jumlah satuan huruf ditulis dengan huruf (**Satu berkas**)."
      },
      {
        "pattern": "Diksi Serapan: Huruf -isasi vs -isasi palsu",
        "question": "Penggunaan kata serapan berakhiran -isasi yang seluruhnya baku dalam kalimat laporan resmi berikut adalah ....",
        "options": [
          "A. Pemerintah mendorong moderenisasi sistem dan kristalisir nilai",
          "B. Lembaga tersebut menerapkan standarisasi dan legalisasi arsip",
          "C. Kantor wilayah melakukan legalisir dokumen dan modernisasi alat",
          "D. Instansi menerapkan standardisasi layanan dan legalisasi dokumen",
          "E. Instansi melakukan standarisasi layanan dan legalisir berkas"
        ],
        "answer": "D",
        "explanation": "Bentuk baku dalam KBBI adalah **standardisasi** (bukan *standarisasi*), **legalisasi** (bukan *legalisir*), **modernisasi**, dan **kristalisasi**."
      },
      {
        "pattern": "Diksi Serapan: Vokal i/e dan u/o",
        "question": "Deretan kata serapan berikut yang seluruh penulisannya baku sesuai pedoman KBBI dan EYD Edisi V adalah ....",
        "options": [
          "A. antre, apotik, atlet, hierarki, dan kongkret",
          "B. antre, apotek, atlet, hierarki, dan konkret",
          "C. antri, apotik, atlit, hirarki, dan kongkret",
          "D. antre, apotek, atlit, hierarki, dan kongkret",
          "E. antri, apotek, atlit, hirarki, dan konkret"
        ],
        "answer": "B",
        "explanation": "Bentuk baku sesuai KBBI adalah **antre** (bukan *antri*), **apotek** (bukan *apotik*), **atlet** (bukan *atlit*), **hierarki** (bukan *hirarki*), dan **konkret** (bukan *kongkret*)."
      },
      {
        "pattern": "Diksi Hukum/Administrasi Publik",
        "question": "Dalam penyusunan naskah peraturan dan dokumen hukum resmi, pilihan istilah yang seluruhnya baku adalah ....",
        "options": [
          "A. asas, autentik, hakikat, dan subjek hukum",
          "B. asas, otentik, hakikat, dan obyek hukum",
          "C. azas, otentik, hakekat, dan subyek hukum",
          "D. azas, autentik, hakekat, dan subjek hukum",
          "E. asas, autentik, hakekat, dan subyek hukum"
        ],
        "answer": "A",
        "explanation": "Istilah baku dalam perundang-undangan dan KBBI adalah **asas** (bukan *azas*), **autentik** (bukan *otentik*), **hakikat** (bukan *hakekat*), dan **subjek/objek**."
      }
    ],
    "4": [
      {
        "pattern": "Bendera Negara: Sang Merah Putih (Pasal 35 UUD 1945 & Pasal 4–24 UU 24/2009)",
        "question": "Tata cara yang benar saat menurunkan Bendera Negara yang dikibarkan setengah tiang pada hari berkabung nasional menurut UU No. 24 Tahun 2009 adalah ....",
        "options": [
          "A. dibiarkan terpasang hingga keesokan pagi saat matahari mulai terbit",
          "B. dinaikkan hingga puncak tiang terlebih dahulu baru diturunkan penuh",
          "C. langsung diturunkan perlahan dari posisi tengah menuju dasar tiang",
          "D. dilepas langsung dari tali pengerek tanpa dinaikkan ke ujung tiang",
          "E. diturunkan separuh lalu dihentikan sejenak sebelum sampai ke bawah"
        ],
        "answer": "B",
        "explanation": "Menurut **UU No. 24 Tahun 2009**, bendera setengah tiang saat akan diturunkan wajib **dinaikkan hingga puncak tiang terlebih dahulu**, baru kemudian diturunkan."
      },
      {
        "pattern": "Bahasa Negara: Bahasa Indonesia (Pasal 36 UUD 1945 & Pasal 25–45 UU 24/2009 + Perpres 63/2019)",
        "question": "Berdasarkan UU No. 24 Tahun 2009, penulisan nama bangunan, gedung, jalan, dan merek dagang milik warga negara atau badan hukum Indonesia wajib menggunakan ....",
        "options": [
          "A. Bahasa Indonesia sebagai bagian dari identitas dan bahasa negara",
          "B. bahasa daerah setempat sebagai bentuk pelestarian budaya lokal",
          "C. bahasa campuran sesuai selera pemilik usaha atau pengelola gedung",
          "D. bahasa asing yang disertai terjemahan kecil di bagian bawahnya",
          "E. bahasa Inggris agar mudah dikenal oleh wisatawan mancanegara"
        ],
        "answer": "A",
        "explanation": "**Pasal 36 UU No. 24 Tahun 2009** mewajibkan penggunaan **Bahasa Indonesia** pada nama geografi, bangunan/gedung, jalan, lembaga, usaha, dan merek dagang milik WNI/badan hukum Indonesia."
      },
      {
        "pattern": "Lambang Negara: Garuda Pancasila (Pasal 36A UUD 1945 & Pasal 46–57 UU 24/2009)",
        "question": "Jika Lambang Negara Garuda Pancasila dipasang di ruang rapat resmi bersama dengan gambar Presiden dan Wakil Presiden, aturan penempatannya menurut UU No. 24 Tahun 2009 adalah ....",
        "options": [
          "A. dipasang sejajar di sebelah kanan gambar Presiden dan Wakil Presiden",
          "B. dipasang sejajar di sebelah kiri gambar Wakil Presiden",
          "C. diletakkan lebih rendah tepat di bawah gambar Presiden",
          "D. dipasang lebih tinggi di antara gambar Presiden dan Wakil Presiden",
          "E. ditempatkan di dinding belakang berseberangan dengan gambar Presiden"
        ],
        "answer": "D",
        "explanation": "Menurut **Pasal 55 UU No. 24 Tahun 2009**, jika Lambang Negara ditempatkan bersama gambar Presiden dan Wakil Presiden, pemasangannya wajib **lebih tinggi di antara keduanya**."
      },
      {
        "pattern": "Lagu Kebangsaan: Indonesia Raya (Pasal 36B UUD 1945 & Pasal 58–64 UU 24/2009)",
        "question": "Tindakan yang secara tegas dilarang oleh Pasal 64 UU No. 24 Tahun 2009 terkait penggunaan Lagu Kebangsaan Indonesia Raya adalah ....",
        "options": [
          "A. memperdengarkan lagu kebangsaan untuk kepentingan iklan komersial",
          "B. menyanyikan lagu kebangsaan pada pembukaan ajang olahraga internasional",
          "C. memperdengarkan lagu kebangsaan saat pembukaan sidang paripurna DPR",
          "D. mengiringi lagu kebangsaan dengan orkestra dalam acara kenegaraan",
          "E. menyanyikan tiga stanza lengkap pada upacara peringatan hari besar"
        ],
        "answer": "A",
        "explanation": "**Pasal 64 UU No. 24 Tahun 2009** melarang mengubah nada/irama/kata lagu kebangsaan dengan maksud menghina serta menggunakannya untuk **iklan komersial**."
      }
    ],
    "5": [
      {
        "pattern": "Alternasi Vokal (i/e dan u/o)",
        "question": "Kalimat berikut yang menggunakan kata baku sesuai aturan alternasi vokal dalam KBBI adalah ....",
        "options": [
          "A. Pejalan kaki wajib menggunakan trotoir yang tersedia di tepi jalan",
          "B. Setiap kebijakan baru pasti memiliki resiko yang harus dihitung",
          "C. Peneliti menyusun hipotesis awal sebelum menguji data lapangan",
          "D. Petugas medis memberikan nasehat kesehatan kepada para pasien",
          "E. Sistem pengawasan baru itu berjalan secara efektif dan teoritis"
        ],
        "answer": "C",
        "explanation": "Kata **hipotesis** adalah bentuk baku (bukan *hipotesa*), sedangkan pada opsi lain terdapat kata tidak baku: *resiko* (risiko), *nasehat* (nasihat), *teoritis* (teoretis), dan *trotoir* (trotoar)."
      },
      {
        "pattern": "Alternasi Konsonan (f/p/v, s/z, k/kh, j/y)",
        "question": "Perubahan kata sifat berakhiran -if menjadi kata benda berakhiran -ivitas yang tepat dalam Bahasa Indonesia terdapat pada kata ....",
        "options": [
          "A. aktifitas dan efektifitas kerja pegawai negeri",
          "B. selektifitas dan aktifitas pengawasan anggaran negara",
          "C. produktifitas dan kreatifitas generasi muda",
          "D. obyektifitas dan subjektifitas dalam penilaian ujian",
          "E. aktivitas dan efektivitas pelaksanaan program kerja"
        ],
        "answer": "E",
        "explanation": "Kata sifat berakhiran **-if** (*aktif, efektif, produktif*) ketika mendapat akhiran **-itas** berubah menjadi **-ivitas** (**aktivitas**, **efektivitas**, **produktivitas**)."
      },
      {
        "pattern": "Peluluhan Awalan meN- (K-T-S-P)",
        "question": "Penerapan kaidah peluluhan awalan meN- pada kata dasar berawalan huruf k, t, s, dan p yang seluruhnya benar adalah ....",
        "options": [
          "A. mempopulerkan, mengkonfirmasi, dan menyetabilkan harga",
          "B. memengaruhi, menyukseskan, dan mempraktikkan prosedur",
          "C. mempengaruhi, menyukseskan, dan mempraktekkan prosedur",
          "D. mempengaruhi, mensukseskan, dan mengritik kebijakan",
          "E. mempesona, mengkonsumsi, dan mempraktekkan aturan"
        ],
        "answer": "B",
        "explanation": "Fonem **p** dan **s** yang diikuti vokal luluh (**memengaruhi**, **menyukseskan**), sedangkan gugus konsonan **pr** tidak luluh (**mempraktikkan**)."
      },
      {
        "pattern": "Penulisan Kata Ubah & Kesamping",
        "question": "Bentuk kata berimbuhan yang baku dari kata dasar \"ubah\" dan gabungan \"ke samping\" dalam kalimat resmi adalah ....",
        "options": [
          "A. mengubah jadwal rapat dan mengesampingkan kepentingan pribadi",
          "B. merubah jadwal rapat dan menyampingkan kepentingan pribadi",
          "C. mengubah jadwal rapat dan menyampingkan kepentingan pribadi",
          "D. merubah peraturan lama dan mengesampingkan kepentingan pribadi",
          "E. merobah peraturan lama dan mengenyampingkan aturan baru"
        ],
        "answer": "A",
        "explanation": "Kata dasarnya adalah **ubah** sehingga menjadi **mengubah** (bukan *merubah*), dan gabungan **ke samping** menjadi **mengesampingkan**."
      },
      {
        "pattern": "Pelafalan & Huruf H / Gugus Kata Serapan",
        "question": "Kalimat yang seluruh katanya ditulis secara baku tanpa penambahan huruf h yang keliru adalah ....",
        "options": [
          "A. Silahkan peserta memasuki ruangan untuk sekedar mengisi daftar hadir",
          "B. Pimpinan menghimbau pegawai agar tidak sekedar menggugurkan kewajiban",
          "C. Angin berhembus kencang saat petugas mengimbau warga segera masuk",
          "D. Petugas menghisap debu di ruangan sambil melunasi hutang koperasi",
          "E. Pimpinan mengimbau pegawai agar tidak sekadar menggugurkan kewajiban"
        ],
        "answer": "E",
        "explanation": "Bentuk baku dalam KBBI adalah **imbau** (tanpa *h*), **sekadar** (bukan *sekedar*), **isap** (tanpa *h*), **utang** (tanpa *h*), dan **silakan** (bukan *silahkan*)."
      },
      {
        "pattern": "Gabungan Kata, Kata Depan & Partikel (pun / per)",
        "question": "Penulisan gabungan kata dan partikel \"pun\" yang seluruhnya sesuai dengan kaidah EYD Edisi V adalah ....",
        "options": [
          "A. Dokumen itu sudah di tandatangani meski pun belum dibaca siapapun",
          "B. Dokumen itu sudah ditandatangani meskipun belum dibaca siapa pun",
          "C. Dokumen itu sudah ditandatangani walaupun belum dibaca apapun",
          "D. Dokumen itu sudah ditanda tangani meskipun belum dibaca siapapun",
          "E. Dokumen itu sudah bertandatangan sekalipun belum dibaca siapa pun"
        ],
        "answer": "B",
        "explanation": "Gabungan kata yang mendapat awalan dan akhiran sekaligus ditulis serangkai (**ditandatangani**), kata penghubung **meskipun** ditulis serangkai, sedangkan **siapa pun** dipisah."
      },
      {
        "pattern": "Pasangan Homofon & Beda Makna Sering Tertukar",
        "question": "Penggunaan kata \"acuh\" dan \"sanksi\" yang tepat sesuai makna leksikal dalam Kamus Besar Bahasa Indonesia adalah ....",
        "options": [
          "A. Pegawai yang melanggar disiplin akan dikenai sanksi administratif",
          "B. Ia bersikap sangat acuh dengan membiarkan sampah menumpuk di jalan",
          "C. Warga tampak acuh terhadap imbauan sehingga tidak mau hadir rapat",
          "D. Atasan merasa sanksi terhadap kejujuran laporan keuangan tersebut",
          "E. Panitia menjatuhkan sangsi tegas kepada peserta yang terbukti curang"
        ],
        "answer": "A",
        "explanation": "Dalam KBBI, **sanksi** berarti hukuman/tanggungan (sedangkan *sangsi* berarti ragu), dan **acuh** berarti peduli/mengindahkan (bukan cuek)."
      }
    ],
    "6": [
      {
        "pattern": "UU No. 24 Tahun 2009",
        "question": "Perbandingan ukuran resmi lebar dan panjang Bendera Negara Sang Merah Putih yang ditetapkan dalam UU No. 24 Tahun 2009 adalah ....",
        "options": [
          "A. empat berbanding lima agar terlihat simetris dari kejauhan",
          "B. tiga berbanding lima khusus untuk kendaraan pejabat negara",
          "C. tiga berbanding empat untuk ukuran lapangan dan ruangan",
          "D. satu berbanding dua di seluruh lokasi pengibaran",
          "E. dua berbanding tiga dengan bagian atas berwarna merah"
        ],
        "answer": "E",
        "explanation": "**Pasal 4 ayat (1) UU No. 24 Tahun 2009** menetapkan Bendera Negara berbentuk empat persegi panjang dengan ukuran lebar **2/3 (dua pertiga)** dari panjang (**rasio 2:3**)."
      },
      {
        "pattern": "UU No. 3 Tahun 2002",
        "question": "Dalam UU No. 3 Tahun 2002 tentang Pertahanan Negara, Tentara Nasional Indonesia ditetapkan sebagai Komponen Utama yang bertugas menghadapi ....",
        "options": [
          "A. sengketa perdata antarwarga dan pengawasan administrasi kependudukan",
          "B. pelanggaran ketertiban umum dan tindak kriminalitas di perkotaan",
          "C. ancaman militer dan ancaman bersenjata terhadap keutuhan wilayah",
          "D. pemeriksaan laporan keuangan kementerian dan lembaga negara",
          "E. pelanggaran lalu lintas jalan raya dan pengamanan acara olahraga"
        ],
        "answer": "C",
        "explanation": "**UU No. 3 Tahun 2002** menegaskan **TNI** berperan sebagai alat pertahanan negara untuk menghadapi **ancaman militer dan ancaman bersenjata**."
      },
      {
        "pattern": "UU No. 23 Tahun 2019",
        "question": "Sifat keikutsertaan warga negara dalam pembentukan Komponen Cadangan (Komcad) menurut UU No. 23 Tahun 2019 adalah ....",
        "options": [
          "A. wajib militer bagi seluruh penduduk pria yang telah lulus sekolah",
          "B. sukarela bagi warga negara yang memenuhi syarat usia dan seleksi",
          "C. otomatis berlaku bagi seluruh pegawai swasta di ibu kota negara",
          "D. kewajiban mutlak bagi setiap mahasiswa pada semester pertama",
          "E. penunjukan langsung oleh kepala daerah tanpa melalui tes kesehatan"
        ],
        "answer": "B",
        "explanation": "Menurut **UU No. 23 Tahun 2019**, keikutsertaan warga negara dalam **Komponen Cadangan (Komcad)** bersifat **sukarela** (usia 18–35 tahun)."
      },
      {
        "pattern": "UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001",
        "question": "Batas waktu maksimal bagi pegawai negeri untuk melaporkan penerimaan gratifikasi kepada KPK agar terbebas dari ancaman pidana suap adalah ....",
        "options": [
          "A. tujuh hari kalender sejak barang diterima di kantor",
          "B. enam puluh hari kalender pada akhir tahun anggaran",
          "C. tiga puluh hari kerja terhitung sejak gratifikasi diterima",
          "D. sembilan puluh hari kerja sebelum audit keuangan dimulai",
          "E. empat belas hari kerja setelah mendapat teguran atasan"
        ],
        "answer": "C",
        "explanation": "Berdasarkan **Pasal 12B UU Tipikor**, gratifikasi tidak dianggap suap apabila penerima melaporkannya kepada KPK paling lambat **30 hari kerja** sejak diterima."
      },
      {
        "pattern": "UU No. 23 Tahun 2014",
        "question": "Urusan pemerintahan di bidang pendidikan dan kesehatan menurut pembagian kewenangan dalam UU No. 23 Tahun 2014 termasuk kategori ....",
        "options": [
          "A. urusan khusus yang tidak boleh diatur melalui peraturan daerah",
          "B. urusan pilihan yang hanya dijalankan daerah berpendapatan tinggi",
          "C. urusan pemerintahan umum yang menjadi wewenang langsung presiden",
          "D. urusan absolut yang sepenuhnya dikelola oleh pemerintah pusat",
          "E. urusan konkuren wajib yang berkaitan dengan pelayanan dasar"
        ],
        "answer": "E",
        "explanation": "Dalam **UU No. 23 Tahun 2014**, pendidikan dan kesehatan termasuk **urusan konkuren wajib yang berkaitan dengan pelayanan dasar**."
      },
      {
        "pattern": "UU No. 12 Tahun 2011 jo. UU No. 13 Tahun 2022",
        "question": "Apabila terjadi pertentangan isi antara Peraturan Presiden (Perpres) dan Peraturan Daerah Provinsi, penyelesaian hukum yang berlaku menurut asas hierarki adalah ....",
        "options": [
          "A. kedua peraturan dibatalkan secara otomatis oleh Mahkamah Konstitusi",
          "B. Gubernur berwenang mencabut Peraturan Presiden di wilayah provinsinya",
          "C. Peraturan Presiden mengesampingkan Peraturan Daerah karena lebih tinggi",
          "D. peraturan yang diterbitkan paling akhir yang dinyatakan tetap berlaku",
          "E. Peraturan Daerah Provinsi berlaku karena lebih memahami kondisi lokal"
        ],
        "answer": "C",
        "explanation": "Dalam hierarki **Pasal 7 ayat (1) UU No. 12 Tahun 2011**, **Perpres (urutan ke-5)** lebih tinggi dari **Perda Provinsi (urutan ke-6)** sehingga berlaku asas *Lex Superior Derogat Legi Inferiori*."
      }
    ]
  },
  "TWK-08": {
    "0": [
      {
        "question": "Partai politik pertama di Hindia Belanda yang didirikan oleh Tiga Serangkai pada tahun 1912 dan secara terbuka menuntut kemerdekaan Indonesia adalah ....",
        "options": [
          "A. Indische Partij yang menanamkan nasionalisme inklusif",
          "B. Sarekat Islam yang berawal dari perkumpulan pedagang batik",
          "C. Partai Nasional Indonesia yang didirikan oleh Ir. Soekarno",
          "D. Budi Utomo yang didirikan oleh pelajar sekolah kedokteran",
          "E. Perhimpunan Indonesia yang bergerak di negeri Belanda"
        ],
        "answer": "A",
        "explanation": "**Indische Partij** (1912) yang didirikan **Tiga Serangkai** merupakan organisasi pergerakan pertama yang secara tegas dan terbuka menuntut kemerdekaan Hindia Belanda."
      },
      {
        "question": "Kongres Pemuda II tanggal 27–28 Oktober 1928 di Batavia dipimpin oleh seorang ketua panitia yang berasal dari organisasi Perhimpunan Pelajar-Pelajar Indonesia, yaitu ....",
        "options": [
          "A. Wage Rudolf Supratman sebagai pencipta lagu kebangsaan",
          "B. Mohammad Yamin sebagai perumus teks ikrar pemuda",
          "C. Sarmidi Mangoensarkoro sebagai pembicara bidang pendidikan",
          "D. Soegondo Djojopoespito sebagai ketua sidang kongres",
          "E. Amir Sjarifuddin sebagai wakil ketua panitia kongres"
        ],
        "answer": "D",
        "explanation": "Ketua **Kongres Pemuda II (1928)** adalah **Soegondo Djojopoespito** dari PPPI, dengan wakil ketua Djoko Marsaid dan sekretaris Mohammad Yamin."
      }
    ],
    "1": [
      {
        "pattern": "Sifat Perjuangan",
        "question": "Perbedaan sifat perjuangan bangsa Indonesia sebelum tahun 1908 dibandingkan sesudah tahun 1908 terletak pada ....",
        "options": [
          "A. sebelum 1908 memakai diplomasi modern, sesudah 1908 memakai senjata",
          "B. sebelum 1908 dipimpin kaum terpelajar, sesudah 1908 dipimpin raja",
          "C. sebelum 1908 bersifat lokal kedaerahan, sesudah 1908 bersifat nasional",
          "D. sebelum 1908 bersifat nasional, sesudah 1908 bersifat kedaerahan",
          "E. sebelum 1908 bersatu lintas pulau, sesudah 1908 terpecah antarwilayah"
        ],
        "answer": "C",
        "explanation": "Perjuangan **pra-1908** masih bersifat **lokal/kedaerahan**, sedangkan **pasca-1908** berubah menjadi **nasional** mencakup seluruh wilayah Indonesia."
      },
      {
        "pattern": "Bentuk Kepemimpinan",
        "question": "Corak kepemimpinan dalam gerakan perjuangan bangsa Indonesia setelah lahirnya Budi Utomo pada tahun 1908 mengalami perubahan menjadi ....",
        "options": [
          "A. kepemimpinan tertutup yang hanya melibatkan kalangan bangsawan istana",
          "B. kepemimpinan turun-temurun yang bertumpu pada kharisma raja lokal",
          "C. kepemimpinan tunggal panglima perang yang bergantung pada satu tokoh",
          "D. kepemimpinan sementara yang bubar saat pemimpin tertangkap kolonial",
          "E. kepemimpinan organisatoris kolektif oleh kaum cendekiawan terpelajar"
        ],
        "answer": "E",
        "explanation": "Pasca-1908, kepemimpinan bergeser dari tokoh feodal/karismatik menjadi **organisatoris kolektif** yang digerakkan oleh **kaum cendekiawan/terpelajar**."
      },
      {
        "pattern": "Metode & Strategi",
        "question": "Strategi utama yang digunakan oleh organisasi pergerakan nasional setelah tahun 1908 dalam melawan penjajahan Belanda adalah ....",
        "options": [
          "A. boikot perdagangan lokal tanpa membentuk perkumpulan resmi",
          "B. serangan gerilya terpisah di setiap daerah tanpa koordinasi",
          "C. jalur organisasi modern, pendidikan, pers, dan diplomasi",
          "D. perlawanan fisik semata dengan menolak seluruh bentuk perundingan",
          "E. perang terbuka mengandalkan senjata tradisional di pedalaman"
        ],
        "answer": "C",
        "explanation": "Perjuangan **pasca-1908** mengutamakan **organisasi modern, pendidikan, persuratkabaran, dan diplomasi/parlemen** sehingga tidak mudah mati meski pemimpinnya ditangkap."
      },
      {
        "pattern": "Tujuan Perjuangan",
        "question": "Tujuan utama perjuangan pergerakan nasional Indonesia setelah tahun 1908 berbeda dari perlawanan masa sebelumnya karena diarahkan untuk ....",
        "options": [
          "A. mewujudkan kemerdekaan bangsa Indonesia yang berdaulat penuh",
          "B. mempertahankan hak istimewa kerajaan di masing-masing daerah",
          "C. mengusir pedagang asing dari pelabuhan dagang setempat saja",
          "D. mengembalikan kekuasaan bangsawan lokal di tingkat kabupaten",
          "E. menurunkan tarif pajak tanah di wilayah perkebunan tertentu"
        ],
        "answer": "A",
        "explanation": "Tujuan perjuangan **pasca-1908** adalah mencapai **kemerdekaan bangsa Indonesia secara menyeluruh**, bukan sekadar mengusir penjajah dari satu daerah."
      },
      {
        "pattern": "Kerentanan terhadap Devide et Impera",
        "question": "Faktor yang membuat perjuangan pasca-1908 lebih tahan terhadap politik adu domba (*devide et impera*) kolonial Belanda dibandingkan perjuangan pra-1908 adalah ....",
        "options": [
          "A. pemusatan seluruh kegiatan pergerakan di wilayah pedesaan terpencil",
          "B. pembatasan anggota organisasi hanya berasal dari satu suku bangsa",
          "C. tumbuhnya kesadaran persatuan identitas nasional lintas suku dan agama",
          "D. dukungan penuh dari gubernur jenderal dalam setiap rapat organisasi",
          "E. bantuan persenjataan modern dari negara-negara Eropa lainnya"
        ],
        "answer": "C",
        "explanation": "Kesadaran **persatuan identitas nasional** lintas suku, etnis, dan agama membuat pergerakan pasca-1908 tidak mudah diadu domba oleh politik *devide et impera*."
      }
    ],
    "2": [
      {
        "question": "Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia (BPUPKI) yang dibentuk pada 1 Maret 1945 diketuai oleh tokoh nasional bernama ....",
        "options": [
          "A. Sutan Sjahrir yang mendesak proklamasi segera dilaksanakan",
          "B. dr. Radjiman Wedyodiningrat yang membuka sidang dasar negara",
          "C. Ir. Soekarno yang juga memimpin panitia persiapan kemerdekaan",
          "D. Drs. Mohammad Hatta yang merumuskan naskah teks proklamasi",
          "E. Mr. Ahmad Soebardjo yang menjemput tokoh dari Rengasdengklok"
        ],
        "answer": "B",
        "explanation": "**BPUPKI** (*Dokuritsu Junbi Cosakai*) diketuai oleh **dr. Radjiman Wedyodiningrat**, sedangkan PPKI diketuai oleh Ir. Soekarno."
      },
      {
        "question": "Naskah teks Proklamasi Kemerdekaan Indonesia yang dibacakan pada 17 Agustus 1945 diketik secara resmi oleh ....",
        "options": [
          "A. Wikana yang menyampaikan desakan golongan muda di Jakarta",
          "B. B.M. Diah yang menyimpan naskah asli tulisan tangan Soekarno",
          "C. Sayuti Melik dengan beberapa penyempurnaan ejaan kata",
          "D. Latief Hendraningrat yang mengibarkan bendera merah putih",
          "E. Sukarni yang mengusulkan penandatanganan atas nama bangsa"
        ],
        "answer": "C",
        "explanation": "**Sayuti Melik** mengetik naskah Proklamasi Kemerdekaan dengan tiga perubahan redaksional dari konsep tulisan tangan Ir. Soekarno."
      }
    ],
    "3": [
      {
        "pattern": "Perjanjian Linggarjati",
        "question": "Delegasi Republik Indonesia yang memimpin perundingan pada Perjanjian Linggarjati tahun 1946 adalah ....",
        "options": [
          "A. Sutan Sjahrir yang didampingi oleh Mohammad Roem",
          "B. Agus Salim ketika mencari dukungan di negara Timur Tengah",
          "C. Amir Sjarifuddin di atas kapal perang Amerika Serikat",
          "D. Mohammad Hatta pada konferensi di Den Haag Belanda",
          "E. Mohammad Roem saat perundingan di Hotel Des Indes"
        ],
        "answer": "A",
        "explanation": "Delegasi Indonesia pada **Perjanjian Linggarjati** dipimpin oleh Perdana Menteri **Sutan Sjahrir**, sedangkan Belanda dipimpin Wim Schermerhorn."
      },
      {
        "pattern": "Perjanjian Renville",
        "question": "Dampak militer langsung bagi pasukan TNI akibat disepakatinya Garis Status Quo (Garis Van Mook) dalam Perjanjian Renville Januari 1948 adalah ....",
        "options": [
          "A. seluruh pasukan Belanda ditarik keluar dari wilayah Jawa dan Sumatra",
          "B. wilayah kedaulatan Indonesia bertambah luas hingga mencakup Kalimantan",
          "C. pembentukan angkatan perang bersama antara Indonesia dan Belanda",
          "D. pengembalian ibu kota pemerintahan Indonesia dari Bukittinggi ke Jakarta",
          "E. pasukan TNI harus ditarik mundur dari kantong gerilya menuju Yogyakarta"
        ],
        "answer": "E",
        "explanation": "**Perjanjian Renville** memaksa pasukan TNI melakukan **hijrah** meninggalkan wilayah kantong gerilya di Jawa Barat dan Jawa Timur menuju wilayah RI di Yogyakarta."
      },
      {
        "pattern": "Perjanjian Roem-Roijen",
        "question": "Salah satu kesepakatan penting dalam Perjanjian Roem-Roijen pada 7 Mei 1949 adalah ....",
        "options": [
          "A. penyerahan kedaulatan penuh kepada Republik Indonesia Serikat di Belanda",
          "B. pengembalian Pemerintah Republik Indonesia ke ibu kota Yogyakarta",
          "C. penyelesaian status wilayah Irian Barat melalui referendum rakyat",
          "D. penetapan garis demarkasi baru di sepanjang wilayah Jawa Tengah",
          "E. pengakuan kekuasaan de facto Indonesia atas Jawa, Madura, dan Sumatra"
        ],
        "answer": "B",
        "explanation": "**Perjanjian Roem-Roijen** menyepakati penghentian tembak-menembak, pembebasan tahanan politik, dan **pengembalian Pemerintah RI ke Yogyakarta** (6 Juli 1949)."
      },
      {
        "pattern": "Konferensi Meja Bundar (KMB)",
        "question": "Masalah wilayah yang penyelesaiannya ditunda selama satu tahun setelah penyerahan kedaulatan dalam hasil Konferensi Meja Bundar (KMB) 1949 adalah ....",
        "options": [
          "A. status kepulauan Riau dan Bangka Belitung di Sumatra",
          "B. batas perairan laut teritorial di sekitar Selat Sunda",
          "C. pembagian wilayah administratif di pulau Kalimantan bagian barat",
          "D. status daerah istimewa kesultanan di wilayah Yogyakarta",
          "E. kedudukan wilayah Irian Barat antara Indonesia dan Belanda"
        ],
        "answer": "E",
        "explanation": "Dalam **KMB (1949)**, Belanda menyerahkan kedaulatan kepada RIS paling lambat 30 Desember 1949, kecuali masalah **Irian Barat** yang ditunda penyelesaiannya selama **1 tahun**."
      }
    ],
    "4": [
      {
        "question": "Salah satu penyimpangan konstitusional terhadap UUD 1945 yang terjadi pada masa Demokrasi Terpimpin (1959–1965) adalah ....",
        "options": [
          "A. penerapan sistem banyak partai dengan kabinet parlementer",
          "B. pelaksanaan pemilihan umum presiden secara langsung oleh rakyat",
          "C. pembatasan masa jabatan presiden maksimal dua kali lima tahun",
          "D. pengangkatan Presiden seumur hidup melalui Ketetapan MPRS",
          "E. pembentukan Mahkamah Konstitusi sebagai penguji undang-undang"
        ],
        "answer": "D",
        "explanation": "Pada era **Demokrasi Terpimpin**, MPRS mengeluarkan **Tap MPRS No. III/MPRS/1963** yang mengangkat Ir. Soekarno sebagai **Presiden Seumur Hidup**, bertentangan dengan Pasal 7 UUD 1945."
      },
      {
        "question": "Lembaga negara sementara yang dibentuk di Bukittinggi oleh Sjafruddin Prawiranegara untuk menyelamatkan eksistensi pemerintahan RI saat Yogyakarta diduduki Belanda pada 19 Desember 1948 adalah ....",
        "options": [
          "A. Majelis Permusyawaratan Rakyat Sementara (MPRS)",
          "B. Badan Keamanan Rakyat (BKR) Sumatra Tengah",
          "C. Komite Nasional Indonesia Pusat (KNIP)",
          "D. Dewan Pertimbangan Agung Sementara (DPAS)",
          "E. Pemerintah Darurat Republik Indonesia (PDRI)"
        ],
        "answer": "E",
        "explanation": "Saat Soekarno-Hatta ditawan pada **Agresi Militer Belanda II (19 Desember 1948)**, **Sjafruddin Prawiranegara** membentuk **PDRI** di Bukittinggi untuk menjaga keberlangsungan negara."
      }
    ],
    "5": [
      {
        "pattern": "1901",
        "question": "Tiga program utama dalam kebijakan Politik Etis (Trias Van Deventer) yang mulai diterapkan pemerintah kolonial Belanda pada tahun 1901 adalah ....",
        "options": [
          "A. irigasi, edukasi, dan emigrasi bagi penduduk bumiputera",
          "B. sentralisasi, industrialisasi, dan liberalisasi perdagangan",
          "C. pajak tanah, kerja rodi, dan penyerahan wajib hasil bumi",
          "D. otonomi daerah, kebebasan pers, dan pemilihan parlemen",
          "E. militerisasi, monopoli rempah, dan pelayaran hongi"
        ],
        "answer": "A",
        "explanation": "**Trias Van Deventer** dalam Politik Etis (1901) terdiri atas **irigasi** (pengairan), **edukasi** (pendidikan), dan **emigrasi** (perpindahan penduduk)."
      },
      {
        "pattern": "20 Mei 1908",
        "question": "Tokoh penggagas utama yang berkeliling Pulau Jawa mengumpulkan dana pendidikan sebelum berdirinya organisasi Budi Utomo pada 20 Mei 1908 adalah ....",
        "options": [
          "A. Douwes Dekker sebagai pendiri partai politik pertama",
          "B. Ki Hajar Dewantara sebagai pendiri lembaga pendidikan",
          "C. H.O.S. Tjokroaminoto sebagai pemimpin organisasi dagang",
          "D. Dr. Cipto Mangunkusumo sebagai tokoh penggerak perlawanan",
          "E. dr. Wahidin Sudirohusodo sebagai penggagas dana pelajar"
        ],
        "answer": "E",
        "explanation": "**dr. Wahidin Sudirohusodo** menggagas pembentukan dana belajar (*studiefonds*) yang kemudian mendorong Dr. Soetomo dan mahasiswa STOVIA mendirikan **Budi Utomo** pada **20 Mei 1908**."
      },
      {
        "pattern": "1911 / 1912",
        "question": "Organisasi Sarekat Dagang Islam yang didirikan oleh Haji Samanhudi di Solo pada tahun 1911 pada awalnya bertujuan utama untuk ....",
        "options": [
          "A. mendirikan sekolah kedokteran khusus bagi pelajar pribumi",
          "B. mengirimkan wakil rakyat duduk di parlemen negeri Belanda",
          "C. melindungi pedagang batik pribumi dari persaingan monopoli",
          "D. menerbitkan surat kabar berbahasa Belanda di kota Batavia",
          "E. membentuk pasukan bersenjata untuk merebut kantor pemerintah"
        ],
        "answer": "C",
        "explanation": "**Sarekat Dagang Islam** (1911) didirikan **H. Samanhudi** untuk menghimpun dan melindungi pedagang batik pribumi sebelum diubah H.O.S. Tjokroaminoto menjadi **Sarekat Islam** (1912)."
      },
      {
        "pattern": "1922 / 1925",
        "question": "Asas perjuangan utama yang ditegaskan oleh Perhimpunan Indonesia di Belanda dalam Manifesto Politik 1925 adalah ....",
        "options": [
          "A. pelestarian budaya daerah tanpa keterlibatan aktivitas politik",
          "B. kemandirian bangsa dan sikap non-kooperasi terhadap penjajah",
          "C. pembentukan negara federasi di bawah mahkota kerajaan Belanda",
          "D. kerja sama erat dengan pemerintah kolonial di dewan rakyat",
          "E. pengiriman tenaga kerja terdidik untuk perkebunan pemerintah"
        ],
        "answer": "B",
        "explanation": "**Manifesto Politik 1925** dari **Perhimpunan Indonesia** menekankan persatuan nasional, kesetaraan, dan perjuangan **non-kooperasi** (tidak bekerja sama dengan penjajah) demi kemerdekaan."
      },
      {
        "pattern": "28 Oktober 1928",
        "question": "Dampak organisatoris langsung setelah diucapkannya ikrar Sumpah Pemuda pada tanggal 28 Oktober 1928 adalah ....",
        "options": [
          "A. dipindahkannya pusat pemerintahan kolonial dari Batavia ke Bandung",
          "B. dibubarkannya seluruh partai politik oleh pemerintah kolonial",
          "C. diakuinya kedaulatan Indonesia oleh pemerintah kerajaan Belanda",
          "D. terbentuknya badan penyelidik persiapan kemerdekaan Indonesia",
          "E. meleburnya organisasi pemuda kedaerahan ke dalam Indonesia Muda"
        ],
        "answer": "E",
        "explanation": "Setelah **Sumpah Pemuda (28 Oktober 1928)**, organisasi pemuda kedaerahan seperti *Jong Java* dan *Jong Sumatranen Bond* melebur menjadi wadah tunggal **Indonesia Muda**."
      },
      {
        "pattern": "1 Maret – 7 Agustus 1945",
        "question": "Pembubaran BPUPKI dan pembentukan Panitia Persiapan Kemerdekaan Indonesia (PPKI) secara resmi dilakukan pada tanggal ....",
        "options": [
          "A. 18 Agustus 1945 setelah pembacaan teks proklamasi",
          "B. 7 Agustus 1945 menjelang kekalahan Jepang dalam perang",
          "C. 14 Agustus 1945 saat Jepang menyerah kepada Sekutu",
          "D. 1 Juni 1945 setelah pidato perumusan dasar negara",
          "E. 22 Juni 1945 setelah disepakatinya Piagam Jakarta"
        ],
        "answer": "B",
        "explanation": "Pada **7 Agustus 1945**, BPUPKI dibubarkan karena tugasnya selesai dan dibentuk **PPKI** (*Dokuritsu Junbi Inkai*) yang diketuai oleh Ir. Soekarno."
      },
      {
        "pattern": "16–18 Agustus 1945",
        "question": "Alat kelengkapan negara yang dibentuk pada Sidang PPKI tanggal 18 Agustus 1945 untuk membantu tugas Presiden sebelum terbentuknya MPR dan DPR adalah ....",
        "options": [
          "A. Komite Nasional Indonesia Pusat sebagai badan pembantu",
          "B. Dewan Pertimbangan Agung dan Mahkamah Agung",
          "C. Dewan Konstituante dan Majelis Permusyawaratan Rakyat",
          "D. Kabinet Presidensial beserta dua belas kementerian negara",
          "E. Badan Keamanan Rakyat dan Tentara Nasional Indonesia"
        ],
        "answer": "A",
        "explanation": "Pada **18 Agustus 1945**, PPKI menetapkan UUD 1945, memilih Soekarno-Hatta sebagai Presiden dan Wapres, serta membentuk **Komite Nasional Indonesia Pusat (KNIP)**."
      },
      {
        "pattern": "25 Maret 1947",
        "question": "Penandatanganan resmi naskah Perjanjian Linggarjati oleh delegasi Indonesia dan Belanda dilaksanakan pada tanggal ....",
        "options": [
          "A. 17 Agustus 1945 di gedung perwakilan rakyat Jakarta",
          "B. 25 Maret 1947 setelah melalui pembahasan sejak November 1946",
          "C. 7 Mei 1949 di ruang sidang Hotel Des Indes Jakarta",
          "D. 17 Januari 1948 di atas geladak kapal perang Amerika",
          "E. 27 Desember 1949 di istana kerajaan kota Amsterdam"
        ],
        "answer": "B",
        "explanation": "Perundingan Linggarjati berlangsung 11–15 November 1946 dan baru **ditandatangani secara resmi pada 25 Maret 1947** di Istana Rijswijk (Istana Merdeka)."
      },
      {
        "pattern": "17 Januari 1948",
        "question": "Dampak politik langsung di dalam negeri Indonesia setelah ditandatanganinya Perjanjian Renville pada 17 Januari 1948 adalah ....",
        "options": [
          "A. dibubarkannya Dewan Konstituante melalui dekrit presiden",
          "B. terbentuknya Republik Indonesia Serikat di seluruh nusantara",
          "C. jatuhnya Kabinet Amir Sjarifuddin akibat mosi tidak percaya",
          "D. terselenggaranya pemilihan umum pertama untuk memilih DPR",
          "E. kembalinya ibu kota negara dari Yogyakarta ke kota Jakarta"
        ],
        "answer": "C",
        "explanation": "Hasil **Perjanjian Renville (17 Januari 1948)** yang sangat merugikan wilayah RI memicu mosi tidak percaya dari PNI dan Masyumi sehingga **Kabinet Amir Sjarifuddin jatuh**."
      },
      {
        "pattern": "7 Mei 1949",
        "question": "Pengembalian mandat pemerintahan dari Ketua PDRI Sjafruddin Prawiranegara kepada Presiden Soekarno di Yogyakarta terjadi sebagai tindak lanjut dari ....",
        "options": [
          "A. Perjanjian Linggarjati tahun 1947 tentang wilayah de facto",
          "B. Konferensi Inter-Indonesia di kota Yogyakarta dan Jakarta",
          "C. Dekrit Presiden tanggal 5 Juli 1959 tentang kembali ke UUD 1945",
          "D. Perjanjian Renville tahun 1948 tentang gencatan senjata",
          "E. Perjanjian Roem-Royen pada tanggal 7 Mei 1949"
        ],
        "answer": "E",
        "explanation": "Berkat **Perjanjian Roem-Royen (7 Mei 1949)**, Soekarno-Hatta kembali ke Yogyakarta pada 6 Juli 1949 dan **Sjafruddin Prawiranegara** mengembalikan mandat PDRI pada **13 Juli 1949**."
      },
      {
        "pattern": "2 Nov – 27 Des 1949",
        "question": "Bentuk negara serikat (RIS) hasil Konferensi Meja Bundar resmi dibubarkan dan Indonesia kembali menjadi Negara Kesatuan Republik Indonesia pada tanggal ....",
        "options": [
          "A. 27 Desember 1949 bertepatan dengan pengakuan kedaulatan",
          "B. 17 Agustus 1950 dengan memberlakukan UUDS tahun 1950",
          "C. 13 Desember 1957 saat diumumkannya Deklarasi Djuanda",
          "D. 5 Juli 1959 melalui dekrit pemberlakuan kembali UUD 1945",
          "E. 11 Maret 1966 setelah diterbitkannya surat perintah pemulihan"
        ],
        "answer": "B",
        "explanation": "Setelah negara-negara bagian RIS meleburkan diri, **RIS resmi bubar dan kembali ke NKRI pada tanggal 17 Agustus 1950** dengan konstitusi UUDS 1950."
      },
      {
        "pattern": "13 Desember 1957",
        "question": "Prinsip utama yang dicetuskan oleh Perdana Menteri Djuanda Kartawidjaja pada tanggal 13 Desember 1957 adalah bahwa laut di antara pulau-pulau Indonesia merupakan ....",
        "options": [
          "A. bagian utuh wilayah perairan pedalaman yang menyatukan pulau",
          "B. zona penyangga bersama antara Indonesia dan negara tetangga",
          "C. wilayah teritorial selebar tiga mil dari garis pantai pulau",
          "D. kawasan perikanan terbuka bagi seluruh negara anggota PBB",
          "E. perairan bebas internasional yang dapat dilalui kapal asing bebas"
        ],
        "answer": "A",
        "explanation": "**Deklarasi Djuanda (13 Desember 1957)** menegaskan bahwa laut di antara dan di dalam kepulauan Indonesia merupakan **satu kesatuan wilayah** (asas Negara Kepulauan)."
      },
      {
        "pattern": "5 Juli 1959",
        "question": "Salah satu isi pokok Dekrit Presiden 5 Juli 1959 selain memberlakukan kembali UUD 1945 adalah ....",
        "options": [
          "A. menetapkan anggaran pendidikan minimal dua puluh persen APBN",
          "B. membubarkan Dewan Konstituante yang gagal menyusun UUD baru",
          "C. menggabungkan seluruh partai politik menjadi tiga peserta pemilu",
          "D. mengangkat pimpinan militer sebagai kepala pemerintahan daerah",
          "E. menghapus kedudukan Dewan Pertimbangan Agung dari konstitusi"
        ],
        "answer": "B",
        "explanation": "Isi **Dekrit Presiden 5 Juli 1959**: (1) **membubarkan Konstituante**, (2) memberlakukan kembali UUD 1945 dan mencabut UUDS 1950, serta (3) membentuk MPRS dan DPAS."
      },
      {
        "pattern": "1961–1966 & 1998",
        "question": "Peristiwa pengunduran diri Presiden Soeharto yang menandai berakhirnya pemerintahan Orde Baru dan dimulainya era Reformasi terjadi pada tanggal ....",
        "options": [
          "A. 19 Oktober 1999 pada pengesahan amandemen pertama UUD 1945",
          "B. 12 Mei 1998 bertepatan dengan peristiwa demonstrasi mahasiswa",
          "C. 10 November 1998 dalam sidang istimewa majelis permusyawaratan",
          "D. 21 Mei 1998 di Istana Merdeka yang dilanjutkan B.J. Habibie",
          "E. 11 Maret 1966 saat penyerahan surat perintah pemulihan keamanan"
        ],
        "answer": "D",
        "explanation": "Presiden Soeharto mengundurkan diri pada **21 Mei 1998** di Istana Merdeka dan digantikan oleh Wakil Presiden **B.J. Habibie**."
      }
    ]
  },
  "TIU-V01": {
    "0": [
      {
        "pattern": "Pengenalan Konsep Kesamaan Pola",
        "question": "KOMPAS : ARAH = ... : ...",
        "options": [
          "A. KILOGRAM : MASSA BENDA",
          "B. BAROMETER : TEKANAN UDARA",
          "C. KECEPATAN : SPIDOMETER",
          "D. TERMOMETER : SATUAN DERAJAT",
          "E. PENGGARIS : SENTIMETER"
        ],
        "answer": "B",
        "explanation": "**Kompas** adalah alat untuk mengetahui atau menentukan **arah**, sehingga pola yang sama adalah **barometer** sebagai alat untuk mengukur **tekanan udara**. Opsi A dan C terbalik urutannya, sedangkan D dan E memasangkan alat dengan satuan ukur."
      },
      {
        "pattern": "Kesamaan Hubungan Pembuat dan Hasil",
        "question": "PENULIS : BUKU = ... : ...",
        "options": [
          "A. GUDANG : KERTAS",
          "B. PEMBACA : NOVEL",
          "C. PENERBIT : KERTAS",
          "D. KIOS : MAJALAH",
          "E. PELUKIS : LUKISAN"
        ],
        "answer": "E",
        "explanation": "**Penulis** adalah orang yang menciptakan karya berupa **buku**, sejajar dengan **pelukis** yang menciptakan karya berupa **lukisan** (bukan tempat menyimpan, bahan dasar, atau orang yang menikmati karya)."
      }
    ],
    "1": [
      {
        "pattern": "Arah Baca Simbol A → B",
        "question": "BAROMETER : TEKANAN = ... : ...",
        "options": [
          "A. TERMOMETER : SUHU",
          "B. BERAT : TIMBANGAN",
          "C. JARAK : METERAN",
          "D. WAKTU : ARLOJI",
          "E. LAJU : SPIDOMETER"
        ],
        "answer": "A",
        "explanation": "Arah hubungan acuan dari kiri ke kanan (`A → B`) adalah **alat di kiri → besaran yang diukur di kanan** (`barometer → tekanan`). Hanya **termometer : suhu** yang mengikuti arah yang tepat, sedangkan opsi B, C, D, dan E terbalik arahnya."
      },
      {
        "pattern": "Konsistensi Posisi Alat di Kiri",
        "question": "KUAS : PELUKIS = ... : ...",
        "options": [
          "A. GURU : PAPAN TULIS",
          "B. PETANI : CANGKUL",
          "C. STETOSKOP : DOKTER",
          "D. PENJAHIT : JARUM",
          "E. NELAYAN : JARING"
        ],
        "answer": "C",
        "explanation": "Arah pasangan acuan adalah **alat di kiri → profesi pengguna di kanan** (`kuas → pelukis`). Posisi yang sama persis hanya ada pada **stetoskop : dokter**, sedangkan empat pilihan lainnya menempatkan profesi di kiri dan alat di kanan."
      }
    ],
    "2": [
      {
        "pattern": "Kalimat Penghubung Tindakan & Hasil",
        "question": "VAKSINASI : KEKEBALAN = ... : ...",
        "options": [
          "A. PENYAKIT : OBAT",
          "B. BANJIR : TANGGUL",
          "C. IRIGASI : KESUBURAN",
          "D. KEMARAU : KEKERINGAN",
          "E. DOKTER : KESEHATAN"
        ],
        "answer": "C",
        "explanation": "Gunakan kalimat penghubung: **`[A]` dilakukan untuk menghasilkan `[B]`**. Kalimat **vaksinasi dilakukan untuk menghasilkan kekebalan** sejajar dengan **irigasi dilakukan untuk menghasilkan kesuburan**. Opsi lain gagal saat dimasukkan ke kalimat yang sama."
      },
      {
        "pattern": "Kalimat Penghubung Profesi Khusus",
        "question": "DOKTER BEDAH : SKALPEL = ... : ...",
        "options": [
          "A. GURU : RUANG KELAS",
          "B. PETANI : LAHAN SAWAH",
          "C. KOKI : RUANG DAPUR",
          "D. PEMATUNG : PAHAT",
          "E. PELAUT : LAUT LEPAS"
        ],
        "answer": "D",
        "explanation": "Kalimat penghubungnya adalah: **`[A]` menggunakan alat kerja khusus berupa `[B]`**. Kalimat **dokter bedah menggunakan alat kerja khusus berupa skalpel** hanya cocok dengan **pematung menggunakan alat kerja khusus berupa pahat**, sedangkan opsi lain menyebut tempat kerja."
      }
    ],
    "3": [
      {
        "pattern": "Alat Ukur vs Jebakan Satuan",
        "question": "HIGROMETER : KELEMBAPAN = ... : ...",
        "options": [
          "A. AMPERE : KUAT ARUS LISTRIK",
          "B. BAROMETER : SATUAN MILIBAR",
          "C. DERAJAT SUHU : TERMOMETER",
          "D. SEISMOGRAF : GETARAN GEMPA",
          "E. ANEMOMETER : SATUAN KNOT"
        ],
        "answer": "D",
        "explanation": "**Higrometer** adalah alat untuk mengukur besaran **kelembapan**, sejajar dengan **seismograf** sebagai alat untuk mengukur **getaran gempa**. Opsi B dan E salah karena menyebut satuan ukur (`milibar` dan `knot`), sedangkan A dan C terbalik."
      },
      {
        "pattern": "Ketepatan Alat dan Besaran Fisik",
        "question": "ALTIMETER : KETINGGIAN = ... : ...",
        "options": [
          "A. ANEMOMETER : KECEPATAN ANGIN",
          "B. TERMOMETER : DERAJAT CELCIUS",
          "C. KECEPATAN : JARUM SPIDOMETER",
          "D. AMPEREMETER : SATUAN AMPERE",
          "E. KILOMETER : JARAK TEMPUH JALAN"
        ],
        "answer": "A",
        "explanation": "**Altimeter** berfungsi untuk mengukur besaran **ketinggian**, sejajar dengan **anemometer** yang berfungsi untuk mengukur **kecepatan angin**. Opsi B dan D menjebak dengan satuan ukur, sedangkan C dan E menempatkan alat bukan di posisi kiri."
      }
    ],
    "4": [
      {
        "pattern": "Bagian Penyusun vs Wadah Simpan",
        "question": "KELOPAK : BUNGA = ... : ...",
        "options": [
          "A. PASAL : UNDANG-UNDANG",
          "B. BUKU : RAK PENYIMPAN",
          "C. BAJU : LEMARI KAYU",
          "D. MOBIL : GARASI RUMAH",
          "E. IKAN : KOLAM AKUARIUM"
        ],
        "answer": "A",
        "explanation": "**Kelopak** adalah bagian pembentuk dari **bunga**, sejajar dengan **pasal** sebagai bagian pembentuk dari **undang-undang**. Opsi B, C, D, dan E salah karena rak, lemari, garasi, dan akuarium hanya merupakan tempat penyimpanan."
      },
      {
        "pattern": "Sifat Alami Melekat pada Benda",
        "question": "ELASTIS : KARET = ... : ...",
        "options": [
          "A. BESI : KERAS",
          "B. AIR : CAIR",
          "C. RAPUH : KAPUR",
          "D. EMPATI : ORANG",
          "E. PECAH : GELAS"
        ],
        "answer": "C",
        "explanation": "**Elastis** adalah sifat fisik alami yang berada di sisi kiri untuk benda **karet** di sisi kanan. Pola **sifat asli → benda** terpenuhi oleh **rapuh : kapur**, sedangkan opsi A dan B terbalik posisinya serta E adalah kejadian sementara."
      }
    ],
    "5": [
      {
        "pattern": "Pencipta Karya vs Penilai Karya",
        "question": "ARSITEK : BANGUNAN = ... : ...",
        "options": [
          "A. KONDUKTOR : ORKESTRA",
          "B. KURATOR : PAMERAN",
          "C. KRITIKUS : SASTRA",
          "D. PEMATUNG : ARCA",
          "E. EDITOR : NASKAH"
        ],
        "answer": "D",
        "explanation": "**Arsitek** merancang dan menciptakan langsung **bangunan**, sejajar dengan **pematung** yang menciptakan langsung **arca**. Konduktor hanya memimpin, kurator mengelola pameran, kritikus menilai karya, dan editor menyunting tulisan orang lain."
      },
      {
        "pattern": "Rantai Pengolahan Tiga Tahap",
        "question": "GANDUM : TEPUNG : ROTI = ... : ... : ...",
        "options": [
          "A. PADI : BERAS : MANGKUK",
          "B. KAPAS : BENANG : KAIN",
          "C. SUSU : KEJU : KULKAS",
          "D. BUAH : JUS : GELAS",
          "E. KOPI : BUBUK : CANGKIR"
        ],
        "answer": "B",
        "explanation": "**Gandum** diolah menjadi **tepung**, lalu tepung diolah lagi menjadi **roti**. Rantai pengolahan tiga tahap itu sejajar dengan **kapas** yang dipintal menjadi **benang**, lalu ditenun menjadi **kain**. Opsi lain memakai wadah di posisi ketiga."
      }
    ],
    "6": [
      {
        "pattern": "Sebab dan Akibat Langsung",
        "question": "GEMPA : KERUNTUHAN = ... : ...",
        "options": [
          "A. KEBAKARAN : NYALA API",
          "B. KELELAHAN : ISTIRAHAT",
          "C. RASA LAPAR : MAKANAN",
          "D. LUKA RINGAN : PERBAN",
          "E. KELALAIAN : KECELAKAAN"
        ],
        "answer": "E",
        "explanation": "**Gempa** secara langsung memicu terjadinya **keruntuhan**, sejajar dengan **kelalaian** yang secara langsung memicu terjadinya **kecelakaan**. Opsi B, C, dan D justru merupakan tindakan atau benda untuk mengatasi kondisi di sebelah kiri."
      },
      {
        "pattern": "Tindakan Pencegahan vs Pemulihan",
        "question": "IMUNISASI : WABAH = ... : ...",
        "options": [
          "A. EVAKUASI : GEMPA BUMI",
          "B. REHABILITASI : BANJIR",
          "C. PENYELIDIKAN : KEJAHATAN",
          "D. PEMADAMAN : KEBAKARAN",
          "E. REBOISASI : LONGSOR"
        ],
        "answer": "E",
        "explanation": "**Imunisasi** dilakukan sebelum penyakit menyebar untuk mencegah **wabah**, sejajar dengan **reboisasi** (penghijauan kembali) yang dilakukan untuk mencegah **longsor**. Pilihan lain dilakukan setelah bencana atau kejahatan sudah terjadi."
      }
    ],
    "7": [
      {
        "pattern": "Gradasi Tingkat Kekuatan",
        "question": "RINTIK : DERAS = ... : ...",
        "options": [
          "A. BESAR : LUAS",
          "B. CEMAS : PANIK",
          "C. TINGGI : RENDAH",
          "D. PANAS : DINGIN",
          "E. RAMAI : SUNYI"
        ],
        "answer": "B",
        "explanation": "**Deras** adalah tingkat kekuatan yang jauh lebih tinggi dari **rintik** dalam satu sifat yang sama, sejajar dengan **panik** yang merupakan tingkat lebih kuat dari **cemas**. Opsi C, D, dan E salah karena merupakan pasangan lawan kata."
      },
      {
        "pattern": "Proses dan Wujud Akhir Zat",
        "question": "MENYUBLIM : GAS = ... : ...",
        "options": [
          "A. MENGEMBUN : CAIR",
          "B. MENCAIR : ES BATU",
          "C. MEMBEKU : AIR",
          "D. MENGUAP : AIR",
          "E. MENGKRISTAL : UAP"
        ],
        "answer": "A",
        "explanation": "Proses **menyublim** menghasilkan wujud akhir berupa **gas**, sejajar dengan proses **mengembun** yang menghasilkan wujud akhir berupa **cair**. Opsi B, C, D, dan E menjebak karena memasangkan nama proses dengan wujud zat awalnya."
      }
    ],
    "8": [
      {
        "pattern": "Imbuhan Sengaja (me-) vs Tidak Sengaja (ter-)",
        "question": "MENYENTUH : TERSENTUH = ... : ...",
        "options": [
          "A. MEMUKUL : DIPUKUL",
          "B. MENULIS : TULISAN",
          "C. MENDORONG : TERDORONG",
          "D. MEMBACA : BACAAN",
          "E. MENJAHIT : DIJAHIT"
        ],
        "answer": "C",
        "explanation": "**Menyentuh** (`me-`) berarti dilakukan dengan sengaja, sedangkan **tersentuh** (`ter-`) berarti terjadi tanpa sengaja. Pola imbuhan yang sama persis hanya ada pada **mendorong : terdorong**, bukan pasif `di-` atau kata benda `-an`."
      },
      {
        "pattern": "Konsistensi Awalan me- dan ter-",
        "question": "MENYINGGUNG : TERSINGGUNG = ... : ...",
        "options": [
          "A. MEMUKUL : DIPUKUL",
          "B. MENEGUR : TEGURAN",
          "C. MENJAHIT : DIJAHIT",
          "D. MENYAPU : DISAPU",
          "E. MELUKAI : TERLUKA"
        ],
        "answer": "E",
        "explanation": "**Menyinggung** adalah perbuatan sengaja (`me-`) dan **tersinggung** adalah keadaan yang terjadi tanpa sengaja (`ter-`), sejajar dengan **melukai : terluka**. Opsi A, C, dan D memakai awalan pasif biasa `di-`, sedangkan B berubah menjadi kata benda."
      }
    ],
    "9": [
      {
        "pattern": "Model A: Peran Pelaku, Alat, Bahan, Produk",
        "question": "Kalimat yang memiliki pola hubungan paling sejajar dengan kalimat: \"Pengrajin menggunakan pahat untuk mengukir kayu menjadi patung.\" adalah ....",
        "options": [
          "A. Petani menggunakan cangkul untuk bekerja di sawah setiap pagi",
          "B. Dokter menggunakan stetoskop untuk memeriksa detak jantung pasien",
          "C. Sopir menggunakan kemudi untuk mengarahkan bus menuju terminal",
          "D. Koki menggunakan wajan untuk memasak beras menjadi nasi goreng",
          "E. Siswa menggunakan penggaris untuk mengukur panjang garis di buku"
        ],
        "answer": "D",
        "explanation": "Pola **`[Pelaku]` menggunakan `[Alat]` untuk mengolah `[Bahan]` menjadi `[Produk]`** hanya terpenuhi pada opsi D: **koki** memakai **wajan** mengolah **beras** menjadi **nasi goreng**. Pilihan lainnya tidak memiliki perubahan bahan menjadi produk baru."
      },
      {
        "pattern": "Model C: Urutan Perancang Sebelum Pelaksana",
        "question": "Kalimat yang memiliki kesetaraan pola hubungan paling tepat dengan kalimat: \"Sutradara menyusun naskah adegan menggunakan komputer sebelum aktor memerankan tokoh.\" adalah ....",
        "options": [
          "A. Komponis menulis partitur lagu menggunakan piano sebelum musisi memainkan melodi",
          "B. Musisi memainkan melodi lagu menggunakan gitar setelah penonton memasuki gedung",
          "C. Penjahit memotong pola kain menggunakan gunting setelah pembeli membayar pesanan",
          "D. Pelukis mewarnai kanvas putih menggunakan kuas sambil mendengarkan musik klasik",
          "E. Editor memeriksa naskah buku menggunakan aplikasi setelah penulis mencetak sampul"
        ],
        "answer": "A",
        "explanation": "Pola **`[Perancang]` membuat `[Rancangan]` menggunakan `[Alat]` sebelum `[Pelaksana]` menjalankan `[Karya]`** terdapat persis pada opsi A: **komponis** menulis **partitur lagu** memakai **piano** **sebelum** **musisi** memainkan **melodi**."
      }
    ],
    "10": [
      {
        "pattern": "Model B: Syarat Gabungan dengan Kata 'dan'",
        "question": "Pernyataan yang memiliki pola penalaran paling sejajar dengan kalimat: \"Sistem jaringan akan lumpuh apabila server utama rusak dan listrik cadangan padam.\" adalah ....",
        "options": [
          "A. Panen padi akan berhasil apabila petani rajin memupuk atau hujan turun",
          "B. Sistem keamanan tetap aktif apabila kata sandi diganti atau jaringan diputus",
          "C. Pelayanan publik tetap lancar meskipun pegawai terbatas dan jaringan melambat",
          "D. Anggaran proyek bertambah apabila harga bahan naik atau jadwal diperpanjang",
          "E. Panen padi akan gagal apabila hama wereng menyerang dan saluran irigasi kering"
        ],
        "answer": "E",
        "explanation": "Pola **`[Dampak Buruk]` apabila `[Syarat 1]` dan `[Syarat 2]`** mewajibkan dua pemicu terjadi bersama lewat kata **`dan`**. Opsi E memenuhi seluruh susunan dan kata penghubung tersebut, sedangkan A, B, dan D memakai kata **`atau`**."
      },
      {
        "pattern": "Model E: Risiko dan Pembatal 'kecuali'",
        "question": "Manakah kalimat yang paling sejajar secara logika dengan pernyataan: \"Bangunan gudang berisiko terbakar jika terjadi korsleting listrik, kecuali alat pemadam otomatis menyemprotkan air.\"",
        "options": [
          "A. Tanaman anggrek pasti layu jika cuaca terik sehingga petugas menyiram air",
          "B. Bangunan gudang aman dari api jika petugas berjaga sehingga korsleting dicegah",
          "C. Tanaman anggrek berisiko layu jika cuaca terik, kecuali penyiram otomatis aktif",
          "D. Berkas arsip mudah rusak jika ruangan lembap karena alat pengatur suhu dimatikan",
          "E. Perjalanan kereta tertunda jika rel tergenang banjir meskipun petugas memeriksa jalur"
        ],
        "answer": "C",
        "explanation": "Susunan **`[Subjek]` berisiko `[Dampak Buruk]` jika `[Pemicu]`, kecuali `[Pencegahan Otomatis]`** menggunakan kata **`kecuali`** sebagai pembatal risiko. Hanya opsi C yang mempertahankan susunan dan kata pembatal risiko tersebut."
      }
    ],
    "11": [
      {
        "pattern": "Model D: Perbandingan Berbalik Nilai (X, Y, Z)",
        "question": "Kalimat yang memiliki pola hubungan logis sejajar dengan: \"Semakin besar hambatan listrik pada rangkaian, semakin kecil arus listrik yang mengalir untuk tegangan tetap.\" adalah ....",
        "options": [
          "A. Semakin rajin siswa berlatih soal, semakin tinggi nilai ujian pada mata pelajaran itu",
          "B. Semakin berat beban muatan truk, semakin lambat laju kendaraan saat tenaga mesin tetap",
          "C. Semakin luas lahan pertanian ditanami, semakin banyak hasil panen yang dikumpulkan petani",
          "D. Semakin lama mesin kendaraan menyala, semakin banyak bahan bakar yang terpakai di jalan",
          "E. Semakin besar daya lampu terpasang, semakin terang cahaya yang menerangi ruang tamu"
        ],
        "answer": "B",
        "explanation": "Kalimat acuan berpola **perbandingan berbalik nilai** (`semakin besar X, semakin kecil Y saat Z tetap`). Pola satu naik diikuti satu turun saat kondisi ketiga tetap hanya ada pada opsi B (`semakin berat beban` diikuti `semakin lambat laju` saat `tenaga mesin tetap`)."
      },
      {
        "pattern": "Membedakan Perbandingan Berbalik Nilai vs Searah",
        "question": "Kalimat yang memiliki pola hubungan logis sejajar dengan: \"Semakin cepat laju kendaraan di jalan raya, semakin singkat waktu tempuh menuju tujuan untuk jarak tetap.\" adalah ....",
        "options": [
          "A. Semakin lama mesin pompa air menyala, semakin banyak air tertampung di tangki saat aliran lancar",
          "B. Semakin banyak lampu yang dinyalakan, semakin besar tagihan listrik bulanan untuk tarif tetap",
          "C. Semakin tinggi kecepatan kipas angin, semakin besar aliran udara di ruang tamu saat daya cukup",
          "D. Semakin besar ukuran pipa air terpasang, semakin singkat waktu pengisian bak untuk volume tetap",
          "E. Semakin sering siswa berlatih soal, semakin tinggi nilai ujian yang diperoleh saat tes akhir"
        ],
        "answer": "D",
        "explanation": "Kalimat acuan membandingkan dua hal berlawanan arah: laju semakin **cepat** (`X` naik) membuat waktu tempuh semakin **singkat** (`Y` turun) untuk jarak **tetap** (`Z`). Pola ini hanya ada pada opsi D (`besar pipa` membuat `singkat waktu` untuk `volume tetap`)."
      }
    ],
    "12": [
      {
        "pattern": "Tiga Penyaring: Tolak Jebakan Wadah",
        "question": "ADEGAN : SANDIWARA = ... : ...",
        "options": [
          "A. PAKAIAN : LEMARI",
          "B. BAIT : SYAIR",
          "C. PANJANG : METER",
          "D. UANG : DOMPET",
          "E. BERAS : KARUNG"
        ],
        "answer": "B",
        "explanation": "Dengan menyaring fungsi hubungan, **adegan** adalah bagian penyusun **sandiwara**, sejajar dengan **bait** sebagai bagian penyusun **syair**. Opsi A, D, dan E adalah jebakan wadah penyimpanan, sedangkan C adalah besaran dengan satuannya."
      },
      {
        "pattern": "Penyaring Pencegahan vs Pemulihan",
        "question": "HELM : CEDERA KEPALA = ... : ...",
        "options": [
          "A. PERBAN : LUKA TERBUKA",
          "B. OBAT : DEMAM TINGGI",
          "C. TONGKAT : PATAH TULANG",
          "D. MASKER : PENULARAN VIRUS",
          "E. INFUS : DEHIDRASI BERAT"
        ],
        "answer": "D",
        "explanation": "Semua pilihan berkaitan dengan kesehatan, tetapi **helm** dipakai **sebelum** kecelakaan untuk mencegah **cedera kepala**. Dengan penyaring waktu kejadian, hanya **masker : penularan virus** yang bersifat pencegahan, sedangkan A, B, C, dan E dipakai sesudah sakit atau luka."
      }
    ],
    "13": [
      {
        "pattern": "Eliminasi 15 Detik: Kata Penghubung Logika",
        "question": "Pernyataan yang paling sejajar secara logika dengan kalimat: \"Kendaraan dilarang melintas apabila jembatan diperbaiki dan rambu penutup dipasang.\" adalah ....",
        "options": [
          "A. Pengunjung dilarang masuk apabila museum dibersihkan dan pintu utama dikunci",
          "B. Pengunjung boleh masuk apabila museum dibuka atau petugas tiket sudah hadir",
          "C. Kendaraan tetap melintas meskipun jalan diperbaiki dan rambu peringatan dipasang",
          "D. Peserta ujian wajib keluar apabila waktu habis atau pengawas memberi tanda",
          "E. Mahasiswa diizinkan pulang apabila kuliah selesai atau dosen berhalangan hadir"
        ],
        "answer": "A",
        "explanation": "Dengan memindai kata penghubung `apabila ... dan ...` serta larangan (`dilarang`), opsi B, D, dan E langsung gugur karena memakai `atau`, sedangkan C gugur karena memakai `meskipun`. Hanya opsi A yang sejajar persis secara logika dan susunan kata."
      },
      {
        "pattern": "Pembuktian Gabungan: Arah dan Pencegahan",
        "question": "TANGGUL : BANJIR = ... : ...",
        "options": [
          "A. KEBAKARAN : PEMADAM",
          "B. PERBAN : LUKA LAMA",
          "C. OBAT : SAKIT KEPALA",
          "D. PENANGKAL : PETIR",
          "E. KOMPRES : DEMAM TINGGI"
        ],
        "answer": "D",
        "explanation": "**Tanggul** (kiri) dipasang untuk mencegah atau menahan bahaya **banjir** (kanan) sebelum meluap, sejajar dengan **penangkal** (kiri) untuk mencegah bahaya sambaran **petir** (kanan). Opsi A terbalik serta terjadi saat kebakaran berlangsung, sedangkan B, C, dan E dipakai setelah sakit atau luka."
      }
    ]
  },
  "TIU-V02": {
    "0": [
      {
        "pattern": "Ingkaran Kalimat Tunggal",
        "question": "Ingkaran yang paling tepat dari pernyataan \"Petugas loket pelayanan mencetak nomor antrean peserta sejak pukul tujuh pagi\" adalah ....",
        "options": [
          "A. Petugas loket pelayanan tidak mencetak nomor antrean peserta sejak pukul tujuh pagi",
          "B. Semua peserta mengambil nomor antrean di loket pelayanan sejak pukul tujuh pagi",
          "C. Petugas loket pelayanan mencetak nomor antrean peserta setelah pukul tujuh pagi",
          "D. Sebagian petugas loket pelayanan lupa mencetak nomor antrean sejak pukul tujuh",
          "E. Peserta pelayanan tidak menerima nomor antrean dari petugas sejak pukul tujuh pagi"
        ],
        "answer": "A",
        "explanation": "Jika kalimat awal dilambangkan sebagai $p$, maka ingkaran tunggalnya adalah $\\neg p$ dengan menambahkan kata penyangkalan **tidak** tanpa mengubah subjek dan keterangan waktunya."
      },
      {
        "pattern": "Ingkaran Ganda pada Kalimat Negatif",
        "question": "Ingkaran yang paling tepat dari pernyataan \"Mesin pencetak kartu layanan di kantor kecamatan tidak mengalami gangguan teknis hari ini\" adalah ....",
        "options": [
          "A. Mesin pencetak kartu layanan di kantor kecamatan tidak beroperasi hari ini",
          "B. Mesin pencetak kartu layanan di kantor kecamatan mengalami gangguan teknis hari ini",
          "C. Semua mesin pencetak kartu di kantor kecamatan sedang diperbaiki teknisi hari ini",
          "D. Petugas kantor kecamatan mematikan mesin pencetak kartu sejak pagi hari ini",
          "E. Mesin pencetak kartu layanan di kantor kecamatan belum rusak pada hari ini"
        ],
        "answer": "B",
        "explanation": "Kalimat awal sudah berbentuk negatif ($\\neg p$, memakai kata **tidak**). Berdasarkan aturan ingkaran ganda $\\neg(\\neg p) \\equiv p$, menyangkal kalimat tersebut menghilangkan kata **tidak** sehingga menjadi **mengalami gangguan teknis hari ini**."
      }
    ],
    "1": [
      {
        "pattern": "Hukum De Morgan: Ingkaran Kata \"Dan\"",
        "question": "Ingkaran yang tepat dari pernyataan \"Pegawai negeri wajib menjaga rahasia jabatan **dan** menaati jam kerja instansi\" adalah ....",
        "options": [
          "A. Pegawai negeri tidak wajib menjaga rahasia jabatan dan tidak menaati jam kerja",
          "B. Pegawai negeri tidak wajib menjaga rahasia jabatan atau tidak menaati jam kerja",
          "C. Jika pegawai negeri menjaga rahasia jabatan, maka ia tidak menaati jam kerja",
          "D. Pegawai negeri wajib menjaga rahasia jabatan tetapi tidak menaati jam kerja",
          "E. Tidak ada pegawai negeri yang wajib menjaga rahasia jabatan dan jam kerja"
        ],
        "answer": "B",
        "explanation": "Menurut **Hukum De Morgan** $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$, menyangkal kalimat gabungan kata **dan** akan mengubahnya menjadi kata **atau** disertai penyangkalan pada kedua bagiannya."
      },
      {
        "pattern": "Hukum De Morgan: Ingkaran Kata \"Atau\"",
        "question": "Ingkaran yang paling tepat dari pernyataan \"Peserta ujian membawa kartu identitas **atau** surat keterangan domisili\" adalah ....",
        "options": [
          "A. Peserta ujian tidak membawa kartu identitas atau tidak membawa surat keterangan domisili",
          "B. Peserta ujian membawa kartu identitas dan tidak membawa surat keterangan domisili",
          "C. Peserta ujian tidak membawa kartu identitas tetapi membawa surat keterangan domisili",
          "D. Peserta ujian tidak membawa kartu identitas dan tidak membawa surat keterangan domisili",
          "E. Jika peserta ujian membawa kartu identitas, maka ia membawa surat keterangan domisili"
        ],
        "answer": "D",
        "explanation": "Menurut **Hukum De Morgan** $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$, menyangkal kalimat berpenghubung **atau** akan mengubah kata **atau** menjadi **dan** serta menyangkal kedua bagian kalimat."
      }
    ],
    "2": [
      {
        "pattern": "Ekuivalensi Implikasi ke Bentuk \"Atau\"",
        "question": "Pernyataan yang ekuivalen dengan kalimat \"Jika berkas pengajuan lengkap, maka izin usaha diterbitkan hari ini\" adalah ....",
        "options": [
          "A. Berkas pengajuan lengkap dan izin usaha tidak diterbitkan hari ini",
          "B. Jika izin usaha diterbitkan hari ini, maka berkas pengajuan lengkap",
          "C. Berkas pengajuan lengkap atau izin usaha tidak diterbitkan hari ini",
          "D. Jika berkas pengajuan tidak lengkap, maka izin usaha tidak diterbitkan",
          "E. Berkas pengajuan tidak lengkap atau izin usaha diterbitkan hari ini"
        ],
        "answer": "E",
        "explanation": "Kalimat implikasi $p \\Rightarrow q$ setara dengan bentuk disjungsi $\\neg p \\lor q$, yakni menyangkal syarat depan (**berkas pengajuan tidak lengkap**) **atau** membiarkan akibat belakang tetap (**izin usaha diterbitkan hari ini**)."
      },
      {
        "pattern": "Mengubah Bentuk \"Atau\" Menjadi \"Jika–Maka\"",
        "question": "Pernyataan yang ekuivalen dengan kalimat \"Pendaftar melengkapi berkas utama **atau** panitia menunda proses wawancara\" adalah ....",
        "options": [
          "A. Jika pendaftar tidak melengkapi berkas utama, maka panitia menunda proses wawancara",
          "B. Jika pendaftar melengkapi berkas utama, maka panitia tetap menunda proses wawancara",
          "C. Jika panitia menunda proses wawancara, maka pendaftar telah melengkapi berkas utama",
          "D. Pendaftar tidak melengkapi berkas utama dan panitia tidak menunda proses wawancara",
          "E. Jika pendaftar melengkapi berkas utama, maka panitia tidak menunda proses wawancara"
        ],
        "answer": "A",
        "explanation": "Bentuk disjungsi $p \\lor q$ setara dengan implikasi $\\neg p \\Rightarrow q$, yaitu **jika pendaftar tidak melengkapi berkas utama, maka panitia menunda proses wawancara**."
      }
    ],
    "3": [
      {
        "pattern": "Kontraposisi Implikasi Positif",
        "question": "Pernyataan yang ekuivalen dengan kalimat \"Jika layanan publik berbasis digital diterapkan, maka waktu antrean warga berkurang\" adalah ....",
        "options": [
          "A. Jika waktu antrean warga berkurang, maka layanan publik berbasis digital diterapkan",
          "B. Jika layanan publik berbasis digital tidak diterapkan, maka waktu antrean warga tidak berkurang",
          "C. Jika waktu antrean warga tidak berkurang, maka layanan publik berbasis digital tidak diterapkan",
          "D. Layanan publik berbasis digital sudah diterapkan dan waktu antrean warga tidak berkurang",
          "E. Waktu antrean warga berkurang atau layanan publik berbasis digital sudah mulai diterapkan"
        ],
        "answer": "C",
        "explanation": "Implikasi $p \\Rightarrow q$ setara dengan **kontraposisinya** $\\neg q \\Rightarrow \\neg p$ (menukar posisi syarat dan akibat sekaligus menyangkal kedua bagiannya), yaitu **opsi C**."
      },
      {
        "pattern": "Kontraposisi dengan Kalimat Awal Negatif",
        "question": "Pernyataan yang ekuivalen dengan kalimat \"Jika pemohon tidak melampirkan surat tugas, maka akses ruang arsip ditutup\" adalah ....",
        "options": [
          "A. Jika akses ruang arsip tidak ditutup, maka pemohon melampirkan surat tugas",
          "B. Jika akses ruang arsip ditutup, maka pemohon tidak melampirkan surat tugas",
          "C. Jika pemohon melampirkan surat tugas, maka akses ruang arsip tidak ditutup",
          "D. Pemohon tidak melampirkan surat tugas dan akses ruang arsip tidak ditutup",
          "E. Pemohon tidak melampirkan surat tugas atau akses ruang arsip tidak ditutup"
        ],
        "answer": "A",
        "explanation": "Kalimat awal berbentuk $\\neg p \\Rightarrow q$. Kontraposisinya menukar posisi dan menyangkal keduanya menjadi $\\neg q \\Rightarrow \\neg(\\neg p)$, yakni $\\neg q \\Rightarrow p$: **jika akses ruang arsip tidak ditutup, maka pemohon melampirkan surat tugas**."
      }
    ],
    "4": [
      {
        "pattern": "Negasi Implikasi Tunggal",
        "question": "Ingkaran yang paling tepat dari pernyataan \"Jika cuaca cerah sepanjang pagi, maka upacara bendera dilaksanakan di lapangan\" adalah ....",
        "options": [
          "A. Cuaca cerah sepanjang pagi dan upacara bendera tidak dilaksanakan di lapangan",
          "B. Jika cuaca tidak cerah sepanjang pagi, maka upacara bendera tidak dilaksanakan",
          "C. Cuaca tidak cerah sepanjang pagi atau upacara bendera dilaksanakan di lapangan",
          "D. Jika upacara bendera tidak dilaksanakan di lapangan, maka cuaca tidak cerah",
          "E. Cuaca tidak cerah sepanjang pagi dan upacara bendera dilaksanakan di lapangan"
        ],
        "answer": "A",
        "explanation": "Ingkaran implikasi $\\neg(p \\Rightarrow q) \\equiv p \\land \\neg q$ menghilangkan kata \"jika–maka\": syarat $p$ tetap terjadi (**cuaca cerah sepanjang pagi**) dan akibat $q$ tidak terjadi (**upacara bendera tidak dilaksanakan di lapangan**)."
      },
      {
        "pattern": "Negasi Implikasi dengan Akibat Gabungan",
        "question": "Ingkaran yang paling tepat dari pernyataan \"Jika anggaran pemeliharaan disetujui, maka jalan desa diaspal **dan** lampu penerangan dipasang\" adalah ....",
        "options": [
          "A. Anggaran pemeliharaan disetujui dan jalan desa tidak diaspal dan lampu tidak dipasang",
          "B. Anggaran pemeliharaan disetujui dan jalan desa tidak diaspal atau lampu tidak dipasang",
          "C. Jika anggaran pemeliharaan tidak disetujui, maka jalan tidak diaspal atau lampu mati",
          "D. Anggaran pemeliharaan tidak disetujui atau jalan desa tidak diaspal dan lampu dipasang",
          "E. Jika jalan desa tidak diaspal atau lampu tidak dipasang, maka anggaran tidak disetujui"
        ],
        "answer": "B",
        "explanation": "Ingkaran $\\neg(p \\Rightarrow (q \\land r)) \\equiv p \\land (\\neg q \\lor \\neg r)$ mempertahankan $p$ tetap terjadi dan menggunakan Hukum De Morgan untuk mengubah kata **dan** pada akibat menjadi **atau** (**opsi B**)."
      }
    ],
    "5": [
      {
        "pattern": "Modus Ponens Dasar",
        "question": "Jika pegawai menyelesaikan laporan bulanan tepat waktu, maka tunjangan kinerja dicairkan penuh. Rina menyelesaikan laporan bulanan tepat waktu. Simpulan yang tepat adalah ....",
        "options": [
          "A. Tunjangan kinerja Rina dicairkan penuh oleh bendahara",
          "B. Rina tidak menerima tunjangan kinerja pada bulan ini",
          "C. Laporan bulanan Rina diperiksa ulang oleh kepala bagian",
          "D. Tunjangan kinerja Rina dipotong sebagian karena terlambat",
          "E. Rina mendapat tambahan cuti tahunan dari pimpinan kantor"
        ],
        "answer": "A",
        "explanation": "Berdasarkan pola **Modus Ponens** $(p \\Rightarrow q) \\land p \\implies q$, karena syarat $p$ terpenuhi oleh Rina, maka akibat $q$ (**tunjangan kinerja Rina dicairkan penuh**) pasti terjadi."
      },
      {
        "pattern": "Modus Ponens dengan Syarat Ganda",
        "question": "Jika peserta seleksi hadir sebelum pukul delapan **dan** membawa kartu peserta asli, maka peserta diizinkan masuk ke ruang ujian. Pagi ini Dani hadir pukul tujuh tiga puluh **dan** membawa kartu peserta asli. Simpulan yang tepat adalah ....",
        "options": [
          "A. Dani diwajibkan menunggu di luar ruangan hingga sesi berikutnya",
          "B. Dani diarahkan mengikuti ujian susulan pada hari berikutnya",
          "C. Dani diizinkan masuk ke ruang ujian pada pagi hari tersebut",
          "D. Panitia meminta Dani mengganti kartu peserta dengan fotokopi",
          "E. Ruang ujian bagi Dani dipindahkan panitia ke gedung sebelah"
        ],
        "answer": "C",
        "explanation": "Syarat gabungan $p \\land r$ (hadir sebelum pukul delapan dan membawa kartu peserta asli) keduanya terpenuhi oleh Dani, sehingga dengan **Modus Ponens** akibat $q$ (**Dani diizinkan masuk ke ruang ujian**) terjadi."
      }
    ],
    "6": [
      {
        "pattern": "Modus Tollens Dasar",
        "question": "Jika sistem pendingin ruang arsip berfungsi normal, maka suhu ruangan tetap stabil di bawah dua puluh derajat. Pagi ini suhu ruang arsip meningkat melewati dua puluh derajat. Simpulan yang sah adalah ....",
        "options": [
          "A. Pintu ruang arsip terbuka lebar sejak kemarin sore",
          "B. Sistem pendingin ruang arsip tidak berfungsi normal",
          "C. Petugas kebersihan mematikan sakelar listrik utama",
          "D. Berkas dokumen di ruang arsip dipindahkan ke luar",
          "E. Suhu udara di luar gedung mengalami kenaikan drastis"
        ],
        "answer": "B",
        "explanation": "Berdasarkan pola **Modus Tollens** $(p \\Rightarrow q) \\land \\neg q \\implies \\neg p$, fakta suhu tidak stabil ($\\neg q$) memastikan **sistem pendingin ruang arsip tidak berfungsi normal** ($\\neg p$)."
      },
      {
        "pattern": "Modus Tollens pada Pernyataan Negatif",
        "question": "Jika petugas jaga tidak mengunci gerbang utama, maka alarm gedung berbunyi otomatis. Malam ini alarm gedung tidak berbunyi otomatis. Simpulan yang paling tepat adalah ....",
        "options": [
          "A. Petugas jaga belum mengunci gerbang utama pada malam ini",
          "B. Sistem alarm gedung mengalami kerusakan sejak sore tadi",
          "C. Petugas jaga sudah mengunci gerbang utama pada malam ini",
          "D. Listrik di sekitar gerbang utama dipadamkan oleh petugas",
          "E. Seluruh pintu gedung utama dibiarkan terbuka sepanjang malam"
        ],
        "answer": "C",
        "explanation": "Premis 1 berbentuk $\\neg p \\Rightarrow q$ ($p$ = petugas mengunci gerbang utama). Karena alarm tidak berbunyi ($\\neg q$), menurut **Modus Tollens** hasilnya adalah $\\neg(\\neg p) \\equiv p$, yaitu **petugas jaga sudah mengunci gerbang utama**."
      }
    ],
    "7": [
      {
        "pattern": "Silogisme Hipotetis Dasar",
        "question": "Jika kurikulum pelatihan diperbarui, maka keterampilan digital pegawai meningkat. Jika keterampilan digital pegawai meningkat, maka pelayanan masyarakat menjadi lebih cepat. Simpulan yang paling tepat adalah ....",
        "options": [
          "A. Jika pelayanan masyarakat menjadi lebih cepat, maka kurikulum pelatihan diperbarui",
          "B. Jika kurikulum pelatihan tidak diperbarui, maka pelayanan masyarakat menjadi melambat",
          "C. Jika kurikulum pelatihan diperbarui, maka pelayanan masyarakat menjadi lebih cepat",
          "D. Keterampilan digital pegawai meningkat meskipun kurikulum pelatihan tidak diperbarui",
          "E. Pelayanan masyarakat menjadi lebih cepat tanpa adanya pembaruan kurikulum pelatihan"
        ],
        "answer": "C",
        "explanation": "Melalui **Silogisme Hipotetis** $(p \\Rightarrow q) \\land (q \\Rightarrow r) \\implies (p \\Rightarrow r)$, bagian penghubung $q$ (keterampilan digital meningkat) dicoret sehingga tersisa **opsi C**."
      },
      {
        "pattern": "Silogisme Hipotetis dalam Bentuk Kontraposisi",
        "question": "Jika generator cadangan aktif, maka server data beroperasi. Jika server data beroperasi, maka layanan daring tetap lancar. Simpulan yang paling tepat adalah ....",
        "options": [
          "A. Jika layanan daring tetap lancar, maka generator cadangan aktif",
          "B. Jika generator cadangan tidak aktif, maka layanan daring terhenti",
          "C. Jika server data tidak beroperasi, maka layanan daring tetap lancar",
          "D. Jika layanan daring tidak lancar, maka generator cadangan tidak aktif",
          "E. Generator cadangan tidak aktif meskipun layanan daring tetap lancar"
        ],
        "answer": "D",
        "explanation": "Dengan **Silogisme Hipotetis**, rantai premis menghasilkan $p \\Rightarrow r$ (jika generator aktif, maka layanan lancar). Bentuk yang setara di opsi jawaban adalah **kontraposisinya** $\\neg r \\Rightarrow \\neg p$ (**opsi D**)."
      }
    ],
    "8": [
      {
        "pattern": "Silogisme Disjungtif Dasar",
        "question": "Pada akhir pekan ini, panitia menyelenggarakan simulasi ujian secara daring **atau** mengadakan pembekalan tatap muka di aula. Ternyata panitia tidak menyelenggarakan simulasi ujian secara daring. Simpulan yang sah adalah ....",
        "options": [
          "A. Panitia membatalkan seluruh rangkaian kegiatan akhir pekan ini",
          "B. Peserta ujian diminta belajar mandiri dari rumah masing-masing",
          "C. Simulasi ujian secara daring diundur hingga pekan berikutnya",
          "D. Panitia menyelenggarakan pembekalan tatap muka di aula kantor",
          "E. Pembekalan tatap muka di aula juga ikut ditunda pelaksanaannya"
        ],
        "answer": "D",
        "explanation": "Berdasarkan **Silogisme Disjungtif** $(p \\lor q) \\land \\neg p \\implies q$, karena pilihan pertama tidak dilaksanakan ($\\neg p$), pilihan kedua (**pembekalan tatap muka di aula**) pasti diselenggarakan."
      },
      {
        "pattern": "Batas Silogisme Disjungtif (Satu Pilihan Terjadi)",
        "question": "Untuk meningkatkan kompetensi, pegawai mengikuti kursus bahasa asing **atau** mengikuti pelatihan analisis data. Diketahui Raka telah mengikuti kursus bahasa asing. Simpulan yang paling tepat berdasarkan kaidah logika adalah ....",
        "options": [
          "A. Raka dipastikan tidak mengikuti pelatihan analisis data sama sekali",
          "B. Raka pasti gagal mendaftar pada program pelatihan analisis data",
          "C. Raka juga pasti mengikuti pelatihan analisis data di bulan yang sama",
          "D. Raka memilih tidak mengikuti kursus bahasa asing maupun analisis data",
          "E. Tidak dapat dipastikan apakah Raka mengikuti pelatihan analisis data"
        ],
        "answer": "E",
        "explanation": "Dalam kalimat $p \\lor q$, kata **atau** memungkinkan kedua pilihan terjadi bersamaan. Karena fakta hanya menyebut $p$ terjadi, kita **tidak dapat memastikan** apakah $q$ (pelatihan analisis data) ikut diambil Raka atau tidak."
      }
    ],
    "9": [
      {
        "pattern": "Kesesatan Akibat Terjadi (Affirming Consequent)",
        "question": "Jika jaringan serat optik putus, maka koneksi internet kantor terputus. Siang ini koneksi internet kantor terputus. Simpulan yang paling tepat berdasarkan kaidah logika adalah ....",
        "options": [
          "A. Tidak dapat ditarik simpulan bahwa jaringan serat optik putus",
          "B. Jaringan serat optik di sekitar kantor dipastikan telah putus",
          "C. Penyedia layanan internet sedang melakukan perbaikan jaringan",
          "D. Jaringan serat optik tidak putus melainkan listrik yang padam",
          "E. Seluruh perangkat komputer kantor mengalami kerusakan sistem"
        ],
        "answer": "A",
        "explanation": "Pola $(p \\Rightarrow q) \\land q \\not\\implies p$ adalah kesesatan logika karena terputusnya koneksi internet bisa disebabkan oleh hal lain di luar putusnya serat optik."
      },
      {
        "pattern": "Kesesatan Syarat Gagal (Denying Antecedent)",
        "question": "Jika curah hujan di wilayah kota sangat tinggi, maka beberapa ruas jalan utama tergenang air. Hari ini curah hujan di wilayah kota tidak tinggi. Simpulan yang paling tepat adalah ....",
        "options": [
          "A. Seluruh ruas jalan utama di wilayah kota dipastikan kering tanpa air",
          "B. Tidak dapat disimpulkan bahwa ruas jalan utama tidak tergenang air",
          "C. Beberapa ruas jalan utama di wilayah kota pasti tergenang air hujan",
          "D. Saluran drainase di sepanjang jalan utama berfungsi dengan sangat baik",
          "E. Pemerintah kota tidak perlu menyiagakan petugas pompa air di jalan"
        ],
        "answer": "B",
        "explanation": "Pola $(p \\Rightarrow q) \\land \\neg p \\not\\implies \\neg q$ merupakan kesesatan logika karena kondisi jalan tetap mungkin tergenang akibat penyebab selain curah hujan tinggi."
      }
    ],
    "10": [
      {
        "pattern": "Ingkaran Kuantor Universal (\"Semua\")",
        "question": "Ingkaran yang paling tepat dari pernyataan \"Semua peserta seleksi kompetensi dasar membawa papan ujian transparan\" adalah ....",
        "options": [
          "A. Semua peserta seleksi kompetensi dasar tidak membawa papan ujian transparan",
          "B. Tidak ada peserta seleksi kompetensi dasar yang membawa papan ujian transparan",
          "C. Ada peserta seleksi kompetensi dasar yang tidak membawa papan ujian transparan",
          "D. Sebagian besar peserta seleksi kompetensi dasar membawa papan ujian transparan",
          "E. Hanya satu peserta seleksi kompetensi dasar yang membawa papan ujian transparan"
        ],
        "answer": "C",
        "explanation": "Ingkaran kuantor universal $\\neg(\\forall x,\\, P(x)) \\equiv \\exists x,\\, \\neg P(x)$ mengganti kata **semua** menjadi **ada/sebagian** disertai penyangkalan predikatnya (**tidak membawa**)."
      },
      {
        "pattern": "Ingkaran Kuantor Eksistensial (\"Ada/Beberapa\")",
        "question": "Ingkaran yang paling tepat dari pernyataan \"Ada peserta rapat koordinasi yang tidak menandatangani daftar hadir\" adalah ....",
        "options": [
          "A. Ada peserta rapat koordinasi yang sudah menandatangani daftar hadir",
          "B. Sebagian besar peserta rapat koordinasi tidak mengisi daftar hadir",
          "C. Semua peserta rapat koordinasi telah menandatangani daftar hadir",
          "D. Semua peserta rapat koordinasi tidak menandatangani daftar hadir",
          "E. Tidak ada peserta rapat koordinasi yang hadir di ruang pertemuan"
        ],
        "answer": "C",
        "explanation": "Ingkaran $\\neg(\\exists x,\\, \\neg H(x)) \\equiv \\forall x,\\, H(x)$ mengubah **ada** menjadi **semua** dan meniadakan kata **tidak**, sehingga menjadi **semua peserta rapat koordinasi telah menandatangani daftar hadir**."
      }
    ],
    "11": [
      {
        "pattern": "Silogisme Universal + Eksistensial",
        "question": "Semua buku referensi di ruang baca utama dilarang dipinjam keluar gedung. Sebagian koleksi terbitan lama ditempatkan di ruang baca utama. Simpulan yang tepat adalah ....",
        "options": [
          "A. Semua koleksi terbitan lama dilarang dipinjam keluar gedung perpustakaan",
          "B. Semua buku yang dilarang dipinjam keluar gedung merupakan terbitan lama",
          "C. Tidak ada koleksi terbitan lama yang disimpan di dalam ruang baca utama",
          "D. Sebagian koleksi terbitan lama dilarang dipinjam keluar gedung perpustakaan",
          "E. Sebagian buku di ruang baca utama boleh dipinjam keluar oleh pengunjung"
        ],
        "answer": "D",
        "explanation": "Kombinasi premis **Semua** dan **Sebagian** yang saling beririsan di ruang baca utama wajib menghasilkan simpulan berkuantor **Sebagian** (**opsi D**)."
      },
      {
        "pattern": "Silogisme Dua Premis Eksistensial (\"Sebagian + Sebagian\")",
        "question": "Sebagian peserta seminar nasional berasal dari perguruan tinggi negeri. Sebagian lulusan perguruan tinggi negeri bekerja di lembaga riset pemerintah. Simpulan yang tepat adalah ....",
        "options": [
          "A. Sebagian peserta seminar nasional bekerja di lembaga riset pemerintah",
          "B. Semua peserta seminar nasional bekerja di lembaga riset pemerintah",
          "C. Tidak ada peserta seminar nasional yang bekerja di lembaga riset negara",
          "D. Semua pekerja di lembaga riset pemerintah mengikuti seminar nasional",
          "E. Tidak dapat ditarik kesimpulan hubungan peserta seminar dan lembaga riset"
        ],
        "answer": "E",
        "explanation": "Dua premis yang sama-sama berkuantor **Sebagian** tidak menjamin kedua irisan bertemu pada anggota yang sama di dalam kelompok perantara, sehingga **tidak dapat ditarik kesimpulan**."
      }
    ],
    "12": [
      {
        "pattern": "Silogisme 3 Premis dengan Kata \"Kecuali\"",
        "question": "Semua pegawai di unit layanan terpadu wajib mengenakan seragam batik pada hari Kamis, **kecuali** pegawai yang bertugas di lapangan. Setiap pegawai yang mengenakan seragam batik wajib memakai tanda pengenal resmi. Diketahui Sari adalah pegawai unit layanan terpadu yang hari Kamis ini tidak memakai tanda pengenal resmi. Simpulan yang tepat mengenai Sari adalah ....",
        "options": [
          "A. Sari sedang menjalani cuti tahunan di luar kota pada hari Kamis",
          "B. Sari lupa membawa seragam batik meskipun bertugas di dalam kantor",
          "C. Sari bukan pegawai yang terdaftar di unit layanan terpadu tersebut",
          "D. Sari sedang menjalankan tugas di lapangan pada hari Kamis tersebut",
          "E. Sari mendapat izin khusus untuk tidak memakai tanda pengenal kantor"
        ],
        "answer": "D",
        "explanation": "Mulai dari fakta akhir: Sari tidak memakai tanda pengenal ($\\neg R$). Dengan **Modus Tollens** pada premis kedua, Sari pasti tidak mengenakan batik ($\\neg B$), sehingga ia wajib masuk kelompok pengecualian (**bertugas di lapangan**)."
      },
      {
        "pattern": "Kata Jebakan \"Hanya Jika\" dan Modus Tollens",
        "question": "Dana bantuan operasional dicairkan **hanya jika** laporan pertanggungjawaban triwulan sebelumnya telah disahkan. Diketahui laporan pertanggungjawaban triwulan sebelumnya milik sekolah X belum disahkan. Simpulan yang tepat adalah ....",
        "options": [
          "A. Dana bantuan operasional untuk sekolah X tidak dicairkan",
          "B. Dana bantuan operasional untuk sekolah X dicairkan sebagian",
          "C. Sekolah X mendapat perpanjangan waktu pengesahan laporan",
          "D. Laporan pertanggungjawaban sekolah X langsung disahkan hari ini",
          "E. Sekolah X tidak perlu menyusun laporan pertanggungjawaban lagi"
        ],
        "answer": "A",
        "explanation": "Kalimat \"$p$ **hanya jika** $q$\" berarti $p \\Rightarrow q$. Karena laporan belum disahkan ($\\neg q$), dengan **Modus Tollens** dana bantuan operasional untuk sekolah X **tidak dicairkan** ($\\neg p$)."
      }
    ],
    "13": [
      {
        "pattern": "Eliminasi Cepat: 3 Premis Akibat Gabungan",
        "question": "Jika sistem pembayaran pajak diperbarui, maka wajib pajak dapat melapor dari rumah **dan** penerimaan daerah meningkat. Jika penerimaan daerah meningkat, maka pembangunan fasilitas umum dipercepat. Diketahui pembangunan fasilitas umum tidak dipercepat. Simpulan yang paling tepat adalah ....",
        "options": [
          "A. Wajib pajak sudah dapat melapor pajak langsung dari rumah masing-masing",
          "B. Penerimaan daerah tetap meningkat meskipun pembangunan belum dipercepat",
          "C. Sebagian wajib pajak enggan menggunakan sistem pembayaran pajak terbaru",
          "D. Pembangunan fasilitas umum ditunda karena kekurangan tenaga kontraktor",
          "E. Sistem pembayaran pajak belum diperbarui oleh pihak pemerintah daerah"
        ],
        "answer": "E",
        "explanation": "Telusuri dari belakang: pembangunan tidak dipercepat $\\implies$ penerimaan daerah tidak meningkat. Gagalnya satu komponen pada akibat gabungan \"dan\" sudah cukup memakai **Modus Tollens** untuk memastikan **sistem pembayaran pajak belum diperbarui**."
      },
      {
        "pattern": "Eliminasi Cepat: Kuantor \"Sementara\" & Kata Jebakan",
        "question": "Semua peserta pelatihan dasar wajib mengikuti apel pagi. Sementara peserta gelombang kedua adalah peserta pelatihan dasar. Simpulan yang tepat adalah ....",
        "options": [
          "A. Semua peserta gelombang kedua wajib mengikuti apel pagi setiap hari",
          "B. Tidak ada peserta gelombang kedua yang wajib mengikuti apel pagi",
          "C. Semua peserta yang mengikuti apel pagi berasal dari gelombang kedua",
          "D. Sebagian peserta gelombang kedua wajib mengikuti kegiatan apel pagi",
          "E. Sebagian peserta pelatihan dasar tidak mengikuti kegiatan apel pagi"
        ],
        "answer": "D",
        "explanation": "Kata **Sementara** bermakna sama dengan **Sebagian** ($\\exists$). Kombinasi **Semua + Sebagian** langsung mencoret opsi berawalan **Semua** atau **Tidak ada**, sehingga menyisakan **opsi D**."
      }
    ]
  },
  "TIU-V03": {
    "0": [
      {
        "pattern": "Mengurangi Kemungkinan dari Patokan Pasti",
        "question": "Lima gedung kantor—P, Q, R, S, dan T—berderet lurus dari Barat ke Timur dengan nomor 1 sampai 5. Gedung R berada di nomor 3. Gedung P berada tepat di sebelah Barat gedung R. Gedung T berada di salah satu ujung deretan dan lebih ke Timur daripada gedung Q, sedangkan gedung Q berada di sebelah Timur gedung R. Gedung yang menempati nomor 1 dan nomor 4 berturut-turut adalah ....",
        "options": [
          "A. Gedung T dan gedung Q",
          "B. Gedung S dan gedung Q",
          "C. Gedung Q dan gedung S",
          "D. Gedung S dan gedung T",
          "E. Gedung P dan gedung Q"
        ],
        "answer": "B",
        "explanation": "Kunci posisi pasti terlebih dahulu: R = 3 dan P tepat di Barat R sehingga P = 2. Karena Q di sebelah Timur R (nomor 4 atau 5) dan T berada di ujung sekaligus lebih ke Timur daripada Q, maka T pasti di nomor 5 dan Q di nomor 4. Sisa satu-satunya posisi yaitu nomor 1 diisi oleh S, membentuk urutan S, P, R, Q, T. Jadi nomor 1 dan 4 adalah **Gedung S dan gedung Q**."
      },
      {
        "pattern": "Menghubungkan Petunjuk Langsung",
        "question": "Empat pelamar kerja—Adi, Beni, Cici, dan Dodi—datang ke ruang wawancara pada empat jam berbeda: pukul 08.00, 09.00, 10.00, dan 11.00. Adi datang paling akhir. Beni datang tepat sebelum Dodi, tetapi tidak datang paling awal. Siapakah yang datang pada pukul 08.00 dan pukul 10.00 berturut-turut?",
        "options": [
          "A. Beni dan Adi",
          "B. Cici dan Beni",
          "C. Dodi dan Adi",
          "D. Cici dan Dodi",
          "E. Beni dan Dodi"
        ],
        "answer": "D",
        "explanation": "Adi datang paling akhir sehingga Adi menempati pukul 11.00. Pasangan berurutan [Beni, Dodi] tidak boleh dimulai pukul 08.00 karena Beni tidak datang paling awal, sehingga [Beni, Dodi] harus menempati pukul 09.00 dan 10.00. Sisa pukul 08.00 diisi oleh Cici, sehingga yang datang pukul 08.00 dan 10.00 adalah **Cici dan Dodi**."
      }
    ],
    "1": [
      {
        "pattern": "Tabel Coret Objek dan Warna",
        "question": "Empat staf—Dina, Eko, Fani, dan Gilang—masing-masing memegang satu map berwarna berbeda: Merah, Biru, Hijau, dan Kuning. Dina tidak memegang map Merah maupun Biru. Map milik Eko bukan Biru dan bukan Hijau. Jika Fani memegang map Merah, map yang dipegang oleh Gilang berwarna ....",
        "options": [
          "A. Map berwarna Merah",
          "B. Map berwarna Hijau",
          "C. Map berwarna Biru",
          "D. Map berwarna Kuning",
          "E. Map berwarna Ungu"
        ],
        "answer": "C",
        "explanation": "Pada tabel coret, Fani = Merah mendapat tanda centang sehingga warna Merah disilang untuk staf lain. Eko bukan Biru, bukan Hijau, dan bukan Merah sehingga baris Eko menyisakan Kuning (centang). Dina bukan Merah, bukan Biru, dan bukan Kuning sehingga Dina = Hijau, menyisakan satu kotak kosong untuk Gilang yaitu **Map berwarna Biru**."
      },
      {
        "pattern": "Tabel Coret Pencocokan Kota",
        "question": "Tiga pegawai—Raka, Sinta, dan Tono—ditempatkan di tiga kota berbeda: Bandung, Surabaya, dan Medan. Sinta tidak bertugas di Bandung maupun Medan. Tono tidak bertugas di Bandung. Di kota manakah Raka dan Tono bertugas berturut-turut?",
        "options": [
          "A. Surabaya dan Medan",
          "B. Bandung dan Medan",
          "C. Medan dan Bandung",
          "D. Bandung dan Surabaya",
          "E. Medan dan Surabaya"
        ],
        "answer": "B",
        "explanation": "Sinta disilang pada kolom Bandung dan Medan sehingga Sinta pasti mendapat tanda centang di Surabaya (dan kolom Surabaya disilang untuk pegawai lain). Tono disilang pada Bandung dan Surabaya sehingga Tono = Medan, menyisakan Raka = Bandung. Jadi Raka dan Tono bertugas di **Bandung dan Medan**."
      }
    ],
    "2": [
      {
        "pattern": "Menerjemahkan Simbol Perbandingan",
        "question": "Dalam catatan cepat soal peringkat nilai ujian lima siswa (A, B, C, D, dan E), tertulis ringkasan syarat: A > C, B < D, C > D, dan E > A. Jika setiap simbol > dibaca sebagai \"nilainya lebih tinggi daripada\" dan < dibaca sebagai \"nilainya lebih rendah daripada\", siswa manakah yang meraih nilai tertinggi ketiga?",
        "options": [
          "A. Siswa A",
          "B. Siswa B",
          "C. Siswa C",
          "D. Siswa D",
          "E. Siswa E"
        ],
        "answer": "C",
        "explanation": "Syarat B < D sama artinya dengan D > B. Jika semua relasi disambungkan dari yang tertinggi ke terendah diperoleh rantai E > A > C > D > B. Dengan demikian, urutan tertinggi ke-1 adalah E, ke-2 adalah A, dan ke-3 adalah **Siswa C**."
      },
      {
        "pattern": "Membaca Simbol Implikasi dan Negasi",
        "question": "Seorang peserta mencatat aturan panitia menggunakan simbol: R ⇒ B dan ¬(B ∧ K), dengan arti R = Rani masuk tim, B = Bima masuk tim, K = Kiki masuk tim, tanda ⇒ dibaca \"jika ... maka ...\", tanda ¬ dibaca \"tidak\", dan tanda ∧ dibaca \"dan\". Apabila diketahui Rani masuk tim, manakah kondisi yang PASTI BENAR?",
        "options": [
          "A. Bima masuk tim dan Kiki masuk tim",
          "B. Bima tidak masuk tim dan Kiki masuk tim",
          "C. Bima masuk tim dan Kiki tidak masuk tim",
          "D. Bima dan Kiki keduanya tidak masuk tim",
          "E. Rani dan Kiki keduanya masuk tim"
        ],
        "answer": "C",
        "explanation": "Karena R terjadi (Rani masuk tim), aturan R ⇒ B mewajibkan B juga terjadi (Bima masuk tim). Selanjutnya, aturan ¬(B ∧ K) melarang B dan K terjadi bersamaan; karena B sudah pasti masuk, maka K pasti gugur (Kiki tidak masuk tim). Jadi kondisi yang pasti benar adalah **Bima masuk tim dan Kiki tidak masuk tim**."
      }
    ],
    "3": [
      {
        "pattern": "Urutan Linear dan Peringkat",
        "question": "Lima pelari—K, L, M, N, dan O—mencapai garis finis pada waktu berbeda. K finis lebih cepat daripada L, tetapi lebih lambat daripada M. N finis lebih cepat daripada M, sedangkan O finis tepat di antara K dan L. Pelari yang finis pada urutan kedua dan keempat berturut-turut adalah ....",
        "options": [
          "A. Pelari K dan pelari O",
          "B. Pelari N dan pelari K",
          "C. Pelari M dan pelari L",
          "D. Pelari M dan pelari O",
          "E. Pelari K dan pelari L"
        ],
        "answer": "D",
        "explanation": "Dari hubungan lebih cepat (>) diperoleh M > K > L dan N > M. Karena O berada tepat di antara K dan L, maka susunan dari tercepat ke terlambat adalah N > M > K > O > L. Jadi pelari pada urutan kedua dan keempat adalah **Pelari M dan pelari O**."
      },
      {
        "pattern": "Makna Kata Kunci \"Di Antara\"",
        "question": "Lima berkas—P, Q, R, S, dan T—disusun berurutan dari nomor 1 sampai 5. Berkas R berada di urutan ke-2. Berkas Q berada di antara berkas P dan berkas S. Jika berkas T berada di urutan ke-5, pernyataan manakah yang PASTI SALAH?",
        "options": [
          "A. Berkas P berada di urutan pertama",
          "B. Berkas S berada di urutan keempat",
          "C. Berkas Q berada di urutan ketiga",
          "D. Berkas Q berada di urutan pertama",
          "E. Berkas P berada di urutan keempat"
        ],
        "answer": "D",
        "explanation": "Setelah R = 2 dan T = 5 dikunci, slot yang tersisa bagi P, Q, dan S hanya nomor 1, 3, dan 4. Karena Q berada di antara P dan S, posisi Q wajib berada di tengah ketiga slot tersebut yaitu nomor 3 (sementara P dan S boleh di 1 dan 4 atau sebaliknya). Jadi pernyataan **Berkas Q berada di urutan pertama** pasti salah."
      }
    ],
    "4": [
      {
        "pattern": "Duduk Berhadapan Dua Baris",
        "question": "Enam peserta rapat duduk saling berhadapan pada dua baris kursi (posisi 1 hingga 3 dari Barat ke Timur). Baris Utara (menghadap Selatan) ditempati A, B, dan C. Baris Selatan (menghadap Utara) ditempati X, Y, dan Z. A duduk di posisi 1 dan berhadapan dengan X. Y duduk di posisi 2, sedangkan Z duduk tepat di sebelah kanan Y. Jika B duduk tepat di sebelah kanan C, siapakah yang duduk tepat berhadapan dengan Z?",
        "options": [
          "A. Peserta A di ujung Barat",
          "B. Peserta B di posisi tengah",
          "C. Peserta X di baris Selatan",
          "D. Peserta Y di posisi tengah",
          "E. Peserta C di ujung Timur"
        ],
        "answer": "E",
        "explanation": "Pada Baris Selatan (menghadap Utara), arah kanan bergerak ke Timur sehingga Z yang duduk di kanan Y (posisi 2) menempati posisi 3, dan X berhadapan dengan A (posisi 1). Pada Baris Utara (menghadap Selatan), arah kanan justru bergerak ke Barat sehingga B yang di kanan C harus lebih Barat dari C, menghasilkan B = 2 dan C = 3. Jadi yang berhadapan dengan Z di posisi 3 adalah **Peserta C di ujung Timur**."
      },
      {
        "pattern": "Menentukan Arah Kanan Baris Utara",
        "question": "Enam peserta wawancara duduk saling berhadapan pada dua baris kursi (posisi 1 hingga 3 dari Barat ke Timur). Baris Utara (menghadap Selatan) ditempati P, Q, dan R. Baris Selatan (menghadap Utara) ditempati S, T, dan U. Jika Q duduk di posisi 2 (tengah) dan P duduk tepat di sebelah kanan Q, di posisi manakah P dan R duduk berturut-turut?",
        "options": [
          "A. Posisi 3 dan posisi 1",
          "B. Posisi 2 dan posisi 3",
          "C. Posisi 1 dan posisi 3",
          "D. Posisi 1 dan posisi 2",
          "E. Posisi 3 dan posisi 2"
        ],
        "answer": "C",
        "explanation": "Penghuni Baris Utara menghadap ke Selatan sehingga sisi kanannya mengarah ke Barat (nomor mengecil menuju posisi 1). Karena Q di posisi 2 dan P tepat di kanan Q, maka P = posisi 1 dan sisa kursi Baris Utara yaitu R = posisi 3. Jadi P dan R duduk di **Posisi 1 dan posisi 3**."
      }
    ],
    "5": [
      {
        "pattern": "Arah Kanan-Kiri pada Meja Bundar",
        "question": "Empat peserta—A, B, C, dan D—duduk mengelilingi meja bundar menghadap ke pusat meja. B duduk di posisi arah pukul 6. Jika A duduk tepat di sebelah kanan B, dan C duduk tepat berhadapan dengan B, di posisi arah pukul berapakah A dan D duduk berturut-turut?",
        "options": [
          "A. Pukul 9 dan pukul 3",
          "B. Pukul 12 dan pukul 3",
          "C. Pukul 3 dan pukul 12",
          "D. Pukul 9 dan pukul 12",
          "E. Pukul 3 dan pukul 9"
        ],
        "answer": "E",
        "explanation": "Dari pukul 6 menghadap ke pusat meja, arah kanan bergerak berlawanan jarum jam menuju posisi pukul 3 (tempat A duduk). C duduk tepat berhadapan dengan B sehingga C di pukul 12, menyisakan D di pukul 9. Jadi A dan D duduk berturut-turut di **Pukul 3 dan pukul 9**."
      },
      {
        "pattern": "Rumus Kursi Berhadapan Meja Bundar",
        "question": "Enam anggota panitia—P, Q, R, S, T, dan U—duduk mengelilingi meja bundar 6 kursi berjarak sama menghadap ke pusat meja. P duduk tepat berhadapan dengan S. Q duduk tepat di sebelah kanan P, sedangkan R duduk tepat di sebelah kiri S. Jika U duduk tepat di sebelah kiri P, siapakah yang duduk tepat berhadapan dengan T?",
        "options": [
          "A. Anggota Q",
          "B. Anggota R",
          "C. Anggota U",
          "D. Anggota P",
          "E. Anggota S"
        ],
        "answer": "A",
        "explanation": "Beri nomor kursi 1 sampai 6 berlawanan arah jarum jam (sehingga arah kanan = +1 dan kiri = -1). Pasang P = 1, maka S berhadapan dengan P (jarak 6 ÷ 2 = 3 kursi) di kursi 4. Q di kanan P = kursi 2, R di kiri S = kursi 3, dan U di kiri P = kursi 6, menyisakan T di kursi 5 yang berhadapan dengan kursi 2 (5 - 3 = 2), yaitu **Anggota Q**."
      }
    ],
    "6": [
      {
        "pattern": "Jadwal dengan Blok Hari Berurutan",
        "question": "Lima kegiatan—Audit, Rapat, Pelatihan, Evaluasi, dan Sosialisasi—dijadwalkan satu kegiatan per hari dari Senin hingga Jumat. Evaluasi dilaksanakan pada hari Kamis. Pelatihan dilaksanakan tepat satu hari setelah Audit. Jika Sosialisasi dilaksanakan lebih awal daripada Audit, kegiatan apa yang dilaksanakan pada hari Senin dan Rabu berturut-turut?",
        "options": [
          "A. Audit dan Pelatihan",
          "B. Sosialisasi dan Pelatihan",
          "C. Rapat dan Evaluasi",
          "D. Sosialisasi dan Audit",
          "E. Pelatihan dan Rapat"
        ],
        "answer": "B",
        "explanation": "Kamis sudah terkunci oleh Evaluasi sehingga blok dua hari berurutan [Audit, Pelatihan] hanya mungkin menempati celah Senin–Rabu (karena Jumat hanya tersisa satu hari). Karena Sosialisasi harus lebih awal daripada Audit, maka Senin = Sosialisasi, Selasa = Audit, Rabu = Pelatihan, dan Jumat = Rapat. Jadi Senin dan Rabu diisi oleh **Sosialisasi dan Pelatihan**."
      },
      {
        "pattern": "Jadwal dengan Jarak Hari Tertentu",
        "question": "Lima petugas—A, B, C, D, dan E—mendapat jadwal piket masing-masing satu hari dari Senin hingga Jumat. Petugas D piket pada hari Rabu. Petugas B piket tepat 2 hari setelah A. Jika E tidak piket pada hari Senin, siapakah yang piket pada hari Senin dan Jumat berturut-turut?",
        "options": [
          "A. Petugas E dan petugas C",
          "B. Petugas A dan petugas B",
          "C. Petugas C dan petugas B",
          "D. Petugas A dan petugas E",
          "E. Petugas C dan petugas E"
        ],
        "answer": "E",
        "explanation": "Hari ke-3 (Rabu) sudah diisi oleh D. Syarat B = A + 2 hanya mungkin dipasang pada hari ke-2 dan ke-4 (Selasa = A, Kamis = B), karena pasangan (1, 3) atau (3, 5) menabrak Rabu. Tersisa hari Senin dan Jumat untuk C dan E; karena E bukan Senin, maka Senin = C dan Jumat = E (**Petugas C dan petugas E**)."
      }
    ],
    "7": [
      {
        "pattern": "Seleksi Tim dengan Rantai Syarat",
        "question": "Dari enam pegawai—A, B, C, D, E, dan F—akan dipilih tepat 3 orang untuk tim verifikasi dengan syarat: (1) Jika A dipilih, maka B harus dipilih; (2) Jika B dipilih, maka C tidak boleh dipilih; (3) Jika C dipilih, maka E tidak boleh dipilih; (4) Jika F tidak dipilih, maka D tidak boleh dipilih. Jika C dipastikan masuk dalam tim, siapa sajakah anggota tim yang terbentuk?",
        "options": [
          "A. Pegawai C, D, dan E",
          "B. Pegawai B, C, dan F",
          "C. Pegawai C, D, dan F",
          "D. Pegawai A, C, dan D",
          "E. Pegawai C, E, dan F"
        ],
        "answer": "C",
        "explanation": "Karena C masuk tim: syarat (2) memaksa B gugur, lalu kebalikan terbalik syarat (1) memaksa A gugur (karena jika A masuk, B wajib masuk), dan syarat (3) memaksa E gugur. Dari 6 pegawai, A, B, dan E sudah gugur sehingga hanya tersisa 3 orang yaitu C, D, dan F; karena F masuk maka syarat (4) membolehkan D masuk. Jadi tim yang terbentuk adalah **Pegawai C, D, dan F**."
      },
      {
        "pattern": "Syarat \"Hanya Jika\" dalam Tim",
        "question": "Dalam pembentukan panitia kegiatan, berlaku ketentuan bahwa \"Rani dipilih menjadi koordinator hanya jika Bima juga dipilih menjadi anggota panitia.\" Manakah kondisi berikut yang PASTI MELANGGAR ketentuan tersebut?",
        "options": [
          "A. Bima dipilih menjadi anggota, sedangkan Rani tidak dipilih",
          "B. Rani dipilih menjadi koordinator, sedangkan Bima tidak dipilih",
          "C. Rani dan Bima keduanya tidak dipilih dalam susunan panitia",
          "D. Rani dan Bima keduanya dipilih dalam susunan panitia",
          "E. Bima dipilih menjadi anggota bersama peserta lain di tim"
        ],
        "answer": "B",
        "explanation": "Kalimat \"Rani dipilih hanya jika Bima dipilih\" berarti Rani ⇒ Bima (Bima adalah syarat mutlak agar Rani bisa terpilih). Satu-satunya kondisi yang melanggar aturan implikasi tersebut adalah apabila Rani terpilih tetapi syaratnya gagal, yaitu **Rani dipilih menjadi koordinator, sedangkan Bima tidak dipilih**."
      }
    ],
    "8": [
      {
        "pattern": "Membedakan Rotasi dan Pencerminan",
        "question": "Sebuah bangun huruf L memiliki lingkaran kecil di ujung atas dan persegi kecil di sudut siku-sikunya. Jika diamati searah jarum jam dari lingkaran kecil, urutan bagiannya adalah lingkaran kecil, sudut siku-siku, lalu persegi kecil. Manakah deskripsi gambar berikut yang merupakan hasil pencerminan dan bukan hasil perputaran (rotasi)?",
        "options": [
          "A. Bangun diputar 90° dengan urutan searah jarum jam: lingkaran, siku-siku, persegi",
          "B. Bangun diputar 180° dengan urutan searah jarum jam: lingkaran, siku-siku, persegi",
          "C. Bangun diputar 270° dengan urutan searah jarum jam: lingkaran, siku-siku, persegi",
          "D. Bangun digeser sejajar dengan urutan searah jarum jam: lingkaran, siku-siku, persegi",
          "E. Bangun dibalik dengan urutan searah jarum jam: lingkaran, persegi, siku-siku"
        ],
        "answer": "E",
        "explanation": "Perputaran (rotasi) maupun pergeseran hanya mengubah arah hadap tanpa membalik sisi bangun, sehingga urutan melingkarnya tetap lingkaran, siku-siku, lalu persegi. Pencerminan membalik sisi bangun sehingga urutan searah jarum jamnya ikut berbalik menjadi **Bangun dibalik dengan urutan searah jarum jam: lingkaran, persegi, siku-siku**."
      },
      {
        "pattern": "Aturan Beda-Saja (XOR) Matriks 3×3",
        "question": "Pada matriks gambar 3 × 3 yang menerapkan aturan beda-saja atau XOR (bagian gambar yang sama-sama muncul di kotak pertama dan kotak kedua akan hilang di kotak ketiga, sedangkan bagian yang berbeda tetap muncul), kotak pertama memuat garis tegak dan garis mendatar, sedangkan kotak kedua memuat garis mendatar dan garis miring. Bagian apa sajakah yang muncul pada kotak ketiga?",
        "options": [
          "A. Garis tegak dan garis mendatar",
          "B. Garis tegak dan garis miring",
          "C. Garis mendatar dan garis miring",
          "D. Garis tegak, mendatar, dan miring",
          "E. Hanya garis mendatar di bagian tengah"
        ],
        "answer": "B",
        "explanation": "Garis mendatar muncul baik di kotak pertama maupun kotak kedua sehingga saling menghapus pada kotak ketiga. Sementara itu, garis tegak hanya ada di kotak pertama dan garis miring hanya ada di kotak kedua, sehingga keduanya bertahan di kotak ketiga menjadi **Garis tegak dan garis miring**."
      }
    ],
    "9": [
      {
        "pattern": "Strategi 4 Langkah Posisi Parkir",
        "question": "Empat kendaraan—M, N, O, dan P—parkir berurutan di slot nomor 1 sampai 4 dari kiri ke kanan. Kendaraan N parkir di slot nomor 3. Kendaraan M parkir di sebelah kiri N, sedangkan kendaraan O tidak parkir di slot ujung mana pun. Berdasarkan informasi tersebut, pernyataan manakah yang PASTI BENAR?",
        "options": [
          "A. Kendaraan P parkir di slot nomor 1",
          "B. Kendaraan M parkir di slot nomor 2",
          "C. Kendaraan O parkir di slot nomor 4",
          "D. Kendaraan P parkir di slot nomor 4",
          "E. Kendaraan M parkir di slot nomor 4"
        ],
        "answer": "D",
        "explanation": "Langkah 1–2: buat 4 slot dan kunci jangkar N = 3. Langkah 3: karena O bukan di ujung (bukan 1 dan bukan 4) sementara 3 sudah terisi N, maka O = 2; lalu M di kiri N harus mengisi slot kiri yang tersisa yaitu M = 1, menyisakan P = 4. Langkah 4: seluruh syarat terpenuhi, sehingga pernyataan pasti benar adalah **Kendaraan P parkir di slot nomor 4**."
      },
      {
        "pattern": "Strategi 4 Langkah Jadwal Kombinasi",
        "question": "Empat analis—K, L, M, dan N—ditugaskan pada hari Senin hingga Kamis (satu orang per hari). K tidak bertugas pada hari Senin maupun Selasa. L bertugas pada hari Rabu. Jika M bertugas lebih awal daripada N, siapakah yang bertugas pada hari Senin dan Kamis berturut-turut?",
        "options": [
          "A. Analis N dan analis K",
          "B. Analis M dan analis N",
          "C. Analis M dan analis K",
          "D. Analis L dan analis K",
          "E. Analis K dan analis M"
        ],
        "answer": "C",
        "explanation": "Langkah 1–2: buat kolom Senin–Kamis dan kunci jangkar Rabu = L. Langkah 3: K tidak boleh Senin atau Selasa (dan Rabu sudah terisi L), maka K = Kamis; sisa Senin dan Selasa diisi berurutan oleh M (lebih awal) dan N. Jadi petugas hari Senin dan Kamis adalah **Analis M dan analis K**."
      }
    ],
    "10": [
      {
        "pattern": "Verifikasi Cabang \"Pasti Benar\"",
        "question": "Tiga berkas—K, L, dan M—diletakkan di tiga laci bernomor 1, 2, dan 3. Berkas K tidak berada di laci nomor 1. Berkas L berada di laci yang nomornya lebih kecil daripada berkas K. Pernyataan manakah yang PASTI BENAR?",
        "options": [
          "A. Berkas K berada di laci nomor 3",
          "B. Berkas M berada di laci nomor 3",
          "C. Berkas L tidak berada di laci nomor 3",
          "D. Berkas L berada di laci nomor 1",
          "E. Berkas M berada di laci nomor 1"
        ],
        "answer": "C",
        "explanation": "Terdapat tiga cabang susunan yang memenuhi syarat untuk urutan (L, K, M): cabang 1 adalah (1, 2, 3), cabang 2 adalah (1, 3, 2), dan cabang 3 adalah (2, 3, 1). Pada cabang 1, K ≠ 3; pada cabang 2 dan 3, M ≠ 3; pada cabang 3, L ≠ 1; dan pada cabang 1 dan 2, M ≠ 1. Satu-satunya fakta yang selalu benar di ketiga cabang adalah L hanya berada di laci 1 atau 2, sehingga **Berkas L tidak berada di laci nomor 3**."
      },
      {
        "pattern": "Jebakan Batas dan Blok Menempel",
        "question": "Lima kotak arsip—A, B, C, D, dan E—disusun dari rak 1 (bawah) sampai rak 5 (atas). Kotak C berada tepat di atas kotak A. Kotak E berada di rak nomor 5, sedangkan kotak B berada di rak nomor 1. Jika kotak D berada lebih rendah daripada kotak A, di rak nomor berapakah kotak D berada?",
        "options": [
          "A. Rak nomor 3",
          "B. Rak nomor 4",
          "C. Rak nomor 2",
          "D. Rak nomor 1",
          "E. Rak nomor 5"
        ],
        "answer": "C",
        "explanation": "Setelah B = 1 dan E = 5 terkunci, tersisa rak 2, 3, dan 4. Syarat C tepat di atas A membentuk blok menempel [A, C] dari bawah ke atas, sementara D harus berada lebih rendah daripada A. Satu-satunya penempatan yang memenuhi D < A dan blok [A, C] pada rak 2, 3, 4 adalah D = 2, A = 3, dan C = 4, sehingga kotak D berada di **Rak nomor 2**."
      }
    ],
    "11": [
      {
        "pattern": "Coret Cepat Rantai Peringkat",
        "question": "Lima peserta seleksi—R, S, T, U, dan V—memperoleh skor berbeda. Skor T lebih tinggi daripada S, tetapi lebih rendah daripada R. Skor U berada tepat di urutan paling bawah, sedangkan skor V lebih tinggi daripada R. Peserta dengan skor tertinggi ketiga adalah ....",
        "options": [
          "A. Peserta T",
          "B. Peserta R",
          "C. Peserta S",
          "D. Peserta V",
          "E. Peserta U"
        ],
        "answer": "A",
        "explanation": "Langsung rangkai simbol > dari keterangan soal: R > T > S, lalu V > R di depan, dan U di paling akhir sehingga terbentuk V > R > T > S > U. Dalam hitungan detik langsung terbaca peringkat ketiga dari atas adalah **Peserta T**."
      },
      {
        "pattern": "Coret Cepat Jadwal 6 Hari HOTS",
        "question": "Enam pegawai—P, Q, R, S, T, dan U—dijadwalkan presentasi satu orang per hari dari Senin hingga Sabtu. P tampil pada hari Rabu, sedangkan S tampil tepat dua hari setelah P. Q tampil tepat satu hari sebelum R. Jika T tidak tampil pada hari Kamis, pada hari apakah U dan T tampil berturut-turut?",
        "options": [
          "A. Hari Senin dan hari Selasa",
          "B. Hari Selasa dan hari Kamis",
          "C. Hari Kamis dan hari Sabtu",
          "D. Hari Sabtu dan hari Kamis",
          "E. Hari Senin dan hari Sabtu"
        ],
        "answer": "C",
        "explanation": "Kunci Rabu = P, lalu S = Rabu + 2 hari = Jumat. Dari sisa hari (Senin, Selasa, Kamis, Sabtu), satu-satunya pasangan dua hari berurutan untuk blok [Q, R] adalah Senin dan Selasa (Senin = Q, Selasa = R). Tersisa hari Kamis dan Sabtu untuk T dan U; karena T bukan Kamis, maka U = Kamis dan T = Sabtu (**Hari Kamis dan hari Sabtu**)."
      }
    ]
  },
  "TIU-N01": {
    "0": [
      {
        "pattern": "Penyederhanaan Diskon",
        "question": "Harga sebuah jaket di toko adalah Rp240.000 dan sedang mendapat potongan harga sebesar $25\\%$. Besar potongan harga jaket tersebut adalah ....",
        "options": [
          "A. Rp48.000",
          "B. Rp60.000",
          "C. Rp64.000",
          "D. Rp72.000",
          "E. Rp80.000"
        ],
        "answer": "B",
        "explanation": "Nilai $25\\%$ berarti $\\frac{25}{100} = \\frac{1}{4}$ bagian. Jadi besar potongan harganya adalah $\\frac{1}{4} \\times 240.000 = 240.000 \\div 4 = \\mathbf{Rp60.000}$."
      },
      {
        "pattern": "Gabungan Persen Dasar",
        "question": "Hasil dari $50\\% \\times 180 + 20\\% \\times 150$ adalah ....",
        "options": [
          "A. 105",
          "B. 110",
          "C. 120",
          "D. 125",
          "E. 135"
        ],
        "answer": "C",
        "explanation": "Ubah persen ke pembagian sederhana: $50\\% = \\frac{1}{2}$ dan $20\\% = \\frac{1}{5}$. Maka $\\frac{1}{2} \\times 180 + \\frac{1}{5} \\times 150 = 90 + 30 = \\mathbf{120}$."
      }
    ],
    "1": [
      {
        "pattern": "Pecahan Unit Dasar",
        "question": "Nilai dari $12{,}5\\% \\times 640 + 33{,}33\\% \\times 270$ adalah ....",
        "options": [
          "A. 150",
          "B. 160",
          "C. 165",
          "D. 170",
          "E. 180"
        ],
        "answer": "D",
        "explanation": "Gunakan pecahan unit: $12{,}5\\% = \\frac{1}{8}$ dan $33{,}33\\% = \\frac{1}{3}$. Sehingga $\\frac{1}{8} \\times 640 + \\frac{1}{3} \\times 270 = 80 + 90 = \\mathbf{170}$."
      },
      {
        "pattern": "Desimal & Persen Unit",
        "question": "Hasil dari $0{,}2 \\times 455 + 16{,}67\\% \\times 420$ adalah ....",
        "options": [
          "A. 161",
          "B. 151",
          "C. 156",
          "D. 166",
          "E. 171"
        ],
        "answer": "A",
        "explanation": "Karena $0{,}2 = \\frac{1}{5}$ dan $16{,}67\\% = \\frac{1}{6}$, maka $\\frac{1}{5} \\times 455 + \\frac{1}{6} \\times 420 = 91 + 70 = \\mathbf{161}$."
      }
    ],
    "2": [
      {
        "pattern": "Pecahan Kembar & Per-12",
        "question": "Nilai dari $9{,}09\\% \\times 660 + 8{,}33\\% \\times 720$ adalah ....",
        "options": [
          "A. 108",
          "B. 114",
          "C. 126",
          "D. 132",
          "E. 120"
        ],
        "answer": "E",
        "explanation": "Konversi ke pecahan unit lanjutan: $9{,}09\\% = \\frac{1}{11}$ dan $8{,}33\\% = \\frac{1}{12}$. Maka $\\frac{1}{11} \\times 660 + \\frac{1}{12} \\times 720 = 60 + 60 = \\mathbf{120}$."
      },
      {
        "pattern": "Pecahan Per-16 & Per-20",
        "question": "Nilai dari $6{,}25\\% \\times 640 + 5\\% \\times 480$ adalah ....",
        "options": [
          "A. 58",
          "B. 64",
          "C. 68",
          "D. 72",
          "E. 76"
        ],
        "answer": "B",
        "explanation": "Karena $6{,}25 \\times 16 = 100$ maka $6{,}25\\% = \\frac{1}{16}$, sedangkan $5\\% = \\frac{1}{20}$. Jadi $\\frac{1}{16} \\times 640 + \\frac{1}{20} \\times 480 = 40 + 24 = \\mathbf{64}$."
      }
    ],
    "3": [
      {
        "pattern": "Kelipatan Per-8 & Per-6",
        "question": "Hasil dari $37{,}5\\% \\times 240 + 83{,}33\\% \\times 180$ adalah ....",
        "options": [
          "A. 210",
          "B. 225",
          "C. 240",
          "D. 250",
          "E. 265"
        ],
        "answer": "C",
        "explanation": "Ubah ke pecahan kelipatan: $37{,}5\\% = \\frac{3}{8}$ (tiga kali $12{,}5\\%$) dan $83{,}33\\% = \\frac{5}{6}$ (lima kali $16{,}67\\%$). Sehingga $\\frac{3}{8} \\times 240 + \\frac{5}{6} \\times 180 = 90 + 150 = \\mathbf{240}$."
      },
      {
        "pattern": "Siklus Angka Per-7",
        "question": "Nilai dari $42{,}86\\% \\times 210 + 28{,}57\\% \\times 350$ adalah ....",
        "options": [
          "A. 170",
          "B. 180",
          "C. 185",
          "D. 190",
          "E. 200"
        ],
        "answer": "D",
        "explanation": "Gunakan siklus per-7 ($142857$): $42{,}86\\% = \\frac{3}{7}$ dan $28{,}57\\% = \\frac{2}{7}$. Maka $\\frac{3}{7} \\times 210 + \\frac{2}{7} \\times 350 = 90 + 100 = \\mathbf{190}$."
      }
    ],
    "4": [
      {
        "pattern": "Samakan Bilangan Pokok",
        "question": "Nilai dari $\\dfrac{5^7 \\times 25^2}{125^3}$ adalah ....",
        "options": [
          "A. 5",
          "B. 15",
          "C. 20",
          "D. 125",
          "E. 25"
        ],
        "answer": "E",
        "explanation": "Samakan semua bilangan pokok menjadi $5$: $\\frac{5^7 \\times (5^2)^2}{(5^3)^3} = \\frac{5^7 \\times 5^4}{5^9} = \\frac{5^{11}}{5^9} = 5^{11-9} = 5^2 = \\mathbf{25}$."
      },
      {
        "pattern": "Sifat Pangkat Pembagian",
        "question": "Nilai dari $\\dfrac{2^8 \\times 4^3}{8^4}$ adalah ....",
        "options": [
          "A. 4",
          "B. 2",
          "C. 8",
          "D. 16",
          "E. 32"
        ],
        "answer": "A",
        "explanation": "Samakan bilangan pokok menjadi $2$: $\\frac{2^8 \\times (2^2)^3}{(2^3)^4} = \\frac{2^8 \\times 2^6}{2^{12}} = \\frac{2^{14}}{2^{12}} = 2^{14-12} = 2^2 = \\mathbf{4}$."
      }
    ],
    "5": [
      {
        "pattern": "Sederhanakan Akar Sejenis",
        "question": "Bentuk sederhana dari $\\sqrt{48} + \\sqrt{75} - \\sqrt{27}$ adalah ....",
        "options": [
          "A. $5\\sqrt{3}$",
          "B. $6\\sqrt{3}$",
          "C. $7\\sqrt{3}$",
          "D. $8\\sqrt{3}$",
          "E. $9\\sqrt{3}$"
        ],
        "answer": "B",
        "explanation": "Pecah dengan bilangan kuadrat: $\\sqrt{16 \\times 3} + \\sqrt{25 \\times 3} - \\sqrt{9 \\times 3} = 4\\sqrt{3} + 5\\sqrt{3} - 3\\sqrt{3} = (4 + 5 - 3)\\sqrt{3} = \\mathbf{6\\sqrt{3}}$."
      },
      {
        "pattern": "Akar Kelipatan 2",
        "question": "Hasil dari $\\sqrt{50} + \\sqrt{18} - \\sqrt{8}$ adalah ....",
        "options": [
          "A. $4\\sqrt{2}$",
          "B. $5\\sqrt{2}$",
          "C. $6\\sqrt{2}$",
          "D. $7\\sqrt{2}$",
          "E. $8\\sqrt{2}$"
        ],
        "answer": "C",
        "explanation": "Keluarkan bilangan kuadratnya: $\\sqrt{25 \\times 2} + \\sqrt{9 \\times 2} - \\sqrt{4 \\times 2} = 5\\sqrt{2} + 3\\sqrt{2} - 2\\sqrt{2} = \\mathbf{6\\sqrt{2}}$."
      }
    ],
    "6": [
      {
        "pattern": "Kuadrat Akhiran 5",
        "question": "Nilai dari $35^2 - \\sqrt{225}$ adalah ....",
        "options": [
          "A. 1190",
          "B. 1200",
          "C. 1205",
          "D. 1210",
          "E. 1215"
        ],
        "answer": "D",
        "explanation": "Gunakan trik akhiran $5$: $35^2 = (3 \\times 4)25 = 1225$. Karena $15^2 = 225$, maka $\\sqrt{225} = 15$, sehingga $1225 - 15 = \\mathbf{1210}$."
      },
      {
        "pattern": "Akar Pangkat Tiga",
        "question": "Nilai dari $\\sqrt[3]{1331} + \\sqrt[3]{1728}$ adalah ....",
        "options": [
          "A. 21",
          "B. 22",
          "C. 24",
          "D. 25",
          "E. 23"
        ],
        "answer": "E",
        "explanation": "Dari pola kubik: $1331$ (satuan $1$, ribuan $1$) berasal dari $11^3$, dan $1728$ (satuan $8$, ribuan $1$) berasal dari $12^3$. Jadi $11 + 12 = \\mathbf{23}$."
      }
    ],
    "7": [
      {
        "pattern": "Persamaan Basis 2",
        "question": "Jika $2^{x+2} = 512$, maka nilai $x$ yang memenuhi persamaan tersebut adalah ....",
        "options": [
          "A. 7",
          "B. 5",
          "C. 6",
          "D. 8",
          "E. 9"
        ],
        "answer": "A",
        "explanation": "Ubah $512$ ke bentuk pangkat basis $2$, yaitu $512 = 2^9$. Karena $2^{x+2} = 2^9$, maka $x + 2 = 9 \\implies x = \\mathbf{7}$."
      },
      {
        "pattern": "Persamaan Basis 3",
        "question": "Nilai $x$ yang memenuhi persamaan $3^{2x-1} = 243$ adalah ....",
        "options": [
          "A. 2",
          "B. 3",
          "C. 4",
          "D. 5",
          "E. 6"
        ],
        "answer": "B",
        "explanation": "Ubah $243$ menjadi $3^5$. Karena bilangan pokok sudah sama ($3$), samakan pangkatnya: $2x - 1 = 5 \\implies 2x = 6 \\implies x = \\mathbf{3}$."
      }
    ],
    "8": [
      {
        "pattern": "Kelipatan Tripel Pythagoras",
        "question": "Sebuah kapal berlayar ke arah Utara sejauh $9\\text{ km}$, lalu berbelok ke arah Timur sejauh $12\\text{ km}$. Jarak terpendek kapal dari titik awal adalah ....",
        "options": [
          "A. $14\\text{ km}$",
          "B. $16\\text{ km}$",
          "C. $15\\text{ km}$",
          "D. $18\\text{ km}$",
          "E. $21\\text{ km}$"
        ],
        "answer": "C",
        "explanation": "Lintasan Utara-Timur membentuk sudut siku-siku $90^\\circ$. Gunakan kelipatan $3\\times$ dari tripel dasar $(3, 4, 5)$, yaitu $(9, 12, \\mathbf{15})$, sehingga jarak terpendeknya adalah **$15\\text{ km}$**."
      },
      {
        "pattern": "Segitiga Istimewa 45°",
        "question": "Sebuah taman berbentuk persegi memiliki panjang sisi $10\\text{ meter}$. Panjang lintasan diagonal taman tersebut adalah ....",
        "options": [
          "A. $10\\sqrt{3}\\text{ meter}$",
          "B. $20\\sqrt{2}\\text{ meter}$",
          "C. $5\\sqrt{2}\\text{ meter}$",
          "D. $10\\sqrt{2}\\text{ meter}$",
          "E. $10\\text{ meter}$"
        ],
        "answer": "D",
        "explanation": "Diagonal persegi membagi persegi menjadi segitiga siku-siku sama kaki ($45^\\circ\\text{-}45^\\circ\\text{-}90^\\circ$), sehingga panjangnya langsung $s\\sqrt{2} = \\mathbf{10\\sqrt{2}\\text{ meter}}$."
      }
    ],
    "9": [
      {
        "pattern": "Selisih Kuadrat",
        "question": "Nilai dari $\\dfrac{64^2 - 36^2}{64 - 36}$ adalah ....",
        "options": [
          "A. 28",
          "B. 64",
          "C. 72",
          "D. 96",
          "E. 100"
        ],
        "answer": "E",
        "explanation": "Gunakan pola selisih kuadrat $a^2 - b^2 = (a+b)(a-b)$: $\\frac{(64+36)(64-36)}{64-36}$. Coret $(64-36)$, tersisa $64 + 36 = \\mathbf{100}$."
      },
      {
        "pattern": "Kuadrat Jumlah",
        "question": "Diketahui $p + q = 9$ dan $pq = 14$. Nilai dari $p^2 + q^2$ adalah ....",
        "options": [
          "A. 53",
          "B. 49",
          "C. 51",
          "D. 55",
          "E. 67"
        ],
        "answer": "A",
        "explanation": "Gunakan pola kuadrat jumlah $(p+q)^2 = p^2 + 2pq + q^2$, sehingga $p^2 + q^2 = (p+q)^2 - 2pq = 9^2 - 2(14) = 81 - 28 = \\mathbf{53}$."
      }
    ],
    "10": [
      {
        "pattern": "Kubik Jumlah",
        "question": "Nilai dari $\\dfrac{7^3 + 3^3}{7^2 - 7 \\times 3 + 3^2}$ adalah ....",
        "options": [
          "A. 4",
          "B. 10",
          "C. 14",
          "D. 21",
          "E. 37"
        ],
        "answer": "B",
        "explanation": "Faktorkan pembilang memakai pola $a^3 + b^3 = (a+b)(a^2 - ab + b^2)$, lalu coret bagian $(7^2 - 7 \\times 3 + 3^2)$ dengan penyebutnya, sehingga tersisa $7 + 3 = \\mathbf{10}$."
      },
      {
        "pattern": "Gabungan Desimal & Kuadrat",
        "question": "Hasil dari $0{,}3636\\dots \\times 121 + (31^2 - 30^2)$ adalah ....",
        "options": [
          "A. 97",
          "B. 101",
          "C. 105",
          "D. 109",
          "E. 113"
        ],
        "answer": "C",
        "explanation": "Ubah desimal berulang $0{,}\\overline{36} = \\frac{36}{99} = \\frac{4}{11}$, sehingga $\\frac{4}{11} \\times 121 = 44$. Untuk selisih kuadrat berurutan, $31^2 - 30^2 = 31 + 30 = 61$. Totalnya $44 + 61 = \\mathbf{105}$."
      }
    ],
    "11": [
      {
        "pattern": "Jebakan Akar Kuadrat",
        "question": "Hasil dari $\\sqrt{13^2 - 12^2}$ adalah ....",
        "options": [
          "A. 1",
          "B. 2",
          "C. 3",
          "D. 5",
          "E. 25"
        ],
        "answer": "D",
        "explanation": "Waspada jebakan $\\sqrt{13^2 - 12^2} \\neq 13 - 12$. Selesaikan operasi di dalam akar lebih dulu menggunakan selisih kuadrat: $13^2 - 12^2 = (13+12)(13-12) = 25 \\times 1 = 25$, sehingga $\\sqrt{25} = \\mathbf{5}$."
      },
      {
        "pattern": "Hubungan (a+b) & (a-b)",
        "question": "Diketahui $a + b = 10$ dan $a - b = 6$. Nilai dari $ab$ adalah ....",
        "options": [
          "A. 12",
          "B. 14",
          "C. 18",
          "D. 20",
          "E. 16"
        ],
        "answer": "E",
        "explanation": "Jangan salah memakai pembagi $2$. Gunakan hubungan $4ab = (a+b)^2 - (a-b)^2 = 10^2 - 6^2 = 100 - 36 = 64$, maka $ab = \\frac{64}{4} = \\mathbf{16}$."
      }
    ],
    "12": [
      {
        "pattern": "Gabungan 10 Detik I",
        "question": "Nilai dari $45^2 + (31^2 - 30^2)$ adalah ....",
        "options": [
          "A. 2086",
          "B. 2061",
          "C. 2076",
          "D. 2081",
          "E. 2096"
        ],
        "answer": "A",
        "explanation": "Pakai peta rangkuman: trik akhiran $5$ menghasilkan $45^2 = (4 \\times 5)25 = 2025$, sedangkan selisih kuadrat berurutan $31^2 - 30^2 = 31 + 30 = 61$. Jumlahkan: $2025 + 61 = \\mathbf{2086}$."
      },
      {
        "pattern": "Gabungan 10 Detik II",
        "question": "Nilai dari $14{,}28\\% \\times 350 + \\sqrt{196} + 2^4$ adalah ....",
        "options": [
          "A. 74",
          "B. 80",
          "C. 82",
          "D. 84",
          "E. 86"
        ],
        "answer": "B",
        "explanation": "Gabungkan tiga pola sekaligus: $14{,}28\\% = \\frac{1}{7}$ sehingga $\\frac{1}{7} \\times 350 = 50$; nilai $\\sqrt{196} = 14$; dan $2^4 = 16$. Totalnya $50 + 14 + 16 = \\mathbf{80}$."
      }
    ]
  },
  "TIU-N02": {
    "0": [
      {
        "pattern": "Penjumlahan Tetap",
        "question": "Tentukan bilangan berikutnya pada barisan angka berikut: $17, 26, 35, 44, 53, \\dots$",
        "options": [
          "A. $59$",
          "B. $60$",
          "C. $62$",
          "D. $64$",
          "E. $65$"
        ],
        "answer": "C",
        "explanation": "Setiap suku berubah perlahan dari kiri ke kanan. Periksa selisih antarangka berurutan: $26 - 17 = 9$, $35 - 26 = 9$, $44 - 35 = 9$, dan $53 - 44 = 9$. Karena **perubahan selisihnya selalu tetap** $+9$, suku berikutnya adalah $53 + 9 = 62$."
      },
      {
        "pattern": "Perkalian Tetap",
        "question": "Bilangan yang tepat untuk melengkapi barisan $4, 12, 36, 108, \\dots$ adalah ....",
        "options": [
          "A. $216$",
          "B. $288$",
          "C. $312$",
          "D. $324$",
          "E. $432$"
        ],
        "answer": "D",
        "explanation": "Angka membesar sangat cepat dari $4$ langsung ke $108$ hanya dalam empat suku. Uji pembagian berurutan: $12 \\div 4 = 3$, $36 \\div 12 = 3$, dan $108 \\div 36 = 3$. Karena **pengalinya selalu tetap** $\\times 3$, suku berikutnya adalah $108 \\times 3 = 324$."
      }
    ],
    "1": [
      {
        "pattern": "Membaca Simbol Suku dan Selisih",
        "question": "Diketahui suatu barisan bilangan memiliki suku pertama ($U_1$) bernilai $8$ dan selisih perubahan tetap ($\\Delta U$) sebesar $+5$ untuk setiap kenaikan satu urutan. Nilai suku keempat ($U_4$) adalah ....",
        "options": [
          "A. $18$",
          "B. $21$",
          "C. $23$",
          "D. $25$",
          "E. $28$"
        ],
        "answer": "C",
        "explanation": "Simbol $U_1 = 8$ berarti angka pada urutan ke-1 adalah $8$, dan $\\Delta U = +5$ berarti setiap berpindah ke urutan berikutnya nilainya bertambah $5$. Hitung berturut-turut: $U_2 = 8 + 5 = 13$, $U_3 = 13 + 5 = 18$, dan $U_4 = 18 + 5 = 23$."
      },
      {
        "pattern": "Membaca Simbol Pangkat dan Akar",
        "question": "Hasil dari operasi bilangan $\\sqrt{144} + 5^2 - 2^3$ adalah ....",
        "options": [
          "A. $27$",
          "B. $29$",
          "C. $31$",
          "D. $33$",
          "E. $35$"
        ],
        "answer": "B",
        "explanation": "Baca tiap simbol secara berurutan: $\\sqrt{144}$ adalah akar kuadrat dari $144$ yaitu $12$ (karena $12 \\times 12 = 144$), $5^2$ adalah $5 \\times 5 = 25$, dan $2^3$ adalah $2 \\times 2 \\times 2 = 8$. Hitung hasilnya: $12 + 25 - 8 = 37 - 8 = 29$."
      }
    ],
    "2": [
      {
        "pattern": "Satu Larik Pengurangan Tetap",
        "question": "Tentukan bilangan berikutnya pada barisan angka berikut: $125, 113, 101, 89, 77, \\dots$",
        "options": [
          "A. $61$",
          "B. $63$",
          "C. $65$",
          "D. $67$",
          "E. $69$"
        ],
        "answer": "C",
        "explanation": "Angka mengecil secara perlahan dan merata dari kiri ke kanan. Hitung selisihnya: $113 - 125 = -12$, $101 - 113 = -12$, $89 - 101 = -12$, dan $77 - 89 = -12$. Karena **pengurangannya tetap** $-12$, suku berikutnya adalah $77 - 12 = 65$."
      },
      {
        "pattern": "Satu Larik Pembagian Tetap",
        "question": "Bilangan yang tepat untuk melengkapi barisan $640, 320, 160, 80, 40, \\dots$ adalah ....",
        "options": [
          "A. $10$",
          "B. $15$",
          "C. $20$",
          "D. $25$",
          "E. $30$"
        ],
        "answer": "C",
        "explanation": "Angka mengecil dengan sangat cepat. Uji rasio pembagian antarangka bersebelahan: $640 \\div 2 = 320$, $320 \\div 2 = 160$, $160 \\div 2 = 80$, dan $80 \\div 2 = 40$. Karena **pembaginya tetap** $\\div 2$, angka berikutnya adalah $40 \\div 2 = 20$."
      }
    ],
    "3": [
      {
        "pattern": "Deret Bertingkat Dua",
        "question": "Tentukan bilangan yang tepat untuk melengkapi deret berikut: $5, 8, 13, 20, 29, \\dots$",
        "options": [
          "A. $38$",
          "B. $39$",
          "C. $40$",
          "D. $41$",
          "E. $42$"
        ],
        "answer": "C",
        "explanation": "Hitung selisih tingkat pertama: $8 - 5 = +3$, $13 - 8 = +5$, $20 - 13 = +7$, dan $29 - 20 = +9$. Selisih tingkat pertama belum sama, maka hitung selisih tingkat kedua: $+3 \\to +5 \\to +7 \\to +9$ selalu bertambah $+2$. Jadi selisih berikutnya adalah $9 + 2 = +11$, sehingga suku selanjutnya adalah $29 + 11 = 40$."
      },
      {
        "pattern": "Deret Bertingkat dengan Selisih Tingkat Kedua Berubah Teratur",
        "question": "Bilangan berikutnya pada barisan $3, 4, 7, 13, 23, 38, \\dots$ adalah ....",
        "options": [
          "A. $55$",
          "B. $57$",
          "C. $59$",
          "D. $61$",
          "E. $63$"
        ],
        "answer": "C",
        "explanation": "Selisih tingkat pertama secara berurutan adalah $+1, +3, +6, +10, +15$. Perhatikan selisih tingkat keduanya: $3 - 1 = +2$, $6 - 3 = +3$, $10 - 6 = +4$, dan $15 - 10 = +5$. Selisih tingkat kedua naik $+1$ setiap langkah, sehingga berikutnya adalah $+6$. Maka selisih pertama berikutnya adalah $15 + 6 = +21$, dan suku selanjutnya adalah $38 + 21 = 59$."
      }
    ],
    "4": [
      {
        "pattern": "Deret Dua Larik",
        "question": "Tentukan dua bilangan berikutnya pada barisan: $2, 30, 6, 25, 10, 20, \\dots, \\dots$",
        "options": [
          "A. $12\\text{ dan }15$",
          "B. $14\\text{ dan }15$",
          "C. $14\\text{ dan }16$",
          "D. $15\\text{ dan }14$",
          "E. $16\\text{ dan }15$"
        ],
        "answer": "B",
        "explanation": "Karena terdapat dua angka yang ditanyakan dan nilainya naik-turun, pisahkan menjadi **dua larik selang-seling**. Larik ganjil ($U_1, U_3, U_5$): $2, 6, 10$ selalu bertambah $+4$, sehingga suku berikutnya adalah $10 + 4 = 14$. Larik genap ($U_2, U_4, U_6$): $30, 25, 20$ selalu berkurang $-5$, sehingga suku berikutnya adalah $20 - 5 = 15$."
      },
      {
        "pattern": "Deret Tiga Larik",
        "question": "Bilangan yang tepat untuk melengkapi barisan $3, 10, 100, 6, 15, 90, 9, 20, 80, \\dots, \\dots$ adalah ....",
        "options": [
          "A. $11\\text{ dan }25$",
          "B. $12\\text{ dan }24$",
          "C. $12\\text{ dan }25$",
          "D. $12\\text{ dan }70$",
          "E. $15\\text{ dan }25$"
        ],
        "answer": "C",
        "explanation": "Kelompokkan dengan melompati dua posisi menjadi **tiga larik**. Larik pertama ($U_1, U_4, U_7, U_{10}$): $3, 6, 9, \\dots$ bertambah $+3 \\to 9 + 3 = 12$. Larik kedua ($U_2, U_5, U_8, U_{11}$): $10, 15, 20, \\dots$ bertambah $+5 \\to 20 + 5 = 25$. Larik ketiga ($U_3, U_6, U_9$): $100, 90, 80$ berkurang $-10$. Jadi dua bilangan berikutnya adalah $12\\text{ dan }25$."
      }
    ],
    "5": [
      {
        "pattern": "Deret Fibonacci Dasar",
        "question": "Tentukan bilangan berikutnya pada barisan: $3, 5, 8, 13, 21, 34, \\dots$",
        "options": [
          "A. $47$",
          "B. $51$",
          "C. $55$",
          "D. $58$",
          "E. $61$"
        ],
        "answer": "C",
        "explanation": "Perhatikan penjumlahan dua angka tepat di sebelah kiri: $3 + 5 = 8$, $5 + 8 = 13$, $8 + 13 = 21$, dan $13 + 21 = 34$. Ini adalah pola **Fibonacci** penjumlahan dua suku sebelumnya. Maka suku berikutnya adalah $21 + 34 = 55$."
      },
      {
        "pattern": "Variasi Tiga Suku (Tribonacci)",
        "question": "Bilangan yang tepat untuk melanjutkan barisan $1, 2, 4, 7, 13, 24, \\dots$ adalah ....",
        "options": [
          "A. $39$",
          "B. $41$",
          "C. $44$",
          "D. $46$",
          "E. $48$"
        ],
        "answer": "C",
        "explanation": "Penjumlahan dua suku ($1 + 2 = 3 \\neq 4$) tidak cocok, jadi uji penjumlahan **tiga suku sebelumnya**: $1 + 2 + 4 = 7$, $2 + 4 + 7 = 13$, dan $4 + 7 + 13 = 24$. Karena terbukti konsisten, suku berikutnya adalah $7 + 13 + 24 = 44$."
      }
    ],
    "6": [
      {
        "pattern": "Operasi Campuran Tetap",
        "question": "Bilangan yang tepat untuk melanjutkan barisan $2, 5, 11, 23, 47, \\dots$ adalah ....",
        "options": [
          "A. $71$",
          "B. $83$",
          "C. $94$",
          "D. $95$",
          "E. $96$"
        ],
        "answer": "D",
        "explanation": "Setiap angka selalu sedikit lebih besar dari dua kali lipat angka sebelumnya. Uji pola **$\\times 2 + 1$**: $2 \\times 2 + 1 = 5$, $5 \\times 2 + 1 = 11$, $11 \\times 2 + 1 = 23$, dan $23 \\times 2 + 1 = 47$. Maka suku berikutnya adalah $47 \\times 2 + 1 = 94 + 1 = 95$."
      },
      {
        "pattern": "Operasi Campuran Bergantian",
        "question": "Tentukan bilangan berikutnya pada barisan $4, 8, 11, 22, 25, 50, \\dots$",
        "options": [
          "A. $53$",
          "B. $56$",
          "C. $75$",
          "D. $100$",
          "E. $103$"
        ],
        "answer": "A",
        "explanation": "Perhatikan pasangan operasi yang bergantian: $4 \\times 2 = 8$, lalu $8 + 3 = 11$; berikutnya $11 \\times 2 = 22$, lalu $22 + 3 = 25$; selanjutnya $25 \\times 2 = 50$. Karena langkah terakhir adalah $\\times 2$, langkah berikutnya adalah $+3$, yaitu $50 + 3 = 53$."
      }
    ],
    "7": [
      {
        "pattern": "Deret Bilangan Kuadrat",
        "question": "Tentukan bilangan yang tepat untuk melengkapi barisan $169, 225, 289, 361, 441, \\dots$",
        "options": [
          "A. $484$",
          "B. $512$",
          "C. $529$",
          "D. $576$",
          "E. $625$"
        ],
        "answer": "C",
        "explanation": "Gunakan hafalan bilangan kuadrat $1^2$–$30^2$ untuk membaca barisan secara langsung: $169 = 13^2$, $225 = 15^2$, $289 = 17^2$, $361 = 19^2$, dan $441 = 21^2$. Bilangan dasarnya adalah bilangan ganjil berurutan $13, 15, 17, 19, 21$, sehingga berikutnya adalah $23^2 = 529$."
      },
      {
        "pattern": "Operasi Akar Kuadrat dan Akar Kubik",
        "question": "Nilai dari $\\sqrt{784} - \\sqrt{324} + \\sqrt[3]{512}$ adalah ....",
        "options": [
          "A. $14$",
          "B. $16$",
          "C. $18$",
          "D. $20$",
          "E. $22$"
        ],
        "answer": "C",
        "explanation": "Berdasarkan hafalan kuadrat dan kubik: $28^2 = 784$ sehingga $\\sqrt{784} = 28$; $18^2 = 324$ sehingga $\\sqrt{324} = 18$; dan $8^3 = 512$ sehingga $\\sqrt[3]{512} = 8$. Hitung secara berurutan: $28 - 18 + 8 = 10 + 8 = 18$."
      }
    ],
    "8": [
      {
        "pattern": "Pangkat Basis 2 dan Basis 3",
        "question": "Jika diketahui $2^{x + 2} = 1024$ dan $3^{y} = 243$, maka nilai dari $x + y$ adalah ....",
        "options": [
          "A. $11$",
          "B. $12$",
          "C. $13$",
          "D. $14$",
          "E. $15$"
        ],
        "answer": "C",
        "explanation": "Gunakan hafalan pangkat basis $2$ dan basis $3$: $1024 = 2^{10}$ dan $243 = 3^5$. Dari persamaan pertama, $x + 2 = 10$ menghasilkan $x = 8$. Dari persamaan kedua, diperoleh $y = 5$. Jadi nilai $x + y = 8 + 5 = 13$."
      },
      {
        "pattern": "Tripel Pythagoras",
        "question": "Sebuah tangga sepanjang $26$ meter disandarkan pada dinding tegak. Jika jarak ujung bawah tangga ke dinding adalah $10$ meter, tinggi dinding yang dicapai tangga adalah ....",
        "options": [
          "A. $18\\text{ meter}$",
          "B. $20\\text{ meter}$",
          "C. $22\\text{ meter}$",
          "D. $24\\text{ meter}$",
          "E. $25\\text{ meter}$"
        ],
        "answer": "D",
        "explanation": "Dinding, lantai, dan tangga membentuk segitiga siku-siku dengan sisi miring $26$ meter dan alas $10$ meter. Gunakan **tripel Pythagoras** $(5, 12, 13)$ yang dikalikan $2$, menjadi $(10, 24, 26)$. Jadi tinggi dinding yang dicapai tangga adalah $24\\text{ meter}$."
      }
    ],
    "9": [
      {
        "pattern": "Model 1: Tabel Indeks n Melompat",
        "question": "Perhatikan tabel barisan aritmetika berikut:\n\n| $n$ | $3$ | $7$ | $12$ | $30$ |\n|---|---|---|---|---|\n| $U_n$ | $14$ | $30$ | $50$ | ? |\n\nNilai yang tepat untuk menggantikan tanda tanya adalah ....",
        "options": [
          "A. $114$",
          "B. $118$",
          "C. $122$",
          "D. $126$",
          "E. $130$"
        ],
        "answer": "C",
        "explanation": "Hitung **laju perubahan per indeks** dari kolom ke-1 ke kolom ke-2: $b = \\frac{\\Delta U_n}{\\Delta n} = \\frac{30 - 14}{7 - 3} = \\frac{16}{4} = 4$. Cek ke kolom ke-3: $30 + (12 - 7) \\times 4 = 30 + 20 = 50$ (cocok). Untuk $n = 30$, lompat dari $n = 12$: $U_{30} = 50 + (30 - 12) \\times 4 = 50 + 72 = 122$."
      },
      {
        "pattern": "Model 1: Tabel Indeks Jauh",
        "question": "Perhatikan tabel barisan dengan laju perubahan tetap berikut:\n\n| $n$ | $4$ | $9$ | $15$ | $25$ |\n|---|---|---|---|---|\n| $U_n$ | $19$ | $44$ | $74$ | ? |\n\nBilangan yang tepat untuk menggantikan tanda tanya adalah ....",
        "options": [
          "A. $114$",
          "B. $119$",
          "C. $124$",
          "D. $129$",
          "E. $134$"
        ],
        "answer": "C",
        "explanation": "Cari laju perubahan per satu indeks: $b = \\frac{44 - 19}{9 - 4} = \\frac{25}{5} = 5$. Uji pada kolom ketiga: $44 + (15 - 9) \\times 5 = 44 + 30 = 74$ (cocok). Hitung nilai pada $n = 25$ dari kolom terakhir ($n = 15$): $U_{25} = 74 + (25 - 15) \\times 5 = 74 + 50 = 124$."
      }
    ],
    "10": [
      {
        "pattern": "Model 2: Hubungan Vertikal Kuadrat",
        "question": "Perhatikan tabel hubungan nilai $n$ dan $U_n$ berikut:\n\n| $n$ | $2$ | $4$ | $6$ | $9$ |\n|---|---|---|---|---|\n| $U_n$ | $7$ | $19$ | $39$ | ? |\n\nBilangan yang tepat untuk mengisi tanda tanya adalah ....",
        "options": [
          "A. $78$",
          "B. $81$",
          "C. $84$",
          "D. $87$",
          "E. $90$"
        ],
        "answer": "C",
        "explanation": "Jika diuji cara Model 1, $\\frac{19 - 7}{4 - 2} = 6$, sedangkan $\\frac{39 - 19}{6 - 4} = 10$ (tidak tetap). Maka baca secara **vertikal dari atas ke bawah** pada tiap kolom: $2^2 + 3 = 7$, $4^2 + 3 = 19$, dan $6^2 + 3 = 39$. Pola yang berlaku adalah $U_n = n^2 + 3$, sehingga untuk $n = 9$ hasilnya $9^2 + 3 = 81 + 3 = 84$."
      },
      {
        "pattern": "Model 2: Hubungan Vertikal Kubik",
        "question": "Perhatikan tabel hubungan nilai $n$ dan $U_n$ berikut:\n\n| $n$ | $2$ | $3$ | $5$ | $7$ |\n|---|---|---|---|---|\n| $U_n$ | $6$ | $25$ | $123$ | ? |\n\nNilai yang tepat untuk menggantikan tanda tanya adalah ....",
        "options": [
          "A. $339$",
          "B. $341$",
          "C. $343$",
          "D. $345$",
          "E. $347$"
        ],
        "answer": "B",
        "explanation": "Angka pada baris $U_n$ membesar mendekati bilangan kubik: $2^3 = 8$, $3^3 = 27$, dan $5^3 = 125$. Perhatikan hubungan vertikal tiap kolom: $2^3 - 2 = 6$, $3^3 - 2 = 25$, dan $5^3 - 2 = 123$. Maka aturannya adalah $U_n = n^3 - 2$. Untuk $n = 7$, nilai $U_7 = 7^3 - 2 = 343 - 2 = 341$."
      }
    ],
    "11": [
      {
        "pattern": "Model 3: Matriks Angka Mendatar 3x4",
        "question": "Perhatikan pola bilangan pada matriks $3 \\times 4$ berikut:\n\n| $5$ | $4$ | $6$ | $14$ |\n|---|---|---|---|\n| $7$ | $3$ | $5$ | $16$ |\n| $6$ | $8$ | $9$ | ? |\n\nNilai yang tepat untuk menggantikan tanda tanya adalah ....",
        "options": [
          "A. $35$",
          "B. $37$",
          "C. $39$",
          "D. $41$",
          "E. $43$"
        ],
        "answer": "C",
        "explanation": "Karena tanda tanya di kolom paling kanan, uji operasi **mendatar dari kiri ke kanan** pada baris pertama dan kedua: $(5 \\times 4) - 6 = 20 - 6 = 14$ dan $(7 \\times 3) - 5 = 21 - 5 = 16$. Pola seragamnya adalah $(A \\times B) - C = D$. Maka pada baris ketiga: $(6 \\times 8) - 9 = 48 - 9 = 39$."
      },
      {
        "pattern": "Model 3: Matriks Angka Menurun 3x3",
        "question": "Perhatikan pola bilangan pada matriks $3 \\times 3$ berikut:\n\n| $3$ | $9$ | $6$ |\n|---|---|---|\n| $8$ | $4$ | $11$ |\n| $22$ | $26$ | ? |\n\nBilangan yang tepat untuk mengisi tanda tanya adalah ....",
        "options": [
          "A. $30$",
          "B. $32$",
          "C. $34$",
          "D. $36$",
          "E. $38$"
        ],
        "answer": "C",
        "explanation": "Karena tanda tanya berada di baris paling bawah, periksa pola **menurun dari atas ke bawah** pada tiap kolom. Kolom pertama: $(3 + 8) \\times 2 = 11 \\times 2 = 22$. Kolom kedua: $(9 + 4) \\times 2 = 13 \\times 2 = 26$. Aturan seragamnya adalah $(A + B) \\times 2 = C$. Maka pada kolom ketiga: $(6 + 11) \\times 2 = 17 \\times 2 = 34$."
      }
    ],
    "12": [
      {
        "pattern": "HOTS Gabungan Larik Ganda dan Bertingkat",
        "question": "Tentukan bilangan yang tepat untuk melengkapi barisan berikut: $3, 10, 6, 17, 11, 26, 18, \\dots$",
        "options": [
          "A. $33$",
          "B. $35$",
          "C. $37$",
          "D. $39$",
          "E. $41$"
        ],
        "answer": "C",
        "explanation": "Barisan tampak naik-turun, jadi pisahkan menjadi **dua larik** dan perhatikan bahwa masing-masing larik memiliki **selisih bertingkat**. Larik ganjil ($U_1, U_3, U_5, U_7$): $3, 6, 11, 18$ memiliki selisih $+3, +5, +7$. Larik genap ($U_2, U_4, U_6, U_8$): $10, 17, 26, \\dots$ memiliki selisih $+7$, lalu $+9$ (bertambah $+2$). Maka selisih berikutnya adalah $9 + 2 = +11$, sehingga suku ke-8 adalah $26 + 11 = 37$."
      },
      {
        "pattern": "Jebakan Tabel Indeks Melompat",
        "question": "Perhatikan tabel barisan aritmetika berikut:\n\n| $n$ | $2$ | $5$ | $11$ | $25$ |\n|---|---|---|---|---|\n| $U_n$ | $11$ | $20$ | $38$ | ? |\n\nNilai yang tepat untuk menggantikan tanda tanya adalah ....",
        "options": [
          "A. $65$",
          "B. $74$",
          "C. $77$",
          "D. $80$",
          "E. $83$"
        ],
        "answer": "D",
        "explanation": "Hati-hati terhadap jebakan menghitung selisih baris bawah saja ($+9$, $+18$, lalu mengira $+27$ atau $+36$ sehingga memilih $65$ atau $74$). Hitung **laju per indeks $n$**: $\\frac{20 - 11}{5 - 2} = \\frac{9}{3} = 3$ dan $\\frac{38 - 20}{11 - 5} = \\frac{18}{6} = 3$. Karena laju tetap $+3$ tiap kenaikan $1$ indeks, maka untuk $n = 25$: $U_{25} = 38 + (25 - 11) \\times 3 = 38 + 42 = 80$."
      }
    ],
    "13": [
      {
        "pattern": "Identifikasi Pola Kubik Bergeser",
        "question": "Bilangan yang tepat untuk melengkapi barisan $0, 7, 26, 63, 124, \\dots$ adalah ....",
        "options": [
          "A. $195$",
          "B. $214$",
          "C. $215$",
          "D. $216$",
          "E. $217$"
        ],
        "answer": "C",
        "explanation": "Berdasarkan peta perbandingan pola, angka $7, 26, 63, 124$ berada tepat $1$ angka di bawah bilangan kubik $8, 27, 64, 125$. Polanya adalah $n^3 - 1$: $1^3 - 1 = 0$, $2^3 - 1 = 7$, $3^3 - 1 = 26$, $4^3 - 1 = 63$, dan $5^3 - 1 = 124$. Suku keenam adalah $6^3 - 1 = 216 - 1 = 215$."
      },
      {
        "pattern": "Identifikasi Model Tabel yang Tepat",
        "question": "Perhatikan tabel hubungan nilai $n$ dan $U_n$ berikut:\n\n| $n$ | $1$ | $3$ | $5$ | $8$ |\n|---|---|---|---|---|\n| $U_n$ | $3$ | $11$ | $27$ | ? |\n\nBilangan yang tepat untuk menggantikan tanda tanya adalah ....",
        "options": [
          "A. $51$",
          "B. $62$",
          "C. $64$",
          "D. $66$",
          "E. $68$"
        ],
        "answer": "D",
        "explanation": "Uji Model 1 terlebih dahulu: laju kolom ke-1 ke ke-2 adalah $\\frac{11 - 3}{3 - 1} = 4$, namun kolom ke-2 ke ke-3 adalah $\\frac{27 - 11}{5 - 3} = 8$ (tidak tetap). Berarti ini **Model 2 (vertikal atas-bawah)**: $1^2 + 2 = 3$, $3^2 + 2 = 11$, dan $5^2 + 2 = 27$. Dengan aturan $U_n = n^2 + 2$, nilai pada $n = 8$ adalah $8^2 + 2 = 64 + 2 = 66$."
      }
    ]
  },
  "TIU-N03": {
    "0": [
      {
        "pattern": "Pengenalan Perbandingan Kuantitatif",
        "question": "Diketahui $a = 4$. Bandingkan nilai berikut:\n\n$X: 3a + 5$\n\n$Y: 2a + 5$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Ganti huruf peubah $a$ dengan nilai $4$ sesuai syarat soal. Maka $X = 3(4) + 5 = 12 + 5 = 17$, sedangkan $Y = 2(4) + 5 = 8 + 5 = 13$. Karena $17$ lebih besar dari $13$, maka nilai $X$ lebih besar dari $Y$."
      },
      {
        "pattern": "Penerapan Konteks Sehari-hari",
        "question": "Diketahui harga $1$ buku tulis adalah $\\text{Rp}6.000$ dan harga $1$ pensil adalah $\\text{Rp}3.500$. Bandingkan nilai berikut:\n\n$X$: Harga $2$ buku tulis\n\n$Y$: Harga $3$ pensil",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Hitung masing-masing besaran: $X = 2 \\times 6.000 = 12.000$ dan $Y = 3 \\times 3.500 = 10.500$. Karena $12.000$ lebih besar dari $10.500$, maka nilai $X$ lebih besar dari $Y$."
      }
    ],
    "1": [
      {
        "pattern": "Membaca Simbol Pertidaksamaan",
        "question": "Diketahui syarat $x \\leq -3$ dan $y > 2$. Bandingkan nilai berikut:\n\n$X: y$\n\n$Y: x$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Baca syarat dalam kalimat biasa: $y > 2$ artinya nilai $y$ lebih dari $2$ (pasti positif), sedangkan $x \\leq -3$ artinya nilai $x$ paling besar $-3$ (pasti negatif). Karena bilangan positif selalu lebih besar daripada bilangan negatif, maka nilai $X$ pasti lebih besar dari $Y$."
      },
      {
        "pattern": "Simbol Nilai Mutlak & Akar Kuadrat",
        "question": "Diketahui $a = -6$. Bandingkan nilai berikut:\n\n$X: |a|$\n\n$Y: \\sqrt{36}$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "C",
        "explanation": "Simbol $|a|$ adalah nilai mutlak yang mengubah angka negatif menjadi positif, sehingga $X = |-6| = 6$. Simbol $\\sqrt{36}$ mencari angka non-negatif yang jika dikuadratkan hasilnya $36$, yaitu $Y = 6$. Maka nilai $X$ sama dengan $Y$."
      }
    ],
    "2": [
      {
        "pattern": "Metode Selisih (X - Y)",
        "question": "Diketahui $m > 2$. Bandingkan nilai berikut:\n\n$X: 4m - 3$\n\n$Y: 3m - 1$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Hitung **selisih $X - Y$**: $(4m - 3) - (3m - 1) = m - 2$. Karena syarat soal menyatakan $m > 2$, maka $m - 2 > 0$, sehingga $X - Y > 0$ yang berarti nilai $X$ lebih besar dari $Y$."
      },
      {
        "pattern": "Pengalian Bilangan Negatif Membalik Tanda",
        "question": "Diketahui $p < q$ dan $r < 0$. Bandingkan nilai berikut:\n\n$X: pr + 5$\n\n$Y: qr + 5$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Karena $p < q$ dikalikan dengan bilangan negatif $r < 0$, **tanda pertidaksamaan berbalik** menjadi $pr > qr$. Menambah angka $+5$ di kedua ruas tidak mengubah tanda, sehingga $pr + 5 > qr + 5$ ($X > Y$)."
      }
    ],
    "3": [
      {
        "pattern": "Tidak Ada Batasan (Semua Bilangan Nyata)",
        "question": "Tidak ada batasan nilai untuk $x$. Bandingkan nilai berikut:\n\n$X: x^3$\n\n$Y: x^2$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "E",
        "explanation": "Uji beberapa titik dari wilayah bilangan nyata: saat $x = 2$, didapat $X = 8$ dan $Y = 4$ ($X > Y$). Saat $x = 0{,}5$, didapat $X = 0{,}125$ dan $Y = 0{,}25$ ($X < Y$). Karena hasilnya berubah-ubah, hubungan $X$ dan $Y$ tidak pasti."
      },
      {
        "pattern": "Syarat Positif (x > 0) Perlu Uji Pecahan",
        "question": "Diketahui $x > 0$. Bandingkan nilai berikut:\n\n$X: 2x^2$\n\n$Y: 2x$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "E",
        "explanation": "Uji titik positif $x = 0{,}1$, $x = 1$, dan $x = 10$. Saat $x = 0{,}1$: $X = 0{,}02 < Y = 0{,}2$. Saat $x = 1$: $X = 2 = Y$. Saat $x = 10$: $X = 200 > Y = 20$. Karena hasilnya tidak konsisten, hubungan keduanya tidak pasti."
      }
    ],
    "4": [
      {
        "pattern": "Zona Pecahan (0 < x < 1)",
        "question": "Diketahui $0 < x < 1$. Bandingkan nilai berikut:\n\n$X: \\sqrt{x}$\n\n$Y: x^2$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Di **zona pecahan** $0 < x < 1$, berlaku urutan $x^2 < x < \\sqrt{x} < 1$. Contoh uji $x = 0{,}25$: $X = \\sqrt{0{,}25} = 0{,}5$, sedangkan $Y = (0{,}25)^2 = 0{,}0625$. Jadi nilai $X$ selalu lebih besar dari $Y$."
      },
      {
        "pattern": "Zona Negatif (x < 0) dan Akar Kuadrat",
        "question": "Diketahui $x < 0$. Bandingkan nilai berikut:\n\n$X: \\sqrt{x^2}$\n\n$Y: x$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Ingat bahwa $\\sqrt{x^2} = |x|$ selalu bernilai non-negatif. Karena $x < 0$ (negatif), maka $X = -x > 0$ (positif), sedangkan $Y = x < 0$ (negatif). Jadi nilai $X$ selalu lebih besar dari $Y$."
      }
    ],
    "5": [
      {
        "pattern": "Pernyataan (1) Saja Cukup (Opsi A)",
        "question": "Berapa nilai $2a + b$?\n\n(1) $4a + 2b = 26$\n(2) $a - b = 4$",
        "options": [
          "A. Pernyataan (1) saja cukup untuk menjawab",
          "B. Pernyataan (2) saja cukup untuk menjawab",
          "C. Dua pernyataan bersama-sama cukup menjawab",
          "D. Masing-masing pernyataan saja sudah cukup",
          "E. Kedua pernyataan tidak cukup menjawab"
        ],
        "answer": "A",
        "explanation": "Uji **(1) saja**: bagi kedua ruas persamaan $4a + 2b = 26$ dengan $2$, langsung diperoleh $2a + b = 13$ (tepat satu nilai tanpa harus mencari $a$ dan $b$ terpisah). Uji **(2) saja**: $a - b = 4$ tidak dapat menentukan nilai $2a + b$ (misal $a=5, b=1$ memberi $11$, sedangkan $a=6, b=2$ memberi $14$). Jadi pernyataan (1) saja cukup."
      },
      {
        "pattern": "Harus Digabung Baru Cukup (Opsi C)",
        "question": "Berapakah nilai $x$?\n\n(1) $x + y = 10$\n(2) $x - y = 2$",
        "options": [
          "A. Pernyataan (1) saja cukup untuk menjawab",
          "B. Pernyataan (2) saja cukup untuk menjawab",
          "C. Dua pernyataan bersama-sama cukup menjawab",
          "D. Masing-masing pernyataan saja sudah cukup",
          "E. Kedua pernyataan tidak cukup menjawab"
        ],
        "answer": "C",
        "explanation": "Uji **(1) saja**: banyak pasangan $(x, y)$ yang jumlahnya $10$, belum cukup. Uji **(2) saja**: banyak pasangan yang selisihnya $2$, belum cukup. Jika **digabung**, jumlahkan kedua persamaan: $(x + y) + (x - y) = 10 + 2$, didapat $2x = 12$ sehingga $x = 6$ (tepat satu nilai)."
      }
    ],
    "6": [
      {
        "pattern": "Pertanyaan Ya/Tidak (Opsi D)",
        "question": "Apakah bilangan bulat $m$ merupakan bilangan genap?\n\n(1) $3m$ adalah bilangan genap\n(2) $m + 5$ adalah bilangan ganjil",
        "options": [
          "A. Pernyataan (1) saja cukup untuk menjawab",
          "B. Pernyataan (2) saja cukup untuk menjawab",
          "C. Dua pernyataan bersama-sama cukup menjawab",
          "D. Masing-masing pernyataan saja sudah cukup",
          "E. Kedua pernyataan tidak cukup menjawab"
        ],
        "answer": "D",
        "explanation": "Uji **(1) saja**: karena $3$ ganjil dan hasil kali $3m$ genap, maka $m$ pasti genap (jawaban pasti \"Ya\", cukup). Uji **(2) saja**: agar $m + 5$ ganjil sementara $5$ ganjil, maka $m$ juga pasti genap (jawaban pasti \"Ya\", cukup). Jadi masing-masing pernyataan saja sudah cukup."
      },
      {
        "pattern": "Persamaan Kelipatan Identik (Opsi E)",
        "question": "Berapakah nilai $x - y$?\n\n(1) $2x + 3y = 19$\n(2) $4x + 6y = 38$",
        "options": [
          "A. Pernyataan (1) saja cukup untuk menjawab",
          "B. Pernyataan (2) saja cukup untuk menjawab",
          "C. Dua pernyataan bersama-sama cukup menjawab",
          "D. Masing-masing pernyataan saja sudah cukup",
          "E. Kedua pernyataan tidak cukup menjawab"
        ],
        "answer": "E",
        "explanation": "Perhatikan perbandingan koefisien kedua persamaan: $\\frac{2}{4} = \\frac{3}{6} = \\frac{19}{38}$. Persamaan (2) hanyalah kelipatan $2$ dari persamaan (1), sehingga keduanya **identik** dan tidak menghasilkan satu nilai pasti untuk $x - y$."
      }
    ],
    "7": [
      {
        "pattern": "Pecahan Dasar Unit (1/7 dan 1/24)",
        "question": "Hasil dari $14{,}28\\% \\times 147 + 4{,}17\\% \\times 192$ adalah ....",
        "options": [
          "A. $25$",
          "B. $27$",
          "C. $29$",
          "D. $31$",
          "E. $33$"
        ],
        "answer": "C",
        "explanation": "Ubah masing-masing persen ke pecahan dasar: $14{,}28\\% = \\frac{1}{7}$ dan $4{,}17\\% = \\frac{1}{24}$ (setengah dari $\\frac{1}{12} = 8{,}33\\%$). Maka $\\frac{1}{7} \\times 147 + \\frac{1}{24} \\times 192 = 21 + 8 = 29$."
      },
      {
        "pattern": "Trik Tukar Posisi Persen (Komutatif)",
        "question": "Bandingkan nilai berikut:\n\n$X: 28\\% \\text{ dari } 75$\n\n$Y: 32\\% \\text{ dari } 50$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Gunakan **sifat pertukaran posisi persen** ($a\\% \\text{ dari } b = b\\% \\text{ dari } a$): $X = 75\\% \\text{ dari } 28 = \\frac{3}{4} \\times 28 = 21$, sedangkan $Y = 50\\% \\text{ dari } 32 = \\frac{1}{2} \\times 32 = 16$. Jadi $X > Y$."
      }
    ],
    "8": [
      {
        "pattern": "Kelipatan Per-3 & Per-6",
        "question": "Hasil dari $66{,}67\\% \\times 90 + 83{,}33\\% \\times 96$ adalah ....",
        "options": [
          "A. $132$",
          "B. $136$",
          "C. $140$",
          "D. $144$",
          "E. $148$"
        ],
        "answer": "C",
        "explanation": "Ubah $66{,}67\\% = \\frac{2}{3}$ dan $83{,}33\\% = \\frac{5}{6}$ (karena $100\\% - 16{,}67\\%$). Hitung masing-masing: $\\frac{2}{3} \\times 90 + \\frac{5}{6} \\times 96 = 60 + 80 = 140$."
      },
      {
        "pattern": "Siklus 142857 (Per-7)",
        "question": "Nilai dari $42{,}8571\\% \\times 105 + 57{,}1428\\% \\times 91$ adalah ....",
        "options": [
          "A. $93$",
          "B. $95$",
          "C. $97$",
          "D. $99$",
          "E. $101$"
        ],
        "answer": "C",
        "explanation": "Berdasarkan siklus $142857$, digit awal $42{,}8571\\%$ adalah digit terkecil ke-3 ($\\frac{3}{7}$) dan $57{,}1428\\%$ adalah digit terkecil ke-4 ($\\frac{4}{7}$). Maka $\\frac{3}{7} \\times 105 + \\frac{4}{7} \\times 91 = 45 + 52 = 97$."
      }
    ],
    "9": [
      {
        "pattern": "Kelipatan Per-8 & Per-9",
        "question": "Hasil dari $37{,}5\\% \\times 64 + 77{,}78\\% \\times 36$ adalah ....",
        "options": [
          "A. $48$",
          "B. $50$",
          "C. $52$",
          "D. $54$",
          "E. $56$"
        ],
        "answer": "C",
        "explanation": "Konversikan $37{,}5\\% = \\frac{3}{8}$ dan digit kembar $77{,}78\\% = \\frac{7}{9}$. Maka $\\frac{3}{8} \\times 64 + \\frac{7}{9} \\times 36 = 24 + 28 = 52$."
      },
      {
        "pattern": "Kelipatan Per-11 & Per-12",
        "question": "Nilai dari $45{,}45\\% \\times 44 + 41{,}67\\% \\times 72$ adalah ....",
        "options": [
          "A. $46$",
          "B. $48$",
          "C. $50$",
          "D. $52$",
          "E. $54$"
        ],
        "answer": "C",
        "explanation": "Gunakan pola kelipatan $9$ per-11 ($45 \\div 9 = 5 \\rightarrow 45{,}45\\% = \\frac{5}{11}$) dan pecahan kunci per-12 ($41{,}67\\% = \\frac{5}{12}$). Maka $\\frac{5}{11} \\times 44 + \\frac{5}{12} \\times 72 = 20 + 30 = 50$."
      }
    ],
    "10": [
      {
        "pattern": "Hafalan Kuadrat 15²–25² & Kubik 5³",
        "question": "Bandingkan nilai berikut:\n\n$X: 25^2 - 15^2$\n\n$Y: 5^3 \\times 3 + 25$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "C",
        "explanation": "Diketahui $25^2 = 625$, $15^2 = 225$, dan $5^3 = 125$. Maka $X = 625 - 225 = 400$ dan $Y = 125 \\times 3 + 25 = 375 + 25 = 400$. Nilai $X$ sama dengan $Y$."
      },
      {
        "pattern": "Hafalan Kubik 11³ dan 12³",
        "question": "Bandingkan nilai berikut:\n\n$X: 12^3 - 11^3$\n\n$Y: 400$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "B",
        "explanation": "Gunakan hafalan kubik: $12^3 = 1728$ dan $11^3 = 1331$. Maka $X = 1728 - 1331 = 397$. Karena $397 < 400$, maka nilai $X$ lebih kecil dari $Y$."
      }
    ],
    "11": [
      {
        "pattern": "Selisih Kuadrat Angka Tahun Besar",
        "question": "Bandingkan nilai berikut:\n\n$X: \\dfrac{2028^2 - 2024^2}{4}$\n\n$Y: 4050$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Gunakan identitas **selisih kuadrat** $a^2 - b^2 = (a + b)(a - b)$: $X = \\frac{(2028 + 2024)(2028 - 2024)}{4} = \\frac{4052 \\times 4}{4} = 4052$. Karena $4052 > 4050$, maka nilai $X$ lebih besar dari $Y$."
      },
      {
        "pattern": "Selisih Kuadrat Dekat Kelipatan 100",
        "question": "Bandingkan nilai berikut:\n\n$X: 105^2 - 95^2$\n\n$Y: 1950$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Terapkan rumus $a^2 - b^2 = (a + b)(a - b)$: $X = (105 + 95)(105 - 95) = 200 \\times 10 = 2000$. Karena $2000 > 1950$, maka nilai $X$ lebih besar dari $Y$."
      }
    ],
    "12": [
      {
        "pattern": "Pergeseran Pecahan Kurang dari Satu",
        "question": "Bandingkan nilai berikut:\n\n$X: \\dfrac{7}{11}$\n\n$Y: \\dfrac{7 + 15}{11 + 15}$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "B",
        "explanation": "Karena pecahan awal $\\frac{7}{11} < 1$, menambah pembilang dan penyebut dengan bilangan positif yang sama ($+15$) akan menarik pecahan **naik mendekati $1$**. Jadi $\\frac{7}{11} < \\frac{22}{26}$, artinya nilai $X$ lebih kecil dari $Y$."
      },
      {
        "pattern": "Pergeseran Pecahan Lebih dari Satu",
        "question": "Bandingkan nilai berikut:\n\n$X: \\dfrac{13}{9}$\n\n$Y: \\dfrac{13 + 20}{9 + 20}$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Karena pecahan awal $\\frac{13}{9} > 1$, menambah pembilang dan penyebut dengan bilangan positif yang sama ($+20$) akan menarik nilai pecahan **turun mendekati $1$**. Jadi $\\frac{13}{9} > \\frac{33}{29}$, artinya nilai $X$ lebih besar dari $Y$."
      }
    ],
    "13": [
      {
        "pattern": "Jebakan Pertidaksamaan dengan c²",
        "question": "Diketahui $a > b$ dan $c \\neq 0$. Bandingkan nilai berikut:\n\n$X: ac^2$\n\n$Y: bc^2$",
        "options": [
          "A. Nilai $X$ lebih besar dari $Y$",
          "B. Nilai $X$ lebih kecil dari $Y$",
          "C. Nilai $X$ sama dengan $Y$",
          "D. Nilai $X$ dua kali nilai $Y$",
          "E. Hubungan $X$ dan $Y$ tidak pasti"
        ],
        "answer": "A",
        "explanation": "Karena syarat menyebut $c \\neq 0$, nilai $c^2$ selalu positif ($c^2 > 0$). Mengalikan pertidaksamaan $a > b$ dengan bilangan positif $c^2$ mempertahankan arah tanda, sehingga $ac^2 > bc^2$ ($X > Y$)."
      },
      {
        "pattern": "Gabungan Kecukupan Data & Solusi Ganda",
        "question": "Berapa nilai bilangan bulat positif $p$?\n\n(1) $p^2 - 7p + 12 = 0$\n(2) $p$ adalah bilangan ganjil",
        "options": [
          "A. Pernyataan (1) saja cukup untuk menjawab",
          "B. Pernyataan (2) saja cukup untuk menjawab",
          "C. Dua pernyataan bersama-sama cukup menjawab",
          "D. Masing-masing pernyataan saja sudah cukup",
          "E. Kedua pernyataan tidak cukup menjawab"
        ],
        "answer": "C",
        "explanation": "Uji **(1) saja**: $(p - 3)(p - 4) = 0$ menghasilkan dua nilai ($p = 3$ atau $p = 4$), sehingga belum tunggal dan belum cukup. Uji **(2) saja**: banyak bilangan ganjil positif, tidak cukup. Jika **digabung**, satu-satunya bilangan ganjil dari $\\{3, 4\\}$ adalah $p = 3$ (tepat satu nilai)."
      }
    ]
  },
  "TIU-N04": {
    "0": [
      {
        "pattern": "Laju Kerja Tetap",
        "question": "Sebuah printer mampu mencetak $180$ lembar dokumen dalam waktu $6$ menit. Berapa lembar dokumen yang dapat dicetak printer tersebut dalam waktu $15$ menit dengan kecepatan tetap?",
        "options": [
          "A. $360\\text{ lembar}$",
          "B. $400\\text{ lembar}$",
          "C. $420\\text{ lembar}$",
          "D. $450\\text{ lembar}$",
          "E. $480\\text{ lembar}$"
        ],
        "answer": "D",
        "explanation": "Hitung **laju kerja** printer terlebih dahulu: $r = \\frac{180\\text{ lembar}}{6\\text{ menit}} = 30\\text{ lembar/menit}$. Dalam waktu $15$ menit, hasil cetaknya adalah $30 \\times 15 = 450\\text{ lembar}$."
      },
      {
        "pattern": "Laju Kerja Pengetikan",
        "question": "Seorang staf administrasi dapat menyusun $240$ halaman arsip dalam waktu $8$ jam. Jika staf tersebut bekerja selama $5$ jam dengan kecepatan yang sama, berapa halaman arsip yang selesai disusun?",
        "options": [
          "A. $120\\text{ halaman}$",
          "B. $135\\text{ halaman}$",
          "C. $150\\text{ halaman}$",
          "D. $165\\text{ halaman}$",
          "E. $180\\text{ halaman}$"
        ],
        "answer": "C",
        "explanation": "Hitung **laju kerja** per jam: $r = \\frac{240\\text{ halaman}}{8\\text{ jam}} = 30\\text{ halaman/jam}$. Dalam waktu $5$ jam, jumlah arsip yang selesai adalah $30 \\times 5 = 150\\text{ halaman}$."
      }
    ],
    "1": [
      {
        "pattern": "Perbandingan Senilai Jarak dan Bensin",
        "question": "Sebuah mobil menempuh jarak $140$ km dengan menghabiskan $10$ liter bensin. Jika mobil tersebut menempuh jarak $210$ km pada kondisi jalan yang sama, berapa liter bensin yang dibutuhkan?",
        "options": [
          "A. $12\\text{ liter}$",
          "B. $14\\text{ liter}$",
          "C. $15\\text{ liter}$",
          "D. $16\\text{ liter}$",
          "E. $18\\text{ liter}$"
        ],
        "answer": "C",
        "explanation": "Ketika jarak tempuh bertambah, kebutuhan bensin ikut bertambah ke arah yang sama (**perbandingan senilai**). Maka $\\frac{140}{210} = \\frac{10}{x} \\implies \\frac{2}{3} = \\frac{10}{x} \\implies x = \\frac{3 \\times 10}{2} = 15\\text{ liter}$."
      },
      {
        "pattern": "Perbandingan Senilai Bahan Kue",
        "question": "Untuk membuat $8$ loyang kue bolu dibutuhkan $1{,}2$ kg tepung terigu. Jika toko kue mendapat pesanan $20$ loyang bolu yang sama, berapa kg tepung terigu yang diperlukan?",
        "options": [
          "A. $2{,}4\\text{ kg}$",
          "B. $2{,}8\\text{ kg}$",
          "C. $3{,}0\\text{ kg}$",
          "D. $3{,}2\\text{ kg}$",
          "E. $3{,}6\\text{ kg}$"
        ],
        "answer": "C",
        "explanation": "Jumlah loyang kue naik dan berat tepung juga ikut naik (**perbandingan senilai**): $\\frac{8}{20} = \\frac{1{,}2}{x} \\implies \\frac{2}{5} = \\frac{1{,}2}{x} \\implies x = \\frac{5 \\times 1{,}2}{2} = 3{,}0\\text{ kg}$."
      }
    ],
    "2": [
      {
        "pattern": "Perbandingan Berbalik Nilai Persediaan Pakan",
        "question": "Persediaan pakan ternak cukup untuk $30$ ekor sapi selama $16$ hari. Jika peternak membeli $10$ ekor sapi lagi, berapa hari persediaan pakan tersebut akan habis?",
        "options": [
          "A. $10\\text{ hari}$",
          "B. $11\\text{ hari}$",
          "C. $12\\text{ hari}$",
          "D. $13\\text{ hari}$",
          "E. $14\\text{ hari}$"
        ],
        "answer": "C",
        "explanation": "Jumlah sapi bertambah menjadi $n_2 = 30 + 10 = 40$ ekor. Gunakan rumus **perbandingan berbalik nilai** $n_1 \\times T_1 = n_2 \\times T_2$: $30 \\times 16 = 40 \\times T_2 \\implies 480 = 40 \\times T_2 \\implies T_2 = 12\\text{ hari}$."
      },
      {
        "pattern": "Perbandingan Berbalik Nilai Pengurangan Pekerja",
        "question": "Pembangunan sebuah jembatan direncanakan selesai dalam $24$ hari oleh $18$ pekerja. Jika jumlah pekerja dikurangi $6$ orang sejak awal, berapa hari jembatan tersebut akan selesai?",
        "options": [
          "A. $30\\text{ hari}$",
          "B. $32\\text{ hari}$",
          "C. $34\\text{ hari}$",
          "D. $36\\text{ hari}$",
          "E. $40\\text{ hari}$"
        ],
        "answer": "D",
        "explanation": "Jumlah pekerja aktif menjadi $n_2 = 18 - 6 = 12$ orang. Gunakan formula $n_1 \\times T_1 = n_2 \\times T_2$: $18 \\times 24 = 12 \\times T_2 \\implies T_2 = \\frac{432}{12} = 36\\text{ hari}$."
      }
    ],
    "3": [
      {
        "pattern": "SWO Dasar (Mesin Jahit)",
        "question": "Sebanyak $4$ mesin jahit dapat menghasilkan $60$ potong baju dalam waktu $3$ jam. Jika digunakan $6$ mesin jahit identik selama $5$ jam, berapa potong baju yang dihasilkan?",
        "options": [
          "A. $120\\text{ potong}$",
          "B. $135\\text{ potong}$",
          "C. $150\\text{ potong}$",
          "D. $165\\text{ potong}$",
          "E. $180\\text{ potong}$"
        ],
        "answer": "C",
        "explanation": "Gunakan rumus **Subjek-Waktu-Objek (SWO)**: $\\frac{S_1 \\cdot W_1}{O_1} = \\frac{S_2 \\cdot W_2}{O_2}$. Substitusikan angkanya: $\\frac{4 \\times 3}{60} = \\frac{6 \\times 5}{O_2} \\implies \\frac{12}{60} = \\frac{30}{O_2} \\implies \\frac{1}{5} = \\frac{30}{O_2} \\implies O_2 = 150\\text{ potong}$."
      },
      {
        "pattern": "SWO dengan Konversi Total Waktu",
        "question": "Sebanyak $8$ mesin dengan kemampuan sama bekerja $6$ jam per hari dan menghasilkan $480$ unit barang dalam $5$ hari. Berapa unit barang yang dihasilkan $10$ mesin jika bekerja $9$ jam per hari selama $4$ hari?",
        "options": [
          "A. $600\\text{ unit}$",
          "B. $640\\text{ unit}$",
          "C. $700\\text{ unit}$",
          "D. $720\\text{ unit}$",
          "E. $750\\text{ unit}$"
        ],
        "answer": "D",
        "explanation": "Samakan **satuan total waktu** terlebih dahulu: $W_1 = 6 \\times 5 = 30\\text{ jam}$ dan $W_2 = 9 \\times 4 = 36\\text{ jam}$. Masukkan ke rumus SWO: $\\frac{8 \\times 30}{480} = \\frac{10 \\times 36}{O_2} \\implies \\frac{240}{480} = \\frac{360}{O_2} \\implies \\frac{1}{2} = \\frac{360}{O_2} \\implies O_2 = 720\\text{ unit}$."
      }
    ],
    "4": [
      {
        "pattern": "Proyek Terhenti (Tambahan Pekerja)",
        "question": "Sebuah gedung direncanakan selesai dibangun dalam $45$ hari oleh $20$ pekerja. Setelah bekerja $15$ hari, proyek terhenti selama $6$ hari karena cuaca buruk. Agar gedung selesai tepat waktu, berapa pekerja tambahan yang dibutuhkan?",
        "options": [
          "A. $4\\text{ pekerja}$",
          "B. $5\\text{ pekerja}$",
          "C. $6\\text{ pekerja}$",
          "D. $7\\text{ pekerja}$",
          "E. $8\\text{ pekerja}$"
        ],
        "answer": "B",
        "explanation": "Hitung **sisa hari efektif** terlebih dahulu: $t_{\\text{sisa}} = 45 - 15 - 6 = 24\\text{ hari}$. Masukkan ke rumus pintas: $P_{\\text{tambahan}} = \\frac{P_{\\text{awal}} \\times t_{\\text{henti}}}{t_{\\text{sisa}}} = \\frac{20 \\times 6}{24} = \\frac{120}{24} = 5\\text{ pekerja}$."
      },
      {
        "pattern": "Target Waktu Dipercepat (Tambahan Pekerja)",
        "question": "Sebuah proyek direncanakan selesai dalam $30$ hari dengan $16$ pekerja. Setelah berjalan $6$ hari, proyek diminta selesai $8$ hari lebih cepat dari jadwal semula. Berapa pekerja tambahan yang diperlukan?",
        "options": [
          "A. $6\\text{ pekerja}$",
          "B. $8\\text{ pekerja}$",
          "C. $10\\text{ pekerja}$",
          "D. $12\\text{ pekerja}$",
          "E. $24\\text{ pekerja}$"
        ],
        "answer": "B",
        "explanation": "Total beban $= 30 \\times 16 = 480$, dan sudah dikerjakan $6 \\times 16 = 96$, sehingga **sisa beban** $= 480 - 96 = 384$. **Sisa waktu efektif** $= 30 - 6 - 8 = 16\\text{ hari}$. Total pekerja baru $= 384 \\div 16 = 24\\text{ orang}$, maka pekerja tambahannya adalah $24 - 16 = 8\\text{ pekerja}$."
      }
    ],
    "5": [
      {
        "pattern": "Kolaborasi 2 Pelaku",
        "question": "Rina dapat mengetik sebuah laporan dalam $10$ jam, sedangkan Sinta dapat menyelesaikan laporan yang sama dalam $15$ jam. Jika mereka bekerja bersama-sama, berapa jam laporan itu selesai?",
        "options": [
          "A. $5\\text{ jam}$",
          "B. $6\\text{ jam}$",
          "C. $7\\text{ jam}$",
          "D. $8\\text{ jam}$",
          "E. $9\\text{ jam}$"
        ],
        "answer": "B",
        "explanation": "Gunakan rumus cepat **kerja bersama dua pelaku** (Kali Bagi Jumlah): $t_{\\text{gab}} = \\frac{10 \\times 15}{10 + 15} = \\frac{150}{25} = 6\\text{ jam}$."
      },
      {
        "pattern": "Kolaborasi 3 Pelaku",
        "question": "Pekerja A, B, dan C masing-masing dapat menyelesaikan sebuah tugas dalam $6$ hari, $12$ hari, dan $4$ hari. Jika ketiganya bekerja bersama-sama, berapa hari tugas tersebut selesai?",
        "options": [
          "A. $1\\text{ hari}$",
          "B. $2\\text{ hari}$",
          "C. $3\\text{ hari}$",
          "D. $4\\text{ hari}$",
          "E. $5\\text{ hari}$"
        ],
        "answer": "B",
        "explanation": "Jumlahkan **laju kerja per hari** ketiga pelaku: $\\frac{1}{t_{\\text{gab}}} = \\frac{1}{6} + \\frac{1}{12} + \\frac{1}{4} = \\frac{2 + 1 + 3}{12} = \\frac{6}{12} = \\frac{1}{2}$. Balikkan hasilnya sehingga waktu selesainya adalah $t_{\\text{gab}} = 2\\text{ hari}$."
      }
    ],
    "6": [
      {
        "pattern": "Pipa Pengisi dan Penguras (Dari Kosong)",
        "question": "Sebuah tangki dapat diisi penuh oleh keran masuk dalam $12$ jam, sedangkan keran pembuangan dapat menguras tangki penuh dalam $20$ jam. Jika kedua keran dibuka bersamaan saat tangki kosong, berapa jam tangki akan penuh?",
        "options": [
          "A. $24\\text{ jam}$",
          "B. $28\\text{ jam}$",
          "C. $30\\text{ jam}$",
          "D. $32\\text{ jam}$",
          "E. $36\\text{ jam}$"
        ],
        "answer": "C",
        "explanation": "Gunakan rumus khusus **satu pengisi dan satu penguras** dari keadaan kosong: $t = \\frac{A \\times B}{B - A} = \\frac{12 \\times 20}{20 - 12} = \\frac{240}{8} = 30\\text{ jam}$."
      },
      {
        "pattern": "Pipa Pengisi dan Penguras (Sudah Terisi Sebagian)",
        "question": "Sebuah bak penampungan sudah terisi $\\frac{1}{3}$ bagian. Keran pengisi dapat memenuhi bak kosong dalam $9$ jam, sedangkan pipa kuras dapat mengosongkan bak penuh dalam $18$ jam. Jika keduanya dibuka bersamaan, berapa jam hingga bak penuh?",
        "options": [
          "A. $9\\text{ jam}$",
          "B. $10\\text{ jam}$",
          "C. $12\\text{ jam}$",
          "D. $15\\text{ jam}$",
          "E. $18\\text{ jam}$"
        ],
        "answer": "C",
        "explanation": "Laju pengisian bersih $= \\frac{1}{9} - \\frac{1}{18} = \\frac{1}{18}\\text{ bagian/jam}$. Karena bak sudah terisi $\\frac{1}{3}$, **sisa bagian** yang perlu diisi tinggal $1 - \\frac{1}{3} = \\frac{2}{3}$. Waktunya $= \\frac{2}{3} \\div \\frac{1}{18} = \\frac{2}{3} \\times 18 = 12\\text{ jam}$."
      }
    ],
    "7": [
      {
        "pattern": "Kerja Bergantian Harian",
        "question": "Tono dapat menyelesaikan sebuah lukisan dalam $4$ hari, sedangkan Wawan dalam $6$ hari. Jika mereka bekerja bergantian tiap hari dimulai oleh Tono pada hari pertama, pada hari keberapa lukisan tersebut selesai?",
        "options": [
          "A. $\\text{Hari ke-}3$",
          "B. $\\text{Hari ke-}4$",
          "C. $\\text{Hari ke-}5$",
          "D. $\\text{Hari ke-}6$",
          "E. $\\text{Hari ke-}7$"
        ],
        "answer": "C",
        "explanation": "Hitung hasil **$1$ siklus penuh ($2$ hari)**: $\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}$. Dalam **$2$ siklus ($4$ hari)**, selesai $2 \\times \\frac{5}{12} = \\frac{10}{12}$, tersisa $\\frac{2}{12}$. Pada hari ke-$5$ giliran Tono dengan laju $\\frac{1}{4} = \\frac{3}{12} > \\frac{2}{12}$, sehingga lukisan selesai pada hari ke-$5$."
      },
      {
        "pattern": "Kerja Berlanjut (Berhenti lalu Diteruskan)",
        "question": "Dani dapat mengecat pagar dalam $12$ hari, sedangkan Eko dalam $18$ hari. Dani mengecat sendirian selama $4$ hari lalu berhenti, kemudian sisanya dilanjutkan oleh Eko sendirian. Berapa hari Eko bekerja menyelesaikan sisanya?",
        "options": [
          "A. $9\\text{ hari}$",
          "B. $10\\text{ hari}$",
          "C. $12\\text{ hari}$",
          "D. $14\\text{ hari}$",
          "E. $15\\text{ hari}$"
        ],
        "answer": "C",
        "explanation": "Bagian yang diselesaikan Dani adalah $4 \\times \\frac{1}{12} = \\frac{1}{3}$, sehingga **sisa pekerjaan** tinggal $1 - \\frac{1}{3} = \\frac{2}{3}$. Waktu yang dibutuhkan Eko $= \\frac{2}{3} \\div \\frac{1}{18} = \\frac{2}{3} \\times 18 = 12\\text{ hari}$."
      }
    ],
    "8": [
      {
        "pattern": "Penyetaraan Kapasitas Pekerja (Dewasa dan Remaja)",
        "question": "Tenaga kerja $2$ orang dewasa setara dengan $3$ orang remaja. Jika $4$ orang dewasa dan $3$ orang remaja dapat memanen kebun dalam $10$ hari, berapa hari yang dibutuhkan $6$ orang dewasa dan $6$ orang remaja untuk kebun yang sama?",
        "options": [
          "A. $5\\text{ hari}$",
          "B. $6\\text{ hari}$",
          "C. $7\\text{ hari}$",
          "D. $8\\text{ hari}$",
          "E. $9\\text{ hari}$"
        ],
        "answer": "B",
        "explanation": "Ubah semua pekerja ke **satuan orang dewasa** ($3\\text{ remaja} = 2\\text{ dewasa}$). Tim pertama setara $4 + 2 = 6\\text{ dewasa}$ ($10\\text{ hari}$). Tim kedua setara $6 + 4 = 10\\text{ dewasa}$. Gunakan perbandingan berbalik nilai: $6 \\times 10 = 10 \\times T_2 \\implies T_2 = 6\\text{ hari}$."
      },
      {
        "pattern": "Penyetaraan Kapasitas Mesin",
        "question": "Kemampuan kerja $3$ mesin tipe X setara dengan $5$ mesin tipe Y. Jika $6$ mesin tipe X dan $5$ mesin tipe Y dapat menyelesaikan pesanan dalam $12$ hari, berapa hari yang dibutuhkan $6$ mesin tipe X dan $10$ mesin tipe Y untuk pesanan yang sama?",
        "options": [
          "A. $6\\text{ hari}$",
          "B. $8\\text{ hari}$",
          "C. $9\\text{ hari}$",
          "D. $10\\text{ hari}$",
          "E. $12\\text{ hari}$"
        ],
        "answer": "C",
        "explanation": "Ubah semua ke **satuan mesin tipe X** ($5\\text{ mesin Y} = 3\\text{ mesin X}$). Tim pertama setara $6 + 3 = 9\\text{ mesin X}$ ($12\\text{ hari}$). Tim kedua setara $6 + 6 = 12\\text{ mesin X}$. Gunakan perbandingan berbalik nilai: $9 \\times 12 = 12 \\times T_2 \\implies T_2 = 9\\text{ hari}$."
      }
    ],
    "9": [
      {
        "pattern": "Berpapasan (Waktu Berangkat Sama)",
        "question": "Jarak kota A dan kota B adalah $240$ km. Budi berangkat dari kota A menuju B dengan kecepatan $50$ km/jam, pada saat yang sama Candra berangkat dari kota B menuju A dengan kecepatan $70$ km/jam. Setelah berapa jam mereka berpapasan?",
        "options": [
          "A. $1{,}5\\text{ jam}$",
          "B. $2{,}0\\text{ jam}$",
          "C. $2{,}4\\text{ jam}$",
          "D. $3{,}0\\text{ jam}$",
          "E. $4{,}0\\text{ jam}$"
        ],
        "answer": "B",
        "explanation": "Karena **waktu berangkat sama**, langsung bagi jarak dengan jumlah kecepatan: $t_{\\text{papas}} = \\frac{S}{v_1 + v_2} = \\frac{240}{50 + 70} = \\frac{240}{120} = 2{,}0\\text{ jam}$."
      },
      {
        "pattern": "Berpapasan (Waktu Berangkat Berbeda)",
        "question": "Jarak kota P dan Q adalah $270$ km. Mobil A berangkat dari P ke Q pukul $07.00$ dengan kecepatan $60$ km/jam. Satu jam kemudian, mobil B berangkat dari Q ke P dengan kecepatan $80$ km/jam. Pukul berapa kedua mobil berpapasan?",
        "options": [
          "A. $\\text{Pukul } 09.00$",
          "B. $\\text{Pukul } 09.15$",
          "C. $\\text{Pukul } 09.30$",
          "D. $\\text{Pukul } 09.45$",
          "E. $\\text{Pukul } 10.00$"
        ],
        "answer": "C",
        "explanation": "Hitung jarak awal mobil A selama $1$ jam: $\\Delta S = 60 \\times 1 = 60\\text{ km}$. Sisa jarak $= 270 - 60 = 210\\text{ km}$. Waktu berpapasan $= \\frac{210}{60 + 80} = 1{,}5\\text{ jam}$ dihitung dari pukul $08.00$ (jam berangkat mobil B), yaitu pukul $09.30$."
      }
    ],
    "10": [
      {
        "pattern": "Susul-Menyusul (Mencari Lama Waktu)",
        "question": "Sepeda motor berangkat pukul $08.00$ dengan kecepatan $45$ km/jam. Dua jam kemudian, sebuah mobil menyusul dari titik yang sama dengan kecepatan $75$ km/jam. Berapa jam waktu yang dibutuhkan mobil untuk menyusul sepeda motor?",
        "options": [
          "A. $2{,}0\\text{ jam}$",
          "B. $2{,}5\\text{ jam}$",
          "C. $3{,}0\\text{ jam}$",
          "D. $3{,}5\\text{ jam}$",
          "E. $4{,}0\\text{ jam}$"
        ],
        "answer": "C",
        "explanation": "Hitung jarak yang sudah ditempuh motor selama $2$ jam: $\\Delta S = 45 \\times 2 = 90\\text{ km}$. Waktu menyusul $= \\frac{\\Delta S}{v_{\\text{cepat}} - v_{\\text{lambat}}} = \\frac{90}{75 - 45} = \\frac{90}{30} = 3{,}0\\text{ jam}$."
      },
      {
        "pattern": "Susul-Menyusul (Mencari Jam Menyusul)",
        "question": "Anton bersepeda dari rumah pukul $06.00$ dengan kecepatan $15$ km/jam. Pada pukul $07.30$, kakak menyusulnya dari rumah yang sama menggunakan motor berkecepatan $45$ km/jam. Pukul berapa kakak berhasil menyusul Anton?",
        "options": [
          "A. $\\text{Pukul } 08.00$",
          "B. $\\text{Pukul } 08.15$",
          "C. $\\text{Pukul } 08.30$",
          "D. $\\text{Pukul } 08.45$",
          "E. $\\text{Pukul } 09.00$"
        ],
        "answer": "B",
        "explanation": "Selisih waktu berangkat $\\Delta t = 07.30 - 06.00 = 1{,}5\\text{ jam}$, sehingga jarak awal Anton $\\Delta S = 15 \\times 1{,}5 = 22{,}5\\text{ km}$. Waktu menyusul $= \\frac{22{,}5}{45 - 15} = \\frac{22{,}5}{30} = 0{,}75\\text{ jam} = 45\\text{ menit}$ setelah pukul $07.30$, yaitu pukul $08.15$."
      }
    ],
    "11": [
      {
        "pattern": "Kecepatan Rata-Rata Pergi-Pulang (Dengan Jarak)",
        "question": "Dina pergi dari rumah ke kantor menempuh jarak $30$ km dengan kecepatan $30$ km/jam, lalu pulang melewati rute yang sama dengan kecepatan $60$ km/jam. Berapa km/jam kecepatan rata-rata perjalanan pergi-pulang Dina?",
        "options": [
          "A. $36\\text{ km/jam}$",
          "B. $40\\text{ km/jam}$",
          "C. $45\\text{ km/jam}$",
          "D. $48\\text{ km/jam}$",
          "E. $50\\text{ km/jam}$"
        ],
        "answer": "B",
        "explanation": "Karena **jarak pergi sama dengan jarak pulang**, gunakan rumus rata-rata harmonik: $v_{\\text{rata}} = \\frac{2 v_1 v_2}{v_1 + v_2} = \\frac{2 \\times 30 \\times 60}{30 + 60} = \\frac{3600}{90} = 40\\text{ km/jam}$."
      },
      {
        "pattern": "Kecepatan Rata-Rata Pergi-Pulang (Tanpa Angka Jarak)",
        "question": "Sebuah bus menempuh perjalanan dari kota X ke kota Y dengan kecepatan rata-rata $40$ km/jam. Saat kembali dari kota Y ke kota X melalui rute yang sama, kecepatan rata-ratanya menjadi $60$ km/jam. Berapa kecepatan rata-rata bus untuk seluruh perjalanan pergi-pulang?",
        "options": [
          "A. $45\\text{ km/jam}$",
          "B. $48\\text{ km/jam}$",
          "C. $50\\text{ km/jam}$",
          "D. $52\\text{ km/jam}$",
          "E. $54\\text{ km/jam}$"
        ],
        "answer": "B",
        "explanation": "Meski angka jarak tidak diketahui, jarak pergi dan pulang bernilai sama sehingga berlaku rumus rata-rata harmonik: $v_{\\text{rata}} = \\frac{2 \\times 40 \\times 60}{40 + 60} = \\frac{4800}{100} = 48\\text{ km/jam}$."
      }
    ],
    "12": [
      {
        "pattern": "Selisih Kuadrat",
        "question": "Nilai dari $\\dfrac{105^2 - 95^2}{20}$ adalah ....",
        "options": [
          "A. $50$",
          "B. $75$",
          "C. $100$",
          "D. $150$",
          "E. $200$"
        ],
        "answer": "C",
        "explanation": "Gunakan identitas **selisih kuadrat** $a^2 - b^2 = (a + b)(a - b)$: $\\frac{(105 + 95)(105 - 95)}{20} = \\frac{200 \\times 10}{20} = 100$."
      },
      {
        "pattern": "Sifat Bilangan Berpangkat",
        "question": "Hasil dari $\\dfrac{2^7 \\times 2^5}{2^9}$ adalah ....",
        "options": [
          "A. $2$",
          "B. $4$",
          "C. $8$",
          "D. $16$",
          "E. $32$"
        ],
        "answer": "C",
        "explanation": "Gunakan **sifat perkalian dan pembagian bilangan berpangkat** berdasar sama ($a^m \\times a^n = a^{m+n}$ dan $\\frac{a^m}{a^n} = a^{m-n}$): $2^{7 + 5 - 9} = 2^3 = 2 \\times 2 \\times 2 = 8$."
      }
    ],
    "13": [
      {
        "pattern": "Anti-Jebakan Target Dipercepat (Total Pekerja)",
        "question": "Sebuah proyek ditargetkan selesai dalam $32$ hari oleh $15$ pekerja. Setelah berjalan $8$ hari, proyek diminta selesai $6$ hari lebih awal dari target semula. Berapa total pekerja yang harus dipekerjakan pada tahap sisa?",
        "options": [
          "A. $5\\text{ pekerja}$",
          "B. $18\\text{ pekerja}$",
          "C. $20\\text{ pekerja}$",
          "D. $22\\text{ pekerja}$",
          "E. $24\\text{ pekerja}$"
        ],
        "answer": "C",
        "explanation": "Total beban $= 32 \\times 15 = 480$, beban terselesaikan $= 8 \\times 15 = 120$, sehingga **sisa beban** $= 360$. Sisa waktu efektif $= 32 - 8 - 6 = 18\\text{ hari}$. Soal menanyakan **total pekerja baru** (bukan pekerja tambahan): $P_{\\text{baru}} = \\frac{360}{18} = 20\\text{ pekerja}$."
      },
      {
        "pattern": "Anti-Jebakan Proyek Terhenti (Pekerja Tambahan)",
        "question": "Sebuah jembatan direncanakan selesai dalam $25$ hari oleh $14$ pekerja. Setelah bekerja $10$ hari, pekerjaan terhenti selama $5$ hari. Berapa pekerja tambahan yang dibutuhkan agar jembatan selesai tepat waktu?",
        "options": [
          "A. $5\\text{ pekerja}$",
          "B. $6\\text{ pekerja}$",
          "C. $7\\text{ pekerja}$",
          "D. $8\\text{ pekerja}$",
          "E. $9\\text{ pekerja}$"
        ],
        "answer": "C",
        "explanation": "Jangan lupa kurangkan waktu terhenti dari sisa hari: $t_{\\text{sisa}} = 25 - 10 - 5 = 10\\text{ hari}$. Karena ditanya **pekerja tambahan**, langsung gunakan rumus $P_{\\text{tambahan}} = \\frac{14 \\times 5}{10} = \\frac{70}{10} = 7\\text{ pekerja}$."
      }
    ]
  },
  "TIU-N05": {
    "0": [
      {
        "pattern": "Jarak Dasar Bilangan Bulat",
        "question": "Sebuah bus antarkota melaju stabil dengan kecepatan $60\\text{ km/jam}$ selama $3\\text{ jam}$ tanpa berhenti. Berapa kilometer jarak yang ditempuh bus tersebut?",
        "options": [
          "A. $120\\text{ km}$",
          "B. $150\\text{ km}$",
          "C. $180\\text{ km}$",
          "D. $210\\text{ km}$",
          "E. $240\\text{ km}$"
        ],
        "answer": "C",
        "explanation": "Diketahui kecepatan $K = 60\\text{ km/jam}$ dan waktu $W = 3\\text{ jam}$. Karena satuan jam sudah sama, hitung **jarak** secara langsung: $J = K \\times W = 60 \\times 3 = 180\\text{ km}$."
      },
      {
        "pattern": "Waktu Dasar Bilangan Bulat",
        "question": "Jarak dari rumah Dina ke kantor kecamatan adalah $45\\text{ km}$. Jika Dina mengendarai sepeda motor dengan kecepatan rata-rata $15\\text{ km/jam}$, berapa jam waktu yang dibutuhkan Dina untuk sampai di kantor?",
        "options": [
          "A. $2\\text{ jam}$",
          "B. $3\\text{ jam}$",
          "C. $4\\text{ jam}$",
          "D. $5\\text{ jam}$",
          "E. $6\\text{ jam}$"
        ],
        "answer": "B",
        "explanation": "Diketahui jarak $J = 45\\text{ km}$ dan kecepatan $K = 15\\text{ km/jam}$. Gunakan rumus **waktu**: $W = \\frac{J}{K} = \\frac{45}{15} = 3\\text{ jam}$."
      }
    ],
    "1": [
      {
        "pattern": "Konversi Menit ke Jam",
        "question": "Sebuah pesawat latih terbang dengan kecepatan tetap $120\\text{ km/jam}$ selama $40\\text{ menit}$. Berapa kilometer jarak yang ditempuh pesawat tersebut?",
        "options": [
          "A. $80\\text{ km}$",
          "B. $90\\text{ km}$",
          "C. $100\\text{ km}$",
          "D. $110\\text{ km}$",
          "E. $120\\text{ km}$"
        ],
        "answer": "A",
        "explanation": "Satuan waktu masih dalam menit, jadi ubah dulu ke jam dengan membagi $60$: $W = \\frac{40}{60} = \\frac{2}{3}\\text{ jam}$. Barulah kalikan dengan kecepatan: $J = 120 \\times \\frac{2}{3} = 80\\text{ km}$."
      },
      {
        "pattern": "Konversi m/s ke km/jam",
        "question": "Sebuah mobil melaju di jalan tol dengan kecepatan $25\\text{ m/s}$. Kecepatan mobil tersebut jika dinyatakan dalam satuan $\\text{km/jam}$ adalah ....",
        "options": [
          "A. $65\\text{ km/jam}$",
          "B. $72\\text{ km/jam}$",
          "C. $80\\text{ km/jam}$",
          "D. $90\\text{ km/jam}$",
          "E. $108\\text{ km/jam}$"
        ],
        "answer": "D",
        "explanation": "Gunakan aturan konversi $1\\text{ m/s} = 3{,}6\\text{ km/jam}$. Kalikan angka kecepatan dengan $3{,}6$: $25 \\times 3{,}6 = 90\\text{ km/jam}$."
      }
    ],
    "2": [
      {
        "pattern": "Mencari Jarak dengan Jam dan Menit",
        "question": "Sebuah kereta api melaju dengan kecepatan tetap $75\\text{ km/jam}$. Berapa kilometer jarak yang ditempuh kereta tersebut selama $2\\text{ jam } 24\\text{ menit}$?",
        "options": [
          "A. $150\\text{ km}$",
          "B. $165\\text{ km}$",
          "C. $180\\text{ km}$",
          "D. $195\\text{ km}$",
          "E. $210\\text{ km}$"
        ],
        "answer": "C",
        "explanation": "Ubah waktu ke satuan jam terlebih dahulu: $2\\text{ jam } 24\\text{ menit} = 2 + \\frac{24}{60} = 2 + 0{,}4 = 2{,}4\\text{ jam}$. Gunakan rumus dasar jarak $J = K \\times W = 75 \\times 2{,}4 = 180\\text{ km}$."
      },
      {
        "pattern": "Mencari Kecepatan dengan Pecahan Jam",
        "question": "Sebuah bus menempuh jarak $225\\text{ km}$ dalam waktu $3\\text{ jam } 45\\text{ menit}$. Berapakah kecepatan rata-rata bus tersebut?",
        "options": [
          "A. $50\\text{ km/jam}$",
          "B. $55\\text{ km/jam}$",
          "C. $60\\text{ km/jam}$",
          "D. $65\\text{ km/jam}$",
          "E. $70\\text{ km/jam}$"
        ],
        "answer": "C",
        "explanation": "Ubah waktu ke pecahan jam: $3\\text{ jam } 45\\text{ menit} = 3 + \\frac{45}{60} = 3 + \\frac{3}{4} = \\frac{15}{4}\\text{ jam}$. Hitung **kecepatan**: $K = \\frac{J}{W} = 225 \\div \\frac{15}{4} = 225 \\times \\frac{4}{15} = 15 \\times 4 = 60\\text{ km/jam}$."
      }
    ],
    "3": [
      {
        "pattern": "Jam Tiba dengan Waktu Istirahat",
        "question": "Seorang pengemudi truk berangkat pukul $07.00$ menempuh jarak $360\\text{ km}$ dengan kecepatan rata-rata $60\\text{ km/jam}$. Di tengah perjalanan, ia beristirahat dua kali masing-masing selama $20\\text{ menit}$. Pada pukul berapa truk tersebut tiba di tujuan?",
        "options": [
          "A. $\\text{Pukul } 13.00$",
          "B. $\\text{Pukul } 13.20$",
          "C. $\\text{Pukul } 13.40$",
          "D. $\\text{Pukul } 14.00$",
          "E. $\\text{Pukul } 14.20$"
        ],
        "answer": "C",
        "explanation": "Hitung **waktu efektif** saat truk berjalan: $W_{\\text{efektif}} = \\frac{360}{60} = 6\\text{ jam}$. Tambahkan total waktu istirahat $2 \\times 20 = 40\\text{ menit}$, sehingga waktu total perjalanan adalah $6\\text{ jam } 40\\text{ menit}$. Truk tiba pada pukul $07.00 + 6\\text{ jam } 40\\text{ menit} = 13.40$."
      },
      {
        "pattern": "Perjalanan Dua Tahap Kecepatan",
        "question": "Pak Toni berkendara dari kota P ke kota Q yang berjarak $210\\text{ km}$ dalam waktu $3\\text{ jam}$ tanpa berhenti. Pada $1{,}5\\text{ jam}$ pertama kecepatannya $60\\text{ km/jam}$. Berapa kecepatan mobil Pak Toni pada sisa waktu perjalanan agar tiba tepat waktu?",
        "options": [
          "A. $65\\text{ km/jam}$",
          "B. $70\\text{ km/jam}$",
          "C. $75\\text{ km/jam}$",
          "D. $80\\text{ km/jam}$",
          "E. $85\\text{ km/jam}$"
        ],
        "answer": "D",
        "explanation": "Hitung jarak tahap pertama: $J_1 = 60 \\times 1{,}5 = 90\\text{ km}$. **Sisa jarak** yang belum ditempuh adalah $J_{\\text{sisa}} = 210 - 90 = 120\\text{ km}$, dengan **sisa waktu** $W_{\\text{sisa}} = 3 - 1{,}5 = 1{,}5\\text{ jam}$. Maka kecepatan tahap kedua adalah $K_2 = \\frac{120}{1{,}5} = 80\\text{ km/jam}$."
      }
    ],
    "4": [
      {
        "pattern": "Berpapasan Waktu Sama (Durasi)",
        "question": "Jarak kota M dan kota N adalah $330\\text{ km}$. Mobil A berangkat dari kota M menuju N dengan kecepatan $65\\text{ km/jam}$, sedangkan mobil B berangkat pada waktu yang sama dari kota N menuju M dengan kecepatan $45\\text{ km/jam}$. Setelah berapa jam kedua mobil berpapasan?",
        "options": [
          "A. $2{,}0\\text{ jam}$",
          "B. $2{,}5\\text{ jam}$",
          "C. $3{,}0\\text{ jam}$",
          "D. $3{,}5\\text{ jam}$",
          "E. $4{,}0\\text{ jam}$"
        ],
        "answer": "C",
        "explanation": "Karena kedua mobil berangkat **bersamaan** dari arah berlawanan, jumlahkan kedua kecepatannya: $W_{\\text{papas}} = \\frac{J_{\\text{total}}}{K_1 + K_2} = \\frac{330}{65 + 45} = \\frac{330}{110} = 3{,}0\\text{ jam}$."
      },
      {
        "pattern": "Berpapasan Waktu Sama (Jam Bertemu)",
        "question": "Jarak kota K dan kota L adalah $275\\text{ km}$. Mobil pertama berangkat dari K menuju L pukul $07.30$ dengan kecepatan $60\\text{ km/jam}$, dan pada saat yang sama mobil kedua berangkat dari L menuju K dengan kecepatan $50\\text{ km/jam}$. Pada pukul berapa kedua mobil tersebut berpapasan?",
        "options": [
          "A. $\\text{Pukul } 09.30$",
          "B. $\\text{Pukul } 10.00$",
          "C. $\\text{Pukul } 10.30$",
          "D. $\\text{Pukul } 11.00$",
          "E. $\\text{Pukul } 11.30$"
        ],
        "answer": "B",
        "explanation": "Hitung lama waktu sampai berpapasan: $W_{\\text{papas}} = \\frac{275}{60 + 50} = \\frac{275}{110} = 2{,}5\\text{ jam} = 2\\text{ jam } 30\\text{ menit}$. Tambahkan ke jam berangkatnya: pukul $07.30 + 2\\text{ jam } 30\\text{ menit} = 10.00$."
      }
    ],
    "5": [
      {
        "pattern": "Berpapasan Beda Start (Jam Bertemu)",
        "question": "Jarak kota A ke kota B adalah $310\\text{ km}$. Pak Dedi berangkat dari A menuju B pukul $08.00$ dengan kecepatan $60\\text{ km/jam}$. Setengah jam kemudian, Pak Eko berangkat dari B menuju A dengan kecepatan $80\\text{ km/jam}$. Pada pukul berapa mereka berpapasan?",
        "options": [
          "A. $\\text{Pukul } 09.30$",
          "B. $\\text{Pukul } 10.00$",
          "C. $\\text{Pukul } 10.30$",
          "D. $\\text{Pukul } 11.00$",
          "E. $\\text{Pukul } 11.30$"
        ],
        "answer": "C",
        "explanation": "Selisih waktu berangkat $\\Delta W = 0{,}5\\text{ jam}$, sehingga jarak awal Pak Dedi sendirian adalah $J_{\\text{awal}} = 60 \\times 0{,}5 = 30\\text{ km}$. **Sisa jarak** saat Pak Eko mulai jalan pukul $08.30$ adalah $310 - 30 = 280\\text{ km}$. Waktu bertemu $= \\frac{280}{60 + 80} = 2\\text{ jam}$ setelah pukul $08.30$, yaitu pukul $10.30$."
      },
      {
        "pattern": "Berpapasan Beda Start (Jarak dari Kota Asal)",
        "question": "Jarak kota R dan kota S adalah $260\\text{ km}$. Andi berangkat dari R menuju S pukul $07.00$ dengan kecepatan $50\\text{ km/jam}$. Satu jam kemudian, Bima berangkat dari S menuju R dengan kecepatan $55\\text{ km/jam}$. Pada jarak berapa kilometer dari kota R mereka berpapasan?",
        "options": [
          "A. $100\\text{ km}$",
          "B. $120\\text{ km}$",
          "C. $135\\text{ km}$",
          "D. $150\\text{ km}$",
          "E. $165\\text{ km}$"
        ],
        "answer": "D",
        "explanation": "Jarak awal Andi selama $1\\text{ jam}$ adalah $50 \\times 1 = 50\\text{ km}$, sehingga sisa jarak $= 260 - 50 = 210\\text{ km}$. Waktu bertemu sejak Bima berangkat $= \\frac{210}{50 + 55} = 2\\text{ jam}$. Total waktu jalan Andi $= 1 + 2 = 3\\text{ jam}$, sehingga jarak titik temu dari kota R adalah $50 \\times 3 = 150\\text{ km}$."
      }
    ],
    "6": [
      {
        "pattern": "Susul-Menyusul (Durasi Kejar)",
        "question": "Fajar bersepeda dengan kecepatan $24\\text{ km/jam}$. Satu jam kemudian, Gilang menyusul dari titik awal yang sama menggunakan sepeda motor berkecepatan $40\\text{ km/jam}$. Berapa jam waktu yang dibutuhkan Gilang untuk menyusul Fajar?",
        "options": [
          "A. $1{,}0\\text{ jam}$",
          "B. $1{,}5\\text{ jam}$",
          "C. $2{,}0\\text{ jam}$",
          "D. $2{,}5\\text{ jam}$",
          "E. $3{,}0\\text{ jam}$"
        ],
        "answer": "B",
        "explanation": "Jarak keunggulan Fajar selama $1\\text{ jam}$ pertama adalah $J_{\\text{selisih}} = 24 \\times 1 = 24\\text{ km}$. Karena arah gerak sama, gunakan **selisih kecepatan**: $W_{\\text{susul}} = \\frac{24}{40 - 24} = \\frac{24}{16} = 1{,}5\\text{ jam}$."
      },
      {
        "pattern": "Susul-Menyusul (Jam Menyusul)",
        "question": "Sebuah truk berangkat dari terminal pukul $09.00$ dengan kecepatan $40\\text{ km/jam}$. Pada pukul $10.30$, sebuah minibus menyusul dari titik yang sama melalui jalur yang sama dengan kecepatan $70\\text{ km/jam}$. Pada pukul berapa minibus tersebut menyusul truk?",
        "options": [
          "A. $\\text{Pukul } 11.30$",
          "B. $\\text{Pukul } 12.00$",
          "C. $\\text{Pukul } 12.15$",
          "D. $\\text{Pukul } 12.30$",
          "E. $\\text{Pukul } 13.00$"
        ],
        "answer": "D",
        "explanation": "Selisih waktu berangkat $\\Delta W = 10.30 - 09.00 = 1{,}5\\text{ jam}$, sehingga jarak keunggulan truk adalah $J_{\\text{selisih}} = 40 \\times 1{,}5 = 60\\text{ km}$. Waktu menyusul $= \\frac{60}{70 - 40} = \\frac{60}{30} = 2\\text{ jam}$ setelah pukul $10.30$, yaitu pukul $12.30$."
      }
    ],
    "7": [
      {
        "pattern": "Susul-Menyusul Lintasan Melingkar",
        "question": "Dua pesepeda mengelilingi lintasan melingkar sepanjang $900\\text{ meter}$ dari titik yang sama secara bersamaan dan searah. Kecepatan masing-masing adalah $8\\text{ m/s}$ dan $5\\text{ m/s}$. Setelah berapa detik pesepeda cepat pertama kali menyusul pesepeda lambat?",
        "options": [
          "A. $180\\text{ detik}$",
          "B. $240\\text{ detik}$",
          "C. $300\\text{ detik}$",
          "D. $360\\text{ detik}$",
          "E. $450\\text{ detik}$"
        ],
        "answer": "C",
        "explanation": "Pada **lintasan melingkar searah**, pesepeda cepat baru menyusul saat unggul tepat satu keliling penuh ($900\\text{ meter}$): $W_{\\text{susul}} = \\frac{J_{\\text{keliling}}}{|K_1 - K_2|} = \\frac{900}{|8 - 5|} = \\frac{900}{3} = 300\\text{ detik}$."
      },
      {
        "pattern": "Berpapasan Lintasan Melingkar",
        "question": "Rina dan Sinta berlari mengelilingi lapangan berbentuk lingkaran sepanjang $600\\text{ meter}$ dari titik awal yang sama secara bersamaan, tetapi dengan arah berlawanan. Jika kecepatan Rina $3\\text{ m/s}$ dan kecepatan Sinta $2\\text{ m/s}$, setelah berapa menit mereka pertama kali berpapasan?",
        "options": [
          "A. $1\\text{ menit}$",
          "B. $2\\text{ menit}$",
          "C. $3\\text{ menit}$",
          "D. $4\\text{ menit}$",
          "E. $5\\text{ menit}$"
        ],
        "answer": "B",
        "explanation": "Karena arah lari **berlawanan**, jumlahkan kedua kecepatannya: $W_{\\text{papas}} = \\frac{600}{3 + 2} = \\frac{600}{5} = 120\\text{ detik}$. Ubah ke satuan menit: $\\frac{120}{60} = 2\\text{ menit}$."
      }
    ],
    "8": [
      {
        "pattern": "Kecepatan Rata-Rata Harmonik (Jarak Sama)",
        "question": "Lala berlari dari gerbang taman ke ujung jalur sepanjang $6\\text{ km}$ dengan kecepatan $12\\text{ km/jam}$, lalu kembali lewat jalur yang sama dengan kecepatan $6\\text{ km/jam}$. Berapakah kecepatan rata-rata Lala selama perjalanan pergi-pulang?",
        "options": [
          "A. $7{,}5\\text{ km/jam}$",
          "B. $8{,}0\\text{ km/jam}$",
          "C. $8{,}5\\text{ km/jam}$",
          "D. $9{,}0\\text{ km/jam}$",
          "E. $9{,}5\\text{ km/jam}$"
        ],
        "answer": "B",
        "explanation": "Karena jarak pergi dan jarak pulang **sama persis**, gunakan rumus **rata-rata harmonik**: $\\bar{K}_{\\text{harmonis}} = \\frac{2 \\times 12 \\times 6}{12 + 6} = \\frac{144}{18} = 8{,}0\\text{ km/jam}$."
      },
      {
        "pattern": "Kecepatan Rata-Rata Umum (Jarak Berbeda)",
        "question": "Seseorang berkendara sejauh $80\\text{ km}$ pertama dengan kecepatan $40\\text{ km/jam}$, lalu melanjutkan $120\\text{ km}$ berikutnya dengan kecepatan $60\\text{ km/jam}$. Berapakah kecepatan rata-rata seluruh perjalanannya?",
        "options": [
          "A. $45\\text{ km/jam}$",
          "B. $48\\text{ km/jam}$",
          "C. $50\\text{ km/jam}$",
          "D. $52\\text{ km/jam}$",
          "E. $54\\text{ km/jam}$"
        ],
        "answer": "C",
        "explanation": "Karena jarak kedua tahap **tidak sama** ($80\\text{ km}$ vs $120\\text{ km}$), wajib gunakan rumus umum $\\bar{K} = \\frac{\\Sigma J}{\\Sigma W}$. Total jarak $= 80 + 120 = 200\\text{ km}$ dan total waktu $= \\frac{80}{40} + \\frac{120}{60} = 2 + 2 = 4\\text{ jam}$. Jadi $\\bar{K} = \\frac{200}{4} = 50\\text{ km/jam}$."
      }
    ],
    "9": [
      {
        "pattern": "Mencari Kecepatan Arus Sungai",
        "question": "Sebuah perahu bermotor menempuh jarak $36\\text{ km}$ searah arus sungai dalam waktu $2\\text{ jam}$, dan kembali melawan arus untuk jarak yang sama dalam waktu $3\\text{ jam}$. Berapakah kecepatan arus sungai tersebut?",
        "options": [
          "A. $2\\text{ km/jam}$",
          "B. $3\\text{ km/jam}$",
          "C. $4\\text{ km/jam}$",
          "D. $5\\text{ km/jam}$",
          "E. $6\\text{ km/jam}$"
        ],
        "answer": "B",
        "explanation": "Hitung kecepatan efektif masing-masing arah: $K_{\\text{searah}} = \\frac{36}{2} = 18\\text{ km/jam}$ dan $K_{\\text{lawan}} = \\frac{36}{3} = 12\\text{ km/jam}$. Gunakan rumus kecepatan arus: $K_{\\text{arus}} = \\frac{18 - 12}{2} = \\frac{6}{2} = 3\\text{ km/jam}$."
      },
      {
        "pattern": "Waktu Tempuh Pergi-Pulang dengan Arus",
        "question": "Sebuah perahu memiliki kecepatan mesin $10\\text{ km/jam}$ di air tenang dan berlayar di sungai yang berarus $2\\text{ km/jam}$. Berapa total waktu yang dibutuhkan perahu untuk berlayar ke dermaga sejauh $24\\text{ km}$ searah arus lalu langsung kembali melawan arus ke titik awal?",
        "options": [
          "A. $4{,}0\\text{ jam}$",
          "B. $4{,}5\\text{ jam}$",
          "C. $4{,}8\\text{ jam}$",
          "D. $5{,}0\\text{ jam}$",
          "E. $5{,}5\\text{ jam}$"
        ],
        "answer": "D",
        "explanation": "Saat **searah arus**, kecepatan efektif $= 10 + 2 = 12\\text{ km/jam}$, sehingga waktu berangkat $W_1 = \\frac{24}{12} = 2\\text{ jam}$. Saat **melawan arus**, kecepatan efektif $= 10 - 2 = 8\\text{ km/jam}$, sehingga waktu pulang $W_2 = \\frac{24}{8} = 3\\text{ jam}$. Total waktu $= 2 + 3 = 5{,}0\\text{ jam}$."
      }
    ],
    "10": [
      {
        "pattern": "Selisih Waktu Tiba (Terlambat vs Lebih Awal)",
        "question": "Jika Roni berkendara ke kantor dengan kecepatan $40\\text{ km/jam}$, ia terlambat $12\\text{ menit}$. Jika ia berkendara dengan kecepatan $60\\text{ km/jam}$, ia tiba $8\\text{ menit}$ lebih awal. Berapa jarak rumah Roni ke kantor?",
        "options": [
          "A. $30\\text{ km}$",
          "B. $35\\text{ km}$",
          "C. $40\\text{ km}$",
          "D. $45\\text{ km}$",
          "E. $50\\text{ km}$"
        ],
        "answer": "C",
        "explanation": "Karena satu kondisi terlambat dan satunya lebih awal (berlawanan sisi), jumlahkan selisih waktunya: $\\Delta W = 12 + 8 = 20\\text{ menit} = \\frac{20}{60} = \\frac{1}{3}\\text{ jam}$. Masukkan ke rumus cepat: $J = \\frac{40 \\times 60}{60 - 40} \\times \\frac{1}{3} = \\frac{2.400}{20} \\times \\frac{1}{3} = 120 \\times \\frac{1}{3} = 40\\text{ km}$."
      },
      {
        "pattern": "Selisih Waktu Tiba (Sama-Sama Terlambat)",
        "question": "Jika seorang kurir melaju dengan kecepatan $30\\text{ km/jam}$, ia tiba terlambat $20\\text{ menit}$. Jika ia melaju $45\\text{ km/jam}$, ia masih terlambat $5\\text{ menit}$. Berapa kilometer jarak tempuh kurir tersebut?",
        "options": [
          "A. $22{,}5\\text{ km}$",
          "B. $25{,}0\\text{ km}$",
          "C. $27{,}5\\text{ km}$",
          "D. $30{,}0\\text{ km}$",
          "E. $32{,}5\\text{ km}$"
        ],
        "answer": "A",
        "explanation": "Karena kedua kondisi **sama-sama terlambat** (satu sisi), kurangkan selisih waktunya: $\\Delta W = 20 - 5 = 15\\text{ menit} = \\frac{15}{60} = \\frac{1}{4}\\text{ jam}$. Masukkan ke rumus cepat: $J = \\frac{30 \\times 45}{45 - 30} \\times \\frac{1}{4} = \\frac{1.350}{15} \\times \\frac{1}{4} = 90 \\times \\frac{1}{4} = 22{,}5\\text{ km}$."
      }
    ],
    "11": [
      {
        "pattern": "Jarak Terpendek Tripel (8, 15, 17)",
        "question": "Seorang pendaki berjalan lurus ke arah utara sejauh $16\\text{ km}$, lalu berbelok tegak lurus ke arah timur sejauh $30\\text{ km}$. Berapa kilometer jarak terpendek pendaki tersebut dari titik keberangkatan?",
        "options": [
          "A. $30\\text{ km}$",
          "B. $32\\text{ km}$",
          "C. $34\\text{ km}$",
          "D. $36\\text{ km}$",
          "E. $46\\text{ km}$"
        ],
        "answer": "C",
        "explanation": "Arah utara dan timur saling tegak lurus membentuk segitiga siku-siku. Gunakan **Tripel Pythagoras** $(8, 15, 17)$ yang dikalikan $2$, menjadi $(16, 30, 34)$. Jadi jarak terpendek pendaki dari titik awal adalah $34\\text{ km}$."
      },
      {
        "pattern": "Jarak Terpendek Tripel (3, 4, 5)",
        "question": "Sebuah kapal berlayar lurus ke arah timur sejauh $15\\text{ km}$, kemudian berbelok tegak lurus ke arah selatan sejauh $20\\text{ km}$. Jarak terpendek kapal dari titik awal berlayar adalah ....",
        "options": [
          "A. $21\\text{ km}$",
          "B. $23\\text{ km}$",
          "C. $24\\text{ km}$",
          "D. $25\\text{ km}$",
          "E. $35\\text{ km}$"
        ],
        "answer": "D",
        "explanation": "Lintasan ke timur dan selatan membentuk sudut siku-siku. Gunakan **Tripel Pythagoras** $(3, 4, 5)$ yang dikalikan $5$, menghasilkan $(15, 20, 25)$. Jadi jarak terpendek kapal dari titik awal adalah $25\\text{ km}$."
      }
    ],
    "12": [
      {
        "pattern": "Jebakan Desimal Jam dan Menit",
        "question": "Sebuah mobil melaju dengan kecepatan tetap $80\\text{ km/jam}$ selama $2\\text{ jam } 15\\text{ menit}$. Berapakah jarak tempuh sebenarnya yang berhasil dilalui mobil tersebut?",
        "options": [
          "A. $172\\text{ km}$",
          "B. $180\\text{ km}$",
          "C. $184\\text{ km}$",
          "D. $188\\text{ km}$",
          "E. $192\\text{ km}$"
        ],
        "answer": "B",
        "explanation": "Waspadai jebakan langsung menulis $2{,}15\\text{ jam}$ ($80 \\times 2{,}15 = 172\\text{ km}$ adalah salah). Ubah $15\\text{ menit}$ menjadi $\\frac{15}{60} = 0{,}25\\text{ jam}$, sehingga waktu benarnya adalah $2{,}25\\text{ jam}$. Maka $J = 80 \\times 2{,}25 = 180\\text{ km}$."
      },
      {
        "pattern": "Jebakan Jam Patokan Beda Start",
        "question": "Jarak kota X ke kota Y adalah $220\\text{ km}$. Bagas berangkat dari X pukul $06.00$ dengan kecepatan $40\\text{ km/jam}$. Satu jam kemudian, Chandra berangkat dari Y menuju X dengan kecepatan $50\\text{ km/jam}$. Pada pukul berapa mereka berpapasan?",
        "options": [
          "A. $\\text{Pukul } 08.00$",
          "B. $\\text{Pukul } 08.30$",
          "C. $\\text{Pukul } 09.00$",
          "D. $\\text{Pukul } 09.30$",
          "E. $\\text{Pukul } 10.00$"
        ],
        "answer": "C",
        "explanation": "Jarak awal Bagas selama $1\\text{ jam}$ adalah $40\\text{ km}$, sehingga sisa jarak saat Chandra mulai jalan pukul $07.00$ adalah $220 - 40 = 180\\text{ km}$. Waktu berpapasan $= \\frac{180}{40 + 50} = 2\\text{ jam}$. Jangan tambahkan $2\\text{ jam}$ ke pukul $06.00$ (itu jebakan!), melainkan tambahkan ke pukul $07.00$, sehingga mereka bertemu pukul $09.00$."
      }
    ],
    "13": [
      {
        "pattern": "Strategi Waktu Istirahat Tersembunyi",
        "question": "Sebuah bus berangkat dari terminal pukul $06.30$ dan tiba di kota tujuan pukul $12.00$ dengan total waktu istirahat selama $30\\text{ menit}$. Jika kecepatan rata-rata bus saat melaju adalah $64\\text{ km/jam}$, berapa jarak kedua kota tersebut?",
        "options": [
          "A. $288\\text{ km}$",
          "B. $304\\text{ km}$",
          "C. $312\\text{ km}$",
          "D. $320\\text{ km}$",
          "E. $352\\text{ km}$"
        ],
        "answer": "D",
        "explanation": "Berdasarkan peta strategi soal istirahat: hitung total durasi dari pukul $06.30$ ke $12.00$, yaitu $5\\text{ jam } 30\\text{ menit}$ ($5{,}5\\text{ jam}$). Kurangi dengan waktu istirahat $0{,}5\\text{ jam}$, didapat waktu efektif melaju $W_{\\text{efektif}} = 5\\text{ jam}$. Maka jarak kedua kota adalah $J = 64 \\times 5 = 320\\text{ km}$."
      },
      {
        "pattern": "Strategi Kecepatan Rata-Rata Pergi-Pulang",
        "question": "Budi mengayuh sepeda mendaki bukit sejauh $12\\text{ km}$ dengan kecepatan $12\\text{ km/jam}$, lalu menuruni jalur yang sama dengan kecepatan $24\\text{ km/jam}$. Berapa $\\text{km/jam}$ kecepatan rata-rata Budi pergi-pulang?",
        "options": [
          "A. $14\\text{ km/jam}$",
          "B. $15\\text{ km/jam}$",
          "C. $16\\text{ km/jam}$",
          "D. $18\\text{ km/jam}$",
          "E. $20\\text{ km/jam}$"
        ],
        "answer": "C",
        "explanation": "Sesuai peta strategi, karena jarak pergi dan pulang **sama** ($12\\text{ km}$), gunakan rumus rata-rata harmonik (bukan $\\frac{12 + 24}{2} = 18$): $\\bar{K} = \\frac{2 \\times 12 \\times 24}{12 + 24} = \\frac{576}{36} = 16\\text{ km/jam}$."
      }
    ]
  },
  "TIU-N06": {
    "0": [
      {
        "pattern": "Identifikasi Komponen & Persen Untung Dasar",
        "question": "Ibu Rina membeli sebuah tas seharga Rp200.000, lalu menjualnya kembali kepada temannya seharga Rp240.000. Berapa persen keuntungan yang diperoleh Ibu Rina?",
        "options": [
          "A. $10\\%$",
          "B. $20\\%$",
          "C. $25\\%$",
          "D. $30\\%$",
          "E. $40\\%$"
        ],
        "answer": "B",
        "explanation": "Identifikasi komponen dasar: harga beli (`$H_B$`) adalah $\\text{Rp}200.000$ dan harga jual (`$H_J$`) adalah $\\text{Rp}240.000$. Karena harga jual lebih besar dari harga beli, maka diperoleh keuntungan (`$U$`) sebesar `$U = 240.000 - 200.000 = \\text{Rp}40.000$`. Dibandingkan dengan modal awal, persentase keuntungannya adalah `$\\frac{40.000}{200.000} \\times 100\\% = \\frac{1}{5} \\times 100\\% = 20\\%$`."
      },
      {
        "pattern": "Menghitung Nominal Kerugian Dasar",
        "question": "Sebuah toko buku membeli $1$ lusin buku tulis seharga Rp60.000, lalu seluruh buku tersebut terjual habis dengan total pendapatan Rp54.000. Berapa rupiah kerugian yang dialami toko tersebut?",
        "options": [
          "A. $\\text{Rp}3.000$",
          "B. $\\text{Rp}4.000$",
          "C. $\\text{Rp}5.000$",
          "D. $\\text{Rp}6.000$",
          "E. $\\text{Rp}8.000$"
        ],
        "answer": "D",
        "explanation": "Harga beli (`$H_B$`) toko adalah $\\text{Rp}60.000$, sedangkan total harga jual (`$H_J$`) adalah $\\text{Rp}54.000$. Karena harga jual lebih kecil dari harga beli, toko mengalami kerugian (`$R$`) sebesar `$R = H_B - H_J = 60.000 - 54.000 = \\text{Rp}6.000$`."
      }
    ],
    "1": [
      {
        "pattern": "Persentase Untung terhadap Harga Beli",
        "question": "Seorang pedagang membeli jaket seharga Rp320.000, lalu menjualnya kembali seharga Rp368.000. Berapa persentase keuntungan yang diperoleh pedagang tersebut?",
        "options": [
          "A. $15\\%$",
          "B. $16\\%$",
          "C. $18\\%$",
          "D. $20\\%$",
          "E. $22\\%$"
        ],
        "answer": "A",
        "explanation": "Hitung nominal keuntungan terlebih dahulu: `$U = 368.000 - 320.000 = \\text{Rp}48.000$`. Bagi nominal keuntungan dengan **harga beli (`$H_B$`)** sebagai acuan: `$\\%U = \\frac{48.000}{320.000} \\times 100\\% = \\frac{3}{20} \\times 100\\% = 15\\%$`."
      },
      {
        "pattern": "Mencari Harga Beli saat Mengalami Rugi",
        "question": "Seorang pedagang menjual sepeda motor bekas seharga Rp10.200.000 dan mengalami kerugian $15\\%$. Berapa rupiah harga beli sepeda motor tersebut?",
        "options": [
          "A. $\\text{Rp}11.500.000$",
          "B. $\\text{Rp}12.000.000$",
          "C. $\\text{Rp}12.200.000$",
          "D. $\\text{Rp}12.500.000$",
          "E. $\\text{Rp}12.800.000$"
        ],
        "answer": "B",
        "explanation": "Karena mengalami kerugian $15\\%$, harga jual bernilai $100\\% - 15\\% = 85\\%$ dari harga beli. Gunakan rumus membalik mencari **harga beli**: `$H_B = \\frac{100}{100 - 15} \\times 10.200.000 = \\frac{100}{85} \\times 10.200.000 = 100 \\times 120.000 = \\text{Rp}12.000.000$`."
      }
    ],
    "2": [
      {
        "pattern": "Menghitung Harga Akhir Diskon Ganda",
        "question": "Sebuah toko memberikan potongan harga (diskon) bertingkat $40\\%$ lalu tambahan diskon $25\\%$ untuk sebuah koper seharga Rp800.000. Berapa harga akhir yang harus dibayar pembeli?",
        "options": [
          "A. $\\text{Rp}280.000$",
          "B. $\\text{Rp}300.000$",
          "C. $\\text{Rp}320.000$",
          "D. $\\text{Rp}360.000$",
          "E. $\\text{Rp}400.000$"
        ],
        "answer": "D",
        "explanation": "Kalikan harga awal dengan sisa bayar dari setiap tingkat diskon secara berurutan: `$\\text{Bayar} = 800.000 \\times (1 - 0{,}40) \\times (1 - 0{,}25) = 800.000 \\times 0{,}60 \\times 0{,}75 = 480.000 \\times 0{,}75 = \\text{Rp}360.000$`."
      },
      {
        "pattern": "Menentukan Harga Bandrol agar Tetap Untung",
        "question": "Sebuah toko membeli kemeja dengan modal Rp160.000. Berapa harga label (bandrol) yang harus dipasang agar toko tetap untung $25\\%$ setelah memberi diskon $20\\%$?",
        "options": [
          "A. $\\text{Rp}250.000$",
          "B. $\\text{Rp}260.000$",
          "C. $\\text{Rp}270.000$",
          "D. $\\text{Rp}280.000$",
          "E. $\\text{Rp}300.000$"
        ],
        "answer": "A",
        "explanation": "Gunakan rumus **harga bandrol**: `$H_{\\text{bandrol}} = H_B \\times \\frac{1 + u}{1 - d} = 160.000 \\times \\frac{1 + 0{,}25}{1 - 0{,}20} = 160.000 \\times \\frac{1{,}25}{0{,}80} = 160.000 \\times \\frac{25}{16} = \\text{Rp}250.000$`. Pembuktian: jika harga Rp250.000 didiskon $20\\%$, pembayarannya Rp200.000, sehingga tetap untung Rp40.000 ($25\\%$ dari modal Rp160.000)."
      }
    ],
    "3": [
      {
        "pattern": "Menghitung Netto dan Penjualan dari Bruto & % Tara",
        "question": "Sekarung gula pasir memiliki berat kotor (bruto) $60\\text{ kg}$ dengan persentase berat kemasan (tara) $2{,}5\\%$. Jika gula dijual eceran Rp16.000 per kg berat bersih (netto), berapa total hasil penjualan seluruh gula tersebut?",
        "options": [
          "A. $\\text{Rp}912.000$",
          "B. $\\text{Rp}924.000$",
          "C. $\\text{Rp}936.000$",
          "D. $\\text{Rp}948.000$",
          "E. $\\text{Rp}960.000$"
        ],
        "answer": "C",
        "explanation": "Hitung berat kemasan dari berat kotor (bruto): `$\\text{Tara} = 2{,}5\\% \\times 60 = 1{,}5\\text{ kg}$`. Maka berat bersih isinya adalah `$\\text{Netto} = 60 - 1{,}5 = 58{,}5\\text{ kg}$`. Total hasil penjualan seluruh gula $= 58{,}5 \\times 16.000 = \\text{Rp}936.000$."
      },
      {
        "pattern": "Menghitung Persentase Tara terhadap Bruto",
        "question": "Sebuah kardus minyak goreng memiliki berat kotor $25\\text{ kg}$ dan berat bersih isi $24\\text{ kg}$. Berapa persentase berat kemasan (tara) kardus tersebut?",
        "options": [
          "A. $2\\%$",
          "B. $4\\%$",
          "C. $5\\%$",
          "D. $8\\%$",
          "E. $10\\%$"
        ],
        "answer": "B",
        "explanation": "Hitung berat kemasannya terlebih dahulu: `$\\text{Tara} = \\text{Bruto} - \\text{Netto} = 25 - 24 = 1\\text{ kg}$`. Bagikan berat kemasan dengan berat kotor (bruto): `$\\%\\text{Tara} = \\frac{1}{25} \\times 100\\% = 4\\%$`."
      }
    ],
    "4": [
      {
        "pattern": "Bunga Tunggal Tabungan Bank",
        "question": "Pak Hendra menabung sebesar Rp8.000.000 di bank dengan bunga tunggal $9\\%$ per tahun. Berapa jumlah tabungan Pak Hendra setelah $8$ bulan?",
        "options": [
          "A. $\\text{Rp}8.320.000$",
          "B. $\\text{Rp}8.360.000$",
          "C. $\\text{Rp}8.400.000$",
          "D. $\\text{Rp}8.440.000$",
          "E. $\\text{Rp}8.480.000$"
        ],
        "answer": "E",
        "explanation": "Hitung **bunga tunggal** selama $8$ bulan: `$I = M \\times i \\times \\frac{t}{12} = 8.000.000 \\times 9\\% \\times \\frac{8}{12} = 8.000.000 \\times 6\\% = \\text{Rp}480.000$`. Jumlah tabungan akhir merupakan penjumlahan modal awal dan bunga: `$8.000.000 + 480.000 = \\text{Rp}8.480.000$`."
      },
      {
        "pattern": "Angsuran Tetap (Bunga Flat) Koperasi",
        "question": "Ibu Siska meminjam dana koperasi sebesar Rp9.000.000 yang dicicil selama $18$ bulan dengan bunga tunggal $1\\%$ per bulan (tetap dari pinjaman awal). Berapa besar angsuran setiap bulannya?",
        "options": [
          "A. $\\text{Rp}540.000$",
          "B. $\\text{Rp}560.000$",
          "C. $\\text{Rp}575.000$",
          "D. $\\text{Rp}590.000$",
          "E. $\\text{Rp}620.000$"
        ],
        "answer": "D",
        "explanation": "Hitung cicilan pokok per bulan: `$\\frac{9.000.000}{18} = \\text{Rp}500.000$`. Hitung bunga tetap per bulan dari pinjaman awal: `$1\\% \\times 9.000.000 = \\text{Rp}90.000$`. Total **angsuran bulanan** $= 500.000 + 90.000 = \\text{Rp}590.000$."
      }
    ],
    "5": [
      {
        "pattern": "Membaca Satuan Kolom pada Tabel Data",
        "question": "Perhatikan tabel produksi padi di Desa Sukamaju berikut:\n\n| Tahun | Luas Lahan (ha) | Total Panen (ribu ton) |\n|---|---|---|\n| $2024$ | $200$ | $1{,}2$ |\n| $2025$ | $250$ | $1{,}8$ |\n\nBerapa ton hasil panen rata-rata per hektare pada tahun $2025$?",
        "options": [
          "A. $6{,}0\\text{ ton/ha}$",
          "B. $6{,}8\\text{ ton/ha}$",
          "C. $7{,}2\\text{ ton/ha}$",
          "D. $7{,}5\\text{ ton/ha}$",
          "E. $8{,}0\\text{ ton/ha}$"
        ],
        "answer": "C",
        "explanation": "Perhatikan **satuan pada kepala kolom** panen yaitu `(ribu ton)`, sehingga angka `$1{,}8$` pada tahun $2025$ bernilai `$1{,}8 \\times 1.000 = 1.800\\text{ ton}$`. Bagi total panen tersebut dengan luas lahan tahun $2025$: `$\\frac{1.800\\text{ ton}}{250\\text{ ha}} = 7{,}2\\text{ ton/ha}$`."
      },
      {
        "pattern": "Persentase Perubahan dari Tabel",
        "question": "Perhatikan tabel jumlah pengunjung perpustakaan daerah berikut:\n\n| Bulan | Pengunjung (orang) |\n|---|---|\n| Januari | $400$ |\n| Februari | $460$ |\n| Maret | $506$ |\n\nBerapa persen kenaikan jumlah pengunjung dari bulan Januari ke Februari?",
        "options": [
          "A. $12\\%$",
          "B. $15\\%$",
          "C. $16\\%$",
          "D. $18\\%$",
          "E. $20\\%$"
        ],
        "answer": "B",
        "explanation": "Gunakan **nilai lama (bulan Januari)** sebagai penyebut pecahan perubahan: `$\\Delta\\% = \\frac{460 - 400}{400} \\times 100\\% = \\frac{60}{400} \\times 100\\% = 15\\%$`."
      }
    ],
    "6": [
      {
        "pattern": "Rata-Rata Gabungan Berat Badan",
        "question": "Rata-rata berat badan $12$ siswa putra adalah $60\\text{ kg}$, sedangkan rata-rata berat badan $8$ siswa putri adalah $50\\text{ kg}$. Berapa kilogram rata-rata gabungan seluruh siswa tersebut?",
        "options": [
          "A. $53\\text{ kg}$",
          "B. $54\\text{ kg}$",
          "C. $55\\text{ kg}$",
          "D. $56\\text{ kg}$",
          "E. $57\\text{ kg}$"
        ],
        "answer": "D",
        "explanation": "Kalikan setiap rata-rata kelompok dengan jumlah anggotanya lalu bagi dengan total seluruh siswa: `$\\bar{x}_{\\text{gab}} = \\frac{(12 \\times 60) + (8 \\times 50)}{12 + 8} = \\frac{720 + 400}{20} = \\frac{1.120}{20} = 56\\text{ kg}$`."
      },
      {
        "pattern": "Rata-Rata Gabungan Nilai Kelas",
        "question": "Rata-rata nilai ujian matematika $15$ siswa kelas A adalah $80$, sedangkan rata-rata nilai $10$ siswa kelas B adalah $70$. Berapa nilai rata-rata gabungan siswa kedua kelas tersebut?",
        "options": [
          "A. $76$",
          "B. $77$",
          "C. $78$",
          "D. $79$",
          "E. $80$"
        ],
        "answer": "A",
        "explanation": "Hitung jumlah total nilai masing-masing kelas: kelas A $= 15 \\times 80 = 1.200$ dan kelas B $= 10 \\times 70 = 700$. Bagikan jumlah total tersebut dengan seluruh siswa ($15 + 10 = 25$): `$\\bar{x}_{\\text{gab}} = \\frac{1.200 + 700}{25} = \\frac{1.900}{25} = 76$`."
      }
    ],
    "7": [
      {
        "pattern": "Diagram Venn 2 Himpunan",
        "question": "Dari $45$ peserta seleksi, $28$ orang lulus tes tulis, $22$ orang lulus tes praktik, dan $5$ orang tidak lulus keduanya. Berapa orang yang lulus kedua tes tersebut?",
        "options": [
          "A. $6\\text{ orang}$",
          "B. $8\\text{ orang}$",
          "C. $10\\text{ orang}$",
          "D. $12\\text{ orang}$",
          "E. $15\\text{ orang}$"
        ],
        "answer": "C",
        "explanation": "Masukkan angka yang diketahui ke rumus cepat **2 himpunan** `$S + I = A + B + T$`: `$45 + I = 28 + 22 + 5 \\implies 45 + I = 55 \\implies I = 55 - 45 = 10\\text{ orang}$`."
      },
      {
        "pattern": "Diagram Venn 3 Himpunan",
        "question": "Dalam komunitas beranggotakan $60$ orang: $30$ gemar lari, $25$ gemar renang, dan $20$ gemar sepeda. Sebanyak $10$ orang gemar lari dan renang, $8$ gemar renang dan sepeda, $7$ gemar lari dan sepeda, serta $5$ gemar ketiganya. Berapa orang yang tidak gemar satu pun dari ketiga olahraga tersebut?",
        "options": [
          "A. $3\\text{ orang}$",
          "B. $5\\text{ orang}$",
          "C. $7\\text{ orang}$",
          "D. $10\\text{ orang}$",
          "E. $15\\text{ orang}$"
        ],
        "answer": "B",
        "explanation": "Hitung jumlah orang yang gemar minimal satu olahraga menggunakan rumus gabungan 3 himpunan: `$n(A \\cup B \\cup C) = 30 + 25 + 20 - 10 - 8 - 7 + 5 = 55\\text{ orang}$`. Kurangi total anggota komunitas dengan hasil tersebut: `$60 - 55 = 5\\text{ orang}$`."
      }
    ],
    "8": [
      {
        "pattern": "Permutasi (Urutan Penting)",
        "question": "Dari $7$ finalis lomba pidato, akan dipilih Juara 1, Juara 2, dan Juara 3. Berapa banyak susunan pemenang yang mungkin terbentuk?",
        "options": [
          "A. $210\\text{ susunan}$",
          "B. $240\\text{ susunan}$",
          "C. $310\\text{ susunan}$",
          "D. $343\\text{ susunan}$",
          "E. $504\\text{ susunan}$"
        ],
        "answer": "A",
        "explanation": "Karena posisi Juara 1, Juara 2, dan Juara 3 memiliki **urutan yang berbeda**, gunakan **permutasi**: `$P(7, 3) = \\frac{7!}{(7 - 3)!} = \\frac{7!}{4!} = 7 \\times 6 \\times 5 = 210\\text{ susunan}$`."
      },
      {
        "pattern": "Kombinasi (Urutan Diabaikan)",
        "question": "Dalam sebuah pertemuan kerja terdapat $9$ peserta yang saling berjabat tangan satu sama lain tepat satu kali. Berapa banyak jabat tangan yang terjadi seluruhnya?",
        "options": [
          "A. $18\\text{ kali}$",
          "B. $27\\text{ kali}$",
          "C. $36\\text{ kali}$",
          "D. $45\\text{ kali}$",
          "E. $72\\text{ kali}$"
        ],
        "answer": "C",
        "explanation": "Orang A berjabat tangan dengan B sama saja dengan B berjabat tangan dengan A, artinya **urutan diabaikan**. Gunakan **kombinasi**: `$C(9, 2) = \\frac{9!}{2! \\times 7!} = \\frac{9 \\times 8}{2 \\times 1} = 36\\text{ kali}$`."
      }
    ],
    "9": [
      {
        "pattern": "Peluang Kejadian Sederhana",
        "question": "Sebuah kantong berisi $4$ bola merah, $3$ bola biru, dan $5$ bola kuning. Jika diambil $1$ bola secara acak, berapa peluang terambilnya bola berwarna merah?",
        "options": [
          "A. $\\frac{1}{6}$",
          "B. $\\frac{1}{5}$",
          "C. $\\frac{1}{4}$",
          "D. $\\frac{2}{7}$",
          "E. $\\frac{1}{3}$"
        ],
        "answer": "E",
        "explanation": "Hitung seluruh kemungkinan hasil yang ada di kantong: `$n(S) = 4 + 3 + 5 = 12\\text{ bola}$`. Jumlah bola merah yang diinginkan adalah `$n(A) = 4$`. Maka peluangnya `$P(A) = \\frac{4}{12} = \\frac{1}{3}$`."
      },
      {
        "pattern": "Frekuensi Harapan Pelemparan Koin",
        "question": "Dua keping uang logam setimbang dilempar bersamaan sebanyak $120$ kali. Berapa frekuensi harapan munculnya satu sisi angka dan satu sisi gambar?",
        "options": [
          "A. $30\\text{ kali}$",
          "B. $40\\text{ kali}$",
          "C. $50\\text{ kali}$",
          "D. $60\\text{ kali}$",
          "E. $80\\text{ kali}$"
        ],
        "answer": "D",
        "explanation": "Seluruh hasil pelemparan 2 koin ada $4$ (`AA, AG, GA, GG`), sedangkan hasil satu angka dan satu gambar ada $2$ (`AG, GA`), sehingga `$P(A) = \\frac{2}{4} = \\frac{1}{2}$`. Kalikan peluang dengan banyaknya percobaan: `$F_h = \\frac{1}{2} \\times 120 = 60\\text{ kali}$`."
      }
    ],
    "10": [
      {
        "pattern": "Pecahan Unit 1/6 (16,67%)",
        "question": "Biaya potongan jasa seorang konsultan adalah $16{,}67\\%$ dari honor Rp5.400.000. Berapa rupiah besar potongan tersebut?",
        "options": [
          "A. $\\text{Rp}600.000$",
          "B. $\\text{Rp}720.000$",
          "C. $\\text{Rp}750.000$",
          "D. $\\text{Rp}840.000$",
          "E. $\\text{Rp}900.000$"
        ],
        "answer": "E",
        "explanation": "Ubah persen desimal `$16{,}67\\%$` menjadi pecahan unit `$\\frac{1}{6}$`. Besar potongannya langsung dihitung dengan membagi $6$: `$\\frac{1}{6} \\times 5.400.000 = \\text{Rp}900.000$`."
      },
      {
        "pattern": "Pecahan Unit 1/16 (6,25%)",
        "question": "Persentase berat kemasan (tara) sebuah peti kayu adalah $6{,}25\\%$ dari berat kotor $320\\text{ kg}$. Berapa kilogram berat kemasan peti kayu tersebut?",
        "options": [
          "A. $12\\text{ kg}$",
          "B. $14\\text{ kg}$",
          "C. $16\\text{ kg}$",
          "D. $18\\text{ kg}$",
          "E. $20\\text{ kg}$"
        ],
        "answer": "E",
        "explanation": "Ubah persen desimal `$6{,}25\\%$` menjadi pecahan unit `$\\frac{1}{16}$`. Berat kemasan peti kayu tersebut adalah `$\\frac{1}{16} \\times 320 = 20\\text{ kg}$`."
      }
    ],
    "11": [
      {
        "pattern": "Siklus Roda 142857 (Per-7)",
        "question": "Sebanyak $42{,}8571\\%$ dari $420\\text{ ton}$ hasil panen jagung dikirim ke luar pulau. Berapa ton hasil panen yang dikirim tersebut?",
        "options": [
          "A. $160\\text{ ton}$",
          "B. $180\\text{ ton}$",
          "C. $200\\text{ ton}$",
          "D. $210\\text{ ton}$",
          "E. $240\\text{ ton}$"
        ],
        "answer": "B",
        "explanation": "Perhatikan pola digit siklus `142857`. Karena dimulai dari angka `4` (angka terkecil ke-3 dalam himpunan `{1, 2, 4, 5, 7, 8}`), maka `$42{,}8571\\%$` sama dengan `$\\frac{3}{7}$`. Hasil panen yang dikirim adalah `$\\frac{3}{7} \\times 420 = 3 \\times 60 = 180\\text{ ton}$`."
      },
      {
        "pattern": "Pecahan Kunci Per-12 (91,67%)",
        "question": "Sebanyak $91{,}67\\%$ dari $240$ paket bantuan telah disalurkan ke warga. Berapa paket bantuan yang sudah disalurkan?",
        "options": [
          "A. $190\\text{ paket}$",
          "B. $200\\text{ paket}$",
          "C. $210\\text{ paket}$",
          "D. $220\\text{ paket}$",
          "E. $230\\text{ paket}$"
        ],
        "answer": "D",
        "explanation": "Ubah pecahan kunci per-12: `$91{,}67\\% = \\frac{11}{12}$` (karena kurang `$8{,}33\\%$` atau `$\\frac{1}{12}$` dari `$100\\%$`). Jumlah paket yang sudah disalurkan adalah `$\\frac{11}{12} \\times 240 = 11 \\times 20 = 220\\text{ paket}$`."
      }
    ],
    "12": [
      {
        "pattern": "HOTS Gabungan Bruto-Netto & Ongkos Kirim",
        "question": "Sebanyak $3$ dus keramik masing-masing memiliki berat kotor $40\\text{ kg}$ dengan berat kemasan $5\\%$. Jika ongkos kirim dihitung dari berat kotor sebesar Rp2.000/kg, sedangkan harga isi keramik Rp5.000/kg berat bersih, berapa total biaya barang dan ongkos kirim?",
        "options": [
          "A. $\\text{Rp}720.000$",
          "B. $\\text{Rp}750.000$",
          "C. $\\text{Rp}780.000$",
          "D. $\\text{Rp}790.000$",
          "E. $\\text{Rp}810.000$"
        ],
        "answer": "E",
        "explanation": "Hitung berat kotor total: `$3 \\times 40 = 120\\text{ kg}$`. Karena ongkos kirim dihitung dari berat kotor, ongkirnya `$= 120 \\times 2.000 = \\text{Rp}240.000$`. Hitung berat bersih total: `$\\text{Netto} = (100\\% - 5\\%) \\times 120 = 95\\% \\times 120 = 114\\text{ kg}$`. Harga isi barang `$= 114 \\times 5.000 = \\text{Rp}570.000$`. Total seluruh biaya $= 240.000 + 570.000 = \\text{Rp}810.000$."
      },
      {
        "pattern": "HOTS Gabungan Diskon & Pajak PPN",
        "question": "Harga sebuah televisi Rp5.000.000. Toko memberi diskon $20\\%$, lalu dikenakan Pajak Pertambahan Nilai (PPN) $10\\%$ dari harga setelah diskon. Berapa rupiah yang harus dibayar pembeli?",
        "options": [
          "A. $\\text{Rp}4.000.000$",
          "B. $\\text{Rp}4.100.000$",
          "C. $\\text{Rp}4.250.000$",
          "D. $\\text{Rp}4.400.000$",
          "E. $\\text{Rp}4.500.000$"
        ],
        "answer": "D",
        "explanation": "Hitung harga setelah diskon $20\\%$ terlebih dahulu: `$5.000.000 \\times (1 - 0{,}20) = \\text{Rp}4.000.000$`. Setelah itu, tambahkan pajak PPN $10\\%$ dari harga Rp4.000.000: `$4.000.000 \\times (1 + 0{,}10) = \\text{Rp}4.400.000$`."
      }
    ],
    "13": [
      {
        "pattern": "Anti-Jebakan Pertukaran Acuan Untung",
        "question": "Seorang pedagang memperoleh keuntungan sebesar $25\\%$ dari harga beli. Berapa persen keuntungan tersebut jika dihitung terhadap harga jualnya?",
        "options": [
          "A. $15\\%$",
          "B. $20\\%$",
          "C. $25\\%$",
          "D. $30\\%$",
          "E. $33{,}33\\%$"
        ],
        "answer": "B",
        "explanation": "Ubah keuntungan $25\\%$ terhadap harga beli menjadi pecahan unit `$\\frac{1}{4}$`. Artinya, modal beli (`$H_B$`) bernilai $4$ bagian dan untung (`$U$`) bernilai $1$ bagian, sehingga harga jual (`$H_J$`) bernilai `$4 + 1 = 5$` bagian. Jika keuntungan dihitung **terhadap harga jual**, persentasenya adalah `$\\frac{1}{5} \\times 100\\% = 20\\%$`."
      },
      {
        "pattern": "Anti-Jebakan Kontribusi pada Tabel Data",
        "question": "Perhatikan tabel ekspor kopi dan teh (dalam ribu ton) berikut:\n\n| Barang Dagangan | $2024$ | $2025$ |\n|---|---|---|\n| Kopi | $120$ | $150$ |\n| Teh | $80$ | $100$ |\n\nBerapa persen sumbangan (kontribusi) ekspor Kopi terhadap total ekspor kedua barang tersebut pada tahun $2025$?",
        "options": [
          "A. $50\\%$",
          "B. $55\\%$",
          "C. $60\\%$",
          "D. $65\\%$",
          "E. $75\\%$"
        ],
        "answer": "C",
        "explanation": "Fokus hanya pada kolom tahun $2025$. Hitung total ekspor kedua barang pada tahun $2025$: `$150 + 100 = 250\\text{ ribu ton}$`. Karena pembilang dan penyebut sudah sama-sama dalam satuan ribu ton, langsung bagi ekspor Kopi dengan totalnya: `$\\frac{150}{250} \\times 100\\% = \\frac{3}{5} \\times 100\\% = 60\\%$`."
      }
    ]
  },
  "TIU-N07": {
    "0": [
      {
        "pattern": "Rata-Rata Data Tunggal",
        "question": "Nilai ujian $5$ peserta seleksi berturut-turut adalah $70, 75, 80, 85, 90$. Berapakah nilai rata-rata kelima peserta tersebut?",
        "options": [
          "A. $75$",
          "B. $78$",
          "C. $80$",
          "D. $82$",
          "E. $85$"
        ],
        "answer": "C",
        "explanation": "Jumlahkan seluruh data lalu bagi dengan banyak peserta ($n = 5$): $\\bar{x} = \\frac{70 + 75 + 80 + 85 + 90}{5} = \\frac{400}{5} = 80$."
      },
      {
        "pattern": "Peluang Kejadian Sederhana",
        "question": "Sebuah kantong berisi $3$ bola merah dan $7$ bola biru. Jika diambil $1$ bola secara acak, berapa peluang terambilnya bola merah?",
        "options": [
          "A. $\\dfrac{1}{10}$",
          "B. $\\dfrac{3}{10}$",
          "C. $\\dfrac{3}{7}$",
          "D. $\\dfrac{7}{10}$",
          "E. $\\dfrac{7}{3}$"
        ],
        "answer": "B",
        "explanation": "Total seluruh bola adalah $n(S) = 3 + 7 = 10$ dan banyak bola merah adalah $n(A) = 3$. Maka peluang terambil bola merah adalah $P(A) = \\frac{n(A)}{n(S)} = \\frac{3}{10}$."
      }
    ],
    "1": [
      {
        "pattern": "Median Data Ganjil",
        "question": "Diketahui data nilai kuis $7$ peserta seleksi sebagai berikut: $75, 82, 68, 90, 85, 78, 82$. Berapakah median dari data nilai tersebut?",
        "options": [
          "A. $78$",
          "B. $80$",
          "C. $82$",
          "D. $85$",
          "E. $90$"
        ],
        "answer": "C",
        "explanation": "Urutkan data dari terkecil ke terbesar: $68, 75, 78, 82, 82, 85, 90$. Karena ada $7$ data (ganjil), **median** terletak tepat di posisi ke-$4$, yaitu $82$."
      },
      {
        "pattern": "Median Data Genap",
        "question": "Diketahui data nilai ujian $8$ peserta sebagai berikut: $72, 84, 66, 90, 78, 80, 74, 88$. Berapakah median dari data tersebut?",
        "options": [
          "A. $77$",
          "B. $78$",
          "C. $79$",
          "D. $80$",
          "E. $81$"
        ],
        "answer": "C",
        "explanation": "Urutkan data dari terkecil ke terbesar: $66, 72, 74, 78, 80, 84, 88, 90$. Karena jumlah data genap ($8$), **median** adalah rata-rata data ke-$4$ dan ke-$5$: $\\frac{78 + 80}{2} = 79$."
      }
    ],
    "2": [
      {
        "pattern": "Rata-Rata Data Keluar",
        "question": "Rata-rata tinggi badan $9$ pemain basket adalah $182\\text{ cm}$. Setelah satu pemain keluar dari tim, rata-rata tinggi badan pemain yang tersisa menjadi $181\\text{ cm}$. Berapa sentimeter tinggi badan pemain yang keluar tersebut?",
        "options": [
          "A. $185\\text{ cm}$",
          "B. $188\\text{ cm}$",
          "C. $189\\text{ cm}$",
          "D. $190\\text{ cm}$",
          "E. $191\\text{ cm}$"
        ],
        "answer": "D",
        "explanation": "Total tinggi awal $= 9 \\times 182 = 1638\\text{ cm}$, sedangkan total tinggi sisa $= 8 \\times 181 = 1448\\text{ cm}$. Tinggi pemain yang keluar adalah $1638 - 1448 = 190\\text{ cm}$."
      },
      {
        "pattern": "Metode Selisih Silang",
        "question": "Rata-rata nilai peserta pria adalah $74$ dan peserta wanita adalah $82$. Jika rata-rata gabungan seluruh peserta adalah $77$, berapakah perbandingan jumlah peserta pria dan wanita?",
        "options": [
          "A. $3 : 5$",
          "B. $4 : 3$",
          "C. $5 : 3$",
          "D. $5 : 4$",
          "E. $7 : 4$"
        ],
        "answer": "C",
        "explanation": "Gunakan **metode selisih silang**: $\\frac{n_{\\text{pria}}}{n_{\\text{wanita}}} = \\frac{|77 - 82|}{|77 - 74|} = \\frac{5}{3}$, sehingga perbandingannya adalah $5 : 3$."
      }
    ],
    "3": [
      {
        "pattern": "Rumus Pintas 2 Himpunan",
        "question": "Dari $65$ warga, $40$ berlangganan koran, $35$ berlangganan majalah, dan $10$ tidak berlangganan keduanya. Berapa warga yang berlangganan keduanya?",
        "options": [
          "A. $10\\text{ warga}$",
          "B. $15\\text{ warga}$",
          "C. $20\\text{ warga}$",
          "D. $25\\text{ warga}$",
          "E. $30\\text{ warga}$"
        ],
        "answer": "C",
        "explanation": "Gunakan rumus pintas $S + I = A + B + T$: $65 + I = 40 + 35 + 10 \\implies 65 + I = 85 \\implies I = 20\\text{ warga}$."
      },
      {
        "pattern": "Hanya Satu Himpunan Saja",
        "question": "Dari $55$ pegawai, $32$ menyukai kopi, $28$ menyukai teh, dan $9$ tidak menyukai keduanya. Berapa pegawai yang hanya menyukai kopi saja?",
        "options": [
          "A. $14\\text{ pegawai}$",
          "B. $16\\text{ pegawai}$",
          "C. $18\\text{ pegawai}$",
          "D. $20\\text{ pegawai}$",
          "E. $23\\text{ pegawai}$"
        ],
        "answer": "C",
        "explanation": "Cari dulu yang menyukai keduanya ($I$): $55 + I = 32 + 28 + 9 \\implies I = 69 - 55 = 14$. Maka yang **hanya menyukai kopi** adalah $32 - 14 = 18\\text{ pegawai}$."
      }
    ],
    "4": [
      {
        "pattern": "Gabungan 3 Himpunan",
        "question": "Dalam survei $90$ pembaca berita: $45$ membaca portal A, $40$ membaca portal B, dan $35$ membaca portal C. Sebanyak $15$ orang membaca A dan B, $12$ membaca B dan C, $10$ membaca A dan C, serta $5$ membaca ketiganya. Berapa orang yang membaca paling sedikit satu dari ketiga portal tersebut?",
        "options": [
          "A. $83\\text{ orang}$",
          "B. $85\\text{ orang}$",
          "C. $88\\text{ orang}$",
          "D. $90\\text{ orang}$",
          "E. $95\\text{ orang}$"
        ],
        "answer": "C",
        "explanation": "Gunakan rumus gabungan **3 himpunan**: $|A \\cup B \\cup C| = 45 + 40 + 35 - 15 - 12 - 10 + 5 = 120 - 37 + 5 = 88\\text{ orang}$."
      },
      {
        "pattern": "Komplemen 3 Himpunan",
        "question": "Dari $80$ siswa: $40$ suka bakso, $35$ suka soto, dan $30$ suka sate. Sebanyak $15$ suka bakso dan soto, $12$ suka soto dan sate, $10$ suka bakso dan sate, serta $6$ suka ketiganya. Berapa siswa yang tidak suka satu pun dari ketiga makanan tersebut?",
        "options": [
          "A. $4\\text{ siswa}$",
          "B. $6\\text{ siswa}$",
          "C. $8\\text{ siswa}$",
          "D. $10\\text{ siswa}$",
          "E. $12\\text{ siswa}$"
        ],
        "answer": "B",
        "explanation": "Gunakan rumus semesta 3 himpunan: $80 = (40 + 35 + 30) - (15 + 12 + 10) + 6 + T \\implies 80 = 105 - 37 + 6 + T \\implies 80 = 74 + T \\implies T = 6\\text{ siswa}$."
      }
    ],
    "5": [
      {
        "pattern": "Pengisian Tempat Angka Berbeda",
        "question": "Dari angka-angka $1, 2, 3, 4, 5, 6$ akan disusun bilangan ratusan yang terdiri atas $3$ angka berbeda. Berapa banyak bilangan berbeda yang dapat dibentuk?",
        "options": [
          "A. $20\\text{ bilangan}$",
          "B. $60\\text{ bilangan}$",
          "C. $120\\text{ bilangan}$",
          "D. $180\\text{ bilangan}$",
          "E. $216\\text{ bilangan}$"
        ],
        "answer": "C",
        "explanation": "Gunakan **aturan perkalian** untuk $3$ kotak posisi dengan angka berbeda dari $6$ pilihan angka: $6 \\times 5 \\times 4 = 120\\text{ bilangan}$."
      },
      {
        "pattern": "Pengisian Tempat Bersyarat Genap",
        "question": "Dari angka-angka $1, 2, 3, 4, 5$ akan dibentuk bilangan ratusan genap yang terdiri atas $3$ angka berbeda. Berapa banyak bilangan genap yang dapat dibentuk?",
        "options": [
          "A. $12\\text{ bilangan}$",
          "B. $18\\text{ bilangan}$",
          "C. $24\\text{ bilangan}$",
          "D. $36\\text{ bilangan}$",
          "E. $60\\text{ bilangan}$"
        ],
        "answer": "C",
        "explanation": "Isi kotak **satuan** lebih dulu agar genap, pilihannya hanya angka $2$ atau $4$ ($2$ pilihan). Sisa $4$ angka untuk ratusan dan $3$ angka untuk puluhan. Total bilangan $= 4 \\times 3 \\times 2 = 24\\text{ bilangan}$."
      }
    ],
    "6": [
      {
        "pattern": "Permutasi Jabatan Berbeda",
        "question": "Dari $8$ calon pengurus OSIS, akan dipilih Ketua, Wakil Ketua, dan Bendahara. Berapa banyak susunan pengurus yang mungkin terbentuk?",
        "options": [
          "A. $56\\text{ susunan}$",
          "B. $168\\text{ susunan}$",
          "C. $336\\text{ susunan}$",
          "D. $512\\text{ susunan}$",
          "E. $672\\text{ susunan}$"
        ],
        "answer": "C",
        "explanation": "Karena jabatan berbeda memperhatikan **urutan**, gunakan **permutasi**: $P(8, 3) = 8 \\times 7 \\times 6 = 336\\text{ susunan}$."
      },
      {
        "pattern": "Permutasi Peringkat Lomba",
        "question": "Sebanyak $6$ pelari masuk ke babak final lomba lari $100\\text{ meter}$. Berapa banyak kemungkinan susunan pemenang juara $1$, juara $2$, dan juara $3$?",
        "options": [
          "A. $20\\text{ susunan}$",
          "B. $60\\text{ susunan}$",
          "C. $120\\text{ susunan}$",
          "D. $180\\text{ susunan}$",
          "E. $216\\text{ susunan}$"
        ],
        "answer": "C",
        "explanation": "Posisi juara $1, 2,$ dan $3$ memperhatikan **urutan**, sehingga memakai **permutasi**: $P(6, 3) = 6 \\times 5 \\times 4 = 120\\text{ susunan}$."
      }
    ],
    "7": [
      {
        "pattern": "Permutasi Unsur Sama",
        "question": "Berapa banyak susunan kata berbeda yang dapat dibentuk dari semua huruf pada kata **MALAM**?",
        "options": [
          "A. $15\\text{ susunan}$",
          "B. $24\\text{ susunan}$",
          "C. $30\\text{ susunan}$",
          "D. $60\\text{ susunan}$",
          "E. $120\\text{ susunan}$"
        ],
        "answer": "C",
        "explanation": "Kata MALAM memiliki $5$ huruf dengan huruf M kembar $2$ kali dan huruf A kembar $2$ kali. Gunakan **permutasi unsur sama**: $P = \\frac{5!}{2! \\times 2!} = \\frac{120}{2 \\times 2} = 30\\text{ susunan}$."
      },
      {
        "pattern": "Permutasi Siklis Berdampingan",
        "question": "Sebanyak $6$ orang rapat mengelilingi meja bundar dengan $2$ orang tertentu harus selalu duduk berdampingan. Berapa banyak susunan duduk yang mungkin?",
        "options": [
          "A. $24\\text{ susunan}$",
          "B. $36\\text{ susunan}$",
          "C. $48\\text{ susunan}$",
          "D. $60\\text{ susunan}$",
          "E. $120\\text{ susunan}$"
        ],
        "answer": "C",
        "explanation": "Ikat $2$ orang yang berdampingan menjadi $1$ blok, sehingga tersisa $5$ objek melingkar. Banyak susunan $= (5 - 1)! \\times 2! = 24 \\times 2 = 48\\text{ susunan}$."
      }
    ],
    "8": [
      {
        "pattern": "Sifat Simetri Kombinasi",
        "question": "Dari $10$ soal ujian yang tersedia, peserta wajib mengerjakan $7$ soal saja. Berapa banyak pilihan kombinasi soal yang dapat dikerjakan?",
        "options": [
          "A. $70\\text{ pilihan}$",
          "B. $90\\text{ pilihan}$",
          "C. $120\\text{ pilihan}$",
          "D. $210\\text{ pilihan}$",
          "E. $720\\text{ pilihan}$"
        ],
        "answer": "C",
        "explanation": "Gunakan sifat simetri **kombinasi**: $C(10, 7) = C(10, 3) = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120\\text{ pilihan}$."
      },
      {
        "pattern": "Kombinasi Syarat Minimal",
        "question": "Dari $7$ kandidat yang terdiri atas $4$ pria dan $3$ wanita, akan dipilih tim beranggotakan $3$ orang yang harus memiliki minimal $2$ wanita. Berapa banyak cara pembentukan tim tersebut?",
        "options": [
          "A. $9\\text{ cara}$",
          "B. $12\\text{ cara}$",
          "C. $13\\text{ cara}$",
          "D. $15\\text{ cara}$",
          "E. $18\\text{ cara}$"
        ],
        "answer": "C",
        "explanation": "Hitung dua kasus yang memenuhi syarat: ($2$ wanita, $1$ pria) $= C(3, 2) \\times C(4, 1) = 3 \\times 4 = 12\\text{ cara}$, ditambah ($3$ wanita, $0$ pria) $= C(3, 3) \\times C(4, 0) = 1 \\times 1 = 1\\text{ cara}$. Total $= 12 + 1 = 13\\text{ cara}$."
      }
    ],
    "9": [
      {
        "pattern": "Peluang Komplemen",
        "question": "Tiga keping uang logam setimbang dilempar bersamaan sekali. Berapa peluang munculnya paling sedikit satu sisi gambar?",
        "options": [
          "A. $\\dfrac{3}{8}$",
          "B. $\\dfrac{1}{2}$",
          "C. $\\dfrac{3}{4}$",
          "D. $\\dfrac{7}{8}$",
          "E. $\\dfrac{5}{6}$"
        ],
        "answer": "D",
        "explanation": "Gunakan **aturan komplemen**: total ruang sampel $3$ koin adalah $2^3 = 8$, dan peluang semua muncul angka (tidak ada gambar sama sekali) adalah $\\frac{1}{8}$. Maka peluang muncul paling sedikit satu gambar adalah $1 - \\frac{1}{8} = \\frac{7}{8}$."
      },
      {
        "pattern": "Frekuensi Harapan",
        "question": "Sebuah dadu bermata enam dilempar sebanyak $180$ kali. Berapa frekuensi harapan munculnya mata dadu faktor dari $6$?",
        "options": [
          "A. $60\\text{ kali}$",
          "B. $90\\text{ kali}$",
          "C. $120\\text{ kali}$",
          "D. $135\\text{ kali}$",
          "E. $150\\text{ kali}$"
        ],
        "answer": "C",
        "explanation": "Mata dadu faktor dari $6$ ada $4$ angka ($1, 2, 3, 6$), sehingga $P(A) = \\frac{4}{6} = \\frac{2}{3}$. **Frekuensi harapan** $F_h = \\frac{2}{3} \\times 180 = 120\\text{ kali}$."
      }
    ],
    "10": [
      {
        "pattern": "Peluang Pengambilan Sekaligus",
        "question": "Dalam sebuah kotak terdapat $6$ bola hijau dan $4$ bola kuning. Jika diambil $3$ bola sekaligus secara acak, berapa peluang terambilnya $2$ bola hijau dan $1$ bola kuning?",
        "options": [
          "A. $\\dfrac{1}{4}$",
          "B. $\\dfrac{2}{5}$",
          "C. $\\dfrac{1}{2}$",
          "D. $\\dfrac{3}{5}$",
          "E. $\\dfrac{3}{4}$"
        ],
        "answer": "C",
        "explanation": "Total ruang sampel $n(S) = C(10, 3) = \\frac{10 \\times 9 \\times 8}{6} = 120$. Banyak kejadian $2$ hijau dan $1$ kuning adalah $n(A) = C(6, 2) \\times C(4, 1) = 15 \\times 4 = 60$. Maka peluangnya $P(A) = \\frac{60}{120} = \\frac{1}{2}$."
      },
      {
        "pattern": "Peluang Tanpa Pengembalian",
        "question": "Sebuah kotak berisi $4$ bola putih dan $6$ bola hitam. Diambil $2$ bola satu per satu tanpa pengembalian. Berapa peluang terambilnya bola pertama putih dan bola kedua hitam?",
        "options": [
          "A. $\\dfrac{2}{15}$",
          "B. $\\dfrac{6}{25}$",
          "C. $\\dfrac{4}{15}$",
          "D. $\\dfrac{3}{10}$",
          "E. $\\dfrac{1}{3}$"
        ],
        "answer": "C",
        "explanation": "Peluang bola pertama putih adalah $\\frac{4}{10}$. Karena **tanpa pengembalian**, tersisa $9$ bola dengan $6$ bola hitam, sehingga peluang bola kedua hitam adalah $\\frac{6}{9}$. Peluang gabungannya $= \\frac{4}{10} \\times \\frac{6}{9} = \\frac{24}{90} = \\frac{4}{15}$."
      }
    ],
    "11": [
      {
        "pattern": "Diskon Ganda",
        "question": "Sebuah jaket mendapat diskon bertingkat $30\\%$ lalu diskon tambahan $10\\%$. Berapa persen total diskon tunggal yang setara dengan diskon tersebut?",
        "options": [
          "A. $33\\%$",
          "B. $35\\%$",
          "C. $37\\%$",
          "D. $40\\%$",
          "E. $43\\%$"
        ],
        "answer": "C",
        "explanation": "Gunakan rumus **diskon ganda**: $D_{\\text{total}} = 30 + 10 - \\frac{30 \\times 10}{100} = 40 - 3 = 37\\%$."
      },
      {
        "pattern": "Mencari Harga Beli dari Untung",
        "question": "Sebuah laptop dijual seharga $\\text{Rp}6.600.000$ dengan keuntungan $10\\%$ dari harga beli. Berapakah harga beli laptop tersebut?",
        "options": [
          "A. $\\text{Rp}5.940.000$",
          "B. $\\text{Rp}6.000.000$",
          "C. $\\text{Rp}6.100.000$",
          "D. $\\text{Rp}6.200.000$",
          "E. $\\text{Rp}6.300.000$"
        ],
        "answer": "B",
        "explanation": "Gunakan rumus harga beli saat untung: $H_B = \\frac{100}{100 + 10} \\times 6.600.000 = \\frac{10}{11} \\times 6.600.000 = \\text{Rp}6.000.000$."
      }
    ],
    "12": [
      {
        "pattern": "Bruto, Netto, dan Tara",
        "question": "Sekarung beras memiliki bruto $40\\text{ kg}$ dan tara $2{,}5\\%$. Berapa kilogram berat bersih (netto) beras tersebut?",
        "options": [
          "A. $37{,}5\\text{ kg}$",
          "B. $38{,}0\\text{ kg}$",
          "C. $39{,}0\\text{ kg}$",
          "D. $39{,}5\\text{ kg}$",
          "E. $41{,}0\\text{ kg}$"
        ],
        "answer": "C",
        "explanation": "Hitung berat bersih dari bruto: $\\text{Netto} = (100\\% - 2{,}5\\%) \\times 40 = 97{,}5\\% \\times 40 = 39{,}0\\text{ kg}$."
      },
      {
        "pattern": "Bunga Tunggal Bank",
        "question": "Modal $\\text{Rp}12.000.000$ disimpan di bank dengan bunga tunggal $7\\%$ per tahun. Berapa rupiah bunga yang diperoleh setelah $6$ bulan?",
        "options": [
          "A. $\\text{Rp}350.000$",
          "B. $\\text{Rp}400.000$",
          "C. $\\text{Rp}420.000$",
          "D. $\\text{Rp}480.000$",
          "E. $\\text{Rp}840.000$"
        ],
        "answer": "C",
        "explanation": "Hitung bunga selama $6$ bulan: $I = 12.000.000 \\times 7\\% \\times \\frac{6}{12} = 12.000.000 \\times 3{,}5\\% = \\text{Rp}420.000$."
      }
    ],
    "13": [
      {
        "pattern": "Pembagian Tim Tanpa Nama",
        "question": "Sebanyak $6$ orang akan dibagi menjadi $2$ kelompok belajar yang masing-masing beranggotakan $3$ orang tanpa nama kelompok. Berapa banyak cara pembagian kelompok tersebut?",
        "options": [
          "A. $6\\text{ cara}$",
          "B. $10\\text{ cara}$",
          "C. $15\\text{ cara}$",
          "D. $20\\text{ cara}$",
          "E. $40\\text{ cara}$"
        ],
        "answer": "B",
        "explanation": "Karena kedua kelompok berukuran sama dan **tidak bernama**, bagi hasil perkalian kombinasi dengan $2!$: $\\frac{C(6, 3) \\times C(3, 3)}{2!} = \\frac{20 \\times 1}{2} = 10\\text{ cara}$."
      },
      {
        "pattern": "Anti-Jebakan Permutasi vs Kombinasi",
        "question": "Dari $9$ anggota divisi, akan dipilih $4$ orang untuk menjadi panitia acara tanpa pembagian jabatan. Berapa banyak cara pemilihan panitia tersebut?",
        "options": [
          "A. $36\\text{ cara}$",
          "B. $84\\text{ cara}$",
          "C. $126\\text{ cara}$",
          "D. $252\\text{ cara}$",
          "E. $3.024\\text{ cara}$"
        ],
        "answer": "C",
        "explanation": "Karena pemilihan panitia tanpa jabatan **mengabaikan urutan**, gunakan **kombinasi** (bukan permutasi $3.024$): $C(9, 4) = \\frac{9 \\times 8 \\times 7 \\times 6}{4 \\times 3 \\times 2 \\times 1} = 126\\text{ cara}$."
      }
    ]
  },
  "TIU-F01": {
    "0": [
      {
        "pattern": "Analogi Perubahan Warna & Pergeseran Posisi",
        "question": "Amati perubahan bentuk dan posisi elemen dari gambar pertama ke gambar kedua, lalu tentukan pasangan yang tepat untuk gambar ketiga:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='16' y='16' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='24' cy='24' r='4' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='90' y='16' width='40' height='40' fill='#111' stroke='#111' stroke-width='2'/><circle cx='122' cy='24' r='4' fill='#fff'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><circle cx='198' cy='36' r='20' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='190,23 186,30 194,30' fill='#111'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><polygon points='24,19 20,26 28,26' fill='#fff'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='40,19 36,26 44,26' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><polygon points='40,19 36,26 44,26' fill='#fff'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><polygon points='40,38 36,45 44,45' fill='#fff'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='40,19 36,26 44,26' fill='#fff'/></svg>"
        ],
        "answer": "C",
        "explanation": "Dari gambar pertama ke kedua terjadi dua perubahan serentak: **warna bangun bertukar** (bangun luar putih menjadi hitam, elemen dalam hitam menjadi putih) dan **elemen dalam bergeser** dari kiri atas ke kanan atas. Menerapkan aturan yang sama pada lingkaran putih dengan segitiga hitam di kiri atas menghasilkan lingkaran hitam dengan segitiga putih di kanan atas."
      },
      {
        "pattern": "Analogi Arah Panah & Jumlah Garis",
        "question": "Perhatikan arah panah dan jumlah garis melintang pada pasangan pertama, lalu tentukan lanjutan analogi pada kotak bertanda tanya:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><line x1='36' y1='52' x2='36' y2='20' stroke='#111' stroke-width='2.5'/><polygon points='36,16 30,25 42,25' fill='#111'/><line x1='28' y1='38' x2='44' y2='38' stroke='#111' stroke-width='2'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><line x1='94' y1='36' x2='126' y2='36' stroke='#111' stroke-width='2.5'/><polygon points='130,36 121,30 121,42' fill='#111'/><line x1='105' y1='28' x2='105' y2='44' stroke='#111' stroke-width='2'/><line x1='112' y1='28' x2='112' y2='44' stroke='#111' stroke-width='2'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><line x1='198' y1='20' x2='198' y2='52' stroke='#111' stroke-width='2.5'/><polygon points='198,56 192,47 204,47' fill='#111'/><line x1='190' y1='31' x2='206' y2='31' stroke='#111' stroke-width='2'/><line x1='190' y1='38' x2='206' y2='38' stroke='#111' stroke-width='2'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='48' y1='32' x2='16' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='12,32 21,26 21,38' fill='#111'/><line x1='30' y1='24' x2='30' y2='40' stroke='#111' stroke-width='2'/><line x1='37' y1='24' x2='37' y2='40' stroke='#111' stroke-width='2'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='48' y1='32' x2='16' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='12,32 21,26 21,38' fill='#111'/><line x1='27' y1='24' x2='27' y2='40' stroke='#111' stroke-width='2'/><line x1='33' y1='24' x2='33' y2='40' stroke='#111' stroke-width='2'/><line x1='39' y1='24' x2='39' y2='40' stroke='#111' stroke-width='2'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='16' y1='32' x2='48' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='52,32 43,26 43,38' fill='#111'/><line x1='27' y1='24' x2='27' y2='40' stroke='#111' stroke-width='2'/><line x1='33' y1='24' x2='33' y2='40' stroke='#111' stroke-width='2'/><line x1='39' y1='24' x2='39' y2='40' stroke='#111' stroke-width='2'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='48' x2='32' y2='16' stroke='#111' stroke-width='2.5'/><polygon points='32,12 26,21 38,21' fill='#111'/><line x1='24' y1='27' x2='40' y2='27' stroke='#111' stroke-width='2'/><line x1='24' y1='33' x2='40' y2='33' stroke='#111' stroke-width='2'/><line x1='24' y1='39' x2='40' y2='39' stroke='#111' stroke-width='2'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='48' y1='32' x2='16' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='12,32 21,26 21,38' fill='#111'/><line x1='33' y1='24' x2='33' y2='40' stroke='#111' stroke-width='2'/></svg>"
        ],
        "answer": "B",
        "explanation": "Panah berputar **$90^\\circ$ searah jarum jam** (dari atas menjadi kanan) dan jumlah garis melintang **bertambah $1$** (dari $1$ menjadi $2$). Jika panah ketiga menghadap bawah dengan $2$ garis diputar $90^\\circ$ searah jarum jam, arahnya menjadi menghadap **kiri** dengan **$3$ garis** melintang."
      }
    ],
    "1": [
      {
        "pattern": "Membaca Notasi A : B :: C : ?",
        "question": "Kunci perubahan warna paling mencolok dan posisi titik pada pasangan pertama untuk menemukan pasangan gambar ketiga:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='36,15 54,29 48,53 24,53 18,29' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='36' cy='25' r='3.5' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='110,15 128,29 122,53 98,53 92,29' fill='#111' stroke='#111' stroke-width='2'/><circle cx='110' cy='45' r='3.5' fill='#fff'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='198,15 178,53 218,53' fill='#fff' stroke='#111' stroke-width='2'/><rect x='194' y='25' width='8' height='8' fill='#111'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 12,49 52,49' fill='#fff' stroke='#111' stroke-width='2'/><rect x='28' y='37' width='8' height='8' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 12,49 52,49' fill='#111' stroke='#111' stroke-width='2'/><rect x='28' y='21' width='8' height='8' fill='#fff'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 12,49 52,49' fill='#111' stroke='#111' stroke-width='2'/><rect x='28' y='37' width='8' height='8' fill='#fff'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 12,49 52,49' fill='#fff' stroke='#111' stroke-width='2'/><rect x='28' y='37' width='8' height='8' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='14' y='14' width='36' height='36' fill='#111' stroke='#111' stroke-width='2'/><rect x='28' y='37' width='8' height='8' fill='#fff'/></svg>"
        ],
        "answer": "C",
        "explanation": "Mengisolasi atribut paling kontras langsung memangkas opsi salah: bangun luar **berubah dari putih menjadi hitam** (coret A dan D) dan elemen kecil di dalamnya **berpindah dari puncak atas ke bagian bawah** berwarna putih (coret B dan E). Jawaban yang memenuhi kedua syarat adalah **segitiga hitam dengan kotak putih di bawah**."
      }
    ],
    "2": [
      {
        "pattern": "Rotasi Sudut 90 Derajat CW",
        "question": "Tentukan hasil perputaran garis siku pada gambar ketiga yang mengikuti sudut rotasi pasangan pertama:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polyline points='36,50 36,22 48,22' fill='none' stroke='#111' stroke-width='3'/><circle cx='36' cy='50' r='3' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polyline points='96,36 124,36 124,48' fill='none' stroke='#111' stroke-width='3'/><circle cx='96' cy='36' r='3' fill='#111'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polyline points='198,22 198,50 186,50' fill='none' stroke='#111' stroke-width='3'/><circle cx='198' cy='22' r='3' fill='#111'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='18,32 46,32 46,20' fill='none' stroke='#111' stroke-width='3'/><circle cx='18' cy='32' r='3' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='46,32 18,32 18,44' fill='none' stroke='#111' stroke-width='3'/><circle cx='46' cy='32' r='3' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='46,32 18,32 18,20' fill='none' stroke='#111' stroke-width='3'/><circle cx='46' cy='32' r='3' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='32,46 32,18 44,18' fill='none' stroke='#111' stroke-width='3'/><circle cx='32' cy='46' r='3' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='18,32 46,32 46,44' fill='none' stroke='#111' stroke-width='3'/><circle cx='18' cy='32' r='3' fill='#111'/></svg>"
        ],
        "answer": "C",
        "explanation": "Garis siku pada gambar pertama menghadap ke atas lalu diputar **$90^\\circ$ searah jarum jam (CW)** sehingga menghadap ke kanan. Pada gambar ketiga, garis siku menghadap ke bawah dengan ujung belokan ke kiri; jika diputar **$90^\\circ$ CW**, garis menghadap ke **kiri** dengan ujung belokan mengarah ke **atas**."
      },
      {
        "pattern": "Rotasi Sudut 180 Derajat",
        "question": "Pastikan perbedaan antara rotasi $180^\\circ$ dan pencerminan pada pasangan pertama untuk melengkapi pasangan ketiga:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><line x1='28' y1='18' x2='28' y2='54' stroke='#111' stroke-width='3'/><polygon points='28,18 46,26 28,34' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><line x1='118' y1='18' x2='118' y2='54' stroke='#111' stroke-width='3'/><polygon points='118,54 100,46 118,38' fill='#111'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polyline points='190,18 190,54 208,54' fill='none' stroke='#111' stroke-width='3'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='40,14 40,50 22,50' fill='none' stroke='#111' stroke-width='3'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='24,50 24,14 42,14' fill='none' stroke='#111' stroke-width='3'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='40,50 40,14 22,14' fill='none' stroke='#111' stroke-width='3'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='24,14 24,50 42,50' fill='none' stroke='#111' stroke-width='3'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='14,24 50,24 50,42' fill='none' stroke='#111' stroke-width='3'/></svg>"
        ],
        "answer": "C",
        "explanation": "Bendera di kiri atas berpindah ke **kanan bawah** menghadap ke kiri; ini adalah **rotasi $180^\\circ$** (bukan refleksi horizontal A maupun vertikal B). Jika huruf **L** dengan kaki bawah di kanan diputar **$180^\\circ$**, batang vertikalnya pindah ke **kanan** dan kakinya berada di **atas menghadap ke kiri**."
      }
    ],
    "3": [
      {
        "pattern": "Refleksi Mendatar (Kiri-Kanan)",
        "question": "Amati pencerminan horizontal dari gambar pertama ke gambar kedua, lalu temukan bayangan cermin yang tepat untuk gambar ketiga:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><path d='M 36 20 A 16 16 0 0 0 36 52 Z' fill='#111'/><rect x='42' y='31' width='10' height='10' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='92' y='31' width='10' height='10' fill='#fff' stroke='#111' stroke-width='1.5'/><path d='M 110 20 A 16 16 0 0 1 110 52 Z' fill='#111'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='198,20 182,36 198,52' fill='#111'/><circle cx='209' cy='36' r='5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='21' cy='32' r='5' fill='#fff' stroke='#111' stroke-width='1.5'/><polygon points='46,16 30,32 46,48' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,16 48,32 32,48' fill='#111'/><circle cx='21' cy='32' r='5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='21' cy='32' r='5' fill='#fff' stroke='#111' stroke-width='1.5'/><polygon points='32,16 48,32 32,48' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='21' r='5' fill='#fff' stroke='#111' stroke-width='1.5'/><polygon points='16,32 32,48 48,32' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='16,32 32,16 48,32' fill='#111'/><circle cx='32' cy='43' r='5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Hubungan gambar pertama ke kedua merupakan **refleksi kiri-kanan**: setengah lingkaran di kiri pindah menghadap ke kanan, sedangkan kotak kecil di kanan pindah ke kiri. Pada gambar ketiga, segitiga hitam yang menghadap ke kiri dicerminkan menjadi **menghadap ke kanan**, sementara lingkaran putih pindah ke sisi **kiri**."
      },
      {
        "pattern": "Refleksi pada Bangun Asimetris",
        "question": "Bedakan hasil pencerminan dan perputaran pada bentuk asimetris berikut untuk melengkapi bagian bertanda tanya:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><line x1='28' y1='18' x2='28' y2='54' stroke='#111' stroke-width='3'/><path d='M 28 18 L 38 18 A 9 9 0 0 1 38 36 L 28 36 Z' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><line x1='118' y1='18' x2='118' y2='54' stroke='#111' stroke-width='3'/><path d='M 118 18 L 108 18 A 9 9 0 0 0 108 36 L 118 36 Z' fill='#111'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><line x1='190' y1='18' x2='190' y2='54' stroke='#111' stroke-width='3'/><path d='M 190 36 L 200 36 A 9 9 0 0 1 200 54 L 190 54 Z' fill='#111'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='40' y1='14' x2='40' y2='50' stroke='#111' stroke-width='3'/><path d='M 40 14 L 30 14 A 9 9 0 0 0 30 32 L 40 32 Z' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='40' y1='14' x2='40' y2='50' stroke='#111' stroke-width='3'/><path d='M 40 32 L 30 32 A 9 9 0 0 0 30 50 L 40 50 Z' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='24' y1='14' x2='24' y2='50' stroke='#111' stroke-width='3'/><path d='M 24 14 L 34 14 A 9 9 0 0 1 34 32 L 24 32 Z' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='24' y1='14' x2='24' y2='50' stroke='#111' stroke-width='3'/><path d='M 24 32 L 34 32 A 9 9 0 0 1 34 50 L 24 50 Z' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='24' y1='14' x2='24' y2='50' stroke='#111' stroke-width='3'/><path d='M 24 32 L 14 32 A 9 9 0 0 0 14 50 L 24 50 Z' fill='#111'/></svg>"
        ],
        "answer": "B",
        "explanation": "Hubungan gambar pertama ke kedua merupakan **pencerminan mendatar (kiri bertukar dengan kanan)**: batang vertikal pindah dari kiri ke kanan, sementara lengkungan tetap di bagian atas. Pada gambar ketiga yang berbentuk huruf **b**, hasil pencerminan horizontalnya mempertahankan lengkungan di bagian **bawah** dengan batang di sisi **kanan** (menyerupai huruf **d**), bukan berpindah ke atas seperti rotasi $180^\\circ$."
      }
    ],
    "4": [
      {
        "pattern": "Jumlah Sisi & Jumlah Titik (2 Unsur)",
        "question": "Hitung selisih sisi bangun luar dan jumlah titik hitam di dalamnya pada pasangan pertama, lalu lengkapi bagian bertanda tanya:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='36,15 16,53 56,53' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='36' cy='31' r='2.5' fill='#111'/><circle cx='31' cy='40' r='2.5' fill='#111'/><circle cx='41' cy='40' r='2.5' fill='#111'/><circle cx='36' cy='47' r='2.5' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='91' y='17' width='38' height='38' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='110' cy='29' r='2.5' fill='#111'/><circle cx='104' cy='41' r='2.5' fill='#111'/><circle cx='116' cy='41' r='2.5' fill='#111'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='198,15 218,30 210,54 186,54 178,30' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='198' cy='30' r='2.5' fill='#111'/><circle cx='192' cy='42' r='2.5' fill='#111'/><circle cx='204' cy='42' r='2.5' fill='#111'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 50,22 50,42 32,52 14,42 14,22' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='27' cy='27' r='2.5' fill='#111'/><circle cx='37' cy='27' r='2.5' fill='#111'/><circle cx='27' cy='37' r='2.5' fill='#111'/><circle cx='37' cy='37' r='2.5' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 50,22 50,42 32,52 14,42 14,22' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='25' r='2.5' fill='#111'/><circle cx='26' cy='37' r='2.5' fill='#111'/><circle cx='38' cy='37' r='2.5' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,13 52,28 44,52 20,52 12,28' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='27' cy='33' r='2.5' fill='#111'/><circle cx='37' cy='33' r='2.5' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 50,22 50,42 32,52 14,42 14,22' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='27' cy='32' r='2.5' fill='#111'/><circle cx='37' cy='32' r='2.5' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='14' y='14' width='36' height='36' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='27' cy='32' r='2.5' fill='#111'/><circle cx='37' cy='32' r='2.5' fill='#111'/></svg>"
        ],
        "answer": "D",
        "explanation": "Jumlah sisi poligon **bertambah $1$** (dari segitiga $3$ sisi menjadi persegi $4$ sisi), sedangkan jumlah titik hitam **berkurang $1$** (dari $4$ titik menjadi $3$ titik). Maka segilima ($5$ sisi) dengan $3$ titik berubah menjadi **segienam ($6$ sisi)** dengan **$2$ titik** hitam."
      },
      {
        "pattern": "Progresi Jumlah Sisi & Titik (3 Unsur)",
        "question": "Hitung secara terpisah jumlah sisi bangun, titik hitam di dalam, dan titik putih di luar untuk menentukan gambar keempat:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='36,18 18,50 54,50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='36' cy='38' r='2.5' fill='#111'/><circle cx='18' cy='18' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='54' cy='18' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='36' cy='58' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='93' y='19' width='34' height='34' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='105' cy='36' r='2.5' fill='#111'/><circle cx='115' cy='36' r='2.5' fill='#111'/><circle cx='91' cy='13' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='129' cy='13' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='181' y='19' width='34' height='34' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='193' cy='36' r='2.5' fill='#111'/><circle cx='203' cy='36' r='2.5' fill='#111'/><circle cx='179' cy='13' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='217' cy='13' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='198' cy='59' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,14 50,27 43,49 21,49 14,27' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='27' cy='34' r='2.5' fill='#111'/><circle cx='37' cy='34' r='2.5' fill='#111'/><circle cx='14' cy='12' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='50' cy='12' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,14 50,27 43,49 21,49 14,27' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='28' r='2.5' fill='#111'/><circle cx='26' cy='39' r='2.5' fill='#111'/><circle cx='38' cy='39' r='2.5' fill='#111'/><circle cx='14' cy='12' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='50' cy='12' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='32' cy='56' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,14 50,27 43,49 21,49 14,27' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='28' r='2.5' fill='#111'/><circle cx='26' cy='39' r='2.5' fill='#111'/><circle cx='38' cy='39' r='2.5' fill='#111'/><circle cx='14' cy='12' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='50' cy='12' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,13 48,22 48,42 32,51 16,42 16,22' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='27' r='2.5' fill='#111'/><circle cx='26' cy='38' r='2.5' fill='#111'/><circle cx='38' cy='38' r='2.5' fill='#111'/><circle cx='14' cy='12' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='50' cy='12' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='15' y='15' width='34' height='34' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='27' r='2.5' fill='#111'/><circle cx='26' cy='38' r='2.5' fill='#111'/><circle cx='38' cy='38' r='2.5' fill='#111'/><circle cx='14' cy='12' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='50' cy='12' r='2.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Dari gambar pertama ke kedua: sisi poligon **bertambah $1$** ($3 \\to 4$), titik hitam di dalam **bertambah $1$** ($1 \\to 2$), dan titik putih di luar **berkurang $1$** ($3 \\to 2$). Terapkan ke gambar ketiga ($4$ sisi, $2$ titik hitam, $3$ titik putih), sehingga hasilnya adalah **segilima ($5$ sisi)** dengan **$3$ titik hitam** di dalam dan **$2$ titik putih** di luar."
      }
    ],
    "5": [
      {
        "pattern": "Inversi Warna Penuh",
        "question": "Amati pertukaran warna hitam dan putih pada pasangan pertama, lalu tentukan gambar yang melengkapi analogi berikut:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='36,14 58,36 36,58 14,36' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='36' cy='36' r='8' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='110,14 132,36 110,58 88,36' fill='#111' stroke='#111' stroke-width='2'/><circle cx='110' cy='36' r='8' fill='#fff'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='198,15 217,26 217,46 198,57 179,46 179,26' fill='#fff' stroke='#111' stroke-width='2'/><rect x='191' y='29' width='14' height='14' fill='#111'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 51,22 51,42 32,53 13,42 13,22' fill='#fff' stroke='#111' stroke-width='2'/><rect x='25' y='25' width='14' height='14' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 51,22 51,42 32,53 13,42 13,22' fill='#111' stroke='#111' stroke-width='2'/><rect x='25' y='25' width='14' height='14' fill='#888'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 51,22 51,42 32,53 13,42 13,22' fill='#fff' stroke='#111' stroke-width='2'/><rect x='25' y='25' width='14' height='14' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 51,22 51,42 32,53 13,42 13,22' fill='#111' stroke='#111' stroke-width='2'/><rect x='25' y='25' width='14' height='14' fill='#fff'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='13' y='13' width='38' height='38' fill='#111' stroke='#111' stroke-width='2'/><polygon points='32,23 40,28 40,36 32,41 24,36 24,28' fill='#fff'/></svg>"
        ],
        "answer": "D",
        "explanation": "Bangun luar yang semula **putih berubah menjadi hitam**, sedangkan bangun kecil di dalamnya yang semula **hitam berubah menjadi putih** tanpa mengubah bentuk maupun posisinya. Dengan demikian, segienam luar menjadi **hitam** dan persegi kecil di dalamnya menjadi **putih**."
      },
      {
        "pattern": "Inversi Warna Selektif (Elemen Abu-abu Tetap)",
        "question": "Perhatikan bagian mana yang bertukar warna dan bagian mana yang tetap pada pasangan pertama, lalu tentukan pasangan gambar ketiga:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><path d='M 36 16 A 20 20 0 0 0 36 56 Z' fill='#111'/><path d='M 36 16 A 20 20 0 0 1 36 56 Z' fill='#fff'/><circle cx='36' cy='36' r='20' fill='none' stroke='#111' stroke-width='2'/><rect x='30' y='30' width='12' height='12' fill='#888' stroke='#111' stroke-width='1.5'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><path d='M 110 16 A 20 20 0 0 0 110 56 Z' fill='#fff'/><path d='M 110 16 A 20 20 0 0 1 110 56 Z' fill='#111'/><circle cx='110' cy='36' r='20' fill='none' stroke='#111' stroke-width='2'/><rect x='104' y='30' width='12' height='12' fill='#888' stroke='#111' stroke-width='1.5'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='178' y='16' width='40' height='20' fill='#111'/><rect x='178' y='36' width='40' height='20' fill='#fff'/><rect x='178' y='16' width='40' height='40' fill='none' stroke='#111' stroke-width='2'/><circle cx='198' cy='36' r='6' fill='#888' stroke='#111' stroke-width='1.5'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='20' fill='#111'/><rect x='12' y='32' width='40' height='20' fill='#fff'/><rect x='12' y='12' width='40' height='40' fill='none' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='6' fill='#888' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='20' fill='#fff'/><rect x='12' y='32' width='40' height='20' fill='#111'/><rect x='12' y='12' width='40' height='40' fill='none' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='6' fill='#111' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='20' fill='#fff'/><rect x='12' y='32' width='40' height='20' fill='#111'/><rect x='12' y='12' width='40' height='40' fill='none' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='6' fill='#888' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='20' height='40' fill='#fff'/><rect x='32' y='12' width='20' height='40' fill='#111'/><rect x='12' y='12' width='40' height='40' fill='none' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='6' fill='#888' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='20' fill='#888'/><rect x='12' y='32' width='40' height='20' fill='#111'/><rect x='12' y='12' width='40' height='40' fill='none' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='6' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Dua belahan utama bangun luar **saling bertukar warna hitam dan putih**, sedangkan elemen abu-abu di tengah **tetap tidak berubah**. Pada persegi ketiga, bagian atas yang hitam menjadi **putih**, bagian bawah yang putih menjadi **hitam**, dan lingkaran abu-abu di tengah tetap **abu-abu**."
      }
    ],
    "6": [
      {
        "pattern": "Pertukaran Lapisan (In-Out) dengan Warna",
        "question": "Perhatikan pertukaran ukuran dan posisi antara bangun luar dan bangun dalam berikut, lalu tentukan pasangan gambar ketiga:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><circle cx='36' cy='36' r='20' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='36,27 27,42 45,42' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='110,14 88,52 132,52' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='110' cy='40' r='7' fill='#111'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='178' y='16' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='198,27 207,36 198,45 189,36' fill='#111'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='32,23 41,32 32,41 23,32' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,10 54,32 32,54 10,32' fill='#111' stroke='#111' stroke-width='2'/><rect x='25' y='25' width='14' height='14' fill='#fff'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,10 54,32 32,54 10,32' fill='#fff' stroke='#111' stroke-width='2'/><rect x='25' y='25' width='14' height='14' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><rect x='25' y='25' width='14' height='14' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,10 54,32 32,54 10,32' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='7' fill='#111'/></svg>"
        ],
        "answer": "C",
        "explanation": "Bangun terdalam **membesar menjadi bingkai luar** berwarna putih, sedangkan bangun terluar **mengecil masuk ke dalam** berwarna hitam. Jadi pada gambar ketiga, belah ketupat kecil membesar menjadi **belah ketupat luar putih** dan persegi luar mengecil menjadi **persegi dalam hitam**."
      },
      {
        "pattern": "Pertukaran Lapisan Murni (Orientasi Tetap)",
        "question": "Amati pertukaran lapisan dalam dan luar tanpa mengubah arah hadap bangun berikut:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='16' y='16' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='36,26 26,43 46,43' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='110,14 88,52 132,52' fill='#fff' stroke='#111' stroke-width='2'/><rect x='103' y='34' width='14' height='14' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><circle cx='198' cy='36' r='20' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='198,25 208,33 204,45 192,45 188,33' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='32,21 42,29 38,41 26,41 22,29' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,52 52,37 44,14 20,14 12,37' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='7' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 52,27 44,50 20,50 12,27' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='33' r='7' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 52,27 44,50 20,50 12,27' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='32,26 26,38 38,38' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 12,50 52,50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='37' r='7' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Bangun bagian dalam **berpindah menjadi bangun pembungkus luar** dengan arah hadap ke atas yang tetap sama, sedangkan bangun luar mengecil masuk ke dalam. Maka segilima di dalam lingkaran membesar menjadi **segilima tegak di luar** dengan **lingkaran kecil di dalamnya**."
      }
    ],
    "7": [
      {
        "pattern": "Translasi Sudut pada Analogi",
        "question": "Lacak perpindahan titik hitam dan titik putih di sudut-sudut kotak pada pasangan pertama, lalu tentukan posisi berikutnya:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='16' y='16' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='23' cy='23' r='3.5' fill='#111'/><circle cx='49' cy='49' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='90' y='16' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='123' cy='23' r='3.5' fill='#111'/><circle cx='97' cy='49' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='178' y='16' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='211' cy='23' r='3.5' fill='#111'/><circle cx='185' cy='49' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='19' cy='19' r='3.5' fill='#111'/><circle cx='45' cy='45' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='45' cy='45' r='3.5' fill='#111'/><circle cx='19' cy='19' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='19' cy='45' r='3.5' fill='#111'/><circle cx='45' cy='19' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='45' cy='45' r='3.5' fill='#111'/><circle cx='45' cy='19' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='19' cy='19' r='3.5' fill='#111'/><circle cx='45' cy='19' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "B",
        "explanation": "Kedua titik bergeser **satu sudut searah jarum jam (CW)** mengelilingi tepi persegi. Titik hitam di sudut kanan atas berpindah ke sudut **kanan bawah**, sedangkan titik putih di sudut kiri bawah berpindah ke sudut **kiri atas**."
      },
      {
        "pattern": "Translasi Sudut pada Serial Gambar",
        "question": "Lacak pergerakan titik sudut dan perputaran garis tengah pada tiga kotak berurutan berikut untuk menentukan kotak keempat:\n\n<svg viewBox='0 0 280 72' width='280' height='72'><rect x='0' y='0' width='280' height='72' fill='#fff'/><rect x='10' y='11' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='18' cy='19' r='3.5' fill='#111'/><line x1='35' y1='22' x2='35' y2='50' stroke='#111' stroke-width='2.5'/><rect x='80' y='11' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='122' cy='19' r='3.5' fill='#111'/><line x1='95' y1='46' x2='115' y2='26' stroke='#111' stroke-width='2.5'/><rect x='150' y='11' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='192' cy='53' r='3.5' fill='#111'/><line x1='161' y1='36' x2='189' y2='36' stroke='#111' stroke-width='2.5'/><rect x='220' y='11' width='50' height='50' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='245' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='7' y='7' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='15' cy='49' r='3.5' fill='#111'/><line x1='22' y1='42' x2='42' y2='22' stroke='#111' stroke-width='2.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='7' y='7' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='15' cy='49' r='3.5' fill='#111'/><line x1='22' y1='22' x2='42' y2='42' stroke='#111' stroke-width='2.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='7' y='7' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='15' cy='15' r='3.5' fill='#111'/><line x1='22' y1='22' x2='42' y2='42' stroke='#111' stroke-width='2.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='7' y='7' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='49' cy='49' r='3.5' fill='#111'/><line x1='32' y1='18' x2='32' y2='46' stroke='#111' stroke-width='2.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='7' y='7' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='15' cy='49' r='3.5' fill='#111'/><line x1='18' y1='32' x2='46' y2='32' stroke='#111' stroke-width='2.5'/></svg>"
        ],
        "answer": "B",
        "explanation": "Lacak dua elemen secara terpisah: (1) **titik hitam** melompat satu sudut searah jarum jam: kiri atas $\\to$ kanan atas $\\to$ kanan bawah $\\to$ **kiri bawah**; (2) **garis tengah** berputar **$45^\\circ$ searah jarum jam** tiap langkah: tegak ($0^\\circ$) $\\to$ miring kanan ($45^\\circ$) $\\to$ mendatar ($90^\\circ$) $\\to$ **miring kiri ($135^\\circ$)**."
      }
    ],
    "8": [
      {
        "pattern": "Ketidaksamaan (4 Rotasi vs 1 Refleksi)",
        "question": "Empat gambar berikut merupakan hasil rotasi dari bangun yang sama, sedangkan satu gambar merupakan hasil pencerminan. Manakah gambar yang berbeda sendiri?",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='50' x2='32' y2='16' stroke='#111' stroke-width='2.5'/><polygon points='32,12 26,21 38,21' fill='#111'/><circle cx='20' cy='33' r='4' fill='#111'/><line x1='40' y1='29' x2='48' y2='37' stroke='#111' stroke-width='2'/><line x1='48' y1='29' x2='40' y2='37' stroke='#111' stroke-width='2'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='14' y1='32' x2='48' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='52,32 43,26 43,38' fill='#111'/><circle cx='31' cy='20' r='4' fill='#111'/><line x1='27' y1='40' x2='35' y2='48' stroke='#111' stroke-width='2'/><line x1='35' y1='40' x2='27' y2='48' stroke='#111' stroke-width='2'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='50' x2='32' y2='16' stroke='#111' stroke-width='2.5'/><polygon points='32,12 26,21 38,21' fill='#111'/><circle cx='44' cy='33' r='4' fill='#111'/><line x1='16' y1='29' x2='24' y2='37' stroke='#111' stroke-width='2'/><line x1='24' y1='29' x2='16' y2='37' stroke='#111' stroke-width='2'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='14' x2='32' y2='48' stroke='#111' stroke-width='2.5'/><polygon points='32,52 26,43 38,43' fill='#111'/><circle cx='44' cy='31' r='4' fill='#111'/><line x1='16' y1='27' x2='24' y2='35' stroke='#111' stroke-width='2'/><line x1='24' y1='27' x2='16' y2='35' stroke='#111' stroke-width='2'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='50' y1='32' x2='16' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='12,32 21,26 21,38' fill='#111'/><circle cx='33' cy='44' r='4' fill='#111'/><line x1='29' y1='16' x2='37' y2='24' stroke='#111' stroke-width='2'/><line x1='37' y1='16' x2='29' y2='24' stroke='#111' stroke-width='2'/></svg>"
        ],
        "answer": "C",
        "explanation": "Gunakan metode **berjalan searah jarum jam** mulai dari ujung kepala panah pada gambar A, B, D, dan E: urutannya selalu **kepala panah $\\to$ tanda silang $\\to$ ekor panah $\\to$ titik hitam**. Pada **gambar C**, urutan searah jarum jamnya terbalik menjadi **kepala panah $\\to$ titik hitam $\\to$ ekor panah $\\to$ tanda silang** karena merupakan hasil **refleksi (pencerminan)**."
      }
    ],
    "9": [
      {
        "pattern": "Transformasi Komposit (Rotasi 90 + Inversi)",
        "question": "Gabungkan dua perubahan sekaligus (rotasi dan warna) dari pasangan pertama untuk menentukan hasil gambar ketiga:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='36,15 49,33 41,33 41,55 31,55 31,33 23,33' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='131,36 113,23 113,31 91,31 91,41 113,41 113,49' fill='#111' stroke='#111' stroke-width='2'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='177,36 195,23 195,31 217,31 217,41 195,41 195,49' fill='#111' stroke='#111' stroke-width='2'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 45,30 37,30 37,52 27,52 27,30 19,30' fill='#111' stroke='#111' stroke-width='2'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,52 45,34 37,34 37,12 27,12 27,34 19,34' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='52,32 34,19 34,27 12,27 12,37 34,37 34,45' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 45,30 37,30 37,52 27,52 27,30 19,30' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='52,32 34,19 34,27 12,27 12,37 34,37 34,45' fill='#111' stroke='#111' stroke-width='2'/></svg>"
        ],
        "answer": "D",
        "explanation": "Operasi pertama memutar panah **$90^\\circ$ searah jarum jam** (dari atas ke kanan), dan operasi kedua **membalik warna isian** (dari putih menjadi hitam). Panah hitam ketiga yang menghadap ke kiri diputar $90^\\circ$ searah jarum jam menjadi **menghadap ke atas**, lalu warnanya dibalik dari hitam menjadi **putih**."
      },
      {
        "pattern": "Transformasi Komposit (Rotasi 180 + Inversi)",
        "question": "Periksa perubahan arah putaran dan warna elemen pada pasangan pertama untuk menemukan pasangan gambar ketiga:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='16' y='16' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='16,16 36,16 16,36' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='90' y='16' width='40' height='40' fill='#111' stroke='#111' stroke-width='2'/><polygon points='130,56 110,56 130,36' fill='#fff'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><circle cx='198' cy='36' r='20' fill='#fff' stroke='#111' stroke-width='2'/><path d='M 178 36 A 20 20 0 0 1 218 36 Z' fill='#111'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><path d='M 12 32 A 20 20 0 0 1 52 32 Z' fill='#fff'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><path d='M 12 32 A 20 20 0 0 0 52 32 Z' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><path d='M 12 32 A 20 20 0 0 0 52 32 Z' fill='#fff'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><path d='M 32 12 A 20 20 0 0 0 32 52 Z' fill='#fff'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><path d='M 32 12 A 20 20 0 0 1 32 52 Z' fill='#fff'/></svg>"
        ],
        "answer": "C",
        "explanation": "Gambar pertama berputar **$180^\\circ$** sehingga sudut hitam di kiri atas pindah ke kanan bawah, sekaligus mengalami **inversi warna** (putih menjadi hitam, hitam menjadi putih). Menerapkan hal yang sama pada lingkaran putih berarsir hitam di separuh atas menghasilkan **lingkaran hitam** dengan setengah lingkaran **putih di bagian bawah**."
      }
    ],
    "10": [
      {
        "pattern": "Matriks 3 x 3 (Hukum XOR)",
        "question": "Perhatikan pola penjumlahan dan penghapusan garis pada matriks $3 \\times 3$ berikut untuk mengisi sel kanan bawah:\n\n<svg viewBox='0 0 180 180' width='180' height='180'><rect x='0' y='0' width='180' height='180' fill='#fff'/><rect x='15' y='15' width='150' height='150' fill='#fff' stroke='#111' stroke-width='2'/><line x1='65' y1='15' x2='65' y2='165' stroke='#111' stroke-width='1.5'/><line x1='115' y1='15' x2='115' y2='165' stroke='#111' stroke-width='1.5'/><line x1='15' y1='65' x2='165' y2='65' stroke='#111' stroke-width='1.5'/><line x1='15' y1='115' x2='165' y2='115' stroke='#111' stroke-width='1.5'/><circle cx='40' cy='40' r='2.5' fill='#111'/><line x1='40' y1='40' x2='40' y2='24' stroke='#111' stroke-width='2.5'/><line x1='40' y1='40' x2='56' y2='40' stroke='#111' stroke-width='2.5'/><circle cx='90' cy='40' r='2.5' fill='#111'/><line x1='90' y1='40' x2='106' y2='40' stroke='#111' stroke-width='2.5'/><line x1='90' y1='40' x2='90' y2='56' stroke='#111' stroke-width='2.5'/><circle cx='140' cy='40' r='2.5' fill='#111'/><line x1='140' y1='40' x2='140' y2='24' stroke='#111' stroke-width='2.5'/><line x1='140' y1='40' x2='140' y2='56' stroke='#111' stroke-width='2.5'/><circle cx='40' cy='90' r='2.5' fill='#111'/><line x1='40' y1='90' x2='40' y2='74' stroke='#111' stroke-width='2.5'/><line x1='40' y1='90' x2='24' y2='90' stroke='#111' stroke-width='2.5'/><circle cx='90' cy='90' r='2.5' fill='#111'/><line x1='90' y1='90' x2='74' y2='90' stroke='#111' stroke-width='2.5'/><line x1='90' y1='90' x2='90' y2='106' stroke='#111' stroke-width='2.5'/><circle cx='140' cy='90' r='2.5' fill='#111'/><line x1='140' y1='90' x2='140' y2='74' stroke='#111' stroke-width='2.5'/><line x1='140' y1='90' x2='140' y2='106' stroke='#111' stroke-width='2.5'/><circle cx='40' cy='140' r='2.5' fill='#111'/><line x1='40' y1='140' x2='40' y2='124' stroke='#111' stroke-width='2.5'/><line x1='40' y1='140' x2='56' y2='140' stroke='#111' stroke-width='2.5'/><line x1='40' y1='140' x2='24' y2='140' stroke='#111' stroke-width='2.5'/><circle cx='90' cy='140' r='2.5' fill='#111'/><line x1='90' y1='140' x2='106' y2='140' stroke='#111' stroke-width='2.5'/><line x1='90' y1='140' x2='90' y2='156' stroke='#111' stroke-width='2.5'/><line x1='90' y1='140' x2='74' y2='140' stroke='#111' stroke-width='2.5'/><text x='140' y='147' font-size='20' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='3' fill='#111'/><line x1='32' y1='32' x2='32' y2='14' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='50' y2='32' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='32' y2='50' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='14' y2='32' stroke='#111' stroke-width='2.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='3' fill='#111'/><line x1='32' y1='32' x2='50' y2='32' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='14' y2='32' stroke='#111' stroke-width='2.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='3' fill='#111'/><line x1='32' y1='32' x2='32' y2='14' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='32' y2='50' stroke='#111' stroke-width='2.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='3' fill='#111'/><line x1='32' y1='32' x2='32' y2='14' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='50' y2='32' stroke='#111' stroke-width='2.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='3' fill='#111'/><line x1='32' y1='32' x2='32' y2='50' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='14' y2='32' stroke='#111' stroke-width='2.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Setiap baris mengikuti **aturan saling menghilangkan (XOR)**: garis pada arah yang sama di kolom $1$ dan $2$ saling menghapus, sedangkan garis yang hanya ada di salah satu kolom tetap muncul di kolom $3$. Pada baris ketiga, garis kanan dan garis kiri muncul di kedua kotak pertama sehingga **hilang**, menyisakan **garis atas dan garis bawah**."
      }
    ],
    "11": [
      {
        "pattern": "Urutan Lurus (Bagan Antrean 5 Slot)",
        "question": "Lima peserta ujian (**Andi, Bima, Citra, Dodi, Eka**) mengantre pada $5$ nomor loket berurutan dari depan ($1$) ke belakang ($5$) seperti pada bagan slot berikut:\n\n<svg viewBox='0 0 300 60' width='300' height='60'><rect x='0' y='0' width='300' height='60' fill='#fff'/><rect x='15' y='12' width='46' height='36' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='38' y='35' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>1</text><rect x='71' y='12' width='46' height='36' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='94' y='35' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>2</text><rect x='127' y='12' width='46' height='36' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='150' y='35' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>3</text><rect x='183' y='12' width='46' height='36' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='206' y='35' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>4</text><rect x='239' y='12' width='46' height='36' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='262' y='35' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>5</text></svg>\n\nDiketahui: (1) **Andi** berada tepat di depan **Citra**; (2) **Eka** tidak menempati urutan pertama maupun kelima; (3) **Bima** berada di belakang **Dodi**, tetapi di depan **Andi**; (4) **Dodi** berada di urutan pertama. Siapakah yang menempati urutan ke-$4$?",
        "options": [
          "A. Peserta bernama Andi",
          "B. Peserta bernama Bima",
          "C. Peserta bernama Citra",
          "D. Peserta bernama Dodi",
          "E. Peserta bernama Eka"
        ],
        "answer": "A",
        "explanation": "Kunci dulu posisi mutlak: **Dodi $= 1$**. Karena **Bima** di belakang Dodi dan di depan Andi ($1 < \\text{Bima} < \\text{Andi}$), serta **Andi** tepat di depan **Citra**, pasangan berurutan (Andi, Citra) hanya bisa berada di slot $(3, 4)$ atau $(4, 5)$. Jika $(3, 4)$, maka Eka terpaksa di urutan ke-$5$ yang melanggar syarat (2). Maka susunan valid dari depan ke belakang adalah **$1$ Dodi, $2$ Bima, $3$ Eka, $4$ Andi, $5$ Citra**, sehingga urutan ke-$4$ adalah **Andi**."
      },
      {
        "pattern": "Meja Bundar (Siklis 6 Kursi)",
        "question": "Enam pegawai (**Fajar, Gita, Hadi, Indah, Joko, Kartika**) duduk mengelilingi meja bundar dengan $6$ kursi berjarak sama menghadap ke pusat meja sesuai penomoran berikut:\n\n<svg viewBox='0 0 220 120' width='220' height='120'><rect x='0' y='0' width='220' height='120' fill='#fff'/><circle cx='110' cy='60' r='34' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='110' cy='15' r='10' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='110' y='19' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>1</text><circle cx='149' cy='38' r='10' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='149' y='42' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>2</text><circle cx='149' cy='82' r='10' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='149' y='86' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>3</text><circle cx='110' cy='105' r='10' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='110' y='109' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>4</text><circle cx='71' cy='82' r='10' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='71' y='86' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>5</text><circle cx='71' cy='38' r='10' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='71' y='42' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>6</text></svg>\n\nDiketahui: (1) **Fajar** di kursi $1$ berhadapan langsung dengan **Indah**; (2) **Gita** duduk tepat di sebelah kanan **Fajar**; (3) **Hadi** duduk berhadapan dengan **Gita**; (4) **Joko** tidak duduk bersebelahan dengan **Indah**. Siapakah yang duduk tepat di sebelah kiri **Indah**?",
        "options": [
          "A. Pegawai bernama Fajar",
          "B. Pegawai bernama Gita",
          "C. Pegawai bernama Hadi",
          "D. Pegawai bernama Joko",
          "E. Pegawai bernama Kartika"
        ],
        "answer": "E",
        "explanation": "Dari kursi $1$ menghadap ke pusat meja, sisi kanan berada di kursi $6$ (**Gita**). Kursi berhadapan memiliki selisih posisi $6 \\div 2 = 3$, sehingga **Indah** di kursi $4$ dan **Hadi** di kursi $3$. Karena **Joko** tidak bersebelahan dengan Indah (kursi $4$), Joko menempati kursi $2$ dan **Kartika** menempati kursi $5$. Dari kursi $4$ menghadap ke pusat meja, posisi tepat di sebelah kiri Indah adalah kursi $5$, yaitu **Kartika**."
      }
    ],
    "12": [
      {
        "pattern": "Matriks Bantu Jadwal & Tanda Silang",
        "question": "Tiga staf (**Lani, Mira, Nando**) dijadwalkan piket masing-masing satu hari pada **Senin, Selasa, dan Rabu** seperti matriks bantu berikut:\n\n<svg viewBox='0 0 240 104' width='240' height='104'><rect x='0' y='0' width='240' height='104' fill='#fff'/><rect x='20' y='8' width='200' height='88' fill='#fff' stroke='#111' stroke-width='1.5'/><line x1='20' y1='30' x2='220' y2='30' stroke='#111' stroke-width='1.5'/><line x1='20' y1='52' x2='220' y2='52' stroke='#111' stroke-width='1'/><line x1='20' y1='74' x2='220' y2='74' stroke='#111' stroke-width='1'/><line x1='70' y1='8' x2='70' y2='96' stroke='#111' stroke-width='1.5'/><line x1='120' y1='8' x2='120' y2='96' stroke='#111' stroke-width='1'/><line x1='170' y1='8' x2='170' y2='96' stroke='#111' stroke-width='1'/><text x='95' y='23' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Sen</text><text x='145' y='23' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Sel</text><text x='195' y='23' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Rab</text><text x='45' y='45' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Lani</text><text x='45' y='67' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Mira</text><text x='45' y='89' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Nando</text><text x='95' y='45' font-size='12' text-anchor='middle' fill='#111'>×</text><text x='195' y='45' font-size='12' text-anchor='middle' fill='#111'>×</text></svg>\n\nDiketahui: (1) **Lani** tidak bertugas pada hari Senin maupun Rabu; (2) **Mira** bertugas lebih awal daripada **Nando**. Pada hari apakah **Nando** bertugas?",
        "options": [
          "A. Bertugas pada hari Senin",
          "B. Bertugas pada hari Selasa",
          "C. Bertugas pada hari Rabu",
          "D. Bertugas pada hari Kamis",
          "E. Bertugas pada hari Jumat"
        ],
        "answer": "C",
        "explanation": "Dari syarat negatif pertama (ditandai tanda `$\\times$` pada hari Senin dan Rabu untuk Lani), satu-satunya jadwal tersisa untuk **Lani** adalah **Selasa**. Dua hari yang tersisa untuk Mira dan Nando adalah Senin dan Rabu. Karena **Mira** bertugas lebih awal daripada Nando, Mira mendapat hari Senin dan **Nando** bertugas pada hari **Rabu**."
      }
    ],
    "13": [
      {
        "pattern": "Cek Cepat 10–12 Detik: Sisi & Titik",
        "question": "Periksa perubahan jumlah sisi poligon beserta jumlah titik hitam dan titik putih secara terpisah:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='17' y='17' width='38' height='38' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='36' cy='28' r='3' fill='#111'/><circle cx='30' cy='42' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='42' cy='42' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='110,15 129,29 122,52 98,52 91,29' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='104' cy='31' r='3' fill='#111'/><circle cx='116' cy='31' r='3' fill='#111'/><circle cx='110' cy='43' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='198,15 178,52 218,52' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='193' cy='32' r='3' fill='#111'/><circle cx='203' cy='32' r='3' fill='#111'/><circle cx='189' cy='44' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='198' cy='44' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='207' cy='44' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='13' y='13' width='38' height='38' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='27' cy='25' r='3' fill='#111'/><circle cx='37' cy='25' r='3' fill='#111'/><circle cx='23' cy='39' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='32' cy='39' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='41' cy='39' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='13' y='13' width='38' height='38' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='23' cy='25' r='3' fill='#111'/><circle cx='32' cy='25' r='3' fill='#111'/><circle cx='41' cy='25' r='3' fill='#111'/><circle cx='23' cy='39' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='32' cy='39' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='41' cy='39' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='13' y='13' width='38' height='38' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='23' cy='25' r='3' fill='#111'/><circle cx='32' cy='25' r='3' fill='#111'/><circle cx='41' cy='25' r='3' fill='#111'/><circle cx='27' cy='39' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='37' cy='39' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 51,25 44,48 20,48 13,25' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='23' cy='27' r='3' fill='#111'/><circle cx='32' cy='27' r='3' fill='#111'/><circle cx='41' cy='27' r='3' fill='#111'/><circle cx='27' cy='40' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='37' cy='40' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 12,50 52,50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='25' cy='33' r='3' fill='#111'/><circle cx='32' cy='33' r='3' fill='#111'/><circle cx='39' cy='33' r='3' fill='#111'/><circle cx='27' cy='44' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='37' cy='44' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Dari gambar pertama ke kedua: jumlah sisi **bertambah $1$** ($4 \\to 5$), titik hitam isi **bertambah $1$** ($1 \\to 2$), dan titik putih kosong **berkurang $1$** ($2 \\to 1$). Terapkan aturan ini pada segitiga ($3$ sisi, $2$ titik hitam, $3$ titik putih), sehingga hasilnya adalah **persegi ($4$ sisi)** dengan **$3$ titik hitam** dan **$2$ titik putih**."
      },
      {
        "pattern": "Cek Cepat 13–15 Detik: Warna & In-Out",
        "question": "Pastikan pertukaran warna sekaligus perpindahan lapisan luar-dalam pada pasangan pertama untuk melengkapi pasangan ketiga:\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='16' y='16' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='36' cy='36' r='8' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><circle cx='110' cy='36' r='20' fill='#111' stroke='#111' stroke-width='2'/><rect x='103' y='29' width='14' height='14' fill='#fff'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polygon points='198,15 178,52 218,52' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='198,29 207,38 198,47 189,38' fill='#111'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,10 54,32 32,54 10,32' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='32,24 24,38 40,38' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 12,49 52,49' fill='#111' stroke='#111' stroke-width='2'/><polygon points='32,26 41,35 32,44 23,35' fill='#fff'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,10 54,32 32,54 10,32' fill='#111' stroke='#111' stroke-width='2'/><polygon points='32,24 24,38 40,38' fill='#fff'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><polygon points='32,24 24,38 40,38' fill='#fff'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,10 54,32 32,54 10,32' fill='#111' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='7' fill='#fff'/></svg>"
        ],
        "answer": "C",
        "explanation": "Bangun dalam membesar ke luar sekaligus berubah warna menjadi **hitam**, sedangkan bangun luar mengecil ke dalam sekaligus berubah warna menjadi **putih**. Oleh karena itu, belah ketupat kecil di dalam segitiga menjadi **belah ketupat besar berwarna hitam** dengan **segitiga kecil berwarna putih** di dalamnya."
      }
    ]
  },
  "TIU-F02": {
    "0": [
      {
        "pattern": "Audit Komponen Dasar: Jumlah Titik Hitam & Putih",
        "question": "Gunakan langkah pertama audit jumlah elemen hitam dan putih secara cepat untuk menemukan satu gambar yang berbeda:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><circle cx='28' cy='24' r='4' fill='#111'/><circle cx='42' cy='24' r='4' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='110' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Hitung Jumlah Titik</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='25' cy='23' r='3' fill='#111'/><circle cx='39' cy='23' r='3' fill='#111'/><circle cx='25' cy='32' r='3' fill='#111'/><circle cx='39' cy='32' r='3' fill='#111'/><circle cx='25' cy='41' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='39' cy='41' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='20' r='3' fill='#111'/><circle cx='22' cy='28' r='3' fill='#111'/><circle cx='42' cy='28' r='3' fill='#111'/><circle cx='32' cy='44' r='3' fill='#111'/><circle cx='23' cy='37' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='41' cy='37' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='25' cy='23' r='3' fill='#111'/><circle cx='39' cy='23' r='3' fill='#111'/><circle cx='32' cy='32' r='3' fill='#111'/><circle cx='25' cy='41' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='39' cy='41' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='32' cy='44' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='24' cy='24' r='3' fill='#111'/><circle cx='40' cy='24' r='3' fill='#111'/><circle cx='24' cy='40' r='3' fill='#111'/><circle cx='40' cy='40' r='3' fill='#111'/><circle cx='32' cy='24' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='32' cy='40' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='22' cy='32' r='3' fill='#111'/><circle cx='32' cy='22' r='3' fill='#111'/><circle cx='42' cy='32' r='3' fill='#111'/><circle cx='32' cy='42' r='3' fill='#111'/><circle cx='25' cy='25' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='39' cy='39' r='3' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Tanpa perlu memutar gambar, hitung komposisi komponen dasar (titik hitam dan titik putih) di dalam lingkaran: opsi **A, B, D, dan E** masing-masing memiliki **$4$ titik hitam dan $2$ titik putih** (jumlahnya sama, yaitu $4$ hitam $=$ $4$ hitam). Hanya **opsi C** yang berisi **$3$ titik hitam dan $3$ titik putih** ($3 \\neq 4$), sehingga opsi C berbeda."
      }
    ],
    "1": [
      {
        "pattern": "Jumlah Sisi & Paritas Poligon",
        "question": "Periksa jumlah sisi segi banyak dan jumlah titik hitam di dalamnya pada kelima opsi berikut, lalu tentukan satu bangun yang berbeda kelompok:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Sisi Ganjil vs Genap</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 12,50 52,50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='30' r='2.5' fill='#111'/><circle cx='26' cy='42' r='2.5' fill='#111'/><circle cx='38' cy='42' r='2.5' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 52,27 44,50 20,50 12,27' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='25' r='2.5' fill='#111'/><circle cx='24' cy='32' r='2.5' fill='#111'/><circle cx='40' cy='32' r='2.5' fill='#111'/><circle cx='27' cy='42' r='2.5' fill='#111'/><circle cx='37' cy='42' r='2.5' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 50,21 50,43 32,53 14,43 14,21' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='27' cy='23' r='2.5' fill='#111'/><circle cx='37' cy='23' r='2.5' fill='#111'/><circle cx='25' cy='32' r='2.5' fill='#111'/><circle cx='39' cy='32' r='2.5' fill='#111'/><circle cx='27' cy='41' r='2.5' fill='#111'/><circle cx='37' cy='41' r='2.5' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 49,19 53,37 41,51 23,51 11,37 15,19' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='22' r='2.5' fill='#111'/><circle cx='24' cy='28' r='2.5' fill='#111'/><circle cx='40' cy='28' r='2.5' fill='#111'/><circle cx='32' cy='33' r='2.5' fill='#111'/><circle cx='22' cy='38' r='2.5' fill='#111'/><circle cx='42' cy='38' r='2.5' fill='#111'/><circle cx='32' cy='43' r='2.5' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,52 52,37 44,14 20,14 12,37' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='27' cy='22' r='2.5' fill='#111'/><circle cx='37' cy='22' r='2.5' fill='#111'/><circle cx='24' cy='32' r='2.5' fill='#111'/><circle cx='40' cy='32' r='2.5' fill='#111'/><circle cx='32' cy='40' r='2.5' fill='#111'/></svg>"
        ],
        "answer": "C",
        "explanation": "Keempat bangun pada opsi **A ($3$ sisi)**, **B ($5$ sisi)**, **D ($7$ sisi)**, dan **E ($5$ sisi)** seluruhnya merupakan segi banyak dengan **jumlah sisi ganjil** serta jumlah titik ganjil. Hanya **opsi C** yang merupakan **segienam ($6$ sisi, genap)** dengan $6$ titik di dalamnya."
      }
    ],
    "2": [
      {
        "pattern": "Hubungan Sudut Antar-Elemen",
        "question": "Periksa hubungan sudut antara dua panah di dalam tiap kotak, lalu temukan satu pilihan yang hubungan sudutnya berbeda:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Cek Sudut Dua Panah</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='22' y1='46' x2='22' y2='20' stroke='#111' stroke-width='2'/><polygon points='22,16 17,24 27,24' fill='#111'/><line x1='26' y1='42' x2='48' y2='42' stroke='#111' stroke-width='2'/><polygon points='52,42 44,37 44,47' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='18' y1='22' x2='44' y2='22' stroke='#111' stroke-width='2'/><polygon points='48,22 40,17 40,27' fill='#111'/><line x1='42' y1='26' x2='42' y2='48' stroke='#111' stroke-width='2'/><polygon points='42,52 37,44 47,44' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='42' y1='18' x2='42' y2='44' stroke='#111' stroke-width='2'/><polygon points='42,48 37,40 47,40' fill='#111'/><line x1='38' y1='42' x2='16' y2='42' stroke='#111' stroke-width='2'/><polygon points='12,42 20,37 20,47' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='46' y1='42' x2='20' y2='42' stroke='#111' stroke-width='2'/><polygon points='16,42 24,37 24,47' fill='#111'/><line x1='22' y1='38' x2='22' y2='16' stroke='#111' stroke-width='2'/><polygon points='22,12 17,20 27,20' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='24' y1='46' x2='24' y2='18' stroke='#111' stroke-width='2'/><polygon points='24,14 19,22 29,22' fill='#111'/><line x1='40' y1='18' x2='40' y2='46' stroke='#111' stroke-width='2'/><polygon points='40,50 35,42 45,42' fill='#111'/></svg>"
        ],
        "answer": "E",
        "explanation": "Pada opsi **A, B, C, dan D**, kedua panah saling **tegak lurus membentuk sudut $90^\\circ$** (seperempat putaran penuh). Sebaliknya, pada **opsi E**, kedua panah sejajar berlawanan arah membentuk **sudut lurus $180^\\circ$**."
      }
    ],
    "3": [
      {
        "pattern": "Posisi Relatif: Sudut vs Sisi Datar",
        "question": "Perhatikan letak titik hitam pada segienam beraturan di tiap pilihan, lalu tentukan satu gambar yang posisinya berbeda:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Titik di Sudut vs Sisi Datar</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 50,22 50,42 32,52 14,42 14,22' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='12' r='4' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 50,22 50,42 32,52 14,42 14,22' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='50' cy='22' r='4' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 50,22 50,42 32,52 14,42 14,22' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='50' cy='42' r='4' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 50,22 50,42 32,52 14,42 14,22' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='50' cy='32' r='4' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 50,22 50,42 32,52 14,42 14,22' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='14' cy='42' r='4' fill='#111'/></svg>"
        ],
        "answer": "D",
        "explanation": "Pada opsi **A, B, C, dan E**, titik hitam menempel tepat pada salah satu **titik sudut** segienam. Pada **opsi D**, titik hitam bergeser ke **tengah sisi datar** bagian kanan."
      },
      {
        "pattern": "Posisi Titik pada Daerah Irisan",
        "question": "Perhatikan letak titik hitam terhadap daerah perpotongan lingkaran dan persegi pada tiap opsi, lalu pilih satu yang berbeda:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><circle cx='28' cy='24' r='9' fill='none' stroke='#111' stroke-width='1.5'/><rect x='28' y='15' width='16' height='18' fill='none' stroke='#111' stroke-width='1.5'/><text x='110' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Posisi Titik di Irisan</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='26' cy='32' r='15' fill='none' stroke='#111' stroke-width='2'/><rect x='26' y='18' width='26' height='28' fill='none' stroke='#111' stroke-width='2'/><circle cx='33' cy='32' r='3.5' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='38' cy='32' r='15' fill='none' stroke='#111' stroke-width='2'/><rect x='12' y='18' width='26' height='28' fill='none' stroke='#111' stroke-width='2'/><circle cx='31' cy='32' r='3.5' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='26' r='15' fill='none' stroke='#111' stroke-width='2'/><rect x='18' y='26' width='28' height='26' fill='none' stroke='#111' stroke-width='2'/><circle cx='32' cy='33' r='3.5' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='26' cy='32' r='15' fill='none' stroke='#111' stroke-width='2'/><rect x='26' y='18' width='26' height='28' fill='none' stroke='#111' stroke-width='2'/><circle cx='20' cy='32' r='3.5' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='38' r='15' fill='none' stroke='#111' stroke-width='2'/><rect x='18' y='12' width='28' height='26' fill='none' stroke='#111' stroke-width='2'/><circle cx='32' cy='31' r='3.5' fill='#111'/></svg>"
        ],
        "answer": "D",
        "explanation": "Pada opsi **A, B, C, dan E**, titik hitam berada tepat di **dalam daerah irisan** yang dimiliki oleh lingkaran maupun persegi sekaligus. Pada **opsi D**, titik hitam berada di dalam lingkaran saja dan **keluar dari daerah irisan** persegi."
      }
    ],
    "4": [
      {
        "pattern": "Korelasi Atribut Ganda: Sisi Luar vs Warna Lingkaran",
        "question": "Amati hubungan antara jumlah sisi bangun luar dengan warna lingkaran kecil di dalamnya, lalu pilih satu panel yang melanggar aturan:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Sisi Luar vs Warna Dalam</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 12,50 52,50' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='37' r='6' fill='#111' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='14' y='14' width='36' height='36' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='6' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 52,27 44,50 20,50 12,27' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='33' r='6' fill='#111' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 50,21 50,43 32,53 14,43 14,21' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='6' fill='#111' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 52,32 32,52 12,32' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='32' cy='32' r='6' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "D",
        "explanation": "Aturan bersyarat pada empat opsi benar adalah: bangun luar bersisi **ganjil** ($3$ dan $5$ sisi pada A dan C) berisi lingkaran **hitam**, sedangkan bangun luar bersisi **genap** ($4$ sisi pada B dan E) berisi lingkaran **putih**. **Opsi D** melanggar aturan karena bersisi genap ($6$ sisi) tetapi lingkaran dalamnya berwarna **hitam**."
      },
      {
        "pattern": "Korelasi Atribut Ganda: Sisi Luar vs Warna Persegi",
        "question": "Periksa korelasi antara jumlah sisi poligon luar dengan warna persegi kecil di dalamnya, lalu pilih satu pelanggar aturan:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Audit Korelasi Bersyarat</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 12,50 52,50' fill='#fff' stroke='#111' stroke-width='2'/><rect x='27' y='32' width='10' height='10' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='14' y='14' width='36' height='36' fill='#fff' stroke='#111' stroke-width='2'/><rect x='27' y='27' width='10' height='10' fill='#111' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 52,27 44,50 20,50 12,27' fill='#fff' stroke='#111' stroke-width='2'/><rect x='27' y='28' width='10' height='10' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 50,21 50,43 32,53 14,43 14,21' fill='#fff' stroke='#111' stroke-width='2'/><rect x='27' y='27' width='10' height='10' fill='#111' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 52,27 44,50 20,50 12,27' fill='#fff' stroke='#111' stroke-width='2'/><rect x='27' y='28' width='10' height='10' fill='#111' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "E",
        "explanation": "Empat opsi yang konsisten mengikuti aturan: poligon luar bersisi **ganjil** ($3$ dan $5$ sisi pada A dan C) berisi persegi **putih**, sedangkan poligon bersisi **genap** ($4$ dan $6$ sisi pada B dan D) berisi persegi **hitam**. **Opsi E** melanggar aturan karena bersisi ganjil ($5$ sisi) tetapi persegi dalamnya berwarna **hitam**."
      }
    ],
    "5": [
      {
        "pattern": "Rotasi vs Refleksi (Acuan Huruf L)",
        "question": "Perhatikan gambar acuan berbentuk huruf L berikut, lalu tentukan satu gambar di antara lima pilihan yang merupakan hasil pencerminan (bukan rotasi) dari acuan tersebut:\n\n<svg viewBox='0 0 80 72' width='80' height='72'><rect x='0' y='0' width='80' height='72' fill='#fff'/><rect x='10' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><polyline points='34,16 34,50 52,50' fill='none' stroke='#111' stroke-width='3'/><circle cx='44' cy='28' r='4' fill='#111'/></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='26,14 26,48 44,48' fill='none' stroke='#111' stroke-width='3'/><circle cx='36' cy='26' r='4' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='14,38 48,38 48,20' fill='none' stroke='#111' stroke-width='3'/><circle cx='26' cy='28' r='4' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='38,50 38,16 20,16' fill='none' stroke='#111' stroke-width='3'/><circle cx='28' cy='38' r='4' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='38,14 38,48 20,48' fill='none' stroke='#111' stroke-width='3'/><circle cx='28' cy='26' r='4' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='50,26 16,26 16,44' fill='none' stroke='#111' stroke-width='3'/><circle cx='38' cy='36' r='4' fill='#111'/></svg>"
        ],
        "answer": "D",
        "explanation": "Jika ditarik garis dari sudut siku menuju ujung batang panjang, posisi kaki pendek dan titik hitam pada gambar acuan serta opsi **A ($0^\\circ$)**, **B ($90^\\circ$ CW)**, **C ($180^\\circ$)**, dan **E ($270^\\circ$ CW)** selalu berada di sisi **kanan**. Pada **opsi D**, keduanya berpindah ke sisi **kiri** akibat pencerminan mendatar."
      },
      {
        "pattern": "Rotasi vs Refleksi (Acuan Panah & Bendera)",
        "question": "Amati posisi bendera segitiga hitam dan lingkaran putih pada gambar acuan berikut, lalu temukan satu pilihan yang tidak dapat dibentuk melalui putaran bidang datar:\n\n<svg viewBox='0 0 80 72' width='80' height='72'><rect x='0' y='0' width='80' height='72' fill='#fff'/><rect x='10' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><line x1='22' y1='36' x2='54' y2='36' stroke='#111' stroke-width='2.5'/><polygon points='60,36 51,30 51,42' fill='#111'/><polygon points='28,36 28,25 39,36' fill='#111'/><circle cx='34' cy='46' r='4' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='14' x2='32' y2='46' stroke='#111' stroke-width='2.5'/><polygon points='32,52 38,43 26,43' fill='#111'/><polygon points='32,20 43,20 32,31' fill='#111'/><circle cx='22' cy='26' r='4' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='50' y1='32' x2='18' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='12,32 21,38 21,26' fill='#111'/><polygon points='44,32 44,43 33,32' fill='#111'/><circle cx='38' cy='22' r='4' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='50' y1='32' x2='18' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='12,32 21,26 21,38' fill='#111'/><polygon points='44,32 44,21 33,32' fill='#111'/><circle cx='38' cy='42' r='4' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='50' x2='32' y2='18' stroke='#111' stroke-width='2.5'/><polygon points='32,12 26,21 38,21' fill='#111'/><polygon points='32,44 21,44 32,33' fill='#111'/><circle cx='42' cy='38' r='4' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='19' y1='19' x2='43' y2='43' stroke='#111' stroke-width='2.5'/><polygon points='48,48 45,38 38,45' fill='#111'/><polygon points='24,24 31,17 32,32' fill='#111'/><circle cx='21' cy='35' r='4' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Dilihat dari arah ekor menuju ujung panah pada gambar acuan, **bendera hitam berada di sisi kiri** dan **lingkaran putih di sisi kanan**. Aturan ini tetap berlaku pada opsi **A ($90^\\circ$ CW)**, **B ($180^\\circ$)**, **D ($270^\\circ$ CW)**, dan **E ($45^\\circ$ CW)**, sedangkan pada **opsi C** posisinya terbalik akibat pencerminan."
      }
    ],
    "6": [
      {
        "pattern": "Teknik Sumbu Utama: Pangkal ke Ujung Panah",
        "question": "Gunakan garis sumbu panah utama sebagai acuan arah untuk memeriksa sisi kiri-kanan segitiga hitam dan persegi putih:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Sumbu Utama: Pangkal → Ujung</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='48' x2='32' y2='16' stroke='#111' stroke-width='2.5'/><polygon points='32,12 27,20 37,20' fill='#111'/><polygon points='25,30 17,26 17,34' fill='#111'/><rect x='39' y='26' width='8' height='8' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='16' y1='32' x2='48' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='52,32 44,27 44,37' fill='#111'/><polygon points='34,25 38,17 30,17' fill='#111'/><rect x='30' y='39' width='8' height='8' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='16' x2='32' y2='48' stroke='#111' stroke-width='2.5'/><polygon points='32,52 27,44 37,44' fill='#111'/><polygon points='39,34 47,30 47,38' fill='#111'/><rect x='17' y='30' width='8' height='8' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='16' x2='32' y2='48' stroke='#111' stroke-width='2.5'/><polygon points='32,52 27,44 37,44' fill='#111'/><polygon points='25,34 17,30 17,38' fill='#111'/><rect x='39' y='30' width='8' height='8' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='48' y1='32' x2='16' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='12,32 20,27 20,37' fill='#111'/><polygon points='30,39 26,47 34,47' fill='#111'/><rect x='26' y='17' width='8' height='8' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "D",
        "explanation": "Jika menghadap searah dengan kepala panah (dari pangkal $\\to$ ujung), **segitiga hitam selalu berada di sebelah kiri** dan **persegi putih di sebelah kanan** pada opsi **A, B, C, dan E**. Pada **opsi D** (panah menghadap bawah), posisi keduanya tertukar sehingga segitiga hitam justru berada di sebelah kanan."
      },
      {
        "pattern": "Menelusuri Jalur Belokan Kanan-Kiri",
        "question": "Telusuri belokan jalur dari kotak hitam menuju lingkaran putih pada kelima gambar berikut, lalu pilih satu gambar yang berlawanan arah:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><rect x='18' y='20' width='8' height='8' fill='#111'/><line x1='30' y1='24' x2='144' y2='24' stroke='#111' stroke-width='2'/><polygon points='148,24 140,19 140,29' fill='#111'/><circle cx='158' cy='24' r='4.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='20,18 34,18 34,46 48,46' fill='none' stroke='#111' stroke-width='2.5'/><rect x='15' y='13' width='8' height='8' fill='#111'/><circle cx='48' cy='46' r='4.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='46,20 46,34 18,34 18,48' fill='none' stroke='#111' stroke-width='2.5'/><rect x='42' y='14' width='8' height='8' fill='#111'/><circle cx='18' cy='48' r='4.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='44,46 30,46 30,18 16,18' fill='none' stroke='#111' stroke-width='2.5'/><rect x='41' y='42' width='8' height='8' fill='#111'/><circle cx='16' cy='18' r='4.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='18,44 18,30 46,30 46,16' fill='none' stroke='#111' stroke-width='2.5'/><rect x='14' y='42' width='8' height='8' fill='#111'/><circle cx='46' cy='16' r='4.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='44,18 30,18 30,46 16,46' fill='none' stroke='#111' stroke-width='2.5'/><rect x='41' y='13' width='8' height='8' fill='#111'/><circle cx='16' cy='46' r='4.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "E",
        "explanation": "Berjalan dari **kotak hitam $\\to$ lingkaran putih** pada opsi **A, B, C, dan D** selalu membentuk urutan belokan **belok kanan lalu belok kiri**. Sebaliknya, pada **opsi E**, jalur berbelok **ke kiri lalu ke kanan** karena merupakan hasil pencerminan."
      }
    ],
    "7": [
      {
        "pattern": "Urutan Melingkar (Siklis Searah Jarum Jam)",
        "question": "Telusuri urutan tiga bangun (lingkaran hitam, persegi abu-abu, segitiga putih) searah jarum jam di dalam lingkaran berikut:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Urutan CW: ● → ■ → △</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='22' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='32' cy='17' r='4' fill='#111'/><rect x='40' y='35' width='8' height='8' fill='#888' stroke='#111' stroke-width='1.2'/><polygon points='20,34 15,43 25,43' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='22' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='47' cy='32' r='4' fill='#111'/><rect x='17' y='36' width='8' height='8' fill='#888' stroke='#111' stroke-width='1.2'/><polygon points='24,16 19,25 29,25' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='22' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='32' cy='47' r='4' fill='#111'/><rect x='16' y='21' width='8' height='8' fill='#888' stroke='#111' stroke-width='1.2'/><polygon points='44,20 39,29 49,29' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='22' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='17' cy='32' r='4' fill='#111'/><rect x='39' y='20' width='8' height='8' fill='#888' stroke='#111' stroke-width='1.2'/><polygon points='40,39 35,48 45,48' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='22' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='32' cy='17' r='4' fill='#111'/><polygon points='44,34 39,43 49,43' fill='#fff' stroke='#111' stroke-width='1.5'/><rect x='16' y='35' width='8' height='8' fill='#888' stroke='#111' stroke-width='1.2'/></svg>"
        ],
        "answer": "E",
        "explanation": "Membaca ketiga elemen **searah jarum jam (CW)** mulai dari lingkaran hitam pada opsi **A, B, C, dan D** selalu menghasilkan urutan **lingkaran hitam $\\to$ persegi abu-abu $\\to$ segitiga putih**. Pada **opsi E**, urutannya berbalik menjadi **lingkaran hitam $\\to$ segitiga putih $\\to$ persegi abu-abu**."
      },
      {
        "pattern": "Arah Aliran Putar Bersama (Momen Kopel)",
        "question": "Amati arah aliran putaran tiga panah yang mengelilingi lingkaran pusat pada tiap opsi, lalu pilih satu konfigurasi yang arah putarnya berlawanan:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><circle cx='32' cy='24' r='6' fill='#111'/><text x='102' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Arah Aliran Putar</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='8' fill='#111'/><line x1='23' y1='14' x2='39' y2='14' stroke='#111' stroke-width='2'/><polygon points='43,14 37,10 37,18' fill='#111'/><line x1='48' y1='30' x2='40' y2='44' stroke='#111' stroke-width='2'/><polygon points='38,47 44,44 38,40' fill='#111'/><line x1='24' y1='44' x2='16' y2='30' stroke='#111' stroke-width='2'/><polygon points='14,27 14,34 20,30' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='8' fill='#111'/><line x1='41' y1='50' x2='25' y2='50' stroke='#111' stroke-width='2'/><polygon points='21,50 27,46 27,54' fill='#111'/><line x1='16' y1='34' x2='24' y2='20' stroke='#111' stroke-width='2'/><polygon points='26,17 20,20 26,24' fill='#111'/><line x1='40' y1='20' x2='48' y2='34' stroke='#111' stroke-width='2'/><polygon points='50,37 50,30 44,34' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='8' fill='#111'/><line x1='41' y1='14' x2='25' y2='14' stroke='#111' stroke-width='2'/><polygon points='21,14 27,10 27,18' fill='#111'/><line x1='16' y1='30' x2='24' y2='44' stroke='#111' stroke-width='2'/><polygon points='26,47 26,40 20,44' fill='#111'/><line x1='40' y1='44' x2='48' y2='30' stroke='#111' stroke-width='2'/><polygon points='50,27 44,30 50,34' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='8' fill='#111'/><line x1='50' y1='23' x2='50' y2='39' stroke='#111' stroke-width='2'/><polygon points='50,43 46,37 54,37' fill='#111'/><line x1='34' y1='48' x2='20' y2='40' stroke='#111' stroke-width='2'/><polygon points='17,38 20,44 24,40' fill='#111'/><line x1='20' y1='24' x2='34' y2='16' stroke='#111' stroke-width='2'/><polygon points='37,14 30,14 34,20' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='8' fill='#111'/><line x1='14' y1='41' x2='14' y2='25' stroke='#111' stroke-width='2'/><polygon points='14,21 10,27 18,27' fill='#111'/><line x1='30' y1='16' x2='44' y2='24' stroke='#111' stroke-width='2'/><polygon points='47,26 44,20 40,24' fill='#111'/><line x1='44' y1='40' x2='30' y2='48' stroke='#111' stroke-width='2'/><polygon points='27,50 34,50 30,44' fill='#111'/></svg>"
        ],
        "answer": "C",
        "explanation": "Ketiga panah pada opsi **A, B, D, dan E** membentuk aliran putaran **searah jarum jam (CW)** mengelilingi titik pusat. Hanya **opsi C** yang ketiga panahnya mengalir **berlawanan arah jarum jam (CCW)**."
      }
    ],
    "8": [
      {
        "pattern": "Posisi Bagan Linear (Antrean/Kursi)",
        "question": "Lima pelamar kerja (**Raka, Sinta, Tono, Ulfa, Vino**) menempati $5$ kursi wawancara bernomor $1$ sampai $5$ dari kiri ke kanan seperti bagan berikut:\n\n<svg viewBox='0 0 300 60' width='300' height='60'><rect x='0' y='0' width='300' height='60' fill='#fff'/><rect x='15' y='12' width='46' height='36' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='38' y='35' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>1</text><rect x='71' y='12' width='46' height='36' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='94' y='35' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>2</text><rect x='127' y='12' width='46' height='36' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='150' y='35' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>3</text><rect x='183' y='12' width='46' height='36' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='206' y='35' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>4</text><rect x='239' y='12' width='46' height='36' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='262' y='35' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>5</text></svg>\n\nDiketahui: (1) **Vino** duduk di kursi paling ujung kanan; (2) **Tono** duduk tepat di sebelah kiri **Raka**; (3) **Sinta** duduk di antara **Ulfa** dan **Tono** ($\\text{Ulfa} < \\text{Sinta} < \\text{Tono}$). Siapakah yang duduk di kursi nomor $3$?",
        "options": [
          "A. Pelamar bernama Raka",
          "B. Pelamar bernama Sinta",
          "C. Pelamar bernama Tono",
          "D. Pelamar bernama Ulfa",
          "E. Pelamar bernama Vino"
        ],
        "answer": "C",
        "explanation": "Kunci dulu syarat mutlak: **Vino $= 5$**. Tersisa kursi $1$ sampai $4$ untuk **Ulfa**, **Sinta**, **Tono**, dan **Raka**. Karena $\\text{Ulfa} < \\text{Sinta} < \\text{Tono}$ dan **Tono** tepat di sebelah kiri **Raka**, satu-satunya urutan yang memenuhi adalah **$1$ Ulfa, $2$ Sinta, $3$ Tono, $4$ Raka, $5$ Vino**. Jadi kursi nomor $3$ ditempati oleh **Tono**."
      },
      {
        "pattern": "Posisi Meja Bundar (Siklis)",
        "question": "Empat ketua divisi (**Adi, Bela, Candra, Dini**) duduk mengelilingi meja bundar dengan $4$ kursi menghadap ke pusat meja sesuai penomoran berikut:\n\n<svg viewBox='0 0 200 120' width='200' height='120'><rect x='0' y='0' width='200' height='120' fill='#fff'/><circle cx='100' cy='60' r='32' fill='#fff' stroke='#111' stroke-width='1.5'/><circle cx='100' cy='16' r='10' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='100' y='20' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>1</text><circle cx='144' cy='60' r='10' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='144' y='64' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>2</text><circle cx='100' cy='104' r='10' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='100' y='108' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>3</text><circle cx='56' cy='60' r='10' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='56' y='64' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>4</text></svg>\n\nDiketahui: (1) **Adi** duduk di kursi nomor $1$ dan berhadapan langsung dengan **Candra**; (2) **Bela** duduk tepat di sebelah kiri **Adi** dilihat dari sudut pandang orang yang menghadap ke pusat meja. Di kursi nomor berapakah **Bela** duduk?",
        "options": [
          "A. Kursi nomor 1",
          "B. Kursi nomor 2",
          "C. Kursi nomor 3",
          "D. Kursi nomor 4",
          "E. Kursi nomor 5"
        ],
        "answer": "B",
        "explanation": "Dari kursi nomor $1$ di sisi atas dengan posisi **menghadap ke bawah (pusat meja)**, tangan kiri Adi mengarah ke sisi kanan layar yaitu **kursi nomor $2$**. Dengan demikian, **Bela** duduk di **kursi nomor $2$**, Candra di kursi nomor $3$, dan Dini di kursi nomor $4$."
      }
    ],
    "9": [
      {
        "pattern": "Matriks Eliminasi Penugasan",
        "question": "Tiga instruktur (**Gilang, Hana, Irfan**) mengajar masing-masing satu kelas berbeda (**Logika, Numerik, Figural**) seperti matriks bantu berikut:\n\n<svg viewBox='0 0 240 104' width='240' height='104'><rect x='0' y='0' width='240' height='104' fill='#fff'/><rect x='20' y='8' width='200' height='88' fill='#fff' stroke='#111' stroke-width='1.5'/><line x1='20' y1='30' x2='220' y2='30' stroke='#111' stroke-width='1.5'/><line x1='20' y1='52' x2='220' y2='52' stroke='#111' stroke-width='1'/><line x1='20' y1='74' x2='220' y2='74' stroke='#111' stroke-width='1'/><line x1='70' y1='8' x2='70' y2='96' stroke='#111' stroke-width='1.5'/><line x1='120' y1='8' x2='120' y2='96' stroke='#111' stroke-width='1'/><line x1='170' y1='8' x2='170' y2='96' stroke='#111' stroke-width='1'/><text x='95' y='23' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Log</text><text x='145' y='23' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Num</text><text x='195' y='23' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Fig</text><text x='45' y='45' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Gilang</text><text x='45' y='67' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Hana</text><text x='45' y='89' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Irfan</text><text x='95' y='45' font-size='12' text-anchor='middle' fill='#111'>×</text><text x='195' y='45' font-size='12' text-anchor='middle' fill='#111'>×</text><text x='95' y='67' font-size='12' text-anchor='middle' fill='#111'>×</text></svg>\n\nDiketahui: (1) **Gilang** tidak mengajar kelas Logika maupun Figural; (2) **Hana** tidak mengajar kelas Logika. Kelas apakah yang diajar oleh **Irfan**?",
        "options": [
          "A. Mengajar kelas Logika",
          "B. Mengajar kelas Numerik",
          "C. Mengajar kelas Figural",
          "D. Mengajar kelas Verbal",
          "E. Mengajar kelas Analitis"
        ],
        "answer": "A",
        "explanation": "Dari premis negatif pertama, karena **Gilang** diberi tanda silang ($\\times$) pada Logika dan Figural, Gilang pasti mengajar **Numerik**. Tersisa kelas Logika dan Figural untuk Hana dan Irfan; karena **Hana** bertanda silang ($\\times$) pada Logika, Hana mengajar Figural dan **Irfan** mengajar **kelas Logika**."
      }
    ],
    "10": [
      {
        "pattern": "Figural: Analogi (Rotasi + Inversi Warna)",
        "question": "Amati rotasi $180^\\circ$ dan pertukaran warna hitam-putih pada pasangan pertama untuk melengkapi pasangan gambar ketiga ($A : B = C : D$):\n\n<svg viewBox='0 0 320 72' width='320' height='72'><rect x='0' y='0' width='320' height='72' fill='#fff'/><rect x='6' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='16' y='16' width='40' height='40' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='24' cy='24' r='4' fill='#111'/><circle cx='73' cy='31' r='2' fill='#111'/><circle cx='73' cy='41' r='2' fill='#111'/><rect x='80' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><rect x='90' y='16' width='40' height='40' fill='#111' stroke='#111' stroke-width='2'/><circle cx='122' cy='48' r='4' fill='#fff'/><circle cx='151' cy='31' r='2' fill='#111'/><circle cx='151' cy='41' r='2' fill='#111'/><circle cx='158' cy='31' r='2' fill='#111'/><circle cx='158' cy='41' r='2' fill='#111'/><rect x='168' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5'/><circle cx='198' cy='36' r='20' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='207,23 203,30 211,30' fill='#111'/><circle cx='235' cy='31' r='2' fill='#111'/><circle cx='235' cy='41' r='2' fill='#111'/><rect x='242' y='6' width='60' height='60' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='272' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><polygon points='41,19 37,26 45,26' fill='#fff'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='23,38 19,45 27,45' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><polygon points='41,38 37,45 45,45' fill='#fff'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#111' stroke='#111' stroke-width='2'/><polygon points='23,38 19,45 27,45' fill='#fff'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='12' y='12' width='40' height='40' fill='#111' stroke='#111' stroke-width='2'/><polygon points='23,38 19,45 27,45' fill='#fff'/></svg>"
        ],
        "answer": "D",
        "explanation": "Dari gambar pertama ke kedua terjadi **rotasi $180^\\circ$** (titik di kiri atas pindah ke kanan bawah) sekaligus **inversi warna** atau pembalikan warna (bangun luar menjadi hitam dan elemen dalam menjadi putih). Jika lingkaran putih dengan segitiga hitam di kanan atas diputar $180^\\circ$ dan dibalik warnanya, hasilnya adalah **lingkaran hitam** dengan **segitiga putih di kiri bawah**."
      },
      {
        "pattern": "Figural: Serial Bertingkat",
        "question": "Lacak pertambahan sudut putar panah ($+45^\\circ, +90^\\circ, +135^\\circ$) dan penambahan jumlah titik pada tiga kotak berikut:\n\n<svg viewBox='0 0 280 72' width='280' height='72'><rect x='0' y='0' width='280' height='72' fill='#fff'/><rect x='10' y='11' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><line x1='35' y1='48' x2='35' y2='24' stroke='#111' stroke-width='2.5'/><polygon points='35,20 30,27 40,27' fill='#111'/><circle cx='18' cy='19' r='2.5' fill='#111'/><rect x='80' y='11' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><line x1='96' y1='45' x2='112' y2='29' stroke='#111' stroke-width='2.5'/><polygon points='115,26 107,28 113,34' fill='#111'/><circle cx='88' cy='19' r='2.5' fill='#111'/><circle cx='122' cy='19' r='2.5' fill='#111'/><rect x='150' y='11' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><line x1='166' y1='27' x2='182' y2='43' stroke='#111' stroke-width='2.5'/><polygon points='185,46 183,38 177,44' fill='#111'/><circle cx='158' cy='19' r='2.5' fill='#111'/><circle cx='192' cy='19' r='2.5' fill='#111'/><circle cx='192' cy='53' r='2.5' fill='#111'/><rect x='220' y='11' width='50' height='50' fill='none' stroke='#111' stroke-width='1.5' stroke-dasharray='4 3'/><text x='245' y='43' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='7' y='7' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><line x1='32' y1='20' x2='32' y2='44' stroke='#111' stroke-width='2.5'/><polygon points='32,48 27,41 37,41' fill='#111'/><circle cx='15' cy='15' r='2.5' fill='#111'/><circle cx='49' cy='15' r='2.5' fill='#111'/><circle cx='49' cy='49' r='2.5' fill='#111'/><circle cx='15' cy='49' r='2.5' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='7' y='7' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><line x1='44' y1='32' x2='20' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='16,32 23,27 23,37' fill='#111'/><circle cx='15' cy='15' r='2.5' fill='#111'/><circle cx='49' cy='15' r='2.5' fill='#111'/><circle cx='49' cy='49' r='2.5' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='7' y='7' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><line x1='44' y1='32' x2='20' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='16,32 23,27 23,37' fill='#111'/><circle cx='15' cy='15' r='2.5' fill='#111'/><circle cx='49' cy='15' r='2.5' fill='#111'/><circle cx='49' cy='49' r='2.5' fill='#111'/><circle cx='15' cy='49' r='2.5' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='7' y='7' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><line x1='20' y1='32' x2='44' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='48,32 41,27 41,37' fill='#111'/><circle cx='15' cy='15' r='2.5' fill='#111'/><circle cx='49' cy='15' r='2.5' fill='#111'/><circle cx='49' cy='49' r='2.5' fill='#111'/><circle cx='15' cy='49' r='2.5' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='7' y='7' width='50' height='50' fill='#fff' stroke='#111' stroke-width='2'/><line x1='32' y1='44' x2='32' y2='20' stroke='#111' stroke-width='2.5'/><polygon points='32,16 27,23 37,23' fill='#111'/><circle cx='15' cy='15' r='2.5' fill='#111'/><circle cx='49' cy='15' r='2.5' fill='#111'/><circle cx='49' cy='49' r='2.5' fill='#111'/><circle cx='15' cy='49' r='2.5' fill='#111'/></svg>"
        ],
        "answer": "C",
        "explanation": "Sudut rotasi panah bertambah bertingkat searah jarum jam (CW): dari atas ($0^\\circ$) $+45^\\circ \\to$ kanan atas ($45^\\circ$), lalu $+90^\\circ \\to$ kanan bawah ($135^\\circ$), dan berikutnya $+135^\\circ \\to$ **menghadap ke kiri ($270^\\circ$)**. Sementara itu jumlah titik sudut bertambah satu tiap langkah menjadi **$4$ titik**."
      }
    ],
    "11": [
      {
        "pattern": "Matriks 3x3: Hukum Hapus Garis Kembar (XOR)",
        "question": "Terapkan hukum penghapusan garis yang sama (XOR) pada tiap baris matriks $3 \\times 3$ berikut untuk mengisi sel kanan bawah:\n\n<svg viewBox='0 0 180 180' width='180' height='180'><rect x='0' y='0' width='180' height='180' fill='#fff'/><rect x='15' y='15' width='150' height='150' fill='#fff' stroke='#111' stroke-width='2'/><line x1='65' y1='15' x2='65' y2='165' stroke='#111' stroke-width='1.5'/><line x1='115' y1='15' x2='115' y2='165' stroke='#111' stroke-width='1.5'/><line x1='15' y1='65' x2='165' y2='65' stroke='#111' stroke-width='1.5'/><line x1='15' y1='115' x2='165' y2='115' stroke='#111' stroke-width='1.5'/><line x1='40' y1='40' x2='27' y2='27' stroke='#111' stroke-width='2.5'/><line x1='40' y1='40' x2='53' y2='27' stroke='#111' stroke-width='2.5'/><line x1='90' y1='40' x2='103' y2='27' stroke='#111' stroke-width='2.5'/><line x1='90' y1='40' x2='103' y2='53' stroke='#111' stroke-width='2.5'/><line x1='140' y1='40' x2='127' y2='27' stroke='#111' stroke-width='2.5'/><line x1='140' y1='40' x2='153' y2='53' stroke='#111' stroke-width='2.5'/><line x1='40' y1='90' x2='27' y2='103' stroke='#111' stroke-width='2.5'/><line x1='40' y1='90' x2='53' y2='103' stroke='#111' stroke-width='2.5'/><line x1='90' y1='90' x2='77' y2='77' stroke='#111' stroke-width='2.5'/><line x1='90' y1='90' x2='77' y2='103' stroke='#111' stroke-width='2.5'/><line x1='140' y1='90' x2='127' y2='77' stroke='#111' stroke-width='2.5'/><line x1='140' y1='90' x2='153' y2='103' stroke='#111' stroke-width='2.5'/><line x1='40' y1='140' x2='27' y2='127' stroke='#111' stroke-width='2.5'/><line x1='40' y1='140' x2='53' y2='127' stroke='#111' stroke-width='2.5'/><line x1='40' y1='140' x2='27' y2='153' stroke='#111' stroke-width='2.5'/><line x1='90' y1='140' x2='103' y2='127' stroke='#111' stroke-width='2.5'/><line x1='90' y1='140' x2='103' y2='153' stroke='#111' stroke-width='2.5'/><line x1='90' y1='140' x2='77' y2='153' stroke='#111' stroke-width='2.5'/><text x='140' y='147' font-size='20' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='32' x2='17' y2='17' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='47' y2='17' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='47' y2='47' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='17' y2='47' stroke='#111' stroke-width='2.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='32' x2='47' y2='17' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='17' y2='47' stroke='#111' stroke-width='2.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='32' x2='17' y2='17' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='47' y2='47' stroke='#111' stroke-width='2.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='32' x2='17' y2='17' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='47' y2='17' stroke='#111' stroke-width='2.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='32' x2='17' y2='47' stroke='#111' stroke-width='2.5'/><line x1='32' y1='32' x2='47' y2='47' stroke='#111' stroke-width='2.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Setiap baris menerapkan **hukum hapus garis kembar (XOR)**: ruas diagonal yang muncul bersamaan di kolom $1$ dan kolom $2$ akan **hilang** di kolom $3$, sedangkan ruas yang hanya muncul sekali tetap bertahan. Pada baris ketiga, diagonal kanan atas dan kiri bawah muncul di kedua kotak pertama sehingga saling menghapus, menyisakan **diagonal kiri atas dan kanan bawah**."
      }
    ],
    "12": [
      {
        "pattern": "Anti-Jebakan Bangun Bersiku & Garis Diagonal",
        "question": "Empat bangun bersiku dengan garis diagonal dan titik berikut merupakan hasil rotasi satu sama lain. Manakah satu bangun yang berbeda?\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Cek Sisi Sudut &amp; Titik</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='22,48 22,16 46,16' fill='none' stroke='#111' stroke-width='2.5'/><line x1='22' y1='34' x2='38' y2='16' stroke='#111' stroke-width='1.8'/><circle cx='28' cy='22' r='3' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='16,22 48,22 48,46' fill='none' stroke='#111' stroke-width='2.5'/><line x1='30' y1='22' x2='48' y2='38' stroke='#111' stroke-width='1.8'/><circle cx='42' cy='28' r='3' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='42,16 42,48 18,48' fill='none' stroke='#111' stroke-width='2.5'/><line x1='42' y1='30' x2='26' y2='48' stroke='#111' stroke-width='1.8'/><circle cx='36' cy='42' r='3' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='42,48 42,16 18,16' fill='none' stroke='#111' stroke-width='2.5'/><line x1='42' y1='34' x2='26' y2='16' stroke='#111' stroke-width='1.8'/><circle cx='36' cy='22' r='3' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polyline points='48,42 16,42 16,18' fill='none' stroke='#111' stroke-width='2.5'/><line x1='34' y1='42' x2='16' y2='26' stroke='#111' stroke-width='1.8'/><circle cx='22' cy='36' r='3' fill='#111'/></svg>"
        ],
        "answer": "D",
        "explanation": "Berjalan dari ujung batang panjang menuju sudut siku pada opsi **A ($0^\\circ$)**, **B ($90^\\circ$ CW)**, **C ($180^\\circ$)**, dan **E ($270^\\circ$ CW)** selalu menempatkan cabang pendek dan titik hitam di sisi **kanan**. Pada **opsi D**, cabang pendek dan titik hitam berpindah ke sisi **kiri** akibat pencerminan."
      },
      {
        "pattern": "Anti-Jebakan Sudut Miring vs Posisi Tegak",
        "question": "Waspadai posisi miring dan tegak pada kelima bangun berikut, lalu tentukan satu bangun yang merupakan hasil pencerminan:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Sumbu Pangkal → Titik Ujung</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='20' y1='44' x2='44' y2='20' stroke='#111' stroke-width='2.5'/><circle cx='44' cy='20' r='3' fill='#111'/><rect x='22' y='22' width='8' height='8' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='20' y1='20' x2='44' y2='44' stroke='#111' stroke-width='2.5'/><circle cx='44' cy='44' r='3' fill='#111'/><rect x='34' y='22' width='8' height='8' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='44' y1='20' x2='20' y2='44' stroke='#111' stroke-width='2.5'/><circle cx='20' cy='44' r='3' fill='#111'/><rect x='34' y='34' width='8' height='8' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='44' y1='44' x2='20' y2='20' stroke='#111' stroke-width='2.5'/><circle cx='20' cy='20' r='3' fill='#111'/><rect x='22' y='34' width='8' height='8' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='48' x2='32' y2='16' stroke='#111' stroke-width='2.5'/><circle cx='32' cy='16' r='3' fill='#111'/><rect x='36' y='24' width='8' height='8' fill='#111'/></svg>"
        ],
        "answer": "E",
        "explanation": "Keempat gambar yang diputar miring pada opsi **A ($45^\\circ$)**, **B ($135^\\circ$)**, **C ($225^\\circ$)**, dan **D ($315^\\circ$)** seluruhnya menempatkan **kotak hitam di sisi kiri** garis yang ditarik dari ujung polos menuju ujung bertitik. Hanya **opsi E** yang kotak hitamnya berada di **sisi kanan** meskipun tampil dalam posisi tegak."
      }
    ],
    "13": [
      {
        "pattern": "Fase 1 (0–3 Detik): Audit Corak Isian",
        "question": "Gunakan pindai cepat corak isian pada detik pertama untuk menemukan satu bangun yang coraknya berbeda:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Audit Corak Isian (0–3 Detik)</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><rect x='14' y='14' width='36' height='36' fill='#fff' stroke='#111' stroke-width='2'/><line x1='14' y1='26' x2='26' y2='14' stroke='#111' stroke-width='1.5'/><line x1='14' y1='38' x2='38' y2='14' stroke='#111' stroke-width='1.5'/><line x1='26' y1='50' x2='50' y2='26' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><circle cx='32' cy='32' r='20' fill='#fff' stroke='#111' stroke-width='2'/><line x1='17' y1='25' x2='25' y2='17' stroke='#111' stroke-width='1.5'/><line x1='18' y1='38' x2='38' y2='18' stroke='#111' stroke-width='1.5'/><line x1='27' y1='47' x2='47' y2='27' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 12,50 52,50' fill='#888' stroke='#111' stroke-width='2'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,12 52,32 32,52 12,32' fill='#fff' stroke='#111' stroke-width='2'/><line x1='22' y1='22' x2='42' y2='42' stroke='#111' stroke-width='1.5'/><line x1='17' y1='27' x2='37' y2='47' stroke='#111' stroke-width='1.5'/><line x1='27' y1='17' x2='47' y2='37' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><polygon points='32,11 50,21 50,43 32,53 14,43 14,21' fill='#fff' stroke='#111' stroke-width='2'/><line x1='18' y1='26' x2='34' y2='14' stroke='#111' stroke-width='1.5'/><line x1='16' y1='38' x2='46' y2='19' stroke='#111' stroke-width='1.5'/><line x1='28' y1='50' x2='48' y2='34' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Audit corak isian langsung membedakan kelompok tanpa perlu memutar bangun: opsi **A, B, D, dan E** menggunakan **arsiran garis miring**, sedangkan **opsi C** menggunakan **isian abu-abu penuh**."
      },
      {
        "pattern": "Fase 3 (8–15 Detik): Uji Kiralitas (Rotasi vs Refleksi)",
        "question": "Gunakan aturan arah sumbu dari pangkal ke ujung panah untuk menentukan satu gambar hasil pencerminan:\n\n<svg viewBox='0 0 180 48' width='180' height='48'><rect x='0' y='0' width='180' height='48' fill='#fff'/><rect x='8' y='8' width='164' height='32' fill='none' stroke='#111' stroke-width='1.2'/><text x='90' y='28' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Uji Kiri-Kanan Panah</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='48' x2='32' y2='16' stroke='#111' stroke-width='2.5'/><polygon points='32,12 27,20 37,20' fill='#111'/><circle cx='42' cy='32' r='3.5' fill='#111'/><circle cx='22' cy='32' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "B. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='16' y1='32' x2='48' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='52,32 44,27 44,37' fill='#111'/><circle cx='32' cy='42' r='3.5' fill='#111'/><circle cx='32' cy='22' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "C. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='16' y1='32' x2='48' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='52,32 44,27 44,37' fill='#111'/><circle cx='32' cy='22' r='3.5' fill='#111'/><circle cx='32' cy='42' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "D. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='32' y1='16' x2='32' y2='48' stroke='#111' stroke-width='2.5'/><polygon points='32,52 27,44 37,44' fill='#111'/><circle cx='22' cy='32' r='3.5' fill='#111'/><circle cx='42' cy='32' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>",
          "E. <svg viewBox='0 0 64 64' width='64' height='64'><rect x='0' y='0' width='64' height='64' fill='#fff'/><line x1='48' y1='32' x2='16' y2='32' stroke='#111' stroke-width='2.5'/><polygon points='12,32 20,27 20,37' fill='#111'/><circle cx='32' cy='22' r='3.5' fill='#111'/><circle cx='32' cy='42' r='3.5' fill='#fff' stroke='#111' stroke-width='1.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Dilihat dari pangkal $\\to$ kepala panah pada opsi **A, B, D, dan E**, **titik hitam selalu berada di sisi kanan** dan **lingkaran putih di sisi kiri**. Pada **opsi C**, titik hitam berpindah ke sisi kiri akibat pencerminan sumbu mendatar."
      }
    ]
  },
  "TIU-F03": {
    "0": [
      {
        "pattern": "Melacak Dua Unsur Dasar Secara Terpisah",
        "question": "Teliti pertambahan jumlah garis mendatar dan perpindahan titik hitam pada empat panel berurutan berikut untuk menentukan panel kelima: <svg viewBox='0 0 385 75' width='385' height='75'><rect width='385' height='75' fill='#fff'/><rect x='5' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='22' y1='38' x2='58' y2='38' stroke='#111' stroke-width='2.5'/><circle cx='60' cy='16' r='4' fill='#111'/><rect x='81' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='98' y1='34' x2='134' y2='34' stroke='#111' stroke-width='2.5'/><line x1='98' y1='42' x2='134' y2='42' stroke='#111' stroke-width='2.5'/><circle cx='96' cy='60' r='4' fill='#111'/><rect x='157' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='174' y1='30' x2='210' y2='30' stroke='#111' stroke-width='2.5'/><line x1='174' y1='38' x2='210' y2='38' stroke='#111' stroke-width='2.5'/><line x1='174' y1='46' x2='210' y2='46' stroke='#111' stroke-width='2.5'/><circle cx='212' cy='16' r='4' fill='#111'/><rect x='233' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='250' y1='26' x2='286' y2='26' stroke='#111' stroke-width='2.5'/><line x1='250' y1='34' x2='286' y2='34' stroke='#111' stroke-width='2.5'/><line x1='250' y1='42' x2='286' y2='42' stroke='#111' stroke-width='2.5'/><line x1='250' y1='50' x2='286' y2='50' stroke='#111' stroke-width='2.5'/><circle cx='248' cy='60' r='4' fill='#111'/><rect x='309' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2' stroke-dasharray='4,3'/><text x='344' y='46' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='17' y1='21' x2='53' y2='21' stroke='#111' stroke-width='2.5'/><line x1='17' y1='28' x2='53' y2='28' stroke='#111' stroke-width='2.5'/><line x1='17' y1='35' x2='53' y2='35' stroke='#111' stroke-width='2.5'/><line x1='17' y1='42' x2='53' y2='42' stroke='#111' stroke-width='2.5'/><line x1='17' y1='49' x2='53' y2='49' stroke='#111' stroke-width='2.5'/><circle cx='15' cy='57' r='4' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='17' y1='24' x2='53' y2='24' stroke='#111' stroke-width='2.5'/><line x1='17' y1='31' x2='53' y2='31' stroke='#111' stroke-width='2.5'/><line x1='17' y1='39' x2='53' y2='39' stroke='#111' stroke-width='2.5'/><line x1='17' y1='46' x2='53' y2='46' stroke='#111' stroke-width='2.5'/><circle cx='55' cy='13' r='4' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='17' y1='21' x2='53' y2='21' stroke='#111' stroke-width='2.5'/><line x1='17' y1='28' x2='53' y2='28' stroke='#111' stroke-width='2.5'/><line x1='17' y1='35' x2='53' y2='35' stroke='#111' stroke-width='2.5'/><line x1='17' y1='42' x2='53' y2='42' stroke='#111' stroke-width='2.5'/><line x1='17' y1='49' x2='53' y2='49' stroke='#111' stroke-width='2.5'/><circle cx='55' cy='13' r='4' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='17' y1='18' x2='53' y2='18' stroke='#111' stroke-width='2.5'/><line x1='17' y1='25' x2='53' y2='25' stroke='#111' stroke-width='2.5'/><line x1='17' y1='32' x2='53' y2='32' stroke='#111' stroke-width='2.5'/><line x1='17' y1='39' x2='53' y2='39' stroke='#111' stroke-width='2.5'/><line x1='17' y1='46' x2='53' y2='46' stroke='#111' stroke-width='2.5'/><line x1='17' y1='53' x2='53' y2='53' stroke='#111' stroke-width='2.5'/><circle cx='55' cy='13' r='4' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='17' y1='21' x2='53' y2='21' stroke='#111' stroke-width='2.5'/><line x1='17' y1='28' x2='53' y2='28' stroke='#111' stroke-width='2.5'/><line x1='17' y1='35' x2='53' y2='35' stroke='#111' stroke-width='2.5'/><line x1='17' y1='42' x2='53' y2='42' stroke='#111' stroke-width='2.5'/><line x1='17' y1='49' x2='53' y2='49' stroke='#111' stroke-width='2.5'/><circle cx='15' cy='13' r='4' fill='#111'/></svg>"
        ],
        "answer": "C",
        "explanation": "Pisahkan pengamatan menjadi dua unsur dasar: (1) unsur **jumlah benda** berupa garis mendatar di tengah bertambah 1 tiap langkah ($1 \\to 2 \\to 3 \\to 4 \\to \\mathbf{5}$ garis), dan (2) unsur **letak benda** berupa titik hitam berpindah bolak-balik antara **sudut kanan atas** dan **sudut kiri bawah** (panel ke-1, ke-3, dan ke-5 berada di **sudut kanan atas**). Maka panel kelima berisi 5 garis mendatar dengan titik hitam di kanan atas (**C**)."
      }
    ],
    "1": [
      {
        "pattern": "Putaran Sudut Tetap 90 Derajat & Penambahan Titik",
        "question": "Amati perubahan bangun pada empat kotak berurutan di bawah ini, lalu tentukan gambar yang tepat untuk kotak kelima: <svg viewBox='0 0 385 75' width='385' height='75'><rect width='385' height='75' fill='#fff'/><rect x='5' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='16,32 16,16 32,16' fill='none' stroke='#111' stroke-width='3'/><circle cx='40' cy='38' r='4' fill='#111'/><rect x='81' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='114,16 130,16 130,32' fill='none' stroke='#111' stroke-width='3'/><circle cx='110' cy='38' r='4' fill='#111'/><circle cx='122' cy='38' r='4' fill='#111'/><rect x='157' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='206,38 206,54 190,54' fill='none' stroke='#111' stroke-width='3'/><circle cx='183' cy='38' r='4' fill='#111'/><circle cx='192' cy='38' r='4' fill='#111'/><circle cx='201' cy='38' r='4' fill='#111'/><rect x='233' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='260,54 244,54 244,38' fill='none' stroke='#111' stroke-width='3'/><circle cx='261' cy='31' r='4' fill='#111'/><circle cx='275' cy='31' r='4' fill='#111'/><circle cx='261' cy='45' r='4' fill='#111'/><circle cx='275' cy='45' r='4' fill='#111'/><rect x='309' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2' stroke-dasharray='4,3'/><text x='344' y='46' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='38,14 54,14 54,30' fill='none' stroke='#111' stroke-width='3'/><circle cx='27' cy='27' r='3.5' fill='#111'/><circle cx='43' cy='27' r='3.5' fill='#111'/><circle cx='35' cy='35' r='3.5' fill='#111'/><circle cx='27' cy='43' r='3.5' fill='#111'/><circle cx='43' cy='43' r='3.5' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='14,30 14,14 30,14' fill='none' stroke='#111' stroke-width='3'/><circle cx='27' cy='28' r='3.5' fill='#111'/><circle cx='43' cy='28' r='3.5' fill='#111'/><circle cx='27' cy='42' r='3.5' fill='#111'/><circle cx='43' cy='42' r='3.5' fill='#111'/><circle cx='35' cy='35' r='0' fill='none'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='14,30 14,14 30,14' fill='none' stroke='#111' stroke-width='3'/><circle cx='27' cy='27' r='3.5' fill='#111'/><circle cx='43' cy='27' r='3.5' fill='#111'/><circle cx='35' cy='35' r='3.5' fill='#111'/><circle cx='27' cy='43' r='3.5' fill='#111'/><circle cx='43' cy='43' r='3.5' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='30,54 14,54 14,38' fill='none' stroke='#111' stroke-width='3'/><circle cx='27' cy='27' r='3.5' fill='#111'/><circle cx='43' cy='27' r='3.5' fill='#111'/><circle cx='35' cy='35' r='3.5' fill='#111'/><circle cx='27' cy='43' r='3.5' fill='#111'/><circle cx='43' cy='43' r='3.5' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='14,30 14,14 30,14' fill='none' stroke='#111' stroke-width='3'/><circle cx='25' cy='26' r='3.5' fill='#111'/><circle cx='35' cy='26' r='3.5' fill='#111'/><circle cx='45' cy='26' r='3.5' fill='#111'/><circle cx='25' cy='44' r='3.5' fill='#111'/><circle cx='35' cy='44' r='3.5' fill='#111'/></svg>"
        ],
        "answer": "C",
        "explanation": "Aturan perubahan $T_n$ bekerja tetap pada dua unsur sekaligus: (1) garis siku sudut berputar **$90^\\circ$ searah jarum jam (CW)** pada tiap langkah (kiri atas $\\to$ kanan atas $\\to$ kanan bawah $\\to$ kiri bawah $\\to$ kembali ke **kiri atas**), dan (2) jumlah titik hitam bertambah **$+1$** ($1 \\to 2 \\to 3 \\to 4 \\to \\mathbf{5}$ titik). Gambar kelima yang tepat adalah siku di kiri atas dengan 5 titik hitam (**C**)."
      }
    ],
    "2": [
      {
        "pattern": "Pergeseran Sudut & Bentuk Bergantian Dua Tahap",
        "question": "Perhatikan pergeseran posisi dan pergantian bentuk pada deret empat kotak berikut, manakah gambar kelima yang sesuai? <svg viewBox='0 0 385 75' width='385' height='75'><rect width='385' height='75' fill='#fff'/><rect x='5' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='22' cy='20' r='7' fill='#111'/><rect x='81' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='134,13 127,27 141,27' fill='#fff' stroke='#111' stroke-width='2'/><rect x='157' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='210' cy='56' r='7' fill='#111'/><rect x='233' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='250,49 243,63 257,63' fill='#fff' stroke='#111' stroke-width='2'/><rect x='309' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2' stroke-dasharray='4,3'/><text x='344' y='46' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='22,13 15,27 29,27' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='22' cy='20' r='7' fill='#111' stroke='#111' stroke-width='2'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='48' cy='20' r='7' fill='#111' stroke='#111' stroke-width='2'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='22' cy='20' r='7' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='22' cy='50' r='7' fill='#111' stroke='#111' stroke-width='2'/></svg>"
        ],
        "answer": "B",
        "explanation": "Terdapat dua aturan berulang: (1) posisi bangun bergeser **1 sudut searah jarum jam (CW)** (kiri atas $\\to$ kanan atas $\\to$ kanan bawah $\\to$ kiri bawah $\\to$ kembali ke **kiri atas**), dan (2) jenis bangun bergantian 2 tahap antara **lingkaran hitam** dan **segitiga putih** (urutan ganjil ke-1, ke-3, dan ke-5 adalah **lingkaran hitam**). Jadi kotak kelima berisi **lingkaran hitam di sudut kiri atas** (**B**)."
      },
      {
        "pattern": "Putaran Panah Tetap & Pergeseran Titik di Sisi Bawah",
        "question": "Kunci gerakan masing-masing elemen secara terpisah pada deret empat kotak berikut untuk menentukan kotak kelima: <svg viewBox='0 0 385 75' width='385' height='75'><rect width='385' height='75' fill='#fff'/><rect x='5' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='28' y1='32' x2='52' y2='32' stroke='#111' stroke-width='2.5'/><polyline points='47,27 52,32 47,37' fill='none' stroke='#111' stroke-width='2.5'/><circle cx='22' cy='57' r='4.5' fill='#111'/><rect x='81' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='116' y1='20' x2='116' y2='44' stroke='#111' stroke-width='2.5'/><polyline points='111,39 116,44 121,39' fill='none' stroke='#111' stroke-width='2.5'/><circle cx='116' cy='57' r='4.5' fill='#111'/><rect x='157' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='204' y1='32' x2='180' y2='32' stroke='#111' stroke-width='2.5'/><polyline points='185,27 180,32 185,37' fill='none' stroke='#111' stroke-width='2.5'/><circle cx='210' cy='57' r='4.5' fill='#111'/><rect x='233' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='268' y1='44' x2='268' y2='20' stroke='#111' stroke-width='2.5'/><polyline points='263,25 268,20 273,25' fill='none' stroke='#111' stroke-width='2.5'/><circle cx='250' cy='57' r='4.5' fill='#111'/><rect x='309' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2' stroke-dasharray='4,3'/><text x='344' y='46' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='23' y1='29' x2='47' y2='29' stroke='#111' stroke-width='2.5'/><polyline points='42,24 47,29 42,34' fill='none' stroke='#111' stroke-width='2.5'/><circle cx='53' cy='54' r='4.5' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='35' y1='17' x2='35' y2='41' stroke='#111' stroke-width='2.5'/><polyline points='30,36 35,41 40,36' fill='none' stroke='#111' stroke-width='2.5'/><circle cx='35' cy='54' r='4.5' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='47' y1='29' x2='23' y2='29' stroke='#111' stroke-width='2.5'/><polyline points='28,24 23,29 28,34' fill='none' stroke='#111' stroke-width='2.5'/><circle cx='35' cy='54' r='4.5' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='23' y1='29' x2='47' y2='29' stroke='#111' stroke-width='2.5'/><polyline points='42,24 47,29 42,34' fill='none' stroke='#111' stroke-width='2.5'/><circle cx='35' cy='54' r='4.5' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><line x1='23' y1='29' x2='47' y2='29' stroke='#111' stroke-width='2.5'/><polyline points='42,24 47,29 42,34' fill='none' stroke='#111' stroke-width='2.5'/><circle cx='17' cy='54' r='4.5' fill='#111'/></svg>"
        ],
        "answer": "D",
        "explanation": "Lacak dua unsur secara terpisah: (1) **panah** berputar tetap **$90^\\circ$ searah jarum jam (CW)** (kanan $\\to$ bawah $\\to$ kiri $\\to$ atas $\\to$ **kanan**), sehingga opsi B dan C gugur; (2) **titik hitam** bergeser konstan di sisi bawah (**kiri $\\to$ tengah $\\to$ kanan $\\to$ kiri $\\to$ tengah**), sehingga jawaban yang tepat adalah **D**."
      }
    ],
    "3": [
      {
        "pattern": "Serial Progresi Bertingkat (+45, +90, +135, +180)",
        "question": "Amati perubahan sudut jarum panah pada empat lingkaran berurutan berikut untuk menentukan arah jarum pada lingkaran kelima: <svg viewBox='0 0 385 75' width='385' height='75'><rect width='385' height='75' fill='#fff'/><rect x='5' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='40' cy='38' r='24' fill='none' stroke='#111' stroke-width='1.5'/><line x1='40' y1='38' x2='40' y2='16' stroke='#111' stroke-width='3'/><circle cx='40' cy='16' r='3' fill='#111'/><rect x='81' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='116' cy='38' r='24' fill='none' stroke='#111' stroke-width='1.5'/><line x1='116' y1='38' x2='131' y2='23' stroke='#111' stroke-width='3'/><circle cx='131' cy='23' r='3' fill='#111'/><rect x='157' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='192' cy='38' r='24' fill='none' stroke='#111' stroke-width='1.5'/><line x1='192' y1='38' x2='207' y2='53' stroke='#111' stroke-width='3'/><circle cx='207' cy='53' r='3' fill='#111'/><rect x='233' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='268' cy='38' r='24' fill='none' stroke='#111' stroke-width='1.5'/><line x1='268' y1='38' x2='246' y2='38' stroke='#111' stroke-width='3'/><circle cx='246' cy='38' r='3' fill='#111'/><rect x='309' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2' stroke-dasharray='4,3'/><text x='344' y='46' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='24' fill='none' stroke='#111' stroke-width='1.5'/><line x1='35' y1='35' x2='20' y2='50' stroke='#111' stroke-width='3'/><circle cx='20' cy='50' r='3' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='24' fill='none' stroke='#111' stroke-width='1.5'/><line x1='35' y1='35' x2='57' y2='35' stroke='#111' stroke-width='3'/><circle cx='57' cy='35' r='3' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='24' fill='none' stroke='#111' stroke-width='1.5'/><line x1='35' y1='35' x2='35' y2='13' stroke='#111' stroke-width='3'/><circle cx='35' cy='13' r='3' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='24' fill='none' stroke='#111' stroke-width='1.5'/><line x1='35' y1='35' x2='35' y2='57' stroke='#111' stroke-width='3'/><circle cx='35' cy='57' r='3' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='24' fill='none' stroke='#111' stroke-width='1.5'/><line x1='35' y1='35' x2='20' y2='20' stroke='#111' stroke-width='3'/><circle cx='20' cy='20' r='3' fill='#111'/></svg>"
        ],
        "answer": "B",
        "explanation": "Lompatan sudut jarum membesar secara **bertingkat** searah jarum jam (CW): dari $0^\\circ$ (atas) ke $45^\\circ$ ($+45^\\circ$), lalu ke $135^\\circ$ ($+90^\\circ$), lalu ke $270^\\circ$ atau arah kiri ($+135^\\circ$). Langkah berikutnya harus bertambah **$+180^\\circ$** dari arah kiri ($270^\\circ + 180^\\circ = 450^\\circ \\equiv \\mathbf{90^\\circ}$), yaitu menunjuk lurus ke **kanan** (**B**)."
      },
      {
        "pattern": "Serial Gerak Ganda Berlawanan Arah (CW vs CCW)",
        "question": "Lacak arah gerak titik hitam dan tanda tambah (+) secara terpisah pada deret berikut untuk menentukan gambar kelima: <svg viewBox='0 0 385 75' width='385' height='75'><rect width='385' height='75' fill='#fff'/><rect x='5' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='20' cy='18' r='5' fill='#111'/><line x1='55' y1='18' x2='65' y2='18' stroke='#111' stroke-width='2.5'/><line x1='60' y1='13' x2='60' y2='23' stroke='#111' stroke-width='2.5'/><rect x='81' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='136' cy='18' r='5' fill='#111'/><line x1='91' y1='18' x2='101' y2='18' stroke='#111' stroke-width='2.5'/><line x1='96' y1='13' x2='96' y2='23' stroke='#111' stroke-width='2.5'/><rect x='157' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='212' cy='58' r='5' fill='#111'/><line x1='167' y1='58' x2='177' y2='58' stroke='#111' stroke-width='2.5'/><line x1='172' y1='53' x2='172' y2='63' stroke='#111' stroke-width='2.5'/><rect x='233' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='248' cy='58' r='5' fill='#111'/><line x1='283' y1='58' x2='293' y2='58' stroke='#111' stroke-width='2.5'/><line x1='288' y1='53' x2='288' y2='63' stroke='#111' stroke-width='2.5'/><rect x='309' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2' stroke-dasharray='4,3'/><text x='344' y='46' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='54' cy='16' r='5' fill='#111'/><line x1='11' y1='16' x2='21' y2='16' stroke='#111' stroke-width='2.5'/><line x1='16' y1='11' x2='16' y2='21' stroke='#111' stroke-width='2.5'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='16' cy='16' r='5' fill='#111'/><line x1='11' y1='54' x2='21' y2='54' stroke='#111' stroke-width='2.5'/><line x1='16' y1='49' x2='16' y2='59' stroke='#111' stroke-width='2.5'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='54' cy='54' r='5' fill='#111'/><line x1='49' y1='16' x2='59' y2='16' stroke='#111' stroke-width='2.5'/><line x1='54' y1='11' x2='54' y2='21' stroke='#111' stroke-width='2.5'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='16' cy='16' r='5' fill='#111'/><line x1='49' y1='16' x2='59' y2='16' stroke='#111' stroke-width='2.5'/><line x1='54' y1='11' x2='54' y2='21' stroke='#111' stroke-width='2.5'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='16' cy='54' r='5' fill='#111'/><line x1='11' y1='16' x2='21' y2='16' stroke='#111' stroke-width='2.5'/><line x1='16' y1='11' x2='16' y2='21' stroke='#111' stroke-width='2.5'/></svg>"
        ],
        "answer": "D",
        "explanation": "Kedua unsur bergerak berlawanan arah: (1) **titik hitam** berpindah 1 sudut **searah jarum jam (CW)** dari kiri atas $\\to$ kanan atas $\\to$ kanan bawah $\\to$ kiri bawah $\\to$ **kiri atas**, sedangkan (2) **tanda tambah (+)** berpindah 1 sudut **berlawanan arah jarum jam (CCW)** dari kanan atas $\\to$ kiri atas $\\to$ kiri bawah $\\to$ kanan bawah $\\to$ **kanan atas** (**D**)."
      }
    ],
    "4": [
      {
        "pattern": "Pertukaran Lapisan Dalam-ke-Luar & Siklus 3 Warna",
        "question": "Amati perpindahan bangun dalam ke luar beserta siklus warnanya pada tiga kotak berikut untuk mengisi kotak keempat: <svg viewBox='0 0 310 75' width='310' height='75'><rect width='310' height='75' fill='#fff'/><rect x='5' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><rect x='17' y='15' width='46' height='46' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='40' cy='38' r='12' fill='#999' stroke='#111' stroke-width='2'/><rect x='81' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='116' cy='38' r='24' fill='#999' stroke='#111' stroke-width='2'/><polygon points='116,25 104,47 128,47' fill='#111' stroke='#111' stroke-width='2'/><rect x='157' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='192,13 167,58 217,58' fill='#111' stroke='#111' stroke-width='2'/><polygon points='192,31 203,43 192,55 181,43' fill='#fff' stroke='#111' stroke-width='2'/><rect x='233' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2' stroke-dasharray='4,3'/><text x='268' y='46' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,11 59,35 35,59 11,35' fill='#fff' stroke='#111' stroke-width='2'/><rect x='25' y='25' width='20' height='20' fill='#999' stroke='#111' stroke-width='2'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,11 59,35 35,59 11,35' fill='#111' stroke='#111' stroke-width='2'/><rect x='25' y='25' width='20' height='20' fill='#999' stroke='#111' stroke-width='2'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><rect x='13' y='13' width='44' height='44' fill='#999' stroke='#111' stroke-width='2'/><polygon points='35,23 47,35 35,47 23,35' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,11 59,35 35,59 11,35' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='11' fill='#111' stroke='#111' stroke-width='2'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,12 12,56 58,56' fill='#fff' stroke='#111' stroke-width='2'/><rect x='26' y='32' width='18' height='18' fill='#999' stroke='#111' stroke-width='2'/></svg>"
        ],
        "answer": "A",
        "explanation": "Bangun bagian dalam pada kotak ke-$k$ membesar menjadi **bingkai luar** pada kotak ke-$(k+1)$ dengan warna aslinya tetap terbawa (**belah ketupat putih** di kotak ke-3 menjadi bingkai luar **belah ketupat putih** di kotak ke-4). Sementara itu, siklus warna isi berulang **putih $\\to$ abu-abu $\\to$ hitam $\\to$ putih $\\to$ abu-abu**, sehingga isi dalamnya adalah **persegi abu-abu** (**A**)."
      },
      {
        "pattern": "Lapisan Dalam-ke-Luar & Siklus 3 Bentuk",
        "question": "Lacak perpindahan lapisan dalam ke luar dan pergantian warnanya untuk melengkapi kotak keempat pada deret berikut: <svg viewBox='0 0 310 75' width='310' height='75'><rect width='310' height='75' fill='#fff'/><rect x='5' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='40' cy='38' r='23' fill='#111' stroke='#111' stroke-width='2'/><rect x='29' y='27' width='22' height='22' fill='#fff' stroke='#111' stroke-width='2'/><rect x='81' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><rect x='93' y='15' width='46' height='46' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='116,25 104,47 128,47' fill='#111' stroke='#111' stroke-width='2'/><rect x='157' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='192,13 167,58 217,58' fill='#111' stroke='#111' stroke-width='2'/><circle cx='192' cy='44' r='10' fill='#fff' stroke='#111' stroke-width='2'/><rect x='233' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2' stroke-dasharray='4,3'/><text x='268' y='46' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='23' fill='#111' stroke='#111' stroke-width='2'/><rect x='24' y='24' width='22' height='22' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='23' fill='#fff' stroke='#111' stroke-width='2'/><rect x='24' y='24' width='22' height='22' fill='#111' stroke='#111' stroke-width='2'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='46' height='46' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='11' fill='#111' stroke='#111' stroke-width='2'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='23' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,23 23,45 47,45' fill='#111' stroke='#111' stroke-width='2'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,11 10,56 60,56' fill='#fff' stroke='#111' stroke-width='2'/><rect x='26' y='33' width='18' height='18' fill='#111' stroke='#111' stroke-width='2'/></svg>"
        ],
        "answer": "B",
        "explanation": "Lapisan terdalam pada panel ke-3 adalah **lingkaran putih**, sehingga kita langsung tahu bingkai luar panel ke-4 pasti **lingkaran putih** (mencoret opsi A, C, dan E). Karena urutan bentuk bersiklus **lingkaran $\\to$ persegi $\\to$ segitiga $\\to$ lingkaran $\\to$ persegi**, bangun dalamnya adalah **persegi hitam** (**B**)."
      }
    ],
    "5": [
      {
        "pattern": "Matriks 3x3 Aturan Gabungan / Overlay",
        "question": "Perhatikan penggabungan ruas garis di dalam kotak pada tiap baris matriks 3x3 berikut untuk menentukan isi kotak kanan bawah: <svg viewBox='0 0 190 190' width='190' height='190'><rect width='190' height='190' fill='#fff'/><rect x='5' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='15' y='15' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='15' y1='15' x2='55' y2='55' stroke='#111' stroke-width='2.5'/><rect x='65' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='75' y='15' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='115' y1='15' x2='75' y2='55' stroke='#111' stroke-width='2.5'/><rect x='125' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='135' y='15' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='135' y1='15' x2='175' y2='55' stroke='#111' stroke-width='2.5'/><line x1='175' y1='15' x2='135' y2='55' stroke='#111' stroke-width='2.5'/><rect x='5' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='15' y='75' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='35' y1='75' x2='35' y2='115' stroke='#111' stroke-width='2.5'/><rect x='65' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='75' y='75' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='75' y1='95' x2='115' y2='95' stroke='#111' stroke-width='2.5'/><rect x='125' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='135' y='75' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='155' y1='75' x2='155' y2='115' stroke='#111' stroke-width='2.5'/><line x1='135' y1='95' x2='175' y2='95' stroke='#111' stroke-width='2.5'/><rect x='5' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='15' y='135' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='15' y1='135' x2='55' y2='175' stroke='#111' stroke-width='2.5'/><line x1='15' y1='155' x2='55' y2='155' stroke='#111' stroke-width='2.5'/><rect x='65' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='75' y='135' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='95' y1='135' x2='95' y2='175' stroke='#111' stroke-width='2.5'/><rect x='125' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><text x='155' y='163' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='10' y='10' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='10' y1='10' x2='50' y2='50' stroke='#111' stroke-width='2.5'/><line x1='50' y1='10' x2='10' y2='50' stroke='#111' stroke-width='2.5'/><line x1='10' y1='30' x2='50' y2='30' stroke='#111' stroke-width='2.5'/><line x1='30' y1='10' x2='30' y2='50' stroke='#111' stroke-width='2.5'/></svg>",
          "B. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='10' y='10' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='50' y1='10' x2='10' y2='50' stroke='#111' stroke-width='2.5'/><line x1='10' y1='30' x2='50' y2='30' stroke='#111' stroke-width='2.5'/><line x1='30' y1='10' x2='30' y2='50' stroke='#111' stroke-width='2.5'/></svg>",
          "C. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='10' y='10' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='10' y1='10' x2='50' y2='50' stroke='#111' stroke-width='2.5'/><line x1='10' y1='30' x2='50' y2='30' stroke='#111' stroke-width='2.5'/><line x1='30' y1='10' x2='30' y2='50' stroke='#111' stroke-width='2.5'/></svg>",
          "D. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='10' y='10' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='10' y1='10' x2='50' y2='50' stroke='#111' stroke-width='2.5'/><line x1='30' y1='10' x2='30' y2='50' stroke='#111' stroke-width='2.5'/></svg>",
          "E. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='10' y='10' width='40' height='40' fill='none' stroke='#111' stroke-width='1.5'/><line x1='10' y1='30' x2='50' y2='30' stroke='#111' stroke-width='2.5'/><line x1='30' y1='10' x2='30' y2='50' stroke='#111' stroke-width='2.5'/></svg>"
        ],
        "answer": "C",
        "explanation": "Kotak ketiga pada setiap baris merupakan **Gabungan / Overlay ($\\cup$)** seluruh ruas garis dari kotak pertama dan kotak kedua. Pada Baris 3, kotak pertama memuat **diagonal kiri-atas ke kanan-bawah ditambah garis mendatar**, lalu digabung dengan **garis tegak** dari kotak kedua sehingga menghasilkan ketiga ruas garis tersebut tampil bersama-sama (**C**)."
      },
      {
        "pattern": "Matriks 3x3 Aturan Irisan Petak Hitam",
        "question": "Perhatikan pola gabungan petak hitam pada setiap baris matriks 3x3 di bawah ini, lalu pilih gambar yang tepat untuk sel kanan bawah: <svg viewBox='0 0 190 190' width='190' height='190'><rect width='190' height='190' fill='#fff'/><rect x='5' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='17' y='17' width='18' height='18' fill='#111' stroke='#111'/><rect x='35' y='17' width='18' height='18' fill='#111' stroke='#111'/><rect x='17' y='35' width='18' height='18' fill='#111' stroke='#111'/><rect x='35' y='35' width='18' height='18' fill='#fff' stroke='#111'/><rect x='65' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='77' y='17' width='18' height='18' fill='#fff' stroke='#111'/><rect x='95' y='17' width='18' height='18' fill='#111' stroke='#111'/><rect x='77' y='35' width='18' height='18' fill='#111' stroke='#111'/><rect x='95' y='35' width='18' height='18' fill='#111' stroke='#111'/><rect x='125' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='137' y='17' width='18' height='18' fill='#fff' stroke='#111'/><rect x='155' y='17' width='18' height='18' fill='#111' stroke='#111'/><rect x='137' y='35' width='18' height='18' fill='#111' stroke='#111'/><rect x='155' y='35' width='18' height='18' fill='#fff' stroke='#111'/><rect x='5' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='17' y='77' width='18' height='18' fill='#111' stroke='#111'/><rect x='35' y='77' width='18' height='18' fill='#fff' stroke='#111'/><rect x='17' y='95' width='18' height='18' fill='#fff' stroke='#111'/><rect x='35' y='95' width='18' height='18' fill='#111' stroke='#111'/><rect x='65' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='77' y='77' width='18' height='18' fill='#111' stroke='#111'/><rect x='95' y='77' width='18' height='18' fill='#111' stroke='#111'/><rect x='77' y='95' width='18' height='18' fill='#fff' stroke='#111'/><rect x='95' y='95' width='18' height='18' fill='#111' stroke='#111'/><rect x='125' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='137' y='77' width='18' height='18' fill='#111' stroke='#111'/><rect x='155' y='77' width='18' height='18' fill='#fff' stroke='#111'/><rect x='137' y='95' width='18' height='18' fill='#fff' stroke='#111'/><rect x='155' y='95' width='18' height='18' fill='#111' stroke='#111'/><rect x='5' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='17' y='137' width='18' height='18' fill='#111' stroke='#111'/><rect x='35' y='137' width='18' height='18' fill='#111' stroke='#111'/><rect x='17' y='155' width='18' height='18' fill='#fff' stroke='#111'/><rect x='35' y='155' width='18' height='18' fill='#111' stroke='#111'/><rect x='65' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='77' y='137' width='18' height='18' fill='#fff' stroke='#111'/><rect x='95' y='137' width='18' height='18' fill='#111' stroke='#111'/><rect x='77' y='155' width='18' height='18' fill='#111' stroke='#111'/><rect x='95' y='155' width='18' height='18' fill='#fff' stroke='#111'/><rect x='125' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><text x='155' y='163' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='18' height='18' fill='#fff' stroke='#111'/><rect x='30' y='12' width='18' height='18' fill='#111' stroke='#111'/><rect x='12' y='30' width='18' height='18' fill='#fff' stroke='#111'/><rect x='30' y='30' width='18' height='18' fill='#fff' stroke='#111'/></svg>",
          "B. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='18' height='18' fill='#111' stroke='#111'/><rect x='30' y='12' width='18' height='18' fill='#111' stroke='#111'/><rect x='12' y='30' width='18' height='18' fill='#111' stroke='#111'/><rect x='30' y='30' width='18' height='18' fill='#111' stroke='#111'/></svg>",
          "C. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='18' height='18' fill='#111' stroke='#111'/><rect x='30' y='12' width='18' height='18' fill='#fff' stroke='#111'/><rect x='12' y='30' width='18' height='18' fill='#111' stroke='#111'/><rect x='30' y='30' width='18' height='18' fill='#111' stroke='#111'/></svg>",
          "D. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='18' height='18' fill='#111' stroke='#111'/><rect x='30' y='12' width='18' height='18' fill='#111' stroke='#111'/><rect x='12' y='30' width='18' height='18' fill='#fff' stroke='#111'/><rect x='30' y='30' width='18' height='18' fill='#fff' stroke='#111'/></svg>",
          "E. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='18' height='18' fill='#fff' stroke='#111'/><rect x='30' y='12' width='18' height='18' fill='#fff' stroke='#111'/><rect x='12' y='30' width='18' height='18' fill='#111' stroke='#111'/><rect x='30' y='30' width='18' height='18' fill='#fff' stroke='#111'/></svg>"
        ],
        "answer": "A",
        "explanation": "Tiap baris menggunakan aturan **Irisan ($\\cap$)**: hanya petak kecil yang berwarna **hitam di Kolom 1 sekaligus hitam di Kolom 2** yang tetap berwarna hitam pada Kolom 3. Pada Baris 3, satu-satunya petak yang sama-sama hitam di Kolom 1 dan Kolom 2 adalah petak **kanan atas** (**A**)."
      }
    ],
    "6": [
      {
        "pattern": "Matriks 3x3 Aturan XOR pada Ruas Garis",
        "question": "Cermati hubungan antara kolom pertama, kedua, dan ketiga pada matriks 3x3 berikut untuk menentukan isi kotak bertanda tanya: <svg viewBox='0 0 190 190' width='190' height='190'><rect width='190' height='190' fill='#fff'/><rect x='5' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='35' y1='35' x2='35' y2='15' stroke='#111' stroke-width='3'/><line x1='35' y1='35' x2='55' y2='35' stroke='#111' stroke-width='3'/><rect x='65' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='95' y1='35' x2='115' y2='35' stroke='#111' stroke-width='3'/><line x1='95' y1='35' x2='95' y2='55' stroke='#111' stroke-width='3'/><rect x='125' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='155' y1='35' x2='155' y2='15' stroke='#111' stroke-width='3'/><line x1='155' y1='35' x2='155' y2='55' stroke='#111' stroke-width='3'/><rect x='5' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='35' y1='95' x2='15' y2='95' stroke='#111' stroke-width='3'/><line x1='35' y1='95' x2='35' y2='75' stroke='#111' stroke-width='3'/><line x1='35' y1='95' x2='55' y2='95' stroke='#111' stroke-width='3'/><rect x='65' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='95' y1='95' x2='95' y2='75' stroke='#111' stroke-width='3'/><line x1='95' y1='95' x2='95' y2='115' stroke='#111' stroke-width='3'/><rect x='125' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='155' y1='95' x2='135' y2='95' stroke='#111' stroke-width='3'/><line x1='155' y1='95' x2='175' y2='95' stroke='#111' stroke-width='3'/><line x1='155' y1='95' x2='155' y2='115' stroke='#111' stroke-width='3'/><rect x='5' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='35' y1='155' x2='35' y2='135' stroke='#111' stroke-width='3'/><line x1='35' y1='155' x2='15' y2='155' stroke='#111' stroke-width='3'/><line x1='35' y1='155' x2='35' y2='175' stroke='#111' stroke-width='3'/><rect x='65' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='95' y1='155' x2='75' y2='155' stroke='#111' stroke-width='3'/><line x1='95' y1='155' x2='115' y2='155' stroke='#111' stroke-width='3'/><rect x='125' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><text x='155' y='163' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='30' y1='30' x2='30' y2='10' stroke='#111' stroke-width='3'/><line x1='30' y1='30' x2='10' y2='30' stroke='#111' stroke-width='3'/><line x1='30' y1='30' x2='30' y2='50' stroke='#111' stroke-width='3'/><line x1='30' y1='30' x2='50' y2='30' stroke='#111' stroke-width='3'/></svg>",
          "B. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='30' y1='30' x2='10' y2='30' stroke='#111' stroke-width='3'/></svg>",
          "C. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='30' y1='30' x2='30' y2='10' stroke='#111' stroke-width='3'/><line x1='30' y1='30' x2='10' y2='30' stroke='#111' stroke-width='3'/><line x1='30' y1='30' x2='50' y2='30' stroke='#111' stroke-width='3'/></svg>",
          "D. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='30' y1='30' x2='30' y2='10' stroke='#111' stroke-width='3'/><line x1='30' y1='30' x2='30' y2='50' stroke='#111' stroke-width='3'/><line x1='30' y1='30' x2='50' y2='30' stroke='#111' stroke-width='3'/></svg>",
          "E. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='30' y1='30' x2='30' y2='50' stroke='#111' stroke-width='3'/><line x1='30' y1='30' x2='50' y2='30' stroke='#111' stroke-width='3'/></svg>"
        ],
        "answer": "D",
        "explanation": "Tiap baris mengikuti aturan **XOR ($\\oplus$)**: ruas garis dari titik pusat yang muncul di **kedua kotak** (Kolom 1 dan Kolom 2) akan **saling menghilangkan**, sedangkan ruas yang hanya ada di salah satu kotak tetap bertahan. Pada Baris 3, ruas **kiri** muncul di Kolom 1 dan Kolom 2 sehingga hilang, menyisakan ruas **atas, bawah, dan kanan** (**D**)."
      },
      {
        "pattern": "Matriks 3x3 Aturan XOR pada Petak Hitam-Putih",
        "question": "Berdasarkan aturan operasi XOR pada setiap baris matriks 3x3 di bawah ini, pilih gambar yang tepat mengisi sel kanan bawah: <svg viewBox='0 0 190 190' width='190' height='190'><rect width='190' height='190' fill='#fff'/><rect x='5' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='14' y='28' width='14' height='14' fill='#111' stroke='#111'/><rect x='28' y='28' width='14' height='14' fill='#111' stroke='#111'/><rect x='42' y='28' width='14' height='14' fill='#fff' stroke='#111'/><rect x='65' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='74' y='28' width='14' height='14' fill='#fff' stroke='#111'/><rect x='88' y='28' width='14' height='14' fill='#111' stroke='#111'/><rect x='102' y='28' width='14' height='14' fill='#111' stroke='#111'/><rect x='125' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='134' y='28' width='14' height='14' fill='#111' stroke='#111'/><rect x='148' y='28' width='14' height='14' fill='#fff' stroke='#111'/><rect x='162' y='28' width='14' height='14' fill='#111' stroke='#111'/><rect x='5' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='14' y='88' width='14' height='14' fill='#111' stroke='#111'/><rect x='28' y='88' width='14' height='14' fill='#fff' stroke='#111'/><rect x='42' y='88' width='14' height='14' fill='#111' stroke='#111'/><rect x='65' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='74' y='88' width='14' height='14' fill='#111' stroke='#111'/><rect x='88' y='88' width='14' height='14' fill='#111' stroke='#111'/><rect x='102' y='88' width='14' height='14' fill='#fff' stroke='#111'/><rect x='125' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='134' y='88' width='14' height='14' fill='#fff' stroke='#111'/><rect x='148' y='88' width='14' height='14' fill='#111' stroke='#111'/><rect x='162' y='88' width='14' height='14' fill='#111' stroke='#111'/><rect x='5' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='14' y='148' width='14' height='14' fill='#fff' stroke='#111'/><rect x='28' y='148' width='14' height='14' fill='#111' stroke='#111'/><rect x='42' y='148' width='14' height='14' fill='#111' stroke='#111'/><rect x='65' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='74' y='148' width='14' height='14' fill='#111' stroke='#111'/><rect x='88' y='148' width='14' height='14' fill='#111' stroke='#111'/><rect x='102' y='148' width='14' height='14' fill='#fff' stroke='#111'/><rect x='125' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><text x='155' y='163' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='9' y='23' width='14' height='14' fill='#111' stroke='#111'/><rect x='23' y='23' width='14' height='14' fill='#fff' stroke='#111'/><rect x='37' y='23' width='14' height='14' fill='#111' stroke='#111'/></svg>",
          "B. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='9' y='23' width='14' height='14' fill='#111' stroke='#111'/><rect x='23' y='23' width='14' height='14' fill='#111' stroke='#111'/><rect x='37' y='23' width='14' height='14' fill='#111' stroke='#111'/></svg>",
          "C. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='9' y='23' width='14' height='14' fill='#fff' stroke='#111'/><rect x='23' y='23' width='14' height='14' fill='#111' stroke='#111'/><rect x='37' y='23' width='14' height='14' fill='#fff' stroke='#111'/></svg>",
          "D. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='9' y='23' width='14' height='14' fill='#111' stroke='#111'/><rect x='23' y='23' width='14' height='14' fill='#111' stroke='#111'/><rect x='37' y='23' width='14' height='14' fill='#fff' stroke='#111'/></svg>",
          "E. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='9' y='23' width='14' height='14' fill='#fff' stroke='#111'/><rect x='23' y='23' width='14' height='14' fill='#fff' stroke='#111'/><rect x='37' y='23' width='14' height='14' fill='#111' stroke='#111'/></svg>"
        ],
        "answer": "A",
        "explanation": "Dengan aturan **XOR ($\\oplus$)**: petak kecil yang sama-sama hitam di Kolom 1 dan Kolom 2 saling menghilangkan menjadi **putih**, sedangkan yang berbeda warna menjadi **hitam**. Pada Baris 3, petak tengah sama-sama hitam sehingga berubah menjadi putih, menyisakan **petak kiri dan kanan berwarna hitam** (**A**)."
      }
    ],
    "7": [
      {
        "pattern": "Matriks 3x3 Hukum Sudoku 3-Variabel (Titik)",
        "question": "Gunakan aturan distribusi satu kemunculan tiap baris dan kolom pada matriks 3x3 berikut untuk menentukan sel bertanda tanya: <svg viewBox='0 0 190 190' width='190' height='190'><rect width='190' height='190' fill='#fff'/><rect x='5' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='20' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='3' fill='#111'/><rect x='65' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='77' y='17' width='36' height='36' fill='#999' stroke='#111' stroke-width='2'/><circle cx='89' cy='35' r='3' fill='#111'/><circle cx='101' cy='35' r='3' fill='#111'/><rect x='125' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='155,15 135,53 175,53' fill='#111' stroke='#111' stroke-width='2'/><rect x='5' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='17' y='77' width='36' height='36' fill='#111' stroke='#111' stroke-width='2'/><rect x='65' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='95,75 75,113 115,113' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='95' cy='101' r='3' fill='#111'/><rect x='125' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='155' cy='95' r='20' fill='#999' stroke='#111' stroke-width='2'/><circle cx='149' cy='95' r='3' fill='#111'/><circle cx='161' cy='95' r='3' fill='#111'/><rect x='5' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,135 15,173 55,173' fill='#999' stroke='#111' stroke-width='2'/><circle cx='29' cy='161' r='3' fill='#111'/><circle cx='41' cy='161' r='3' fill='#111'/><rect x='65' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='95' cy='155' r='20' fill='#111' stroke='#111' stroke-width='2'/><rect x='125' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><text x='155' y='163' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='36' height='36' fill='#999' stroke='#111' stroke-width='2'/><circle cx='30' cy='30' r='3' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='36' height='36' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='24' cy='30' r='3' fill='#111'/><circle cx='36' cy='30' r='3' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='30' cy='30' r='20' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='30' cy='30' r='3' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='30,10 10,48 50,48' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='30' cy='36' r='3' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='36' height='36' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='30' cy='30' r='3' fill='#111'/></svg>"
        ],
        "answer": "E",
        "explanation": "Setiap baris dan kolom memuat tepat 1 kemunculan dari 3 bangun (**lingkaran, persegi, segitiga**), 3 warna (**putih, abu-abu, hitam**), dan 3 jumlah titik (**0, 1, 2 titik**). Pada Baris 3 sudah ada segitiga abu-abu (2 titik) dan lingkaran hitam (0 titik), sehingga sel `?` wajib berisi **persegi putih dengan 1 titik** (**E**)."
      },
      {
        "pattern": "Matriks 3x3 Hukum Sudoku 3-Variabel (Simbol)",
        "question": "Daftar atribut yang belum muncul pada baris dan kolom ketiga matriks 3x3 berikut untuk menentukan sel bertanda tanya: <svg viewBox='0 0 190 190' width='190' height='190'><rect width='190' height='190' fill='#fff'/><rect x='5' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,15 55,35 35,55 15,35' fill='#fff' stroke='#111' stroke-width='2'/><line x1='29' y1='35' x2='41' y2='35' stroke='#111' stroke-width='2'/><line x1='35' y1='29' x2='35' y2='41' stroke='#111' stroke-width='2'/><rect x='65' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='95' cy='35' r='19' fill='#999' stroke='#111' stroke-width='2'/><line x1='89' y1='35' x2='101' y2='35' stroke='#111' stroke-width='2'/><rect x='125' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='137' y='17' width='36' height='36' fill='#111' stroke='#111' stroke-width='2'/><circle cx='155' cy='35' r='3.5' fill='#fff'/><rect x='5' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='95' r='19' fill='#111' stroke='#111' stroke-width='2'/><circle cx='35' cy='95' r='3.5' fill='#fff'/><rect x='65' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='77' y='77' width='36' height='36' fill='#fff' stroke='#111' stroke-width='2'/><line x1='89' y1='95' x2='101' y2='95' stroke='#111' stroke-width='2'/><line x1='95' y1='89' x2='95' y2='101' stroke='#111' stroke-width='2'/><rect x='125' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='155,75 175,95 155,115 135,95' fill='#999' stroke='#111' stroke-width='2'/><line x1='149' y1='95' x2='161' y2='95' stroke='#111' stroke-width='2'/><rect x='5' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='17' y='137' width='36' height='36' fill='#999' stroke='#111' stroke-width='2'/><line x1='29' y1='155' x2='41' y2='155' stroke='#111' stroke-width='2'/><rect x='65' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='95,135 115,155 95,175 75,155' fill='#111' stroke='#111' stroke-width='2'/><circle cx='95' cy='155' r='3.5' fill='#fff'/><rect x='125' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><text x='155' y='163' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='30' cy='30' r='19' fill='#fff' stroke='#111' stroke-width='2'/><line x1='24' y1='30' x2='36' y2='30' stroke='#111' stroke-width='2'/><line x1='30' y1='24' x2='30' y2='36' stroke='#111' stroke-width='2'/></svg>",
          "B. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='30' cy='30' r='19' fill='#999' stroke='#111' stroke-width='2'/><line x1='24' y1='30' x2='36' y2='30' stroke='#111' stroke-width='2'/><line x1='30' y1='24' x2='30' y2='36' stroke='#111' stroke-width='2'/></svg>",
          "C. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='30' cy='30' r='19' fill='#fff' stroke='#111' stroke-width='2'/><line x1='24' y1='30' x2='36' y2='30' stroke='#111' stroke-width='2'/></svg>",
          "D. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='36' height='36' fill='#fff' stroke='#111' stroke-width='2'/><line x1='24' y1='30' x2='36' y2='30' stroke='#111' stroke-width='2'/><line x1='30' y1='24' x2='30' y2='36' stroke='#111' stroke-width='2'/></svg>",
          "E. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='30,11 49,30 30,49 11,30' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='30' cy='30' r='3.5' fill='#111'/></svg>"
        ],
        "answer": "A",
        "explanation": "Pada Baris 3 dan Kolom 3 sudah muncul bentuk persegi dan belah ketupat (tersisa **lingkaran**), warna abu-abu dan hitam (tersisa **putih**), serta simbol minus dan titik (tersisa **tanda tambah `+`**). Gabungan ketiga ciri yang belum muncul tersebut menghasilkan **lingkaran putih bertanda tambah** (**A**)."
      }
    ],
    "8": [
      {
        "pattern": "Matriks 3x3 Pengurangan Jumlah Titik",
        "question": "Hitung selisih banyak titik hitam pada setiap baris matriks 3x3 berikut untuk menentukan isi sel bertanda tanya: <svg viewBox='0 0 190 190' width='190' height='190'><rect width='190' height='190' fill='#fff'/><rect x='5' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='23' cy='23' r='3.5' fill='#111'/><circle cx='47' cy='23' r='3.5' fill='#111'/><circle cx='35' cy='35' r='3.5' fill='#111'/><circle cx='23' cy='47' r='3.5' fill='#111'/><circle cx='47' cy='47' r='3.5' fill='#111'/><rect x='65' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='85' cy='35' r='3.5' fill='#111'/><circle cx='105' cy='35' r='3.5' fill='#111'/><rect x='125' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='143' cy='35' r='3.5' fill='#111'/><circle cx='155' cy='35' r='3.5' fill='#111'/><circle cx='167' cy='35' r='3.5' fill='#111'/><rect x='5' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='23' cy='83' r='3.5' fill='#111'/><circle cx='35' cy='83' r='3.5' fill='#111'/><circle cx='47' cy='83' r='3.5' fill='#111'/><circle cx='23' cy='107' r='3.5' fill='#111'/><circle cx='35' cy='107' r='3.5' fill='#111'/><circle cx='47' cy='107' r='3.5' fill='#111'/><rect x='65' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='83' cy='83' r='3.5' fill='#111'/><circle cx='107' cy='83' r='3.5' fill='#111'/><circle cx='83' cy='107' r='3.5' fill='#111'/><circle cx='107' cy='107' r='3.5' fill='#111'/><rect x='125' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='145' cy='95' r='3.5' fill='#111'/><circle cx='165' cy='95' r='3.5' fill='#111'/><rect x='5' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='23' cy='143' r='3.5' fill='#111'/><circle cx='47' cy='143' r='3.5' fill='#111'/><circle cx='35' cy='155' r='3.5' fill='#111'/><circle cx='23' cy='167' r='3.5' fill='#111'/><circle cx='47' cy='167' r='3.5' fill='#111'/><rect x='65' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='95' cy='155' r='3.5' fill='#111'/><rect x='125' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><text x='155' y='163' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='18' cy='30' r='3.5' fill='#111'/><circle cx='30' cy='30' r='3.5' fill='#111'/><circle cx='42' cy='30' r='3.5' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='20' cy='20' r='3.5' fill='#111'/><circle cx='40' cy='20' r='3.5' fill='#111'/><circle cx='20' cy='40' r='3.5' fill='#111'/><circle cx='40' cy='40' r='3.5' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='18' cy='18' r='3.5' fill='#111'/><circle cx='42' cy='18' r='3.5' fill='#111'/><circle cx='30' cy='30' r='3.5' fill='#111'/><circle cx='18' cy='42' r='3.5' fill='#111'/><circle cx='42' cy='42' r='3.5' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='18' cy='18' r='3.5' fill='#111'/><circle cx='30' cy='18' r='3.5' fill='#111'/><circle cx='42' cy='18' r='3.5' fill='#111'/><circle cx='18' cy='42' r='3.5' fill='#111'/><circle cx='30' cy='42' r='3.5' fill='#111'/><circle cx='42' cy='42' r='3.5' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='22' cy='30' r='3.5' fill='#111'/><circle cx='38' cy='30' r='3.5' fill='#111'/></svg>"
        ],
        "answer": "B",
        "explanation": "Operasi hitungan angka tiap baris adalah **pengurangan jumlah titik**: $\\text{Kolom 1} - \\text{Kolom 2} = \\text{Kolom 3}$. Cek Baris 1 ($5 - 2 = 3$ titik) dan Baris 2 ($6 - 4 = 2$ titik). Maka pada Baris 3 diperoleh $5 - 1 = \\mathbf{4}$ titik (**B**)."
      }
    ],
    "9": [
      {
        "pattern": "Eliminasi Cepat Satu Ciri pada Deret Gambar",
        "question": "Gunakan teknik eliminasi satu ciri utama untuk menentukan gambar keempat pada rangkaian kotak berikut: <svg viewBox='0 0 310 75' width='310' height='75'><rect width='310' height='75' fill='#fff'/><rect x='5' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='40,12 15,58 65,58' fill='none' stroke='#111' stroke-width='2'/><line x1='40' y1='49' x2='40' y2='31' stroke='#111' stroke-width='2.5'/><polyline points='35,36 40,31 45,36' fill='none' stroke='#111' stroke-width='2.5'/><rect x='81' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><rect x='93' y='15' width='46' height='46' fill='none' stroke='#111' stroke-width='2'/><line x1='125' y1='38' x2='107' y2='38' stroke='#111' stroke-width='2.5'/><polyline points='112,33 107,38 112,43' fill='none' stroke='#111' stroke-width='2.5'/><rect x='157' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='192,13 216,30 207,58 177,58 168,30' fill='none' stroke='#111' stroke-width='2'/><line x1='192' y1='29' x2='192' y2='47' stroke='#111' stroke-width='2.5'/><polyline points='187,42 192,47 197,42' fill='none' stroke='#111' stroke-width='2.5'/><rect x='233' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2' stroke-dasharray='4,3'/><text x='268' y='46' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,11 56,23 56,47 35,59 14,47 14,23' fill='none' stroke='#111' stroke-width='2'/><line x1='44' y1='35' x2='26' y2='35' stroke='#111' stroke-width='2.5'/><polyline points='31,30 26,35 31,40' fill='none' stroke='#111' stroke-width='2.5'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,11 58,28 49,56 21,56 12,28' fill='none' stroke='#111' stroke-width='2'/><line x1='26' y1='35' x2='44' y2='35' stroke='#111' stroke-width='2.5'/><polyline points='39,30 44,35 39,40' fill='none' stroke='#111' stroke-width='2.5'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,11 56,23 56,47 35,59 14,47 14,23' fill='none' stroke='#111' stroke-width='2'/><line x1='35' y1='44' x2='35' y2='26' stroke='#111' stroke-width='2.5'/><polyline points='30,31 35,26 40,31' fill='none' stroke='#111' stroke-width='2.5'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,11 56,23 56,47 35,59 14,47 14,23' fill='none' stroke='#111' stroke-width='2'/><line x1='26' y1='35' x2='44' y2='35' stroke='#111' stroke-width='2.5'/><polyline points='39,30 44,35 39,40' fill='none' stroke='#111' stroke-width='2.5'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='35' cy='35' r='23' fill='none' stroke='#111' stroke-width='2'/><line x1='26' y1='35' x2='44' y2='35' stroke='#111' stroke-width='2.5'/><polyline points='39,30 44,35 39,40' fill='none' stroke='#111' stroke-width='2.5'/></svg>"
        ],
        "answer": "D",
        "explanation": "Kunci ciri pertama: jumlah sisi bangun luar bertambah $+1$ ($3 \\to 4 \\to 5 \\to \\mathbf{6}$ sisi atau segi enam), sehingga opsi B dan E langsung tercoret. Kunci ciri kedua pada opsi tersisa: panah di tengah berputar **$90^\\circ$ berlawanan arah jarum jam (CCW)** (atas $\\to$ kiri $\\to$ bawah $\\to$ **kanan**), menyisakan **D**."
      },
      {
        "pattern": "Eliminasi Cepat Sudoku 2-Variabel",
        "question": "Terapkan pengecekan cepat baris dan kolom pada matriks 3x3 berikut untuk menemukan isi sel bertanda tanya: <svg viewBox='0 0 190 190' width='190' height='190'><rect width='190' height='190' fill='#fff'/><rect x='5' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M17,42 A18,18 0 0,1 53,42 Z' fill='#fff' stroke='#111' stroke-width='2'/><rect x='65' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M88,17 A18,18 0 0,1 88,53 Z' fill='#999' stroke='#111' stroke-width='2'/><rect x='125' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M137,28 A18,18 0 0,0 173,28 Z' fill='#111' stroke='#111' stroke-width='2'/><rect x='5' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M28,77 A18,18 0 0,1 28,113 Z' fill='#111' stroke='#111' stroke-width='2'/><rect x='65' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M77,88 A18,18 0 0,0 113,88 Z' fill='#fff' stroke='#111' stroke-width='2'/><rect x='125' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M137,102 A18,18 0 0,1 173,102 Z' fill='#999' stroke='#111' stroke-width='2'/><rect x='5' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M17,148 A18,18 0 0,0 53,148 Z' fill='#999' stroke='#111' stroke-width='2'/><rect x='65' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M77,162 A18,18 0 0,1 113,162 Z' fill='#111' stroke='#111' stroke-width='2'/><rect x='125' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><text x='155' y='163' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M23,12 A18,18 0 0,1 23,48 Z' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "B. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M23,12 A18,18 0 0,1 23,48 Z' fill='#999' stroke='#111' stroke-width='2'/></svg>",
          "C. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M12,37 A18,18 0 0,1 48,37 Z' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "D. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M12,23 A18,18 0 0,0 48,23 Z' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "E. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><path d='M23,12 A18,18 0 0,1 23,48 Z' fill='#111' stroke='#111' stroke-width='2'/></svg>"
        ],
        "answer": "A",
        "explanation": "Dengan trik cepat Sudoku 2 ciri, setiap baris dan kolom wajib memiliki 1 setengah lingkaran menghadap **atas, kanan, bawah** serta 1 warna **putih, abu-abu, hitam**. Pada Baris 3 dan Kolom 3, arah yang belum muncul adalah menghadap **kanan** dan warna yang belum muncul adalah **putih** (**A**)."
      }
    ],
    "10": [
      {
        "pattern": "Figural Analogi Berpasangan (A : B = C : D)",
        "question": "Amati hubungan perubahan dari gambar pertama ke kedua pada pasangan kiri, lalu terapkan pola yang sama untuk gambar keempat: <svg viewBox='0 0 340 75' width='340' height='75'><rect width='340' height='75' fill='#fff'/><rect x='5' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='25,20 57,38 25,56' fill='#111' stroke='#111' stroke-width='2'/><rect x='83' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='100,23 136,23 118,55' fill='#fff' stroke='#111' stroke-width='2'/><text x='170' y='44' font-size='22' font-weight='bold' text-anchor='middle' fill='#111'>::</text><rect x='187' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='202,38 220,22 242,22 242,54 220,54' fill='#fff' stroke='#111' stroke-width='2'/><rect x='265' y='3' width='70' height='70' fill='#fff' stroke='#111' stroke-width='2' stroke-dasharray='4,3'/><text x='300' y='46' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,15 51,33 51,55 19,55 19,33' fill='#fff' stroke='#111' stroke-width='2'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='19,15 51,15 51,37 35,55 19,37' fill='#111' stroke='#111' stroke-width='2'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='35,15 51,33 51,55 19,55 19,33' fill='#111' stroke='#111' stroke-width='2'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='15,19 37,19 55,35 37,51 15,51' fill='#111' stroke='#111' stroke-width='2'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polygon points='15,35 33,19 55,19 55,51 33,51' fill='#111' stroke='#111' stroke-width='2'/></svg>"
        ],
        "answer": "C",
        "explanation": "Catat dua perubahan dari gambar ke-1 ke ke-2: (1) bangun berputar **$90^\\circ$ searah jarum jam (CW)** dari menghadap kanan menjadi menghadap bawah, dan (2) terjadi **pembalikan warna** dari hitam menjadi putih. Jika segilima putih yang menghadap **kiri** diputar $90^\\circ$ CW, ujungnya menghadap **atas** dan warnanya berbalik menjadi **hitam** (**C**)."
      },
      {
        "pattern": "Figural Ketidaksamaan (Putaran vs Pencerminan)",
        "question": "Empat dari lima gambar berikut merupakan hasil rotasi murni dari bangun yang sama; temukan satu gambar anomali yang merupakan hasil pencerminan: <svg viewBox='0 0 240 42' width='240' height='42'><rect width='240' height='42' fill='#fff'/><rect x='2' y='2' width='236' height='38' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='120' y='25' font-size='12' font-weight='bold' text-anchor='middle' fill='#111'>Bandingkan orientasi siku L & posisi titik hitam</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='35,16 35,54 50,54' fill='none' stroke='#111' stroke-width='3'/><circle cx='24' cy='22' r='4.5' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='54,35 16,35 16,50' fill='none' stroke='#111' stroke-width='3'/><circle cx='48' cy='24' r='4.5' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='35,54 35,16 20,16' fill='none' stroke='#111' stroke-width='3'/><circle cx='46' cy='48' r='4.5' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='16,35 54,35 54,20' fill='none' stroke='#111' stroke-width='3'/><circle cx='22' cy='46' r='4.5' fill='#111'/></svg>",
          "E. <svg viewBox='0 0 70 70' width='70' height='70'><rect width='70' height='70' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='35,16 35,54 20,54' fill='none' stroke='#111' stroke-width='3'/><circle cx='46' cy='22' r='4.5' fill='#111'/></svg>"
        ],
        "answer": "E",
        "explanation": "Gunakan metode telusur dari ujung kaki pendek menuju sudut siku lalu ke ujung panjang: pada **A** ($0^\\circ$), **B** (putaran $90^\\circ$ CW), **C** (putaran $180^\\circ$), dan **D** (putaran $270^\\circ$ CW), belokan selalu mengarah **ke kanan** dengan titik hitam di sisi kiri batang. Pada **E**, belokan berbalik **ke kiri** karena hasil **pencerminan** (**E**)."
      }
    ],
    "11": [
      {
        "pattern": "Urutan Lurus (Antrean / Ranking)",
        "question": "Lima orang (Adi, Budi, Cici, Dina, Rina) mengantre di loket nomor 1 (paling depan) sampai 5 seperti bagan berikut. Jika Cici berdiri tepat di belakang Budi, sedangkan Rina berada di depan Dina namun tidak bersebelahan dengan Budi, maka Rina menempati posisi mana? <svg viewBox='0 0 330 70' width='330' height='70'><rect width='330' height='70' fill='#fff'/><rect x='10' y='12' width='56' height='46' fill='#fff' stroke='#111' stroke-width='2'/><text x='38' y='30' font-size='11' text-anchor='middle' fill='#111'>Loket 1</text><text x='38' y='48' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>Budi</text><rect x='74' y='12' width='56' height='46' fill='#fff' stroke='#111' stroke-width='2'/><text x='102' y='30' font-size='11' text-anchor='middle' fill='#111'>Loket 2</text><text x='102' y='48' font-size='13' text-anchor='middle' fill='#111'>...</text><rect x='138' y='12' width='56' height='46' fill='#fff' stroke='#111' stroke-width='2'/><text x='166' y='30' font-size='11' text-anchor='middle' fill='#111'>Loket 3</text><text x='166' y='48' font-size='13' text-anchor='middle' fill='#111'>...</text><rect x='202' y='12' width='56' height='46' fill='#fff' stroke='#111' stroke-width='2'/><text x='230' y='30' font-size='11' text-anchor='middle' fill='#111'>Loket 4</text><text x='230' y='48' font-size='13' font-weight='bold' text-anchor='middle' fill='#111'>Dina</text><rect x='266' y='12' width='56' height='46' fill='#fff' stroke='#111' stroke-width='2'/><text x='294' y='30' font-size='11' text-anchor='middle' fill='#111'>Loket 5</text><text x='294' y='48' font-size='13' text-anchor='middle' fill='#111'>...</text></svg>",
        "options": [
          "A. Loket nomor 1 tepat di depan Cici",
          "B. Loket nomor 2 tepat di belakang Budi",
          "C. Loket nomor 3 di antara Cici dan Dina",
          "D. Loket nomor 4 tepat di depan Adi",
          "E. Loket nomor 5 paling belakang antrean"
        ],
        "answer": "C",
        "explanation": "Kunci dulu posisi pasti: Budi berada di **Loket 1** dan Dina di **Loket 4**. Karena Cici tepat di belakang Budi, Cici menempati **Loket 2**. Syarat Rina di depan Dina menyisakan Loket 3, sehingga urutan lengkapnya adalah Budi (1), Cici (2), **Rina (3)**, Dina (4), Adi (5) (**C**)."
      },
      {
        "pattern": "Meja Bundar (Posisi Melingkar / Siklis)",
        "question": "Enam peserta rapat (Andi, Bela, Candra, Deni, Eko, Fajar) duduk melingkar menghadap pusat meja seperti denah berikut. Jika Candra duduk tepat berhadapan dengan Bela, sedangkan Eko duduk tepat di sebelah Deni, siapakah yang duduk berhadapan langsung dengan Fajar? <svg viewBox='0 0 220 160' width='220' height='160'><rect width='220' height='160' fill='#fff'/><circle cx='110' cy='80' r='38' fill='none' stroke='#111' stroke-width='2'/><circle cx='110' cy='24' r='13' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='110' y='28' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>1</text><text x='110' y='9' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Andi</text><circle cx='158' cy='52' r='13' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='158' y='56' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>2</text><text x='190' y='55' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Bela</text><circle cx='158' cy='108' r='13' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='158' y='112' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>3</text><circle cx='110' cy='136' r='13' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='110' y='140' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>4</text><text x='110' y='157' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Deni</text><circle cx='62' cy='108' r='13' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='62' y='112' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>5</text><circle cx='62' cy='52' r='13' fill='#fff' stroke='#111' stroke-width='1.5'/><text x='62' y='56' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>6</text></svg>",
        "options": [
          "A. Andi yang berada di kursi nomor 1",
          "B. Bela yang berada di kursi nomor 2",
          "C. Eko yang berada di kursi nomor 3",
          "D. Deni yang berada di kursi nomor 4",
          "E. Candra yang berada di kursi nomor 5"
        ],
        "answer": "C",
        "explanation": "Pada meja bundar dengan $n = 6$ kursi, posisi berhadapan berselisih $6 / 2 = 3$ nomor. Bela di kursi **2** berhadapan dengan Candra di kursi **5**. Karena kursi 5 terisi Candra, Eko yang duduk di sebelah Deni (kursi 4) wajib menempati kursi **3**, sehingga Fajar berada di kursi **6** dan berhadapan dengan **Eko di kursi 3** (**C**)."
      }
    ],
    "12": [
      {
        "pattern": "Jadwal & Penugasan Kombinasi (Prinsip Sudoku)",
        "question": "Tiga pegawai (Budi, Sari, Tari) bergiliran memegang tugas Arsip, Loket, dan Survei dari Senin sampai Rabu tanpa mengulang tugas yang sama. Jika pada hari Senin Budi bertugas di Loket, tugas apakah yang dipegang Sari pada hari Rabu? <svg viewBox='0 0 250 115' width='250' height='115'><rect width='250' height='115' fill='#fff'/><rect x='10' y='10' width='230' height='95' fill='none' stroke='#111' stroke-width='2'/><line x1='10' y1='34' x2='240' y2='34' stroke='#111' stroke-width='1.5'/><line x1='10' y1='58' x2='240' y2='58' stroke='#111' stroke-width='1.5'/><line x1='10' y1='82' x2='240' y2='82' stroke='#111' stroke-width='1.5'/><line x1='70' y1='10' x2='70' y2='105' stroke='#111' stroke-width='1.5'/><line x1='126' y1='10' x2='126' y2='105' stroke='#111' stroke-width='1.5'/><line x1='183' y1='10' x2='183' y2='105' stroke='#111' stroke-width='1.5'/><text x='40' y='26' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Hari</text><text x='98' y='26' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Arsip</text><text x='155' y='26' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Loket</text><text x='211' y='26' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>Survei</text><text x='40' y='50' font-size='11' text-anchor='middle' fill='#111'>Senin</text><text x='98' y='50' font-size='11' text-anchor='middle' fill='#111'>Tari</text><text x='40' y='74' font-size='11' text-anchor='middle' fill='#111'>Selasa</text><text x='211' y='74' font-size='11' text-anchor='middle' fill='#111'>Budi</text><text x='40' y='98' font-size='11' text-anchor='middle' fill='#111'>Rabu</text><text x='155' y='98' font-size='11' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. Mengelola bagian Arsip di ruang belakang",
          "B. Melayani bagian Loket di meja depan",
          "C. Melakukan kegiatan Survei di lapangan",
          "D. Menggantikan Tari pada bagian Arsip",
          "E. Membantu Budi pada kegiatan Survei"
        ],
        "answer": "B",
        "explanation": "Pada hari Senin, Tari memegang Arsip dan Budi di Loket, sehingga **Sari bertugas di Survei**. Pada hari Selasa, Budi di Survei dan Tari tidak boleh mengulang Arsip sehingga Tari di Loket, membuat **Sari bertugas di Arsip**. Karena tidak boleh mengulang tugas yang sudah dipegang, pada hari Rabu Sari pasti melayani **bagian Loket** (**B**)."
      }
    ],
    "13": [
      {
        "pattern": "Jebakan Gabungan vs Irisan (Cek Penambahan Titik)",
        "question": "Bandingkan jumlah titik sudut pada setiap baris matriks 3x3 berikut untuk menentukan hasil gabungan pada sel kanan bawah: <svg viewBox='0 0 190 190' width='190' height='190'><rect width='190' height='190' fill='#fff'/><rect x='5' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='20' cy='20' r='4.5' fill='#111'/><rect x='65' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='110' cy='50' r='4.5' fill='#111'/><rect x='125' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='140' cy='20' r='4.5' fill='#111'/><circle cx='170' cy='50' r='4.5' fill='#111'/><rect x='5' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='50' cy='80' r='4.5' fill='#111'/><circle cx='20' cy='110' r='4.5' fill='#111'/><rect x='65' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='80' cy='80' r='4.5' fill='#111'/><rect x='125' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='140' cy='80' r='4.5' fill='#111'/><circle cx='170' cy='80' r='4.5' fill='#111'/><circle cx='140' cy='110' r='4.5' fill='#111'/><rect x='5' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='20' cy='140' r='4.5' fill='#111'/><circle cx='20' cy='170' r='4.5' fill='#111'/><rect x='65' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='110' cy='140' r='4.5' fill='#111'/><circle cx='110' cy='170' r='4.5' fill='#111'/><rect x='125' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><text x='155' y='163' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='16' cy='16' r='4.5' fill='#111'/><circle cx='44' cy='44' r='4.5' fill='#111'/></svg>",
          "B. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='44' cy='16' r='4.5' fill='#111'/><circle cx='16' cy='44' r='4.5' fill='#111'/></svg>",
          "C. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='16' cy='16' r='4.5' fill='#111'/><circle cx='44' cy='16' r='4.5' fill='#111'/><circle cx='16' cy='44' r='4.5' fill='#111'/></svg>",
          "D. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='30' cy='30' r='0' fill='none'/></svg>",
          "E. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><circle cx='16' cy='16' r='4.5' fill='#111'/><circle cx='44' cy='16' r='4.5' fill='#111'/><circle cx='16' cy='44' r='4.5' fill='#111'/><circle cx='44' cy='44' r='4.5' fill='#111'/></svg>"
        ],
        "answer": "E",
        "explanation": "Karena jumlah titik pada Kolom 3 selalu bertambah penuh merupakan gabungan Kolom 1 dan Kolom 2 ($1 + 1 = 2$ pada Baris 1; $2 + 1 = 3$ pada Baris 2), aturan yang berlaku adalah **Gabungan / Overlay ($\\cup$)**, bukan Irisan. Pada Baris 3, 2 titik sisi kiri digabung dengan 2 titik sisi kanan menghasilkan **4 titik di keempat sudut** (**E**)."
      },
      {
        "pattern": "Jebakan XOR: Wajib Cek Baris ke-2!",
        "question": "Uji baris pertama dan kedua pada matriks 3x3 berikut untuk menerapkan aturan XOR yang tepat pada sel kanan bawah: <svg viewBox='0 0 190 190' width='190' height='190'><rect width='190' height='190' fill='#fff'/><rect x='5' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='53,17 17,17 17,53' fill='none' stroke='#111' stroke-width='3'/><rect x='65' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='113,17 113,53 77,53' fill='none' stroke='#111' stroke-width='3'/><rect x='125' y='5' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='137' y='17' width='36' height='36' fill='none' stroke='#111' stroke-width='3'/><rect x='5' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='17,77 53,77 53,113 17,113' fill='none' stroke='#111' stroke-width='3'/><rect x='65' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='77' y1='77' x2='77' y2='113' stroke='#111' stroke-width='3'/><line x1='113' y1='77' x2='113' y2='113' stroke='#111' stroke-width='3'/><rect x='125' y='65' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='137,113 137,77 173,77' fill='none' stroke='#111' stroke-width='3'/><line x1='137' y1='113' x2='173' y2='113' stroke='#111' stroke-width='3'/><rect x='5' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='53,137 17,137 17,173 53,173' fill='none' stroke='#111' stroke-width='3'/><rect x='65' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='77,137 113,137 113,173 77,173' fill='none' stroke='#111' stroke-width='3'/><rect x='125' y='125' width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><text x='155' y='163' font-size='24' font-weight='bold' text-anchor='middle' fill='#111'>?</text></svg>",
        "options": [
          "A. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><rect x='12' y='12' width='36' height='36' fill='none' stroke='#111' stroke-width='3'/></svg>",
          "B. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='12' y1='12' x2='48' y2='12' stroke='#111' stroke-width='3'/><line x1='12' y1='48' x2='48' y2='48' stroke='#111' stroke-width='3'/></svg>",
          "C. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><line x1='12' y1='12' x2='12' y2='48' stroke='#111' stroke-width='3'/><line x1='48' y1='12' x2='48' y2='48' stroke='#111' stroke-width='3'/></svg>",
          "D. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='48,12 12,12 12,48' fill='none' stroke='#111' stroke-width='3'/><line x1='48' y1='12' x2='48' y2='48' stroke='#111' stroke-width='3'/></svg>",
          "E. <svg viewBox='0 0 60 60' width='60' height='60'><rect width='60' height='60' fill='#fff' stroke='#111' stroke-width='2'/><polyline points='12,12 12,48 48,48' fill='none' stroke='#111' stroke-width='3'/><line x1='48' y1='12' x2='48' y2='48' stroke='#111' stroke-width='3'/></svg>"
        ],
        "answer": "C",
        "explanation": "Baris 1 belum memiliki sisi yang bertumpuk sehingga menipu seolah-olah aturannya Gabungan ($\\cup$), tetapi **pembuktian Baris 2** menunjukkan bahwa sisi kanan yang muncul di kedua kotak saling menghilangkan (**aturan XOR**). Pada Baris 3, sisi **atas dan bawah** muncul di Kolom 1 maupun Kolom 2 sehingga hilang, menyisakan **dua garis tegak di sisi kiri dan kanan** (**C**)."
      }
    ]
  },
  "TKP-01": {
    "0": [
      {
        "question": "Seorang warga penyandang tunanetra datang seorang diri ke kantor dinas sosial untuk mengurus kartu bantuan kesehatan, tetapi meja pendamping khusus sedang kosong karena petugasnya izin sakit. Sikap Anda adalah ....",
        "options": [
          "A. Segera menghampirinya dengan ramah, membacakan isi formulir, dan memandunya hingga berkas selesai",
          "B. Memintanya menunggu di kursi antrean hingga petugas pendamping khusus kembali masuk kerja besok",
          "C. Mengarahkannya ke loket informasi agar dibantu membaca papan petunjuk pengisian formulir layanan",
          "D. Mencatat namanya di buku tamu lalu memintanya mengantre bersama pemohon reguler seperti biasa",
          "E. Menyarankannya pulang terlebih dahulu untuk mengajak anggota keluarga yang dapat membantunya menulis"
        ],
        "answer": "A",
        "explanation": "Prinsip utama pelayanan publik adalah **cepat tanggap, memberi solusi nyata, dan memprioritaskan kelompok rentan**. Opsi **A** mendapat **skor 5** karena Anda langsung mengambil inisiatif membantu pemohon tunanetra hingga proses administrasinya tuntas sesuai prosedur, sedangkan opsi lain bersifat pasif atau menunda layanan."
      },
      {
        "question": "Seorang pemohon menanyakan pengajuan surat rekomendasi yang memerlukan verifikasi lapangan terlebih dahulu, namun ia meminta surat diterbitkan hari itu juga tanpa survei karena tiket perjalanannya sudah dipesan. Sikap Anda adalah ....",
        "options": [
          "A. Menyimpan berkasnya di laci meja dan memintanya datang kembali minggu depan tanpa kepastian jadwal",
          "B. Menjelaskan aturan survei lapangan secara singkat lalu memintanya mengurus jadwal sendiri ke petugas teknis",
          "C. Menerbitkan surat rekomendasi tersebut hari itu juga karena kasihan melihat tiketnya sudah terbeli",
          "D. Menolak penerbitan instan dengan sopan sesuai prosedur lalu membantu menjadwalkan survei secepat mungkin",
          "E. Menolak penerbitan instan dengan ketus dan menyalahkannya karena memesan tiket sebelum izin terbit"
        ],
        "answer": "D",
        "explanation": "Dalam TKP, sikap ramah **tidak boleh melanggar SOP** hanya karena rasa kasihan. Opsi **D** memperoleh **skor 5** karena menolak penerbitan instan secara santun demi kepatuhan aturan sekaligus memberikan solusi tercepat yang tetap sah menurut prosedur."
      }
    ],
    "1": [
      {
        "pattern": "Loket penuh saat jam istirahat tiba",
        "question": "Menjelang waktu istirahat siang pukul 12.00 WIB, ruang tunggu pencetakan kartu identitas masih dipenuhi belasan pemohon yang baru saja selesai melakukan perekaman data biometrik. Tindakan Anda adalah ....",
        "options": [
          "A. Mempercepat pencetakan beberapa berkas kenalan terlebih dahulu sebelum meninggalkan meja pelayanan",
          "B. Mengatur jadwal istirahat bergiliran bersama rekan loket agar pencetakan kartu tetap berjalan lancar",
          "C. Mengalihkan seluruh pemohon yang tersisa agar datang kembali pada jadwal pelayanan pagi keesokan hari",
          "D. Meminta seluruh pemohon menunggu dengan sabar di ruang tunggu hingga waktu istirahat siang selesai",
          "E. Menutup loket tepat pukul 12.00 WIB dan memasang papan pengumuman jam buka kembali setelah istirahat"
        ],
        "answer": "B",
        "explanation": "Saat antrean masih penuh menjelang jam istirahat, pilihan **skor 5** adalah **mengatur istirahat bergiliran dengan rekan** (**C**) sehingga pelayanan publik tidak terputus, sementara opsi **D** merupakan pengecoh **skor 4** karena bersikap ramah tetapi tetap membuat warga menunggu lama."
      },
      {
        "pattern": "Warga marah karena berkas tidak lengkap",
        "question": "Seorang warga meninggikan suara di meja pengaduan karena permohonan pencairan bantuannya dikembalikan akibat tidak melampirkan surat keterangan domisili terbaru dari kelurahan. Sikap Anda adalah ....",
        "options": [
          "A. Meloloskan berkasnya tanpa surat domisili agar ia segera berhenti marah dan tidak mengganggu warga lain",
          "B. Memintanya menenangkan diri di kursi tunggu sambil membaca daftar persyaratan pada papan pengumuman",
          "C. Menjelaskan dengan nada tinggi bahwa kelengkapan berkas sepenuhnya menjadi tanggung jawab pemohon",
          "D. Mendengarkan keluhannya dengan empati, merinci berkas yang kurang, dan memandu cara pengurusan tercepat",
          "E. Tetap tersenyum sabar lalu memintanya pulang melengkapi berkas sebelum kembali lagi keesokan hari"
        ],
        "answer": "D",
        "explanation": "Menghadapi warga yang marah karena berkas kurang membutuhkan empati dan pendampingan solusi. Opsi **D** meraih **skor 5** karena menenangkan pemohon, merinci kekurangan, dan memberi panduan tercepat, sedangkan opsi **E** hanya meraih **skor 4** karena kurang memberikan panduan lanjutan."
      },
      {
        "pattern": "Kerabat/atasan meminta jalur cepat tanpa antre",
        "question": "Sepupu Anda yang sedang mengurus perpanjangan izin operasional kendaraan menghubungi Anda di ruang arsip agar berkasnya langsung dicetak tanpa mengambil nomor antrean reguler. Sikap Anda adalah ....",
        "options": [
          "A. Menolak dengan santun sambil menjelaskan asas keadilan bagi semua warga lalu memandunya mengambil antrean",
          "B. Mengarahkannya menemui petugas loket lain agar bukan Anda yang melanggar aturan antrean kantor",
          "C. Menolak permintaannya secara singkat lewat pesan singkat tanpa memberikan penjelasan lebih lanjut",
          "D. Membantu mencetakkan izinnya diam-diam saat jam istirahat agar tidak terlihat oleh pemohon lain",
          "E. Memintanya menunggu di ruang tunggu pegawai sambil mencari celah waktu untuk menyelipkan berkasnya"
        ],
        "answer": "A",
        "explanation": "Opsi **A** meraih **skor 5** karena menolak jalur cepat secara santun, menjelaskan **asas keadilan pelayanan publik**, serta mengarahkannya mengikuti antrean resmi. Opsi **C** merupakan pengecoh **skor 4** karena menolak secara tegas tetapi tanpa penjelasan edukatif."
      },
      {
        "pattern": "Sistem/jaringan pelayanan tiba-tiba gangguan",
        "question": "Server pusat aplikasi pendaftaran daring mengalami pemadaman mendadak saat puluhan pemohon tengah melakukan verifikasi nomor registrasi di loket pelayanan terpadu. Langkah terbaik Anda adalah ....",
        "options": [
          "A. Meminta pemohon pulang terlebih dahulu karena aplikasi pusat tidak dapat diakses dari komputer loket",
          "B. Menutup loket sementara waktu sambil menyarankan warga mendaftar ulang melalui ponsel masing-masing",
          "C. Menunggu arahan tertulis dari pimpinan unit sebelum mengambil langkah penanganan di ruang tunggu",
          "D. Mengumumkan kendala secara terbuka, mencatat data pemohon secara manual, dan berkoordinasi dengan tim IT",
          "E. Melaporkan gangguan kepada tim teknis dan meminta masyarakat menunggu dengan tenang hingga sistem pulih"
        ],
        "answer": "D",
        "explanation": "Saat jaringan terganggu, petugas responsif menjaga antrean tetap berjalan dengan pencatatan manual sambil berkoordinasi dengan tim IT (**C**, **skor 5**). Opsi **E** adalah pengecoh **skor 4** karena sudah melapor ke IT tetapi membiarkan warga menunggu pasif."
      }
    ],
    "2": [
      {
        "pattern": "Skor 5",
        "question": "Seorang ibu yang membawa balita berkebutuhan khusus tampak kewalahan berdiri di antrean panjang pendaftaran layanan kesehatan karena seluruh kursi ruang tunggu terisi penuh. Tindakan Anda adalah ....",
        "options": [
          "A. Menjelaskan alur pendaftaran sesuai urutan nomor antrean agar tidak menimbulkan protes dari warga lain",
          "B. Menyarankannya bertanya kepada petugas keamanan mengenai ketersediaan kursi tambahan di ruang sebelah",
          "C. Memintanya menunggu di dekat pintu masuk hingga ada pemohon lain yang selesai dan mengosongkan kursi",
          "D. Memintanya datang kembali pada siang hari saat kondisi antrean pendaftaran sudah mulai lebih lengang",
          "E. Mengarahkan ibu dan balitanya ke jalur layanan prioritas serta membantu memeriksa berkasnya dengan ramah"
        ],
        "answer": "E",
        "explanation": "Indikator **skor 5** adalah tindakan responsif, empatik, tetap patuh pada SOP, dan **memprioritaskan kelompok rentan secara adil** (**A**). Opsi lain bersifat normatif pasif atau justru menunda hak layanan kelompok rentan."
      },
      {
        "pattern": "Skor 4",
        "question": "Seorang warga datang menanyakan syarat pengajuan perubahan data akta kelahiran yang rusak akibat banjir, namun ia belum membawa surat keterangan kehilangan dari kepolisian. Sikap Anda adalah ....",
        "options": [
          "A. Menjelaskan syarat resmi dengan ramah dan mencatat daftar dokumen yang perlu ia lengkapi sebelum kembali",
          "B. Memintanya membaca sendiri daftar persyaratan pengurusan akta rusak pada papan informasi di lobi",
          "C. Melayaninya dengan tergesa-gesa sambil memintanya segera pulang karena antrean di belakang masih panjang",
          "D. Menenangkan kekhawatirannya, merinci syarat resmi, dan memberi surat pengantar prosedur ke kelurahan",
          "E. Menyarankannya bertanya langsung kepada petugas bagian arsip kependudukan di lantai dua gedung"
        ],
        "answer": "D",
        "explanation": "Dalam soal ini, opsi **A** menggambarkan ciri **skor 4** (ramah dan menjelaskan syarat sesuai aturan, tetapi belum memberi pendampingan lanjutan), sedangkan opsi **D** meraih **skor 5** karena melangkah lebih jauh memberi pendampingan solusi agar warga mudah melengkapinya."
      },
      {
        "pattern": "Skor 3",
        "question": "Seorang pemohon datang ke loket pendaftaran menanyakan prosedur pengajuan keberatan nilai pajak daerah yang sebenarnya menjadi kewenangan bidang penetapan di gedung sebelah. Tindakan Anda adalah ....",
        "options": [
          "A. Menyarankan pemohon bertanya langsung ke bagian informasi umum tanpa memastikan petugasnya ada",
          "B. Menjelaskan lokasi gedung bidang penetapan secara ramah dan memintanya mengambil antrean di sana",
          "C. Memintanya pulang dan mencari informasi persyaratan keberatan pajak melalui situs web resmi pemerintah",
          "D. Menyampaikan bahwa urusan tersebut bukan tugas loket Anda lalu melanjutkan memanggil antrean berikutnya",
          "E. Menjelaskan alur dasar pengajuan keberatan serta mengantarnya hingga bertemu petugas bidang penetapan"
        ],
        "answer": "E",
        "explanation": "Opsi **A** merupakan ciri khas sikap birokratis **skor 3** (melempar pemohon ke bagian lain tanpa pendampingan jelas). Sebaliknya, opsi **E** memperoleh **skor 5** karena memastikan pemohon mendapatkan penjelasan awal sekaligus pendampingan hingga ke unit yang tepat."
      },
      {
        "pattern": "Skor 2",
        "question": "Menjelang pergantian sif sore, seorang warga datang membawa map berisi tumpukan fotokopi dokumen yang belum diurutkan sehingga membutuhkan waktu pemeriksaan lebih lama. Sikap Anda adalah ....",
        "options": [
          "A. Menerima map tersebut lalu menyisihkannya di laci tanpa memeriksa agar Anda bisa segera pulang",
          "B. Menjelaskan urutan dokumen yang diperlukan dan memintanya menyusun ulang sebelum dipanggil kembali",
          "C. Melayaninya dengan nada ketus sambil mengeluhkan kebiasaan warga yang datang menjelang pergantian sif",
          "D. Membantu merapikan urutan dokumennya dengan sabar lalu memproses pengajuannya hingga selesai tepat waktu",
          "E. Memintanya merapikan sendiri berkasnya di meja tunggu dan kembali lagi pada jadwal layanan esok pagi"
        ],
        "answer": "D",
        "explanation": "Opsi **E** dan **B** mencerminkan ciri **skor 2** (kurang sabar dan menunda layanan karena pergantian sif), sedangkan opsi **D** memperoleh **skor 5** karena tetap melayani secara sabar, membantu merapikan urutan berkas, dan menuntaskan prosesnya."
      },
      {
        "pattern": "Skor 1",
        "question": "Seorang pengusaha lokal menawarkan sejumlah uang tunai di balik map berkas agar permohonan rekomendasi izin usahanya disetujui lebih dulu dibanding pemohon lain. Sikap Anda adalah ....",
        "options": [
          "A. Menerima uang tersebut sebagai tanda terima kasih lalu mendahulukan berkasnya agar cepat selesai",
          "B. Mengembalikan uang tersebut dengan wajah kesal tanpa memeriksa kelengkapan berkas izin usahanya",
          "C. Memintanya menyimpan kembali uang tersebut lalu menyarankan agar ia menghubungi atasan langsung Anda",
          "D. Menolak pemberian uang secara singkat dan memintanya menunggu panggilan antrean di ruang tunggu",
          "E. Menolak uang tersebut secara santun, menjelaskan larangan gratifikasi, dan memproses berkas sesuai urutan"
        ],
        "answer": "E",
        "explanation": "Opsi **A** adalah ciri fatal **skor 1** (melanggar SOP dan menerima imbalan percepatan). Pilihan **skor 5** adalah **C** karena menolak gratifikasi secara santun, mengedukasi aturan integritas, dan tetap memproses berkas secara adil sesuai antrean."
      }
    ],
    "3": [
      {
        "pattern": "UU No. 20 Tahun 2023 (UU ASN)",
        "question": "Dalam pembagian jadwal piket loket informasi publik, beberapa rekan PNS mengusulkan agar seluruh jadwal jaga akhir pekan dibebankan hanya kepada pegawai PPPK yang baru bergabung. Sikap Anda adalah ....",
        "options": [
          "A. Menyetujui usulan tersebut agar pegawai senior yang berstatus PNS dapat beristirahat di akhir pekan",
          "B. Membagi jadwal akhir pekan lebih banyak kepada pegawai PPPK sebagai bentuk masa orientasi kerja",
          "C. Menyerahkan sepenuhnya keputusan jadwal piket kepada kepala subbagian tanpa menyampaikan pendapat",
          "D. Mengusulkan pembagian jadwal piket secara bergiliran dan adil bagi seluruh pegawai PNS maupun PPPK",
          "E. Mengusulkan agar loket informasi ditutup saja pada akhir pekan supaya tidak memicu perdebatan pegawai"
        ],
        "answer": "D",
        "explanation": "Sesuai **UU No. 20 Tahun 2023 (UU ASN)**, pegawai ASN terdiri dari **PNS dan PPPK** dengan hak serta kewajiban setara berbasis **Sistem Merit**. Pilihan **D** meraih **skor 5** karena menjunjung keadilan dan profesionalitas tanpa diskriminasi status kepegawaian."
      },
      {
        "pattern": "Core Values ASN **BerAKHLAK**",
        "question": "Instansi Anda meluncurkan sistem pemantauan aduan digital yang mewajibkan setiap unit menindaklanjuti keluhan warga maksimal dalam dua hari kerja dengan bukti penyelesaian transparan. Tindakan Anda adalah ....",
        "options": [
          "A. Mengoperasikan sistem baru sesuai kebiasaan lama tanpa perlu menyesuaikan alur pelaporan digital",
          "B. Menunggu rekan kerja lain mencoba sistem tersebut terlebih dahulu untuk melihat kendala teknisnya",
          "C. Mengusulkan perpanjangan batas waktu penyelesaian aduan karena beban kerja tim saat ini sudah tinggi",
          "D. Menggunakan sistem baru hanya untuk aduan yang mudah diselesaikan agar target waktu unit tercapai",
          "E. Mempelajari alur sistem baru, berkoordinasi dengan tim teknis, dan menuntaskan setiap aduan tepat waktu"
        ],
        "answer": "E",
        "explanation": "Opsi **E** mencerminkan penerapan nilai dasar **BerAKHLAK** (**Berorientasi Pelayanan, Akuntabel, Kompeten, Adaptif, dan Kolaboratif**) dengan mempelajari inovasi digital, bersinergi dengan tim, dan menuntaskan layanan warga secara transparan (**skor 5**)."
      },
      {
        "pattern": "UU No. 25 Tahun 2009 (Pelayanan Publik)",
        "question": "Kantor pelayanan Anda baru saja memperbarui Standar Pelayanan dan Maklumat Pelayanan terkait batas waktu penerbitan surat rekomendasi, tetapi masih banyak pemohon yang bingung menanyakan estimasi waktu penyelesaian. Sikap Anda adalah ....",
        "options": [
          "A. Memasang ringkasan maklumat serta alur waktu layanan di area utama dan menjelaskannya secara terbuka",
          "B. Mengusulkan penghapusan batas waktu pasti pada maklumat agar petugas tidak terbebani keluhan warga",
          "C. Menjawab pertanyaan pemohon hanya jika mereka menanyakan langsung saat menyerahkan berkas di loket",
          "D. Meminta pemohon mencari sendiri informasi maklumat pelayanan yang sudah diunggah di situs web dinas",
          "E. Menyarankan pemohon menelepon kantor setiap hari untuk memastikan apakah suratnya sudah selesai dicetak"
        ],
        "answer": "A",
        "explanation": "Sesuai **UU No. 25 Tahun 2009**, penyelenggara wajib menjunjung asas **keterbukaan, kepastian hukum, dan ketepatan waktu** melalui Standar dan Maklumat Pelayanan. Opsi **A** memperoleh **skor 5** karena memublikasikan informasi secara terbuka dan aktif menjelaskannya kepada warga."
      },
      {
        "pattern": "UU No. 27 Tahun 2022 (Pelindungan Data Pribadi / PDP)",
        "question": "Seorang petugas survei dari lembaga swasta meminta salinan daftar nomor telepon dan alamat rumah warga penerima bantuan sosial di unit Anda untuk keperluan riset pasar. Sikap Anda adalah ....",
        "options": [
          "A. Mengirimkan data warga tersebut setelah meminta petugas survei menandatangani surat pernyataan pribadi",
          "B. Menolak permintaan tersebut secara sopan karena data pribadi warga dilindungi dan tidak boleh dibagikan",
          "C. Mengarahkan petugas survei meminta data langsung kepada ketua RT setempat agar tidak melewati kantor",
          "D. Memberikan salinan daftar nama dan alamat saja tanpa nomor telepon agar riset mereka tetap terbantu",
          "E. Meminta izin secara lisan kepada beberapa warga di ruang tunggu sebelum menyerahkan seluruh daftar data"
        ],
        "answer": "B",
        "explanation": "Berdasarkan **UU No. 27 Tahun 2022 (UU PDP)**, pemrosesan dan pembagian data pribadi warga wajib atas **persetujuan sah eksplisit** serta sesuai tujuan hukum. Opsi **B** mendapat **skor 5** karena menjaga kerahasiaan data pribadi warga secara tegas namun santun."
      },
      {
        "pattern": "PP No. 94 Tahun 2021 (Disiplin PNS)",
        "question": "Rekan satu ruangan Anda menelepon pada pagi hari dan meminta bantuan Anda untuk memindai kartu kehadirannya pada mesin absensi karena ia terjebak kemacetan di jalan tol. Sikap Anda adalah ....",
        "options": [
          "A. Membantu memindai kartunya kali ini saja karena ia memang sedang dalam perjalanan menuju kantor",
          "B. Menyampaikan keluhannya kepada petugas kepegawaian agar mesin absensi ditunda penutupannya sebentar",
          "C. Menolak titip absen secara tegas namun sopan serta menyarankannya melapor keterlambatan ke atasan",
          "D. Membiarkan pesan teleponnya tanpa balasan agar Anda tidak perlu berdebat dengannya di pagi hari",
          "E. Meminta rekan lain di meja sebelah untuk membantu memindai kartu kehadiran pegawai tersebut"
        ],
        "answer": "C",
        "explanation": "Dalam **PP No. 94 Tahun 2021 tentang Disiplin PNS**, kejujuran jam kerja dan integritas kehadiran merupakan kewajiban mutlak ASN. Opsi **C** meraih **skor 5** karena menolak kecurangan titip absen dengan sopan dan mengarahkan prosedur pelaporan resmi kepada atasan."
      },
      {
        "pattern": "SKB 11 Kementerian/Lembaga (Penanganan Radikalisme ASN)",
        "question": "Anda mendapati seorang rekan pegawai mengunggah konten di media sosial terbuka yang mempertentangkan dasar negara Pancasila serta mengajak memboikot program pelayanan pemerintah. Sikap Anda adalah ....",
        "options": [
          "A. Menyebarkan tangkapan layar unggahannya ke grup percakapan umum warga untuk memberi sanksi sosial",
          "B. Membiarkan unggahan tersebut karena setiap pegawai memiliki kebebasan berpendapat di akun pribadinya",
          "C. Menegurnya secara terbuka di kolom komentar dengan kalimat keras agar ia segera menghapus unggahan",
          "D. Segera memblokir akun media sosial rekan tersebut agar Anda tidak terlibat dalam masalah di kemudian hari",
          "E. Mengajaknya berdialog secara persuasif untuk meluruskan kekeliruan serta melaporkannya lewat jalur resmi"
        ],
        "answer": "E",
        "explanation": "Sesuai **SKB 11 Kementerian/Lembaga**, penanganan paham anti-Pancasila di lingkungan ASN dilakukan melalui **dialog/edukasi persuasif** serta **pelaporan berjenjang lewat mekanisme resmi** (**C**, **skor 5**), bukan main hakim sendiri di ruang publik atau diam saja."
      }
    ],
    "4": [
      {
        "pattern": "1. Pelayanan Publik (`TKP-01`)",
        "question": "Seorang warga datang mengadukan bahwa status pengajuan bantuan usahanya di situs web dinas tidak berubah selama tiga minggu, padahal seluruh berkas sudah diunggah. Sikap Anda adalah ....",
        "options": [
          "A. Memintanya mengunggah ulang seluruh berkas dari awal tanpa memeriksa penyebab kemacetan di sistem",
          "B. Memeriksa riwayat verifikasi berkasnya di sistem saat itu juga, mencari kendalanya, dan menuntaskannya",
          "C. Meminta maaf atas keterlambatan sistem lalu menyarankannya mengecek ulang situs web minggu depan",
          "D. Menjelaskan bahwa proses verifikasi bantuan memang membutuhkan waktu lama karena jumlah pendaftar banyak",
          "E. Mengarahkannya ke bagian pengaduan daring agar keluhannya dicatat dalam buku laporan harian"
        ],
        "answer": "B",
        "explanation": "Pola **skor 5** pada aspek Pelayanan Publik adalah **langsung membantu dan memberi solusi konkret hingga tuntas** (**B**), sedangkan opsi **C** adalah jebakan **skor 4** karena bersikap ramah tetapi tidak memeriksa dan menuntaskan masalah pemohon."
      },
      {
        "pattern": "2. Jejaring Kerja (`TKP-02`)",
        "question": "Penyusunan laporan evaluasi pelayanan publik terhambat karena bagian keuangan dan bagian program menggunakan format rekapitulasi anggaran yang berbeda. Tindakan Anda adalah ....",
        "options": [
          "A. Menginisiasi pertemuan singkat kedua bagian untuk menyepakati satu format baku agar data segera selaras",
          "B. Menggunakan format dari salah satu bagian saja tanpa mengonfirmasi kesesuaian angka dengan bagian lainnya",
          "C. Menunggu masing-masing kepala bagian menyelesaikan perbedaan format tersebut sebelum menyusun laporan",
          "D. Melaporkan keterlambatan penyusunan laporan kepada pimpinan dengan menyertakan kesalahan format kedua bagian",
          "E. Mengerjakan ulang sendiri seluruh data dari kedua bagian agar laporan dapat segera diserahkan ke pimpinan"
        ],
        "answer": "A",
        "explanation": "Pola **skor 5** pada Jejaring Kerja adalah **membuka komunikasi aktif lintas unit dan menyelaraskan peran secara konstruktif** (**B**). Opsi **E** merupakan jebakan **skor 4** karena bekerja sendirian tanpa membangun koordinasi antarunit."
      },
      {
        "pattern": "3. Sosial Budaya (`TKP-03`)",
        "question": "Anda ditugaskan memimpin sosialisasi program kependudukan di wilayah pesisir yang warganya terbiasa berdiskusi santai di balai nelayan pada sore hari setelah melaut. Sikap Anda adalah ....",
        "options": [
          "A. Tetap menjadwalkan sosialisasi pada pagi hari di kantor kecamatan sesuai jam kerja resmi pegawai",
          "B. Mengadakan sosialisasi sore hari di balai nelayan dengan bahasa komunikatif tanpa mengurangi isi program",
          "C. Menitipkan brosur program kepada ketua kelompok nelayan agar dibagikan sendiri kepada warganya",
          "D. Menghormati kebiasaan warga melaut dengan menunda sosialisasi hingga musim cuaca buruk tiba",
          "E. Menyampaikan materi sosialisasi secara formal menggunakan istilah regulasi agar warga memahami aturan"
        ],
        "answer": "B",
        "explanation": "Pola **skor 5** pada Sosial Budaya adalah **berpartisipasi aktif secara proporsional dalam adaptasi budaya lokal tanpa mengorbankan standar tugas** (**B**), sehingga informasi program diterima efektif oleh masyarakat pesisir."
      },
      {
        "pattern": "4. TIK & Digitalisasi (`TKP-04`)",
        "question": "Unit pelayanan Anda mulai menerapkan tanda tangan elektronik untuk seluruh surat keluar, namun dua pegawai senior terlihat kesulitan melakukan proses otentikasi pada aplikasi. Sikap Anda adalah ....",
        "options": [
          "A. Mengambil alih proses penandatanganan surat mereka setiap hari agar pengiriman surat tidak terlambat",
          "B. Menyarankan kedua pegawai senior tersebut membaca buku panduan aplikasi yang telah dibagikan tim IT",
          "C. Meminta tim IT datang setiap kali kedua pegawai senior tersebut hendak menandatangani surat keluar",
          "D. Meluangkan waktu mendampingi kedua pegawai tersebut mempraktikkan otentikasi hingga mahir mandiri",
          "E. Mengusulkan pengecualian tanda tangan basah khusus bagi pegawai senior agar pekerjaan tetap berjalan"
        ],
        "answer": "D",
        "explanation": "Pola **skor 5** pada TIK & Digitalisasi adalah **mengadopsi sistem digital sekaligus membimbing rekan yang kesulitan hingga mampu** (**B**), sedangkan opsi **B** dan **D** merupakan jebakan **skor 4** yang kurang memberikan pendampingan langsung."
      },
      {
        "pattern": "5. Profesionalisme (`TKP-05`)",
        "question": "Saat Anda tengah menyelesaikan rekapitulasi laporan bulanan yang harus diserahkan siang ini, seorang rekan meminta bantuan Anda merapikan tata letak spanduk acara minggu depan. Sikap Anda adalah ....",
        "options": [
          "A. Menolak membantu merapikan spanduk rekan meskipun pekerjaan laporan bulanan Anda sudah selesai lebih awal",
          "B. Menyelesaikan rekapitulasi laporan bulanan terlebih dahulu hingga tuntas lalu membantu merapikan spanduk",
          "C. Mengeluhkan padatnya tenggat pekerjaan Anda terlebih dahulu baru kemudian mulai menyusun laporan",
          "D. Menghentikan sementara penyusunan laporan bulanan untuk segera membantu merapikan desain spanduk rekan",
          "E. Mengerjakan desain spanduk dan laporan bulanan secara bersamaan sehingga kedua hasilnya kurang teliti"
        ],
        "answer": "B",
        "explanation": "Pola **skor 5** pada Profesionalisme adalah **menjaga tanggung jawab utama dan menyusun skala prioritas kerja** (**B**). Opsi **D** adalah jebakan **skor 4** karena mendahulukan hal sekunder yang belum mendesak di atas tugas utama yang bertenggat hari ini."
      },
      {
        "pattern": "6. Anti Radikalisme (`TKP-06`)",
        "question": "Di grup percakapan warga binaan kelurahan beredar pesan berantai provokatif yang menyebut petugas layanan publik akan menolak warga dari kelompok tertentu. Sikap Anda adalah ....",
        "options": [
          "A. Membalas pesan tersebut dengan menyalahkan pengirim pesan karena telah menyebarkan berita bohong",
          "B. Langsung keluar dari grup percakapan warga tersebut agar tidak terlibat dalam perdebatan yang memanas",
          "C. Mengklarifikasi informasi dengan bukti aturan layanan yang setara bagi semua warga dan melapor ke pimpinan",
          "D. Menghapus pesan berantai tersebut dari ponsel pribadi tanpa memberikan tanggapan apa pun di grup",
          "E. Menunggu klarifikasi resmi dari dinas komunikasi daerah sebelum menyampaikan penjelasan kepada warga"
        ],
        "answer": "C",
        "explanation": "Pola **skor 5** pada Anti Radikalisme adalah **proaktif memverifikasi fakta, memberi pemahaman moderat berbasis keadilan, dan melaporkan indikasi provokasi ke pimpinan** (**C**). Opsi **B** merupakan jebakan **skor 4** karena menghindar tanpa meluruskan hoaks."
      }
    ]
  },
  "TKP-02": {
    "0": [
      {
        "question": "Bagian pengadaan barang dan bagian perencanaan program di instansi Anda saling menunggu draf spesifikasi teknis sehingga jadwal pelelangan kegiatan triwulan kedua terancam mundur. Sikap Anda sebagai koordinator kegiatan adalah ....",
        "options": [
          "A. Melaporkan keterlambatan koordinasi kedua bagian kepada pimpinan agar segera diberikan teguran",
          "B. Menyusun sendiri seluruh draf spesifikasi teknis agar jadwal pelelangan tidak mengalami keterlambatan",
          "C. Menunggu salah satu bagian menyerahkan draf terlebih dahulu baru menjadwalkan rapat pembahasan",
          "D. Mengajak perwakilan kedua bagian berdiskusi bersama untuk menyelaraskan draf spesifikasi teknis secepatnya",
          "E. Mengirimkan surat pengingat resmi kepada kedua bagian agar segera menyelesaikan tugas masing-masing"
        ],
        "answer": "D",
        "explanation": "Aspek **Jejaring Kerja** dan nilai **Kolaboratif BerAKHLAK** menekankan kemampuan **menahan ego sektoral dan membuka komunikasi aktif lintas bagian**. Opsi **D** meraih **skor 5** karena mempertemukan kedua pihak untuk menyelaraskan draf bersama hingga masalah tuntas."
      },
      {
        "question": "Anda menemukan celah kesalahan perhitungan pada tabel proyeksi kebutuhan logistik yang disusun oleh rekan kerja Anda sebelum dokumen tersebut dikirim ke bagian keuangan. Tindakan Anda adalah ....",
        "options": [
          "A. Membiarkan tabel tersebut dikirim apa adanya karena penyusunan angka merupakan tanggung jawab rekan",
          "B. Mengubah langsung angka pada file rekan tersebut tanpa memberitahukannya agar proses pengajuan cepat",
          "C. Melaporkan ketidaktelitian rekan kerja tersebut kepada kepala subbagian sebelum dokumen diperiksa",
          "D. Menyampaikan kesalahan perhitungan tersebut secara terbuka di grup percakapan tim agar segera diketahui",
          "E. Menghubungi rekan tersebut secara pribadi dengan sopan dan bersama-sama memperbaiki angkanya sebelum dikirim"
        ],
        "answer": "E",
        "explanation": "Dalam bekerja sama, koreksi harus disampaikan dengan **cara bicara yang tegas, sopan, dan menjaga kehormatan rekan**. Opsi **E** memperoleh **skor 5** karena membahas temuan data secara personal dan memperbaikinya bersama sebelum dokumen diteruskan."
      }
    ],
    "1": [
      {
        "pattern": "Usulan Anda ditolak mayoritas tim dalam rapat",
        "question": "Dalam rapat penyusunan konsep pameran inovasi pelayanan, gagasan tata ruang interaktif yang Anda ajukan kalah suara dibandingkan konsep stan konvensional yang dipilih mayoritas peserta rapat. Sikap Anda adalah ....",
        "options": [
          "A. Mengingatkan tim bahwa konsep konvensional berisiko kurang menarik perhatian pengunjung pameran",
          "B. Menerima hasil keputusan rapat dengan tenang dan menjalankan bagian tugas sesuai arahan ketua tim",
          "C. Menerima keputusan mufakat dengan lapang dada dan menawarkan bantuan teknis agar stan konvensional optimal",
          "D. Mengurangi keterlibatan dalam persiapan pameran karena gagasan utama Anda tidak digunakan oleh tim",
          "E. Tetap mengusulkan agar sebagian area pameran menggunakan konsep interaktif milik Anda sebagai pembanding"
        ],
        "answer": "C",
        "explanation": "Ketika usulan ditolak mayoritas tim, opsi **C** meraih **skor 5** karena tidak hanya menerima mufakat dengan lapang dada, tetapi juga **aktif menawarkan bantuan teknis** menyukseskan pilihan tim. Opsi **B** adalah pengecoh **skor 4** yang bersifat kooperatif pasif."
      },
      {
        "pattern": "Rekan kerja lambat/pasif mengerjakan bagian proyek tim",
        "question": "Satu minggu berjalan dalam penyusunan modul pelatihan pegawai, salah satu rekan anggota tim belum menunjukkan perkembangan berarti pada bab yang menjadi tanggung jawabnya. Tindakan Anda adalah ....",
        "options": [
          "A. Mengingatkan rekan tersebut secara sopan mengenai batas waktu penyelesaian modul pelatihan tim",
          "B. Membiarkan bagiannya kosong sementara waktu hingga ia menyadari keterlambatannya sendiri",
          "C. Meminta ketua tim mengganti anggota tersebut dengan pegawai lain yang bekerja lebih cepat",
          "D. Mengambil alih penulisan bab tersebut secara diam-diam agar modul pelatihan selesai tepat waktu",
          "E. Mengajaknya berdiskusi secara personal untuk memahami kendalanya dan menyusun langkah pendampingan"
        ],
        "answer": "E",
        "explanation": "Opsi **E** memperoleh **skor 5** karena menggali akar kendala rekan secara personal dan mencari solusi kolaboratif agar target tim tetap tercapai, sedangkan opsi **A** merupakan pengecoh **skor 4** yang hanya sebatas mengingatkan tenggat waktu."
      },
      {
        "pattern": "Diminta membantu tugas mendesak unit kerja lain",
        "question": "Koordinator humas meminta bantuan Anda menyunting naskah siaran pers peluncuran aplikasi publik dalam dua jam ke depan, sementara Anda sedang menyusun bahan paparan pimpinan untuk esok pagi. Sikap Anda adalah ....",
        "options": [
          "A. Bersedia membantu menyunting siaran pers setelah seluruh bahan paparan pimpinan selesai dikerjakan",
          "B. Menolak permintaan koordinator humas karena penyuntingan siaran pers bukan tugas pokok unit Anda",
          "C. Menyarankan koordinator humas mencari pegawai lain yang sedang tidak memiliki jadwal pekerjaan",
          "D. Berkoordinasi dengan atasan langsung untuk mengatur prioritas waktu agar dapat membantu tanpa menunda tugas utama",
          "E. Langsung meninggalkan penyusunan bahan paparan pimpinan demi membantu menyelesaikan siaran pers humas"
        ],
        "answer": "D",
        "explanation": "Opsi **D** mendapat **skor 5** karena **mengatur prioritas secara proporsional bersama atasan langsung** sehingga sinergi lintas unit berjalan tanpa mengorbankan tugas utama. Opsi **A** adalah pengecoh **skor 4** karena berisiko membuat bantuan terlambat dari tenggat dua jam."
      },
      {
        "pattern": "Kritik keras terhadap hasil kerja Anda di forum rapat",
        "question": "Seorang kepala bidang menilai sistematika ringkasan kebijakan yang Anda paparkan di forum evaluasi terlalu bertele-tele dan sulit dipahami oleh pengambil keputusan. Sikap Anda adalah ....",
        "options": [
          "A. Menerima kritik tersebut dengan sabar dan diam saja agar jalannya rapat evaluasi tetap kondusif",
          "B. Mendengarkan dengan tenang, berterima kasih atas masukan, dan segera menyederhanakan struktur ringkasan",
          "C. Menjelaskan bahwa seluruh bagian dalam ringkasan tersebut sudah sesuai format standar tahun lalu",
          "D. Merasa tersinggung karena penyusunan ringkasan kebijakan tersebut sudah dikerjakan selama seminggu",
          "E. Meminta kepala bidang tersebut menyusun sendiri contoh ringkasan yang dianggap lebih mudah dipahami"
        ],
        "answer": "B",
        "explanation": "Opsi **B** meraih **skor 5** karena menunjukkan sikap terbuka terhadap kritik, menghargai pemberi masukan, dan **langsung menindaklanjuti perbaikan hasil kerja**. Opsi **A** adalah pengecoh **skor 4** karena bersikap sabar tetapi pasif tanpa tindak lanjut konkret."
      },
      {
        "pattern": "Konflik personal antaranggota yang menghambat kerja tim",
        "question": "Dua anggota panitia pelaksana bimbingan teknis berselisih paham akibat pembagian tugas lapangan sehingga keduanya enggan berkoordinasi menyusun jadwal narasumber. Sikap Anda adalah ....",
        "options": [
          "A. Memindahkan salah satu anggota panitia ke bagian konsumsi agar tidak perlu berinteraksi lagi",
          "B. Membiarkan keduanya menyelesaikan perselisihan sendiri hingga suasana kerja kembali membaik",
          "C. Menasihati keduanya secara terpisah agar mengesampingkan perasaan pribadi selama jam kerja kantor",
          "D. Menyusun sendiri jadwal narasumber tanpa melibatkan kedua anggota panitia yang sedang berselisih",
          "E. Menjadi penengah netral, mengajak keduanya berdialog fokus pada target acara, dan menyepakati alur kerja"
        ],
        "answer": "E",
        "explanation": "Dalam menangani konflik yang menghambat kerja tim, opsi **E** mendapat **skor 5** karena memfasilitasi dialog netral yang berfokus pada tujuan bersama organisasi, sedangkan opsi **C** adalah pengecoh **skor 4** karena hanya menasihati secara terpisah."
      }
    ],
    "2": [
      {
        "pattern": "Berbagi Informasi & Data",
        "question": "Bidang Anda baru saja merampungkan pemetaan data wilayah rawan bencana yang sangat dibutuhkan oleh bidang rehabilitasi sosial untuk menyusun rencana penyaluran logistik. Tindakan Anda adalah ....",
        "options": [
          "A. Meminta bidang rehabilitasi sosial melakukan survei lapangan ulang agar memiliki data pembanding sendiri",
          "B. Menunggu surat permohonan data resmi dari bidang rehabilitasi sosial sebelum menyerahkan hasil pemetaan",
          "C. Segera membagikan data pemetaan valid tersebut disertai catatan penjelasan agar rencana logistik cepat selaras",
          "D. Mengirimkan sebagian ringkasan data saja karena data mentah pemetaan dikhawatirkan memicu pertanyaan",
          "E. Menyimpan hasil pemetaan di arsip internal hingga seluruh program bidang Anda selesai dilaksanakan"
        ],
        "answer": "C",
        "explanation": "Dimensi **Berbagi Informasi & Data** pada **skor 5** ditunjukkan oleh sikap **proaktif membagikan data valid lintas unit disertai konteks** (**B**) agar pengambilan keputusan bersama berlangsung cepat dan akurat."
      },
      {
        "pattern": "Relasi dengan Mitra Eksternal",
        "question": "Perwakilan asosiasi pelaku usaha mikro menyampaikan keluhan teknis terkait kendala pengunggahan dokumen izin pada portal kemitraan yang dikelola unit kerja Anda. Sikap Anda adalah ....",
        "options": [
          "A. Meminta asosiasi pelaku usaha mengirimkan seluruh berkas secara manual melalui pos hingga portal normal",
          "B. Mengarahkan perwakilan asosiasi menghubungi pusat bantuan kementerian di luar unit kerja Anda",
          "C. Menyalahkan format file yang diunggah oleh pelaku usaha sebagai penyebab utama kegagalan sistem",
          "D. Menjawab bahwa portal kemitraan sudah beroperasi sesuai ketentuan perjanjian kerja sama yang berlaku",
          "E. Menampung keluhan dengan terbuka, mencarikan solusi bersama tim teknis, dan mengabari perkembangannya"
        ],
        "answer": "E",
        "explanation": "Dalam dimensi **Relasi dengan Mitra Eksternal**, opsi **E** memperoleh **skor 5** karena menjaga komunikasi transparan, membangun kepercayaan jangka panjang, dan menghadirkan solusi kolaboratif atas hambatan teknis mitra."
      },
      {
        "pattern": "Adaptasi di Lingkungan/Tim Baru",
        "question": "Anda ditugaskan bergabung dalam satuan tugas percepatan reformasi birokrasi yang anggotanya berasal dari berbagai direktorat dengan kebiasaan rapat dan pelaporan yang belum Anda kenal. Sikap Anda adalah ....",
        "options": [
          "A. Mengamati jalannya rapat dari kejauhan selama beberapa minggu sebelum menyampaikan pendapat kerja",
          "B. Memperkenalkan diri secara aktif, mempelajari alur kerja tim, dan menawarkan kontribusi sesuai keahlian",
          "C. Membandingkan metode kerja satuan tugas baru dengan tim lama Anda yang dinilai jauh lebih rapi",
          "D. Menunggu diajak berdiskusi oleh anggota senior sambil fokus menyelesaikan bagian administrasi pribadi",
          "E. Mengusulkan perubahan langsung pada seluruh tata cara pelaporan satuan tugas agar sesuai kebiasaan unit Anda"
        ],
        "answer": "B",
        "explanation": "Pada dimensi **Adaptasi di Lingkungan/Tim Baru**, pilihan **skor 5** adalah **B** karena menunjukkan inisiatif memperkenalkan diri, memahami budaya kerja tim baru, dan langsung menawarkan kontribusi nyata."
      },
      {
        "pattern": "Tanggung Jawab Kegagalan Bersama",
        "question": "Kegiatan uji coba sistem antrean daring lintas loket mengalami kendala teknis pada hari pertama peluncuran sehingga menimbulkan keluhan dari sejumlah pengunjung kantor. Sikap Anda adalah ....",
        "options": [
          "A. Menyampaikan bahwa unit Anda sudah menjalankan prosedur sesuai panduan sehingga bukan pihak yang keliru",
          "B. Menghentikan penggunaan sistem antrean daring dan kembali sepenuhnya ke pengambilan nomor kertas",
          "C. Menerima hasil evaluasi uji coba dan menunggu instruksi tertulis atasan untuk langkah selanjutnya",
          "D. Menjelaskan kepada pimpinan bahwa gangguan terjadi karena bagian infrastruktur jaringan kurang siap",
          "E. Mengajak tim mengevaluasi kelemahan alur sistem secara terbuka dan menyusun langkah perbaikan bersama"
        ],
        "answer": "E",
        "explanation": "Dimensi **Tanggung Jawab Kegagalan Bersama** pada **skor 5** mengutamakan **evaluasi berbasis sistem tanpa saling menyalahkan (*no-blame culture*)** serta menyusun langkah korektif bersama (**C**)."
      }
    ],
    "3": [
      {
        "pattern": "UU No. 20 Tahun 2023 (UU ASN)",
        "question": "Dalam pembentukan kelompok kerja penyusunan standar kompetensi jabatan, muncul usulan agar hak suara perumusan hanya diberikan kepada pegawai berstatus PNS saja. Sikap Anda adalah ....",
        "options": [
          "A. Mengusulkan pemisahan kelompok kerja antara PNS dan PPPK agar masing-masing menyusun draf terpisah",
          "B. Menyerahkan penentuan hak suara sepenuhnya kepada ketua kelompok kerja tanpa menyampaikan saran",
          "C. Menyarankan pelibatan setara antara pegawai PNS dan PPPK sesuai kompetensi serta prinsip sistem merit",
          "D. Meminta pegawai PPPK bertindak sebagai pencatat notulen saja tanpa ikut memberikan usulan materi",
          "E. Mendukung usulan tersebut karena pegawai PNS dianggap lebih memahami struktur jabatan di instansi"
        ],
        "answer": "C",
        "explanation": "Sesuai **UU No. 20 Tahun 2023**, PNS dan PPPK memiliki kesetaraan hak pengembangan serta kontribusi berbasis **Sistem Merit**. Pilihan **C** meraih **skor 5** karena mendorong kolaborasi inklusif tanpa diskriminasi status ASN."
      },
      {
        "pattern": "Core Values ASN **BerAKHLAK**",
        "question": "Tim Anda diminta menyusun rancangan sistem pemantauan kinerja yang melibatkan masukan dari unit layanan, bagian perencanaan, dan perwakilan pengguna layanan. Sikap Anda adalah ....",
        "options": [
          "A. Mengundang unit lain hanya pada tahap sosialisasi akhir setelah seluruh fitur sistem selesai dibangun",
          "B. Mengutamakan usulan bagian perencanaan saja karena berkaitan langsung dengan indikator kinerja utama",
          "C. Meminta setiap unit mengirimkan usulan tertulis tanpa perlu mengadakan forum penyelarasan bersama",
          "D. Menyusun rancangan sistem berdasarkan pandangan internal tim saja agar proses perumusan cepat selesai",
          "E. Membuka ruang diskusi kolaboratif lintas unit dan menampung masukan pengguna layanan secara terstruktur"
        ],
        "answer": "E",
        "explanation": "Nilai **Kolaboratif** dan **Berorientasi Pelayanan** dalam **BerAKHLAK** diwujudkan melalui keterbukaan bekerja sama lintas unit serta melibatkan penerima manfaat layanan (**A**, **skor 5**)."
      },
      {
        "pattern": "UU No. 25 Tahun 2009 (Pelayanan Publik)",
        "question": "Unit pengaduan dan unit teknis perizinan sering berbeda penjelasan mengenai batas waktu penyelesaian berkas sehingga masyarakat bingung saat bertanya di kedua loket tersebut. Sikap Anda adalah ....",
        "options": [
          "A. Menyarankan warga menanyakan kepastian waktu penyelesaian langsung kepada kepala bidang perizinan",
          "B. Meminta masyarakat mengikuti penjelasan dari loket teknis perizinan karena unit tersebut yang menerbitkan izin",
          "C. Menyelaraskan standar waktu layanan antara kedua unit agar informasi yang diterima warga seragam dan pasti",
          "D. Mengusulkan penghapusan layanan informasi waktu penyelesaian di loket pengaduan agar tidak membingungkan",
          "E. Membiarkan perbedaan penjelasan tersebut karena masing-masing unit memiliki catatan kerja internal sendiri"
        ],
        "answer": "C",
        "explanation": "Sesuai asas **kepastian hukum dan keterbukaan** dalam **UU No. 25 Tahun 2009**, standar pelayanan harus konsisten di seluruh lini. Opsi **C** memperoleh **skor 5** karena menyelaraskan koordinasi antarunit demi kepastian informasi bagi publik."
      },
      {
        "pattern": "UU No. 27 Tahun 2022 (Pelindungan Data Pribadi / PDP)",
        "question": "Seorang rekan dari seksi lain meminta Anda mengirimkan file Excel berisi nomor induk kependudukan dan riwayat kesehatan peserta tes melalui grup percakapan umum agar cepat diunduh. Sikap Anda adalah ....",
        "options": [
          "A. Mengirimkan file tersebut melalui pesan pribadi aplikasi percakapan tanpa mengaktifkan kata sandi dokumen",
          "B. Mengunggah file data peserta ke tautan penyimpanan awan terbuka yang dapat diakses siapa saja",
          "C. Mengirimkan file tersebut ke grup percakapan umum lalu menghapusnya setelah lima menit diunduh rekan",
          "D. Menolak pengiriman lewat grup terbuka dan mengarahkan transfer lewat kanal resmi terenkripsi berizin",
          "E. Meminta rekan tersebut datang membawa flashdisk pribadi untuk menyalin seluruh data peserta tes"
        ],
        "answer": "D",
        "explanation": "Riwayat kesehatan dan nomor identitas termasuk **Data Pribadi** yang dilindungi **UU No. 27 Tahun 2022**. Opsi **D** mendapat **skor 5** karena mencegah kebocoran data lewat grup terbuka sekaligus memfasilitasi kerja sama melalui kanal resmi terenkripsi."
      },
      {
        "pattern": "PP No. 94 Tahun 2021 (Disiplin PNS)",
        "question": "Sebuah vendor penyedia jasa percetakan mengajak tim panitia pengadaan makan malam bersama dan menawarkan cenderamata bernilai tinggi menjelang pengumuman pemenang lelang. Sikap Anda adalah ....",
        "options": [
          "A. Menerima tawaran tersebut dengan syarat vendor tetap mengikuti seluruh ketentuan spesifikasi lelang",
          "B. Menolak ajakan makan malam dan cenderamata tersebut secara sopan demi menjaga integritas proses lelang",
          "C. Meminta ketua panitia mewakili tim menghadiri undangan vendor agar komunikasi kemitraan tetap terjaga",
          "D. Menerima cenderamata tersebut untuk dibagikan kepada seluruh staf kantor setelah pengumuman selesai",
          "E. Menghadiri jamuan makan malam tersebut demi menjaga hubungan baik tetapi menolak cenderamata yang diberikan"
        ],
        "answer": "B",
        "explanation": "Sesuai **PP No. 94 Tahun 2021**, ASN wajib menolak gratifikasi dan menghindari konflik kepentingan. Pilihan **B** meraih **skor 5** karena menolak seluruh bentuk jamuan maupun cenderamata dari peserta lelang secara santun dan berintegritas."
      },
      {
        "pattern": "SKB 11 Kementerian/Lembaga (Penanganan Radikalisme ASN)",
        "question": "Dalam diskusi lintas tim di ruang istirahat, seorang rekan mengajak rekan lainnya untuk tidak mengikuti upacara peringatan hari besar nasional karena dianggap bertentangan dengan pandangannya. Sikap Anda adalah ....",
        "options": [
          "A. Memberikan pemahaman santun mengenai kewajiban kesetiaan ASN terhadap negara serta melapor bila berlanjut",
          "B. Meninggalkan ruang istirahat tanpa berkomentar agar tidak terlibat perdebatan dengan rekan tersebut",
          "C. Menganggap ajakan tersebut sebagai candaan ringan biasa yang tidak perlu ditanggapi secara serius",
          "D. Memarahi rekan tersebut di hadapan seluruh pegawai karena dinilai tidak memiliki jiwa nasionalisme",
          "E. Mendukung kebebasan rekan tersebut untuk tidak hadir upacara asalkan pekerjaan kantornya tetap selesai"
        ],
        "answer": "A",
        "explanation": "Berdasarkan **SKB 11 Kementerian/Lembaga**, sikap tepat menghadapi ajakan anti-nasionalisme di lingkungan kerja adalah **memberi edukasi persuasif secara santun** serta **melaporkan melalui jalur resmi apabila terindikasi berlanjut** (**B**, **skor 5**)."
      }
    ],
    "4": [
      {
        "pattern": "1. Pelayanan Publik (`TKP-01`)",
        "question": "Seorang pemohon datang membawa surat rujukan dari dinas terkait, tetapi petugas bagian verifikasi berkas sedang mengikuti rapat koordinasi hingga siang hari. Sikap Anda adalah ....",
        "options": [
          "A. Meminta pemohon meninggalkan berkasnya di meja resepsionis tanpa memberikan tanda terima pemeriksaan",
          "B. Mengarahkan pemohon ke loket lain yang tidak menangani jenis surat rujukan dari dinas tersebut",
          "C. Membantu memeriksa kelengkapan berkas pemohon lebih dulu dan berkoordinasi dengan verifikator agar diproses",
          "D. Menyarankan pemohon pulang dan kembali lagi besok pagi agar dapat bertemu langsung dengan verifikator",
          "E. Meminta maaf dengan ramah dan menyarankan pemohon menunggu di lobi hingga rapat koordinasi selesai"
        ],
        "answer": "C",
        "explanation": "Pola **skor 5** pada Pelayanan Publik mengedepankan **inisiatif membantu langsung hingga tuntas** (**B**), bukan sekadar meminta maaf dan membuat pemohon menunggu tanpa kepastian seperti jebakan **skor 4** pada opsi **E**."
      },
      {
        "pattern": "2. Jejaring Kerja (`TKP-02`)",
        "question": "Subbagian umum dan subbagian kepegawaian memiliki jadwal penggunaan aula kantor yang bentrok untuk dua kegiatan pelatihan internal pada tanggal yang sama. Tindakan Anda adalah ....",
        "options": [
          "A. Mengeluhkan kurangnya koordinasi peminjaman ruangan di grup percakapan pegawai kantor",
          "B. Meminta petugas kebersihan aula menentukan bagian mana yang lebih berhak menggunakan ruangan tersebut",
          "C. Mengalah dan membatalkan jadwal pelatihan unit Anda agar subbagian lain dapat memakai aula lebih dulu",
          "D. Tetap memasang perlengkapan pelatihan unit Anda lebih awal di aula agar tidak ditempati bagian lain",
          "E. Menghubungi koordinator kedua subbagian untuk mendiskusikan penyesuaian jam atau pembagian ruang aula"
        ],
        "answer": "E",
        "explanation": "Pola **skor 5** pada Jejaring Kerja adalah **mendiskusikan perbedaan secara konstruktif dan menyelaraskan solusi bersama** (**B**). Opsi **C** merupakan jebakan **skor 4** karena mengalah pasif dengan mengorbankan jadwal pelatihan sendiri."
      },
      {
        "pattern": "3. Sosial Budaya (`TKP-03`)",
        "question": "Dalam tim kerja proyek lintas daerah, seorang rekan dari luar pulau tampak pendiam saat makan siang bersama karena menu yang disediakan kurang cocok dengan kebiasaan daerah asalnya. Sikap Anda adalah ....",
        "options": [
          "A. Memintanya membiasakan diri menyantap menu lokal karena seluruh anggota tim memakan hidangan yang sama",
          "B. Membicarakan ketidaksukaannya terhadap makanan lokal bersama rekan lain di meja makan yang berbeda",
          "C. Menyarankannya membawa bekal makanan sendiri dari rumah pada pertemuan kerja tim berikutnya",
          "D. Mengajaknya berbincang hangat dan menanyakan pilihan menu yang sesuai agar ia merasa nyaman di tim",
          "E. Tetap menikmati makan siang seperti biasa tanpa mengganggu kenyamanan rekan yang sedang diam tersebut"
        ],
        "answer": "D",
        "explanation": "Pola **skor 5** pada Sosial Budaya adalah **berpartisipasi aktif membangun inklusivitas dan keakraban lintas budaya** (**B**), bukan sekadar menghormati secara pasif dengan membiarkannya menyendiri seperti pada opsi **E**."
      },
      {
        "pattern": "4. TIK & Digitalisasi (`TKP-04`)",
        "question": "Instansi Anda mengintegrasikan sistem pelaporan surat masuk ke aplikasi berbasis awan, namun beberapa staf tata usaha masih menyimpan catatan surat secara terpisah di komputer masing-masing. Sikap Anda adalah ....",
        "options": [
          "A. Meminta bagian teknologi informasi mengirimkan surat peringatan kepada staf yang belum memakai aplikasi",
          "B. Menjelaskan manfaat sinkronisasi data dan memandu staf tata usaha memindahkan catatan surat bersama-sama",
          "C. Mengunggah catatan surat bagian Anda sendiri ke aplikasi awan dan menyuruh staf lain membaca panduannya",
          "D. Mengumpulkan seluruh file catatan dari staf tata usaha lalu mengunggahkannya sendirian setiap sore",
          "E. Membiarkan staf tata usaha menggunakan pencatatan terpisah selama laporan bulanan tetap terkumpul"
        ],
        "answer": "B",
        "explanation": "Pola **skor 5** pada TIK & Digitalisasi adalah **membimbing rekan agar mampu mengadopsi sistem digital secara mandiri** (**A**), bukan menyuruh membaca panduan sendiri (jebakan **skor 4** pada opsi **C**)."
      },
      {
        "pattern": "5. Profesionalisme (`TKP-05`)",
        "question": "Menjelang penutupan tahun anggaran, Anda mendapat tugas menyusun laporan pertanggungjawaban kegiatan sekaligus diminta rekan menggantikan tugas piketnya karena alasan keluarga. Sikap Anda adalah ....",
        "options": [
          "A. Menerima penggantian piket terlebih dahulu dan menunda penyusunan laporan pertanggungjawaban ke besok",
          "B. Mengerjakan laporan pertanggungjawaban di meja piket sehingga konsentrasi pemeriksaan bukti terpecah",
          "C. Menyelesaikan laporan pertanggungjawaban utama sesuai tenggat dulu lalu membantu mengatur jadwal piket",
          "D. Mengeluhkan padatnya jadwal akhir tahun kepada rekan tersebut sebelum menyetujui permintaannya",
          "E. Menolak membantu sama sekali meskipun laporan pertanggungjawaban Anda sudah selesai lebih awal"
        ],
        "answer": "C",
        "explanation": "Pola **skor 5** pada Profesionalisme adalah **menjaga tanggung jawab utama terlebih dahulu melalui skala prioritas yang jelas** (**B**), baru membantu rekan secara terukur."
      },
      {
        "pattern": "6. Anti Radikalisme (`TKP-06`)",
        "question": "Seorang rekan kerja membagikan tautan artikel berisi ajakan memusuhi kelompok masyarakat tertentu di grup koordinasi proyek dengan alasan sekadar meneruskan informasi. Sikap Anda adalah ....",
        "options": [
          "A. Membiarkan tautan tersebut tenggelam oleh pesan pekerjaan lain agar suasana grup tidak menjadi canggung",
          "B. Mengingatkan rekan dengan sopan bahwa artikel itu berisi provokasi keliru dan mengarahkan grup tetap fokus",
          "C. Menghapus tautan tersebut dari riwayat obrolan pribadi tanpa memberikan penjelasan kepada anggota grup",
          "D. Langsung keluar dari grup koordinasi proyek agar terhindar dari diskusi yang tidak berkaitan dengan kerja",
          "E. Membalas dengan tautan artikel pembanding tanpa menjelaskan bahaya penyebaran narasi permusuhan"
        ],
        "answer": "B",
        "explanation": "Pola **skor 5** pada Anti Radikalisme adalah **proaktif meluruskan provokasi secara santun dan menjaga kondusivitas ruang kerja** (**B**), bukan langsung keluar grup tanpa edukasi seperti jebakan **skor 4** pada opsi **D**."
      }
    ]
  },
  "TKP-03": {
    "0": [
      {
        "question": "Anda ditugaskan menjadi ketua kelompok kerja yang beranggotakan pegawai dari berbagai latar belakang suku dan daerah asal, namun pada pertemuan awal mereka cenderung berkelompok berdasarkan kesamaan daerah saja. Sikap Anda adalah ....",
        "options": [
          "A. Merancang subtim campuran lintas daerah asal dan membuka sesi perkenalan santai agar semua berbaur",
          "B. Menunggu anggota kelompok menyadari pentingnya pembauran seiring berjalannya waktu pelaksanaan proyek",
          "C. Membagikan tugas secara tertulis melalui surel sehingga setiap anggota bekerja dari meja masing-masing",
          "D. Menegur anggota kelompok yang hanya berbicara dengan rekan sedaerahnya di hadapan forum pertemuan",
          "E. Membiarkan pembagian kelompok berdasarkan kesamaan daerah agar komunikasi awal berjalan lebih nyaman"
        ],
        "answer": "A",
        "explanation": "Peran ASN sebagai **Perekat dan Pemersatu Bangsa** menuntut tindakan aktif **mencegah terbentuknya kelompok eksklusif berbasis daerah** dan membangun kerja sama inklusif (**B**, **skor 5**)."
      },
      {
        "question": "Seorang pemohon penyandang disabilitas pengguna kursi roda datang ke kantor pelayanan Anda untuk mengurus legalisasi dokumen, sementara meja loket reguler memiliki tinggi yang sulit dijangkaunya. Tindakan Anda adalah ....",
        "options": [
          "A. Menjelaskan bahwa kantor belum memiliki meja rendah sehingga ia perlu didampingi keluarga lain kali",
          "B. Memintanya berpindah ke ruang tata usaha di bagian belakang gedung yang memiliki meja lebih rendah",
          "C. Segera menghampirinya di area tunggu yang sejajar dengan ramah dan memproses legalisasi hingga selesai",
          "D. Menyarankannya meminta bantuan pengunjung lain untuk menyerahkan berkas ke atas meja loket reguler",
          "E. Memintanya menunggu di depan loket sambil mencoba meraih berkas dari balik kaca pembatas tinggi"
        ],
        "answer": "C",
        "explanation": "Toleransi aktif dan inklusif terhadap **penyandang disabilitas** diwujudkan dengan **menyediakan layanan bermartabat dan mudah diakses secara langsung** (**B**, **skor 5**) tanpa menyulitkan pemohon."
      }
    ],
    "1": [
      {
        "pattern": "Ditempatkan di daerah dengan bahasa dan adat berbeda",
        "question": "Anda dipindahtugaskan ke kantor unit pelayanan di wilayah kepulauan yang masyarakatnya memiliki tata cara sapaan adat khas sebelum menyampaikan keperluan resmi. Sikap Anda adalah ....",
        "options": [
          "A. Meminta warga langsung menyampaikan inti keperluan administrasi agar waktu antrean menjadi lebih singkat",
          "B. Menggunakan gaya komunikasi dari daerah asal Anda karena merasa cara tersebut lebih praktis dan lugas",
          "C. Bersikap sopan, menghormati adat setempat, dan langsung melayani warga sesuai urutan prosedur baku",
          "D. Menyerahkan seluruh pelayanan tatap muka kepada rekan asli daerah setempat agar tidak salah ucap",
          "E. Mempelajari ungkapan sapaan adat setempat, menerapkannya dengan ramah, dan tetap patuh pada SOP"
        ],
        "answer": "E",
        "explanation": "Opsi **E** meraih **skor 5** karena **proaktif mempelajari tata krama lokal dan berbaur dengan warga** tanpa meninggalkan SOP. Opsi **C** merupakan pengecoh **skor 4** karena bersikap sopan tetapi masih menjaga jarak secara kultural."
      },
      {
        "pattern": "Ditawari hidangan adat yang dilarang agama pribadi",
        "question": "Saat menghadiri jamuan syukuran panen bersama tokoh masyarakat setempat, panitia menyuguhkan minuman fermentasi tradisional yang dilarang oleh keyakinan agama Anda. Sikap Anda adalah ....",
        "options": [
          "A. Meninggalkan ruang jamuan lebih awal agar tidak merasa canggung saat warga lain menikmati minuman tersebut",
          "B. Menolak dengan penuh hormat atas sambutan hangat warga, menjelaskan batasan keyakinan, dan menikmati hidangan lain",
          "C. Menolak minuman tersebut dengan sopan lalu segera mengalihkan pembicaraan ke topik program kerja",
          "D. Mencicipi sedikit minuman tersebut sebagai bentuk penghormatan tertinggi kepada tokoh adat setempat",
          "E. Menyampaikan secara tegas bahwa panitia seharusnya tidak menyajikan minuman terlarang dalam acara resmi"
        ],
        "answer": "B",
        "explanation": "Opsi **B** memperoleh **skor 5** karena menjaga prinsip keyakinan pribadi sekaligus **menghargai niat baik tuan rumah dan menjaga keakraban** dengan menikmati hidangan lain yang sesuai. Opsi **C** adalah pengecoh **skor 4** yang kurang hangat secara sosial."
      },
      {
        "pattern": "Rapat tim berbenturan dengan jadwal ibadah rutin anggota",
        "question": "Penyusunan laporan akhir tahun tim Anda dijadwalkan berlangsung hingga sore hari, bertepatan dengan waktu pelaksanaan ibadah rutin salah satu anggota tim yang berbeda keyakinan. Sikap Anda adalah ....",
        "options": [
          "A. Meminta anggota tersebut menunda waktu ibadahnya sebentar hingga seluruh bagian laporan selesai dibahas",
          "B. Mempersilakan anggota yang bersangkutan meninggalkan rapat lebih awal untuk menjalankan ibadahnya",
          "C. Menyarankan anggota tersebut mengirimkan masukan laporan secara tertulis tanpa perlu hadir di rapat",
          "D. Tetap melanjutkan rapat tanpa jeda dan membagikan hasil keputusan rapat kepadanya keesokan hari",
          "E. Memberikan jeda waktu istirahat ibadah bagi semua anggota dan menyesuaikan jadwal agar tetap efektif"
        ],
        "answer": "E",
        "explanation": "Opsi **E** meraih **skor 5** karena mengakomodasi hak beribadah sekaligus menjaga partisipasi penuh anggota dalam rapat. Opsi **B** adalah pengecoh **skor 4** karena mengizinkan ibadah tetapi mengurangi keterlibatan anggota tersebut di sesi akhir rapat."
      },
      {
        "pattern": "Candaan bernuansa stereotip suku/logat di ruang kerja",
        "question": "Di sela waktu istirahat di ruang kerja, seorang rekan melontarkan candaan yang mengaitkan kebiasaan bekerja lambat dengan asal suku tertentu di hadapan rekan lainnya. Sikap Anda adalah ....",
        "options": [
          "A. Meninggalkan ruang kerja menuju kantin tanpa menanggapi ucapan yang dilontarkan rekan tersebut",
          "B. Menegur secara santun bahwa candaan stereotip dapat melukai perasaan dan mengalihkan ke topik positif",
          "C. Tidak ikut tertawa agar rekan tersebut menyadari sendiri bahwa candaannya kurang pantas diucapkan",
          "D. Ikut tersenyum sekadar menjaga suasana santai agar tidak terjadi ketegangan antarrekan di ruangan",
          "E. Memarahi rekan tersebut dengan suara keras di depan pegawai lain agar ia merasa jera"
        ],
        "answer": "B",
        "explanation": "Opsi **B** mendapat **skor 5** karena berani **menegur secara santun namun jelas** untuk mencegah prasangka SARA dan menjaga keharmonisan ruang kerja, sedangkan opsi **C** adalah pengecoh **skor 4** yang bersifat pasif."
      },
      {
        "pattern": "Warga adat menolak program pemerintah karena mitos/tradisi",
        "question": "Masyarakat di wilayah binaan Anda menolak program penanaman bibit tanaman pelindung lereng karena meyakini mitos bahwa jenis pohon tersebut membawa kesialan bagi kampung. Sikap Anda adalah ....",
        "options": [
          "A. Mengatakan kepada warga bahwa kepercayaan terhadap mitos sudah ketinggalan zaman di era modern",
          "B. Tetap menanam bibit pohon tersebut di lereng kampung karena program sudah dianggarkan pemerintah",
          "C. Berdialog terbuka bersama tokoh adat dengan hormat untuk mencari jenis pohon lokal yang selaras tradisi",
          "D. Membatalkan seluruh program penghijauan di kampung tersebut dan memindahkannya ke wilayah lain",
          "E. Menjelaskan manfaat ilmiah pohon pelindung secara logis dan berulang kali kepada warga setempat"
        ],
        "answer": "C",
        "explanation": "Opsi **C** meraih **skor 5** karena **berdialog penuh hormat dengan tokoh adat** untuk menemukan titik temu kultural tanpa merendahkan nilai lokal. Opsi **E** adalah pengecoh **skor 4** karena hanya mengulang penjelasan logis tanpa pendekatan budaya."
      }
    ],
    "2": [
      {
        "pattern": "Bahasa & Komunikasi Lintas Suku",
        "question": "Dalam diskusi kelompok lintas kabupaten yang diikuti peserta dari beragam latar belakang daerah, beberapa peserta mulai menggunakan istilah lokal yang tidak dipahami peserta lain. Sikap Anda adalah ....",
        "options": [
          "A. Membalas diskusi menggunakan istilah dari daerah asal Anda agar peserta lain merasakan hal yang sama",
          "B. Meminta panitia memisahkan kelompok diskusi berdasarkan kesamaan bahasa daerah masing-masing peserta",
          "C. Memilih diam dan mencatat bagian diskusi yang disampaikan menggunakan bahasa Indonesia saja",
          "D. Mengajak seluruh peserta menggunakan bahasa Indonesia yang jelas agar gagasan dipahami bersama secara adil",
          "E. Menertawakan penggunaan logat dan istilah lokal tersebut sebagai pencair suasana di tengah rapat"
        ],
        "answer": "D",
        "explanation": "Pada dimensi **Bahasa & Komunikasi Lintas Suku**, opsi **D** mendapat **skor 5** karena mengutamakan **bahasa persatuan di forum majemuk** agar tidak ada peserta yang merasa terpinggirkan."
      },
      {
        "pattern": "Inklusivitas Penyandang Disabilitas",
        "question": "Unit kerja Anda akan menyelenggarakan sosialisasi layanan publik berbasis daring yang juga diikuti oleh beberapa peserta penyandang disabilitas sensorik penglihatan. Sikap Anda adalah ....",
        "options": [
          "A. Mengadakan sesi sosialisasi terpisah khusus bagi peserta disabilitas setelah acara utama selesai",
          "B. Membagikan salinan salindia presentasi standar tanpa penyesuaian karena materi sudah cukup jelas",
          "C. Menyiapkan materi teks yang ramah pembaca layar serta memandu jalannya sesi secara deskriptif",
          "D. Mengurangi porsi materi teknis dalam sosialisasi agar peserta disabilitas tidak kesulitan mengikuti",
          "E. Menyarankan peserta penyandang disabilitas penglihatan untuk meminta bantuan keluarga saat menyimak sesi"
        ],
        "answer": "C",
        "explanation": "Dimensi **Inklusivitas Penyandang Disabilitas** pada **skor 5** diwujudkan dengan **menyediakan akses informasi ramah difabel dan kesempatan setara dalam forum bersama** (**B**)."
      },
      {
        "pattern": "Konflik & Hoaks Bernuansa SARA",
        "question": "Beredar kabar tidak benar di lingkungan sekitar kantor bahwa penutupan jalan untuk perbaikan saluran air sengaja diarahkan untuk menghambat kegiatan keagamaan warga tertentu. Sikap Anda adalah ....",
        "options": [
          "A. Membalas komentar warga di media sosial dengan menyalahkan pihak yang menyebarkan kabar bohong",
          "B. Menghindari pembahasan isu penutupan jalan tersebut dan menunggu penjelasan resmi dari dinas pekerjaan umum",
          "C. Membuka paksa penutup jalan proyek agar tidak menimbulkan prasangka buruk dari kelompok warga",
          "D. Menjelaskan jadwal teknis perbaikan secara transparan kepada warga serta merangkul tokoh setempat meredam isu",
          "E. Menyampaikan bahwa urusan teknis perbaikan jalan bukan merupakan tanggung jawab unit kerja Anda"
        ],
        "answer": "D",
        "explanation": "Pada dimensi **Konflik & Hoaks Bernuansa SARA**, pilihan **skor 5** adalah **B** karena meredam emosi, memberikan fakta transparan, dan melibatkan tokoh masyarakat secara netral."
      },
      {
        "pattern": "Tradisi Lokal vs Aturan Hukum/Gratifikasi",
        "question": "Setelah tim Anda selesai memberikan pelatihan kewirausahaan di sebuah desa wisata, pengurus desa menyerahkan kain tenun bernilai mahal sebagai tanda ikatan persaudaraan adat. Sikap Anda adalah ....",
        "options": [
          "A. Membawa pulang kain tenun tersebut lalu menjadikannya pajangan pribadi di ruang kerja kantor",
          "B. Menghargai niat baik warga, menjelaskan batas aturan gratifikasi secara santun, dan menolak pemberian bernilai",
          "C. Menolak pemberian tersebut secara kaku sambil membacakan pasal hukuman disiplin pegawai negeri",
          "D. Menerima kain tenun tersebut dengan senang hati karena menolak pemberian adat dianggap tidak sopan",
          "E. Meminta pengurus desa menitipkan kain tenun tersebut di kantor kelurahan untuk diambil bulan depan"
        ],
        "answer": "B",
        "explanation": "Pada dimensi **Tradisi Lokal vs Aturan Hukum/Gratifikasi**, opsi **B** memperoleh **skor 5** karena **menghormati niat baik budaya setempat sembari mengedukasi batas hukum secara santun**."
      }
    ],
    "3": [
      {
        "pattern": "UU No. 20 Tahun 2023 (UU ASN)",
        "question": "Dalam seleksi internal pengiriman peserta pelatihan kepemimpinan daerah, beberapa pegawai mengusulkan agar prioritas hanya diberikan kepada pegawai asli daerah setempat. Sikap Anda adalah ....",
        "options": [
          "A. Mengusulkan penundaan pengiriman peserta pelatihan hingga seluruh pegawai menyepakati kriteria asal daerah",
          "B. Menyetujui usulan tersebut sebagai bentuk penghargaan terhadap putra daerah yang lama mengabdi",
          "C. Menyerahkan penentuan peserta kepada hasil pemungutan suara seluruh pegawai di ruang rapat",
          "D. Membagi kuota pelatihan secara seimbang berdasarkan jumlah suku pegawai yang ada di kantor",
          "E. Mengusulkan penetapan peserta berdasarkan rekam jejak kompetensi dan kebutuhan organisasi secara objektif"
        ],
        "answer": "E",
        "explanation": "Sesuai **UU No. 20 Tahun 2023**, manajemen dan pengembangan kompetensi ASN wajib berlandaskan **Sistem Merit** (kualifikasi, kompetensi, dan kinerja) tanpa diskriminasi suku atau asal daerah (**B**, **skor 5**)."
      },
      {
        "pattern": "Core Values ASN **BerAKHLAK**",
        "question": "Suasana ruang kerja di bidang Anda terasa kurang harmonis setelah terjadi perbedaan pendapat mengenai penentuan lokasi kegiatan bakti sosial di wilayah pinggiran kota. Sikap Anda adalah ....",
        "options": [
          "A. Mengusulkan pembatalan kegiatan bakti sosial tahun ini agar suasana ruang kerja kembali tenang",
          "B. Mengajak seluruh rekan berdiskusi dengan kepala dingin untuk menyepakati lokasi yang paling bermanfaat bagi warga",
          "C. Memilih tidak ikut campur dalam perdebatan dan menyerahkan keputusan lokasi kepada panitia inti saja",
          "D. Tetap mempertahankan usulan lokasi pilihan Anda karena dianggap paling dekat dari kantor dinas",
          "E. Mengikuti kelompok rekan yang suaranya paling banyak tanpa mempertimbangkan kebutuhan warga sekitar"
        ],
        "answer": "B",
        "explanation": "Nilai **Harmonis** dan **Kolaboratif** dalam **BerAKHLAK** mendorong ASN menjaga suasana kerja kondusif serta menyatukan perbedaan demi kepentingan masyarakat luas (**A**, **skor 5**)."
      },
      {
        "pattern": "UU No. 25 Tahun 2009 (Pelayanan Publik)",
        "question": "Seorang warga lanjut usia yang menggunakan alat bantu jalan datang ke loket layanan terpadu ketika seluruh petugas pendamping khusus sedang menangani pemohon lain. Sikap Anda adalah ....",
        "options": [
          "A. Memintanya berdiri menunggu di samping meja informasi hingga petugas pendamping khusus selesai bertugas",
          "B. Menyarankannya datang kembali pada sore hari saat kondisi ruang pelayanan sudah tidak terlalu ramai",
          "C. Segera menghampirinya, mempersilakannya duduk di kursi prioritas, dan membantu proses administrasinya",
          "D. Meminta petugas keamanan mencarikan kursi kosong di luar gedung untuk tempatnya menunggu giliran",
          "E. Mengarahkannya mengambil nomor antrean reguler seperti warga lainnya demi menjaga persamaan aturan"
        ],
        "answer": "C",
        "explanation": "Salah satu asas utama dalam **UU No. 25 Tahun 2009** adalah **fasilitas dan perlakuan khusus bagi kelompok rentan** (lansia, ibu hamil, penyandang disabilitas). Opsi **C** mendapat **skor 5** karena langsung memberikan pelayanan prioritas yang manusiawi."
      },
      {
        "pattern": "UU No. 27 Tahun 2022 (Pelindungan Data Pribadi / PDP)",
        "question": "Seorang panitia acara komunitas budaya meminta daftar nama, alamat lengkap, dan agama seluruh pegawai di unit Anda untuk keperluan pengiriman undangan kegiatan. Sikap Anda adalah ....",
        "options": [
          "A. Meminta panitia menanyakan sendiri data alamat dan agama kepada masing-masing pegawai di ruangan",
          "B. Menolak memberikan rincian data pribadi pegawai dan menyarankan pengiriman undangan melalui tata usaha",
          "C. Memberikan daftar nama dan alamat saja tanpa mencantumkan agama pegawai agar privasi tetap terjaga",
          "D. Menempelkan formulir pendaftaran terbuka di papan pengumuman agar panitia menyalin sendiri datanya",
          "E. Mengirimkan salinan daftar pegawai tersebut setelah meminta panitia berjanji tidak menyebarluaskannya"
        ],
        "answer": "B",
        "explanation": "Dalam **UU No. 27 Tahun 2022 (UU PDP)**, agama dan alamat merupakan **Data Pribadi** yang tidak boleh diserahkan kepada pihak luar tanpa persetujuan sah pemilik data. Opsi **B** memperoleh **skor 5** karena melindungi privasi pegawai sekaligus memberi jalur surat resmi."
      },
      {
        "pattern": "PP No. 94 Tahun 2021 (Disiplin PNS)",
        "question": "Seorang rekan kerja mengajak Anda pulang lebih awal sebelum jam kerja berakhir untuk menghadiri acara syukuran keluarga besar di luar kota dengan alasan pekerjaan hari itu sudah sepi. Sikap Anda adalah ....",
        "options": [
          "A. Pulang lebih awal setelah menitipkan pesan kepada petugas keamanan apabila ada pimpinan mencari",
          "B. Mengikuti ajakan rekan tersebut karena seluruh tugas harian Anda memang sudah selesai dikerjakan",
          "C. Menolak ajakan pulang awal secara sopan dan tetap berada di tempat kerja hingga jam pulang resmi",
          "D. Menyarankan rekan tersebut pulang lebih dulu sementara Anda menutupi ketidakhadirannya jika ditanya",
          "E. Mengajukan izin keluar kantor sebentar untuk menghadiri syukuran lalu tidak kembali lagi ke kantor"
        ],
        "answer": "C",
        "explanation": "Sesuai **PP No. 94 Tahun 2021**, menaati ketentuan jam kerja merupakan kewajiban disiplin setiap PNS. Opsi **C** meraih **skor 5** karena menolak pelanggaran jam kerja dengan sopan dan menjaga integritas kehadiran."
      },
      {
        "pattern": "SKB 11 Kementerian/Lembaga (Penanganan Radikalisme ASN)",
        "question": "Anda menemukan pamflet digital berisi ujaran kebencian terhadap kelompok pemeluk agama tertentu yang dicetak menggunakan mesin pencetak milik kantor oleh oknum pegawai. Sikap Anda adalah ....",
        "options": [
          "A. Menegur seluruh pegawai di ruangan secara terbuka dengan nada tinggi untuk mencari pelaku pencetakan",
          "B. Mengamankan bukti pamflet tersebut secara hati-hati dan melaporkannya ke atasan berwenang sesuai aturan",
          "C. Membiarkan lembaran tersebut di meja mesin pencetak karena khawatir dianggap mencampuri urusan orang",
          "D. Membuang lembaran pamflet tersebut ke tempat sampah agar tidak terbaca oleh pegawai maupun warga",
          "E. Memfoto pamflet tersebut lalu menyebarkannya ke media sosial agar masyarakat mengetahui pelakunya"
        ],
        "answer": "B",
        "explanation": "Penyebaran ujaran kebencian SARA menggunakan fasilitas negara merupakan pelanggaran serius dalam **SKB 11 Kementerian/Lembaga**. Opsi **B** mendapat **skor 5** karena mengamankan bukti dan menempuh pelaporan resmi kepada atasan berwenang."
      }
    ],
    "4": [
      {
        "pattern": "1. Pelayanan Publik (`TKP-01`)",
        "question": "Seorang warga pendatang yang belum fasih berbahasa Indonesia tampak kebingungan mengisi formulir pendaftaran layanan kesehatan di meja administrasi unit Anda. Sikap Anda adalah ....",
        "options": [
          "A. Tersenyum ramah dan memintanya mencari contoh pengisian formulir yang tertempel di dinding ruang tunggu",
          "B. Memintanya pulang terlebih dahulu untuk membawa pendamping yang fasih berbahasa Indonesia dengan baik",
          "C. Mendekatinya dengan ramah, menjelaskan isi kolom dengan bahasa sederhana, dan membantunya hingga selesai",
          "D. Menyarankannya bertanya kepada pemohon lain di antrean sebelah agar dapat membantu menerjemahkan",
          "E. Mengisi seluruh formulirnya secara sepihak tanpa menanyakan kebenaran data pribadi yang bersangkutan"
        ],
        "answer": "C",
        "explanation": "Pola **skor 5** pada Pelayanan Publik adalah **memberi pendampingan langsung secara empatik hingga tuntas** (**B**), bukan sekadar menyuruh warga melihat contoh di dinding seperti jebakan **skor 4** pada opsi **A**."
      },
      {
        "pattern": "2. Jejaring Kerja (`TKP-02`)",
        "question": "Pelaksanaan festival budaya daerah yang melibatkan dinas pariwisata dan dinas pendidikan mengalami perbedaan jadwal gladi bersih sehingga berpotensi mengacaukan urutan acara. Sikap Anda adalah ....",
        "options": [
          "A. Melaksanakan gladi bersih khusus bagi pengisi acara dari unit Anda saja sesuai jadwal awal yang dibuat",
          "B. Meminta pembawa acara menyesuaikan urutan penampilan secara mendadak pada hari pelaksanaan festival",
          "C. Melaporkan ketidaksiapan jadwal gladi bersih kedua dinas kepada pimpinan daerah sebelum acara dimulai",
          "D. Menghubungi perwakilan kedua dinas untuk menyusun ulang jadwal gladi bersih bersama agar acara lancar",
          "E. Menunggu keputusan akhir dari ketua panitia daerah tanpa menghubungi perwakilan kedua dinas tersebut"
        ],
        "answer": "D",
        "explanation": "Pola **skor 5** pada Jejaring Kerja menekankan **komunikasi aktif lintas instansi dan penyelarasan jadwal bersama** (**B**) demi keberhasilan acara bersama."
      },
      {
        "pattern": "3. Sosial Budaya (`TKP-03`)",
        "question": "Pada perayaan hari jadi daerah, sebagian rekan kerja mengusulkan agar pegawai memakai pakaian adat daerah mayoritas saja tanpa memberi pilihan pakaian adat nusantara lainnya. Sikap Anda adalah ....",
        "options": [
          "A. Mengikuti usulan memakai pakaian adat daerah mayoritas saja agar terlihat seragam dalam foto bersama",
          "B. Mengusulkan kebebasan mengenakan ragam pakaian adat nusantara yang sopan agar keberagaman dihargai",
          "C. Meminta pegawai dari daerah lain menyesuaikan diri memakai pakaian adat setempat tanpa pengecualian",
          "D. Membiarkan keputusan tersebut tanpa pendapat karena Anda berasal dari daerah mayoritas di kantor",
          "E. Menyarankan penggunaan seragam dinas harian biasa saja agar tidak memicu perdebatan pilihan adat"
        ],
        "answer": "B",
        "explanation": "Pola **skor 5** pada Sosial Budaya mendorong **partisipasi inklusif yang menghargai seluruh latar belakang budaya** (**B**), bukan memaksakan keseragaman satu kelompok saja."
      },
      {
        "pattern": "4. TIK & Digitalisasi (`TKP-04`)",
        "question": "Aplikasi layanan informasi publik instansi Anda belum menyediakan fitur pengaturan ukuran huruf sehingga menyulitkan warga lanjut usia saat membaca pengumuman daring. Sikap Anda adalah ....",
        "options": [
          "A. Meminta warga lanjut usia datang langsung ke kantor setiap hari untuk menanyakan pengumuman baru",
          "B. Menyarankan warga lanjut usia meminta bantuan anggota keluarga muda untuk membacakan isi aplikasi",
          "C. Mengusulkan penambahan fitur pembesar teks ke tim pengembang dan membantu membacakan informasi warga",
          "D. Mengoperasikan aplikasi hanya untuk keperluan internal petugas tanpa memperhatikan keluhan warga",
          "E. Menjelaskan kepada warga lanjut usia bahwa tampilan aplikasi memang sudah diatur baku dari pusat"
        ],
        "answer": "C",
        "explanation": "Pola **skor 5** pada TIK & Digitalisasi memadukan **inovasi perbaikan sistem digital yang inklusif sekaligus pendampingan langsung bagi warga** (**B**)."
      },
      {
        "pattern": "5. Profesionalisme (`TKP-05`)",
        "question": "Saat Anda bertugas memverifikasi berkas bantuan pendidikan, seorang kerabat jauh menghubungi Anda dan meminta berkas anaknya diloloskan meski nilai rapornya belum memenuhi syarat. Sikap Anda adalah ....",
        "options": [
          "A. Menolak permintaan tersebut secara santun dengan menjelaskan standar penilaian yang adil bagi semua",
          "B. Meminta kerabat tersebut menghubungi rekan verifikator lain agar Anda tidak terlibat secara langsung",
          "C. Menolak permintaannya dengan nada kesal sambil menegurnya karena mencoba memengaruhi tugas Anda",
          "D. Mempertimbangkan meloloskan berkas tersebut sebagai cadangan apabila masih terdapat sisa kuota bantuan",
          "E. Menyimpan berkas anaknya di tumpukan terpisah sambil menunggu arahan dari pimpinan unit kerja"
        ],
        "answer": "A",
        "explanation": "Pola **skor 5** pada Profesionalisme adalah **menjaga integritas dan keadilan aturan dengan menolak intervensi secara tegas namun santun** (**A**)."
      },
      {
        "pattern": "6. Anti Radikalisme (`TKP-06`)",
        "question": "Dalam forum diskusi daring pegawai muda, muncul komentar yang mengajak menolak bekerja sama dengan rekan kerja yang berbeda pandangan keyakinan. Sikap Anda adalah ....",
        "options": [
          "A. Langsung keluar dari forum diskusi daring tersebut agar tidak terbawa suasana perdebatan yang sensitif",
          "B. Membalas komentar tersebut dengan sindiran tajam agar pengirimnya merasa malu di hadapan peserta lain",
          "C. Menghapus komentar tersebut dari tampilan layar pribadi tanpa memberikan tanggapan di dalam forum",
          "D. Mengabaikan komentar tersebut dengan harapan anggota forum lain akan mengganti topik pembicaraan",
          "E. Meluruskan pernyataan secara santun dengan nilai persatuan ASN dan melapor bila ujaran terus berulang"
        ],
        "answer": "E",
        "explanation": "Pola **skor 5** pada Anti Radikalisme menuntut sikap **dialogis berbasis nilai persatuan ASN serta pelaporan resmi jika berlanjut** (**B**), bukan sekadar keluar forum seperti jebakan **skor 4** pada opsi **A**."
      }
    ]
  },
  "TKP-04": {
    "0": [
      {
        "question": "Instansi Anda beralih menggunakan sistem e-Office untuk seluruh proses disposisi surat masuk, tetapi sebagian pegawai masih mencetak surat fisik karena merasa lebih terbiasa. Sikap Anda adalah ....",
        "options": [
          "A. Menggunakan e-Office untuk tugas pribadi dan membiarkan rekan lain memakai cara lama",
          "B. Tetap mencetak surat fisik agar pegawai lain mudah membaca isi disposisi di meja kerja",
          "C. Menunggu seluruh pegawai beralih ke e-Office terlebih dahulu sebelum meninggalkan kertas",
          "D. Menerapkan e-Office secara konsisten serta memandu rekan mempraktikkan alur disposisinya",
          "E. Melaporkan pegawai yang masih mencetak surat fisik kepada atasan agar segera ditegur"
        ],
        "answer": "D",
        "explanation": "Sesuai prinsip **SPBE** dan nilai **Adaptif BerAKHLAK**, ASN perlu aktif memakai sistem digital lebih dulu sekaligus membimbing rekan kerja beradaptasi (**C**, **skor 5**). Opsi **A** hanya menerapkan untuk diri sendiri tanpa membantu rekan lain."
      },
      {
        "question": "Anda menerima pesan singkat dari nomor tidak dikenal yang mengaku sebagai petugas pusat data instansi dan meminta kode OTP yang baru masuk ke ponsel Anda untuk pembaruan akun. Tindakan Anda adalah ....",
        "options": [
          "A. Mengirimkan tangkapan layar kode OTP kepada rekan kerja untuk memastikan keaslian pesan",
          "B. Segera memberikan kode OTP tersebut agar pembaruan sistem akun kerja berjalan lancar",
          "C. Meminta pengirim pesan menyebutkan nama atasan Anda sebelum memberikan kode verifikasi",
          "D. Mengabaikan pesan tersebut lalu menanyakan kebenarannya di grup percakapan umum kantor",
          "E. Menolak memberikan kode OTP, memblokir pengirim, dan melapor ke tim keamanan TI resmi"
        ],
        "answer": "E",
        "explanation": "Menjaga keamanan digital dan rahasia kredensial berarti **dilarang membagikan kode OTP kepada siapa pun** tanpa tawar-menawar. Opsi **E** meraih **skor 5** karena melindungi akun sekaligus melaporkan potensi serangan siber ke saluran TI resmi."
      }
    ],
    "1": [
      {
        "pattern": "Rekan senior kesulitan beradaptasi dengan aplikasi kerja baru",
        "question": "Seorang pegawai senior di seksi Anda terlihat bingung memasukkan data indikator kinerja ke aplikasi pelaporan baru yang memiliki banyak menu validasi berlapis. Sikap Anda adalah ....",
        "options": [
          "A. Memintanya membaca buku manual aplikasi yang sudah dibagikan di grup percakapan kantor",
          "B. Membuatkan panduan singkat bergambar dan mendampinginya praktik input hingga mahir",
          "C. Mengusulkan pengecualian pelaporan manual khusus bagi pegawai senior di seksi Anda",
          "D. Membantu menginputkan seluruh data pekerjaannya agar target waktu unit tidak terhambat",
          "E. Menyarankannya meminta bantuan petugas teknologi informasi setiap kali hendak melapor"
        ],
        "answer": "B",
        "explanation": "Opsi **B** mendapat **skor 5** karena menyusun panduan visual langkah demi langkah dan **mendampingi praktik langsung hingga pegawai senior mandiri**. Opsi **D** adalah pengecoh **skor 4** karena mengambil alih pekerjaan tanpa membangun kemandirian."
      },
      {
        "pattern": "Atasan/rekan meminta kata sandi akun atau PIN TTE karena sedang sibuk",
        "question": "Rekan satu tim yang sedang mengikuti rapat luar kota meminta kata sandi akun sistem pengadaan milik Anda agar ia dapat mengunggah dokumen penawaran sebelum batas waktu ditutup. Sikap Anda adalah ....",
        "options": [
          "A. Menolak berbagi sandi secara santun lalu meminta ia mengirim berkas agar Anda unggah resmi",
          "B. Meminta izin tertulis dari kepala bagian sebelum membagikan kata sandi akun kerja Anda",
          "C. Menolak memberikan kata sandi secara tegas karena melanggar aturan keamanan sistem",
          "D. Menyarankannya memakai akun milik staf tata usaha lain yang sedang berada di ruangan",
          "E. Memberikan kata sandi sementara dan langsung menggantinya setelah dokumen terunggah"
        ],
        "answer": "A",
        "explanation": "Opsi **A** meraih **skor 5** karena menolak berbagi kredensial secara santun demi menjaga jejak audit sistem sekaligus **menawarkan solusi legal** agar berkas tetap terunggah tepat waktu. Opsi **C** adalah pengecoh **skor 4** karena menolak tanpa jalan keluar."
      },
      {
        "pattern": "Aplikasi baru mengalami bug/lambat saat peluncuran perdana",
        "question": "Aplikasi pencatatan kunjungan tamu dan layanan publik versi terbaru mengalami gangguan tampilan tombol simpan saat digunakan pada hari pertama uji coba di meja depan. Tindakan Anda adalah ....",
        "options": [
          "A. Melaporkan gangguan kepada tim TI dan meminta pemohon bersabar menunggu perbaikan sistem",
          "B. Mengambil tangkapan layar galat untuk laporan tim TI sambil mencatat data di buku cadangan",
          "C. Menghentikan seluruh pencatatan kunjungan tamu hingga aplikasi diperbarui oleh pengembang",
          "D. Mencoba menginstal ulang aplikasi secara mandiri tanpa berkoordinasi dengan pengelola TI",
          "E. Mengeluhkan kesiapan aplikasi baru tersebut di hadapan para tamu yang sedang mengantre"
        ],
        "answer": "B",
        "explanation": "Opsi **B** memperoleh **skor 5** karena mendokumentasikan galat secara rinci bagi tim TI sekaligus **menyiapkan pencatatan cadangan agar layanan tidak macet**. Opsi **A** adalah pengecoh **skor 4** karena melapor tetapi membiarkan layanan berhenti."
      },
      {
        "pattern": "Ditemukan dokumen berisi data pribadi warga terbuka untuk umum di tautan cloud",
        "question": "Anda mendapati tautan folder cloud laporan kegiatan yang dibagikan ke mitra eksternal ternyata masih memuat subfile berisi nomor rekening dan alamat pribadi penerima bantuan. Sikap Anda adalah ....",
        "options": [
          "A. Membiarkan tautan tersebut aktif karena mitra eksternal dianggap sudah terikat kerahasiaan",
          "B. Menghubungi mitra eksternal agar berjanji tidak membuka subfile data pribadi di folder itu",
          "C. Membatasi akses tautan, memeriksa riwayat unduhan, melapor ke TI, dan menata izin folder",
          "D. Menghapus subfile data pribadi tersebut secara diam-diam tanpa memberitahu anggota tim",
          "E. Langsung mengubah pengaturan tautan menjadi privat agar tidak dapat diakses pihak luar"
        ],
        "answer": "C",
        "explanation": "Sesuai **UU No. 27 Tahun 2022 (UU PDP)**, insiden keterbukaan data pribadi wajib ditangani menyeluruh: **batasi akses, audit riwayat akses, lapor pengelola TI/atasan, dan perbaiki tata kelola** (**B**, **skor 5**). Opsi **E** adalah pengecoh **skor 4**."
      },
      {
        "pattern": "Pekerjaan rekap data berulang menyita waktu dan rawan salah hitung",
        "question": "Setiap akhir pekan Anda harus menggabungkan laporan kehadiran dan capaian kerja dari lima belas subtim secara manual yang memakan waktu lama dan kerap salah jumlah. Inisiatif Anda adalah ....",
        "options": [
          "A. Mengusulkan pengurangan frekuensi pelaporan menjadi satu bulan sekali agar tidak melelahkan",
          "B. Meminta tambahan staf administrasi baru untuk membantu menyalin data laporan setiap pekan",
          "C. Menggunakan rumus spreadsheet otomatis untuk mempercepat perhitungan laporan milik pribadi",
          "D. Merancang templat rekap otomatis tervalidasi lalu melatih koordinator subtim memakainya",
          "E. Mengerjakan rekapitulasi manual lebih awal di luar jam kantor agar terhindar dari salah hitung"
        ],
        "answer": "D",
        "explanation": "Opsi **D** meraih **skor 5** karena **merancang otomasi sederhana yang teruji akurasinya lalu berbagi dan melatih rekan tim** agar seluruh unit bekerja lebih efisien. Opsi **C** adalah pengecoh **skor 4** karena hanya dipakai untuk diri sendiri."
      }
    ],
    "2": [
      {
        "pattern": "Penerapan Sistem & Aplikasi Baru",
        "question": "Instansi Anda meluncurkan fitur analitik baru pada aplikasi manajemen aset untuk memantau kondisi barang inventaris secara langsung dari ponsel pegawai. Sikap Anda adalah ....",
        "options": [
          "A. Menunggu pelatihan resmi dari pusat sebelum mencoba memasang aplikasi tersebut di ponsel",
          "B. Mengeluhkan pembaruan fitur yang dianggap menambah beban kerja administrasi pegawai",
          "C. Tetap memakai buku inventaris cetak karena pencatatan digital dinilai rawan hilang sinyal",
          "D. Menggunakan fitur dasar pencatatan barang saja sebatas memenuhi kewajiban rutin bulanan",
          "E. Mempelajari seluruh fitur analitik, memberi masukan perbaikan, dan memandu rekan sekantor"
        ],
        "answer": "E",
        "explanation": "Sikap **skor 5** pada dimensi **Penerapan Sistem & Aplikasi Baru** adalah **cepat mempelajari inovasi sistem, memberi umpan balik konstruktif, dan membimbing rekan lain** (**B**)."
      },
      {
        "pattern": "Keamanan Data, Perangkat & AI",
        "question": "Saat menyusun ringkasan hasil pemeriksaan kesehatan berkala pegawai untuk laporan internal, seorang rekan berniat mengunggah file mentah tersebut ke situs AI gratis agar cepat dirangkum. Sikap Anda adalah ....",
        "options": [
          "A. Mencegah pengunggahan data sensitif ke AI publik dan menyusun ringkasan secara aman",
          "B. Menggunakan perangkat lunak pembuat ringkasan bajakan yang terpasang di laptop pribadi",
          "C. Mengunggah file tersebut melalui akun email pribadi agar tidak terlacak jaringan kantor",
          "D. Menyetujui ide tersebut asalkan nama lengkap pegawai dihapus sebagian sebelum diunggah",
          "E. Membiarkan rekan mengunggah file tersebut karena situs AI menjanjikan privasi pengguna"
        ],
        "answer": "A",
        "explanation": "Data kesehatan merupakan **Data Pribadi Spesifik** yang dilarang keras diunggah ke layanan AI publik gratis. Opsi **A** meraih **skor 5** karena menjaga kerahasiaan data dan memilih pengolahan aman sesuai aturan."
      },
      {
        "pattern": "Kolaborasi & Komunikasi Daring",
        "question": "Tim lintas bidang Anda kerap kesulitan menemukan versi terbaru draf pedoman kerja di folder bersama karena setiap anggota menyimpan file dengan nama acak tanpa catatan perubahan. Tindakan Anda adalah ....",
        "options": [
          "A. Mengirimkan draf revisi melalui pesan pribadi ke ketua tim tanpa mengunggahnya ke folder",
          "B. Menyusun aturan penamaan berkas, menata folder bersama, dan mengajak tim disiplin mencatat",
          "C. Menunggu rapat tatap muka mingguan untuk mencocokkan versi dokumen satu per satu",
          "D. Menyimpan salinan draf terbaru di komputer pribadi agar tidak tertukar dengan file rekan lain",
          "E. Menghapus file lama milik rekan kerja di folder bersama tanpa konfirmasi agar terlihat rapi"
        ],
        "answer": "B",
        "explanation": "Pada dimensi **Kolaborasi & Komunikasi Daring**, opsi **B** mendapat **skor 5** karena **menata repositori bersama secara rapi dan membangun disiplin penamaan berkas tim**."
      },
      {
        "pattern": "Pendampingan Kesenjangan Digital",
        "question": "Di loket pendaftaran layanan mandiri berbasis layar sentuh, seorang warga dari desa terpencil tampak ragu menyentuh layar karena takut salah menekan tombol dan merusak data pengajuannya. Sikap Anda adalah ....",
        "options": [
          "A. Mendampinginya dengan ramah, menjelaskan fungsi tiap tombol, dan memandunya mengisi mandiri",
          "B. Tersenyum maklum sambil menyuruhnya membaca petunjuk penggunaan yang tertempel di mesin",
          "C. Mengambil alih layar dan menekan seluruh tombol pengisian agar antrean cepat berkurang",
          "D. Memintanya bergeser ke samping untuk mengamati cara pemohon lain mengoperasikan layar",
          "E. Menyarankannya pulang dan meminta bantuan anak muda di desanya untuk mendaftar daring"
        ],
        "answer": "A",
        "explanation": "Dimensi **Pendampingan Kesenjangan Digital** pada **skor 5** mengutamakan **empati dan bimbingan bertahap untuk membangun kemandirian pengguna** (**B**), bukan mengambil alih terus-menerus atau menyuruh baca sendiri."
      }
    ],
    "3": [
      {
        "pattern": "UU No. 20 Tahun 2023 (UU ASN)",
        "question": "Dalam program pelatihan transformasi digital instansi, muncul usulan agar kuota sertifikasi kompetensi TI diprioritaskan hanya bagi pegawai berstatus PNS dibandingkan pegawai PPPK. Sikap Anda adalah ....",
        "options": [
          "A. Mengusulkan penundaan pelatihan digital hingga seluruh pegawai memiliki status kepegawaian sama",
          "B. Mendukung usulan tersebut karena pegawai PNS memiliki masa kerja lebih panjang di instansi",
          "C. Memberikan materi pelatihan dasar saja kepada PPPK dan materi lanjutan khusus bagi PNS",
          "D. Menyerahkan pembagian kuota sertifikasi sepenuhnya kepada panitia tanpa memberi masukan",
          "E. Mengusulkan akses pengembangan kompetensi digital yang setara bagi PNS maupun PPPK"
        ],
        "answer": "E",
        "explanation": "Sesuai **UU No. 20 Tahun 2023**, PNS dan PPPK memiliki kesetaraan hak pengembangan kompetensi berbasis **Sistem Merit** dalam organisasi pembelajar (*learning organization*) (**B**, **skor 5**)."
      },
      {
        "pattern": "Core Values ASN **BerAKHLAK**",
        "question": "Unit Anda diminta meningkatkan keterbukaan informasi anggaran kegiatan melalui portal publik instansi agar masyarakat dapat memantau realisasi program secara akuntabel. Sikap Anda adalah ....",
        "options": [
          "A. Menunggu instruksi berulang dari pimpinan sebelum memperbarui informasi pada portal publik",
          "B. Mengunggah ringkasan data yang akurat, mudah dipahami warga, dan diperbarui tepat waktu",
          "C. Menampilkan capaian kegiatan yang berhasil saja untuk menjaga citra positif unit kerja",
          "D. Mengunggah dokumen mentah berformat rumit agar masyarakat tidak banyak mengajukan tanya",
          "E. Menunda pembaruan data portal hingga akhir tahun anggaran agar angka tidak sering berubah"
        ],
        "answer": "B",
        "explanation": "Opsi **B** mencerminkan nilai **Akuntabel, Adaptif, dan Berorientasi Pelayanan** dalam **BerAKHLAK** dengan menyajikan informasi publik yang jujur, transparan, dan mudah diakses masyarakat (**skor 5**)."
      },
      {
        "pattern": "UU No. 25 Tahun 2009 (Pelayanan Publik)",
        "question": "Sistem pendaftaran layanan daring instansi Anda belum menyediakan panduan suara maupun kontras warna tinggi sehingga menyulitkan pemohon penyandang disabilitas penglihatan. Tindakan Anda adalah ....",
        "options": [
          "A. Mengabaikan keluhan tersebut karena jumlah pengguna disabilitas dinilai masih sangat sedikit",
          "B. Meminta pemohon disabilitas selalu datang langsung ke kantor tanpa perlu memakai aplikasi",
          "C. Menyarankan pemohon meminta bantuan kerabat setiap kali mengakses portal layanan daring",
          "D. Menjelaskan bahwa tampilan aplikasi sudah mengikuti standar umum bagi seluruh masyarakat",
          "E. Mengusulkan penambahan fitur aksesibilitas ramah difabel dan menyediakan pendampingan khusus"
        ],
        "answer": "E",
        "explanation": "Sesuai asas **fasilitas dan perlakuan khusus bagi kelompok rentan** dalam **UU No. 25 Tahun 2009**, layanan digital maupun tatap muka wajib ramah difabel dan didukung pendampingan aktif (**A**, **skor 5**)."
      },
      {
        "pattern": "UU No. 27 Tahun 2022 (Pelindungan Data Pribadi / PDP)",
        "question": "Tim pengembang aplikasi layanan masyarakat meminta sampel data asli penduduk termasuk nomor induk kependudukan dan data biometrik untuk menguji fitur pencarian sistem baru. Sikap Anda adalah ....",
        "options": [
          "A. Memberikan salinan data asli penduduk setelah meminta tim pengembang menjaga kerahasiaannya",
          "B. Menyerahkan data penduduk tanpa nomor telepon agar pengujian aplikasi tetap berjalan cepat",
          "C. Menolak pemberian data asli dan menyiapkan data tiruan anonim untuk keperluan pengujian sistem",
          "D. Meminta tim pengembang menguji sistem langsung pada database utama yang sedang beroperasi",
          "E. Mengirimkan data penduduk dari satu kecamatan saja agar risiko kebocoran data lebih kecil"
        ],
        "answer": "C",
        "explanation": "Sesuai prinsip **minimalisasi dan kerahasiaan data** dalam **UU No. 27 Tahun 2022 (UU PDP)**, pengujian sistem tidak boleh memakai data pribadi asli warga tanpa dasar sah, melainkan wajib memakai **data tiruan anonim** (**B**, **skor 5**)."
      },
      {
        "pattern": "PP No. 94 Tahun 2021 (Disiplin PNS)",
        "question": "Saat menjalani tugas kerja jarak jauh resmi, aplikasi presensi berbasis lokasi ponsel Anda mengalami gangguan sinyal sehingga titik koordinat tidak terbaca tepat waktu. Tindakan Anda adalah ....",
        "options": [
          "A. Menggunakan aplikasi pengubah lokasi palsu agar presensi tercatat tepat berada di titik tugas",
          "B. Membiarkan presensi kosong hari itu dan baru melapor pada akhir bulan saat rekap tunjangan",
          "C. Menghentikan pekerjaan harian hingga gangguan sinyal pada aplikasi presensi kembali normal",
          "D. Melapor segera ke atasan dan admin kepegawaian disertai bukti foto kegiatan serta kendala sinyal",
          "E. Meminta rekan di kantor masuk ke akun presensi Anda untuk melakukan rekam kehadiran"
        ],
        "answer": "D",
        "explanation": "Berdasarkan **PP No. 94 Tahun 2021**, kejujuran disiplin kehadiran wajib dijaga tanpa memanipulasi sistem. Opsi **D** meraih **skor 5** karena melapor transparan disertai bukti sah kepada atasan dan admin kepegawaian."
      },
      {
        "pattern": "SKB 11 Kementerian/Lembaga (Penanganan Radikalisme ASN)",
        "question": "Anda melihat seorang rekan pegawai membagikan tautan video ceramah yang merendahkan dasar negara Pancasila melalui fitur status media sosial pribadinya yang terhubung dengan banyak rekan kantor. Sikap Anda adalah ....",
        "options": [
          "A. Mengajaknya berdiskusi santun untuk mengingatkan aturan netralitas serta melapor ke jalur resmi",
          "B. Membiarkan unggahan tersebut karena fitur status media sosial dianggap ruang pribadi pegawai",
          "C. Memutus pertemanan media sosial dengannya tanpa memberikan pengingat atau laporan resmi",
          "D. Menyebarkan tangkapan layar statusnya ke grup publik warga untuk memberi sanksi sosial",
          "E. Menyerang kolom balasannya dengan komentar pedas agar ia malu di hadapan rekan kantor"
        ],
        "answer": "A",
        "explanation": "Sesuai **SKB 11 Kementerian/Lembaga**, ASN dilarang menyebarkan konten anti-Pancasila di media sosial. Opsi **A** mendapat **skor 5** karena menggabungkan **edukasi persuasif secara santun dan pelaporan berjenjang ke jalur resmi**."
      }
    ],
    "4": [
      {
        "pattern": "1. Pelayanan Publik (`TKP-01`)",
        "question": "Seorang pemohon mengeluh karena bukti pendaftaran daringnya tidak muncul di loket verifikasi akibat salah memilih kode jenis layanan saat mengisi formulir di rumah. Sikap Anda adalah ....",
        "options": [
          "A. Memintanya datang kembali keesokan hari dengan membawa bukti pendaftaran yang baru",
          "B. Meminta maaf lalu menyuruhnya keluar antrean untuk mendaftar ulang sendiri lewat ponsel",
          "C. Mengarahkannya ke bagian pengaduan teknologi informasi agar dibuatkan laporan gangguan",
          "D. Membantu memperbaiki pilihan kode layanannya di sistem loket dan memproses berkasnya tuntas",
          "E. Menjelaskan bahwa kesalahan pemilihan kode sepenuhnya menjadi tanggung jawab pemohon"
        ],
        "answer": "D",
        "explanation": "Pola **skor 5** pada Pelayanan Publik adalah **langsung membantu memberi solusi konkret sesuai SOP hingga tuntas** (**B**), bukan sekadar meminta maaf dan menyuruh warga mengulang sendiri (jebakan **skor 4** pada opsi **B**)."
      },
      {
        "pattern": "2. Jejaring Kerja (`TKP-02`)",
        "question": "Bagian perencanaan dan bagian keuangan menggunakan aplikasi penganggaran yang belum terhubung otomatis sehingga sering terjadi perbedaan rincian angka kegiatan lintas bidang. Tindakan Anda adalah ....",
        "options": [
          "A. Menginisiasi pertemuan teknis kedua bagian untuk menyepakati jadwal sinkronisasi data rutin",
          "B. Menyalahkan bagian lain setiap kali ditemukan selisih angka dalam rapat evaluasi anggaran",
          "C. Menunggu bagian teknologi informasi membangun jembatan otomatis sebelum mencocokkan angka",
          "D. Meminta staf junior menyalin ulang seluruh angka secara manual tanpa koordinasi antarbagian",
          "E. Menghindari perdebatan dengan menyusun catatan angka versi unit Anda sendiri secara terpisah"
        ],
        "answer": "A",
        "explanation": "Pola **skor 5** pada Jejaring Kerja adalah **membuka komunikasi aktif lintas unit dan menyelaraskan alur kerja bersama** (**A**) agar target organisasi tercapai."
      },
      {
        "pattern": "3. Sosial Budaya (`TKP-03`)",
        "question": "Saat memandu sosialisasi aplikasi layanan warga di kecamatan yang mayoritas penduduknya fasih berbahasa daerah, beberapa warga lansia kesulitan memahami istilah menu berbahasa Inggris di aplikasi. Sikap Anda adalah ....",
        "options": [
          "A. Menyampaikan materi sesuai bahasa buku panduan resmi tanpa menyesuaikan istilah teknisnya",
          "B. Mengarahkan warga lansia menghafal istilah bahasa Inggris pada layar agar terbiasa",
          "C. Menerjemahkan fungsi tiap menu ke bahasa lokal sederhana sambil memandu warga berlatih",
          "D. Menghormati warga dengan membagikan brosur cetak saja tanpa mempraktikkan aplikasinya",
          "E. Meminta warga lansia membawa pendamping muda agar tidak memperlambat jalannya sosialisasi"
        ],
        "answer": "C",
        "explanation": "Pola **skor 5** pada Sosial Budaya adalah **beradaptasi aktif dengan bahasa lokal secara empatik** untuk menjembatani kesenjangan pemahaman warga (**A**)."
      },
      {
        "pattern": "4. TIK & Digitalisasi (`TKP-04`)",
        "question": "Instansi Anda mewajibkan pencadangan otomatis dokumen kerja ke server cloud kantor setiap akhir minggu, namun beberapa rekan belum memahami cara mengatur sinkronisasi foldernya. Sikap Anda adalah ....",
        "options": [
          "A. Mendemonstrasikan langkah pengaturan sinkronisasi dan mengecek hasilnya di komputer rekan",
          "B. Mengumpulkan flashdisk seluruh pegawai setiap pekan untuk Anda salinkan ke cloud kantor",
          "C. Mengatur sinkronisasi untuk komputer pribadi dan menyuruh rekan membaca panduan sendiri",
          "D. Membiarkan rekan menyimpan berkas di komputer masing-masing selama tidak terjadi kerusakan",
          "E. Meminta tim TI mendatangi meja setiap pegawai setiap hari Jumat untuk mencadangkan berkas"
        ],
        "answer": "A",
        "explanation": "Pola **skor 5** pada TIK & Digitalisasi adalah **mengadopsi sistem digital sekaligus membimbing rekan hingga mampu mandiri** (**B**), bukan menyuruh baca panduan sendiri (jebakan **skor 4** pada opsi **C**)."
      },
      {
        "pattern": "5. Profesionalisme (`TKP-05`)",
        "question": "Ketika Anda tengah mengejar batas waktu pengunggahan laporan realisasi fisik triwulanan ke sistem pusat, seorang rekan meminta bantuan Anda mendesain poster ucapan hari besar kantor. Sikap Anda adalah ....",
        "options": [
          "A. Mengerjakan desain poster bersamaan dengan pengunggahan laporan agar keduanya cepat selesai",
          "B. Menolak membantu desain poster meskipun laporan triwulanan sudah selesai diunggah lebih awal",
          "C. Mengeluhkan padatnya jadwal pengunggahan laporan kepada rekan sebelum mulai mengerjakannya",
          "D. Menuntaskan pengunggahan laporan triwulanan sesuai tenggat dulu baru membantu desain poster",
          "E. Menghentikan sementara pengunggahan laporan triwulanan untuk membantu mendesain poster"
        ],
        "answer": "D",
        "explanation": "Pola **skor 5** pada Profesionalisme adalah **menjaga tanggung jawab utama dan menyusun skala prioritas kerja** (**B**), baru membantu tugas tambahan yang tidak mendesak."
      },
      {
        "pattern": "6. Anti Radikalisme (`TKP-06`)",
        "question": "Di kolom komentar akun media sosial resmi instansi Anda muncul akun anonim yang menyebarkan narasi hasutan kebencian antargolongan dan mengajak memboikot layanan pemerintah. Tindakan Anda sebagai admin adalah ....",
        "options": [
          "A. Menyembunyikan komentar hasutan, menyimpan tangkapan layar bukti, dan melapor ke pimpinan",
          "B. Langsung menghapus komentar tersebut tanpa menyimpan bukti maupun melaporkannya ke atasan",
          "C. Membiarkan komentar hasutan tersebut terbuka agar warganet lain ikut membantahnya sendiri",
          "D. Menutup seluruh kolom komentar media sosial instansi secara permanen agar tidak ada keributan",
          "E. Membalas komentar akun anonim tersebut dengan kalimat emosional agar ia berhenti menghasut"
        ],
        "answer": "A",
        "explanation": "Pola **skor 5** pada Anti Radikalisme adalah **mengamankan bukti digital, mencegah penyebaran provokasi, dan melapor berjenjang lewat jalur resmi** (**A**), bukan sekadar menghapus tanpa laporan (jebakan **skor 4** pada opsi **B**)."
      }
    ]
  },
  "TKP-05": {
    "0": [
      {
        "question": "Anda ditunjuk menjadi anggota tim penilai proposal bantuan usaha mikro dan mendapati salah satu proposal yang masuk merupakan milik sahabat dekat Anda yang usahanya belum memenuhi syarat izin operasional. Sikap Anda adalah ....",
        "options": [
          "A. Membantu meloloskan proposal sahabat pada tahap awal agar ia bisa melengkapi izin menyusul",
          "B. Melaporkan benturan kepentingan kepada ketua tim dan menarik diri dari penilaian berkas itu",
          "C. Menolak seluruh proposal dari wilayah usaha sahabat agar Anda terhindar dari tuduhan memihak",
          "D. Tetap menilai proposal sahabat secara objektif sesuai pedoman tanpa memberitahu anggota tim",
          "E. Meminta anggota tim lain meloloskan proposal sahabat dengan jaminan usahanya layak dibantu"
        ],
        "answer": "B",
        "explanation": "Untuk menjaga **integritas dan objektivitas keputusan**, ASN wajib **melaporkan benturan kepentingan secara terbuka dan menarik diri dari proses penilaian** pihak yang memiliki kedekatan pribadi (**B**, **skor 5**)."
      },
      {
        "question": "Menjelang akhir triwulan, dua anggota tim Anda jatuh sakit secara bersamaan sehingga beban verifikasi puluhan dokumen pertanggungjawaban kegiatan harus diselesaikan dalam waktu tiga hari kerja. Sikap Anda adalah ....",
        "options": [
          "A. Mengeluhkan kekurangan personel tim kepada pimpinan sebelum mulai memeriksa dokumen tersisa",
          "B. Mempercepat pemeriksaan dokumen dengan melewati tahap pengecekan bukti lampiran kecil",
          "C. Mengajukan permohonan penundaan batas waktu pelaporan triwulan hingga rekan sembuh bekerja",
          "D. Mengerjakan dokumen sesuai porsi awal saja agar kualitas pemeriksaan tetap terjaga baik",
          "E. Menyusun skala prioritas, berkoordinasi membagi ulang beban kerja, dan menuntaskannya tepat waktu"
        ],
        "answer": "E",
        "explanation": "Profesionalisme menuntut ASN tetap **menyelesaikan tugas utama tepat waktu tanpa mengorbankan ketelitian SOP** melalui perencanaan prioritas dan koordinasi tim (**B**, **skor 5**)."
      }
    ],
    "1": [
      {
        "pattern": "Tugas mendadak berbenturan dengan acara pribadi di luar jam kerja",
        "question": "Lima belas menit menjelang jam pulang, pimpinan meminta Anda menyiapkan ringkasan data capaian program untuk bahan rapat koordinasi mendadak pukul 07.00 WIB esok hari, bertepatan dengan jadwal makan malam keluarga Anda. Sikap Anda adalah ....",
        "options": [
          "A. Menyerahkan tugas penyusunan ringkasan data tersebut kepada rekan staf baru yang masih lajang",
          "B. Menuntaskan ringkasan data secara teliti terlebih dahulu dan mengabari keluarga jika hadir terlambat",
          "C. Meminta izin menunda pengerjaan ringkasan hingga esok pagi agar dapat hadir makan malam tepat waktu",
          "D. Menyusun ringkasan data secara cepat seadanya agar tetap bisa berangkat ke acara makan malam",
          "E. Menyampaikan kepada pimpinan bahwa tugas mendadak di luar jam kerja mengganggu waktu keluarga"
        ],
        "answer": "B",
        "explanation": "Opsi **B** meraih **skor 5** karena **mendahulukan kewajiban dinas hingga tuntas berkualitas** sembari menjaga komunikasi santun dengan keluarga. Opsi **C** adalah pengecoh **skor 4** karena menunda tugas kritis esok pagi."
      },
      {
        "pattern": "Mitra/pemohon memberikan bingkisan atau uang tanda terima kasih setelah layanan selesai",
        "question": "Seorang perwakilan kontraktor mengirimkan bingkisan makanan mahal melalui kurir ke meja kerja Anda setelah proses pencairan termin proyek selesai diverifikasi sesuai prosedur. Sikap Anda adalah ....",
        "options": [
          "A. Membagikan bingkisan makanan tersebut kepada seluruh pegawai ruangan agar tidak mubazir",
          "B. Menerima bingkisan tersebut karena proses pencairan termin sudah selesai dan tidak memengaruhi putusan",
          "C. Menolak dan mengembalikan bingkisan secara santun dengan menjelaskan aturan larangan gratifikasi",
          "D. Menyimpan bingkisan tersebut di ruang rapat untuk hidangan tamu kantor pada keesokan hari",
          "E. Mengembalikan bingkisan tersebut secara langsung tanpa memberikan penjelasan aturan kepada pengirim"
        ],
        "answer": "C",
        "explanation": "Opsi **C** memperoleh **skor 5** karena **menolak gratifikasi secara sopan disertai edukasi aturan integritas** kepada mitra. Opsi **E** merupakan pengecoh **skor 4** karena menolak tanpa penjelasan edukatif."
      },
      {
        "pattern": "Menemukan kekeliruan data pada laporan yang sudah telanjur dikirim ke pimpinan",
        "question": "Setelah mengunggah laporan rekapitulasi realisasi anggaran ke portal pimpinan, Anda menyadari terdapat dua transaksi yang tercatat ganda sehingga selisih sebesar lima juta rupiah. Tindakan Anda adalah ....",
        "options": [
          "A. Menunggu hingga rapat evaluasi bulanan untuk menjelaskan kekeliruan pencatatan ganda tersebut",
          "B. Menyalahkan staf penginput bukti transaksi apabila pimpinan menanyakan selisih angka laporan",
          "C. Membiarkan angka tersebut karena selisihnya dianggap kecil dibandingkan total pagu anggaran",
          "D. Segera melapor secara jujur kepada atasan, mengirim revisi tervalidasi, dan memperbaiki dampaknya",
          "E. Langsung mengganti file laporan di portal secara diam-diam tanpa memberitahu pimpinan unit"
        ],
        "answer": "D",
        "explanation": "Integritas menuntut keberanian **mengakui kesalahan secara jujur, segera mengirim revisi valid, dan mengoreksi dampaknya** (**B**, **skor 5**). Opsi **E** adalah pengecoh **skor 4** karena memperbaiki tanpa transparansi."
      },
      {
        "pattern": "Atasan atau kerabat meminta meloloskan berkas yang tidak memenuhi syarat administratif",
        "question": "Seorang pejabat struktural dari bidang lain meminta Anda meloloskan berkas pengajuan tunjangan kinerja kenalannya yang belum melampirkan bukti kehadiran sah bulan berjalan. Sikap Anda adalah ....",
        "options": [
          "A. Menolak permintaan tersebut dengan nada keras agar pejabat itu tidak lagi mengintervensi tugas",
          "B. Menolak secara santun dengan menunjukkan dasar aturan serta memandu cara melengkapi buktinya",
          "C. Meloloskan berkas tersebut sementara waktu dengan syarat bukti kehadiran diserahkan bulan depan",
          "D. Menyampaikan berkas belum dapat diproses dan menyarankannya berkonsultasi ke pimpinan Anda",
          "E. Meminta rekan verifikator lain memproses berkas tersebut agar bukan Anda yang menandatangani"
        ],
        "answer": "B",
        "explanation": "Opsi **B** meraih **skor 5** karena **menolak intervensi secara santun berbasis regulasi sekaligus memberi panduan kelengkapan sah**. Opsi **D** adalah pengecoh **skor 4** karena kurang memberi solusi prosedural."
      },
      {
        "pattern": "Mendapat penugasan di bidang baru yang belum pernah ditangani dengan tenggat ketat",
        "question": "Anda ditugaskan menyusun draf naskah kerja sama lintas kementerian dalam waktu empat hari kerja, padahal selama ini Anda bertugas di bagian pengelolaan barang milik negara. Sikap Anda adalah ....",
        "options": [
          "A. Meminta perpanjangan tenggat waktu selama dua minggu sebelum mulai menyusun kerangka naskah",
          "B. Mengajukan keberatan kepada pimpinan agar tugas tersebut dialihkan ke bagian hukum saja",
          "C. Menerima penugasan tersebut dan berupaya mengerjakannya semampu pengetahuan yang dimiliki",
          "D. Mempelajari regulasi tata naskah, berdiskusi dengan bagian hukum, dan menyusunnya tepat waktu",
          "E. Menyalin langsung contoh naskah kerja sama tahun lalu tanpa menyesuaikan isi ketentuannya"
        ],
        "answer": "D",
        "explanation": "Nilai **Kompeten** dan **Profesional** diwujudkan dengan **proaktif memetakan regulasi, berkonsultasi dengan ahli internal, dan menuntaskan tugas tepat waktu** (**B**, **skor 5**). Opsi **C** adalah pengecoh **skor 4**."
      }
    ],
    "2": [
      {
        "pattern": "Skor 5",
        "question": "Dalam pemeriksaan bukti pertanggungjawaban perjalanan dinas, Anda menemukan kuitansi penginapan rekan satu tim yang nominalnya lebih tinggi daripada tarif riil yang tertera di sistem pemesanan. Sikap Anda adalah ....",
        "options": [
          "A. Menolak pengesahan kuitansi secara santun sesuai aturan dan meminta bukti transaksi yang sah",
          "B. Mengembalikan berkas tanpa penjelasan agar rekan tersebut menyadari sendiri kekeliruannya",
          "C. Memotong langsung selisih dana pada kuitansi tanpa memberitahu rekan yang bersangkutan",
          "D. Menunggu arahan dari bendahara pengeluaran sebelum memutuskan keabsahan kuitansi tersebut",
          "E. Mengesahkan kuitansi tersebut karena selisih nominalnya masih berada di bawah batas maksimal"
        ],
        "answer": "A",
        "explanation": "Indikator **skor 5** adalah **berani menegakkan aturan secara santun, jujur, dan proaktif memberikan solusi legal** (**A**)."
      },
      {
        "pattern": "Skor 4",
        "question": "Seorang pemohon izin mendirikan bangunan meminta percepatan penerbitan rekomendasi teknis di luar alur resmi karena jadwal pembangunan proyeknya sudah dimulai minggu ini. Sikap Anda adalah ....",
        "options": [
          "A. Membantu mempercepat penerbitan rekomendasi agar pembangunan proyek tidak mengalami kerugian",
          "B. Menolak permintaan percepatan tersebut secara singkat tanpa menjelaskan perkiraan jadwal resmi",
          "C. Memproses berkasnya seperti biasa sambil mengabaikan pertanyaan pemohon mengenai jadwal terbit",
          "D. Menyarankan pemohon menemui kepala bidang secara langsung untuk meminta dispensasi khusus",
          "E. Menolak percepatan ilegal secara santun, menjelaskan alur resmi, dan menjadwalkan pemeriksaan"
        ],
        "answer": "E",
        "explanation": "Pada soal ini, opsi **B** menunjukkan pola **skor 4** (patuh aturan tetapi menolak tanpa memberi penjelasan maupun solusi lanjutan), sedangkan opsi **E** adalah **skor 5** yang tuntas dan solutif."
      },
      {
        "pattern": "Skor 3",
        "question": "Saat pimpinan unit sedang cuti, muncul permohonan peminjaman aula kantor dari dua lembaga masyarakat untuk hari yang sama dengan tingkat kepentingan yang sama mendesaknya. Tindakan Anda adalah ....",
        "options": [
          "A. Mengecek jadwal resmi, memprioritaskan pendaftar lebih awal sesuai SOP, dan memberi opsi jadwal lain",
          "B. Memberikan izin kepada lembaga yang pengurusnya lebih dikenal oleh pegawai bagian umum",
          "C. Menyerahkan surat permohonan kepada petugas keamanan untuk diatur sendiri pada hari pelaksanaan",
          "D. Menolak permohonan kedua lembaga tersebut agar tidak menimbulkan perselisihan di kemudian hari",
          "E. Menunggu pimpinan kembali dari cuti sebelum memberikan jawaban kepada kedua lembaga tersebut"
        ],
        "answer": "A",
        "explanation": "Opsi **E** mencerminkan sikap **skor 3** (ragu mengambil keputusan sehingga menunda pelayanan). Pilihan **skor 5** adalah **B** karena bertindak tegas sesuai aturan urutan pendaftaran dan memberi solusi alternatif."
      },
      {
        "pattern": "Skor 2",
        "question": "Pada Jumat sore menjelang akhir pekan, Anda mendapati data transaksi layanan harian pada sistem kasir belum cocok dengan bukti setoran bank sebesar seratus ribu rupiah. Sikap Anda adalah ....",
        "options": [
          "A. Meminta petugas sif berikutnya mencari penyebab selisih transaksi pada jadwal kerja besok",
          "B. Menutup selisih tersebut menggunakan uang pribadi agar laporan harian dapat segera dicetak",
          "C. Membiarkan selisih seratus ribu rupiah tersebut karena nilainya dianggap tidak terlalu besar",
          "D. Menunda pengecekan selisih transaksi hingga hari Senin pagi agar bisa segera pulang beristirahat",
          "E. Menelusuri ulang seluruh bukti transaksi sore itu juga hingga catatan kasir dan bank seimbang"
        ],
        "answer": "E",
        "explanation": "Opsi **D** dan **D** menggambarkan sikap **skor 2** (mendahulukan kenyamanan pribadi dan menunda penyelesaian pekerjaan kritis), sedangkan opsi **E** meraih **skor 5** karena menuntaskan akurasi data hari itu juga."
      },
      {
        "pattern": "Skor 1",
        "question": "Rekan kerja satu tim mengajak Anda mengubah tanggal pada berita acara serah terima barang agar penyerapan anggaran triwulan ketiga unit Anda terlihat mencapai target maksimal. Sikap Anda adalah ....",
        "options": [
          "A. Menolak ajakan pemalsuan tanggal secara tegas namun sopan dan mencatat sesuai tanggal riil",
          "B. Mengikuti ajakan rekan demi menjaga kekompakan tim serta penilaian kinerja pimpinan unit",
          "C. Meminta rekan lain menandatangani berita acara tersebut supaya Anda tidak menanggung risiko",
          "D. Menandatangani berita acara tanpa mencantumkan tanggal agar dapat diisi oleh bagian keuangan",
          "E. Mengubah tanggal pada dokumen hanya untuk barang yang nilainya tidak terlalu signifikan"
        ],
        "answer": "A",
        "explanation": "Opsi **B** adalah pelanggaran berat **skor 1** (memanipulasi dokumen negara demi target semu). Pilihan **skor 5** adalah **A** karena menjaga kejujuran dan akuntabilitas pencatatan resmi."
      }
    ],
    "3": [
      {
        "pattern": "UU No. 20 Tahun 2023 (UU ASN)",
        "question": "Menjelang masa kampanye pemilihan kepala daerah, seorang teman lama yang mencalonkan diri meminta Anda membagikan jadwal kegiatan sosialisasinya di status media sosial Anda. Sikap Anda adalah ....",
        "options": [
          "A. Mengarahkan teman tersebut menghubungi rekan kantor lain yang berdomisili di daerah pemilihannya",
          "B. Menolak permintaan tersebut secara santun karena ASN wajib menjaga netralitas dari politik praktis",
          "C. Menyukai unggahan kampanyenya saja tanpa ikut membagikan tautan ke halaman profil Anda",
          "D. Membagikan jadwal kegiatan tersebut pada hari libur akhir pekan di luar jam kerja dinas",
          "E. Membagikan jadwal tersebut dengan menambahkan keterangan bahwa unggahan bersifat pribadi"
        ],
        "answer": "B",
        "explanation": "**UU No. 20 Tahun 2023** menegaskan kewajiban **netralitas ASN dari pengaruh dan kepentingan semua golongan maupun partai politik**. Opsi **B** meraih **skor 5** karena menolak secara santun dan tegas demi menjaga netralitas."
      },
      {
        "pattern": "Core Values ASN **BerAKHLAK**",
        "question": "Anda ditugaskan mengelola anggaran operasional kegiatan bimbingan teknis dan menemukan peluang efisiensi biaya pencetakan modul dengan memanfaatkan materi digital interaktif. Sikap Anda adalah ....",
        "options": [
          "A. Menggunakan modul digital lalu mengalihkan sisa anggaran cetak untuk konsumsi tambahan panitia",
          "B. Tetap mencetak seluruh modul fisik sesuai pagu awal agar penyerapan anggaran mencapai seratus persen",
          "C. Menunda penggunaan modul digital hingga tahun anggaran berikutnya agar tidak mengubah rincian",
          "D. Mencetak sebagian modul fisik saja sambil melaporkan biaya cetak penuh sesuai rencana awal",
          "E. Menerapkan modul digital yang efisien, mencatat penggunaan anggaran jujur, dan mengembalikan sisa"
        ],
        "answer": "E",
        "explanation": "Opsi **E** memadukan nilai **Akuntabel, Adaptif, dan Kompeten** dalam **BerAKHLAK** melalui inovasi efisiensi kerja sekaligus pengelolaan keuangan negara yang jujur dan transparan (**skor 5**)."
      },
      {
        "pattern": "UU No. 25 Tahun 2009 (Pelayanan Publik)",
        "question": "Dalam evaluasi standar pelayanan publik, ditemukan bahwa petugas loket sering meminta syarat surat pengantar tambahan yang sebenarnya tidak tercantum dalam maklumat pelayanan resmi. Sikap Anda adalah ....",
        "options": [
          "A. Mengusulkan penambahan syarat baru tersebut ke dalam maklumat pelayanan tanpa kajian hukum",
          "B. Membiarkan kebiasaan petugas loket selama masyarakat tidak mengajukan keberatan tertulis",
          "C. Mengingatkan rekan petugas agar mematuhi standar resmi dan menghapus syarat tambahan tidak sah",
          "D. Meminta pemohon mengurus surat pengantar tambahan hanya jika berkas utamanya diragukan",
          "E. Tetap meminta surat pengantar tambahan tersebut sebagai bentuk kehati-hatian pemeriksaan berkas"
        ],
        "answer": "C",
        "explanation": "Sesuai asas **kepastian hukum dan akuntabilitas** dalam **UU No. 25 Tahun 2009**, petugas dilarang menambah syarat di luar Standar Pelayanan yang ditetapkan (**A**, **skor 5**)."
      },
      {
        "pattern": "UU No. 27 Tahun 2022 (Pelindungan Data Pribadi / PDP)",
        "question": "Anda menerima tugas memusnahkan arsip fisik lamaran seleksi pegawai tidak tetap tahun lalu yang memuat salinan kartu keluarga, ijazah, dan catatan kesehatan pelamar. Tindakan Anda adalah ....",
        "options": [
          "A. Menjual tumpukan kertas arsip tersebut ke pengepul barang bekas untuk menambah kas ruangan",
          "B. Menyimpan seluruh berkas lamaran di gudang terbuka tanpa kunci hingga diminta bagian arsip",
          "C. Membuang berkas lamaran tersebut ke tempat sampah umum di halaman belakang gedung kantor",
          "D. Memanfaatkan bagian belakang kertas arsip lamaran sebagai kertas catatan draf surat internal",
          "E. Menghancurkan seluruh dokumen menggunakan mesin penghancur kertas sesuai berita acara resmi"
        ],
        "answer": "E",
        "explanation": "Berdasarkan **UU No. 27 Tahun 2022 (UU PDP)**, pemusnahan data pribadi wajib dilakukan secara aman agar informasi pemilik data tidak bocor atau disalahgunakan (**A**, **skor 5**)."
      },
      {
        "pattern": "PP No. 94 Tahun 2021 (Disiplin PNS)",
        "question": "Atasan langsung Anda memerintahkan Anda menandatangani surat persetujuan pencairan dana hibah untuk lembaga yang belum lolos verifikasi lapangan dengan alasan agar serapan anggaran cepat naik. Sikap Anda adalah ....",
        "options": [
          "A. Menaati perintah atasan langsung tersebut karena PNS wajib patuh terhadap pimpinan unit kerja",
          "B. Menunda penandatanganan surat hingga atasan lupa dan mengalihkan berkas ke meja rekan lain",
          "C. Menandatangani surat tersebut sambil mencatat keberatan pribadi di buku agenda harian Anda",
          "D. Menolak perintah tersebut secara santun dengan menjelaskan risiko pelanggaran hukum dan aturan",
          "E. Menandatangani surat persetujuan setelah meminta atasan membuat surat jaminan tanggung jawab"
        ],
        "answer": "D",
        "explanation": "Dalam **PP No. 94 Tahun 2021**, kewajiban menaati perintah atasan hanya berlaku selama perintah tersebut **sah dan tidak bertentangan dengan peraturan perundang-undangan** (**A**, **skor 5**)."
      },
      {
        "pattern": "SKB 11 Kementerian/Lembaga (Penanganan Radikalisme ASN)",
        "question": "Saat menyeleksi calon narasumber seminar peningkatan integritas ASN, Anda menemukan rekam jejak digital salah satu kandidat yang pernah menyebarkan ujaran kebencian terhadap dasar negara. Sikap Anda adalah ....",
        "options": [
          "A. Membatalkan seminar peningkatan integritas tahun ini agar tidak memicu polemik di kantor",
          "B. Tetap mengundang kandidat tersebut selama materi seminarnya dibatasi pada topik teknis kerja",
          "C. Mengabaikan rekam jejak digital lama karena dianggap tidak berkaitan dengan tema integritas",
          "D. Menyerahkan keputusan pengundangan sepenuhnya kepada pihak penyedia acara tanpa catatan",
          "E. Menyampaikan temuan bukti digital kepada tim panitia dan mengusulkan penggantian narasumber"
        ],
        "answer": "E",
        "explanation": "Sesuai **SKB 11 Kementerian/Lembaga**, instansi pemerintah wajib mencegah masuknya paham intoleran dan anti-Pancasila ke lingkungan ASN melalui deteksi dini dan pelaporan bukti (**A**, **skor 5**)."
      }
    ],
    "4": [
      {
        "pattern": "1. Pelayanan Publik (`TKP-01`)",
        "question": "Seorang pemohon datang mengurus penggantian kartu kepesertaan yang hilang saat petugas loket sedang mendampingi tamu pimpinan meninjau ruang pelayanan. Sikap Anda adalah ....",
        "options": [
          "A. Segera mengambil alih pelayanan di loket dengan ramah dan memproses penggantian kartu tuntas",
          "B. Meminta maaf dengan ramah dan menyarankan pemohon menunggu hingga peninjauan ruang selesai",
          "C. Meminta pemohon meninggalkan berkasnya di meja loket tanpa memberikan tanda bukti penerimaan",
          "D. Mengarahkan pemohon bertanya kepada petugas keamanan mengenai kapan loket dibuka kembali",
          "E. Menyarankan pemohon datang kembali pada jadwal pelayanan sore hari agar lebih cepat dilayani"
        ],
        "answer": "A",
        "explanation": "Pola **skor 5** pada Pelayanan Publik adalah **segera membantu dan menuntaskan kebutuhan pemohon sesuai SOP** (**B**), bukan sekadar meminta maaf dan membuat warga menunggu (jebakan **skor 4** pada opsi **B**)."
      },
      {
        "pattern": "2. Jejaring Kerja (`TKP-02`)",
        "question": "Penyusunan laporan capaian kinerja instansi terkendala karena dua subbagian menyerahkan data indikator dengan satuan hitung yang berbeda satu sama lain. Tindakan Anda adalah ....",
        "options": [
          "A. Mencantumkan kedua angka dengan satuan berbeda dalam laporan tanpa catatan penjelasan",
          "B. Mengubah sendiri satuan hitung salah satu subbagian tanpa melakukan konfirmasi terlebih dahulu",
          "C. Menunggu masing-masing kepala subbagian menyadari perbedaan satuan hitung pada rapat nanti",
          "D. Melaporkan ketidaksinkronan data kedua subbagian kepada pimpinan agar diberikan sanksi",
          "E. Menghubungi kedua subbagian untuk menyamakan satuan hitung bersama agar laporan akurat"
        ],
        "answer": "E",
        "explanation": "Pola **skor 5** pada Jejaring Kerja mengutamakan **komunikasi aktif lintas unit untuk menyelaraskan perbedaan secara konstruktif** (**A**)."
      },
      {
        "pattern": "3. Sosial Budaya (`TKP-03`)",
        "question": "Saat bertugas di daerah dengan tradisi musyawarah adat yang panjang sebelum pengambilan keputusan warga, jadwal sosialisasi program bantuan Anda mundur dari rencana awal. Sikap Anda adalah ....",
        "options": [
          "A. Duduk menunggu di kendaraan dinas hingga warga selesai bermusyawarah tanpa berinteraksi",
          "B. Meninggalkan lokasi sosialisasi dan menjadwalkan ulang pertemuan di kantor kecamatan saja",
          "C. Memotong jalannya musyawarah adat agar petugas dinas dapat segera menyampaikan materi",
          "D. Mengikuti jalannya musyawarah adat dengan hormat lalu menyampaikan inti program secara lugas",
          "E. Meminta kepala desa membagikan brosur program saja tanpa perlu mengadakan sesi penjelasan"
        ],
        "answer": "D",
        "explanation": "Pola **skor 5** pada Sosial Budaya adalah **menghargai adat setempat secara aktif tanpa mengorbankan tujuan utama tugas ASN** (**A**)."
      },
      {
        "pattern": "4. TIK & Digitalisasi (`TKP-04`)",
        "question": "Unit Anda menerapkan sistem pengarsipan digital berindeks kode batang, tetapi beberapa pegawai masih menumpuk berkas fisik tanpa memindainya ke dalam sistem. Sikap Anda adalah ....",
        "options": [
          "A. Meminta petugas magang memindai seluruh berkas pegawai lain tanpa mengajarkan prosesnya",
          "B. Menunjukkan cara pemindaian cepat dan memandu rekan menata arsip digital secara bertahap",
          "C. Membiarkan berkas fisik menumpuk di lemari selama dokumen aslinya masih tersimpan rapi",
          "D. Melaporkan pegawai yang belum memindai berkas kepada pimpinan agar diberi teguran lisan",
          "E. Memindai seluruh berkas bagian Anda sendiri dan menyuruh rekan membaca panduan pemindaian"
        ],
        "answer": "B",
        "explanation": "Pola **skor 5** pada TIK & Digitalisasi adalah **mengadopsi teknologi sekaligus membimbing rekan agar mampu mengoperasikannya mandiri** (**B**)."
      },
      {
        "pattern": "5. Profesionalisme (`TKP-05`)",
        "question": "Saat Anda sedang menyelesaikan evaluasi dokumen pengadaan yang tenggatnya pukul 15.00 WIB hari ini, seorang rekan meminta Anda menemaninya mencari perlengkapan acara minggu depan. Sikap Anda adalah ....",
        "options": [
          "A. Menolak membantu mencari perlengkapan meskipun evaluasi dokumen sudah selesai lebih awal",
          "B. Mengeluhkan padatnya tenggat evaluasi dokumen kepada rekan sebelum menolak ajakannya",
          "C. Membawa berkas evaluasi dokumen ke luar kantor agar bisa diperiksa sambil mencari barang",
          "D. Menuntaskan evaluasi dokumen pengadaan terlebih dahulu baru membantu mencari perlengkapan",
          "E. Menemani rekan mencari perlengkapan sebentar lalu melanjutkan evaluasi dokumen pengadaan"
        ],
        "answer": "D",
        "explanation": "Pola **skor 5** pada Profesionalisme adalah **menjaga tanggung jawab utama sesuai tenggat melalui skala prioritas tegas** (**A**), baru membantu kebutuhan sekunder."
      },
      {
        "pattern": "6. Anti Radikalisme (`TKP-06`)",
        "question": "Di grup percakapan pegawai lintas bidang muncul pesan yang mengajak menolak aturan seragam nasional dengan alasan tidak sesuai dengan pandangan kelompok tertentu. Sikap Anda adalah ....",
        "options": [
          "A. Menghapus pesan tersebut dari layar ponsel pribadi tanpa memberikan tanggapan di dalam grup",
          "B. Langsung keluar dari grup percakapan tersebut agar tidak terlibat perdebatan aturan dinas",
          "C. Membiarkan pesan tersebut agar anggota grup lain yang lebih senior memberikan tanggapan",
          "D. Membalas pesan tersebut dengan ucapan emosional agar pengirimnya merasa malu di grup",
          "E. Mengingatkan secara santun kewajiban disiplin ASN sesuai aturan dan melapor bila berlanjut"
        ],
        "answer": "E",
        "explanation": "Pola **skor 5** pada Anti Radikalisme adalah **memberi edukasi dialogis berbasis aturan negara secara santun dan melapor resmi jika berlanjut** (**B**), bukan sekadar keluar grup (jebakan **skor 4** pada opsi **B**)."
      }
    ]
  },
  "TKP-06": {
    "0": [
      {
        "question": "Anda mendapati tautan buku elektronik berisi ajaran yang membenarkan aksi kekerasan terhadap aparat negara tersimpan di komputer ruang baca umum kantor pelayanan. Tindakan paling tepat Anda adalah ....",
        "options": [
          "A. Membuka dan membagikan isi buku tersebut ke grup kantor untuk menanyakan siapa pengunduhnya",
          "B. Mengamankan bukti riwayat akses perangkat dan melaporkannya segera kepada pimpinan unit",
          "C. Membiarkan komputer ruang baca tersebut tanpa tindakan karena bukan tanggung jawab bidang Anda",
          "D. Menegur seluruh pengunjung yang sedang berada di ruang baca dengan suara keras dan curiga",
          "E. Menghapus tautan buku tersebut secara diam-diam agar tidak dibaca oleh pengunjung kantor"
        ],
        "answer": "B",
        "explanation": "Dalam penanganan paham ekstremis sesuai **SKB 11 Kementerian/Lembaga**, ASN wajib **mengamankan bukti temuan secara hati-hati dan melaporkannya berjenjang kepada atasan** (**B**, **skor 5**) tanpa memicu kepanikan."
      },
      {
        "question": "Saat Anda melayani pendaftaran bantuan sosial di meja depan, seorang pemohon melontarkan ucapan merendahkan pemohon lain dari kelompok agama berbeda yang sedang mengantre di sampingnya. Sikap Anda adalah ....",
        "options": [
          "A. Membalas ucapan pemohon tersebut dengan nada tinggi agar ia menyadari kesalahan sikapnya",
          "B. Mendahulukan pemohon yang direndahkan sebagai bentuk pembelaan di hadapan antrean warga",
          "C. Menghentikan pelayanan pemohon tersebut dan memintanya keluar dari gedung kantor seketika",
          "D. Membiarkan ucapan tersebut tanpa tanggapan agar antrean pelayanan tetap berjalan cepat",
          "E. Menegur secara santun agar saling menghormati di ruang publik dan tetap melayani sesuai urutan"
        ],
        "answer": "E",
        "explanation": "ASN wajib menjaga **kerukunan dan keadilan pelayanan bagi seluruh warga** (**A**, **skor 5**) dengan menegur perilaku intoleran secara santun tanpa melanggar SOP urutan pelayanan."
      }
    ],
    "1": [
      {
        "pattern": "Rekan kerja menyebarkan pesan provokatif bernuansa kebencian di grup komunikasi kantor",
        "question": "Seorang rekan kerja mengirimkan potongan berita yang dipelintir untuk memicu kebencian terhadap kelompok masyarakat tertentu di grup koordinasi pegawai kantor. Sikap Anda adalah ....",
        "options": [
          "A. Langsung menghapus pesan tersebut dan meminta rekan tidak lagi mengirim konten sensitif di grup",
          "B. Membalas pesan tersebut dengan menyalahkan tingkat pemahaman rekan di hadapan semua anggota",
          "C. Mengingatkan secara santun, meluruskan fakta dengan sumber valid, dan melapor bila berulang",
          "D. Meneruskan pesan tersebut ke grup kantor lain untuk memastikan kebenaran isi beritanya",
          "E. Keluar dari grup koordinasi kantor agar terhindar dari diskusi yang memicu perpecahan"
        ],
        "answer": "C",
        "explanation": "Opsi **C** meraih **skor 5** karena menggabungkan **pengingat santun, verifikasi fakta objektif, dan pelaporan prosedural bila berulang**. Opsi **A** adalah pengecoh **skor 4** karena belum meluruskan fakta dan belum memiliki mekanisme eskalasi."
      },
      {
        "pattern": "Menemukan selebaran atau buku berideologi ekstremis anti-Pancasila di ruang kerja",
        "question": "Ketika membersihkan loker cadangan di ruang arsip pegawai, Anda menemukan beberapa buku saku yang berisi seruan menolak UUD 1945 dan mengganti dasar negara Pancasila. Tindakan Anda adalah ....",
        "options": [
          "A. Meletakkan kembali buku tersebut ke dalam loker agar tidak dianggap mencampuri barang pribadi",
          "B. Membuang dan membakar buku saku tersebut agar tidak terbaca oleh pegawai maupun tamu kantor",
          "C. Mengumpulkan seluruh pegawai ruangan untuk menginterogasi pemilik loker cadangan tersebut",
          "D. Mengamankan buku tersebut sebagai bukti awal secara tenang dan melapor berjenjang ke pimpinan",
          "E. Memfoto halaman buku tersebut lalu mengunggahnya ke media sosial untuk memperingatkan warga"
        ],
        "answer": "D",
        "explanation": "Opsi **D** memperoleh **skor 5** karena **mengamankan temuan sebagai bukti awal tanpa kepanikan dan melapor berjenjang ke pimpinan**. Opsi **B** adalah pengecoh **skor 4** karena memusnahkan barang bukti tanpa pelaporan resmi."
      },
      {
        "pattern": "Rekan sekantor mengajak mengikuti kajian tertutup yang mempertanyakan keabsahan NKRI",
        "question": "Rekan satu ruangan mengajak Anda menghadiri pertemuan diskusi malam hari yang menurutnya bertujuan mengkaji ulang bentuk negara NKRI karena dianggap tidak sesuai pandangannya. Sikap Anda adalah ....",
        "options": [
          "A. Mengabaikan ajakannya dan menjauhi rekan tersebut dalam seluruh urusan pekerjaan kantor",
          "B. Memarahi rekan tersebut di ruang kerja karena dianggap telah mengkhianati sumpah jabatan",
          "C. Menolak santun sambil menegaskan kesetiaan pada NKRI serta melaporkan indikasinya ke pimpinan",
          "D. Menghadiri pertemuan tersebut satu kali saja untuk menghormati ajakan rekan satu ruangan",
          "E. Menolak ajakan tersebut secara sopan dengan alasan memiliki kesibukan keluarga di malam hari"
        ],
        "answer": "C",
        "explanation": "Opsi **C** meraih **skor 5** karena **menolak tegas secara santun dengan menegaskan komitmen Pancasila/NKRI sekaligus melaporkan indikasi penyebaran paham tersebut ke pimpinan**. Opsi **E** adalah pengecoh **skor 4** karena menghindar dengan alasan sibuk."
      },
      {
        "pattern": "Warga pemohon layanan melontarkan hasutan antipemerintah di ruang tunggu pelayanan",
        "question": "Saat menunggu panggilan verifikasi berkas di ruang pelayanan terpadu, seorang warga berpidato menghasut warga lain agar tidak mempercayai program dan aturan pemerintah. Tindakan Anda adalah ....",
        "options": [
          "A. Tetap memproses berkas pemohon dengan wajah datar tanpa menanggapi ucapannya sama sekali",
          "B. Berdebat keras dengan warga tersebut di ruang tunggu untuk membela kebijakan pemerintah",
          "C. Meninggalkan meja loket dan meminta petugas keamanan mengusir warga tersebut dari gedung",
          "D. Menolak melayani berkas warga tersebut hingga ia meminta maaf kepada seluruh petugas kantor",
          "E. Melayani pemohon tenang sesuai SOP sambil meredam hasutan dengan penjelasan faktual tertib"
        ],
        "answer": "E",
        "explanation": "Opsi **E** memperoleh **skor 5** karena **tetap profesional melayani sesuai SOP sekaligus meredam provokasi secara faktual dan tenang** agar antrean tetap kondusif. Opsi **A** adalah pengecoh **skor 4** karena membiarkan hasutan meluas."
      },
      {
        "pattern": "Anggota keluarga mulai terpapar konten radikalisme daring dan membenarkan kekerasan",
        "question": "Keponakan Anda yang tinggal serumah mulai rutin menonton kanal video ekstremis dan melontarkan pandangan bahwa kekerasan terhadap kelompok berbeda dapat dibenarkan. Sikap Anda adalah ....",
        "options": [
          "A. Membiarkan pandangannya berubah sendiri seiring bertambahnya usia dan pengalaman bergaul",
          "B. Memarahinya di hadapan keluarga besar agar ia takut mengulangi pernyataan ekstrem tersebut",
          "C. Memblokir akses internet dan menyita gawainya agar ia tidak lagi membuka situs ekstremis",
          "D. Berdialog empatik, meluruskan pemahaman moderat, dan berkonsultasi ke lembaga deradikalisasi",
          "E. Menghindari pembahasan topik kebangsaan di rumah agar tidak memicu pertengkaran keluarga"
        ],
        "answer": "D",
        "explanation": "Opsi **D** meraih **skor 5** karena **membuka dialog empatik tanpa menghakimi, meluruskan dengan rujukan moderat, dan menggandeng lembaga pendamping**. Opsi **C** adalah pengecoh **skor 4** karena hanya memblokir akses tanpa menyentuh akar pemikiran."
      }
    ],
    "2": [
      {
        "pattern": "Skor 5",
        "question": "Anda menerima pesan berantai berisi ajakan memboikot produk dan usaha milik kelompok etnis tertentu yang disertai tuduhan palsu terhadap aparatur negara. Tindakan paling tepat Anda adalah ....",
        "options": [
          "A. Memverifikasi fakta resmi, meluruskan informasi secara santun, dan melapor bila menyebar luas",
          "B. Meneruskan pesan tersebut ke grup rekan kerja untuk menanyakan kebenaran tuduhan tersebut",
          "C. Membalas pengirim pesan dengan umpatan keras agar ia berhenti menyebarkan berita hasutan",
          "D. Membiarkan pesan tersebut beredar karena masyarakat dianggap sudah cerdas menyaring berita",
          "E. Menghapus pesan tersebut dari ponsel pribadi tanpa memberikan klarifikasi kepada pengirimnya"
        ],
        "answer": "A",
        "explanation": "Indikator **skor 5** adalah **deteksi dini, verifikasi fakta, edukasi persuasif, dan pelaporan prosedural** (**A**)."
      },
      {
        "pattern": "Skor 4",
        "question": "Di papan pengumuman umum kantor pelayanan tertempel selebaran liar berisi ujaran intoleran yang mendiskreditkan kelompok minoritas tertentu. Sikap Anda adalah ....",
        "options": [
          "A. Membiarkan selebaran tersebut terpasang hingga petugas kebersihan kantor membersihkannya",
          "B. Menegur seluruh pegawai yang melintas di depan papan pengumuman dengan nada curiga",
          "C. Memfoto selebaran tersebut lalu menyebarkannya ke grup percakapan umum warga sekitar",
          "D. Mendokumentasikan selebaran, mencopotnya agar tidak terbaca, dan melapor ke pimpinan unit",
          "E. Mencopot dan membuang selebaran liar tersebut ke tempat sampah tanpa melapor ke pimpinan"
        ],
        "answer": "D",
        "explanation": "Pada soal ini, opsi **E** mencerminkan pola **skor 4** (menolak konten intoleran tetapi membuang materi tanpa pelaporan resmi), sedangkan opsi **D** adalah **skor 5** yang mengamankan bukti sekaligus melapor."
      },
      {
        "pattern": "Skor 3",
        "question": "Dalam rapat koordinasi persiapan hari kemerdekaan, seorang rekan mengusulkan menghapus pembacaan teks Pancasila dengan alasan menghemat durasi acara. Sikap Anda adalah ....",
        "options": [
          "A. Menolak usulan secara santun dan menegaskan pentingnya pembacaan Pancasila dalam acara resmi",
          "B. Keluar dari ruang rapat sebelum pemungutan suara dilakukan agar tidak perlu memilih sikap",
          "C. Mendukung penghapusan pembacaan Pancasila agar susunan acara berlangsung lebih ringkas",
          "D. Membiarkan usulan tersebut dibahas anggota lain karena tidak ingin memicu perdebatan rapat",
          "E. Menyarankan penggantian pembacaan Pancasila dengan sambutan panjang dari panitia pelaksana"
        ],
        "answer": "A",
        "explanation": "Opsi **D** dan **D** menggambarkan sikap **skor 3** (pasif atau menghindar dari isu ideologi negara), sedangkan opsi **A** meraih **skor 5** karena menegakkan simbol dan nilai kebangsaan secara santun."
      },
      {
        "pattern": "Skor 2",
        "question": "Seorang rekan kerja mengunggah komentar yang merendahkan tradisi budaya daerah lain di grup percakapan resmi kantor sehingga memicu ketegangan antaranggota. Tindakan Anda adalah ....",
        "options": [
          "A. Mengabaikan ketegangan di grup percakapan karena bukan Anda yang memulai pembahasan itu",
          "B. Mendukung komentar rekan tersebut agar perdebatan di grup percakapan cepat berakhir",
          "C. Mengingatkan secara santun untuk menjaga kerukunan dan mengalihkan grup ke fokus pekerjaan",
          "D. Mempermalukan rekan tersebut dengan sindiran tajam di depan seluruh anggota grup percakapan",
          "E. Meneruskan tangkapan layar komentarnya ke grup luar kantor untuk meminta penilaian orang lain"
        ],
        "answer": "C",
        "explanation": "Opsi **D** dan **C** menunjukkan sikap **skor 2** (reaktif emosional dan memperluas konflik), sedangkan opsi **C** meraih **skor 5** karena meredam konflik secara santun dan menjaga persatuan."
      },
      {
        "pattern": "Skor 1",
        "question": "Kenalan lama Anda mengajak bergabung dalam organisasi kemasyarakatan yang secara terbuka menolak pengakuan terhadap UUD 1945 dan sistem pemerintahan sah Indonesia. Sikap Anda adalah ....",
        "options": [
          "A. Menyarankan rekan kantor lain yang memiliki pandangan serupa untuk bergabung ke organisasi itu",
          "B. Ikut mendaftar sebagai anggota pasif sekadar untuk menjaga hubungan pertemanan masa sekolah",
          "C. Menghormati pilihan organisasi kenalan tersebut dengan menyumbangkan dana kegiatan rutinnya",
          "D. Meminta izin pimpinan untuk menjadi penghubung kerja sama antara kantor dan organisasi itu",
          "E. Menolak ajakan tersebut secara tegas dan melaporkan aktivitas organisasi terlarang ke jalur resmi"
        ],
        "answer": "E",
        "explanation": "Opsi **B** dan **C** mencerminkan pelanggaran berat **skor 1** (simpatik dan terlibat dalam organisasi anti-konstitusi). Pilihan **skor 5** adalah **A** karena menolak tegas dan melapor lewat jalur resmi."
      }
    ],
    "3": [
      {
        "pattern": "UU No. 20 Tahun 2023 (UU ASN)",
        "question": "Dalam seleksi pengisian jabatan pimpinan pratama di instansi Anda, muncul kampanye terselubung yang mengajak memilih kandidat berdasarkan kesamaan kelompok agama tertentu. Sikap Anda adalah ....",
        "options": [
          "A. Memilih kandidat berdasarkan kedekatan asal daerah tanpa melihat hasil uji kompetensinya",
          "B. Ikut menyebarkan pesan dukungan berbasis kesamaan kelompok agar kandidat pilihan menang",
          "C. Menolak politik identitas dan mendukung penilaian kandidat berbasis rekam jejak sistem merit",
          "D. Mengusulkan pembatalan seluruh proses seleksi jabatan hingga isu kelompok mereda sendiri",
          "E. Membiarkan pesan kampanye identitas tersebut beredar selama tidak mengganggu pekerjaan harian"
        ],
        "answer": "C",
        "explanation": "**UU No. 20 Tahun 2023** menegakkan **Sistem Merit, profesionalitas, dan netralitas ASN** dari segala bentuk diskriminasi maupun politik identitas (**A**, **skor 5**)."
      },
      {
        "pattern": "Core Values ASN **BerAKHLAK**",
        "question": "Anda ditugaskan menjadi fasilitator forum musyawarah warga lintas agama dan suku untuk menyepakati lokasi pembangunan taman bacaan masyarakat di kelurahan. Sikap Anda adalah ....",
        "options": [
          "A. Memilih lokasi yang paling menguntungkan pengurus kelurahan tanpa mempertimbangkan warga",
          "B. Mendengarkan aspirasi semua kelompok secara adil dan memandu kesepakatan yang bermanfaat",
          "C. Menentukan lokasi taman bacaan secara sepihak berdasarkan usulan kelompok mayoritas saja",
          "D. Menyerahkan perdebatan antarwarga tanpa arah hingga mereka menemukan kesepakatan sendiri",
          "E. Membatalkan pembangunan taman bacaan karena warga memiliki perbedaan pendapat di awal"
        ],
        "answer": "B",
        "explanation": "Nilai **Harmonis, Kolaboratif, dan Loyal** dalam **BerAKHLAK** diwujudkan dengan **menghargai perbedaan dan menyatukan masyarakat secara adil** (**A**, **skor 5**)."
      },
      {
        "pattern": "UU No. 25 Tahun 2009 (Pelayanan Publik)",
        "question": "Saat bertugas di loket pendaftaran layanan kependudukan, Anda melihat seorang pemohon mengenakan atribut keagamaan minoritas tampak ragu mendekati loket karena khawatir dipersulit. Sikap Anda adalah ....",
        "options": [
          "A. Menyambutnya dengan ramah, melayani secara setara sesuai SOP, dan menuntaskan berkasnya",
          "B. Mengarahkannya ke loket lain yang petugasnya memiliki kesamaan latar belakang dengannya",
          "C. Melayaninya dengan sikap kaku tanpa senyum untuk menunjukkan netralitas petugas loket",
          "D. Memintanya menunggu hingga seluruh pemohon lain selesai dilayani agar tidak menarik perhatian",
          "E. Menyarankannya mengurus dokumen melalui pendaftaran daring saja agar tidak perlu ke kantor"
        ],
        "answer": "A",
        "explanation": "Asas **kesamaan hak dan persamaan perlakuan tanpa diskriminasi** dalam **UU No. 25 Tahun 2009** menuntut ASN menyambut dan melayani setiap warga secara ramah dan setara (**A**, **skor 5**)."
      },
      {
        "pattern": "UU No. 27 Tahun 2022 (Pelindungan Data Pribadi / PDP)",
        "question": "Seorang pengurus kelompok masyarakat meminta daftar nama, alamat, dan agama seluruh penerima bantuan sosial di kelurahan Anda untuk dijadikan sasaran dakwah khusus kelompoknya. Sikap Anda adalah ....",
        "options": [
          "A. Menyerahkan salinan data warga setelah pengurus kelompok berjanji menjaga ketertiban umum",
          "B. Menolak permintaan tersebut secara santun karena data pribadi warga wajib dijaga kerahasiaannya",
          "C. Meminta pengurus kelompok mencatat sendiri data warga dari papan pengumuman sementara",
          "D. Memberikan daftar nama dan alamat warga saja tanpa mencantumkan kolom agama masing-masing",
          "E. Mengarahkan pengurus kelompok meminta data tersebut langsung kepada petugas pendata lapangan"
        ],
        "answer": "B",
        "explanation": "Berdasarkan **UU No. 27 Tahun 2022 (UU PDP)**, data pribadi warga termasuk agama dan alamat dilindungi hukum sehingga tidak boleh diserahkan kepada pihak lain tanpa dasar sah (**A**, **skor 5**)."
      },
      {
        "pattern": "PP No. 94 Tahun 2021 (Disiplin PNS)",
        "question": "Seorang rekan kerja meminta izin meninggalkan kantor setiap hari Jumat selama tiga jam dengan alasan mengikuti kegiatan kelompoknya di luar tanpa mengajukan izin resmi. Sikap Anda adalah ....",
        "options": [
          "A. Menutupi ketidakhadirannya selama jam kerja sebagai bentuk penghormatan atas kegiatannya",
          "B. Memarahi rekan tersebut di depan tamu pelayanan karena dianggap melanggar disiplin kerja",
          "C. Membiarkan kebiasaan rekan tersebut selama tugas-tugas pokoknya tetap dikumpulkan tepat waktu",
          "D. Mengingatkan secara sopan aturan disiplin jam kerja dan menyarankan pengajuan izin resmi",
          "E. Ikut meninggalkan kantor pada jam kerja karena pimpinan unit jarang memeriksa ruangan siang hari"
        ],
        "answer": "D",
        "explanation": "Sesuai **PP No. 94 Tahun 2021**, setiap PNS wajib menaati ketentuan jam kerja dan prosedur perizinan resmi. Opsi **D** meraih **skor 5** karena mengingatkan secara santun sesuai ketentuan disiplin."
      },
      {
        "pattern": "SKB 11 Kementerian/Lembaga (Penanganan Radikalisme ASN)",
        "question": "Anda mengetahui seorang rekan pegawai aktif menjadi pengurus organisasi yang telah resmi dilarang pemerintah karena terbukti menyebarkan paham radikalisme anti-Pancasila. Tindakan Anda adalah ....",
        "options": [
          "A. Membiarkan keterlibatannya selama ia tidak pernah membicarakan hal tersebut di ruang kantor",
          "B. Mengonfrontasi rekan tersebut secara terbuka di halaman kantor saat apel pagi berlangsung",
          "C. Mengumpulkan informasi awal secara objektif dan melaporkannya melalui portal aduanasn.id",
          "D. Menyebarkan identitas dan foto rekan tersebut ke media sosial agar masyarakat mewaspadainya",
          "E. Meminta rekan lain menjauhinya secara diam-diam tanpa melaporkannya kepada pimpinan instansi"
        ],
        "answer": "C",
        "explanation": "Sesuai **SKB 11 Kementerian/Lembaga**, ASN dilarang bergabung dengan organisasi terlarang dan pelaporan indikasi radikalisme dilakukan melalui atasan berwenang atau portal resmi **aduanasn.id** (**A**, **skor 5**)."
      }
    ],
    "4": [
      {
        "pattern": "1. Pelayanan Publik (`TKP-01`)",
        "question": "Seorang warga difabel netra datang mengurus surat keterangan domisili usaha di loket pelayanan yang sedang padat pengunjung. Sikap Anda adalah ....",
        "options": [
          "A. Mengarahkannya mengambil nomor antrean reguler seperti warga lainnya agar tidak memicu protes",
          "B. Meminta maaf atas ramainya antrean dan menyarankannya menunggu hingga ruang tunggu lengang",
          "C. Menyarankannya pulang terlebih dahulu untuk mengajak pendamping keluarga yang bisa melihat",
          "D. Segera mendampinginya ke jalur prioritas, membacakan formulir, dan memprosesnya tuntas",
          "E. Meminta pemohon lain di antrean sebelah untuk membantu mengisikan formulir warga tersebut"
        ],
        "answer": "D",
        "explanation": "Pola **skor 5** pada Pelayanan Publik adalah **memberikan fasilitas dan pendampingan prioritas bagi kelompok rentan secara tertib hingga tuntas** (**B**)."
      },
      {
        "pattern": "2. Jejaring Kerja (`TKP-02`)",
        "question": "Dua unit kerja yang berkolaborasi menyelenggarakan seminar wawasan kebangsaan berbeda pendapat mengenai pembagian anggaran narasumber dan publikasi acara. Tindakan Anda adalah ....",
        "options": [
          "A. Mengajak perwakilan kedua unit berdiskusi bersama menyusun ulang rincian anggaran secara adil",
          "B. Menjalankan publikasi seminar secara terpisah tanpa berkoordinasi dengan unit kerja mitra",
          "C. Menunda persiapan seminar hingga salah satu unit bersedia menurunkan usulan anggarannya",
          "D. Mengalah pasif dengan menyerahkan seluruh anggaran unit Anda agar perdebatan cepat selesai",
          "E. Melaporkan ketidaksepakatan anggaran kedua unit kepada pimpinan sebelum mencari titik temu"
        ],
        "answer": "A",
        "explanation": "Pola **skor 5** pada Jejaring Kerja mengutamakan **komunikasi konstruktif lintas unit untuk menyelaraskan peran dan target bersama** (**A**)."
      },
      {
        "pattern": "3. Sosial Budaya (`TKP-03`)",
        "question": "Saat bertugas di wilayah yang warganya memiliki kebiasaan gotong royong membersihkan lingkungan setiap Minggu pagi, Anda diajak pengurus warga ikut berpartisipasi. Sikap Anda adalah ....",
        "options": [
          "A. Mengirimkan bantuan makanan ringan saja tanpa perlu hadir berbaur dengan warga setempat",
          "B. Menolak ajakan tersebut karena hari Minggu merupakan waktu istirahat pribadi pegawai negeri",
          "C. Menghormati kegiatan warga dari rumah saja tanpa ikut turun membersihkan lingkungan sekitar",
          "D. Ikut berpartisipasi aktif bergotong royong bersama warga untuk membangun kedekatan sosial",
          "E. Mengusulkan pengubahan jadwal gotong royong warga menjadi hari Jumat agar sesuai jam kantor"
        ],
        "answer": "D",
        "explanation": "Pola **skor 5** pada Sosial Budaya adalah **berpartisipasi aktif secara proporsional dalam kegiatan sosial lokal** untuk memperkuat kebersamaan (**B**), bukan sekadar menghormati secara pasif (jebakan **skor 4** pada opsi **C**)."
      },
      {
        "pattern": "4. TIK & Digitalisasi (`TKP-04`)",
        "question": "Kantor Anda memperbarui sistem keamanan akun surel dinas menggunakan autentikasi dua faktor, namun beberapa rekan kesulitan memasang aplikasi autentikatornya. Sikap Anda adalah ....",
        "options": [
          "A. Membantu memandu rekan memasang aplikasi autentikator dan menguji masuk surel bersama",
          "B. Memasang autentikasi untuk akun sendiri dan menyuruh rekan membaca panduan dari tim TI",
          "C. Menyarankan rekan tetap memakai surel pribadi untuk mengirim dokumen resmi kantor",
          "D. Mengumpulkan ponsel seluruh rekan kerja untuk Anda aturkan sendiri tanpa memberi penjelasan",
          "E. Meminta tim TI mematikan fitur autentikasi dua faktor karena dianggap merepotkan pegawai"
        ],
        "answer": "A",
        "explanation": "Pola **skor 5** pada TIK & Digitalisasi adalah **menerapkan keamanan digital sekaligus membimbing rekan hingga mahir mandiri** (**B**)."
      },
      {
        "pattern": "5. Profesionalisme (`TKP-05`)",
        "question": "Menjelang batas waktu penyerahan laporan pertanggungjawaban keuangan kegiatan, seorang rekan meminta Anda membantu menyusun konsep dekorasi ruangan acara bulan depan. Sikap Anda adalah ....",
        "options": [
          "A. Menolak membantu konsep dekorasi meskipun laporan keuangan sudah selesai diperiksa lebih awal",
          "B. Menghentikan sementara penyusunan laporan keuangan untuk membantu merancang konsep dekorasi",
          "C. Mengerjakan konsep dekorasi bersamaan dengan penghitungan laporan agar keduanya cepat selesai",
          "D. Menuntaskan laporan pertanggungjawaban keuangan tepat waktu dulu baru membantu konsep dekorasi",
          "E. Mengeluhkan padatnya jadwal pemeriksaan bukti keuangan sebelum menolak permintaan rekan"
        ],
        "answer": "D",
        "explanation": "Pola **skor 5** pada Profesionalisme adalah **menjaga tanggung jawab utama melalui skala prioritas yang jelas** (**A**)."
      },
      {
        "pattern": "6. Anti Radikalisme (`TKP-06`)",
        "question": "Dalam grup diskusi daring komunitas pemuda binaan instansi, seorang anggota membagikan narasi bahwa kekerasan dibenarkan untuk memaksakan pandangan kelompok. Sikap Anda adalah ....",
        "options": [
          "A. Langsung keluar dari grup komunitas pemuda tersebut agar tidak terlibat perdebatan ideologi",
          "B. Membiarkan pesan tersebut berlalu dengan harapan anggota pemuda lain tidak terpengaruh",
          "C. Menghapus pesan tersebut dari riwayat obrolan pribadi tanpa memberikan edukasi di forum",
          "D. Membalas pesan tersebut dengan nada marah agar pengirimnya merasa takut di hadapan anggota",
          "E. Meluruskan narasi secara dialogis berbasis nilai Pancasila dan melapor ke pimpinan pembina"
        ],
        "answer": "E",
        "explanation": "Pola **skor 5** pada Anti Radikalisme adalah **memberi pemahaman moderat berbasis Pancasila secara dialogis sekaligus melapor ke jalur resmi** (**B**), bukan sekadar keluar grup (jebakan **skor 4** pada opsi **A**)."
      }
    ]
  }
};
