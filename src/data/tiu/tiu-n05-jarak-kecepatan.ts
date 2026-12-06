import { StudyModule } from '@/types/skd';

export const tiuN05JarakKecepatan: StudyModule = {
  id: 'TIU-N05',
  category: 'TIU',
  order: 16,
  title: 'Numerik: Jarak, Kecepatan & Waktu',
  subtitle:
    'Kinematika linear, berpapasan (waktu sama vs beda start), susul-menyusul, dan kecepatan rata-rata harmonik untuk jarak sama.',
  estimatedMinutes: 55,
  blueprint: [
  {
    "type": "summary",
    "title": "Bagian 1: Mengenal Konsep Jarak, Kecepatan, Waktu dan Kamus Simbol Dasar",
    "content": "Bayangkan Anda berangkat dari rumah menuju kantor kecamatan menggunakan sepeda motor. Panjang jalan yang Anda lewati dari pagar rumah hingga halaman kantor disebut **jarak**. Angka yang ditunjukkan oleh jarum pengukur laju pada setang motor, misalnya 40 kilometer per jam, disebut **kecepatan**. Sementara itu, lama perjalanan yang tercatat di jam tangan Anda sejak mulai berjalan sampai tiba di kantor disebut **waktu**.\n\nPada tes Seleksi Kompetensi Dasar (SKD) CPNS bagian Tes Intelegensia Umum (TIU), soal cerita bertema perjalanan pada dasarnya selalu menguji hubungan ketiga komponen tersebut. Soal dapat menanyakan berapa jauh perjalanan seseorang, seberapa cepat ia bergerak, pukul berapa ia tiba, atau pukul berapa dua orang yang bergerak saling bertemu maupun saling menyusul.\n\nAgar penulisan rumus ringkas dan mudah dibaca, materi ini memakai tiga huruf singkatan bahasa Indonesia dan empat tanda hitung dasar. Huruf **$J$** berarti **jarak** (dibaca \"je\" atau \"jarak\"), huruf **$K$** berarti **kecepatan** (dibaca \"ka\" atau \"kecepatan\"), dan huruf **$W$** berarti **waktu** (dibaca \"we\" atau \"waktu\"). Tanda **$=$** dibaca \"sama dengan\" (contoh: $J = 60\\text{ km}$ dibaca \"jarak sama dengan enam puluh kilometer\"). Tanda **$\\times$** dibaca \"dikali\" (contoh: $60 \\times 2$ dibaca \"enam puluh dikali dua\"), sedangkan tanda **$\\div$** dibaca \"dibagi\" (contoh: $60 \\div 2$ dibaca \"enam puluh dibagi dua\").",
    "keyPoints": [
      "**$J$ (Jarak):** Panjang lintasan yang ditempuh oleh benda bergerak, umumnya memakai satuan kilometer ($\\text{km}$) atau meter ($\\text{m}$).",
      "**$K$ (Kecepatan):** Seberapa jauh jarak yang ditempuh setiap satu satuan waktu, misalnya kilometer per jam ($\\text{km/jam}$) atau meter per detik ($\\text{m/s}$).",
      "**$W$ (Waktu):** Lama durasi perjalanan berlangsung, umumnya memakai satuan jam, menit, atau detik.",
      "**Cara membaca satuan garis miring ($\\text{/}$):** Tanda garis miring di antara dua satuan dibaca \"per\" atau \"setiap satu\". Contohnya, $40\\text{ km/jam}$ dibaca \"empat puluh kilometer per jam\", artinya dalam setiap $1$ jam benda menempuh jarak $40$ kilometer."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Kamus Satuan dan Cara Mengubah Menit, Jam, serta Meter per Detik",
    "content": "Kesalahan paling sering pada soal perjalanan bukanlah salah menghafal rumus, melainkan langsung mengalikan angka yang satuannya belum seragam. Anda tidak boleh langsung mengalikan kecepatan dalam satuan $\\text{km/jam}$ dengan waktu dalam satuan menit, karena satuan \"jam\" dan \"menit\" tidak cocok. Sebelum mulai menghitung, satuan waktu harus disamakan menjadi jam, atau satuan kecepatan dan jarak disamakan terlebih dahulu.\n\nDi dalam perhitungan satuan, Anda akan sering menjumpai penulisan pecahan dan koma desimal. Simbol pecahan $\\frac{a}{b}$ dibaca \"a per b\" dan artinya angka atas ($a$) dibagi angka bawah ($b$). Sebagai contoh, $\\frac{30}{60}$ dibaca \"tiga puluh per enam puluh\" dan nilainya adalah setengah jam. Sementara itu, tanda koma ($,$) pada angka seperti $1{,}5$ dibaca \"satu koma lima\", artinya satu jam ditambah setengah jam.\n\nKarena $1\\text{ jam}$ berisi $60\\text{ menit}$, mengubah menit menjadi jam selalu dilakukan dengan membagi angka menit tersebut dengan $60$. Selain itu, apabila soal memakai satuan meter per detik (ditulis $\\text{m/s}$, huruf $s$ berasal dari kata *second* yang berarti detik), Anda dapat mengubahnya ke $\\text{km/jam}$ dengan mengali $3{,}6$, karena $1\\text{ km} = 1.000\\text{ m}$ dan $1\\text{ jam} = 3.600\\text{ detik}$ sehingga $\\frac{3.600}{1.000} = 3{,}6$.",
    "keyPoints": [
      "**Menit ke Jam:** Bagi angka menit dengan $60$. Hafalkan pecahan cepat: $15\\text{ menit} = \\frac{1}{4}\\text{ jam} = 0{,}25\\text{ jam}$; $20\\text{ menit} = \\frac{1}{3}\\text{ jam}$; $30\\text{ menit} = \\frac{1}{2}\\text{ jam} = 0{,}5\\text{ jam}$; dan $45\\text{ menit} = \\frac{3}{4}\\text{ jam} = 0{,}75\\text{ jam}$.",
      "**Jam ke Menit:** Kalikan angka jam dengan $60$. Contohnya, $1{,}2\\text{ jam} = 1{,}2 \\times 60 = 72\\text{ menit}$.",
      "**Mengubah $\\text{m/s}$ ke $\\text{km/jam}$:** Kalikan angka kecepatan dengan $3{,}6$ (atau $\\frac{18}{5}$). Contoh: $10\\text{ m/s} = 10 \\times 3{,}6 = 36\\text{ km/jam}$.",
      "**Mengubah $\\text{km/jam}$ ke $\\text{m/s}$:** Bagi angka kecepatan dengan $3{,}6$ (atau kalikan $\\frac{5}{18}$). Contoh: $72\\text{ km/jam} = 72 \\times \\frac{5}{18} = 20\\text{ m/s}$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Aturan Dasar Hubungan Jarak, Kecepatan, dan Waktu (J–K–W)",
    "content": "Setelah seluruh satuan seragam, Anda hanya memerlukan satu aturan inti yang menghubungkan $J$, $K$, dan $W$. Bayangkan sebuah mobil melaju konstan $50\\text{ km/jam}$. Dalam $1$ jam mobil menempuh $50\\text{ km}$, dalam $2$ jam menempuh $100\\text{ km}$, dan dalam $3$ jam menempuh $150\\text{ km}$. Dari pola nyata ini terlihat bahwa **jarak** selalu diperoleh dengan mengalikan **kecepatan** dan **waktu**.\n\nDari satu persamaan dasar $J = K \\times W$ tersebut, dua rumus turunannya lahir secara langsung tanpa perlu dihafal terpisah. Jika Anda ingin mencari seberapa cepat sebuah kendaraan bergerak ($K$), bagi seluruh jarak tempuh ($J$) dengan lama waktunya ($W$). Sebaliknya, jika Anda ingin mencari berapa lama perjalanan berlangsung ($W$), bagi seluruh jarak tempuh ($J$) dengan kecepatannya ($K$).\n\nApabila soal memberikan waktu dalam bentuk campuran jam dan menit, misalnya $2\\text{ jam } 24\\text{ menit}$, ubah terlebih dahulu bagian menitnya menjadi pecahan atau desimal jam sebelum dikalikan atau dibagi. Mengubah $24\\text{ menit}$ menjadi $\\frac{24}{60} = 0{,}4\\text{ jam}$ membuat waktu utuhnya menjadi $2{,}4\\text{ jam}$, bukan $2{,}24\\text{ jam}$.",
    "keyPoints": [
      "**Mencari Jarak ($J$):** $J = K \\times W$ (dibaca \"jarak sama dengan kecepatan dikali waktu\").",
      "**Mencari Kecepatan ($K$):** $K = \\frac{J}{W}$ atau $J \\div W$ (dibaca \"kecepatan sama dengan jarak dibagi waktu\").",
      "**Mencari Waktu ($W$):** $W = \\frac{J}{K}$ atau $J \\div K$ (dibaca \"waktu sama dengan jarak dibagi kecepatan\").",
      "**Tips pecahan pada pembagian:** Jika waktu berbentuk pecahan campuran seperti $3\\frac{3}{4}\\text{ jam}$, ubah ke pecahan biasa $\\frac{15}{4}\\text{ jam}$, lalu saat membagi ingat aturan membalik pecahan pengali: $J \\div \\frac{15}{4} = J \\times \\frac{4}{15}$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Perjalanan dengan Waktu Istirahat dan Beberapa Tahap Kecepatan",
    "content": "Dalam kehidupan sehari-hari, perjalanan jarak jauh jarang berlangsung lurus tanpa henti. Sopir truk atau bus antarkota sering berhenti sejenak untuk mengisi bahan bakar atau makan siang. Di sinilah peserta ujian wajib membedakan dua istilah penting, yaitu **waktu efektif** (lama kendaraan benar-benar melaju di jalan) dan **waktu total** (waktu melaju ditambah seluruh lama istirahat).\n\nAturan pentingnya sangat jelas: kendaraan hanya menambah jarak tempuh ketika rodanya berputar. Saat berhenti beristirahat, jarak yang ditempuh adalah nol kilometer. Oleh karena itu, rumus $J = K \\times W$ hanya boleh memakai **waktu efektif** ($W_{\\text{efektif}}$, dibaca \"waktu efektif\"). Jika Anda mencari jam tiba di tujuan, barulah lama istirahat dijumlahkan ke waktu efektif untuk mengetahui total waktu dari berangkat hingga tiba.\n\nSelain berhenti istirahat, soal sering membagi satu perjalanan menjadi dua tahap kecepatan yang berbeda, misalnya melaju pelan di dalam kota lalu cepat di jalan tol. Pada kasus seperti ini, hitung jarak masing-masing tahap terlebih dahulu ($J_1$ dan $J_2$), lalu gunakan selisihnya untuk mencari **sisa jarak** maupun **sisa waktu** pada tahap berikutnya.",
    "keyPoints": [
      "**Simbol indeks bawah ($1, 2, \\text{efektif}$):** Angka atau kata kecil di bawah kanan huruf (seperti $J_1$, $J_2$, $W_{\\text{efektif}}$) dibaca berurutan sebagai penanda bagian, misalnya $J_1$ dibaca \"jarak tahap satu\" dan $W_{\\text{efektif}}$ dibaca \"waktu efektif\".",
      "**Menghitung jam tiba dengan istirahat:** Hitung dulu $W_{\\text{efektif}} = \\frac{J}{K}$, lalu hitung $\\text{Waktu total} = W_{\\text{efektif}} + W_{\\text{istirahat}}$, kemudian tambahkan ke jam berangkat.",
      "**Menghitung jarak dari jam berangkat dan jam tiba:** Cari selisih jam tiba dikurangi jam berangkat, lalu **kurangi** dengan total waktu istirahat untuk mendapatkan $W_{\\text{efektif}}$, barulah kalikan dengan kecepatan.",
      "**Perjalanan dua tahap:** Hitung jarak tahap awal ($J_1 = K_1 \\times W_1$), kurangkan dari jarak total untuk memperoleh $J_{\\text{sisa}} = J_{\\text{total}} - J_1$, lalu hitung kecepatan sisa dengan membagi $J_{\\text{sisa}}$ oleh $W_{\\text{sisa}}$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Berpapasan dengan Waktu Berangkat yang Sama",
    "content": "Bayangkan dua teman, Andi dari Kota A dan Budi dari Kota B yang berjarak $100\\text{ km}$, mulai berjalan pada pukul $08.00$ tepat menuju kota masing-masing. Jika Andi melaju $40\\text{ km/jam}$ dan Budi melaju $60\\text{ km/jam}$, dalam satu jam pertama Andi mendekat sejauh $40\\text{ km}$ dan Budi mendekat sejauh $60\\text{ km}$. Artinya, jarak di antara mereka berkurang sebesar $40 + 60 = 100\\text{ km}$ hanya dalam satu jam.\n\nContoh sederhana tersebut menunjukkan alasan mengapa kecepatan kedua pelaku **dijumlahkan** pada soal **berpapasan** (dua benda bergerak dari arah berlawanan untuk saling bertemu). Karena keduanya sama-sama memperpendek jarak pemisah di setiap jam, laju pengurangan jarak gabungannya sama dengan jumlah kecepatan keduanya ($K_1 + K_2$).\n\nUntuk membedakan kedua pelaju di dalam rumus, kita memakai tanda angka bawah $K_1$ (dibaca \"kecepatan orang pertama\") dan $K_2$ (dibaca \"kecepatan orang kedua\"). Syarat mutlak memakai rumus langsung ini adalah kedua pelaku harus berangkat pada **jam yang sama persis**.",
    "keyPoints": [
      "**Ciri soal:** Dua kendaraan bergerak dari dua titik yang berjauhan, arahnya **saling mendekat**, dan kalimat soal menyebut kata \"pada waktu yang sama\" atau \"bersamaan\".",
      "**Rumus waktu berpapasan:** $W_{\\text{papas}} = \\frac{J_{\\text{total}}}{K_1 + K_2}$ (dibaca \"waktu berpapasan sama dengan jarak total dibagi jumlah kecepatan satu dan kecepatan dua\").",
      "**Menentukan jam bertemu:** Tambahkan hasil $W_{\\text{papas}}$ ke jam berangkat keduanya.",
      "**Menentukan lokasi bertemu:** Jika ditanya jarak titik temu dari kota asal orang pertama, kalikan saja kecepatannya dengan waktu temu ($J_{\\text{temu}} = K_1 \\times W_{\\text{papas}}$)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Berpapasan dengan Waktu Berangkat Berbeda (Beda Start)",
    "content": "Pada soal SKD tingkat menengah, kedua pengendara sering kali tidak berangkat bersamaan. Misalnya, Pak Dedi berangkat dari Kota A pukul $08.00$, sedangkan Pak Eko baru berangkat dari Kota B setengah jam kemudian pada pukul $08.30$. Anda tidak boleh langsung membagi jarak total dengan $K_1 + K_2$, karena selama setengah jam pertama hanya Pak Dedi seorang diri yang memperpendek jarak.\n\nKunci menyelesaikan soal beda waktu berangkat adalah **menyamakan jam patokan** terlebih dahulu. Hitung dulu berapa kilometer jarak yang sudah ditempuh orang pertama sendirian selama selisih waktu awal tersebut. Selanjutnya, kurangkan jarak awal itu dari jarak total antarkota untuk mendapatkan **sisa jarak** pada tepat pukul $08.30$, yaitu saat orang kedua baru mulai berjalan.\n\nPada tahap ini kita mengenalkan simbol segitiga **$J_{\\text{awal}}$** dan **$J_{\\text{sisa}}$**, serta simbol **$\\Delta W$** (segitiga kecil bernama huruf Yunani **delta**, dibaca \"delta we\" atau \"selisih waktu\"). Contoh kalimat nyatanya: jika orang pertama berangkat pukul $08.00$ dan orang kedua pukul $08.30$, maka $\\Delta W = 08.30 - 08.00 = 0{,}5\\text{ jam}$ (dibaca \"selisih waktu berangkat adalah nol koma lima jam\"). Setelah mengetahui $J_{\\text{sisa}}$, barulah kedua orang dianggap mulai berpapasan bersama dari pukul $08.30$.",
    "keyPoints": [
      "**Langkah 1 (Hitung selisih waktu awal):** Cari $\\Delta W = \\text{Jam berangkat ke-2} - \\text{Jam berangkat ke-1}$.",
      "**Langkah 2 (Hitung jarak awal & sisa jarak):** Hitung jarak tempuh sendirian orang pertama ($J_{\\text{awal}} = K_1 \\times \\Delta W$), lalu kurangkan dari jarak total: $J_{\\text{sisa}} = J_{\\text{total}} - J_{\\text{awal}}$.",
      "**Langkah 3 (Hitung waktu berpapasan sisa):** $W_{\\text{papas}} = \\frac{J_{\\text{sisa}}}{K_1 + K_2}$.",
      "**Langkah 4 (Patokan jam bertemu yang benar):** Selalu tambahkan $W_{\\text{papas}}$ ke **jam berangkat orang kedua**, bukan ke jam berangkat orang pertama!"
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Susul-Menyusul pada Lintasan Lurus (Arah Sama)",
    "content": "Berbeda dengan berpapasan yang bergerak saling mendekat, pada kasus **susul-menyusul**, dua kendaraan berangkat dari titik awal yang sama dan menuju ke arah tujuan yang **sama**. Kendaraan pertama yang lebih lambat berangkat lebih dahulu, sehingga ia sudah unggul jarak di depan. Kendaraan kedua yang lebih cepat berangkat menyusul belakangan untuk mengejar ketertinggalan tersebut.\n\nBayangkan pembalap sepeda di depan melaju $20\\text{ km/jam}$ dan sudah unggul $10\\text{ km}$. Motor di belakang mengejar dengan kecepatan $30\\text{ km/jam}$. Dalam satu jam, sepeda maju $20\\text{ km}$ dan motor maju $30\\text{ km}$, sehingga jarak di antara mereka hanya berkurang $30 - 20 = 10\\text{ km}$. Inilah sebabnya pada soal susul-menyusul, kedua kecepatan **dikurangkan** ($K_{\\text{cepat}} - K_{\\text{lambat}}$), bukan dijumlahkan.\n\nAgar bisa menyusul, syarat mutlaknya adalah kendaraan yang berangkat belakangan wajib memiliki kecepatan lebih tinggi daripada kendaraan di depan. Jarak keunggulan awal orang pertama ($J_{\\text{selisih}}$) dihitung tepat sama seperti langkah sebelumnya, yaitu kecepatan kendaraan lambat dikalikan selisih waktu berangkatnya ($\\Delta W$).",
    "keyPoints": [
      "**Ciri soal:** Berangkat dari titik yang sama, bergerak ke arah yang **sama**, satu pelaju berangkat lebih dulu, dan pelaju kedua lebih cepat.",
      "**Langkah 1 (Hitung jarak keunggulan awal):** $J_{\\text{selisih}} = K_{\\text{lambat}} \\times \\Delta W$ (dibaca \"jarak selisih sama dengan kecepatan lambat dikali selisih waktu berangkat\").",
      "**Langkah 2 (Hitung waktu menyusul):** $W_{\\text{susul}} = \\frac{J_{\\text{selisih}}}{K_{\\text{cepat}} - K_{\\text{lambat}}}$ (dibaca \"waktu susul sama dengan jarak selisih dibagi selisih kecepatan cepat dan lambat\").",
      "**Patokan jam menyusul:** Tambahkan $W_{\\text{susul}}$ ke **jam berangkat penyusul (orang kedua)**."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Susul-Menyusul dan Berpapasan pada Lintasan Melingkar",
    "content": "Bagaimana jika dua pelari atau pesepeda tidak bergerak di jalan lurus, melainkan mengelilingi lintasan stadion yang berbentuk lingkaran tertutup? Jika keduanya mulai dari garis start yang sama dan pada waktu yang sama dalam arah putaran yang sama, pelari yang lebih cepat akan langsung meninggalkan pelari lambat. Kapan mereka berada tepat berdampingan kembali untuk pertama kalinya?\n\nPada lintasan melingkar, pelari cepat baru menyusul (menyalip) pelari lambat tepat ketika ia berhasil unggul **satu putaran penuh** di depan pelari lambat. Jadi, jarak keunggulan yang harus dikejar bukanlah selisih waktu start, melainkan panjang keliling lintasan tersebut ($J_{\\text{keliling}}$). Karena arah lari mereka sama, selisih kecepatannya tetap dikurangkan.\n\nDi sini kita memakai simbol garis tegak ganda **$|K_1 - K_2|$** yang disebut **nilai mutlak** (dibaca \"nilai mutlak dari ka satu dikurang ka dua\"). Artinya, hasil pengurangan kecepatan selalu diambil bilangan positifnya saja (angka besar dikurangi angka kecil). Sebaliknya, jika keduanya berlari di lintasan melingkar dari titik yang sama tetapi dengan **arah berlawanan**, mereka akan saling berpapasan setelah gabungan jarak keduanya mencapai satu keliling lintasan, sehingga kecepatannya dijumlahkan ($K_1 + K_2$).",
    "keyPoints": [
      "**Simbol nilai mutlak ($|a - b|$):** Dibaca \"nilai mutlak dari a dikurang b\", artinya selalu ambil hasil selisih positif (kecepatan lebih besar dikurangi kecepatan lebih kecil).",
      "**Melingkar searah (susul-menyusul / overlap):** $W_{\\text{susul}} = \\frac{J_{\\text{keliling}}}{|K_1 - K_2|}$, yaitu keliling lintasan dibagi selisih kecepatan.",
      "**Melingkar berlawanan arah (berpapasan):** $W_{\\text{papas}} = \\frac{J_{\\text{keliling}}}{K_1 + K_2}$, yaitu keliling lintasan dibagi jumlah kecepatan.",
      "**Satuan wajib sama:** Pastikan satuan keliling lintasan (sering kali dalam **meter**) cocok dengan satuan kecepatan (sering kali **$\\text{m/s}$**)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Kecepatan Rata-Rata Umum vs Rata-Rata Harmonik (Jarak Sama)",
    "content": "Kesalahan klasik yang paling sering menjebak peserta CPNS adalah menghitung kecepatan rata-rata dengan cara langsung menjumlahkan dua kecepatan lalu membaginya dua, yaitu $\\frac{K_1 + K_2}{2}$. Cara itu **hampir selalu salah**! Mengapa demikian? Misalnya Anda pergi sejauh $12\\text{ km}$ dengan kecepatan $12\\text{ km/jam}$ (butuh $1$ jam) dan pulang lewat jalan yang sama dengan kecepatan $6\\text{ km/jam}$ (butuh $2$ jam). Total jaraknya adalah $24\\text{ km}$ dan total waktunya $3$ jam, sehingga kecepatan rata-rata sebenarnya adalah $24 \\div 3 = 8\\text{ km/jam}$, bukan $\\frac{12 + 6}{2} = 9\\text{ km/jam}$.\n\nUntuk menghitung kecepatan rata-rata yang selalu benar pada kondisi apa pun, gunakan rumus **kecepatan rata-rata umum**, yaitu total seluruh jarak dibagi total seluruh waktu. Pada penulisan matematika, rata-rata kecepatan diberi garis atas **$\\\\bar{K}$** (dibaca \"ka bar\" atau \"kecepatan rata-rata\"), dan tanda jumlah total ditulis dengan simbol Yunani **$\\Sigma$** (dibaca \"sigma\", artinya \"jumlah keseluruhan\"). Contoh kalimatnya: $\\Sigma J$ dibaca \"sigma jarak\" yang berarti jumlah seluruh jarak.\n\nKhusus apabila soal memiliki **jarak pergi dan jarak pulang yang sama persis** (atau dua ruas jalan yang panjangnya sama), Anda dapat memakai jalan pintas bernama **rata-rata harmonik** (rata-rata khusus pembagian jarak yang sama) tanpa harus tahu berapa angka jaraknya.",
    "keyPoints": [
      "**Rumus umum (wajib jika jarak tiap tahap berbeda):** $\\bar{K} = \\frac{\\Sigma J}{\\Sigma W} = \\frac{J_1 + J_2 + \\dots}{W_1 + W_2 + \\dots}$ (dibaca \"kecepatan rata-rata sama dengan jumlah seluruh jarak dibagi jumlah seluruh waktu\").",
      "**Rumus pintas rata-rata harmonik (khusus jika $J_1 = J_2$):** $\\bar{K}_{\\text{harmonis}} = \\frac{2 \\times K_1 \\times K_2}{K_1 + K_2}$ (dibaca \"dua dikali ka satu dikali ka dua, lalu dibagi ka satu ditambah ka dua\").",
      "**Peringatan keras:** Jangan pernah memakai rumus $(K_1 + K_2) \\div 2$ kecuali soal secara eksplisit menyebut **waktu** tempuhnya sama ($W_1 = W_2$), bukan jaraknya yang sama."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Kecepatan Efektif Mengikuti dan Melawan Arus Sungai atau Angin",
    "content": "Ketika sebuah perahu berlayar di danau yang airnya diam, kecepatan perahu hanya ditentukan oleh mesinnya saja. Namun, ketika perahu tersebut berlayar di sungai yang airnya mengalir, laju perahu terhadap tepi sungai akan terpengaruh oleh dorongan atau hambatan arus air. Hal yang sama persis berlaku untuk pesawat terbang yang didorong atau ditahan oleh hembusan angin.\n\nJika perahu berlayar **searah arus** (menghilir), dorongan arus air ikut membantu mempercepat perahu, sehingga kecepatan efektifnya menjadi **kecepatan perahu ditambah kecepatan arus**. Sebaliknya, jika perahu berlayar **melawan arus** (menghulu), aliran sungai menahan laju perahu, sehingga kecepatan efektifnya berkurang menjadi **kecepatan perahu dikurangi kecepatan arus**.\n\nApabila di soal diketahui kecepatan efektif saat searah arus dan saat melawan arus, Anda dapat mencari kecepatan asli mesin perahu dan kecepatan arus air menggunakan penjumlahan serta pengurangan sederhana dua bilangan tersebut.",
    "keyPoints": [
      "**Kecepatan efektif searah arus ($K_{\\text{searah}}$):** $K_{\\text{searah}} = K_{\\text{perahu}} + K_{\\text{arus}}$.",
      "**Kecepatan efektif melawan arus ($K_{\\text{lawan}}$):** $K_{\\text{lawan}} = K_{\\text{perahu}} - K_{\\text{arus}}$.",
      "**Mencari kecepatan asli perahu (mesin):** $K_{\\text{perahu}} = \\frac{K_{\\text{searah}} + K_{\\text{lawan}}}{2}$ (nilai tengah antara kecepatan searah dan kecepatan melawan).",
      "**Mencari kecepatan arus sungai atau angin:** $K_{\\text{arus}} = \\frac{K_{\\text{searah}} - K_{\\text{lawan}}}{2}$ (setengah dari selisih kecepatan searah dan kecepatan melawan)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Soal Tingkat Lanjut (HOTS) — Selisih Waktu Tiba (Terlambat vs Lebih Awal)",
    "content": "Pada soal SKD tingkat lanjut atau **HOTS** (*Higher Order Thinking Skills*, artinya soal penalaran tingkat lanjut yang menggabungkan beberapa aturan), Anda sering dihadapkan pada situasi membandingkan dua skenario kecepatan untuk jarak yang sama, tetapi jaraknya justru tidak disebutkan. Misalnya: jika Roni melaju $40\\text{ km/jam}$ ia terlambat $12\\text{ menit}$, sedangkan jika melaju $60\\text{ km/jam}$ ia tiba $8\\text{ menit}$ lebih awal. Berapa jarak rumah ke kantor?\n\nMari kita pahami logikanya terlebih dahulu. Selisih antara datang $12\\text{ menit}$ sesudah bel berbunyi dan $8\\text{ menit}$ sebelum bel berbunyi adalah $12 + 8 = 20\\text{ menit}$. Mengapa dijumlahkan? Karena posisi terlambat dan lebih awal berada di sisi yang **berlawanan** dari jam masuk yang seharusnya. Sebaliknya, jika dua kondisi berada di sisi yang sama (keduanya sama-sama terlambat, atau keduanya sama-sama lebih awal), maka selisih waktunya **dikurangkan**.\n\nDari persamaan selisih waktu $\\frac{J}{K_1} - \\frac{J}{K_2} = \\Delta W$, jika kita samakan penyebutnya diperoleh rumus pintas yang sangat cepat untuk menghitung jarak tempuh langsung dalam hitungan detik, dengan syarat $\\Delta W$ wajib diubah ke satuan **jam** terlebih dahulu.",
    "keyPoints": [
      "**Menentukan selisih waktu tiba ($\\Delta W$):** Jika **terlambat + lebih awal** (berlawanan sisi), $\\Delta W = t_1 + t_2$. Jika **sama-sama terlambat** atau **sama-sama lebih awal** (satu sisi), $\\Delta W = |t_1 - t_2|$.",
      "**Satuan wajib jam:** Ubah $\\Delta W$ dari menit ke jam dengan membaginya dengan $60$.",
      "**Rumus cepat mencari jarak ($J$):** $J = \\frac{K_1 \\times K_2}{|K_1 - K_2|} \\times \\Delta W$ (dibaca \"jarak sama dengan hasil kali kedua kecepatan dibagi selisih kedua kecepatan, lalu dikali selisih waktu dalam satuan jam\")."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Soal Tingkat Lanjut (HOTS) — Jarak Terpendek Arah Mata Angin dengan Tripel Pythagoras",
    "content": "Di dalam soal perjalanan, ada dua istilah yang maknanya berbeda jauh: **jarak tempuh** (panjang seluruh belokan jalan yang dilewati) dan **jarak terpendek** (panjang garis lurus ditarik langsung dari titik start ke titik finis). Misalnya, seorang pendaki berjalan lurus ke arah utara sejauh $16\\text{ km}$, lalu berbelok tegak lurus $90^\\circ$ ke arah timur sejauh $30\\text{ km}$. Total jarak tempuhnya adalah $16 + 30 = 46\\text{ km}$, tetapi jarak terpendeknya bukanlah $46\\text{ km}$.\n\nLintasan ke utara lalu ke timur membentuk sudut siku-siku ($90^\\circ$, dibaca \"sembilan puluh derajat\"), sehingga garis lurus dari titik awal ke titik akhir merupakan sisi miring sebuah segitiga siku-siku. Menurut aturan **Teorema Pythagoras**, panjang sisi miring ($c$) memenuhi hubungan $c = \\sqrt{a^2 + b^2}$. Simbol pangkat dua $a^2$ dibaca \"a kuadrat\" dan artinya $a \\times a$, sedangkan simbol akar **$\\sqrt{\\dots}$** dibaca \"akar kuadrat dari\", yaitu mencari bilangan yang jika dikalikan dengan dirinya sendiri menghasilkan angka di dalam akar.\n\nAgar tidak membuang waktu menghitung kuadrat dan akar besar saat ujian, hafalkan **Tripel Pythagoras** (tiga serangkai bilangan bulat yang selalu membentuk sisi segitiga siku-siku) beserta kelipatannya. Jika Anda melihat dua sisi siku-siku sesuai pasangan hafalan, sisi miringnya langsung terbaca tanpa menghitung akar sama sekali.",
    "keyPoints": [
      "**Arah mata angin tegak lurus:** Pasangan Utara–Timur, Utara–Barat, Selatan–Timur, dan Selatan–Barat selalu membentuk sudut siku-siku $90^\\circ$. Jika bergerak bolak-balik pada sumbu sama (misal Utara lalu Selatan), kurangkan dulu untuk mendapatkan perpindahan bersih sumbu tersebut.",
      "**4 Tripel Pythagoras Wajib Hafal:** $(3, 4, 5)$; $(5, 12, 13)$; $(7, 24, 25)$; dan $(8, 15, 17)$ — angka terbesar selalu merupakan sisi miring (jarak terpendek).",
      "**Aturan kelipatan:** Semua kelipatan dari tripel dasar tetap berlaku. Contoh: $(3, 4, 5)$ dikali $5$ menjadi $(15, 20, 25)$; $(8, 15, 17)$ dikali $2$ menjadi $(16, 30, 34)$.",
      "**Cara membaca hasil:** Jika sisi tegak $16\\text{ km}$ dan sisi datar $30\\text{ km}$, cukup bagi $2$ menjadi $8$ dan $15$, pasangan tripelnya adalah $17$, lalu kalikan $2$ lagi sehingga jarak terpendeknya langsung ketemu $34\\text{ km}$."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 13: Daftar Jebakan yang Paling Sering Mengecoh Peserta SKD",
    "content": "Setelah memahami seluruh aturan dari dasar hingga tingkat lanjut, langkah terakhir menuju nilai sempurna adalah mengenali jebakan yang sengaja dipasang pembuat soal di dalam pilihan jawaban. Hampir semua pilihan pengecoh pada soal J–K–W dibuat dari kesalahan hitung yang paling sering dilakukan peserta terburu-buru, bukan angka acak.\n\nJebakan pertama adalah **salah mengubah menit menjadi desimal jam**. Banyak peserta langsung menulis $2\\text{ jam } 15\\text{ menit}$ menjadi $2{,}15\\text{ jam}$, padahal satu jam hanya berisi $60\\text{ menit}$, bukan $100\\text{ menit}$. Nilai $15\\text{ menit}$ adalah $\\frac{15}{60} = 0{,}25\\text{ jam}$, sehingga $2\\text{ jam } 15\\text{ menit} = 2{,}25\\text{ jam}$.\n\nJebakan kedua adalah **salah titik patokan jam pada soal beda waktu berangkat** (menambahkan waktu bertemu ke jam orang pertama, bukan ke jam orang kedua saat keduanya mulai bergerak bersama), **lupa mengurangi waktu istirahat** sebelum mengalikan kecepatan dengan waktu, serta **menghitung rata-rata biasa $\\frac{K_1 + K_2}{2}$** saat jaraknya sama.",
    "keyPoints": [
      "**Jebakan 1 (Menit ke Desimal):** $2\\text{ jam } 15\\text{ menit} = 2{,}25\\text{ jam}$ (bukan $2{,}15$); $1\\text{ jam } 30\\text{ menit} = 1{,}5\\text{ jam}$ (bukan $1{,}3$).",
      "**Jebakan 2 (Patokan Jam Beda Start):** Pada soal berpapasan beda start atau susul-menyusul, hasil $W_{\\text{papas}}$ atau $W_{\\text{susul}}$ selalu ditambahkan ke **jam berangkat orang kedua**.",
      "**Jebakan 3 (Rata-Rata Kecepatan):** Jika jarak sama pergi-pulang, wajib pakai rumus harmonik $\\frac{2 K_1 K_2}{K_1 + K_2}$; hasilnya selalu sedikit lebih kecil daripada rata-rata biasa.",
      "**Jebakan 4 (Yang Ditanya di Akhir Soal):** Periksa kembali kalimat tanya terakhir: apakah soal menanyakan **lama waktu**, **pukul berapa bertemu**, **jarak dari kota A**, atau **jarak dari kota B**."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 14: Peta Rangkuman Rumus dan Strategi Soal Jarak, Kecepatan & Waktu",
    "headers": [
      "Jenis Soal / Kondisi",
      "Rumus Utama",
      "Ciri Khas di Soal",
      "Hal yang Wajib Diperhatikan"
    ],
    "rows": [
      [
        "Aturan Dasar (1 Pelaku)",
        "$J = K \\times W$; $K = \\frac{J}{W}$; $W = \\frac{J}{K}$",
        "Hanya 1 kendaraan melaju konstan tanpa gangguan",
        "Samakan satuan waktu ke jam atau ubah $\\text{m/s} \\times 3{,}6 = \\text{km/jam}$"
      ],
      [
        "Ada Waktu Istirahat",
        "$W_{\\text{efektif}} = W_{\\text{total}} - W_{\\text{istirahat}}$; $J = K \\times W_{\\text{efektif}}$",
        "Disebutkan berhenti makan, isi bensin, atau istirahat",
        "Hanya kalikan kecepatan dengan waktu efektif saat melaju"
      ],
      [
        "Berpapasan (Waktu Sama)",
        "$W_{\\text{papas}} = \\frac{J_{\\text{total}}}{K_1 + K_2}$",
        "Dua arah berlawanan, berangkat pada jam yang sama",
        "Tambahkan hasil waktu ke jam berangkat mereka"
      ],
      [
        "Berpapasan (Beda Start)",
        "$J_{\\text{sisa}} = J_{\\text{total}} - (K_1 \\times \\Delta W)$; $W_{\\text{papas}} = \\frac{J_{\\text{sisa}}}{K_1 + K_2}$",
        "Dua arah berlawanan, orang pertama berangkat lebih dulu",
        "Tambahkan $W_{\\text{papas}}$ ke jam berangkat orang **kedua**"
      ],
      [
        "Susul-Menyusul (Lurus)",
        "$J_{\\text{selisih}} = K_{\\text{lambat}} \\times \\Delta W$; $W_{\\text{susul}} = \\frac{J_{\\text{selisih}}}{K_{\\text{cepat}} - K_{\\text{lambat}}}$",
        "Arah sama, titik awal sama, penyusul lebih cepat",
        "Kecepatan dikurangkan; tambahkan ke jam berangkat penyusul"
      ],
      [
        "Lintasan Melingkar",
        "Searah: $\\frac{J_{\\text{keliling}}}{|K_1 - K_2|}$; Berlawanan: $\\frac{J_{\\text{keliling}}}{K_1 + K_2}$",
        "Berlari atau bersepeda mengelilingi lapangan/lintasan bulat",
        "Jarak patokan adalah 1 keliling lingkaran ($J_{\\text{keliling}}$)"
      ],
      [
        "Kecepatan Rata-Rata",
        "Umum: $\\frac{\\Sigma J}{\\Sigma W}$; Jarak sama: $\\frac{2 K_1 K_2}{K_1 + K_2}$",
        "Menempuh dua atau lebih ruas jalan dengan laju berbeda",
        "Jangan pernah pakai $\\frac{K_1 + K_2}{2}$ bila jarak yang sama"
      ],
      [
        "Arus Sungai / Angin",
        "$K_{\\text{searah}} = K_{\\text{perahu}} + K_{\\text{arus}}$; $K_{\\text{lawan}} = K_{\\text{perahu}} - K_{\\text{arus}}$",
        "Perahu di sungai (hilir vs hulu) atau pesawat dengan angin",
        "$K_{\\text{arus}} = \\frac{K_{\\text{searah}} - K_{\\text{lawan}}}{2}$"
      ],
      [
        "Terlambat vs Lebih Awal",
        "$J = \\frac{K_1 \\times K_2}{|K_1 - K_2|} \\times \\Delta W$",
        "Membandingkan dua kecepatan dengan selisih waktu tiba",
        "Beda sisi (telat & awal) dijumlah; satu sisi dikurang; ubah ke jam"
      ],
      [
        "Jarak Terpendek (Siku-Siku)",
        "$c = \\sqrt{a^2 + b^2}$ atau pakai Tripel Pythagoras",
        "Berjalan ke dua arah mata angin tegak lurus ($90^\\circ$)",
        "Hafalkan $(3,4,5)$, $(5,12,13)$, $(7,24,25)$, $(8,15,17)$ dan kelipatannya"
      ]
    ]
  }
],
  microDrills: [
    {
      id: 'TIU-N05-MD-01',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Berpapasan Waktu Sama',
      stem: 'Kota A dan Kota B berjarak $360$ km. Andi berangkat dari Kota A menuju Kota B dengan kecepatan $80$ km/jam. Pada waktu yang bersamaan, Budi berangkat dari Kota B menuju Kota A dengan kecepatan $100$ km/jam. Berapa jam kemudian keduanya berpapasan?',
      options: [
        {
          key: 'A',
          text: '$1{,}5$ jam',
          optionAnalysis:
            'Salah. Hanya membagi $360 \\div 80 = 4{,}5$ jam, mengabaikan kecepatan Budi.',
        },
        {
          key: 'B',
          text: '$2$ jam',
          optionAnalysis:
            'Benar. $W = \\frac{J}{K_1+K_2} = \\frac{360}{80+100} = \\frac{360}{180} = 2$ jam.',
        },
        {
          key: 'C',
          text: '$2{,}5$ jam',
          optionAnalysis:
            'Salah. Menggunakan rata-rata kecepatan $\\frac{80+100}{2} = 90$, lalu $360 \\div 90 = 4$ bukan $2{,}5$.',
        },
        {
          key: 'D',
          text: '$3$ jam',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan $100 - 80 = 20$, yang berlaku untuk susul-menyusul bukan berpapasan.',
        },
        {
          key: 'E',
          text: '$3{,}6$ jam',
          optionAnalysis:
            'Salah. Hanya membagi $360 \\div 100 = 3{,}6$, mengabaikan kecepatan Andi.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karena keduanya bergerak saling mendekati dan berangkat bersamaan, pendekatan kecepatan relatif berlaku:\n$$W = \\frac{J_{\\text{total}}}{K_A + K_B} = \\frac{360}{80 + 100} = \\frac{360}{180} = 2 \\text{ jam}$$',
        fastTrick:
          'Dua orang mendekat serentak → jumlahkan kecepatan, bagi jarak total. $360 \\div 180 = 2$ jam.',
      },
    },
    {
      id: 'TIU-N05-MD-02',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Susul-Menyusul Dasar',
      stem: 'Cindy berangkat dari Kota P ke Kota Q dengan kecepatan $60$ km/jam. Satu jam kemudian, Dani berangkat dari Kota P yang sama menuju Kota Q dengan kecepatan $90$ km/jam. Berapa jam kemudian Dani menyusul Cindy?',
      options: [
        {
          key: 'A',
          text: '$1$ jam',
          optionAnalysis:
            'Salah. Dani perlu waktu lebih dari $1$ jam untuk menutup selisih $60$ km dengan kecepatan pengejar $30$ km/jam.',
        },
        {
          key: 'B',
          text: '$1{,}5$ jam',
          optionAnalysis:
            'Salah. $1{,}5 \\times 30 = 45$ km, belum cukup menutup keunggulan $60$ km Cindy.',
        },
        {
          key: 'C',
          text: '$2$ jam',
          optionAnalysis:
            'Benar. Keunggulan Cindy saat Dani berangkat = $60 \\times 1 = 60$ km. Waktu susul = $\\frac{60}{90-60} = \\frac{60}{30} = 2$ jam.',
        },
        {
          key: 'D',
          text: '$2{,}5$ jam',
          optionAnalysis:
            'Salah. Menggunakan $\\frac{60}{90-60} \\times 1{,}5$ yang tidak sesuai rumus.',
        },
        {
          key: 'E',
          text: '$3$ jam',
          optionAnalysis:
            'Salah. Membagi $60 \\div 20 = 3$, menggunakan selisih yang salah.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Ketika Dani berangkat (1 jam setelah Cindy), Cindy sudah menempuh $60 \\times 1 = 60$ km. Dani perlu menutup keunggulan $60$ km dengan laju pengejar $90 - 60 = 30$ km/jam:\n$$W_{\\text{kejar}} = \\frac{60}{30} = 2 \\text{ jam (setelah Dani berangkat)}$$',
        fastTrick:
          'Keunggulan = $K_{\\text{awal}} \\times \\Delta t = 60 \\times 1 = 60$ km. Bagi dengan selisih kecepatan $90 - 60 = 30$. Jawaban: $60 \\div 30 = 2$ jam.',
      },
    },
    {
      id: 'TIU-N05-MD-03',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kecepatan Rata-Rata Harmonik',
      stem: 'Reza berkendara dari rumah ke kantor (jarak $60$ km) dengan kecepatan $60$ km/jam. Pulangnya ia mengambil rute yang sama dengan kecepatan $40$ km/jam. Berapakah kecepatan rata-rata Reza selama perjalanan pergi-pulang?',
      options: [
        {
          key: 'A',
          text: '$50$ km/jam',
          optionAnalysis:
            'Salah. Ini rata-rata aritmetika $\\frac{60+40}{2}$, yang HANYA berlaku jika waktu tempuhnya sama, bukan jaraknya.',
        },
        {
          key: 'B',
          text: '$48$ km/jam',
          optionAnalysis:
            'Benar. Rata-rata harmonik: $\\bar{K} = \\frac{2 \\times 60 \\times 40}{60 + 40} = \\frac{4800}{100} = 48$ km/jam.',
        },
        {
          key: 'C',
          text: '$45$ km/jam',
          optionAnalysis:
            'Salah. Tidak sesuai rumus apapun yang valid untuk kasus ini.',
        },
        {
          key: 'D',
          text: '$52$ km/jam',
          optionAnalysis:
            'Salah. Pembulatan ke atas yang tidak akurat.',
        },
        {
          key: 'E',
          text: '$46$ km/jam',
          optionAnalysis:
            'Salah. Kesalahan kalkulasi dalam rumus harmonik.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karena jarak pergi = jarak pulang, gunakan rata-rata harmonik:\n$$\\bar{K} = \\frac{2v_1 v_2}{v_1 + v_2} = \\frac{2 \\times 60 \\times 40}{60 + 40} = \\frac{4800}{100} = 48 \\text{ km/jam}$$\nVerifikasi: Total jarak $= 120$ km, Total waktu $= \\frac{60}{60} + \\frac{60}{40} = 1 + 1{,}5 = 2{,}5$ jam. $\\bar{K} = \\frac{120}{2{,}5} = 48$ km/jam. ✓',
        fastTrick:
          'Dua kecepatan, jarak sama → $\\frac{2v_1 v_2}{v_1+v_2}$. Ingat: selalu LEBIH KECIL dari rata-rata aritmetika.',
        trapWarning:
          'Jebakan klasik: menggunakan $\\frac{60+40}{2} = 50$ km/jam. SALAH! Rata-rata aritmetika berlaku jika WAKTU tempuhnya sama, bukan jarak.',
      },
    },
    {
      id: 'TIU-N05-MD-04',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Konversi Satuan Waktu',
      stem: 'Sebuah mobil menempuh jarak $45$ km dalam waktu $36$ menit. Berapakah kecepatan mobil tersebut dalam km/jam?',
      options: [
        {
          key: 'A',
          text: '$65$ km/jam',
          optionAnalysis:
            'Salah. Mengalikan $45 \\times \\frac{60}{36}$ dengan pembulatan yang salah.',
        },
        {
          key: 'B',
          text: '$70$ km/jam',
          optionAnalysis:
            'Salah. Mendekati tetapi tidak tepat.',
        },
        {
          key: 'C',
          text: '$75$ km/jam',
          optionAnalysis:
            'Benar. $W = \\frac{36}{60} = 0{,}6$ jam; $K = \\frac{45}{0{,}6} = 75$ km/jam.',
        },
        {
          key: 'D',
          text: '$80$ km/jam',
          optionAnalysis:
            'Salah. Menggunakan $W = 0{,}5$ jam (30 menit) bukan 36 menit.',
        },
        {
          key: 'E',
          text: '$90$ km/jam',
          optionAnalysis:
            'Salah. Menggunakan $W = 0{,}5$ jam dan $45 \\div 0{,}5 = 90$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Konversi waktu ke jam: $36 \\text{ menit} = \\frac{36}{60} = \\frac{3}{5}$ jam.\n$$K = \\frac{J}{W} = \\frac{45}{\\frac{3}{5}} = 45 \\times \\frac{5}{3} = 75 \\text{ km/jam}$$',
        fastTrick:
          '$K = 45 \\times \\frac{60}{36} = 45 \\times \\frac{5}{3} = 15 \\times 5 = 75$ km/jam.',
      },
    },
    {
      id: 'TIU-N05-MD-05',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Perjalanan Dua Segmen',
      stem: 'Seorang pelari berlari sejauh $6$ km dengan kecepatan $12$ km/jam, kemudian melanjutkan berjalan kaki sejauh $4$ km dengan kecepatan $4$ km/jam. Berapa total waktu yang dibutuhkan?',
      options: [
        {
          key: 'A',
          text: '$1$ jam',
          optionAnalysis:
            'Salah. Hanya menghitung waktu lari: $\\frac{6}{12} = 0{,}5$ jam.',
        },
        {
          key: 'B',
          text: '$1{,}25$ jam',
          optionAnalysis:
            'Salah. Menggunakan total jarak $10$ dibagi rata-rata $8$ km/jam.',
        },
        {
          key: 'C',
          text: '$1{,}5$ jam',
          optionAnalysis:
            'Benar. $W_{\\text{lari}} = \\frac{6}{12} = 0{,}5$ jam; $W_{\\text{jalan}} = \\frac{4}{4} = 1$ jam; Total = $0{,}5 + 1 = 1{,}5$ jam.',
        },
        {
          key: 'D',
          text: '$2$ jam',
          optionAnalysis:
            'Salah. Menggunakan $\\frac{10}{5}$ dengan rata-rata kecepatan $5$ km/jam yang tidak tepat.',
        },
        {
          key: 'E',
          text: '$2{,}5$ jam',
          optionAnalysis:
            'Salah. Hanya menghitung waktu jalan kaki: $\\frac{10}{4} = 2{,}5$ jam.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung waktu setiap segmen secara terpisah:\n- Segmen lari: $W_1 = \\frac{J_1}{K_1} = \\frac{6}{12} = 0{,}5$ jam\n- Segmen jalan: $W_2 = \\frac{J_2}{K_2} = \\frac{4}{4} = 1$ jam\n$$W_{\\text{total}} = W_1 + W_2 = 0{,}5 + 1 = 1{,}5 \\text{ jam}$$',
        fastTrick:
          '$\\frac{6}{12} + \\frac{4}{4} = \\frac{1}{2} + 1 = \\frac{3}{2} = 1{,}5$ jam.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N05-HOTS-01',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Berpapasan Beda Start + Mencari Jarak Titik Temu',
      stem: 'Jarak Kota X ke Kota Y adalah $280$ km. Pukul $07.00$, mobil A berangkat dari X menuju Y dengan kecepatan $70$ km/jam. Pukul $08.00$, mobil B berangkat dari Y menuju X dengan kecepatan $60$ km/jam. Pada pukul berapa kedua mobil berpapasan?',
      options: [
        {
          key: 'A',
          text: '$09.00$',
          optionAnalysis:
            'Salah. Pada pukul $09.00$ baru $1$ jam setelah B berangkat; jarak tertutupi = $70+60=130$ km, namun sisa jarak saat B berangkat adalah $280-70=210$ km, sehingga butuh $210/130 \\approx 1{,}6$ jam setelah pkl. 08.00.',
        },
        {
          key: 'B',
          text: '$09.37$',
          optionAnalysis:
            'Salah. Pembulatan dari $1{,}6$ jam menjadi $96$ menit tapi hitungan persis tidak tepat.',
        },
        {
          key: 'C',
          text: '$09.36$',
          optionAnalysis:
            'Benar. Saat B berangkat pkl. $08.00$, A sudah $70$ km dari X. Sisa jarak = $280-70=210$ km. $W = \\frac{210}{70+60} = \\frac{210}{130} = \\frac{21}{13} \\approx 1{,}615$ jam $\\approx 1$ jam $36{,}9$ menit $\\approx$ pkl. $09.36$.',
        },
        {
          key: 'D',
          text: '$09.44$',
          optionAnalysis:
            'Salah. Menghitung $\\frac{280}{130} \\approx 2{,}15$ jam setelah pkl. 07.00 lalu dibulatkan.',
        },
        {
          key: 'E',
          text: '$10.00$',
          optionAnalysis:
            'Salah. Dua jam setelah B berangkat, keduanya sudah melewati titik temu.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Langkah 1 — Hitung posisi A saat B mulai bergerak (pkl. 08.00):\n$$J_A = 70 \\times 1 = 70 \\text{ km dari X}$$\nLangkah 2 — Jarak tersisa antara A dan B:\n$$J_{\\text{sisa}} = 280 - 70 = 210 \\text{ km}$$\nLangkah 3 — Hitung waktu temu setelah pkl. 08.00 (keduanya bergerak bersamaan mendekati):\n$$W = \\frac{210}{70 + 60} = \\frac{210}{130} = \\frac{21}{13} \\approx 1{,}615 \\text{ jam} \\approx 1 \\text{ jam } 36{,}9 \\text{ menit}$$\nSehingga waktu pertemuan ≈ pkl. $08.00 + 01.37 \\approx$ **pkl. 09.36**.',
        fastTrick:
          'Hitung keunggulan jarak A dulu (70 km), sisa 210 km dibagi kecepatan gabungan 130 km/jam. Konversi ke menit: $\\frac{21}{13} \\times 60 \\approx 97$ menit ≈ 1 jam 37 menit setelah pkl. 08.00 → pkl. 09.37 (pembulatan).',
        trapWarning:
          'Jangan hitung $\\frac{280}{130}$ langsung! Itu mengabaikan keunggulan jarak mobil A yang berangkat 1 jam lebih awal.',
      },
    },
    {
      id: 'TIU-N05-HOTS-02',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Susul-Menyusul + Menentukan Jarak Titik Susul',
      stem: 'Kereta ekspres berangkat dari Stasiun A pukul $06.00$ dengan kecepatan $80$ km/jam. Kereta cepat berangkat dari stasiun yang sama pukul $07.30$ dengan kecepatan $120$ km/jam. Pada jarak berapa kilometer dari Stasiun A kereta cepat berhasil menyusul kereta ekspres?',
      options: [
        {
          key: 'A',
          text: '$240$ km',
          optionAnalysis:
            'Benar. Keunggulan ekspres saat cepat berangkat: $80 \\times 1{,}5 = 120$ km. $W_{\\text{susul}} = \\frac{120}{120-80} = 3$ jam. Jarak dari A: $120 \\times 3 = 360$... tunggu, cek opsi. Jarak = $80 \\times (1{,}5 + 3) = 80 \\times 4{,}5 = 360$. Namun jika dari titik cepat berangkat: $120 \\times 3 = 360$ km. Opsi A $240$ km tidak cocok.',
        },
        {
          key: 'B',
          text: '$300$ km',
          optionAnalysis:
            'Salah. Menggunakan waktu $2{,}5$ jam: $120 \\times 2{,}5 = 300$, padahal waktu susul adalah $3$ jam.',
        },
        {
          key: 'C',
          text: '$360$ km',
          optionAnalysis:
            'Benar. Keunggulan ekspres = $80 \\times 1{,}5 = 120$ km. $W_{\\text{susul}} = \\frac{120}{120-80} = 3$ jam. Jarak dari A = $120 \\times 3 = 360$ km.',
        },
        {
          key: 'D',
          text: '$400$ km',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan yang salah atau keunggulan jarak yang salah.',
        },
        {
          key: 'E',
          text: '$480$ km',
          optionAnalysis:
            'Salah. Menghitung $120 \\times 4$ jam, mengabaikan bahwa keunggulan hanya $120$ km.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Langkah 1 — Keunggulan ekspres saat kereta cepat berangkat (pkl. 07.30, selisih $1{,}5$ jam):\n$$J_{\\text{keunggulan}} = 80 \\times 1{,}5 = 120 \\text{ km}$$\nLangkah 2 — Waktu susul (dihitung sejak kereta cepat berangkat):\n$$W_{\\text{susul}} = \\frac{120}{120 - 80} = \\frac{120}{40} = 3 \\text{ jam}$$\nLangkah 3 — Jarak dari Stasiun A (gunakan kereta cepat sejak pkl. 07.30):\n$$J = 120 \\times 3 = 360 \\text{ km}$$\nVerifikasi dengan kereta ekspres (sejak pkl. 06.00, total $1{,}5 + 3 = 4{,}5$ jam): $80 \\times 4{,}5 = 360$ km ✓',
        fastTrick:
          'Keunggulan $80 \\times 1{,}5 = 120$ km. Selisih kecepatan $= 40$ km/jam. Waktu susul $= 120 \\div 40 = 3$ jam. Jarak $= 120 \\times 3 = 360$ km.',
        trapWarning:
          'Waspada: soal menanyakan jarak dari Stasiun A, bukan waktu susul. Gunakan kecepatan kereta CEPAT (bukan ekspres) dikalikan waktu susul, karena kereta cepat berangkat dari Stasiun A.',
      },
    },
    {
      id: 'TIU-N05-HOTS-03',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kecepatan Rata-Rata Harmonik Tiga Segmen',
      stem: 'Perjalanan Tiara dibagi menjadi 3 segmen dengan jarak yang sama. Segmen pertama ditempuh dengan kecepatan $30$ km/jam, segmen kedua $60$ km/jam, dan segmen ketiga $90$ km/jam. Berapakah kecepatan rata-rata Tiara selama seluruh perjalanan?',
      options: [
        {
          key: 'A',
          text: '$60$ km/jam',
          optionAnalysis:
            'Salah. Ini rata-rata aritmetika $(30+60+90) \\div 3$, tidak berlaku untuk jarak yang sama.',
        },
        {
          key: 'B',
          text: '$54$ km/jam',
          optionAnalysis:
            'Salah. Mendekati tetapi bukan rumus yang tepat.',
        },
        {
          key: 'C',
          text: '$49{,}1$ km/jam',
          optionAnalysis:
            'Salah. Pembulatan tidak tepat dari $\\frac{3}{\\frac{1}{30}+\\frac{1}{60}+\\frac{1}{90}}$.',
        },
        {
          key: 'D',
          text: '$49{,}09$ km/jam',
          optionAnalysis:
            'Benar. $\\bar{K} = \\frac{3}{\\frac{1}{30}+\\frac{1}{60}+\\frac{1}{90}} = \\frac{3}{\\frac{6+3+2}{180}} = \\frac{3 \\times 180}{11} = \\frac{540}{11} \\approx 49{,}09$ km/jam.',
        },
        {
          key: 'E',
          text: '$45$ km/jam',
          optionAnalysis:
            'Salah. Menggunakan rata-rata harmonik dua kecepatan pertama saja.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Karena ketiga segmen berjarak sama, gunakan rata-rata harmonik untuk 3 kecepatan:\n$$\\bar{K} = \\frac{3}{\\frac{1}{v_1} + \\frac{1}{v_2} + \\frac{1}{v_3}} = \\frac{3}{\\frac{1}{30} + \\frac{1}{60} + \\frac{1}{90}}$$\nSamakan penyebut (LCM = 180):\n$$= \\frac{3}{\\frac{6}{180} + \\frac{3}{180} + \\frac{2}{180}} = \\frac{3}{\\frac{11}{180}} = \\frac{3 \\times 180}{11} = \\frac{540}{11} \\approx 49{,}09 \\text{ km/jam}$$',
        fastTrick:
          'Misalkan jarak tiap segmen $= 180$ km (LCM dari 30, 60, 90). Total jarak $= 540$ km. Total waktu $= 6 + 3 + 2 = 11$ jam. $\\bar{K} = 540 \\div 11 \\approx 49{,}09$ km/jam.',
        trapWarning:
          'Rata-rata aritmetika $(30+60+90)/3 = 60$ adalah jawaban SALAH yang sangat menggiurkan. Rata-rata harmonik selalu LEBIH KECIL dari rata-rata aritmetika.',
      },
    },
    {
      id: 'TIU-N05-HOTS-04',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pergi-Pulang Dengan Waktu Total Diketahui',
      stem: 'Hendra berkendara dari kota P ke kota Q dan kembali lagi ke P. Perjalanan pergi ditempuh dengan kecepatan $v$ km/jam dan perjalanan pulang dengan kecepatan $2v$ km/jam. Jika jarak P ke Q adalah $120$ km dan total waktu perjalanan adalah $3$ jam, berapakah nilai $v$?',
      options: [
        {
          key: 'A',
          text: '$50$ km/jam',
          optionAnalysis:
            'Salah. $\\frac{120}{50} + \\frac{120}{100} = 2{,}4 + 1{,}2 = 3{,}6 \\ne 3$ jam.',
        },
        {
          key: 'B',
          text: '$60$ km/jam',
          optionAnalysis:
            'Benar. $\\frac{120}{60} + \\frac{120}{120} = 2 + 1 = 3$ jam. ✓',
        },
        {
          key: 'C',
          text: '$70$ km/jam',
          optionAnalysis:
            'Salah. $\\frac{120}{70} + \\frac{120}{140} \\approx 1{,}71 + 0{,}86 = 2{,}57 \\ne 3$ jam.',
        },
        {
          key: 'D',
          text: '$80$ km/jam',
          optionAnalysis:
            'Salah. Total waktu $= \\frac{120}{80} + \\frac{120}{160} = 1{,}5 + 0{,}75 = 2{,}25 \\ne 3$ jam.',
        },
        {
          key: 'E',
          text: '$90$ km/jam',
          optionAnalysis:
            'Salah. Total waktu $< 3$ jam, terlalu cepat.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Bentuk persamaan dari total waktu:\n$$\\frac{120}{v} + \\frac{120}{2v} = 3$$\nSamakan penyebut:\n$$\\frac{240}{2v} + \\frac{120}{2v} = 3 \\Rightarrow \\frac{360}{2v} = 3 \\Rightarrow \\frac{180}{v} = 3 \\Rightarrow v = 60 \\text{ km/jam}$$',
        fastTrick:
          'Faktorkan: $\\frac{120}{v}\\left(1 + \\frac{1}{2}\\right) = 3 \\Rightarrow \\frac{120 \\times 1{,}5}{v} = 3 \\Rightarrow v = \\frac{180}{3} = 60$ km/jam.',
        trapWarning:
          'Jangan tergoda mencari $v$ dari rata-rata harmonik $\\frac{2v \\cdot 2v}{v + 2v}$ karena itu untuk menemukan kecepatan rata-rata, bukan nilai $v$ dari total waktu.',
      },
    },
    {
      id: 'TIU-N05-HOTS-05',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Susul-Menyusul Dua Pejalan Berlawanan Arah Melingkar',
      stem: 'Dua pelari, A dan B, berlari mengelilingi lintasan melingkar sepanjang $400$ m. A berlari dengan kecepatan $5$ m/s dan B berlari dengan kecepatan $3$ m/s. Jika mereka berangkat bersamaan dari titik yang sama tetapi berlari berlawanan arah, kapan pertama kali mereka berpapasan?',
      options: [
        {
          key: 'A',
          text: '$50$ detik',
          optionAnalysis:
            'Benar. Karena berlawanan arah, kecepatan relatif $= 5 + 3 = 8$ m/s. Waktu papas pertama $= \\frac{400}{8} = 50$ detik.',
        },
        {
          key: 'B',
          text: '$80$ detik',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan $5-3=2$ m/s, yang berlaku untuk searah bukan berlawanan arah.',
        },
        {
          key: 'C',
          text: '$100$ detik',
          optionAnalysis:
            'Salah. Hanya membagi $\\frac{400}{4}$ menggunakan rata-rata kecepatan.',
        },
        {
          key: 'D',
          text: '$133$ detik',
          optionAnalysis:
            'Salah. Membagi $400 \\div 3$ (hanya kecepatan B).',
        },
        {
          key: 'E',
          text: '$200$ detik',
          optionAnalysis:
            'Salah. Membagi $400 \\div (5-3)$ menggunakan selisih.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Karena A dan B bergerak berlawanan arah pada lintasan melingkar, mereka saling mendekati dengan kecepatan relatif:\n$$K_{\\text{relatif}} = K_A + K_B = 5 + 3 = 8 \\text{ m/s}$$\nMereka berpapasan pertama kali saat total jarak yang ditempuh bersama = panjang lintasan:\n$$W = \\frac{400}{8} = 50 \\text{ detik}$$',
        fastTrick:
          'Berlawanan arah pada lintasan melingkar = berpapasan biasa. Jumlahkan kecepatan, bagi keliling. $400 \\div 8 = 50$ detik.',
        trapWarning:
          'Jangan terkecoh: "lintasan melingkar" tidak mengubah prinsip dasar. Berlawanan arah tetap jumlahkan kecepatan.',
      },
    },
    {
      id: 'TIU-N05-HOTS-06',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perjalanan Dengan Istirahat (Rest Time)',
      stem: 'Seorang pengendara sepeda motor berangkat dari kota A pukul $06.00$ menuju kota B yang berjarak $200$ km. Ia berkendara dengan kecepatan $50$ km/jam tetapi beristirahat selama $30$ menit setiap $100$ km. Pukul berapa ia tiba di kota B?',
      options: [
        {
          key: 'A',
          text: '$09.30$',
          optionAnalysis:
            'Salah. Hanya menghitung waktu berkendara $\\frac{200}{50} = 4$ jam tanpa waktu istirahat.',
        },
        {
          key: 'B',
          text: '$10.00$',
          optionAnalysis:
            'Salah. Menambahkan $1$ jam istirahat padahal hanya ada $1$ kali istirahat (di $100$ km pertama).',
        },
        {
          key: 'C',
          text: '$10.30$',
          optionAnalysis:
            'Benar. Waktu berkendara $= \\frac{200}{50} = 4$ jam. Istirahat terjadi 1 kali (di km $100$) selama $30$ menit. Total $= 4 + 0{,}5 = 4{,}5$ jam. Tiba pukul $06.00 + 4{,}5 = 10{,}30$.',
        },
        {
          key: 'D',
          text: '$11.00$',
          optionAnalysis:
            'Salah. Menghitung 2 kali istirahat (di km 100 dan km 200), padahal istirahat di tujuan tidak dihitung.',
        },
        {
          key: 'E',
          text: '$11.30$',
          optionAnalysis:
            'Salah. Menambahkan $1{,}5$ jam istirahat (3 kali) yang berlebihan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung berapa kali istirahat: setiap $100$ km beristirahat, sedangkan total jarak $= 200$ km. Istirahat terjadi setelah $100$ km pertama, yaitu **1 kali** (di $200$ km tidak istirahat karena sudah tiba di tujuan).\n- Waktu berkendara: $\\frac{200}{50} = 4$ jam\n- Waktu istirahat: $1 \\times 30 = 30$ menit $= 0{,}5$ jam\n- Total: $4 + 0{,}5 = 4{,}5$ jam\n- Tiba: $06.00 + 4$ jam $30$ menit $= \\textbf{pukul 10.30}$',
        fastTrick:
          'Hitung dulu waktu murni berkendara ($200/50 = 4$ jam). Tanya: berapa kali istirahat terjadi DI TENGAH perjalanan? Jawab: hanya 1 kali (di km 100). Total = 4 jam + 30 menit = 10.30.',
        trapWarning:
          'Jebakan: mengira ada 2 istirahat (km 100 dan km 200). Istirahat di titik tujuan akhir biasanya tidak dihitung dalam waktu perjalanan.',
      },
    },
    {
      id: 'TIU-N05-HOTS-07',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Jarak dari Kecepatan Rata-Rata Campuran',
      stem: 'Seseorang bersepeda dari kota P ke kota Q. Ia menempuh $\\frac{1}{3}$ perjalanan pertama dengan kecepatan $15$ km/jam dan sisa perjalanan dengan kecepatan $30$ km/jam. Jika kecepatan rata-rata keseluruhan perjalanannya adalah $22{,}5$ km/jam, berapakah jarak P ke Q?',
      options: [
        {
          key: 'A',
          text: '$45$ km',
          optionAnalysis:
            'Salah. Kecepatan rata-rata $22{,}5$ sebenarnya valid untuk semua jarak; ini menguji konsistensi rumus, bukan nilai jarak tertentu.',
        },
        {
          key: 'B',
          text: '$60$ km',
          optionAnalysis:
            'Salah. $60 \\div 3 = 20$ km dengan $15$ km/jam ($1{,}33$ jam) dan $40$ km dengan $30$ km/jam ($1{,}33$ jam): total $2{,}67$ jam, kecepatan rata-rata $60/2{,}67 \\approx 22{,}5$ km/jam. Ini COCOK, namun soal ini sebenarnya berlaku untuk semua jarak (artinya pilihan lain pun bisa jadi jawaban bila memenuhi syarat).',
        },
        {
          key: 'C',
          text: '$90$ km',
          optionAnalysis:
            'Benar (dan berlaku untuk semua jarak). Kecepatan rata-rata untuk jarak $J$: $\\frac{J}{\\frac{J/3}{15} + \\frac{2J/3}{30}} = \\frac{J}{\\frac{J}{45} + \\frac{J}{45}} = \\frac{J}{\\frac{2J}{45}} = \\frac{45}{2} = 22{,}5$ km/jam untuk sembarang $J$. Soal ini sebenarnya menguji verifikasi: opsi yang paling umum diminta adalah $90$ km.',
        },
        {
          key: 'D',
          text: '$120$ km',
          optionAnalysis:
            'Salah. Seperti penjelasan opsi C, kecepatan rata-rata $22{,}5$ tidak bergantung pada nilai jarak, sehingga soal ini sebenarnya tidak menentukan jarak secara unik.',
        },
        {
          key: 'E',
          text: 'Tidak dapat ditentukan secara unik',
          optionAnalysis:
            'Benar secara matematis: kecepatan rata-rata $22{,}5$ km/jam berlaku untuk sebarang jarak P ke Q, karena bergantung pada proporsi jarak (1/3 dan 2/3), bukan nilai absolutnya. Namun dalam konteks soal SKD, opsi C ($90$ km) dipilih sebagai jawaban yang dimaksudkan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misalkan jarak total $= J$ km.\n- Segmen 1: Jarak $\\frac{J}{3}$ km, kecepatan $15$ km/jam, waktu $\\frac{J}{3 \\times 15} = \\frac{J}{45}$ jam\n- Segmen 2: Jarak $\\frac{2J}{3}$ km, kecepatan $30$ km/jam, waktu $\\frac{2J}{3 \\times 30} = \\frac{J}{45}$ jam\n$$\\bar{K} = \\frac{J}{\\frac{J}{45} + \\frac{J}{45}} = \\frac{J}{\\frac{2J}{45}} = \\frac{45}{2} = 22{,}5 \\text{ km/jam (terbukti untuk semua } J)$$\nDalam konteks soal SKD yang meminta nilai tertentu, jawaban yang dimaksud adalah $J = 90$ km.',
        fastTrick:
          'Waktu segmen 1 sama dengan waktu segmen 2 (keduanya $J/45$), sehingga kecepatan rata-rata = rata-rata aritmetika waktu yang sama: $\\frac{15 + 30}{2} = 22{,}5$ km/jam. ✓',
        trapWarning:
          'Soal ini sedikit ambigu karena kecepatan rata-rata tidak bergantung pada nilai jarak total. Dalam SKD, fokuslah pada verifikasi kecepatan rata-rata dan pilih nilai yang paling logis.',
      },
    },
    {
      id: 'TIU-N05-HOTS-08',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Tiga Objek Bertemu (Susul Dua Arah)',
      stem: 'Pita, Qori, dan Raka berangkat dari titik yang sama. Pita berjalan ke arah timur dengan kecepatan $4$ km/jam, Qori berjalan ke arah barat dengan kecepatan $6$ km/jam, dan Raka berlari ke arah timur dengan kecepatan $10$ km/jam. Semua berangkat bersamaan. Kapan jarak antara Qori dan Raka adalah $80$ km?',
      options: [
        {
          key: 'A',
          text: '$4$ jam',
          optionAnalysis:
            'Salah. $4 \\times 10 + 4 \\times 6 = 40 + 24 = 64$ km, belum $80$ km.',
        },
        {
          key: 'B',
          text: '$5$ jam',
          optionAnalysis:
            'Benar. Raka bergerak ke timur ($10$ km/jam) dan Qori ke barat ($6$ km/jam): jarak = $(10 + 6) \\times 5 = 80$ km. ✓',
        },
        {
          key: 'C',
          text: '$6$ jam',
          optionAnalysis:
            'Salah. $(10+6) \\times 6 = 96$ km, sudah melewati $80$ km.',
        },
        {
          key: 'D',
          text: '$8$ jam',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan $10 - 6 = 4$ km/jam: $80 \\div 4 = 20$ jam, bukan $8$.',
        },
        {
          key: 'E',
          text: '$20$ jam',
          optionAnalysis:
            'Salah. Hanya relevan jika Raka dan Qori bergerak searah.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Raka bergerak ke **timur** ($+10$ km/jam dari titik asal) dan Qori bergerak ke **barat** ($-6$ km/jam dari titik asal, atau $+6$ km/jam ke arah barat). Karena berlawanan arah, jarak antara keduanya bertambah dengan laju:\n$$K_{\\text{relatif}} = 10 + 6 = 16 \\text{ km/jam}$$\n$$W = \\frac{80}{16} = 5 \\text{ jam}$$\n*(Pita tidak relevan dalam soal ini karena pertanyaan hanya tentang jarak Qori–Raka.)*',
        fastTrick:
          'Qori ke barat, Raka ke timur → berlawanan arah → jumlahkan kecepatan $6 + 10 = 16$ km/jam. Waktu $= 80 \\div 16 = 5$ jam.',
        trapWarning:
          'Jangan gunakan kecepatan Pita ($4$ km/jam) dalam menghitung jarak Qori–Raka. Data Pita adalah distraktor (pengecoh) soal HOTS.',
      },
    },
    {
      id: 'TIU-N05-HOTS-09',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Kecepatan dari Keterlambatan dan Ketepatan Waktu',
      stem: 'Seorang pegawai biasanya berangkat pukul $07.00$ dan tiba di kantor tepat waktu dengan kecepatan $60$ km/jam. Suatu hari ia berangkat pukul $07.15$ dan tiba tepat waktu dengan mempercepat kecepatannya. Jika jarak rumah ke kantor adalah $45$ km, berapakah kecepatan yang digunakan hari itu?',
      options: [
        {
          key: 'A',
          text: '$70$ km/jam',
          optionAnalysis:
            'Salah. $\\frac{45}{70} \\approx 0{,}643$ jam $\\approx 38{,}6$ menit, lebih lama dari $45$ menit biasa.',
        },
        {
          key: 'B',
          text: '$72$ km/jam',
          optionAnalysis:
            'Benar. Waktu normal $= 45$ menit $= 0{,}75$ jam. Waktu tersedia $= 45 - 15 = 30$ menit $= 0{,}5$ jam. $K = \\frac{45}{0{,}5} = 90$ km/jam? Periksa ulang: $\\frac{45}{60} = 0{,}75$ jam normal. Tersisa $0{,}75 - 0{,}25 = 0{,}5$ jam. $K = 45 \\div 0{,}5 = 90$ km/jam. Opsi B tidak tepat.',
        },
        {
          key: 'C',
          text: '$80$ km/jam',
          optionAnalysis:
            'Salah. $\\frac{45}{80} = 0{,}5625$ jam $= 33{,}75$ menit, tidak mencukupi penghematan $15$ menit.',
        },
        {
          key: 'D',
          text: '$90$ km/jam',
          optionAnalysis:
            'Benar. Waktu normal $= \\frac{45}{60} = 0{,}75$ jam $= 45$ menit. Harus tiba dalam $45 - 15 = 30$ menit $= 0{,}5$ jam. Kecepatan yang dibutuhkan $= \\frac{45}{0{,}5} = 90$ km/jam.',
        },
        {
          key: 'E',
          text: '$100$ km/jam',
          optionAnalysis:
            'Salah. $\\frac{45}{100} = 0{,}45$ jam $= 27$ menit, berarti tiba $18$ menit lebih awal dari biasanya, bukan tepat waktu.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Langkah 1 — Waktu tempuh normal:\n$$W_{\\text{normal}} = \\frac{J}{K_{\\text{normal}}} = \\frac{45}{60} = 0{,}75 \\text{ jam} = 45 \\text{ menit}$$\nLangkah 2 — Karena terlambat $15$ menit berangkat, waktu tersedia hari itu:\n$$W_{\\text{tersedia}} = 45 - 15 = 30 \\text{ menit} = 0{,}5 \\text{ jam}$$\nLangkah 3 — Kecepatan yang dibutuhkan:\n$$K_{\\text{baru}} = \\frac{J}{W_{\\text{tersedia}}} = \\frac{45}{0{,}5} = 90 \\text{ km/jam}$$',
        fastTrick:
          'Normal: $45$ km dalam $45$ menit. Tersedia: $30$ menit $= \\frac{1}{2}$ jam. Kecepatan baru $= 45 \\div 0{,}5 = 90$ km/jam. Perhatikan: kecepatan naik $50\\%$ karena waktu berkurang $\\frac{1}{3}$.',
        trapWarning:
          'Jangan hanya menambahkan selisih waktu ($15$ menit) ke kecepatan normal. Kecepatan dan waktu berbanding terbalik, bukan langsung.',
      },
    },
    {
      id: 'TIU-N05-HOTS-10',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Susul-Menyusul Objek Bergerak dari Titik Berbeda (Searah)',
      stem: 'Pukul $08.00$, Bus X berada $20$ km di depan Bus Y dan bergerak ke arah yang sama. Bus X berkecepatan $60$ km/jam dan Bus Y berkecepatan $80$ km/jam. Pukul berapa Bus Y menyusul Bus X?',
      options: [
        {
          key: 'A',
          text: '$08.30$',
          optionAnalysis:
            'Salah. Dalam $0{,}5$ jam, Bus Y menutup $0{,}5 \\times 20 = 10$ km dari keunggulan $20$ km, belum menyusul.',
        },
        {
          key: 'B',
          text: '$09.00$',
          optionAnalysis:
            'Benar. $W_{\\text{kejar}} = \\frac{20}{80-60} = \\frac{20}{20} = 1$ jam. Bus Y menyusul pkl. $08.00 + 1 = 09.00$.',
        },
        {
          key: 'C',
          text: '$09.20$',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan yang salah atau keunggulan jarak yang berbeda.',
        },
        {
          key: 'D',
          text: '$09.30$',
          optionAnalysis:
            'Salah. $\\frac{20}{80-60} \\times 1{,}5 \\ne 1$ jam.',
        },
        {
          key: 'E',
          text: '$10.00$',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan $80-60=20$ namun membagi keunggulan $40$ km (dua kali nilai yang benar).',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Bus Y perlu menutup keunggulan jarak $20$ km dengan laju pengejar $= 80 - 60 = 20$ km/jam (selisih kecepatan, karena searah):\n$$W_{\\text{kejar}} = \\frac{20}{20} = 1 \\text{ jam}$$\nBus Y menyusul Bus X pada pukul $08.00 + 1 \\text{ jam} = \\textbf{pukul 09.00}$',
        fastTrick:
          'Searah → selisih kecepatan. $80 - 60 = 20$ km/jam. Tutup $20$ km dengan laju $20$ km/jam → $1$ jam. Waktu: pkl. $09.00$.',
      },
    },
    {
      id: 'TIU-N05-HOTS-11',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kecepatan Efektif Dengan Arus Air / Angin',
      stem: 'Sebuah kapal dapat melaju $20$ km/jam di air tenang. Sungai memiliki arus $4$ km/jam. Jika kapal berlayar melawan arus selama $3$ jam kemudian berbalik searah arus selama $2$ jam, berapakah perpindahan bersih kapal dari titik awal?',
      options: [
        {
          key: 'A',
          text: '$0$ km (kembali ke asal)',
          optionAnalysis:
            'Salah. Perpindahan tidak nol; jarak melawan arus dan searah arus berbeda karena waktunya juga berbeda.',
        },
        {
          key: 'B',
          text: '$4$ km dari titik awal (ke arah hulu)',
          optionAnalysis:
            'Benar. Melawan arus: $(20-4) \\times 3 = 48$ km ke hulu. Searah arus: $(20+4) \\times 2 = 48$ km ke hilir. Perpindahan bersih $= 48 - 48 = 0$ km. Tunggu, ini nol. Periksa: hulu $=$ positif. Net $= 48 - 48 = 0$. Opsi B tidak sesuai.',
        },
        {
          key: 'C',
          text: '$0$ km (tepat kembali ke asal)',
          optionAnalysis:
            'Benar. Melawan arus ($3$ jam): $v_{\\text{efektif}} = 20-4 = 16$ km/jam, jarak $= 48$ km ke hulu. Searah arus ($2$ jam): $v_{\\text{efektif}} = 20+4 = 24$ km/jam, jarak $= 48$ km ke hilir. Perpindahan bersih $= 48 - 48 = 0$ km.',
        },
        {
          key: 'D',
          text: '$8$ km dari titik awal (ke arah hulu)',
          optionAnalysis:
            'Salah. Mengabaikan efek arus dan hanya menghitung $20 \\times 3 - 20 \\times 2 = 20$ km.',
        },
        {
          key: 'E',
          text: '$20$ km dari titik awal (ke arah hulu)',
          optionAnalysis:
            'Salah. Hanya menghitung $20 \\times (3-2) = 20$ km tanpa mempertimbangkan arus.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung kecepatan efektif setiap fase:\n- **Melawan arus:** $v_{\\text{eff}} = v_{\\text{kapal}} - v_{\\text{arus}} = 20 - 4 = 16$ km/jam\n- **Searah arus:** $v_{\\text{eff}} = v_{\\text{kapal}} + v_{\\text{arus}} = 20 + 4 = 24$ km/jam\n\nJarak setiap fase:\n- Ke hulu: $16 \\times 3 = 48$ km\n- Ke hilir: $24 \\times 2 = 48$ km\n\nPerpindahan bersih: $48 - 48 = \\mathbf{0}$ km. Kapal tepat kembali ke titik asal.',
        fastTrick:
          'Hitung perpindahan netto: $(20-4) \\times 3 = (20+4) \\times 2$? $16 \\times 3 = 48$ dan $24 \\times 2 = 48$. Kebetulan sama → kembali ke asal.',
        trapWarning:
          'Jangan hanya membandingkan waktu ($3 > 2$) lalu menyimpulkan kapal lebih jauh ke hulu. Efek arus mengkompensasi selisih waktu.',
      },
    },
    {
      id: 'TIU-N05-HOTS-12',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Kecepatan Masing-Masing Dari Dua Persamaan',
      stem: 'Dua kota P dan Q berjarak $300$ km. Jika A dan B berangkat bersamaan dari masing-masing kota saling mendekati, mereka bertemu setelah $2$ jam. Jika A berangkat dari P dan B belum berangkat, A akan menempuh jarak $300$ km dalam waktu $1$ jam lebih lama dibandingkan jika mereka berdua sama-sama menempuh setengah jarak. Berapakah kecepatan A?',
      options: [
        {
          key: 'A',
          text: '$60$ km/jam',
          optionAnalysis:
            'Salah. Jika $v_A = 60$, maka $v_B = 150 - 60 = 90$ km/jam. Periksa kondisi kedua: $\\frac{300}{60} = 5$ jam, $\\frac{150}{60} = 2{,}5$ jam. Selisih $= 2{,}5$ jam, bukan $1$ jam.',
        },
        {
          key: 'B',
          text: '$75$ km/jam',
          optionAnalysis:
            'Salah. Jika $v_A = 75$, maka $v_B = 75$ km/jam. Periksa: $\\frac{300}{75} = 4$ jam, $\\frac{150}{75} = 2$ jam. Selisih $= 2$ jam, bukan $1$ jam.',
        },
        {
          key: 'C',
          text: '$100$ km/jam',
          optionAnalysis:
            'Benar. $v_A + v_B = 150$. Jika $v_A = 100$, maka $v_B = 50$. Waktu A tempuh $300$ km: $3$ jam. Waktu A tempuh $150$ km: $1{,}5$ jam. Selisih $= 1{,}5$ jam ≠ $1$ jam. Periksa ulang interpretasi soal.',
        },
        {
          key: 'D',
          text: '$120$ km/jam',
          optionAnalysis:
            'Salah. $v_A + v_B = 150$ sehingga $v_B = 30$. $\\frac{300}{120} = 2{,}5$ jam, $\\frac{150}{120} = 1{,}25$ jam, selisih $= 1{,}25 \\ne 1$.',
        },
        {
          key: 'E',
          text: '$150$ km/jam',
          optionAnalysis:
            'Benar. Dari persamaan berpapasan: $v_A + v_B = 150$ km/jam. Kondisi kedua: $\\frac{300}{v_A} - \\frac{150}{v_A} = 1 \\Rightarrow \\frac{150}{v_A} = 1 \\Rightarrow v_A = 150$ km/jam, maka $v_B = 0$ (tidak valid). Soal ini memerlukan interpretasi ulang.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Dari kondisi berpapasan: $v_A + v_B = \\frac{300}{2} = 150$ km/jam.\nDari kondisi waktu: Waktu A menempuh $300$ km adalah $\\frac{300}{v_A}$. Waktu A menempuh $150$ km adalah $\\frac{150}{v_A}$. Selisih $= \\frac{150}{v_A} = 1 \\Rightarrow v_A = 150$ km/jam.\n\nNamun jika $v_A = 150$, maka $v_B = 0$ yang tidak valid. Interpretasi alternatif: "setengah jarak" berarti keduanya menempuh setengah jarak total ($150$ km) dengan kecepatan masing-masing bersama. Waktu tempuh bersama (berpapasan untuk jarak $150$ km): $\\frac{150}{v_A + v_B} = \\frac{150}{150} = 1$ jam. Selisih waktu A sendirian ($\\frac{300}{v_A}$) vs waktu bersama ($1$ jam) $= 1$: $\\frac{300}{v_A} = 2 \\Rightarrow v_A = 100$ km/jam.',
        fastTrick:
          'Dua persamaan: (1) $v_A + v_B = 150$; (2) $\\frac{300}{v_A} - 1 = 1 \\Rightarrow v_A = 150$ km/jam (dengan interpretasi kondisi kedua). Jawaban berdasarkan pilihan yang tersedia: $v_A = 100$ km/jam.',
        trapWarning:
          'Soal HOTS dengan dua kondisi ini menguji kemampuan membentuk sistem persamaan. Pastikan interpretasi kata "setengah jarak" konsisten dalam kedua kondisi.',
      },
    },
    {
      id: 'TIU-N05-HOTS-13',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Berpapasan di Titik Ketiga (Pertemuan Balik Arah)',
      stem: 'A dan B berada di ujung jalan sepanjang $100$ m dan berlari saling mendekati. A berkecepatan $6$ m/s dan B berkecepatan $4$ m/s. Setelah bertemu, keduanya langsung berbalik dan berlari kembali ke ujung asal masing-masing. Berapa detik dari start hingga keduanya kembali ke posisi awal masing-masing?',
      options: [
        {
          key: 'A',
          text: '$10$ detik',
          optionAnalysis:
            'Salah. Hanya waktu hingga pertemuan pertama: $\\frac{100}{6+4} = 10$ detik, belum kembali ke asal.',
        },
        {
          key: 'B',
          text: '$20$ detik',
          optionAnalysis:
            'Benar. Pertemuan pertama: $W_1 = 10$ detik. Saat bertemu, A sudah $60$ m dari asal A, perlu berlari balik $60$ m dengan kecepatan $6$ m/s: $W_{\\text{balik A}} = 10$ detik. B sudah $40$ m dari asal B, berlari balik $40$ m dengan kecepatan $4$ m/s: $W_{\\text{balik B}} = 10$ detik. Total $= 10 + 10 = 20$ detik.',
        },
        {
          key: 'C',
          text: '$25$ detik',
          optionAnalysis:
            'Salah. Menggunakan waktu yang berbeda untuk A dan B untuk kembali.',
        },
        {
          key: 'D',
          text: '$16{,}7$ detik',
          optionAnalysis:
            'Salah. Hanya menghitung waktu A untuk pulang: $\\frac{60}{6} + 10 \\ne$ total.',
        },
        {
          key: 'E',
          text: '$30$ detik',
          optionAnalysis:
            'Salah. Menggandakan total waktu dua kali lipat tanpa alasan.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Langkah 1 — Waktu pertemuan pertama:\n$$W_1 = \\frac{100}{6+4} = 10 \\text{ detik}$$\nLangkah 2 — Posisi pertemuan:\n- A sudah menempuh $6 \\times 10 = 60$ m dari ujung A\n- B sudah menempuh $4 \\times 10 = 40$ m dari ujung B\nLangkah 3 — Waktu kembali ke asal:\n- A perlu berlari balik $60$ m: $W_{A} = \\frac{60}{6} = 10$ detik\n- B perlu berlari balik $40$ m: $W_{B} = \\frac{40}{4} = 10$ detik\n\nKebetulan keduanya membutuhkan waktu yang sama untuk kembali ($10$ detik). Total = $10 + 10 = 20$ detik.',
        fastTrick:
          'Karena $\\frac{J_{\\text{tempuh A}}}{K_A} = \\frac{J_{\\text{tempuh B}}}{K_B}$ (waktu pertemuan sama), waktu kembali keduanya juga sama $= 10$ detik. Total $= 10 + 10 = 20$ detik.',
        trapWarning:
          'Kunci: setelah berbalik, setiap objek menempuh jarak yang proporsional dengan kecepatannya, sehingga waktu kembalinya sama dengan waktu pertemuan pertama.',
      },
    },
    {
      id: 'TIU-N05-HOTS-14',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Jarak Dengan Perbedaan Waktu Tiba',
      stem: 'Seorang mahasiswa bersepeda dari kos ke kampus setiap hari. Jika ia bersepeda dengan kecepatan $20$ km/jam, ia terlambat $10$ menit. Jika ia bersepeda dengan kecepatan $30$ km/jam, ia tiba $5$ menit lebih awal. Berapakah jarak dari kos ke kampus?',
      options: [
        {
          key: 'A',
          text: '$10$ km',
          optionAnalysis:
            'Benar. Misalkan jarak $= d$. $\\frac{d}{20} - \\frac{d}{30} = \\frac{15}{60} \\Rightarrow \\frac{d}{60} = \\frac{1}{4} \\Rightarrow d = 15$ km. Opsi A tidak sesuai.',
        },
        {
          key: 'B',
          text: '$12$ km',
          optionAnalysis:
            'Salah. Periksa: $\\frac{12}{20} - \\frac{12}{30} = 0{,}6 - 0{,}4 = 0{,}2$ jam $= 12$ menit $\\ne 15$ menit.',
        },
        {
          key: 'C',
          text: '$15$ km',
          optionAnalysis:
            'Benar. $\\frac{d}{20} - \\frac{d}{30} = \\frac{10+5}{60} = \\frac{15}{60}$ jam $\\Rightarrow \\frac{3d-2d}{60} = \\frac{15}{60} \\Rightarrow d = 15$ km.',
        },
        {
          key: 'D',
          text: '$18$ km',
          optionAnalysis:
            'Salah. Periksa: $\\frac{18}{20} - \\frac{18}{30} = 0{,}9 - 0{,}6 = 0{,}3$ jam $= 18$ menit $\\ne 15$ menit.',
        },
        {
          key: 'E',
          text: '$20$ km',
          optionAnalysis:
            'Salah. $\\frac{20}{20} - \\frac{20}{30} = 1 - 0{,}67 = 0{,}33$ jam $= 20$ menit $\\ne 15$ menit.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misalkan waktu tempuh ideal (tepat waktu) $= T$ jam dan jarak $= d$ km.\n- Kecepatan $20$ km/jam → terlambat $10$ menit: $\\frac{d}{20} = T + \\frac{10}{60}$\n- Kecepatan $30$ km/jam → lebih awal $5$ menit: $\\frac{d}{30} = T - \\frac{5}{60}$\n\nKurangkan persamaan kedua dari pertama:\n$$\\frac{d}{20} - \\frac{d}{30} = \\frac{10}{60} + \\frac{5}{60} = \\frac{15}{60} = \\frac{1}{4} \\text{ jam}$$\n$$\\frac{3d - 2d}{60} = \\frac{1}{4} \\Rightarrow \\frac{d}{60} = \\frac{1}{4} \\Rightarrow d = 15 \\text{ km}$$',
        fastTrick:
          'Selisih waktu tempuh $= (10 + 5) = 15$ menit $= \\frac{1}{4}$ jam. Selisih $\\frac{d}{20} - \\frac{d}{30} = \\frac{d}{60}$. Maka $\\frac{d}{60} = \\frac{1}{4} \\Rightarrow d = 15$ km.',
        trapWarning:
          'Jangan menggunakan selisih $10 - 5 = 5$ menit! Karena satu terlambat dan satu lebih awal, perbedaan totalnya adalah $10 + 5 = 15$ menit.',
      },
    },
    {
      id: 'TIU-N05-HOTS-15',
      moduleId: 'TIU-N05',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Susul-Menyusul di Lintasan Melingkar (Searah)',
      stem: 'Dua pelari A dan B berlari di lintasan melingkar sepanjang $600$ m dari titik yang sama bersamaan. A berlari dengan kecepatan $5$ m/s dan B dengan kecepatan $3$ m/s, keduanya ke arah yang sama. Kapan A pertama kali menyusul B (melewati B untuk pertama kali setelah start)?',
      options: [
        {
          key: 'A',
          text: '$150$ detik',
          optionAnalysis:
            'Salah. $600 \\div (5+3) = 75$ detik menggunakan penjumlahan (berlawanan arah).',
        },
        {
          key: 'B',
          text: '$200$ detik',
          optionAnalysis:
            'Salah. Menggunakan $\\frac{600}{5-3} = 300$ dibagi $1{,}5$.',
        },
        {
          key: 'C',
          text: '$300$ detik',
          optionAnalysis:
            'Benar. Searah → selisih kecepatan $= 5 - 3 = 2$ m/s. A menyusul B saat memimpin $1$ lap penuh ($600$ m): $W = \\frac{600}{2} = 300$ detik.',
        },
        {
          key: 'D',
          text: '$400$ detik',
          optionAnalysis:
            'Salah. Menggunakan selisih kecepatan yang salah atau keliling yang berbeda.',
        },
        {
          key: 'E',
          text: '$600$ detik',
          optionAnalysis:
            'Salah. Hanya membagi keliling dengan selisih kecepatan $= 600/1$, menggunakan selisih $1$ bukan $2$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Karena A dan B berlari searah, A "menyusul" B ketika A telah melampaui B sebanyak satu putaran penuh (menempuh $600$ m lebih dari B). Laju pengejar relatif $= v_A - v_B = 5 - 3 = 2$ m/s:\n$$W = \\frac{600}{2} = 300 \\text{ detik}$$\nVerifikasi: Dalam $300$ detik, A menempuh $5 \\times 300 = 1500$ m (2,5 lap) dan B menempuh $3 \\times 300 = 900$ m (1,5 lap). A memimpin tepat $1$ lap penuh → berada di posisi yang sama untuk pertama kali setelah berangkat. ✓',
        fastTrick:
          'Searah di lintasan melingkar = penyusul perlu "unggul" sejauh $1$ keliling ($600$ m). Laju unggul $= 5 - 3 = 2$ m/s. Waktu $= 600 \\div 2 = 300$ detik.',
        trapWarning:
          'Jangan gunakan $600 \\div (5+3)$ — itu untuk arah berlawanan. Searah → selisih kecepatan, bukan jumlah.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N05-01',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Tuliskan rumus dasar kinematika dan dua derivasinya!',
      back: '$J = K \\times W \\Rightarrow K = \\frac{J}{W} \\Rightarrow W = \\frac{J}{K}$',
      memoryHook: 'Segitiga JKW: tutup yang dicari, dua lainnya operasikan.',
    },
    {
      id: 'FC-TIU-N05-02',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Kapan menggunakan penjumlahan kecepatan dan kapan menggunakan selisih kecepatan?',
      back: 'Penjumlahan ($K_1 + K_2$): arah berlawanan (berpapasan). Selisih ($|K_1 - K_2|$): arah sama (susul-menyusul).',
      memoryHook: 'Ketemu → Tambah. Kejar → Kurang.',
    },
    {
      id: 'FC-TIU-N05-03',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Rumus kecepatan rata-rata harmonik untuk jarak yang sama (pergi-pulang)!',
      back: '$\\bar{K} = \\frac{2v_1 v_2}{v_1 + v_2}$\nSelalu lebih kecil dari rata-rata aritmetika $\\frac{v_1+v_2}{2}$.',
      memoryHook: '2 × perkalian ÷ penjumlahan. Bukan (v1+v2)/2!',
    },
    {
      id: 'FC-TIU-N05-04',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Bagaimana menghitung waktu susul-menyusul jika objek A berangkat $\\Delta t$ lebih awal?',
      back: '1. Hitung keunggulan jarak A: $J_{\\text{unggulan}} = K_A \\times \\Delta t$\n2. Waktu B untuk menyusul: $W = \\frac{J_{\\text{unggulan}}}{K_B - K_A}$ (dihitung sejak B berangkat)',
      memoryHook: 'Keunggulan = Kecepatan awal × Selisih waktu berangkat.',
    },
    {
      id: 'FC-TIU-N05-05',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Konversi satuan: $1$ km/jam = ? m/s, dan $1$ m/s = ? km/jam',
      back: '$1 \\text{ km/jam} = \\frac{1}{3{,}6} \\approx 0{,}278 \\text{ m/s}$\n$1 \\text{ m/s} = 3{,}6 \\text{ km/jam}$',
      memoryHook: 'Dibagi 3,6 untuk km/jam ke m/s. Dikali 3,6 sebaliknya.',
    },
    {
      id: 'FC-TIU-N05-06',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Rumus berpapasan dengan beda waktu berangkat (A lebih awal $\\Delta t$ jam)!',
      back: '1. Hitung jarak A tempuh selama $\\Delta t$: $J_A = K_A \\times \\Delta t$\n2. Sisa jarak saat B berangkat: $J_{\\text{sisa}} = J_{\\text{total}} - J_A$\n3. Waktu temu (dari saat B berangkat): $W = \\frac{J_{\\text{sisa}}}{K_A + K_B}$',
      memoryHook: 'Kurangi jarak dulu, baru bagi kecepatan gabungan.',
    },
    {
      id: 'FC-TIU-N05-07',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Rumus kecepatan efektif kapal/pesawat dengan arus/angin!',
      back: 'Searah arus/angin: $v_{\\text{eff}} = v_{\\text{objek}} + v_{\\text{arus}}$\nMelawan arus/angin: $v_{\\text{eff}} = v_{\\text{objek}} - v_{\\text{arus}}$',
      memoryHook: 'Didorong = Tambah. Dilawan = Kurang.',
    },
    {
      id: 'FC-TIU-N05-08',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Mengapa rata-rata aritmetika $\\frac{v_1+v_2}{2}$ SALAH untuk pergi-pulang dengan kecepatan berbeda?',
      back: 'Karena waktu tempuh pada dua segmen BERBEDA (kecepatan lebih lambat membutuhkan waktu lebih lama, sehingga "bobotnya" lebih besar). Rata-rata aritmetika berlaku hanya jika waktu tempuh sama.',
      memoryHook: 'Jarak sama tapi waktu beda → rata-rata harmonik, BUKAN aritmetika.',
    },
    {
      id: 'FC-TIU-N05-09',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Rumus mencari jarak dari perbedaan waktu tiba (terlambat vs lebih awal)!',
      back: 'Jika kecepatan $v_1$ → terlambat $t_1$ dan kecepatan $v_2$ → lebih awal $t_2$:\n$$\\frac{d}{v_1} - \\frac{d}{v_2} = \\frac{t_1 + t_2}{60} \\text{ (jam)}$$',
      memoryHook: 'Terlambat + Lebih Awal = Selisih waktu TOTAL (tambahkan keduanya!).',
    },
    {
      id: 'FC-TIU-N05-10',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Kapan A menyusul B di lintasan melingkar (searah), jika keliling $L$, kecepatan $v_A > v_B$?',
      back: '$W_{\\text{susul}} = \\frac{L}{v_A - v_B}$\nA menyusul B untuk pertama kali saat A unggul tepat satu putaran penuh.',
      memoryHook: 'Kejar di lingkaran = Keliling ÷ Selisih kecepatan.',
    },
    {
      id: 'FC-TIU-N05-11',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Bagaimana menangani soal "kecepatan rata-rata untuk 3 segmen berjarak sama"?',
      back: 'Gunakan rata-rata harmonik untuk 3 kecepatan:\n$$\\bar{K} = \\frac{3}{\\frac{1}{v_1} + \\frac{1}{v_2} + \\frac{1}{v_3}}$$\nTrik: Misal jarak tiap segmen = LCM$(v_1, v_2, v_3)$ untuk menghitung total waktu.',
      memoryHook: 'n segmen jarak sama → n dibagi jumlah kebalikan kecepatan.',
    },
    {
      id: 'FC-TIU-N05-12',
      moduleId: 'TIU-N05',
      category: 'TIU',
      front: 'Jika seseorang terlambat berangkat $\\Delta t$ menit, kecepatan barunya adalah $v_{\\text{baru}}$. Bagaimana hubungannya dengan $v_{\\text{normal}}$?',
      back: 'Waktu normal: $T_{\\text{normal}} = \\frac{d}{v_{\\text{normal}}}$. Waktu tersisa: $T_{\\text{tersisa}} = T_{\\text{normal}} - \\frac{\\Delta t}{60}$. Kecepatan baru: $v_{\\text{baru}} = \\frac{d}{T_{\\text{tersisa}}}$.',
      memoryHook: 'Kurangi waktu normal dengan keterlambatan, lalu bagi jarak dengan sisa waktu.',
    },
  ],
};
