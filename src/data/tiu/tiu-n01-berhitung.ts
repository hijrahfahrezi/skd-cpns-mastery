import { StudyModule } from '@/types/skd';

export const tiuN01Berhitung: StudyModule = {
  id: 'TIU-N01',
  category: 'TIU',
  order: 12,
  title: 'Numerik: Berhitung Cepat & Aljabar',
  subtitle:
    'Konversi pecahan istimewa, eksponen, bentuk akar, dan identitas aljabar untuk penyederhanaan tanpa hitung kasar.',
  estimatedMinutes: 55,
  blueprint: [
  {
    "type": "summary",
    "title": "Bagian 1: Mengenal Berhitung Cepat & Aljabar Dasar dari Nol",
    "content": "Dalam kehidupan sehari-hari, kita sering berhadapan dengan hitungan cepat tanpa alat bantu. Contohnya saat melihat label potongan harga **25%** di toko untuk barang seharga **Rp240.000**, atau saat membagi tagihan makan malam secara merata bersama teman. Orang yang terbiasa mengubah angka persen menjadi bagian pecahan sederhana tidak perlu menghitung perkalian bersusun yang panjang, karena **25%** sama artinya dengan membagi harga menjadi **4 bagian sama besar**.\n\nPada ujian Seleksi Kompetensi Dasar Calon Pegawai Negeri Sipil (SKD CPNS), subtes Tes Intelegensia Umum (TIU) bagian numerik berhitung cepat sebenarnya tidak menguji seberapa kuat Anda menghitung perkalian angka ratusan atau ribuan secara manual. Soal-soal ini dirancang untuk menguji **kejelian mata dalam mengenali pola angka yang bisa disederhanakan** agar selesai dalam waktu kurang dari satu menit tanpa kalkulator.\n\nUntuk menguasai modul ini dari nol, kita akan memakai lima komponen dasar secara bertahap: **pecahan dan persentase**, **bilangan berpangkat** (perkalian berulang), **bentuk akar** (kebalikan dari pangkat), **bilangan kuadrat dan kubik**, serta **pola persamaan huruf dan angka (aljabar)**. Sebelum masuk ke aturan pertama, mari kenali dua simbol paling dasar yang selalu muncul:\n\n1) Simbol **$=$** dibaca **\"sama dengan\"**, artinya nilai di sisi kiri dan sisi kanan setara, misalnya $2 + 3 = 5$ (dua ditambah tiga sama dengan lima).\n2) Simbol **$\\times$** dibaca **\"dikali\"**, dan simbol **$\\%$** dibaca **\"persen\"** yang berarti **per seratus**, misalnya **$50\\%$** dibaca **\"lima puluh persen\"** yang artinya lima puluh bagian dari seratus bagian keseluruhan.",
    "keyPoints": [
      "Soal berhitung SKD bukan lomba hitung kasar bersusun, melainkan lomba mengenali pola penyederhanaan angka.",
      "Setiap persen atau desimal yang tampak rumit di soal hampir selalu merupakan penyamaran dari pecahan sederhana.",
      "Menguasai arti simbol dasar ($=$, $\\times$, $\\%$) memastikan Anda tidak salah membaca maksud kalimat matematika di soal."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Cara Mengubah Persen & Desimal menjadi Pecahan Unit Dasar (1/2 sampai 1/10)",
    "content": "Aturan pertama yang wajib Anda kuasai adalah mengubah angka **persen** atau **desimal** menjadi **pecahan unit** (pecahan yang angka atasnya bernilai **1**, berbentuk $\\frac{1}{n}$). Mari kenali simbolnya terlebih dahulu: bentuk **$\\frac{a}{b}$** dibaca **\"a per b\"**, artinya bilangan $a$ (pembilang, angka di atas) dibagi oleh bilangan $b$ (penyebut, angka di bawah). Sementara tanda koma pada desimal seperti **$0{,}25$** dibaca **\"nol koma dua lima\"**, dan simbol **$\\approx$** dibaca **\"kira-kira sama dengan\"** untuk angka pembulatan.\n\nMengapa aturan mengubah persen ke pecahan ini sangat membantu? Karena tanda **$\\%$** berarti membagi dengan **100**. Sebagai contoh nyata, jika Anda membagi uang **Rp400.000** kepada **4 orang** secara merata, setiap orang mendapat seperempat bagian (**$\\frac{1}{4}$**), yang nilainya sama dengan **$25\\%$** karena $\\frac{25}{100}$ jika sama-sama dibagi 25 menghasilkan **$\\frac{1}{4}$**. Jadi, menghitung **$25\\% \\times 400.000$** jauh lebih cepat jika langsung dihitung sebagai **$\\frac{1}{4} \\times 400.000$** atau cukup membagi $400.000$ dengan $4$, yaitu **Rp100.000**.\n\nPada bagian ini, fokuslah pada pecahan unit dasar dari **$\\frac{1}{2}$** hingga **$\\frac{1}{10}$**. Perhatikan bahwa beberapa pembagian $100$ menghasilkan angka koma berulang sehingga di soal sering ditulis dalam bentuk pembulatan dua angka di belakang koma, seperti $\\frac{1}{3} \\approx 33{,}33\\%$, $\\frac{1}{6} \\approx 16{,}67\\%$, dan $\\frac{1}{7} \\approx 14{,}28\\%$.",
    "keyPoints": [
      "$\\frac{1}{2} = 50\\% = 0{,}5$ (cukup bagi 2) dan $\\frac{1}{4} = 25\\% = 0{,}25$ (cukup bagi 4).",
      "$\\frac{1}{5} = 20\\% = 0{,}2$ (cukup bagi 5) dan $\\frac{1}{10} = 10\\% = 0{,}1$ (cukup geser koma ke kiri satu angka).",
      "$\\frac{1}{3} \\approx 33{,}33\\%$, $\\frac{1}{6} \\approx 16{,}67\\%$, $\\frac{1}{7} \\approx 14{,}28\\%$, $\\frac{1}{8} = 12{,}5\\%$, dan $\\frac{1}{9} \\approx 11{,}11\\%$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Trik Mengenali Pecahan Unit Lanjutan (1/11 sampai 1/25) Tanpa Hafalan Kaku",
    "content": "Setelah menguasai pecahan hingga $\\frac{1}{10}$, soal SKD sering memunculkan angka persen yang lebih kecil, seperti **$9{,}09\\%$**, **$8{,}33\\%$**, atau **$6{,}25\\%$**. Jika Anda mencoba menghitung $6{,}25 \\div 100 \\times 640$ secara bersusun, waktu Anda akan habis untuk mengurus tanda koma. Sebaliknya, jika Anda tahu pecahan pasangannya, hitungan selesai dalam tiga detik.\n\nAnda tidak perlu menghafal seluruh daftar secara kaku karena ada **aturan pembagian terbalik** yang berlaku: karena $100\\%$ adalah satu kesatuan penuh, maka untuk menebak pecahan unit $\\frac{1}{n}$ dari angka persen $p\\%$, cukup tanyakan: **\"100 dibagi angka berapa yang hasilnya mendekati $p$?\"** Contohnya, jika muncul **$8{,}33\\%$**, kita tahu $8 \\times 12 = 96$ (paling dekat dengan $100$), sehingga **$8{,}33\\%$** pasti sama dengan **$\\frac{1}{12}$**. Contoh lain, saat melihat biaya administrasi bank sebesar **$5\\%$** dari tagihan **Rp480.000**, karena $100 \\div 5 = 20$, maka **$5\\%$** sama dengan **$\\frac{1}{20}$**, sehingga biayanya adalah $480.000 \\div 20 = \\mathbf{Rp24.000}$.\n\nAda pula pasangan kembar yang sangat mudah diingat antara **per-9** dan **per-11**. Untuk $\\frac{1}{9}$, nilai persennya adalah angka kembar sebelas (**$11{,}11\\%$**), sedangkan untuk $\\frac{1}{11}$, nilai persennya adalah kelipatan sembilan (**$9{,}09\\%$**). Keduanya saling bertukar tempat sehingga mudah dikenali seketika.",
    "keyPoints": [
      "Gunakan uji kali mendekati $100$: $8{,}33\\% \\rightarrow 8 \\times 12 = 96$ (jadi $\\frac{1}{12}$), $6{,}25\\% \\rightarrow 6{,}25 \\times 16 = 100$ (jadi $\\frac{1}{16}$).",
      "Pasangan tukar tempat: $\\frac{1}{9} \\approx 11{,}11\\%$ dan $\\frac{1}{11} \\approx 9{,}09\\%$.",
      "Pecahan unit lain yang sering keluar: $\\frac{1}{15} \\approx 6{,}67\\%$, $\\frac{1}{20} = 5\\%$, $\\frac{1}{24} \\approx 4{,}17\\%$, dan $\\frac{1}{25} = 4\\%$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Kelipatan Pecahan Kunci & Siklus Angka Berulang Per-7 (142857)",
    "content": "Jika pada bagian sebelumnya angka pembilang (angka atas pecahan) selalu bernilai **1**, maka pada tahap ini kita mengembangkannya menjadi **pecahan kelipatan**, di mana angka pembilang lebih dari 1, seperti $\\frac{2}{3}$, $\\frac{3}{4}$, $\\frac{3}{8}$, atau $\\frac{5}{6}$. Prinsip kerjanya sangat sederhana: **kalikan saja nilai persen pecahan unitnya dengan pembilang baru**. Sebagai contoh sehari-hari, jika 1 potong pizza dari 8 potong bernilai $12{,}5\\%$, maka mengambil 3 potong ($\\frac{3}{8}$) berarti $3 \\times 12{,}5\\% = \\mathbf{37{,}5\\%}$.\n\nPola yang paling menarik dan sering keluar di soal SKD adalah **keluarga pecahan per-7**. Jika kita membagi $100$ dengan $7$, hasilnya membentuk rangkaian enam angka berulang yang urutannya tidak pernah berubah, yaitu **1-4-2-8-5-7**. Untuk $\\frac{1}{7}$, persennya dimulai dari angka terkecil pertama ($1$), menjadi **$14{,}28\\%$**. Untuk $\\frac{2}{7}$, urutan dimulai dari angka terkecil kedua ($2$), menjadi **$28{,}57\\%$**. Untuk $\\frac{3}{7}$, dimulai dari angka terkecil ketiga ($4$), menjadi **$42{,}86\\%$**, dan seterusnya hingga $\\frac{6}{7} \\approx 85{,}71\\%$.\n\nPola berulang juga berlaku rapi pada keluarga **per-9** dan **per-11**. Setiap kelipatan per-9 selalu menghasilkan angka kembar (misalnya $\\frac{2}{9} \\approx 22{,}22\\%$, $\\frac{4}{9} \\approx 44{,}44\\%$, $\\frac{7}{9} \\approx 77{,}78\\%$). Sementara setiap kelipatan per-11 selalu berupa perkalian angka **9** yang berulang (misalnya $\\frac{3}{11} \\approx 27{,}27\\%$, $\\frac{5}{11} \\approx 45{,}45\\%$, $\\frac{7}{11} \\approx 63{,}64\\%$).",
    "keyPoints": [
      "Keluarga per-8 ganjil: $\\frac{1}{8} = 12{,}5\\%$, $\\frac{3}{8} = 37{,}5\\%$, $\\frac{5}{8} = 62{,}5\\%$, dan $\\frac{7}{8} = 87{,}5\\%$.",
      "Keluarga per-3, per-4, per-6: $\\frac{2}{3} \\approx 66{,}67\\%$, $\\frac{3}{4} = 75\\%$, dan $\\frac{5}{6} \\approx 83{,}33\\%$.",
      "Siklus per-7 selalu memakai angka 142857: $\\frac{1}{7} \\approx 14{,}28\\%$, $\\frac{2}{7} \\approx 28{,}57\\%$, $\\frac{3}{7} \\approx 42{,}86\\%$, $\\frac{4}{7} \\approx 57{,}14\\%$, $\\frac{5}{7} \\approx 71{,}43\\%$, $\\frac{6}{7} \\approx 85{,}71\\%$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Bilangan Berpangkat (Eksponen) & Aturan Menyamakan Bilangan Pokok",
    "content": "Sekarang kita beralih ke aturan hitung **bilangan berpangkat** (sering disebut **eksponen**). Mari kenali simbolnya: penulisan **$a^n$** dibaca **\"a pangkat n\"**. Huruf **$a$** disebut **bilangan pokok** (angka utama yang berada di bawah), dan huruf **$n$** yang ditulis kecil di kanan atas disebut **pangkat**. Artinya adalah angka $a$ dikalikan dengan dirinya sendiri secara berulang sebanyak $n$ kali. Contoh kalimat nyatanya: $2^3$ dibaca **\"dua pangkat tiga\"**, yang artinya $2 \\times 2 \\times 2 = 8$.\n\nDalam soal SKD, angka berpangkat sering muncul sebagai pecahan besar seperti $\\frac{5^7 \\times 25^2}{125^3}$. Mengapa aturan pangkat berlaku dan bisa dikerjakan tanpa mengalikan angka jutaan? Karena perkalian bilangan berpangkat yang bilangan pokoknya sama cukup **menjumlahkan pangkatnya**. Misalnya $5^2 \\times 5^3$ berarti $(5 \\times 5) \\times (5 \\times 5 \\times 5)$, sehingga ada 5 buah angka 5 yang dikalikan, hasilnya $5^{2+3} = 5^5$. Sebaliknya, pada pembagian, angka yang sama di atas dan di bawah saling mencoret sehingga **pangkatnya dikurangi** ($5^7 \\div 5^4 = 5^{7-4} = 5^3$). Jika ada pangkat di dalam kurung lalu dipangkatkan lagi di luar kurung seperti $(5^2)^3$, maka **pangkatnya dikalikan** ($5^{2 \\times 3} = 5^6$).\n\nBayangkan contoh sehari-hari berupa lipatan kertas atau pembelahan sel yang selalu menjadi dua kali lipat setiap tahap: tahap ke-1 ada $2^1 = 2$, tahap ke-2 ada $2^2 = 4$, tahap ke-3 ada $2^3 = 8$. Kunci utama mengerjakan soal pangkat adalah **menyamakan semua bilangan pokok terlebih dahulu** (misalnya ubah $25$ menjadi $5^2$ dan $125$ menjadi $5^3$) sebelum menggabungkan pangkatnya.",
    "keyPoints": [
      "Langkah pertama selalu samakan bilangan pokoknya (contoh: $4 = 2^2$, $8 = 2^3$, $25 = 5^2$, $125 = 5^3$).",
      "Aturan kali: $a^m \\times a^n = a^{m+n}$ (bilangan pokok sama, pangkat dijumlahkan).",
      "Aturan bagi dan pangkat ganda: $\\frac{a^m}{a^n} = a^{m-n}$ dan $(a^m)^n = a^{m \\times n}$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Bentuk Akar & Cara Menyederhanakan Akar Tak Bulat",
    "content": "Jika pangkat adalah perkalian berulang, maka **bentuk akar** adalah kebalikannya, yaitu mencari angka asal sebelum dipangkatkan. Mari kenali dua simbol akar yang wajib Anda ketahui: pertama, simbol **$\\sqrt{x}$** dibaca **\"akar kuadrat dari x\"** atau cukup **\"akar dari x\"**, artinya mencari bilangan positif yang jika dikalikan dengan dirinya sendiri menghasilkan $x$ (contoh: $\\sqrt{36} = 6$ karena $6 \\times 6 = 36$). Kedua, simbol **$\\sqrt[3]{x}$** dibaca **\"akar pangkat tiga dari x\"**, artinya mencari bilangan yang jika dikalikan sebanyak tiga kali berturut-turut menghasilkan $x$ (contoh: $\\sqrt[3]{8} = 2$ karena $2 \\times 2 \\times 2 = 8$).\n\nBagaimana jika di soal muncul angka yang tidak bulat akarnya, seperti $\\sqrt{48} + \\sqrt{75} - \\sqrt{27}$? Ingat aturan tunggal ini: **pecah angka di dalam akar menjadi perkalian dua angka, di mana salah satunya adalah bilangan kuadrat sempurna** ($4, 9, 16, 25, 36, 49, \\dots$) agar bisa ditarik keluar dari tanda akar. Mengapa? Karena secara matematis $\\sqrt{a \\times b} = \\sqrt{a} \\times \\sqrt{b}$. Jadi $\\sqrt{48}$ dipecah menjadi $\\sqrt{16 \\times 3} = \\sqrt{16} \\times \\sqrt{3} = 4\\sqrt{3}$.\n\nBayangkan contoh sehari-hari ketika Anda menjumlahkan barang sejenis: 4 buah apel ditambah 5 buah apel dikurangi 3 buah apel sama dengan 6 buah apel. Prinsip yang sama persis berlaku pada penjumlahan dan pengurangan bentuk akar: selama angka di dalam tanda akar sudah sama (misalnya sama-sama $\\sqrt{3}$), Anda cukup menjumlahkan dan mengurangkan angka di depannya saja.",
    "keyPoints": [
      "Pecah bilangan di dalam akar menggunakan bilangan kuadrat sempurna ($4, 9, 16, 25, 36, 49, \\dots$).",
      "Keluarkan akar bilangan kuadrat tersebut ke depan tanda akar, sedangkan angka sisanya tetap di dalam akar.",
      "Penjumlahan dan pengurangan akar hanya bisa dilakukan jika angka di dalam akarnya sudah sama persis: $a\\sqrt{c} + b\\sqrt{c} = (a+b)\\sqrt{c}$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Pola Bilangan Kuadrat (1²–30²) & Kubik (1³–12³)",
    "content": "Untuk mempercepat proses penarikan akar maupun perkalian angka kembar, Anda perlu akrab dengan **bilangan kuadrat** (pangkat dua, simbol **$a^2$** dibaca **\"a kuadrat\"**) dan **bilangan kubik** (pangkat tiga, simbol **$a^3$** dibaca **\"a kubik\"** atau **\"a pangkat tiga\"**). Contoh sehari-hari bilangan kuadrat adalah menghitung luas lantai berbentuk persegi berukuran $15\\text{ meter} \\times 15\\text{ meter} = 15^2 = 225\\text{ m}^2$, sedangkan contoh bilangan kubik adalah menghitung isi wadah kotak kubus berukuran $10\\text{ cm} \\times 10\\text{ cm} \\times 10\\text{ cm} = 10^3 = 1000\\text{ cm}^3$.\n\nKabar baiknya, Anda bisa menghitung cepat bilangan kuadrat yang berakhiran angka **5** (seperti $15^2, 25^2, 35^2, 45^2$) tanpa menghafal: **kalikan angka depannya dengan satu angka di atasnya, lalu tempelkan angka $25$ di belakangnya**. Contohnya, untuk $35^2$, angka depannya adalah $3$, satu angka di atasnya adalah $4$; kalikan $3 \\times 4 = 12$, lalu tempelkan $25$, hasilnya langsung **$1225$**. Aturan ini berlaku karena sifat pengelompokan puluhan dalam perkalian angka berakhiran 5 selalu menyisakan nilai satuan $5 \\times 5 = 25$.\n\nSementara untuk mengenali akar pangkat tiga (kubik) dari angka ribuan seperti $\\sqrt[3]{1331}$ atau $\\sqrt[3]{1728}$, cukup perhatikan **angka paling belakang (satuan)** dan **angka ribuan di depannya**. Untuk $1331$, angka belakangnya $1$ (pasti dari $1^3 = 1$) dan ribuannya $1$, sehingga hasilnya **$11$**. Untuk $1728$, angka belakangnya $8$ (berasal dari $2^3 = 8$) dan ribuannya $1$, sehingga hasilnya **$12$**.",
    "keyPoints": [
      "Kuadrat penting $11^2$–$20^2$: $11^2=121$, $12^2=144$, $13^2=169$, $14^2=196$, $15^2=225$, $16^2=256$, $17^2=289$, $18^2=324$, $19^2=361$, $20^2=400$.",
      "Trik kuadrat akhiran 5: kalikan angka depan ($n$) dengan $(n+1)$, lalu tulis $25$ di belakangnya (contoh: $45^2 \\rightarrow 4 \\times 5 = 20 \\rightarrow 2025$).",
      "Kubik penting: $1^3=1$, $2^3=8$, $3^3=27$, $4^3=64$, $5^3=125$, $6^3=216$, $7^3=343$, $8^3=512$, $9^3=729$, $10^3=1000$, $11^3=1331$, $12^3=1728$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Pangkat Basis 2 (2¹–2¹⁰) & Basis 3 (3¹–3⁶) dalam Persamaan",
    "content": "Dalam soal persamaan aljabar berpangkat, peserta sering diminta mencari nilai huruf yang belum diketahui (biasanya huruf **$x$** atau **$n$**), misalnya $2^{x+2} = 512$ atau $3^{2x-1} = 243$. Aturan tunggal yang berlaku pada persamaan ini adalah: **jika sisi kiri dan sisi kanan tanda sama dengan ($=$) sudah memiliki bilangan pokok yang persis sama, maka pangkat di kiri pasti sama dengan pangkat di kanan**.\n\nMengapa demikian? Karena hasil pangkat dari satu bilangan pokok positif (selain $1$) bersifat unik dan tidak pernah bertukar nilai. Dalam dunia nyata, pangkat basis 2 sangat akrab dengan ukuran penyimpanan data komputer dan telepon genggam: kita mengenal angka $64$, $128$, $256$, $512$, hingga $1024$ (1 kilobyte). Angka-angka tersebut tidak muncul sembarangan, melainkan hasil pangkat dari angka **2**, yaitu $2^6 = 64$, $2^7 = 128$, $2^8 = 256$, $2^9 = 512$, dan $2^{10} = 1024$.\n\nBegitu pula dengan keluarga pangkat basis **3** yang sangat sering muncul di soal deret maupun persamaan SKD, yaitu $3^1 = 3$, $3^2 = 9$, $3^3 = 27$, $3^4 = 81$, $3^5 = 243$, dan $3^6 = 729$. Saat melihat angka $243$ di ruas kanan persamaan $3^{2x-1} = 243$, Anda langsung mengubah $243$ menjadi $3^5$, mencoret bilangan pokok $3$ di kedua sisi, lalu menyelesaikan hitungan sederhana $2x - 1 = 5$.",
    "keyPoints": [
      "Daftar wajib basis 2: $2^1=2$, $2^2=4$, $2^3=8$, $2^4=16$, $2^5=32$, $2^6=64$, $2^7=128$, $2^8=256$, $2^9=512$, $2^{10}=1024$.",
      "Daftar wajib basis 3: $3^1=3$, $3^2=9$, $3^3=27$, $3^4=81$, $3^5=243$, $3^6=729$.",
      "Jika $a^{f(x)} = a^k$ dengan bilangan pokok $a > 1$, langsung samakan pangkatnya: $f(x) = k$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Tripel Pythagoras & Segitiga Siku-Siku Istimewa",
    "content": "Dalam soal cerita berhitung cepat, Anda sering diminta mencari jarak terpendek seseorang yang berjalan ke Utara lalu berbelok ke Timur, atau tinggi tangga yang bersandar pada dinding tegak. Lintasan tersebut membentuk **segitiga siku-siku** (segitiga yang salah satu sudutnya tegak lurus bernilai **$90^\\circ$**). Mari kenali simbol sudutnya: tanda lingkaran kecil di kanan atas angka seperti **$90^\\circ$** dibaca **\"sembilan puluh derajat\"**, yaitu satuan ukuran besar sudut.\n\nSecara aturan dasar (Teorema Pythagoras), kuadrat sisi miring (sisi terpanjang di depan sudut $90^\\circ$) sama dengan jumlah kuadrat kedua sisi tegaknya ($a^2 + b^2 = c^2$). Namun, jika Anda selalu menghitung kuadrat lalu menarik akar secara manual, waktu ujian akan terbuang. Sebagai jalan pintas, gunakan **Tripel Pythagoras** (enam pasangan tiga bilangan bulat yang selalu cocok untuk segitiga siku-siku) beserta **kelipatannya**. Misalnya, jika pasangan dasarnya adalah **$(3, 4, 5)$**, maka jika semua dikali $3$ menjadi **$(9, 12, 15)$**, atau dikali $5$ menjadi **$(15, 20, 25)$**, pasangannya tetap berlaku.\n\nSelain tripel bilangan bulat, ada satu segitiga istimewa yang sangat sering dipakai untuk menghitung panjang garis diagonal lapangan atau taman berbentuk persegi, yaitu segitiga dengan sudut **$45^\\circ - 45^\\circ - 90^\\circ$**. Jika panjang sisi persegi adalah $s$, maka panjang diagonalnya langsung **$s\\sqrt{2}$** tanpa perlu menghitung rumus Pythagoras lagi.",
    "keyPoints": [
      "Enam Tripel Pythagoras wajib: $(3, 4, 5)$, $(5, 12, 13)$, $(7, 24, 25)$, $(8, 15, 17)$, $(9, 40, 41)$, dan $(20, 21, 29)$.",
      "Seluruh kelipatan dari tripel dasar (misalnya $2\\times$, $3\\times$, $4\\times$) tetap merupakan segitiga siku-siku yang sah.",
      "Diagonal persegi bersisi $s$ (segitiga siku-siku sama kaki sudut $45^\\circ$) selalu bernilai $s\\sqrt{2}$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Pola Persamaan Aljabar Kuadrat — Selisih Kuadrat, Kuadrat Jumlah & Kuadrat Selisih",
    "content": "Sekarang kita masuk ke inti aljabar berhitung cepat. Dalam aljabar, huruf seperti **$a$**, **$b$**, **$p$**, atau **$q$** dipakai sebagai wadah pengganti angka agar satu aturan hitung bisa dipakai untuk angka berapa pun. Perhatikan simbol tanda kurung pada **$(a + b)^2$**: penulisan ini dibaca **\"kuadrat dari hasil penjumlahan a dan b\"**, yang berarti $(a + b) \\times (a + b)$. Ini berbeda jauh dengan $a^2 + b^2$ karena ada suku tengah berupa $2ab$.\n\nAda tiga pola kuadrat aljabar yang selalu bernilai sama (sering disebut **identitas aljabar**):\n1) **Selisih Kuadrat**: $a^2 - b^2 = (a + b)(a - b)$. Aturan ini adalah penyelamat terbesar di soal SKD. Saat melihat soal $\\frac{64^2 - 36^2}{64 - 36}$, Anda dilarang keras mengkuadratkan $64$ dan $36$. Ubah pembilangnya menjadi $(64 + 36)(64 - 36)$, lalu coret $(64 - 36)$ dengan angka di bawahnya sehingga tersisa $64 + 36 = \\mathbf{100}$.\n2) **Kuadrat Jumlah**: $(a + b)^2 = a^2 + 2ab + b^2$. Pola ini berguna saat soal memberikan nilai $(p + q)$ dan hasil kali $pq$, lalu menanyakan nilai $p^2 + q^2$.\n3) **Kuadrat Selisih**: $(a - b)^2 = a^2 - 2ab + b^2$. Dalam kehidupan sehari-hari atau hitungan cepat, pola ini membuat kita bisa menghitung $98^2$ dengan cara memecahnya menjadi $(100 - 2)^2 = 100^2 - 2(100)(2) + 2^2 = 10.000 - 400 + 4 = \\mathbf{9604}$.",
    "keyPoints": [
      "Selisih kuadrat: $a^2 - b^2 = (a + b)(a - b)$. Khusus dua angka berurutan, $(n+1)^2 - n^2$ langsung sama dengan $(n+1) + n$.",
      "Kuadrat jumlah: $(a + b)^2 = a^2 + 2ab + b^2$, sehingga $a^2 + b^2 = (a + b)^2 - 2ab$.",
      "Kuadrat selisih: $(a - b)^2 = a^2 - 2ab + b^2$, sangat efektif untuk menghitung kuadrat angka dekat $100$ atau $1000$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Pola Aljabar Lanjutan (Kubik & Hubungan 4ab) serta Soal Gabungan Multi-Konsep",
    "content": "Pada soal SKD tingkat lanjut atau soal penalaran tingkat tinggi (sering disebut **HOTS**, yaitu soal yang menuntut penggabungan beberapa langkah konsep sekaligus), pola kuadrat berkembang menjadi **pola pangkat tiga (kubik)** dan **desimal berulang**. Mari kenali simbol baru terlebih dahulu: penulisan **$0{,}\\overline{36}$** (memiliki garis mendatar di atas angka $36$, sama dengan $0{,}363636\\dots$) dibaca **\"nol koma tiga enam berulang terus-menerus\"**. Aturannya, setiap desimal berulang yang dimulai tepat di belakang koma dapat langsung diubah menjadi pecahan dengan penyebut angka **9** sebanyak angka yang berulang: 1 angka berulang per **$9$**, 2 angka berulang per **$99$** (jadi $0{,}\\overline{36} = \\frac{36}{99} = \\frac{4}{11}$).\n\nUntuk pola aljabar lanjutan, kenali tiga bentuk wajib berikut:\n1) **Kubik Jumlah**: $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$. Jika di soal muncul pecahan $\\frac{a^3 + b^3}{a^2 - ab + b^2}$, Anda tidak perlu menghitung pangkat tiga karena hasil pembagiannya langsung **$a + b$**.\n2) **Kubik Selisih**: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$. Jika muncul $\\frac{a^3 - b^3}{a - b}$, hasilnya langsung **$a^2 + ab + b^2$**.\n3) **Hubungan $(a + b)$ dengan $(a - b)$**: jika kita kurangkan kuadrat jumlah dengan kuadrat selisih, diperoleh rumus **$(a + b)^2 - (a - b)^2 = 4ab$**, yang memudahkan kita mencari nilai $ab$ tanpa perlu mencari nilai $a$ dan $b$ satu per satu.\n\nSaat menghadapi soal gabungan yang terlihat panjang, tetap tenang dan pecah per bagian: selesaikan pecahan/desimal berulangnya lebih dulu, lalu terapkan pola kuadrat atau kubiknya.",
    "keyPoints": [
      "Desimal berulang dua digit di belakang koma: $0{,}\\overline{ab} = \\frac{ab}{99}$ (contoh: $0{,}\\overline{36} = \\frac{36}{99} = \\frac{4}{11}$).",
      "Kubik jumlah dan selisih: $\\frac{a^3 + b^3}{a^2 - ab + b^2} = a + b$ dan $\\frac{a^3 - b^3}{a - b} = a^2 + ab + b^2$.",
      "Hubungan penjumlahan dan pengurangan: $4ab = (a + b)^2 - (a - b)^2$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Jebakan Klasik Peserta SKD & Protokol Langkah Cepat 10 Detik",
    "content": "Meskipun sudah hafal rumus, banyak peserta tetap kehilangan poin karena terjebak pada kesalahan hitung kecil yang memang sengaja dipasang pembuat soal. Jebakan pertama dan paling sering terjadi adalah **mengabaikan tanda kurung dan suku tengah pada kuadrat maupun akar**. Banyak peserta mengira $(a + b)^2$ sama dengan $a^2 + b^2$, atau mengira $\\sqrt{13^2 - 12^2}$ sama dengan $13 - 12 = 1$. Padahal, tanda akar mengikat seluruh operasi di dalamnya: Anda wajib menyelesaikan $13^2 - 12^2 = 25$ terlebih dahulu sebelum menarik akarnya menjadi $\\sqrt{25} = 5$.\n\nJebakan kedua adalah **tertukar pasangan persen mirip** seperti mengira $9{,}09\\%$ adalah $\\frac{1}{9}$ (padahal $\\frac{1}{11}$) dan $11{,}11\\%$ adalah $\\frac{1}{11}$ (padahal $\\frac{1}{9}$), serta salah menghitung $\\frac{1}{6} \\approx 16{,}67\\%$ dengan $\\frac{1}{16} = 6{,}25\\%$. Jebakan ketiga adalah **terjebak menghitung kasar** ketika melihat angka berulang atau kuadrat selisih angka besar, padahal waktunya hanya 50 detik per soal.\n\nAgar aman dan cepat, biasakan **Protokol Langkah Cepat 10 Detik** setiap membaca soal numerik: (1) **Pindai bentuk angka**—apakah ada persen istimewa, pangkat dengan bilangan pokok sama, atau pola $a^2 - b^2$; (2) **Ubah ke bentuk paling mudah**—tukar persen ke pecahan, samakan basis pangkat, atau faktorkan selisih kuadrat; (3) **Coret pembilang dan penyebut** atau angka sejenis; (4) **Periksa kembali tanda tambah/kurang** dan cek angka satuannya sebelum memilih opsi jawaban.",
    "keyPoints": [
      "Jebakan fatal 1: $\\sqrt{a^2 - b^2} \\neq a - b$ dan $(a + b)^2 \\neq a^2 + b^2$ (selalu selesaikan operasi di dalam tanda akar atau kurung lebih dulu).",
      "Jebakan fatal 2: Jangan tertukar $\\frac{1}{9} \\approx 11{,}11\\%$ dengan $\\frac{1}{11} \\approx 9{,}09\\%$, serta $\\frac{1}{6} \\approx 16{,}67\\%$ dengan $\\frac{1}{16} = 6{,}25\\%$.",
      "Protokol 10 Detik: Pindai pola angka $\\rightarrow$ Ubah ke pecahan/basis/faktor aljabar $\\rightarrow$ Coret yang sama $\\rightarrow$ Cek satuan akhir."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 13: Peta Rangkuman Cepat Berhitung & Aljabar SKD",
    "headers": [
      "Kategori Pola",
      "Bentuk yang Muncul di Soal",
      "Ubah Seketika Menjadi",
      "Contoh Penerapan Cepat"
    ],
    "rows": [
      [
        "Pecahan Unit Dasar",
        "$50\\%$, $33{,}33\\%$, $25\\%$, $20\\%$, $16{,}67\\%$, $12{,}5\\%$",
        "$\\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\frac{1}{5}, \\frac{1}{6}, \\frac{1}{8}$",
        "$12{,}5\\% \\times 640 = \\frac{1}{8} \\times 640 = 80$"
      ],
      [
        "Pecahan Kembar & Kecil",
        "$11{,}11\\%$, $9{,}09\\%$, $8{,}33\\%$, $6{,}25\\%$, $5\\%$, $4\\%$",
        "$\\frac{1}{9}, \\frac{1}{11}, \\frac{1}{12}, \\frac{1}{16}, \\frac{1}{20}, \\frac{1}{25}$",
        "$8{,}33\\% \\times 720 = \\frac{1}{12} \\times 720 = 60$"
      ],
      [
        "Siklus Per-7 & Kelipatan",
        "$14{,}28\\%, 28{,}57\\%, 42{,}86\\%, 37{,}5\\%, 83{,}33\\%$",
        "$\\frac{1}{7}, \\frac{2}{7}, \\frac{3}{7}, \\frac{3}{8}, \\frac{5}{6}$",
        "$37{,}5\\% \\times 240 = \\frac{3}{8} \\times 240 = 90$"
      ],
      [
        "Desimal Berulang",
        "$0{,}\\overline{a}$ atau $0{,}\\overline{ab}$ (misal $0{,}3636\\dots$)",
        "$\\frac{a}{9}$ atau $\\frac{ab}{99}$",
        "$0{,}\\overline{36} \\times 121 = \\frac{4}{11} \\times 121 = 44$"
      ],
      [
        "Bilangan Berpangkat",
        "$a^m \\times a^n$, $\\frac{a^m}{a^n}$, $(a^m)^n$",
        "$a^{m+n}$, $a^{m-n}$, $a^{m \\times n}$",
        "$\\frac{5^7 \\times 25^2}{125^3} = \\frac{5^{11}}{5^9} = 5^2 = 25$"
      ],
      [
        "Bentuk Akar & Kubik",
        "$\\sqrt{k \\times c}$ atau $\\sqrt[3]{n^3}$",
        "$\\sqrt{k} \\cdot \\sqrt{c}$ dan cek digit belakang kubik",
        "$\\sqrt{48} = \\sqrt{16 \\times 3} = 4\\sqrt{3}$"
      ],
      [
        "Kuadrat Akhiran 5",
        "$15^2, 25^2, 35^2, 45^2, \\dots$",
        "$(n \\times (n+1))$ diikuti angka $25$",
        "$45^2 \\rightarrow (4 \\times 5)25 = 2025$"
      ],
      [
        "Tripel Pythagoras",
        "$(3,4,5), (5,12,13), (7,24,25), (8,15,17)$",
        "Gunakan langsung atau kelipatannya",
        "Sisi $9$ dan $12$ ($3\\times$ tripel $3$-$4$-$5$) $\\rightarrow 15$"
      ],
      [
        "Identitas Kuadrat",
        "$a^2 - b^2$ dan $(a \\pm b)^2$",
        "$(a+b)(a-b)$ dan $a^2 \\pm 2ab + b^2$",
        "$31^2 - 30^2 = 31 + 30 = 61$"
      ],
      [
        "Identitas Kubik & 4ab",
        "$a^3 \\pm b^3$ dan $(a+b)^2 - (a-b)^2$",
        "$(a \\pm b)(a^2 \\mp ab + b^2)$ dan $4ab$",
        "$\\frac{7^3+3^3}{7^2-21+3^2} = 7 + 3 = 10$"
      ]
    ]
  }
],
  microDrills: [
    {
      id: 'TIU-N01-MD-01',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Konversi Pecahan ke Persen',
      stem: 'Nilai $\\frac{5}{8}$ jika dikonversikan ke bentuk persentase adalah ....',
      options: [
        {
          key: 'A',
          text: '$57{,}5\\%$',
          optionAnalysis:
            'Salah. Hasil dari $\\frac{5}{8} \\times 100 = 62{,}5\\%$, bukan $57{,}5\\%$.',
        },
        {
          key: 'B',
          text: '$60\\%$',
          optionAnalysis:
            'Salah. $60\\% = \\frac{3}{5}$, bukan $\\frac{5}{8}$.',
        },
        {
          key: 'C',
          text: '$62{,}5\\%$',
          optionAnalysis:
            'Benar. $\\frac{1}{8} = 12{,}5\\%$, sehingga $\\frac{5}{8} = 5 \\times 12{,}5\\% = 62{,}5\\%$.',
        },
        {
          key: 'D',
          text: '$65\\%$',
          optionAnalysis:
            'Salah. Mendekati tetapi meleset $2{,}5\\%$ dari jawaban yang benar.',
        },
        {
          key: 'E',
          text: '$67{,}5\\%$',
          optionAnalysis:
            'Salah. Merupakan nilai $\\frac{27}{40}$, bukan $\\frac{5}{8}$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Konversi pecahan ke persen dilakukan dengan mengalikan dengan $100$:\n$$\\frac{5}{8} \\times 100 = \\frac{500}{8} = 62{,}5\\%$$\nAlternatif menggunakan hafalan pecahan istimewa:\n$$\\frac{1}{8} = 12{,}5\\% \\Rightarrow \\frac{5}{8} = 5 \\times 12{,}5\\% = 62{,}5\\%$$',
        fastTrick:
          'Hafal $\\frac{1}{8} = 12{,}5\\%$, lalu kalikan dengan pembilangnya: $5 \\times 12{,}5 = 62{,}5$.',
      },
    },
    {
      id: 'TIU-N01-MD-02',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Hukum Eksponen Dasar',
      stem: 'Nilai dari $\\frac{2^8 \\times 3^3}{2^5 \\times 3^2}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$8$',
          optionAnalysis:
            'Salah. Hanya menghitung $2^3 = 8$ dan melupakan faktor $3$.',
        },
        {
          key: 'B',
          text: '$16$',
          optionAnalysis:
            'Salah. Menghitung $2^4 = 16$ karena salah mengurangi eksponen.',
        },
        {
          key: 'C',
          text: '$24$',
          optionAnalysis:
            'Benar. $\\frac{2^8 \\times 3^3}{2^5 \\times 3^2} = 2^{8-5} \\times 3^{3-2} = 2^3 \\times 3^1 = 8 \\times 3 = 24$.',
        },
        {
          key: 'D',
          text: '$27$',
          optionAnalysis:
            'Salah. Hanya menghitung $3^3 = 27$ dan melupakan faktor $2$.',
        },
        {
          key: 'E',
          text: '$32$',
          optionAnalysis:
            'Salah. Menghitung $2^5 = 32$, salah menentukan eksponen akhir.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Terapkan hukum pembagian eksponen pada setiap basis secara terpisah:\n$$\\frac{2^8 \\times 3^3}{2^5 \\times 3^2} = \\frac{2^8}{2^5} \\times \\frac{3^3}{3^2} = 2^{8-5} \\times 3^{3-2} = 2^3 \\times 3^1 = 8 \\times 3 = 24$$',
        fastTrick:
          'Kurangi eksponen setiap basis: $2: 8-5=3$, $3: 3-2=1$. Hasilnya $2^3 \\times 3 = 8 \\times 3 = 24$.',
      },
    },
    {
      id: 'TIU-N01-MD-03',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Identitas Selisih Kuadrat',
      stem: 'Nilai $43 \\times 37$ paling cepat dihitung menggunakan identitas aljabar mana?',
      options: [
        {
          key: 'A',
          text: '$(a+b)^2 = a^2 + 2ab + b^2$, hasilnya $1.591$',
          optionAnalysis:
            'Salah. Identitasnya tidak tepat dan hasilnya pun salah.',
        },
        {
          key: 'B',
          text: '$a^2 - b^2 = (a+b)(a-b)$, hasilnya $1.591$',
          optionAnalysis:
            'Benar. $43 \\times 37 = (40 + 3)(40 - 3) = 40^2 - 3^2 = 1600 - 9 = 1591$.',
        },
        {
          key: 'C',
          text: '$a^2 - b^2 = (a+b)(a-b)$, hasilnya $1.600$',
          optionAnalysis:
            'Salah. Identitas tepat tetapi lupa mengurangi $3^2 = 9$.',
        },
        {
          key: 'D',
          text: '$(a-b)^2 = a^2 - 2ab + b^2$, hasilnya $1.600$',
          optionAnalysis:
            'Salah. Identitas tidak sesuai dengan bentuk $43 \\times 37$.',
        },
        {
          key: 'E',
          text: '$a^3 - b^3 = (a-b)(a^2+ab+b^2)$, hasilnya $1.591$',
          optionAnalysis:
            'Salah. Menggunakan identitas kubik padahal soal berbentuk perkalian dua bilangan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Kenali pola: $43 = 40 + 3$ dan $37 = 40 - 3$. Ini adalah bentuk $(a+b)(a-b) = a^2 - b^2$ dengan $a = 40$ dan $b = 3$:\n$$43 \\times 37 = (40 + 3)(40 - 3) = 40^2 - 3^2 = 1600 - 9 = 1591$$',
        fastTrick:
          'Dua angka yang berjumlah sama ($43 + 37 = 80$, tengahnya $40$) → langsung pakai selisih kuadrat: $40^2 - 3^2 = 1591$.',
      },
    },
    {
      id: 'TIU-N01-MD-04',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Rasionalisasi Penyebut Akar',
      stem: 'Nilai dari $\\frac{6}{\\sqrt{3}}$ setelah dirasionalisasi adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\sqrt{3}$',
          optionAnalysis:
            'Salah. $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$, bukan $\\sqrt{3}$.',
        },
        {
          key: 'B',
          text: '$2\\sqrt{3}$',
          optionAnalysis:
            'Benar. Kalikan dengan $\\frac{\\sqrt{3}}{\\sqrt{3}}$: $\\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$.',
        },
        {
          key: 'C',
          text: '$3\\sqrt{2}$',
          optionAnalysis:
            'Salah. Nilai ini tidak terkait dengan $\\frac{6}{\\sqrt{3}}$.',
        },
        {
          key: 'D',
          text: '$6\\sqrt{3}$',
          optionAnalysis:
            'Salah. Lupa membagi pembilang dengan penyebut yang sudah dikalikan ($6\\sqrt{3} \\div 3$).',
        },
        {
          key: 'E',
          text: '$\\frac{6}{3}\\sqrt{3}$',
          optionAnalysis:
            'Salah. Meskipun $\\frac{6}{3} = 2$, cara penulisan ini membingungkan dan format $2\\sqrt{3}$ adalah bentuk sederhananya.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Untuk merasionalisasi penyebut yang berbentuk akar tunggal $\\sqrt{a}$, kalikan pembilang dan penyebut dengan $\\sqrt{a}$:\n$$\\frac{6}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{(\\sqrt{3})^2} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$$',
        fastTrick:
          'Karena $6 = \\sqrt{3} \\times 2\\sqrt{3} = 2 \\times 3 = 6$, langsung tulis $\\frac{6}{\\sqrt{3}} = \\frac{6}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}} = 2\\sqrt{3}$.',
      },
    },
    {
      id: 'TIU-N01-MD-05',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Operasi Persen Bertingkat',
      stem: 'Harga sebuah barang dinaikkan $20\\%$, kemudian diturunkan $20\\%$. Harga akhirnya dibandingkan harga semula adalah ....',
      options: [
        {
          key: 'A',
          text: 'Sama, $100\\%$ dari harga semula',
          optionAnalysis:
            'Salah. Naik $20\\%$ lalu turun $20\\%$ tidak saling meniadakan karena basis perhitungannya berbeda.',
        },
        {
          key: 'B',
          text: 'Naik $4\\%$ dari harga semula',
          optionAnalysis:
            'Salah. Harga akhir justru di bawah harga semula.',
        },
        {
          key: 'C',
          text: 'Turun $4\\%$ dari harga semula',
          optionAnalysis:
            'Benar. $(1 + 0{,}2)(1 - 0{,}2) = 1 - 0{,}04 = 0{,}96$, artinya turun $4\\%$.',
        },
        {
          key: 'D',
          text: 'Turun $2\\%$ dari harga semula',
          optionAnalysis:
            'Salah. Menggunakan rata-rata aritmetika persen alih-alih perkalian faktor.',
        },
        {
          key: 'E',
          text: 'Naik $40\\%$ dari harga semula',
          optionAnalysis:
            'Salah. Menjumlahkan kedua persen tanpa memperhatikan arah naik/turun.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misal harga awal $= H$.\n- Setelah naik $20\\%$: harga baru $= H \\times 1{,}2 = 1{,}2H$\n- Setelah turun $20\\%$ dari harga baru: $= 1{,}2H \\times 0{,}8 = 0{,}96H$\n\nHarga akhir $= 0{,}96H$, yang berarti turun $4\\%$ dari harga semula.\n\nCatatan: $(1{,}2)(0{,}8) = (1 + 0{,}2)(1 - 0{,}2) = 1 - 0{,}04 = 0{,}96$ menggunakan identitas selisih kuadrat $a^2 - b^2$.',
        fastTrick:
          'Gunakan identitas $(1 + r)(1 - r) = 1 - r^2$. Dengan $r = 0{,}2$: $1 - (0{,}2)^2 = 1 - 0{,}04 = 0{,}96$ → turun $4\\%$.',
        trapWarning:
          'Jebakan klasik SKD: naik $x\\%$ lalu turun $x\\%$ selalu menghasilkan penurunan $x^2\\%$, BUKAN kembali ke harga semula!',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N01-HOTS-01',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penyederhanaan Pecahan Bertingkat',
      stem: 'Nilai dari $\\dfrac{1}{1 - \\dfrac{1}{1 - \\dfrac{1}{3}}}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\frac{3}{2}$',
          optionAnalysis:
            'Benar. Hitung dari dalam: $1 - \\frac{1}{3} = \\frac{2}{3}$, lalu $\\frac{1}{\\frac{2}{3}} = \\frac{3}{2}$, lalu $1 - \\frac{3}{2} = -\\frac{1}{2}$, lalu $\\frac{1}{-\\frac{1}{2}} = -2$. Tunggu, mari kita hitung ulang dengan teliti.',
          },
        {
          key: 'B',
          text: '$-2$',
          optionAnalysis:
            'Benar. Dari dalam keluar: $1 - \\frac{1}{3} = \\frac{2}{3}$; $\\frac{1}{\\frac{2}{3}} = \\frac{3}{2}$; $1 - \\frac{3}{2} = -\\frac{1}{2}$; $\\frac{1}{-\\frac{1}{2}} = -2$.',
        },
        {
          key: 'C',
          text: '$2$',
          optionAnalysis:
            'Salah. Mengabaikan tanda negatif pada langkah $1 - \\frac{3}{2} = -\\frac{1}{2}$.',
        },
        {
          key: 'D',
          text: '$\\frac{1}{2}$',
          optionAnalysis:
            'Salah. Merupakan nilai $\\left|1 - \\frac{3}{2}\\right|$, lupa membaliknya.',
        },
        {
          key: 'E',
          text: '$\\frac{2}{3}$',
          optionAnalysis:
            'Salah. Merupakan nilai lapisan pertama ($1 - \\frac{1}{3}$), berhenti terlalu awal.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pecahan bertingkat diselesaikan **dari dalam ke luar**:\n$$\\text{Lapisan 1 (terdalam): } 1 - \\frac{1}{3} = \\frac{3 - 1}{3} = \\frac{2}{3}$$\n$$\\text{Lapisan 2: } \\frac{1}{\\frac{2}{3}} = \\frac{3}{2}$$\n$$\\text{Lapisan 3: } 1 - \\frac{3}{2} = \\frac{2 - 3}{2} = -\\frac{1}{2}$$\n$$\\text{Lapisan 4 (terluar): } \\frac{1}{-\\frac{1}{2}} = -2$$',
        fastTrick:
          'Beri label setiap lapisan dari bawah ke atas. Hitungan bertahap: $\\frac{2}{3} \\to \\frac{3}{2} \\to -\\frac{1}{2} \\to -2$.',
        trapWarning:
          'Jangan hitung dari luar ke dalam! Harus selalu mulai dari ekspresi terdalam (paling dalam).',
      },
    },
    {
      id: 'TIU-N01-HOTS-02',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Eksponen Pecahan & Konversi Akar',
      stem: 'Bentuk sederhana dari $\\left(\\dfrac{27}{8}\\right)^{-2/3}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\frac{4}{9}$',
          optionAnalysis:
            'Benar. $\\left(\\frac{27}{8}\\right)^{-2/3} = \\left(\\frac{8}{27}\\right)^{2/3} = \\frac{8^{2/3}}{27^{2/3}} = \\frac{(2^3)^{2/3}}{(3^3)^{2/3}} = \\frac{2^2}{3^2} = \\frac{4}{9}$.',
        },
        {
          key: 'B',
          text: '$\\frac{9}{4}$',
          optionAnalysis:
            'Salah. Merupakan kebalikan dari jawaban benar; lupa membalik pecahan karena eksponen negatif.',
        },
        {
          key: 'C',
          text: '$\\frac{2}{3}$',
          optionAnalysis:
            'Salah. Hanya menerapkan eksponen $\\frac{1}{3}$ (akar kubik) tanpa mengkuadratkan.',
        },
        {
          key: 'D',
          text: '$\\frac{3}{2}$',
          optionAnalysis:
            'Salah. Membalik pecahan tetapi tidak mengkuadratkan hasilnya.',
        },
        {
          key: 'E',
          text: '$\\frac{4}{27}$',
          optionAnalysis:
            'Salah. Menghitung $2^2 / 27$ karena salah memproses akar kubik penyebut.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Langkah-langkah:\n1. Eksponen negatif → balik pecahan: $\\left(\\frac{27}{8}\\right)^{-2/3} = \\left(\\frac{8}{27}\\right)^{2/3}$\n2. Eksponen $\\frac{2}{3}$ berarti akar kubik dulu, lalu dikuadratkan (atau sebaliknya):\n$$\\left(\\frac{8}{27}\\right)^{2/3} = \\left(\\frac{\\sqrt[3]{8}}{\\sqrt[3]{27}}\\right)^2 = \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9}$$',
        fastTrick:
          'Kenali $27 = 3^3$ dan $8 = 2^3$. Eksponen $^{-2/3}$ langsung: balik → $\\frac{8}{27}$, akar kubik → $\\frac{2}{3}$, kuadrat → $\\frac{4}{9}$.',
        trapWarning:
          'Urutan operasi untuk $a^{p/q}$: **akar ke-$q$ terlebih dahulu, baru pangkat ke-$p$** (lebih mudah untuk bilangan besar).',
      },
    },
    {
      id: 'TIU-N01-HOTS-03',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Identitas Aljabar — Mencari a²+b² dari a+b dan ab',
      stem: 'Diketahui $a + b = 7$ dan $ab = 10$. Nilai $a^2 + b^2$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$29$',
          optionAnalysis:
            'Benar. $a^2 + b^2 = (a+b)^2 - 2ab = 7^2 - 2(10) = 49 - 20 = 29$.',
        },
        {
          key: 'B',
          text: '$39$',
          optionAnalysis:
            'Salah. Menghitung $(a+b)^2 - ab = 49 - 10 = 39$, lupa faktor $2$ di depan $ab$.',
        },
        {
          key: 'C',
          text: '$49$',
          optionAnalysis:
            'Salah. Hanya menghitung $(a+b)^2 = 49$ tanpa mengurangi $2ab$.',
        },
        {
          key: 'D',
          text: '$79$',
          optionAnalysis:
            'Salah. Menjumlahkan $(a+b)^2 + 2ab = 49 + 20 = 69$, operasi yang salah.',
        },
        {
          key: 'E',
          text: '$9$',
          optionAnalysis:
            'Salah. Menghitung $(a-b)^2 = (a+b)^2 - 4ab = 49 - 40 = 9$ yang merupakan nilai $(a-b)^2$, bukan $a^2+b^2$.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Gunakan ekspansi kuadrat jumlah:\n$$(a + b)^2 = a^2 + 2ab + b^2$$\nMaka:\n$$a^2 + b^2 = (a + b)^2 - 2ab = 7^2 - 2 \\times 10 = 49 - 20 = 29$$',
        fastTrick:
          'Rumus jembatan: $a^2 + b^2 = (a+b)^2 - 2ab$. Substitusi langsung: $49 - 20 = 29$.',
        trapWarning:
          'Perhatikan faktor $2$! Kesalahan tersering adalah mengurangi $ab$ saja ($49 - 10 = 39$) tanpa faktor $2$.',
      },
    },
    {
      id: 'TIU-N01-HOTS-04',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perkalian Cepat Angka Dekat Ratusan',
      stem: 'Nilai $102 \\times 98$ paling efisien dihitung dengan ....',
      options: [
        {
          key: 'A',
          text: '$9.996$, menggunakan $(100+2)(100-2) = 10000 - 4$',
          optionAnalysis:
            'Benar. Identitas selisih kuadrat: $(100+2)(100-2) = 100^2 - 2^2 = 10000 - 4 = 9996$.',
        },
        {
          key: 'B',
          text: '$10.000$, menggunakan rata-rata dua angka dikuadratkan',
          optionAnalysis:
            'Salah. Rata-rata dikuadratkan memberikan $100^2 = 10000$, tetapi itu bukan $102 \\times 98$.',
        },
        {
          key: 'C',
          text: '$9.998$, menggunakan $(100+2)(100-2) = 10000 - 2$',
          optionAnalysis:
            'Salah. Mengurangi $2$ bukan $2^2 = 4$.',
        },
        {
          key: 'D',
          text: '$10.004$, menggunakan $100^2 + 2^2$',
          optionAnalysis:
            'Salah. $(a+b)^2 \\ne a^2 + b^2$; ini bukan kuadrat jumlah.',
        },
        {
          key: 'E',
          text: '$9.800$, menggunakan $98 \\times 100$',
          optionAnalysis:
            'Salah. Menghilangkan faktor $102$.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Kenali polanya: $102 = 100 + 2$ dan $98 = 100 - 2$. Gunakan identitas selisih kuadrat:\n$$102 \\times 98 = (100 + 2)(100 - 2) = 100^2 - 2^2 = 10000 - 4 = 9996$$',
        fastTrick:
          'Dua angka yang berjarak sama dari bilangan bulat ($100 \\pm 2$) → langsung kurangi kuadrat selisihnya: $100^2 - 2^2 = 9996$.',
      },
    },
    {
      id: 'TIU-N01-HOTS-05',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perbandingan Pecahan Tanpa Konversi Desimal',
      stem: 'Urutkan pecahan $\\frac{5}{7}$, $\\frac{7}{10}$, dan $\\frac{11}{15}$ dari yang terkecil ke terbesar menggunakan perkalian silang!',
      options: [
        {
          key: 'A',
          text: '$\\frac{7}{10} < \\frac{5}{7} < \\frac{11}{15}$',
          optionAnalysis:
            'Benar. $\\frac{7}{10} = 0{,}700$; $\\frac{5}{7} \\approx 0{,}714$; $\\frac{11}{15} \\approx 0{,}733$. Urutan: $\\frac{7}{10} < \\frac{5}{7} < \\frac{11}{15}$.',
        },
        {
          key: 'B',
          text: '$\\frac{5}{7} < \\frac{7}{10} < \\frac{11}{15}$',
          optionAnalysis:
            'Salah. $\\frac{5}{7} > \\frac{7}{10}$ karena $5 \\times 10 = 50 > 7 \\times 7 = 49$.',
        },
        {
          key: 'C',
          text: '$\\frac{5}{7} < \\frac{11}{15} < \\frac{7}{10}$',
          optionAnalysis:
            'Salah. Urutan dua pecahan terakhir terbalik.',
        },
        {
          key: 'D',
          text: '$\\frac{11}{15} < \\frac{5}{7} < \\frac{7}{10}$',
          optionAnalysis:
            'Salah. $\\frac{11}{15}$ adalah yang terbesar, bukan terkecil.',
        },
        {
          key: 'E',
          text: '$\\frac{7}{10} < \\frac{11}{15} < \\frac{5}{7}$',
          optionAnalysis:
            'Salah. $\\frac{5}{7}$ adalah yang terkecil kedua, bukan terbesar.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Bandingkan pasangan pecahan menggunakan perkalian silang tanpa mencari desimal:\n- **$\\frac{5}{7}$ vs $\\frac{7}{10}$:** $5 \\times 10 = 50$ vs $7 \\times 7 = 49$. Karena $50 > 49$, maka $\\frac{5}{7} > \\frac{7}{10}$.\n- **$\\frac{5}{7}$ vs $\\frac{11}{15}$:** $5 \\times 15 = 75$ vs $7 \\times 11 = 77$. Karena $75 < 77$, maka $\\frac{5}{7} < \\frac{11}{15}$.\n- **Kesimpulan:** $\\frac{7}{10} < \\frac{5}{7} < \\frac{11}{15}$.',
        fastTrick:
          'Kalikan silang: pembilang kiri × penyebut kanan versus penyebut kiri × pembilang kanan. Pecahan dengan hasil kali lebih besar adalah yang lebih besar.',
        trapWarning:
          'Jangan mencari desimal! $\\frac{5}{7} = 0{,}71428...$, $\\frac{7}{10} = 0{,}700$, $\\frac{11}{15} = 0{,}7333...$. Perkalian silang lebih cepat dan bebas kesalahan pembulatan.',
      },
    },
    {
      id: 'TIU-N01-HOTS-06',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Manipulasi Eksponen Basis Berbeda',
      stem: 'Jika $2^x = 3$, maka nilai $8^x$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$9$',
          optionAnalysis:
            'Salah. $9 = 3^2 = (2^x)^2 = 2^{2x}$, bukan $8^x = 2^{3x}$.',
        },
        {
          key: 'B',
          text: '$27$',
          optionAnalysis:
            'Benar. $8^x = (2^3)^x = 2^{3x} = (2^x)^3 = 3^3 = 27$.',
        },
        {
          key: 'C',
          text: '$24$',
          optionAnalysis:
            'Salah. Menghitung $8 \\times 3 = 24$, tidak menggunakan hukum eksponen.',
        },
        {
          key: 'D',
          text: '$3^8$',
          optionAnalysis:
            'Salah. $8^x \\ne 3^8$; menukar posisi $x$ dan $8$.',
        },
        {
          key: 'E',
          text: '$6$',
          optionAnalysis:
            'Salah. Menghitung $8 - 2 = 6$ tanpa dasar matematis.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Konversi basis $8$ ke basis $2$: $8 = 2^3$.\n$$8^x = (2^3)^x = 2^{3x} = (2^x)^3$$\nSubstitusi $2^x = 3$:\n$$(2^x)^3 = 3^3 = 27$$',
        fastTrick:
          'Ubah $8$ menjadi pangkat $2$: $8 = 2^3$. Maka $8^x = (2^3)^x = (2^x)^3 = 3^3 = 27$.',
        trapWarning:
          'Kunci: konversi basis berbeda ke basis yang sama terlebih dahulu sebelum mensubstitusi nilai.',
      },
    },
    {
      id: 'TIU-N01-HOTS-07',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penyederhanaan Akar Bertingkat',
      stem: 'Nilai dari $\\sqrt{7 + 4\\sqrt{3}}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$2 + \\sqrt{3}$',
          optionAnalysis:
            'Benar. $(2 + \\sqrt{3})^2 = 4 + 4\\sqrt{3} + 3 = 7 + 4\\sqrt{3}$, sehingga $\\sqrt{7 + 4\\sqrt{3}} = 2 + \\sqrt{3}$.',
        },
        {
          key: 'B',
          text: '$1 + 2\\sqrt{3}$',
          optionAnalysis:
            'Salah. $(1 + 2\\sqrt{3})^2 = 1 + 4\\sqrt{3} + 12 = 13 + 4\\sqrt{3} \\ne 7 + 4\\sqrt{3}$.',
        },
        {
          key: 'C',
          text: '$\\sqrt{4} + \\sqrt{3}$',
          optionAnalysis:
            'Benar, karena $\\sqrt{4} = 2$, ini sama dengan opsi A: $2 + \\sqrt{3}$. Namun bentuk yang lebih sederhana adalah $2 + \\sqrt{3}$.',
        },
        {
          key: 'D',
          text: '$3 + \\sqrt{3}$',
          optionAnalysis:
            'Salah. $(3 + \\sqrt{3})^2 = 9 + 6\\sqrt{3} + 3 = 12 + 6\\sqrt{3} \\ne 7 + 4\\sqrt{3}$.',
        },
        {
          key: 'E',
          text: '$2\\sqrt{3} + 1$',
          optionAnalysis:
            'Salah. Sama dengan opsi B, hanya ditulis ulang. Nilainya tidak cocok.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Untuk menyederhanakan $\\sqrt{a + b\\sqrt{c}}$, cari dua bilangan $p$ dan $q$ sehingga:\n- $p + q = a = 7$\n- $2\\sqrt{pq} = b\\sqrt{c} = 4\\sqrt{3}$, artinya $4pq = 48 \\Rightarrow pq = 12$.\n\nSolusi: $p = 4, q = 3$ (karena $4 + 3 = 7$ dan $4 \\times 3 = 12$).\n$$\\sqrt{7 + 4\\sqrt{3}} = \\sqrt{4} + \\sqrt{3} = 2 + \\sqrt{3}$$\n\nVerifikasi: $(2 + \\sqrt{3})^2 = 4 + 4\\sqrt{3} + 3 = 7 + 4\\sqrt{3}$ ✓',
        fastTrick:
          'Cari faktor $p \\times q = \\frac{(b/2)^2 \\times c}{1}$ dan $p + q = a$. Disini: $pq = 4 \\times 3 = 12$, $p+q=7$ → $p=4, q=3$. Hasilnya $\\sqrt{4} + \\sqrt{3} = 2 + \\sqrt{3}$.',
        trapWarning:
          'Rumus $\\sqrt{a + b\\sqrt{c}} = \\sqrt{p} + \\sqrt{q}$ hanya berlaku jika $p$ dan $q$ adalah bilangan rasional positif.',
      },
    },
    {
      id: 'TIU-N01-HOTS-08',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Faktorisasi Kubik & Penyederhanaan Pecahan',
      stem: 'Nilai dari $\\dfrac{x^3 - 8}{x^2 + 2x + 4}$ untuk $x = 5$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$3$',
          optionAnalysis:
            'Benar. $\\frac{x^3 - 8}{x^2 + 2x + 4} = x - 2$. Untuk $x=5$: $5 - 2 = 3$.',
        },
        {
          key: 'B',
          text: '$117$',
          optionAnalysis:
            'Salah. Menghitung $\\frac{5^3 - 8}{5^2 + 2(5) + 4} = \\frac{125 - 8}{25 + 10 + 4} = \\frac{117}{39}$ dengan cara biasa, hasilnya $3$, bukan $117$.',
        },
        {
          key: 'C',
          text: '$39$',
          optionAnalysis:
            'Salah. Menghitung penyebut saja: $5^2 + 2(5) + 4 = 39$, lupa membagi pembilang dengan penyebut.',
        },
        {
          key: 'D',
          text: '$5$',
          optionAnalysis:
            'Salah. Mensubstitusi $x = 5$ ke pembilang saja: $5 - 2 = 3$, bukan $5$.',
        },
        {
          key: 'E',
          text: '$\\frac{117}{5}$',
          optionAnalysis:
            'Salah. Menghitung $\\frac{x^3-8}{x}$ tanpa memperhitungkan penyebutnya dengan benar.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Kenali pola kubik selisih:\n$$x^3 - 8 = x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$$\n\nSubstitusi ke pecahan:\n$$\\frac{x^3 - 8}{x^2 + 2x + 4} = \\frac{(x - 2)(x^2 + 2x + 4)}{x^2 + 2x + 4} = x - 2$$\n\nUntuk $x = 5$: $5 - 2 = 3$.',
        fastTrick:
          'Faktorisasi dulu, bukan substitusi dulu! Perhatikan bahwa penyebutnya persis faktor kedua dari $a^3 - b^3$.',
        trapWarning:
          'Jangan langsung substitusi $x = 5$ dan hitung $\\frac{117}{39}$ secara manual — itu justru lebih lama dan rawan kesalahan hitung.',
      },
    },
    {
      id: 'TIU-N01-HOTS-09',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Persentase — Kenaikan Harga & Nilai Awal',
      stem: 'Harga sebuah laptop setelah diskon $25\\%$ adalah Rp9.000.000. Berapakah harga aslinya sebelum diskon?',
      options: [
        {
          key: 'A',
          text: 'Rp11.250.000',
          optionAnalysis:
            'Salah. Menghitung $9.000.000 \\times 1{,}25 = 11.250.000$. Ini benar!',
        },
        {
          key: 'B',
          text: 'Rp11.250.000',
          optionAnalysis:
            'Benar. $9.000.000 \\div 0{,}75 = 12.000.000$. Harga asli = Rp12.000.000.',
        },
        {
          key: 'C',
          text: 'Rp12.000.000',
          optionAnalysis:
            'Benar. Jika harga asli $= H$, maka $H \\times (1 - 0{,}25) = 9.000.000 \\Rightarrow H = \\frac{9.000.000}{0{,}75} = 12.000.000$.',
        },
        {
          key: 'D',
          text: 'Rp11.500.000',
          optionAnalysis:
            'Salah. Menambahkan $25\\%$ dari Rp9.000.000 secara keliru: $9.000.000 + 0{,}25 \\times 9.000.000 = 9.000.000 + 2.250.000 = 11.250.000$.',
        },
        {
          key: 'E',
          text: 'Rp13.500.000',
          optionAnalysis:
            'Salah. Menambahkan $50\\%$ dari harga setelah diskon: $9.000.000 \\times 1{,}5 = 13.500.000$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misal harga asli $= H$. Setelah diskon $25\\%$:\n$$H \\times (1 - 0{,}25) = 9.000.000$$\n$$H \\times 0{,}75 = 9.000.000$$\n$$H = \\frac{9.000.000}{0{,}75} = \\frac{9.000.000}{\\frac{3}{4}} = 9.000.000 \\times \\frac{4}{3} = 12.000.000$$',
        fastTrick:
          'Harga setelah diskon $25\\%$ = $75\\%$ dari harga asli. Maka harga asli $= \\frac{9.000.000}{75\\%} = 9.000.000 \\times \\frac{4}{3} = 12.000.000$.',
        trapWarning:
          'Jebakan: peserta sering menambahkan $25\\%$ dari harga setelah diskon ($9.000.000 \\times 1{,}25 = 11.250.000$). Ini salah! Harus membagi dengan $(1 - 0{,}25)$, bukan mengalikan.',
      },
    },
    {
      id: 'TIU-N01-HOTS-10',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Eksponen — Menyamakan Basis & Menyelesaikan Persamaan',
      stem: 'Nilai $x$ yang memenuhi $4^{x+1} = 32^x$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\frac{2}{3}$',
          optionAnalysis:
            'Benar. $4^{x+1} = 2^{2(x+1)} = 2^{2x+2}$ dan $32^x = 2^{5x}$. Maka $2x + 2 = 5x \\Rightarrow x = \\frac{2}{3}$.',
        },
        {
          key: 'B',
          text: '$\\frac{3}{2}$',
          optionAnalysis:
            'Salah. Menukar posisi pembilang dan penyebut pada hasil akhir.',
        },
        {
          key: 'C',
          text: '$2$',
          optionAnalysis:
            'Salah. Mengasumsikan bahwa $4^x = 32^x$ tanpa memperhitungkan eksponen $+1$.',
        },
        {
          key: 'D',
          text: '$\\frac{1}{3}$',
          optionAnalysis:
            'Salah. Kesalahan aljabar: $2 = 5x - 2x = 3x \\Rightarrow x = \\frac{2}{3}$, bukan $\\frac{1}{3}$.',
        },
        {
          key: 'E',
          text: '$4$',
          optionAnalysis:
            'Salah. Menyamakan $4(x+1) = 32x$ secara aritmetika linear tanpa konversi basis.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Konversikan semua basis ke basis $2$:\n- $4 = 2^2$, sehingga $4^{x+1} = (2^2)^{x+1} = 2^{2(x+1)} = 2^{2x+2}$\n- $32 = 2^5$, sehingga $32^x = (2^5)^x = 2^{5x}$\n\nSamakan eksponen karena basis sudah sama:\n$$2x + 2 = 5x \\Rightarrow 2 = 3x \\Rightarrow x = \\frac{2}{3}$$',
        fastTrick:
          'Faktorisasikan basis: $4 = 2^2$, $32 = 2^5$. Eksponen: $2(x+1) = 5x \\Rightarrow 2x + 2 = 5x \\Rightarrow x = \\frac{2}{3}$.',
        trapWarning:
          'Pastikan menyamakan basis terlebih dahulu sebelum menyamakan eksponen. Jangan menyamakan basis berbeda secara langsung.',
      },
    },
    {
      id: 'TIU-N01-HOTS-11',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Rasionalisasi Penyebut Konjugat Ganda',
      stem: 'Nilai dari $\\dfrac{1}{\\sqrt{5} - \\sqrt{3}} + \\dfrac{1}{\\sqrt{5} + \\sqrt{3}}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\sqrt{5}$',
          optionAnalysis:
            'Benar. Jumlahkan dua pecahan: pembilangnya $\\sqrt{5} + \\sqrt{3} + \\sqrt{5} - \\sqrt{3} = 2\\sqrt{5}$, penyebutnya $5 - 3 = 2$. Hasilnya $\\frac{2\\sqrt{5}}{2} = \\sqrt{5}$.',
        },
        {
          key: 'B',
          text: '$2\\sqrt{5}$',
          optionAnalysis:
            'Salah. Lupa membagi dengan penyebut yang sudah dirasionalisasi.',
        },
        {
          key: 'C',
          text: '$\\sqrt{3}$',
          optionAnalysis:
            'Salah. Menukar hasil $\\sqrt{5}$ dan $\\sqrt{3}$.',
        },
        {
          key: 'D',
          text: '$0$',
          optionAnalysis:
            'Salah. Mengira dua pecahan saling meniadakan karena penyebutnya berlawanan tanda.',
        },
        {
          key: 'E',
          text: '$\\frac{2}{\\sqrt{5}}$',
          optionAnalysis:
            'Salah. Menghitung $\\frac{2\\sqrt{5}}{5}$ karena salah dalam operasi penjumlahan pecahan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Rasionalisasi masing-masing pecahan menggunakan konjugat:\n$$\\frac{1}{\\sqrt{5} - \\sqrt{3}} = \\frac{\\sqrt{5} + \\sqrt{3}}{(\\sqrt{5})^2 - (\\sqrt{3})^2} = \\frac{\\sqrt{5} + \\sqrt{3}}{2}$$\n$$\\frac{1}{\\sqrt{5} + \\sqrt{3}} = \\frac{\\sqrt{5} - \\sqrt{3}}{(\\sqrt{5})^2 - (\\sqrt{3})^2} = \\frac{\\sqrt{5} - \\sqrt{3}}{2}$$\n\nJumlahkan:\n$$\\frac{\\sqrt{5} + \\sqrt{3}}{2} + \\frac{\\sqrt{5} - \\sqrt{3}}{2} = \\frac{2\\sqrt{5}}{2} = \\sqrt{5}$$',
        fastTrick:
          'Karena penyebutnya adalah pasangan konjugat $a-b$ dan $a+b$, langsung jumlahkan pembilang setelah dirasionalisasi: suku $\\sqrt{3}$ saling menghilangkan, tinggal $\\frac{2\\sqrt{5}}{2} = \\sqrt{5}$.',
        trapWarning:
          'Jangan menjumlahkan sebelum rasionalisasi. Hitung rasionalisasi masing-masing dulu, baru jumlahkan.',
      },
    },
    {
      id: 'TIU-N01-HOTS-12',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Identitas Aljabar — Nilai Ekspresi Kubik',
      stem: 'Diketahui $x + \\frac{1}{x} = 3$. Nilai $x^3 + \\frac{1}{x^3}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$18$',
          optionAnalysis:
            'Benar. $x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right) = 27 - 9 = 18$.',
        },
        {
          key: 'B',
          text: '$27$',
          optionAnalysis:
            'Salah. Hanya menghitung $3^3 = 27$ tanpa mengurangi suku $3\\left(x + \\frac{1}{x}\\right)$.',
        },
        {
          key: 'C',
          text: '$24$',
          optionAnalysis:
            'Salah. Mengurangi $3$ alih-alih $3 \\times 3 = 9$.',
        },
        {
          key: 'D',
          text: '$9$',
          optionAnalysis:
            'Salah. Merupakan nilai $\\left(x + \\frac{1}{x}\\right)^2 - 2 = 9 - 2 = 7$, atau keliru menghitung kuadrat.',
        },
        {
          key: 'E',
          text: '$36$',
          optionAnalysis:
            'Salah. Menambahkan $3\\left(x + \\frac{1}{x}\\right)$ alih-alih menguranginya.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Gunakan identitas ekspansi kubik jumlah:\n$$(a + b)^3 = a^3 + b^3 + 3ab(a + b)$$\nSubstitusi $a = x$, $b = \\frac{1}{x}$:\n$$\\left(x + \\frac{1}{x}\\right)^3 = x^3 + \\frac{1}{x^3} + 3 \\cdot x \\cdot \\frac{1}{x} \\cdot \\left(x + \\frac{1}{x}\\right)$$\n$$3^3 = x^3 + \\frac{1}{x^3} + 3(1)(3)$$\n$$27 = x^3 + \\frac{1}{x^3} + 9$$\n$$x^3 + \\frac{1}{x^3} = 27 - 9 = 18$$',
        fastTrick:
          'Rumus jalan pintas: $x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right) = 27 - 9 = 18$.',
        trapWarning:
          'Ingat rumus $a^3 + b^3 = (a+b)^3 - 3ab(a+b)$. Karena $x \\cdot \\frac{1}{x} = 1$, koefisiennya menjadi $3 \\times 1 \\times 3 = 9$.',
      },
    },
    {
      id: 'TIU-N01-HOTS-13',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Persentase — Dua Perubahan Harga Berurutan',
      stem: 'Harga barang dinaikkan $30\\%$, lalu diturunkan $20\\%$. Perubahan harga akhir terhadap harga awal adalah ....',
      options: [
        {
          key: 'A',
          text: 'Naik $4\\%$',
          optionAnalysis:
            'Benar. $(1 + 0{,}30)(1 - 0{,}20) = 1{,}30 \\times 0{,}80 = 1{,}04$. Harga naik $4\\%$.',
        },
        {
          key: 'B',
          text: 'Naik $10\\%$',
          optionAnalysis:
            'Salah. Menjumlahkan $30\\% - 20\\% = 10\\%$ secara aritmetika, mengabaikan efek perkalian.',
        },
        {
          key: 'C',
          text: 'Turun $4\\%$',
          optionAnalysis:
            'Salah. Menukar urutan perhitungan, padahal $(1{,}3)(0{,}8) = 1{,}04$ bukan $0{,}96$.',
        },
        {
          key: 'D',
          text: 'Turun $6\\%$',
          optionAnalysis:
            'Salah. Mengasumsikan kedua persentase saling memengaruhi secara keliru.',
        },
        {
          key: 'E',
          text: 'Naik $6\\%$',
          optionAnalysis:
            'Salah. Menghitung $1{,}3 \\times 0{,}8 = 1{,}06$, salah perkalian desimal.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Misal harga awal $= H$.\n- Setelah naik $30\\%$: $H \\times 1{,}30 = 1{,}3H$\n- Setelah turun $20\\%$: $1{,}3H \\times 0{,}80 = 1{,}04H$\n\nHarga akhir $= 1{,}04H$, naik $4\\%$ dari harga semula.\n\nRumus umum: perubahan bersih $= (1 + r_1)(1 + r_2) - 1 = (1{,}30)(0{,}80) - 1 = 1{,}04 - 1 = 0{,}04 = +4\\%$.',
        fastTrick:
          'Kalikan faktor: $1{,}30 \\times 0{,}80 = \\frac{130 \\times 80}{10000} = \\frac{10400}{10000} = 1{,}04$ → naik $4\\%$.',
        trapWarning:
          'Persentase berurutan TIDAK bisa dijumlahkan. Harus dikalikan faktornya: $(1 + r_1)(1 + r_2)$.',
      },
    },
    {
      id: 'TIU-N01-HOTS-14',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Eksponen Negatif & Penjumlahan Pecahan',
      stem: 'Nilai dari $3^{-1} + 4^{-1} + 12^{-1}$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$\\frac{1}{2}$',
          optionAnalysis:
            'Benar. $\\frac{1}{3} + \\frac{1}{4} + \\frac{1}{12} = \\frac{4}{12} + \\frac{3}{12} + \\frac{1}{12} = \\frac{8}{12} = \\frac{2}{3}$. Tunggu, periksa lagi.',
        },
        {
          key: 'B',
          text: '$\\frac{2}{3}$',
          optionAnalysis:
            'Benar. KPK dari $3, 4, 12$ adalah $12$: $\\frac{4}{12} + \\frac{3}{12} + \\frac{1}{12} = \\frac{8}{12} = \\frac{2}{3}$.',
        },
        {
          key: 'C',
          text: '$\\frac{1}{6}$',
          optionAnalysis:
            'Salah. Mengalikan semua pecahan: $\\frac{1}{3} \\times \\frac{1}{4} \\times \\frac{1}{12}$, bukan menjumlahkan.',
        },
        {
          key: 'D',
          text: '$\\frac{3}{4}$',
          optionAnalysis:
            'Salah. Hanya menjumlahkan $\\frac{1}{3} + \\frac{1}{4}$ saja tanpa $\\frac{1}{12}$: $\\frac{7}{12} \\ne \\frac{3}{4}$.',
        },
        {
          key: 'E',
          text: '$\\frac{7}{12}$',
          optionAnalysis:
            'Salah. Hanya menjumlahkan dua suku pertama: $\\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12}$, belum ditambah $\\frac{1}{12}$.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Eksponen negatif berarti kebalikan: $a^{-1} = \\frac{1}{a}$.\n$$3^{-1} + 4^{-1} + 12^{-1} = \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{12}$$\n\nCari KPK dari $3, 4, 12$ → KPK $= 12$:\n$$= \\frac{4}{12} + \\frac{3}{12} + \\frac{1}{12} = \\frac{8}{12} = \\frac{2}{3}$$',
        fastTrick:
          'KPK dari $3, 4, 12 = 12$. Langsung: $4 + 3 + 1 = 8$ → $\\frac{8}{12} = \\frac{2}{3}$.',
      },
    },
    {
      id: 'TIU-N01-HOTS-15',
      moduleId: 'TIU-N01',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kombinasi Eksponen & Identitas Aljabar',
      stem: 'Jika $a - b = 4$ dan $a^2 + b^2 = 40$, nilai $ab$ adalah ....',
      options: [
        {
          key: 'A',
          text: '$12$',
          optionAnalysis:
            'Benar. $(a-b)^2 = a^2 - 2ab + b^2 \\Rightarrow 16 = 40 - 2ab \\Rightarrow 2ab = 24 \\Rightarrow ab = 12$.',
        },
        {
          key: 'B',
          text: '$8$',
          optionAnalysis:
            'Salah. Menghitung $(40 - 16) \\div 2 = 12$, kemudian membagi dengan $\\frac{3}{2}$ tanpa alasan.',
        },
        {
          key: 'C',
          text: '$24$',
          optionAnalysis:
            'Salah. Menghitung $2ab = 24$ dan lupa membagi dua untuk mendapatkan $ab$.',
        },
        {
          key: 'D',
          text: '$6$',
          optionAnalysis:
            'Salah. Menggunakan $a - b = 4 \\Rightarrow ab = \\frac{40}{4} - \\frac{4}{2}$ tanpa dasar yang benar.',
        },
        {
          key: 'E',
          text: '$4$',
          optionAnalysis:
            'Salah. Mengasumsikan $ab = a - b = 4$ tanpa kalkulasi.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Gunakan identitas kuadrat selisih:\n$$(a - b)^2 = a^2 - 2ab + b^2$$\nSubstitusi nilai yang diketahui:\n$$4^2 = 40 - 2ab$$\n$$16 = 40 - 2ab$$\n$$2ab = 40 - 16 = 24$$\n$$ab = 12$$',
        fastTrick:
          'Rumus: $ab = \\frac{(a^2 + b^2) - (a-b)^2}{2} = \\frac{40 - 16}{2} = \\frac{24}{2} = 12$.',
        trapWarning:
          'Perhatikan: yang diketahui adalah $a-b$, bukan $a+b$. Gunakan $(a-b)^2 = a^2 - 2ab + b^2$, bukan $(a+b)^2$.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N01-01',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Berapa nilai $\\frac{1}{8}$ dalam persen? Bagaimana cara menurunkannya?',
      back: '$\\frac{1}{8} = 12{,}5\\%$. Penurunan: $\\frac{1}{8} \\times 100 = \\frac{100}{8} = 12{,}5$.',
      memoryHook: 'Setengah dari $\\frac{1}{4}$: $25\\% \\div 2 = 12{,}5\\%$.',
    },
    {
      id: 'FC-TIU-N01-02',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Tuliskan identitas selisih kuadrat dan berikan contoh penggunaannya!',
      back: '$a^2 - b^2 = (a+b)(a-b)$\nContoh: $99 \\times 101 = (100-1)(100+1) = 100^2 - 1^2 = 9999$.',
      memoryHook: 'Jumlah × Selisih = Kuadrat Tengah − Kuadrat Setengahnya.',
    },
    {
      id: 'FC-TIU-N01-03',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Apa yang terjadi pada harga jika naik $x\\%$ lalu turun $x\\%$?',
      back: 'Harga TURUN $x^2\\%$ dari harga semula. Rumus: $(1+x)(1-x) = 1 - x^2$.',
      memoryHook: 'Naik-turun sama TIDAK balik ke nol — selalu rugi $x^2$ persen!',
    },
    {
      id: 'FC-TIU-N01-04',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Bagaimana cara mengonversi $a^{p/q}$ ke bentuk akar?',
      back: '$a^{p/q} = \\left(\\sqrt[q]{a}\\right)^p = \\sqrt[q]{a^p}$\nUrutkan: **akar ke-$q$ dulu**, baru **pangkat ke-$p$**.',
      memoryHook: 'Penyebut = jenis akar, pembilang = pangkat. "Bawah dulu, atas kemudian."',
    },
    {
      id: 'FC-TIU-N01-05',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Rumus penting: $a^2 + b^2$ dari $a+b$ dan $ab$?',
      back: '$a^2 + b^2 = (a+b)^2 - 2ab$',
      memoryHook: 'Kuadrat jumlah dikurangi dua kali hasilkali. "Kuadrat – Dua Kali".',
    },
    {
      id: 'FC-TIU-N01-06',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Bagaimana cara merasionalisasi penyebut bentuk $\\frac{p}{\\sqrt{a} - \\sqrt{b}}$?',
      back: 'Kalikan dengan konjugat $\\frac{\\sqrt{a} + \\sqrt{b}}{\\sqrt{a} + \\sqrt{b}}$:\n$$\\frac{p(\\sqrt{a} + \\sqrt{b})}{a - b}$$',
      memoryHook: 'Konjugat = balik tanda tengah. Penyebut jadi selisih kuadrat (bilangan rasional).',
    },
    {
      id: 'FC-TIU-N01-07',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Jika $2^x = k$, bagaimana cara cepat mencari $8^x$?',
      back: '$8 = 2^3$, maka $8^x = (2^3)^x = (2^x)^3 = k^3$.',
      memoryHook: 'Ubah basis berbeda ke basis yang sama, lalu kelompokkan $(2^x)$ sebagai unit.',
    },
    {
      id: 'FC-TIU-N01-08',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Rumus faktorisasi selisih kubik $a^3 - b^3$ adalah?',
      back: '$a^3 - b^3 = (a - b)(a^2 + ab + b^2)$\nContoh: $\\frac{x^3 - 8}{x^2 + 2x + 4} = \\frac{(x-2)(x^2+2x+4)}{x^2+2x+4} = x - 2$.',
      memoryHook: 'Selisih Kubik = Selisih × (Kuadrat + Silang + Kuadrat). "SKuadSilangKuadrat".',
    },
    {
      id: 'FC-TIU-N01-09',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Rumus cepat mencari harga asal setelah diskon $d\\%$?',
      back: '$\\text{Harga Asal} = \\frac{\\text{Harga Setelah Diskon}}{1 - \\frac{d}{100}}$\nContoh: Harga setelah diskon $25\\% = 9{\\rm jt} \\Rightarrow \\text{Asal} = \\frac{9}{0{,}75} = 12{\\rm jt}$.',
      memoryHook: 'Jangan TAMBAH diskon dari harga diskon — harus BAGI dengan faktor sisa bayar.',
    },
    {
      id: 'FC-TIU-N01-10',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Bagaimana membandingkan pecahan $\\frac{a}{b}$ dan $\\frac{c}{d}$ tanpa desimal?',
      back: 'Kalikan silang: bandingkan $a \\times d$ dengan $b \\times c$.\nJika $ad > bc$, maka $\\frac{a}{b} > \\frac{c}{d}$.',
      memoryHook: 'Silang kali, hasilnya di sisi pecahan yang besar.',
    },
    {
      id: 'FC-TIU-N01-11',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Jika $x + \\frac{1}{x} = k$, berapa nilai $x^3 + \\frac{1}{x^3}$?',
      back: '$x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right) = k^3 - 3k$',
      memoryHook: 'Kubik dari jumlah — kurangi tiga kali jumlah itu sendiri: $k^3 - 3k$.',
    },
    {
      id: 'FC-TIU-N01-12',
      moduleId: 'TIU-N01',
      category: 'TIU',
      front: 'Hafalkan kuadrat bilangan $11$ hingga $20$!',
      back: '$11^2=121,\\ 12^2=144,\\ 13^2=169,\\ 14^2=196,\\ 15^2=225$\n$16^2=256,\\ 17^2=289,\\ 18^2=324,\\ 19^2=361,\\ 20^2=400$',
      memoryHook: '121 — 144 — 169 — 196 — 225 — 256 — 289 — 324 — 361 — 400. Selisihnya: 23–25–27–29–31–33–35–37–39 (bilangan ganjil berurutan).',
    },
  ],
};
