import { StudyModule } from '@/types/skd';

export const tiuV02Silogisme: StudyModule = {
  id: 'TIU-V02',
  category: 'TIU',
  order: 10,
  title: 'Verbal: Silogisme & Logika Proposisi',
  subtitle:
    'Implikasi, kontraposisi, hukum De Morgan, ingkaran kuantor (semua/sebagian), dan silogisme 3 premis.',
  estimatedMinutes: 55,
  blueprint: [
  {
    "type": "summary",
    "title": "Bagian 1: Mengenal Kalimat Pernyataan, Simbol p dan q, serta Ingkaran",
    "content": "Dalam kehidupan sehari-hari, kita selalu berhadapan dengan kalimat aturan dan pengumuman, misalnya \"Jika hari hujan, maka upacara dipindahkan ke aula\" atau \"Semua peserta ujian wajib membawa kartu identitas.\" Pada tes TIU SKD CPNS, soal logika proposisi (aturan penarikan simpulan dari kalimat pernyataan) menguji apakah kamu bisa menemukan kesimpulan yang **pasti benar** atau kalimat yang **artinya sama persis** hanya berdasarkan kalimat yang tertulis di soal. Kamu dilarang keras menebak menggunakan perasaan pribadi atau pengetahuan umum di luar teks soal.\n\nKomponen paling dasar yang dipakai dalam materi ini adalah **kalimat pernyataan**, yaitu kalimat berita yang pasti bisa dinilai **benar** atau **salah** (bukan kalimat tanya, kalimat perintah, atau harapan). Agar kalimat yang panjang mudah diolah saat mengerjakan soal, kita menyingkat satu kalimat utuh menjadi satu huruf kecil, seperti **$p$**, **$q$**, atau **$r$**. Contohnya, kalimat \"Layanan kantor dibuka pukul delapan pagi\" cukup disingkat menjadi huruf **$p$**.\n\nSetelah mengenal pernyataan **$p$**, kita perlu mengenal lawannya yang disebut **ingkaran** atau **negasi** (penyangkalan yang membalik nilai benar dan salah suatu kalimat). Simbolnya berupa tanda siku kecil **$\\neg$**, ditulis di depan huruf seperti **$\\neg p$**, dan dibaca **\"tidak $p$\"** atau **\"bukan $p$\"**. Jika **$p$** berarti \"Rudi hadir rapat hari ini\", maka **$\\neg p$** dibaca \"Rudi **tidak** hadir rapat hari ini.\" Bagaimana jika kalimat yang sudah memakai kata \"tidak\" diingkari lagi? Berdasarkan aturan **ingkaran ganda**, dua kali penyangkalan saling meniadakan (**$\\neg(\\neg p)$** kembali menjadi **$p$**), sehingga ingkaran dari \"Rudi tidak hadir rapat\" adalah \"Rudi hadir rapat.\"",
    "keyPoints": [
      "**Kalimat pernyataan**: kalimat berita yang pasti bernilai benar atau salah, bukan kalimat tanya atau perintah.",
      "**Kamus Simbol $p$, $q$, $r$**: huruf kecil yang dipakai untuk menyingkat satu kalimat pernyataan utuh. Contoh: $p$ = \"Berkas pengajuan sudah lengkap.\"",
      "**Kamus Simbol $\\neg$ (Ingkaran/Negasi)**: simbol penyangkalan yang dibaca **\"tidak ...\"** atau **\"bukan ...\"**. Contoh: $\\neg p$ = \"Berkas pengajuan tidak lengkap.\"",
      "**Aturan Ingkaran Ganda**: menyangkal pernyataan yang sudah bernilai negatif mengembalikannya ke kalimat positif awal. Contoh: ingkaran dari \"Mesin tidak rusak\" adalah \"Mesin rusak.\""
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 2: Kata Hubung \"Dan\" serta \"Atau\" dan Hukum De Morgan",
    "content": "Dua kalimat pernyataan **$p$** dan **$q$** sering digabungkan menggunakan kata **\"dan\"** atau **\"atau\"**. Penggabungan dengan kata **\"dan\"** disebut **konjungsi** dan ditulis **$p \\land q$** menggunakan simbol **$\\land$** (berbentuk seperti huruf A tanpa garis tengah, dibaca **\"dan\"**). Penggabungan dengan kata **\"atau\"** disebut **disjungsi** dan ditulis **$p \\lor q$** menggunakan simbol **$\\lor$** (berbentuk seperti huruf V, dibaca **\"atau\"**). Kalimat **$p \\land q$** baru benar apabila kedua syarat terjadi bersama, sedangkan **$p \\lor q$** sudah benar apabila minimal salah satu terjadi.\n\nKetika kamu ingin menyangkal kalimat gabungan \"dan\" atau \"atau\", kamu tidak boleh sekadar menyisipkan kata \"tidak\" tanpa mengubah kata hubungnya. Aturan bakunya bernama **Hukum De Morgan** (aturan pengubahan kata **\"dan\"** menjadi **\"atau\"**, dan kata **\"atau\"** menjadi **\"dan\"**, saat suatu kalimat gabungan disangkal). Untuk menyatakan bahwa dua bentuk kalimat memiliki arti yang sama persis, kita menggunakan simbol tiga garis mendatar **$\\equiv$** (**ekuivalensi** atau kesetaraan makna), yang dibaca **\"sama artinya dengan\"** atau **\"setara dengan\"**.\n\nMengapa kata hubungnya harus ditukar saat disangkal? Bayangkan aturan ujian: \"Peserta wajib membawa kartu identitas **dan** kartu ujian.\" Aturan ini sudah dianggap gagal apabila peserta **tidak membawa kartu identitas atau tidak membawa kartu ujian** (cukup salah satu saja yang tertinggal). Sebaliknya, jika aturan berbunyi \"Peserta membawa kartu identitas **atau** surat keterangan domisili\", aturan ini baru dianggap gagal total apabila peserta **tidak membawa kartu identitas dan tidak membawa surat keterangan domisili** (keduanya sama-sama tidak dibawa).",
    "keyPoints": [
      "**Kamus Simbol $\\land$ (Konjungsi)**: dibaca **\"dan\"** (kedua bagian wajib terpenuhi). Contoh: $p \\land q$ = \"Pegawai hadir tepat waktu **dan** memakai seragam.\"",
      "**Kamus Simbol $\\lor$ (Disjungsi)**: dibaca **\"atau\"** (cukup minimal satu bagian terpenuhi). Contoh: $p \\lor q$ = \"Peserta membawa KTP **atau** surat domisili.\"",
      "**Kamus Simbol $\\equiv$ (Ekuivalensi)**: dibaca **\"setara dengan\"** atau **\"sama artinya dengan\"**.",
      "**Hukum De Morgan 1**: $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$. Menyangkal kalimat **\"dan\"** mengubahnya menjadi **\"atau\"** dengan kedua bagian disangkal.",
      "**Hukum De Morgan 2**: $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$. Menyangkal kalimat **\"atau\"** mengubahnya menjadi **\"dan\"** dengan kedua bagian disangkal."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 3: Kalimat Bersyarat \"Jika–Maka\" dan Bentuk Setara \"Atau\"",
    "content": "Bentuk kalimat yang paling sering diujikan di TIU SKD CPNS adalah kalimat sebab-akibat berpola **\"Jika ..., maka ...\"**, yang disebut **implikasi** (kalimat bersyarat). Bentuk ini ditulis **$p \\Rightarrow q$** menggunakan simbol panah ganda **$\\Rightarrow$**, yang dibaca **\"jika $p$, maka $q$\"**. Bagian di sebelah kiri panah (**$p$**) disebut **syarat**, sedangkan bagian di sebelah kanan panah (**$q$**) disebut **akibat**. Contoh nyata: \"Jika berkas pengajuan lengkap ($p$), maka izin usaha diterbitkan hari ini ($q$).\"\n\nKapan sebuah aturan **\"Jika $p$, maka $q$\"** dianggap benar dan dipatuhi? Ternyata hanya ada dua keadaan yang membuat aturan itu aman: syarat **$p$ tidak terjadi** (sehingga janjinya tidak pernah dilanggar), **atau** akibat **$q$ benar-benar terjadi**. Itulah sebabnya kalimat **\"Jika $p$, maka $q$\"** memiliki arti yang sama persis dengan kalimat **\"tidak $p$ atau $q$\"**, yang ditulis **$p \\Rightarrow q \\equiv \\neg p \\lor q$**.\n\nSebagai ilustrasi sehari-hari, perhatikan kalimat: \"Jika hari ini hujan ($p$), maka saya membawa payung ($q$).\" Kalimat tersebut sama persis maknanya dengan: \"Hari ini **tidak hujan** ($\\neg p$) **atau** saya **membawa payung** ($q$).\" Di soal SKD CPNS, pembuat soal sering menyembunyikan jawaban yang benar ke dalam bentuk kalimat **\"atau\"** seperti ini agar peserta yang hanya mencari kata \"jika–maka\" terkecoh.",
    "keyPoints": [
      "**Kamus Simbol $\\Rightarrow$ (Implikasi)**: panah ganda ke kanan yang dibaca **\"jika ..., maka ...\"**. Bagian kiri ($p$) adalah **syarat** dan bagian kanan ($q$) adalah **akibat**.",
      "**Aturan Ekuivalensi Disjungsi**: $p \\Rightarrow q \\equiv \\neg p \\lor q$ (\"Jika $p$, maka $q$\" setara dengan **\"tidak $p$ atau $q$\"**).",
      "**Langkah Ubah \"Jika–Maka\" ke \"Atau\"**: sangkal bagian syarat depan ($p$ menjadi $\\neg p$), ganti kata \"jika–maka\" dengan **\"atau\"**, lalu biarkan akibat ($q$) tetap sama.",
      "**Langkah Sebaliknya (\"Atau\" ke \"Jika–Maka\")**: kalimat $A \\lor B$ setara dengan \"Jika tidak $A$, maka $B$\"."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 4: Kontraposisi, Cara Aman Membalik Kalimat \"Jika–Maka\"",
    "content": "Banyak peserta tes langsung membalik posisi kalimat \"Jika $p$, maka $q$\" menjadi \"Jika $q$, maka $p$\" saat mencari pernyataan yang setara. Padahal, cara tersebut salah. Satu-satunya cara membalik kalimat \"Jika–Maka\" agar maknanya tetap sama persis adalah aturan **kontraposisi** (menukar posisi syarat dan akibat sekaligus menyangkal kedua bagiannya). Secara simbol, aturan ini ditulis **$p \\Rightarrow q \\equiv \\neg q \\Rightarrow \\neg p$**.\n\nMengapa menukar posisi tanpa menyangkal itu salah? Perhatikan contoh nyata: \"Jika lampu lalu lintas menyala merah ($p$), maka semua kendaraan berhenti ($q$).\" Jika kamu membaliknya begitu saja menjadi \"Jika semua kendaraan berhenti, maka lampu lalu lintas menyala merah\" ($q \\Rightarrow p$, disebut *konvers* atau sekadar menukar letak), kalimat ini keliru karena kendaraan bisa berhenti akibat jalanan macet. Begitu pula menyangkal kedua sisi tanpa membalik urutan menjadi \"Jika lampu tidak merah, maka kendaraan tidak berhenti\" ($\\neg p \\Rightarrow \\neg q$, disebut *invers* atau sekadar menyangkal tanpa menukar letak) juga keliru karena kendaraan bisa tetap berhenti saat ada pejalan kaki menyeberang.\n\nSekarang bandingkan jika kamu memakai **kontraposisi**, yakni menukar posisi lalu menyangkal keduanya: \"Jika ada kendaraan yang **tidak berhenti** ($\\neg q$), maka lampu lalu lintas **tidak menyala merah** ($\\neg p$).\" Kalimat ini pasti benar mengikuti aturan awal. Jadi, ingat dua tindakan wajib kontraposisi: **balikkan** letak depan dan belakang, lalu **sangkal** kedua bagiannya.",
    "keyPoints": [
      "**Rumus Kontraposisi**: $p \\Rightarrow q \\equiv \\neg q \\Rightarrow \\neg p$ (\"Jika $p$, maka $q$\" setara dengan **\"Jika tidak $q$, maka tidak $p$\"**).",
      "**Dua Langkah Wajib**: tukar posisi syarat ($p$) dan akibat ($q$), kemudian balikkan tanda positif/negatif pada kedua bagian sekaligus.",
      "**Bentuk yang Salah**: jangan pernah memilih opsi yang hanya membalik urutan ($q \\Rightarrow p$) atau hanya menyangkal tanpa membalik ($\\neg p \\Rightarrow \\neg q$).",
      "**Kehati-hatian pada Kalimat Negatif**: jika bagian kalimat awal sudah mengandung kata \"tidak\", menyangkalnya di kontraposisi akan menghapus kata \"tidak\" tersebut."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 5: Ingkaran Kalimat \"Jika–Maka\" (Negasi Implikasi)",
    "content": "Selain mencari kalimat yang setara, soal SKD CPNS sering meminta **ingkaran** (penyangkalan) dari kalimat **\"Jika $p$, maka $q$\"**. Aturan tunggal yang berlaku adalah **$\\neg(p \\Rightarrow q) \\equiv p \\land \\neg q$**. Artinya, ingkaran dari \"Jika $p$, maka $q$\" tidak lagi berbentuk kalimat bersyarat, melainkan kalimat gabungan **\"$p$ dan tidak $q$\"** (kata \"dan\" dalam kalimat sehari-hari sering pula ditulis dengan kata **\"tetapi\"**).\n\nMengapa bentuk ingkarannya tidak lagi memakai kata \"jika–maka\"? Bayangkan seorang pimpinan instansi berjanji: \"Jika kinerja tim mencapai target ($p$), maka seluruh pegawai menerima tunjangan tambahan ($q$).\" Kapan janji tersebut terbukti bohong atau dilanggar? Janji itu hanya terbukti bohong saat **kinerja tim benar-benar mencapai target ($p$), DAN seluruh pegawai tidak menerima tunjangan tambahan ($\\neg q$)**. Apabila targetnya memang tidak tercapai, janji pimpinan tersebut tidak bisa dikatakan bohong.\n\nBagaimana jika bagian akibatnya terdiri dari dua hal yang digabung dengan kata **\"dan\"**, misalnya \"Jika anggaran pemeliharaan disetujui ($p$), maka jalan diaspal ($q$) **dan** lampu dipasang ($r$)\"? Gunakan dua langkah berurutan: pertama terapkan ingkaran implikasi menjadi **$p \\land \\neg(q \\land r)$**, lalu gunakan **Hukum De Morgan** dari Bagian 2 pada bagian akibatnya sehingga menjadi **$p \\land (\\neg q \\lor \\neg r)$**. Perhatikan bahwa syarat **$p$ tetap terjadi** tanpa disangkal, sementara kata **\"dan\"** di bagian belakang berubah menjadi **\"atau\"**.",
    "keyPoints": [
      "**Rumus Ingkaran Implikasi**: $\\neg(p \\Rightarrow q) \\equiv p \\land \\neg q$.",
      "**Ciri Jawaban Benar**: hasil ingkaran kalimat \"Jika–Maka\" **tidak pernah** memakai kata \"jika–maka\" lagi, melainkan memakai kata **\"dan\"** atau **\"tetapi\"**.",
      "**Bagian yang Disangkal**: syarat depan ($p$) **tetap terjadi** (jangan disangkal), sedangkan akibat belakang ($q$) **wajib disangkal** menjadi $\\neg q$.",
      "**Gabungan dengan Hukum De Morgan**: ingkaran dari $p \\Rightarrow (q \\land r)$ adalah $p \\land (\\neg q \\lor \\neg r)$ (kata \"dan\" pada akibat berubah menjadi \"atau\")."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 6: Modus Ponens, Menarik Simpulan Saat Syarat Terpenuhi",
    "content": "Setelah menguasai pengolahan satu kalimat pernyataan, kita masuk ke soal **penarikan simpulan** (silogisme) yang terdiri atas dua kalimat patokan (disebut **premis**) dan satu kalimat hasil akhir. Untuk memisahkan premis yang diketahui dengan simpulan akhir, kita menggunakan simbol panah panjang ke kanan **$\\implies$**, yang dibaca **\"maka kesimpulannya adalah\"**.\n\nPola penarikan simpulan sah pertama disebut **Modus Ponens** (pola penarikan simpulan ketika bagian syarat benar-benar terpenuhi). Bentuk aturannya: Premis 1 menyatakan **\"Jika $p$, maka $q$\"** ($p \\Rightarrow q$), dan Premis 2 menyatakan fakta bahwa **$p$ terjadi**. Karena syaratnya sudah dipenuhi secara nyata, maka akibat **$q$ pasti terjadi**. Dalam simbol logika, pola ini ditulis: **$(p \\Rightarrow q) \\land p \\implies q$**.\n\nContoh nyatanya sangat mudah dipahami: \"Jika pegawai menyelesaikan laporan bulanan tepat waktu ($p$), maka tunjangan kinerja dicairkan penuh ($q$). Bulan ini Rina menyelesaikan laporan bulanan tepat waktu ($p$).\" Karena Rina memenuhi syarat $p$, maka akibat $q$ pasti berlaku untuk Rina, yaitu **tunjangan kinerja Rina dicairkan penuh**. Pastikan kamu mengecek dengan teliti bahwa fakta di Premis 2 benar-benar cocok dengan bagian **syarat** (di depan kata \"maka\"), bukan bagian akibatnya.",
    "keyPoints": [
      "**Kamus Simbol $\\implies$**: panah panjang yang dibaca **\"maka kesimpulannya adalah\"** (memisahkan gabungan premis di kiri dengan kesimpulan sah di kanan).",
      "**Rumus Modus Ponens**: $(p \\Rightarrow q) \\land p \\implies q$.",
      "**Ciri Khas Soal**: Premis 1 berisi kalimat \"Jika $p$, maka $q$\", dan Premis 2 menegaskan bahwa syarat **$p$** benar-benar terjadi.",
      "**Simpulan Sah**: akibat **$q$** pasti terjadi mengikuti subjek atau nama orang pada Premis 2."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 7: Modus Tollens, Menarik Simpulan Saat Akibat Tidak Terjadi",
    "content": "Pola penarikan simpulan sah kedua yang sangat sering diujikan di SKD CPNS disebut **Modus Tollens** (pola penarikan simpulan ketika bagian akibat ternyata tidak terjadi). Bentuk aturannya: Premis 1 menyatakan **\"Jika $p$, maka $q$\"** ($p \\Rightarrow q$), dan Premis 2 menyatakan fakta bahwa **$\\neg q$** (bagian akibat **tidak** terjadi). Simpulan yang pasti sah adalah **$\\neg p$** (bagian syarat pasti **tidak** terjadi). Dalam simbol logika, pola ini ditulis: **$(p \\Rightarrow q) \\land \\neg q \\implies \\neg p$**.\n\nMengapa pola ini pasti benar? Ingat kembali aturan **kontraposisi** pada Bagian 4: kalimat \"Jika $p$, maka $q$\" sama artinya dengan \"Jika tidak $q$, maka tidak $p$\" ($\\neg q \\Rightarrow \\neg p$). Jadi, saat fakta di lapangan menunjukkan akibat $q$ gagal terwujud ($\\neg q$), otomatis syarat $p$ tidak mungkin sedang terjadi ($\\neg p$). Sebab, andai saja syarat $p$ terjadi, akibat $q$ pasti ikut terjadi.\n\nPerhatikan contoh sehari-hari berikut: \"Jika sistem pendingin ruang arsip berfungsi normal ($p$), maka suhu ruangan tetap stabil di bawah dua puluh derajat ($q$). Pagi ini suhu ruang arsip meningkat melewati dua puluh derajat ($\\neg q$).\" Karena akibat $q$ tidak tercapai, syarat $p$ dipastikan gagal, sehingga simpulan yang sah adalah **sistem pendingin ruang arsip tidak berfungsi normal** ($\\neg p$).",
    "keyPoints": [
      "**Rumus Modus Tollens**: $(p \\Rightarrow q) \\land \\neg q \\implies \\neg p$.",
      "**Ciri Khas Soal**: Premis 1 berisi \"Jika $p$, maka $q$\", dan Premis 2 berisi penyangkalan terhadap bagian belakang (**$\\neg q$**).",
      "**Simpulan Sah**: penyangkalan terhadap bagian depan (**$\\neg p$**).",
      "**Hati-hati Kalimat Negatif**: jika bagian depan ($p$) sudah mengandung kata \"tidak\" (misalnya \"tidak mengunci gerbang\"), maka simpulan $\\neg p$ berubah menjadi kalimat positif (\"mengunci gerbang\")."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 8: Silogisme Hipotetis, Menyambung Rantai \"Jika–Maka\"",
    "content": "Pola penarikan simpulan sah ketiga dipakai ketika dua premis sama-sama berbentuk kalimat bersyarat **\"Jika–Maka\"** yang saling bersambung. Pola ini disebut **Silogisme Hipotetis** (penarikan simpulan dengan menyambungkan dua kalimat bersyarat lewat satu bagian penghubung yang sama). Bentuk aturannya: Premis 1 menyatakan **$p \\Rightarrow q$** dan Premis 2 menyatakan **$q \\Rightarrow r$**, sehingga kesimpulan sahnya adalah **$p \\Rightarrow r$**. Dalam simbol logika ditulis: **$(p \\Rightarrow q) \\land (q \\Rightarrow r) \\implies (p \\Rightarrow r)$**.\n\nMengapa bagian tengah **$q$** bisa dilewati? Karena kejadian **$p$** menyebabkan kejadian **$q$**, dan kejadian **$q$** menyebabkan kejadian **$r$**, sehingga secara berantai **$p$** pasti menyebabkan **$r$**. Cara kerja paling cepatnya adalah mencoret kalimat penghubung **$q$** yang muncul kembar (sekali sebagai akibat di satu premis dan sekali sebagai syarat di premis lain), lalu menggabungkan awal premis pertama (**$p$**) dengan akhir premis kedua (**$r$**).\n\nContoh nyata: \"Jika kurikulum pelatihan diperbarui ($p$), maka keterampilan digital pegawai meningkat ($q$). Jika keterampilan digital pegawai meningkat ($q$), maka pelayanan masyarakat menjadi lebih cepat ($r$).\" Coret bagian yang kembar ($q$), maka tersisa simpulan: **Jika kurikulum pelatihan diperbarui ($p$), maka pelayanan masyarakat menjadi lebih cepat ($r$)**. Pada soal SKD yang lebih menantang, urutan premis bisa dibalik letaknya, atau opsi jawaban benar ditulis dalam bentuk kontraposisi (**$\\neg r \\Rightarrow \\neg p$**).",
    "keyPoints": [
      "**Rumus Silogisme Hipotetis**: $(p \\Rightarrow q) \\land (q \\Rightarrow r) \\implies (p \\Rightarrow r)$.",
      "**Langkah Praktis**: temukan kalimat kembar ($q$) yang menjadi akibat di satu premis dan syarat di premis lainnya, lalu coret keduanya.",
      "**Waspada Urutan Terbalik**: jika soal menulis $q \\Rightarrow r$ lebih dulu lalu $p \\Rightarrow q$, tetap susun rantai dari penyebab awal ($p$) menuju hasil akhir ($r$).",
      "**Variasi Bentuk Opsi**: jika $p \\Rightarrow r$ tidak tersedia di pilihan jawaban, cari bentuk setaranya yaitu kontraposisi ($\\neg r \\Rightarrow \\neg p$) atau bentuk \"atau\" ($\\neg p \\lor r$)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 9: Silogisme Disjungtif, Menentukan Pilihan pada Kalimat \"Atau\"",
    "content": "Pola penarikan simpulan sah keempat melibatkan kalimat pilihan dengan kata hubung **\"atau\"**, dan disebut **Silogisme Disjungtif** (penarikan simpulan dari dua pilihan ketika salah satu pilihan terbukti tidak dilakukan). Bentuk aturannya: Premis 1 menyatakan **$p \\lor q$** (\"$p$ atau $q$\"), dan Premis 2 menyatakan **$\\neg p$** (pilihan $p$ tidak terjadi). Agar kalimat pilihan pada Premis 1 tetap bernilai benar, pilihan yang tersisa (**$q$**) pasti terjadi. Secara simbol ditulis: **$(p \\lor q) \\land \\neg p \\implies q$**.\n\nAturan ini berlaku dua arah secara simetris: apabila Premis 2 justru menyatakan **$\\neg q$** (pilihan $q$ tidak terjadi), maka pilihan **$p$** pasti terjadi. Namun, ada satu batas penting yang wajib diingat: dalam logika formal, kata **\"atau\"** bermakna **minimal salah satu terjadi, dan keduanya boleh terjadi bersamaan** (kecuali soal menulis tegas kata \"hanya salah satu\"). Karena itu, apabila Premis 2 justru mengabarkan bahwa **$p$ terjadi**, kamu **tidak boleh** menyimpulkan bahwa $q$ tidak terjadi.\n\nPerhatikan ilustrasi berikut: \"Pada akhir pekan ini, panitia menyelenggarakan simulasi ujian secara daring ($p$) **atau** mengadakan pembekalan tatap muka di aula ($q$). Ternyata panitia tidak menyelenggarakan simulasi ujian secara daring ($\\neg p$).\" Karena pilihan pertama dibatalkan, pilihan kedua wajib dijalankan, sehingga simpulan yang sah adalah **panitia mengadakan pembekalan tatap muka di aula** ($q$).",
    "keyPoints": [
      "**Rumus Silogisme Disjungtif**: $(p \\lor q) \\land \\neg p \\implies q$ (dan berlaku simetris: $(p \\lor q) \\land \\neg q \\implies p$).",
      "**Syarat Sah**: harus ada satu pilihan yang terbukti **tidak terjadi** (batal) agar pilihan lainnya dipastikan terjadi.",
      "**Batas Penting Kata \"Atau\"**: jika Premis 2 menyatakan $p$ **terjadi** pada kalimat $p \\lor q$, kita **tidak bisa** memastikan apakah $q$ ikut dilakukan atau tidak (keduanya mungkin terjadi bersama)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 10: Jebakan Kesesatan Logika, Saat Simpulan Tidak Sah",
    "content": "Salah satu jebakan terbesar di soal TIU SKD CPNS adalah menyajikan dua premis yang sekilas memancing otak untuk langsung menyimpulkan sesuatu, padahal secara kaidah logika **tidak sah** ditarik kesimpulan. Untuk menyatakan bahwa sebuah premis tidak bisa menghasilkan simpulan tertentu, kita menggunakan simbol panah panjang dicoret **$\\not\\implies$**, yang dibaca **\"tidak dapat disimpulkan bahwa\"**. Ketika soal masuk ke dalam dua pola kesesatan berikut, jawaban yang benar adalah opsi **\"Tidak dapat ditarik kesimpulan\"**.\n\nKesesatan pertama adalah **menganggap akibat yang terjadi pasti disebabkan oleh syarat tersebut** (*affirming consequent*). Polanya adalah Premis 1: $p \\Rightarrow q$, lalu Premis 2: fakta **$q$ terjadi**. Dari sini kita **tidak bisa** menyimpulkan bahwa $p$ terjadi (**$(p \\Rightarrow q) \\land q \\not\\implies p$**), karena akibat $q$ bisa muncul dari penyebab lain! Kesesatan kedua adalah **menganggap syarat yang tidak terjadi pasti menggagalkan akibat** (*denying antecedent*). Polanya adalah Premis 1: $p \\Rightarrow q$, lalu Premis 2: fakta **$\\neg p$** ($p$ tidak terjadi). Dari sini kita **tidak bisa** menyimpulkan $\\neg q$ (**$(p \\Rightarrow q) \\land \\neg p \\not\\implies \\neg q$**), karena akibat $q$ tetap bisa terjadi melalui jalur lain.\n\nContoh nyata kesesatan pertama: \"Jika jaringan serat optik putus ($p$), maka koneksi internet kantor terputus ($q$). Siang ini koneksi internet kantor terputus ($q$).\" Apakah serat optik pasti putus? Belum tentu, karena internet bisa mati akibat listrik padam atau gangguan penyedia layanan. Contoh nyata kesesatan kedua: \"Jika curah hujan sangat tinggi ($p$), maka beberapa ruas jalan utama tergenang air ($q$). Hari ini curah hujan tidak tinggi ($\\neg p$).\" Apakah jalan pasti kering? Belum tentu, karena jalan tetap bisa tergenang akibat saluran air tersumbat atau pipa pecah.",
    "keyPoints": [
      "**Kamus Simbol $\\not\\implies$**: panah panjang dicoret yang dibaca **\"tidak dapat disimpulkan bahwa\"** atau **\"belum tentu menyebabkan\"**.",
      "**Kesesatan 1 (Akibat Terjadi)**: $(p \\Rightarrow q) \\land q \\not\\implies p$. Terjadinya akibat $q$ tidak membuktikan bahwa syarat $p$ terjadi.",
      "**Kesesatan 2 (Syarat Gagal)**: $(p \\Rightarrow q) \\land \\neg p \\not\\implies \\neg q$. Tidak terjadinya syarat $p$ tidak menjamin bahwa akibat $q$ ikut batal.",
      "**Patokan Cepat Sah vs Tidak Sah**: dari kalimat $p \\Rightarrow q$, simpulan hanya sah apabila fakta kedua menyebut **$p$ terjadi** (Modus Ponens) atau **$q$ tidak terjadi** (Modus Tollens)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 11: Mengenal Kuantor \"Semua\" dan \"Sebagian\" serta Ingkarannya",
    "content": "Selain kalimat \"Jika–Maka\", soal SKD CPNS sangat sering memakai kata penunjuk jumlah kelompok yang disebut **kuantor**. Ada dua jenis kuantor utama. Pertama, **kuantor universal** (penunjuk jumlah menyeluruh seperti kata **\"semua\"**, **\"setiap\"**, atau **\"seluruh\"**) dengan simbol huruf A terbalik **$\\forall$**, yang dibaca **\"untuk semua anggota $x$ berlaku ...\"**. Kedua, **kuantor eksistensial** (penunjuk jumlah sebagian seperti kata **\"ada\"**, **\"sebagian\"**, **\"beberapa\"**, atau **\"sementara\"**) dengan simbol huruf E menghadap ke kiri **$\\exists$**, yang dibaca **\"ada anggota $x$ yang ...\"**. Penulisan **$P(x)$** melambangkan sifat atau kegiatan yang dimiliki anggota $x$, misalnya \"$x$ membawa papan ujian.\"\n\nSatu hal penting dalam logika CPNS: kata **\"sebagian\"** atau **\"ada\"** hanya berarti **minimal satu anggota memiliki sifat itu**, dan **tidak otomatis berarti anggota yang lain tidak memilikinya**. Lalu, bagaimana cara mengingkari kalimat berkuantor? Untuk menggugurkan pernyataan **\"Semua $A$ bersifat $B$\"** ($\\forall x,\\, P(x)$), kamu tidak perlu membuktikan seluruh anggota $A$ salah. Cukup ditemukan **minimal satu** anggota yang menyimpang, maka klaim \"semua\" langsung terbantahkan! Jadi, ingkaran dari \"Semua $A$ bersifat $B$\" adalah **\"Ada/Sebagian $A$ tidak bersifat $B$\"** ($\\neg(\\forall x,\\, P(x)) \\equiv \\exists x,\\, \\neg P(x)$).\n\nSebaliknya, bagaimana cara menyangkal pernyataan **\"Ada/Beberapa $A$ bersifat $B$\"** ($\\exists x,\\, P(x)$)? Agar klaim \"ada minimal satu\" terbukti salah, berarti **tidak boleh ada satu pun** anggota yang bersifat $B$, atau dengan kata lain **\"Semua $A$ tidak bersifat $B$\"** ($\\neg(\\exists x,\\, P(x)) \\equiv \\forall x,\\, \\neg P(x)$). Sebagai contoh, ingkaran dari \"Semua peserta membawa papan ujian\" adalah \"Ada peserta yang tidak membawa papan ujian.\" Sedangkan ingkaran dari \"Ada peserta rapat yang tidak mengisi daftar hadir\" adalah \"Semua peserta rapat mengisi daftar hadir.\"",
    "keyPoints": [
      "**Kamus Simbol $\\forall$ (Kuantor Universal)**: simbol A terbalik yang dibaca **\"semua\"**, **\"setiap\"**, atau **\"seluruh\"**. Contoh: $\\forall x,\\, P(x)$ = \"Semua peserta membawa papan ujian.\"",
      "**Kamus Simbol $\\exists$ (Kuantor Eksistensial)**: simbol E terbalik yang dibaca **\"ada\"**, **\"sebagian\"**, **\"beberapa\"**, atau **\"sementara\"**.",
      "**Ingkaran \"Semua\"**: $\\neg(\\forall x,\\, P(x)) \\equiv \\exists x,\\, \\neg P(x)$. Ubah kata **\"semua\"** menjadi **\"ada/sebagian\"**, lalu sangkal predikatnya.",
      "**Ingkaran \"Ada/Sebagian\"**: $\\neg(\\exists x,\\, P(x)) \\equiv \\forall x,\\, \\neg P(x)$. Ubah kata **\"ada/sebagian\"** menjadi **\"semua\"**, lalu sangkal predikatnya (setara juga dengan **\"tidak ada yang ...\"**)."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 12: Aturan Irisan Kuantor pada Silogisme Dua Premis",
    "content": "Saat soal menyajikan dua premis yang menggunakan kata **\"semua\"**, **\"sebagian\"**, **\"sementara\"**, atau **\"tidak ada\"**, bayangkan setiap kelompok sebagai himpunan anggota yang saling masuk atau beririsan. Pertama, kombinasi **Semua + Semua $\\implies$ Semua**: jika seluruh anggota $A$ berada di dalam kelompok $B$, dan seluruh anggota $B$ berada di dalam kelompok $C$, maka otomatis **semua** anggota $A$ berada di dalam kelompok $C$. Kedua, kombinasi **Semua + Sebagian $\\implies$ Sebagian**: jika seluruh anggota $B$ punya sifat $C$, dan **sebagian** anggota $A$ (ingat: kata **\"sementara\"** di soal CPNS maknanya sama persis dengan **\"sebagian\"**) termasuk ke dalam $B$, maka **sebagian** anggota $A$ itu pasti memiliki sifat $C$.\n\nKetiga, kombinasi **Sebagian + Sebagian $\\implies$ Tidak dapat ditarik kesimpulan**: mengapa dua kata \"sebagian\" tidak bisa disambung? Bayangkan **sebagian** peserta seminar berasal dari perguruan tinggi negeri ($A$ beririsan dengan $B$), dan **sebagian** lulusan perguruan tinggi negeri bekerja di lembaga riset ($B$ beririsan dengan $C$). Karena irisan pertama dan irisan kedua bisa menempati sisi yang terpisah di dalam kelompok $B$, tidak ada jaminan bahwa keduanya bertemu pada orang yang sama.\n\nKeempat, bagaimana menghadapi kalimat kuantor universal negatif seperti **\"Tidak ada $A$ yang $B$\"**? Ubah dahulu maknanya menjadi **\"Semua $A$ bukan $B$\"**. Sebagai contoh: \"Tidak ada berkas rahasia negara yang boleh dikirim lewat surat elektronik pribadi\" berarti \"Semua berkas rahasia negara tidak boleh dikirim lewat surat elektronik pribadi.\" Jika ditambah premis \"Sebagian laporan hasil audit merupakan berkas rahasia negara\", terapkan aturan **Semua + Sebagian $\\implies$ Sebagian**, sehingga kesimpulan sahnya adalah **sebagian laporan hasil audit tidak boleh dikirim lewat surat elektronik pribadi**.",
    "keyPoints": [
      "**Semua + Semua $\\implies$ Semua**: dua premis menyeluruh yang tersambung menghasilkan simpulan berkuantor **\"semua\"**.",
      "**Semua + Sebagian $\\implies$ Sebagian**: gabungan premis menyeluruh dan sebagian wajib menghasilkan simpulan **\"sebagian\"** (kata **\"sementara\"** bermakna sama dengan **\"sebagian\"**).",
      "**Sebagian + Sebagian $\\implies$ Tidak Dapat Disimpulkan**: dua irisan sebagian tidak menjamin adanya pertemuan anggota di kelompok perantara.",
      "**Aturan \"Tidak Ada $A$ yang $B$\"**: terjemahkan dahulu menjadi **\"Semua $A$ bukan $B$\"**, lalu gabungkan dengan premis lainnya sesuai aturan irisan."
    ]
  },
  {
    "type": "summary",
    "title": "Bagian 13: Soal HOTS 3 Premis serta Kata Jebakan \"Kecuali\" dan \"Hanya Jika\"",
    "content": "Pada soal SKD CPNS tingkat lanjut atau HOTS (*Higher Order Thinking Skills*, yaitu soal penalaran yang menggabungkan beberapa aturan sekaligus), kamu akan menjumpai tiga premis yang disertai kata penghubung jebakan. Strategi paling efektif untuk menyelesaikannya adalah **membaca dari premis terakhir yang berisi fakta spesifik** (misalnya kondisi satu orang atau satu instansi), lalu menelusuri mundur menggunakan **Modus Tollens** atau **Modus Ponens** satu per satu sampai mencapai kesimpulan akhir.\n\nDua pola yang sering mengecoh peserta pada soal 3 premis adalah kata **\"kecuali\"** dan akibat gabungan **\"dan\"**. Pertama, kalimat \"Semua pegawai wajib memakai seragam batik, **kecuali** pegawai yang bertugas di lapangan\" berarti tidak ada pengecualian lain selain tugas di lapangan. Jika diketahui seorang pegawai ternyata tidak memakai seragam batik, ia dipastikan **sedang bertugas di lapangan**. Kedua, pada implikasi dengan akibat gabungan $p \\Rightarrow (q \\land r)$, apabila fakta menunjukkan salah satu komponen akibat gagal (misalnya $\\neg r$ saja), seluruh akibat $(q \\land r)$ dianggap gagal, sehingga dengan **Modus Tollens** kamu wajib menyimpulkan **$\\neg p$**.\n\nJebakan ketiga yang paling sering membalik logika peserta adalah frasa **\"$p$ hanya jika $q$\"**. Banyak peserta mengiranya sama dengan \"$q \\Rightarrow p$\", padahal artinya justru **$p \\Rightarrow q$**! Kalimat \"$p$ hanya jika $q$\" bermakna bahwa **$p$ tidak mungkin terwujud apabila $q$ tidak dipenuhi lebih dulu**. Contohnya: \"Dana bantuan operasional dicairkan ($p$) **hanya jika** laporan pertanggungjawaban sudah disahkan ($q$).\" Kalimat ini berpola $p \\Rightarrow q$. Jadi, ketika diketahui laporan pertanggungjawaban **belum disahkan** ($\\neg q$), dengan **Modus Tollens** kita memastikan bahwa dana bantuan operasional **tidak dicairkan** ($\\neg p$).",
    "keyPoints": [
      "**Langkah Mundur Soal 3 Premis**: mulai dari premis berisi fakta spesifik di bagian akhir, lalu kaitkan ke belakang menggunakan Modus Tollens atau Modus Ponens.",
      "**Aturan Kata \"Kecuali\"**: jika seseorang tidak memenuhi aturan umum, maka orang tersebut pasti termasuk dalam kelompok pengecualian yang tertulis.",
      "**Aturan Akibat Gabungan \"Dan\"**: pada $p \\Rightarrow (q \\land r)$, gagalnya satu komponen akibat ($\\neg q$ saja atau $\\neg r$ saja) sudah cukup untuk menarik simpulan $\\neg p$.",
      "**Aturan Frasa \"$p$ hanya jika $q$\"**: wajib diterjemahkan menjadi **$p \\Rightarrow q$** (jangan terbalik menjadi $q \\Rightarrow p$)."
    ]
  },
  {
    "type": "comparison_table",
    "title": "Bagian 14: Peta Rangkuman Cepat & Cara Mencoret Jawaban Salah dalam 15 Detik",
    "headers": [
      "Bentuk Soal / Premis",
      "Rumus Simbol",
      "Simpulan atau Setara yang Sah",
      "Opsi Jebakan untuk Langsung Dicoret"
    ],
    "rows": [
      [
        "Ekuivalensi Implikasi (Kontraposisi & Bentuk \"Atau\")",
        "$p \\Rightarrow q$",
        "$\\neg q \\Rightarrow \\neg p$ (tukar & sangkal kedua sisi) atau $\\neg p \\lor q$ (\"tidak $p$ atau $q$\")",
        "Hanya menukar posisi ($q \\Rightarrow p$) atau hanya menyangkal tanpa menukar ($\\neg p \\Rightarrow \\neg q$)"
      ],
      [
        "Ingkaran Implikasi (\"Jika–Maka\")",
        "$\\neg(p \\Rightarrow q)$",
        "$p \\land \\neg q$ ($p$ tetap terjadi **dan** $q$ tidak terjadi)",
        "Opsi yang masih memakai kata \"jika–maka\" atau ikut menyangkal bagian depan ($p$)"
      ],
      [
        "Hukum De Morgan (\"Dan\" / \"Atau\")",
        "$\\neg(p \\land q)$ dan $\\neg(p \\lor q)$",
        "$\\neg p \\lor \\neg q$ (\"dan\" jadi \"atau\") dan $\\neg p \\land \\neg q$ (\"atau\" jadi \"dan\")",
        "Opsi yang menyangkal kalimat tetapi tidak mengubah kata \"dan\" menjadi \"atau\" (atau sebaliknya)"
      ],
      [
        "Ingkaran Kuantor (\"Semua\" / \"Ada\")",
        "$\\neg(\\forall x,\\, P(x))$ dan $\\neg(\\exists x,\\, P(x))$",
        "Ingkaran \"Semua\" $\\equiv$ \"Ada/Sebagian tidak\"; ingkaran \"Ada\" $\\equiv$ \"Semua tidak\"",
        "Ingkaran \"Semua\" yang tetap dijawab memakai kata \"Semua\" atau \"Tidak ada\""
      ],
      [
        "Modus Ponens & Modus Tollens",
        "$(p \\Rightarrow q) \\land p \\implies q$ dan $(p \\Rightarrow q) \\land \\neg q \\implies \\neg p$",
        "Syarat $p$ terjadi $\\implies$ akibat $q$ terjadi; akibat $q$ gagal $\\implies$ syarat $p$ gagal",
        "Opsi yang menyimpulkan $p$ dari terjadinya $q$, atau menyimpulkan $\\neg q$ dari gagalnya $p$"
      ],
      [
        "Silogisme Hipotetis & Disjungtif",
        "$(p \\Rightarrow q) \\land (q \\Rightarrow r) \\implies (p \\Rightarrow r)$ dan $(p \\lor q) \\land \\neg p \\implies q$",
        "Rantai syarat menyambung awal ke akhir; satu pilihan batal $\\implies$ pilihan lain terjadi",
        "Menyimpulkan $\\neg q$ padahal premis hanya menyebut $p$ terjadi pada kalimat \"atau\""
      ],
      [
        "Kesesatan Logika (Tidak Sah)",
        "$(p \\Rightarrow q) \\land q \\not\\implies p$ dan $(p \\Rightarrow q) \\land \\neg p \\not\\implies \\neg q$",
        "Tidak dapat ditarik simpulan (sebab lain masih mungkin terjadi)",
        "Opsi yang memaksakan kepastian saat premis hanya menyebut akibat terjadi atau syarat gagal"
      ],
      [
        "Irisan Kuantor (Dua Premis)",
        "Semua + Semua; Semua + Sebagian; Sebagian + Sebagian",
        "Semua + Semua $\\implies$ Semua; Semua + Sebagian $\\implies$ Sebagian; Sebagian + Sebagian $\\implies$ Tidak dapat disimpulkan",
        "Premis \"Semua\" + \"Sebagian/Sementara\" yang dijawab dengan kata \"Semua\""
      ],
      [
        "Kata Jebakan (\"Hanya Jika\" & \"Kecuali\")",
        "\"$p$ hanya jika $q$\" $\\equiv p \\Rightarrow q$; akibat $q \\land r$ gagal satu",
        "Telusuri mundur dari fakta spesifik menggunakan Modus Tollens atau kelompok pengecualian",
        "Membalik \"$p$ hanya jika $q$\" menjadi $q \\Rightarrow p$"
      ]
    ]
  }
],
  microDrills: [
    {
      id: 'TIU-V02-MD-01',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Modus Tollens Dasar',
      stem: 'Jika anggaran perjalanan dinas disetujui, maka tim auditor berangkat ke lapangan. Tim auditor tidak berangkat ke lapangan. Kesimpulan yang paling tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Anggaran perjalanan dinas disetujui, namun keberangkatan ditunda.',
          optionAnalysis: 'Salah. Mengandaikan $p$ tetap benar padahal $q$ sudah diingkari ($\\neg q$).',
        },
        {
          key: 'B',
          text: 'Anggaran perjalanan dinas tidak disetujui.',
          optionAnalysis:
            'Benar. Menggunakan kaidah Modus Tollens: dari $p \\Rightarrow q$ dan $\\neg q$, sah disimpulkan $\\neg p$.',
        },
        {
          key: 'C',
          text: 'Sebagian tim auditor tetap berangkat tanpa anggaran.',
          optionAnalysis: 'Salah. Bertentangan langsung dengan fakta premis kedua bahwa tim tidak berangkat.',
        },
        {
          key: 'D',
          text: 'Jika tim auditor tidak berangkat, anggaran tetap dicairkan.',
          optionAnalysis: 'Salah. Mengubah hubungan implikasi menjadi kesimpulan yang berlawanan dengan premis pertama.',
        },
        {
          key: 'E',
          text: 'Tidak dapat ditarik kesimpulan.',
          optionAnalysis:
            'Salah. Pengingkaran konsekuen ($\\neg q$) pada implikasi menghasilkan simpulan sah ($\\neg p$) melalui Modus Tollens.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Misalkan $p$: anggaran perjalanan dinas disetujui, dan $q$: tim auditor berangkat ke lapangan.\n- Premis 1: $p \\Rightarrow q$\n- Premis 2: $\\neg q$\nBerdasarkan kaidah **Modus Tollens**, pengingkaran terhadap konsekuen ($\\neg q$) memaksa anteseden ikut salah ($\\neg p$). Jadi, anggaran perjalanan dinas tidak disetujui.',
        fastTrick:
          'Cek arah balik panah: jika akibat tidak terjadi ($\\neg q$), maka syarat pemicunya ($\\neg p$) pasti tidak terjadi.',
      },
    },
    {
      id: 'TIU-V02-MD-02',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Ekuivalensi Kontraposisi',
      stem: 'Pernyataan yang memiliki nilai kebenaran setara (ekuivalen) dengan kalimat "Jika intensitas hujan tinggi, maka debit sungai meluap" adalah ....',
      options: [
        {
          key: 'A',
          text: 'Jika intensitas hujan tidak tinggi, maka debit sungai tidak meluap.',
          optionAnalysis:
            'Salah. Ini adalah bentuk invers ($\\neg p \\Rightarrow \\neg q$) yang tidak ekuivalen dengan $p \\Rightarrow q$.',
        },
        {
          key: 'B',
          text: 'Jika debit sungai meluap, maka intensitas hujan tinggi.',
          optionAnalysis:
            'Salah. Ini adalah bentuk konvers ($q \\Rightarrow p$) yang tidak ekuivalen dengan $p \\Rightarrow q$.',
        },
        {
          key: 'C',
          text: 'Intensitas hujan tinggi dan debit sungai tidak meluap.',
          optionAnalysis: 'Salah. Ini adalah negasi dari pernyataan asal ($p \\land \\neg q$), bukan ekuivalensinya.',
        },
        {
          key: 'D',
          text: 'Jika debit sungai tidak meluap, maka intensitas hujan tidak tinggi.',
          optionAnalysis:
            'Benar. Kontraposisi $\\neg q \\Rightarrow \\neg p$ selalu memiliki nilai kebenaran yang identik dengan $p \\Rightarrow q$.',
        },
        {
          key: 'E',
          text: 'Intensitas hujan tinggi atau debit sungai meluap.',
          optionAnalysis:
            'Salah. Ekuivalensi disjungtif yang benar adalah $\\neg p \\lor q$ (tidak tinggi atau meluap), bukan $p \\lor q$.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Misalkan $p$: intensitas hujan tinggi, dan $q$: debit sungai meluap. Pernyataan asal berbentuk implikasi $p \\Rightarrow q$. Secara aljabar logika, implikasi hanya ekuivalen dengan dua bentuk:\n1. **Kontraposisi:** $\\neg q \\Rightarrow \\neg p$ ("Jika debit sungai tidak meluap, maka intensitas hujan tidak tinggi").\n2. **Disjungsi:** $\\neg p \\lor q$ ("Intensitas hujan tidak tinggi atau debit sungai meluap").',
        fastTrick:
          'Untuk mencari ekuivalen implikasi "Jika A maka B", cukup **tukar posisi dan negasikan keduanya**: "Jika bukan B maka bukan A".',
      },
    },
    {
      id: 'TIU-V02-MD-03',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Hukum De Morgan & Negasi Implikasi',
      stem: 'Ingkaran (negasi) dari pernyataan "Jika hari ini rapat paripurna digelar, maka semua kepala dinas wajib hadir" yang paling tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Hari ini rapat paripurna digelar dan ada kepala dinas yang tidak wajib hadir.',
          optionAnalysis:
            'Benar. Negasi $p \\Rightarrow q$ adalah $p \\land \\neg q$, dan negasi kuantor "semua wajib hadir" adalah "ada yang tidak wajib hadir".',
        },
        {
          key: 'B',
          text: 'Jika hari ini rapat paripurna tidak digelar, maka ada kepala dinas yang tidak wajib hadir.',
          optionAnalysis: 'Salah. Negasi dari sebuah implikasi bukanlah implikasi baru, melainkan konjungsi ($p \\land \\neg q$).',
        },
        {
          key: 'C',
          text: 'Hari ini rapat paripurna digelar dan semua kepala dinas tidak wajib hadir.',
          optionAnalysis:
            'Salah. Ingkaran dari kuantor universal "semua wajib hadir" bukan "semua tidak wajib hadir", melainkan "ada/sebagian yang tidak wajib hadir".',
        },
        {
          key: 'D',
          text: 'Hari ini rapat paripurna tidak digelar atau semua kepala dinas wajib hadir.',
          optionAnalysis: 'Salah. $\\neg p \\lor q$ merupakan bentuk ekuivalen dari implikasi asal, bukan negasinya.',
        },
        {
          key: 'E',
          text: 'Jika ada kepala dinas yang tidak wajib hadir, maka hari ini rapat paripurna tidak digelar.',
          optionAnalysis: 'Salah. Kalimat ini adalah bentuk kontraposisi yang ekuivalen dengan kalimat asal.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Misalkan $p$: hari ini rapat paripurna digelar, dan $q$: semua kepala dinas wajib hadir ($\\forall x, H(x)$).\nIngkaran implikasi diturunkan sebagai:\n$$\\neg(p \\Rightarrow q) \\equiv \\neg(\\neg p \\lor q) \\equiv p \\land \\neg q$$\nKemudian terapkan ingkaran kuantor pada $\\neg q$:\n$$\\neg(\\forall x, H(x)) \\equiv \\exists x, \\neg H(x)$$\nJadi negasi lengkapnya adalah: "Hari ini rapat paripurna digelar dan ada kepala dinas yang tidak wajib hadir."',
        trapWarning:
          'Jangan memilih opsi C! Mengingkari kata "semua" menjadi "semua tidak" adalah kesalahan kuantor paling umum.',
      },
    },
    {
      id: 'TIU-V02-MD-04',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Hukum De Morgan Konjungsi & Disjungsi',
      stem: 'Diketahui pernyataan: "Server utama mengalami gangguan **dan** jaringan cadangan terputus." Ingkaran yang tepat dari pernyataan tersebut adalah ....',
      options: [
        {
          key: 'A',
          text: 'Server utama tidak mengalami gangguan dan jaringan cadangan tidak terputus.',
          optionAnalysis:
            'Salah. Lupa mengubah kata hubung **dan** ($\\land$) menjadi **atau** ($\\lor$) sesuai Hukum De Morgan.',
        },
        {
          key: 'B',
          text: 'Jika server utama tidak mengalami gangguan, maka jaringan cadangan tidak terputus.',
          optionAnalysis: 'Salah. Bentuk implikasi $\\neg p \\Rightarrow \\neg q$ bernilai $\\equiv p \\lor \\neg q$, bukan $\\neg p \\lor \\neg q$.',
        },
        {
          key: 'C',
          text: 'Server utama mengalami gangguan atau jaringan cadangan tidak terputus.',
          optionAnalysis: 'Salah. Komponen pertama ($p$) belum dinegasikan.',
        },
        {
          key: 'D',
          text: 'Server utama tidak mengalami gangguan dan jaringan cadangan tetap terputus.',
          optionAnalysis: 'Salah. Hanya menegasi satu komponen dengan operator konjungsi.',
        },
        {
          key: 'E',
          text: 'Server utama tidak mengalami gangguan atau jaringan cadangan tidak terputus.',
          optionAnalysis:
            'Benar. Sesuai Hukum De Morgan $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Misalkan $p$: server utama mengalami gangguan, dan $q$: jaringan cadangan terputus. Pernyataan asal berbentuk konjungsi $p \\land q$. Berdasarkan **Hukum De Morgan**:\n$$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$$\nArtinya, kedua proposisi dinegasikan dan operator "dan" ($\\land$) berbalik menjadi "atau" ($\\lor$): "Server utama tidak mengalami gangguan atau jaringan cadangan tidak terputus."',
        fastTrick:
          'Rumus De Morgan: negasi selalu **membalik** "DAN" menjadi "ATAU" dan menegasi kedua sisinya.',
      },
    },
    {
      id: 'TIU-V02-MD-05',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Silogisme Kuantor Universal + Eksistensial',
      stem: 'Semua ASN di Kementerian X wajib mengikuti pelatihan digitalisasi. Sebagian pegawai berprestasi merupakan ASN di Kementerian X. Simpulan yang tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Semua pegawai berprestasi wajib mengikuti pelatihan digitalisasi.',
          optionAnalysis:
            'Salah. Premis kedua hanya menyebut "sebagian", sehingga tidak sah digeneralisasi menjadi "semua".',
        },
        {
          key: 'B',
          text: 'Semua peserta pelatihan digitalisasi adalah pegawai berprestasi.',
          optionAnalysis: 'Salah. Membalik posisi himpunan tanpa dasar dari premis.',
        },
        {
          key: 'C',
          text: 'Sebagian pegawai berprestasi wajib mengikuti pelatihan digitalisasi.',
          optionAnalysis:
            'Benar. Kombinasi premis universal ($\\forall$) dan eksistensial ($\\exists$) menghasilkan simpulan eksistensial ($\\exists$).',
        },
        {
          key: 'D',
          text: 'Sebagian ASN di Kementerian X tidak wajib mengikuti pelatihan digitalisasi.',
          optionAnalysis: 'Salah. Bertentangan langsung dengan premis pertama yang menyatakan "semua ASN".',
        },
        {
          key: 'E',
          text: 'Tidak ada pegawai berprestasi yang mengikuti pelatihan digitalisasi.',
          optionAnalysis: 'Salah. Bertolak belakang dengan irisan himpunan pegawai berprestasi yang menjadi ASN.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misalkan:\n- $A(x)$: $x$ adalah ASN Kementerian X\n- $D(x)$: $x$ wajib mengikuti pelatihan digitalisasi\n- $P(x)$: $x$ adalah pegawai berprestasi\n\nPremis 1: $\\forall x (A(x) \\Rightarrow D(x))$\nPremis 2: $\\exists x (P(x) \\land A(x))$\nKarena ada objek $x$ yang merupakan $P$ sekaligus $A$, dan setiap $A$ pasti $D$, maka objek $x$ tersebut pasti memenuhi $P(x) \\land D(x)$, yakni "Sebagian pegawai berprestasi wajib mengikuti pelatihan digitalisasi."',
        fastTrick:
          'Rumus cepat kuantor: **Semua + Sebagian $\\rightarrow$ Sebagian**. Coret suku tengah yang sama ("ASN Kementerian X") dan gabungkan sisanya dengan kata "Sebagian".',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-V02-HOTS-01',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Silogisme 3 Premis Konsekuen Konjungtif + Kontraposisi',
      stem: 'Jika proyek kawasan industri disetujui ($p$), maka analisis dampak lingkungan diterbitkan ($q$) dan akses jalan tol dibuka ($r$). Jika akses jalan tol dibuka ($r$), maka arus logistik pelabuhan meningkat ($s$). Diketahui arus logistik pelabuhan tidak meningkat ($\\neg s$). Simpulan yang paling tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Analisis dampak lingkungan tidak diterbitkan.',
          optionAnalysis:
            'Salah. Dari $\\neg r$ kita menyimpulkan $\\neg(q \\land r) \\equiv \\neg q \\lor \\neg r$; status $q$ sendiri tidak wajib salah karena $\\neg r$ sudah membuat $q \\land r$ bernilai salah.',
        },
        {
          key: 'B',
          text: 'Proyek kawasan industri disetujui, namun akses jalan tol tidak dibuka.',
          optionAnalysis: 'Salah. Jika proyek disetujui, akses jalan tol wajib ikut dibuka.',
        },
        {
          key: 'C',
          text: 'Proyek kawasan industri tidak disetujui.',
          optionAnalysis:
            'Benar. $\\neg s \\xrightarrow{MT} \\neg r \\implies \\neg(q \\land r) \\xrightarrow{MT} \\neg p$.',
        },
        {
          key: 'D',
          text: 'Analisis dampak lingkungan tidak diterbitkan dan proyek kawasan industri tidak disetujui.',
          optionAnalysis: 'Salah. Kebalikan konjungsi tidak memaksa $q$ ikut bernilai salah.',
        },
        {
          key: 'E',
          text: 'Tidak dapat ditarik kesimpulan mengenai status proyek kawasan industri.',
          optionAnalysis:
            'Salah. Pengingkaran terhadap satu bagian dari konsekuen konjungtif ($q \\land r$) sah memicu Modus Tollens.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Uraikan struktur proposisi menjadi bentuk simbolik:\n- Premis 1: $p \\Rightarrow (q \\land r)$\n- Premis 2: $r \\Rightarrow s$\n- Premis 3 (Fakta): $\\neg s$\n\nLangkah deduksi:\n1. Dari $r \\Rightarrow s$ dan $\\neg s$, melalui **Modus Tollens** diperoleh $\\neg r$.\n2. Karena $r$ salah, maka konjungsi $(q \\land r)$ bernilai salah ($\\neg(q \\land r) \\equiv \\neg q \\lor \\neg r$ bernilai benar).\n3. Dari $p \\Rightarrow (q \\land r)$ dan $\\neg(q \\land r)$, melalui **Modus Tollens** diperoleh $\\neg p$: proyek kawasan industri tidak disetujui.',
        trapWarning:
          'Peserta sering ragu mengeksekusi Modus Tollens karena $q$ tidak diketahui statusnya. Ingat: dalam konjungsi $q \\land r$, cukup **satu saja** komponen salah ($\\neg r$), seluruh paket konjungsi langsung salah!',
      },
    },
    {
      id: 'TIU-V02-HOTS-02',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Modus Tollens Anteseden Disjungtif & De Morgan',
      stem: 'Jika tingkat inflasi melonjak **atau** nilai tukar melemah tajam, maka bank sentral menaikkan suku bunga acuan. Bank sentral mempertahankan suku bunga acuan (tidak menaikkannya). Kesimpulan yang sah adalah ....',
      options: [
        {
          key: 'A',
          text: 'Tingkat inflasi tidak melonjak dan nilai tukar tidak melemah tajam.',
          optionAnalysis:
            'Benar. $\\neg r \\xrightarrow{MT} \\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$ (keduanya wajib tidak terjadi).',
        },
        {
          key: 'B',
          text: 'Tingkat inflasi tidak melonjak atau nilai tukar tidak melemah tajam.',
          optionAnalysis:
            'Salah. Lupa membalik operator "atau" ($\\lor$) menjadi "dan" ($\\land$) saat menerapkan Hukum De Morgan.',
        },
        {
          key: 'C',
          text: 'Tingkat inflasi tidak melonjak, tetapi nilai tukar melemah tajam.',
          optionAnalysis: 'Salah. Jika nilai tukar melemah tajam ($q$), maka pemicu $p \\lor q$ terpenuhi sehingga suku bunga seharusnya naik.',
        },
        {
          key: 'D',
          text: 'Bank sentral tidak menaikkan suku bunga karena inflasi rendah saja.',
          optionAnalysis: 'Salah. Syarat tidak naiknya suku bunga menuntut kedua faktor pemicu tidak terjadi sekaligus.',
        },
        {
          key: 'E',
          text: 'Tidak dapat ditarik kesimpulan karena terdapat dua penyebab.',
          optionAnalysis: 'Salah. Peniadaan hasil pada disjungsi pemicu justru mengunci kedua penyebab sekaligus.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Misalkan $p$: tingkat inflasi melonjak, $q$: nilai tukar melemah tajam, dan $r$: bank sentral menaikkan suku bunga acuan.\n- Premis 1: $(p \\lor q) \\Rightarrow r$\n- Premis 2: $\\neg r$\n\nMelalui **Modus Tollens**, diperoleh $\\neg(p \\lor q)$. Terapkan **Hukum De Morgan**:\n$$\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$$\nArtinya, **kedua** kondisi pemicu harus tidak terjadi secara bersamaan: tingkat inflasi tidak melonjak **dan** nilai tukar tidak melemah tajam.',
        fastTrick:
          'Kalau ada dua pemicu dihubungkan dengan **ATAU**, lalu akibatnya tidak terjadi, berarti **KEDUANYA** tidak terjadi (pakai **DAN**).',
      },
    },
    {
      id: 'TIU-V02-HOTS-03',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Konsekuen Disjungtif + Silogisme Disjungtif',
      stem: 'Jika verifikasi berkas selesai tepat waktu, maka pelamar dipanggil wawancara daring atau mengikuti uji kompetensi tertulis. Jika pelamar dipanggil wawancara daring, ia menerima tautan konferensi video. Diketahui verifikasi berkas Nadia selesai tepat waktu, namun Nadia tidak menerima tautan konferensi video. Simpulan yang tepat mengenai Nadia adalah ....',
      options: [
        {
          key: 'A',
          text: 'Nadia dipanggil wawancara daring tanpa tautan konferensi video.',
          optionAnalysis: 'Salah. Bertentangan dengan premis kedua bahwa panggilan wawancara daring pasti diikuti tautan konferensi video.',
        },
        {
          key: 'B',
          text: 'Verifikasi berkas Nadia sebenarnya belum selesai tepat waktu.',
          optionAnalysis: 'Salah. Bertentangan langsung dengan fakta yang dinyatakan di soal.',
        },
        {
          key: 'C',
          text: 'Nadia mengikuti uji kompetensi tertulis sekaligus wawancara daring.',
          optionAnalysis: 'Salah. Nadia sudah dipastikan tidak dipanggil wawancara daring.',
        },
        {
          key: 'D',
          text: 'Nadia mengikuti uji kompetensi tertulis.',
          optionAnalysis:
            'Benar. $p \\Rightarrow (q \\lor r)$ dan $p$ menghasilkan $q \\lor r$; $\\neg s$ dan $q \\Rightarrow s$ menghasilkan $\\neg q$; maka dengan Silogisme Disjungtif diperoleh $r$.',
        },
        {
          key: 'E',
          text: 'Nadia tidak mengikuti uji kompetensi tertulis maupun wawancara daring.',
          optionAnalysis: 'Salah. Melanggar implikasi pertama karena premis $p$ telah terpenuhi.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Definisikan proposisi untuk Nadia:\n- $p$: verifikasi berkas selesai tepat waktu\n- $q$: dipanggil wawancara daring\n- $r$: mengikuti uji kompetensi tertulis\n- $s$: menerima tautan konferensi video\n\nPremis dan fakta:\n1. $p \\Rightarrow (q \\lor r)$\n2. $q \\Rightarrow s$\n3. Fakta: $p$ dan $\\neg s$\n\nDeduksi berantai:\n- Dari $p$ dan $p \\Rightarrow (q \\lor r)$ (**Modus Ponens**) $\\implies q \\lor r$.\n- Dari $\\neg s$ dan $q \\Rightarrow s$ (**Modus Tollens**) $\\implies \\neg q$.\n- Dari $q \\lor r$ dan $\\neg q$ (**Silogisme Disjungtif**) $\\implies r$: Nadia mengikuti uji kompetensi tertulis.',
        fastTrick:
          'Pecah opsi bercabang: fakta $p$ memaksa minimal satu cabang ($q$ atau $r$) benar. Karena $\\neg s$ membunuh cabang $q$, cabang $r$ otomatis menang.',
      },
    },
    {
      id: 'TIU-V02-HOTS-04',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kesesatan Formal Konvers & Invers (Simpulan Tidak Sah)',
      stem: 'Jika efisiensi rantai pasok meningkat, maka biaya distribusi logistik menurun. Jika biaya distribusi logistik menurun, maka harga pangan di tingkat konsumen stabil. Pada kuartal ketiga tahun ini, harga pangan di tingkat konsumen terpantau stabil. Kesimpulan yang sah mengenai efisiensi rantai pasok dan biaya distribusi logistik adalah ....',
      options: [
        {
          key: 'A',
          text: 'Efisiensi rantai pasok pasti meningkat dan biaya distribusi logistik menurun.',
          optionAnalysis:
            'Salah. Menarik simpulan $p$ dan $q$ dari $r$ merupakan **Kesesatan Konvers** (Affirming the Consequent).',
        },
        {
          key: 'B',
          text: 'Biaya distribusi logistik pasti menurun, tetapi efisiensi rantai pasok belum tentu meningkat.',
          optionAnalysis: 'Salah. $r$ tidak membuktikan $q$ karena stabilitas harga bisa disebabkan faktor lain (mis. subsidi atau panen raya).',
        },
        {
          key: 'C',
          text: 'Efisiensi rantai pasok tidak meningkat sehingga biaya distribusi tidak menurun.',
          optionAnalysis: 'Salah. Tidak ada premis yang menyatakan efisiensi atau biaya tidak membaik.',
        },
        {
          key: 'D',
          text: 'Jika efisiensi rantai pasok tidak meningkat, maka harga pangan tidak stabil.',
          optionAnalysis: 'Salah. Ini adalah kesesatan invers dari rantai implikasi $p \\Rightarrow r$.',
        },
        {
          key: 'E',
          text: 'Tidak dapat ditarik kesimpulan yang pasti mengenai status efisiensi rantai pasok maupun biaya distribusi logistik.',
          optionAnalysis:
            'Benar. Dari $p \\Rightarrow q \\Rightarrow r$ dan fakta $r$, tidak ada deduksi sah terhadap $p$ ataupun $q$ (menghindari kesesatan konvers).',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Rantai premis:\n- $p$: efisiensi rantai pasok meningkat\n- $q$: biaya distribusi logistik menurun\n- $r$: harga pangan stabil\n\nDengan Silogisme Hipotetis diperoleh $p \\Rightarrow q \\Rightarrow r$. Namun fakta yang diberikan adalah **$r$** (konsekuen akhir bernilai benar). Dalam logika formal, $(p \\Rightarrow r) \\land r$ **tidak sah** menyimpulkan $p$ (Kesesatan *Affirming the Consequent*), karena $r$ dapat terjadi akibat faktor eksternal di luar $p$ dan $q$ (misalnya operasi pasar pemerintah). Oleh karena itu, status $p$ dan $q$ tidak dapat dipastikan.',
        trapWarning:
          'Waspadai jebakan nalar intuitif! Banyak peserta langsung memilih opsi A karena merasa ceritanya masuk akal. Dalam logika SKD, panah satu arah $p \\Rightarrow r$ tidak pernah bisa dibalik menjadi $r \\Rightarrow p$.',
      },
    },
    {
      id: 'TIU-V02-HOTS-05',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Operator Bersyarat ("Hanya Jika" & "Kecuali")',
      stem: 'Seorang pelamar dinyatakan lulus seleksi administrasi **hanya jika** seluruh dokumen unggahannya terverifikasi asli. Pelamar tidak dapat mengikuti ujian CAT **kecuali** ia lulus seleksi administrasi. Diketahui dokumen unggahan milik Bima tidak terverifikasi asli. Simpulan yang tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Bima tetap dapat mengikuti ujian CAT apabila mendaftar ulang.',
          optionAnalysis: 'Salah. Premis kedua menetapkan kelulusan administrasi sebagai syarat mutlak ujian CAT.',
        },
        {
          key: 'B',
          text: 'Bima tidak dapat mengikuti ujian CAT.',
          optionAnalysis:
            'Benar. "$L$ hanya jika $V$" berarti $L \\Rightarrow V$, dan "tidak $C$ kecuali $L$" berarti $\\neg L \\Rightarrow \\neg C$. Dari $\\neg V$ diperoleh $\\neg L$, lalu $\\neg C$.',
        },
        {
          key: 'C',
          text: 'Bima lulus seleksi administrasi, tetapi tidak dapat mengikuti ujian CAT.',
          optionAnalysis: 'Salah. Karena $\\neg V$, Bima tidak mungkin lulus seleksi administrasi.',
        },
        {
          key: 'D',
          text: 'Jika Bima tidak mengikuti ujian CAT, maka dokumennya terverifikasi asli.',
          optionAnalysis: 'Salah. Berlawanan langsung dengan fakta bahwa dokumen Bima tidak terverifikasi asli.',
        },
        {
          key: 'E',
          text: 'Tidak dapat ditarik kesimpulan karena urutan syaratnya terbalik.',
          optionAnalysis: 'Salah. Arah panah kedua premis justru tersambung rapi secara transitif.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Terjemahkan kata kunci operator secara ketat:\n- $L$: lulus seleksi administrasi\n- $V$: seluruh dokumen terverifikasi asli\n- $C$: dapat mengikuti ujian CAT\n\n1. "$L$ **hanya jika** $V$" berarti $V$ adalah syarat perlu bagi $L$: $L \\Rightarrow V$ (kontraposisi: $\\neg V \\Rightarrow \\neg L$).\n2. "Tidak $C$ **kecuali** $L$" berarti jika tidak $L$ maka tidak $C$: $\\neg L \\Rightarrow \\neg C$ (setara $C \\Rightarrow L$).\n\nGabungkan dengan fakta $\\neg V$:\n$$\\neg V \\implies \\neg L \\implies \\neg C$$\nJadi, Bima tidak dapat mengikuti ujian CAT.',
        fastTrick:
          'Ingat dua terjemahan emas: "**A hanya jika B**" $= A \\Rightarrow B$; "**tidak X kecuali Y**" $= \\neg Y \\Rightarrow \\neg X$.',
      },
    },
    {
      id: 'TIU-V02-HOTS-06',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Negasi Implikasi Majemuk Berkomponen Disjungsi',
      stem: 'Ingkaran (negasi) yang paling tepat dari pernyataan: "Jika proyek strategis selesai tepat waktu, maka serapan anggaran daerah efisien **atau** tingkat kepuasan publik meningkat" adalah ....',
      options: [
        {
          key: 'A',
          text: 'Proyek strategis tidak selesai tepat waktu, atau serapan anggaran daerah efisien dan tingkat kepuasan publik meningkat.',
          optionAnalysis: 'Salah. Tidak mengikuti kaidah $\\neg(p \\Rightarrow (q \\lor r))$.',
        },
        {
          key: 'B',
          text: 'Jika proyek strategis tidak selesai tepat waktu, maka serapan anggaran daerah tidak efisien dan tingkat kepuasan publik tidak meningkat.',
          optionAnalysis: 'Salah. Negasi dari pernyataan implikasi berbentuk konjungsi, bukan implikasi baru.',
        },
        {
          key: 'C',
          text: 'Proyek strategis selesai tepat waktu, dan serapan anggaran daerah tidak efisien atau tingkat kepuasan publik tidak meningkat.',
          optionAnalysis:
            'Salah. Lupa membalik operator "atau" menjadi "dan" pada bagian konsekuen saat menerapkan Hukum De Morgan.',
        },
        {
          key: 'D',
          text: 'Proyek strategis selesai tepat waktu, serta serapan anggaran daerah tidak efisien dan tingkat kepuasan publik tidak meningkat.',
          optionAnalysis:
            'Benar. $\\neg(p \\Rightarrow (q \\lor r)) \\equiv p \\land \\neg(q \\lor r) \\equiv p \\land \\neg q \\land \\neg r$.',
        },
        {
          key: 'E',
          text: 'Jika serapan anggaran daerah tidak efisien dan tingkat kepuasan publik tidak meningkat, maka proyek strategis tidak selesai tepat waktu.',
          optionAnalysis: 'Salah. Kalimat ini adalah kontraposisi yang bernilai ekuivalen dengan pernyataan asal, bukan negasinya.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Misalkan $p$: proyek strategis selesai tepat waktu, $q$: serapan anggaran daerah efisien, dan $r$: tingkat kepuasan publik meningkat.\nPernyataan asal berbentuk $p \\Rightarrow (q \\lor r)$.\n\nLakukan penegasian dua tahap:\n1. Negasi implikasi: $\\neg(p \\Rightarrow (q \\lor r)) \\equiv p \\land \\neg(q \\lor r)$.\n2. Hukum De Morgan pada bagian belakang: $\\neg(q \\lor r) \\equiv \\neg q \\land \\neg r$.\n\nMaka hasil akhirnya adalah $p \\land \\neg q \\land \\neg r$: proyek strategis selesai tepat waktu, serta serapan anggaran daerah tidak efisien **dan** tingkat kepuasan publik tidak meningkat.',
        fastTrick:
          'Agar janji "Jika $p$ maka ($q$ atau $r$)" terbukti bohong (ternegasi), syarat $p$ harus terjadi, sementara **kedua** janjinya ($q$ maupun $r$) harus gagal total.',
      },
    },
    {
      id: 'TIU-V02-HOTS-07',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Ekuivalensi Disjungtif pada Silogisme 3 Premis',
      stem: 'Rapat koordinasi nasional ditunda **atau** semua kepala bidang menghadiri forum tepat waktu. Jika semua kepala bidang menghadiri forum tepat waktu, maka draf kebijakan tata ruang disahkan. Jika draf kebijakan tata ruang disahkan, maka sosialisasi peraturan daerah dimulai pekan depan. Diketahui sosialisasi peraturan daerah tidak dimulai pekan depan. Simpulan yang tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Rapat koordinasi nasional ditunda.',
          optionAnalysis:
            'Benar. $\\neg D \\xrightarrow{MT} \\neg S \\xrightarrow{MT} \\neg H$; lalu dari $T \\lor H$ dan $\\neg H$ (**Silogisme Disjungtif**) diperoleh $T$.',
        },
        {
          key: 'B',
          text: 'Rapat koordinasi nasional tidak ditunda dan semua kepala bidang hadir tepat waktu.',
          optionAnalysis: 'Salah. Kehadiran semua kepala bidang akan memaksa draf disahkan dan sosialisasi dimulai.',
        },
        {
          key: 'C',
          text: 'Semua kepala bidang tidak menghadiri forum tepat waktu, sehingga rapat koordinasi tidak ditunda.',
          optionAnalysis: 'Salah. Karena $\\neg H$, premis disjungtif $T \\lor H$ justru memaksa $T$ (rapat ditunda) menjadi benar.',
        },
        {
          key: 'D',
          text: 'Draf kebijakan tata ruang disahkan tanpa sosialisasi peraturan daerah.',
          optionAnalysis: 'Salah. Bertentangan dengan implikasi ketiga.',
        },
        {
          key: 'E',
          text: 'Jika rapat koordinasi nasional tidak ditunda, maka sosialisasi peraturan daerah tidak dimulai pekan depan.',
          optionAnalysis: 'Salah. Kontradiktif dengan rantai implikasi $\\neg T \\Rightarrow H \\Rightarrow S \\Rightarrow D$.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Ubah semua premis ke simbol logika:\n- $T$: rapat koordinasi nasional ditunda\n- $H$: semua kepala bidang menghadiri forum tepat waktu\n- $S$: draf kebijakan tata ruang disahkan\n- $D$: sosialisasi peraturan daerah dimulai pekan depan\n\nPremis:\n1. $T \\lor H$ (ekuivalen dengan $\\neg T \\Rightarrow H$, atau $\\neg H \\Rightarrow T$)\n2. $H \\Rightarrow S$\n3. $S \\Rightarrow D$\n4. Fakta: $\\neg D$\n\nEksekusi:\n$$\\neg D \\xrightarrow{MT} \\neg S \\xrightarrow{MT} \\neg H$$\nKarena $T \\lor H$ dan $\\neg H$, berdasarkan **Silogisme Disjungtif** wajib disimpulkan **$T$**: rapat koordinasi nasional ditunda.',
        fastTrick:
          'Ubah "$T$ atau $H$" menjadi "Jika tidak $T$ maka $H$". Lalu jalankan panah mundur dari $\\neg D$: $\\neg D \\to \\neg S \\to \\neg H \\to T$.',
      },
    },
    {
      id: 'TIU-V02-HOTS-08',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Dilema Konstruktif (Pencabangan Kasus Disjungtif)',
      stem: 'Jika debit air bendungan melampaui batas siaga, maka pintu air utama dibuka. Jika curah hujan di wilayah hulu ekstrem, maka status darurat banjir ditetapkan. Laporan pemantauan menunjukkan bahwa debit air bendungan melampaui batas siaga **atau** curah hujan di wilayah hulu ekstrem. Kesimpulan yang paling sah adalah ....',
      options: [
        {
          key: 'A',
          text: 'Pintu air utama dibuka dan status darurat banjir ditetapkan.',
          optionAnalysis:
            'Salah. Premis disjungtif ($p \\lor r$) hanya menjamin minimal salah satu terjadi, sehingga kesimpulannya tidak boleh memakai kata **dan** ($\\land$).',
        },
        {
          key: 'B',
          text: 'Jika pintu air utama tidak dibuka, maka debit air bendungan melampaui batas siaga.',
          optionAnalysis: 'Salah. Kebalikan langsung dari Modus Tollens premis pertama.',
        },
        {
          key: 'C',
          text: 'Pintu air utama dibuka atau status darurat banjir ditetapkan.',
          optionAnalysis:
            'Benar. Kaidah **Dilema Konstruktif**: dari $(p \\Rightarrow q)$, $(r \\Rightarrow s)$, dan $(p \\lor r)$, sah disimpulkan $(q \\lor s)$.',
        },
        {
          key: 'D',
          text: 'Pintu air utama tidak dibuka atau status darurat banjir tidak ditetapkan.',
          optionAnalysis: 'Salah. Tidak sesuai dengan arah implikasi premis 1 dan 2.',
        },
        {
          key: 'E',
          text: 'Status darurat banjir pasti ditetapkan meskipun pintu air utama ditutup.',
          optionAnalysis: 'Salah. Jika yang terjadi adalah debit air melampaui batas siaga ($p$) sementara curah hujan tidak ekstrem ($\\neg r$), status darurat tidak wajib ditetapkan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misalkan:\n- $p$: debit air melampaui batas siaga; $q$: pintu air utama dibuka\n- $r$: curah hujan di hulu ekstrem; $s$: status darurat banjir ditetapkan\n\nStruktur premis:\n1. $p \\Rightarrow q$\n2. $r \\Rightarrow s$\n3. $p \\lor r$\n\nBerdasarkan kaidah **Dilema Konstruktif**, jika $p$ benar maka $q$ benar; jika $r$ benar maka $s$ benar. Karena minimal salah satu dari $p$ atau $r$ benar, maka minimal salah satu dari $q$ atau $s$ pasti benar: **$q \\lor s$** ("Pintu air utama dibuka atau status darurat banjir ditetapkan").',
        trapWarning:
          'Jangan memilih opsi A yang memakai kata hubung **DAN**. Dalam logika, premis **ATAU** ($p \\lor r$) menurunkan kesimpulan **ATAU** ($q \\lor s$).',
      },
    },
    {
      id: 'TIU-V02-HOTS-09',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Silogisme Kuantor Campuran dengan Negasi Universal',
      stem: 'Semua aparatur sipil negara wajib menjunjung netralitas birokrasi. Tidak ada pihak yang menjunjung netralitas birokrasi yang terlibat dalam kampanye partisan. Sebagian alumni sekolah kedinasan adalah aparatur sipil negara. Simpulan yang tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Semua alumni sekolah kedinasan tidak terlibat dalam kampanye partisan.',
          optionAnalysis:
            'Salah. Premis ketiga hanya mencakup "sebagian alumni sekolah kedinasan", tidak boleh digeneralisasi untuk semua alumni.',
        },
        {
          key: 'B',
          text: 'Sebagian alumni sekolah kedinasan tidak terlibat dalam kampanye partisan.',
          optionAnalysis:
            'Benar. Irisan alumni yang menjadi ASN pasti menjunjung netralitas, dan karena tidak ada penjunjung netralitas yang terlibat kampanye partisan, sebagian alumni tersebut pasti tidak terlibat kampanye partisan.',
        },
        {
          key: 'C',
          text: 'Sebagian aparatur sipil negara terlibat dalam kampanye partisan.',
          optionAnalysis: 'Salah. Bertentangan dengan rantai universal premis 1 dan 2 bahwa semua ASN tidak terlibat kampanye partisan.',
        },
        {
          key: 'D',
          text: 'Semua pihak yang tidak terlibat kampanye partisan adalah aparatur sipil negara.',
          optionAnalysis: 'Salah. Membalik arah implikasi universal (Kesesatan Konvers pada kuantor).',
        },
        {
          key: 'E',
          text: 'Sebagian alumni sekolah kedinasan tidak wajib menjunjung netralitas birokrasi.',
          optionAnalysis:
            'Salah. Alumni yang bukan ASN tidak dijelaskan kewajibannya di premis; bisa saja mereka juga wajib atau tidak, sehingga tidak pasti.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Terjemahkan setiap kalimat ke logika predikat:\n- Premis 1: $\\forall x (A(x) \\Rightarrow N(x))$ (Semua ASN menjunjung netralitas)\n- Premis 2: $\\forall x (N(x) \\Rightarrow \\neg K(x))$ ("Tidak ada $N$ yang $K$" sama dengan "Semua $N$ bukan $K$")\n- Premis 3: $\\exists x (L(x) \\land A(x))$ (Sebagian alumni adalah ASN)\n\nGabungkan Premis 1 dan 2 secara transitif: $\\forall x (A(x) \\Rightarrow \\neg K(x))$.\nSubstitusikan individu $x$ dari Premis 3 yang memenuhi $L(x) \\land A(x)$, sehingga diperoleh $\\exists x (L(x) \\land \\neg K(x))$: sebagian alumni sekolah kedinasan tidak terlibat dalam kampanye partisan.',
        fastTrick:
          'Ubah kalimat **"Tidak ada X yang Y"** menjadi **"Semua X bukan Y"**, lalu rantai dengan **"Semua + Semua + Sebagian $\\rightarrow$ Sebagian"**.',
      },
    },
    {
      id: 'TIU-V02-HOTS-10',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Jebakan Middle Term Tak Terdistribusi (Eksistensial Ganda)',
      stem: 'Sebagian peserta pelatihan kepemimpinan berasal dari instansi pemerintah daerah. Sebagian pegawai yang berasal dari instansi pemerintah daerah menguasai bahasa daerah setempat. Semua pegawai yang menguasai bahasa daerah setempat mendapat penugasan lapangan. Simpulan yang tepat mengenai hubungan peserta pelatihan kepemimpinan dan penugasan lapangan adalah ....',
      options: [
        {
          key: 'A',
          text: 'Sebagian peserta pelatihan kepemimpinan mendapat penugasan lapangan.',
          optionAnalysis:
            'Salah. Tidak terjamin karena kelompok "sebagian peserta" dari pemda belum tentu beririsan dengan "sebagian pegawai pemda" yang menguasai bahasa daerah.',
        },
        {
          key: 'B',
          text: 'Semua peserta pelatihan kepemimpinan berasal dari instansi daerah dan mendapat penugasan lapangan.',
          optionAnalysis: 'Salah. Mengubah kuantor eksistensial menjadi universal secara tidak sah.',
        },
        {
          key: 'C',
          text: 'Sebagian peserta pelatihan kepemimpinan tidak mendapat penugasan lapangan.',
          optionAnalysis:
            'Salah. Bisa saja seluruh peserta pelatihan kebetulan juga menguasai bahasa daerah sehingga semuanya mendapat penugasan lapangan.',
        },
        {
          key: 'D',
          text: 'Semua pegawai yang mendapat penugasan lapangan adalah peserta pelatihan kepemimpinan.',
          optionAnalysis: 'Salah. Mengada-ada relasi yang tidak pernah ditetapkan di premis.',
        },
        {
          key: 'E',
          text: 'Tidak dapat ditarik kesimpulan yang pasti mengenai keterkaitan antara peserta pelatihan kepemimpinan dan penugasan lapangan.',
          optionAnalysis:
            'Benar. Premis 1 dan 2 sama-sama eksistensial ("sebagian") pada suku tengah "instansi pemerintah daerah", sehingga irisan himpunannya bisa kosong.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Perhatikan struktur kuantornya:\n- Premis 1: $\\exists x (P(x) \\land D(x))$ (Sebagian peserta adalah pegawai pemda)\n- Premis 2: $\\exists x (D(x) \\land B(x))$ (Sebagian pegawai pemda menguasai bahasa daerah)\n- Premis 3: $\\forall x (B(x) \\Rightarrow L(x))$ (Semua yang menguasai bahasa daerah mendapat tugas lapangan)\n\nHimpunan $D$ (pegawai pemda) memuat dua subhimpunan bagian: $D \\cap P$ dan $D \\cap B$. Karena tidak ada satu pun premis yang menyatakan **semua** anggota $D$ termasuk $P$ atau **semua** anggota $D$ termasuk $B$, maka $P \\cap B$ boleh kosong (disjoint) dan boleh juga tidak kosong. Akibatnya, baik kalimat "sebagian $P$ adalah $L$" maupun "sebagian $P$ bukan $L$" tidak dapat dipastikan kebenarannya.',
        trapWarning:
          'Aturan emas Diagram Euler: **Sebagian + Sebagian = Putus Rantai!** Jangan pernah menghubungkan dua irisan "sebagian" tanpa adanya premis "semua" yang menjembatani suku tengahnya.',
      },
    },
    {
      id: 'TIU-V02-HOTS-11',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Silogisme Kuantor dengan Pengecualian ("Semua X kecuali Y")',
      stem: 'Semua peserta diklat fungsional wajib mengikuti ujian praktik lapangan, **kecuali** peserta yang berstatus penyintas cedera fisik. Setiap peserta yang mengikuti ujian praktik lapangan memperoleh sertifikat kompetensi teknis. Diketahui Andi adalah peserta diklat fungsional yang tidak memperoleh sertifikat kompetensi teknis. Simpulan yang paling tepat mengenai Andi adalah ....',
      options: [
        {
          key: 'A',
          text: 'Andi mengikuti ujian praktik lapangan, namun hasil ujiannya tidak lulus.',
          optionAnalysis:
            'Salah. Premis kedua menyatakan **setiap** peserta yang mengikuti ujian praktik memperoleh sertifikat kompetensi teknis (tanpa syarat lulus tambahan).',
        },
        {
          key: 'B',
          text: 'Andi bukan merupakan peserta diklat fungsional.',
          optionAnalysis: 'Salah. Bertentangan langsung dengan fakta bahwa Andi adalah peserta diklat fungsional.',
        },
        {
          key: 'C',
          text: 'Andi adalah peserta diklat fungsional yang berstatus penyintas cedera fisik.',
          optionAnalysis:
            'Benar. $\\neg S(\\text{Andi}) \\xrightarrow{MT} \\neg U(\\text{Andi})$. Karena $P(\\text{Andi})$ benar dan $(P \\land \\neg C) \\Rightarrow U$, maka wajib $\\neg C$ salah sehingga $C(\\text{Andi})$ benar.',
        },
        {
          key: 'D',
          text: 'Andi tidak berstatus penyintas cedera fisik dan tidak mengikuti ujian praktik.',
          optionAnalysis: 'Salah. Jika tidak berstatus penyintas cedera fisik, Andi wajib mengikuti ujian praktik dan memperoleh sertifikat.',
        },
        {
          key: 'E',
          text: 'Tidak dapat dipastikan apakah Andi mengikuti ujian praktik lapangan atau tidak.',
          optionAnalysis: 'Salah. Modus Tollens pada premis kedua memastikan Andi tidak mengikuti ujian praktik lapangan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Ubah premis pengecualian ke dalam bentuk implikasi bersyarat untuk objek Andi:\n- $P$: peserta diklat fungsional\n- $C$: berstatus penyintas cedera fisik\n- $U$: mengikuti ujian praktik lapangan\n- $S$: memperoleh sertifikat kompetensi teknis\n\nPremis:\n1. $(P \\land \\neg C) \\Rightarrow U$\n2. $U \\Rightarrow S$\n3. Fakta untuk Andi: $P$ benar dan $\\neg S$ benar.\n\nDeduksi:\n1. Dari $U \\Rightarrow S$ dan $\\neg S$ (**Modus Tollens**) $\\implies \\neg U$ (Andi tidak mengikuti ujian praktik).\n2. Dari $(P \\land \\neg C) \\Rightarrow U$ dan $\\neg U$ (**Modus Tollens**) $\\implies \\neg(P \\land \\neg C) \\equiv \\neg P \\lor C$.\n3. Karena $P$ benar ($\\neg P$ salah), maka melalui **Silogisme Disjungtif** wajib berlaku **$C$**: Andi berstatus penyintas cedera fisik.',
        fastTrick:
          'Jika semua $A$ wajib $B$ kecuali $C$, dan ditemukan $A$ yang tidak $B$, ia **pasti masuk kelompok pengecualian $C$**!',
      },
    },
    {
      id: 'TIU-V02-HOTS-12',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Ingkaran Pernyataan Berkuantor + Implikasi Konjungtif',
      stem: 'Ingkaran (negasi) yang paling tepat dari pernyataan: "**Setiap** pegawai yang melampaui target kinerja triwulan akan memperoleh tunjangan insentif **dan** piagam penghargaan" adalah ....',
      options: [
        {
          key: 'A',
          text: 'Ada pegawai yang melampaui target kinerja triwulan, tetapi tidak memperoleh tunjangan insentif atau tidak memperoleh piagam penghargaan.',
          optionAnalysis:
            'Benar. $\\neg(\\forall x: T(x) \\Rightarrow (I(x) \\land H(x))) \\equiv \\exists x: T(x) \\land (\\neg I(x) \\lor \\neg H(x))$.',
        },
        {
          key: 'B',
          text: 'Ada pegawai yang melampaui target kinerja triwulan, tetapi tidak memperoleh tunjangan insentif dan tidak memperoleh piagam penghargaan.',
          optionAnalysis:
            'Salah. Menggunakan "dan" pada bagian akibat menuntut keduanya hilang sekaligus, padahal kegagalan satu saja sudah menyangkal pernyataan awal.',
        },
        {
          key: 'C',
          text: 'Semua pegawai yang melampaui target kinerja triwulan tidak memperoleh tunjangan insentif maupun piagam penghargaan.',
          optionAnalysis: 'Salah. Ingkaran kuantor "Setiap" adalah "Ada/Sebagian", bukan "Semua tidak".',
        },
        {
          key: 'D',
          text: 'Jika ada pegawai yang tidak melampaui target kinerja triwulan, maka ia tidak memperoleh tunjangan insentif atau piagam penghargaan.',
          optionAnalysis: 'Salah. Mengubah bentuk konjungsi eksistensial menjadi implikasi invers.',
        },
        {
          key: 'E',
          text: 'Ada pegawai yang tidak melampaui target kinerja triwulan, namun memperoleh tunjangan insentif dan piagam penghargaan.',
          optionAnalysis:
            'Salah. Pegawai yang tidak melampaui target namun tetap mendapat hadiah tidak melanggar aturan "Setiap yang melampaui target mendapat hadiah".',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Bentuk formal pernyataan awal adalah kuantor universal atas sebuah implikasi:\n$$\\forall x \\big( T(x) \\Rightarrow (I(x) \\land H(x)) \\big)$$\nLakukan negasi secara bertahap dari luar ke dalam:\n1. Negasi kuantor: $\\neg(\\forall x, \\dots) \\equiv \\exists x, \\neg(\\dots)$ ("Ada pegawai...").\n2. Negasi implikasi: $\\neg(T(x) \\Rightarrow (I(x) \\land H(x))) \\equiv T(x) \\land \\neg(I(x) \\land H(x))$.\n3. Hukum De Morgan: $\\neg(I(x) \\land H(x)) \\equiv \\neg I(x) \\lor \\neg H(x)$.\n\nHasil akhir: $\\exists x \\big( T(x) \\land (\\neg I(x) \\lor \\neg H(x)) \\big)$ — ada pegawai yang melampaui target kinerja triwulan, tetapi tidak memperoleh tunjangan insentif **atau** tidak memperoleh piagam penghargaan.',
        fastTrick:
          'Untuk mematahkan janji **"Setiap yang A pasti dapat (B dan C)"**, cukup temukan **satu orang A** yang gagal mendapat B **atau** gagal mendapat C.',
      },
    },
    {
      id: 'TIU-V02-HOTS-13',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Ekuivalensi Kontraposisi + De Morgan pada Implikasi Majemuk',
      stem: 'Pernyataan yang ekuivalen (setara nilai kebenarannya) dengan kalimat: "Jika pembaruan sistem keamanan siber tidak dijalankan, maka kebocoran basis data akan terjadi **atau** layanan portal publik terhenti" adalah ....',
      options: [
        {
          key: 'A',
          text: 'Jika pembaruan sistem keamanan siber dijalankan, maka kebocoran basis data tidak terjadi dan layanan portal publik tidak terhenti.',
          optionAnalysis: 'Salah. Ini adalah bentuk invers ($\\neg(\\neg P) \\Rightarrow \\neg(K \\lor L)$) yang tidak ekuivalen dengan kalimat asal.',
        },
        {
          key: 'B',
          text: 'Jika kebocoran basis data terjadi dan layanan portal publik terhenti, maka pembaruan sistem keamanan siber tidak dijalankan.',
          optionAnalysis: 'Salah. Ini adalah bentuk konvers ($K \\land L \\Rightarrow \\neg P$), arah panah terbalik tanpa negasi.',
        },
        {
          key: 'C',
          text: 'Jika kebocoran basis data tidak terjadi atau layanan portal publik tidak terhenti, maka pembaruan sistem keamanan siber dijalankan.',
          optionAnalysis:
            'Salah. Lupa menerapkan Hukum De Morgan saat menegasi $(K \\lor L)$, sehingga masih memakai "atau" alih-alih "dan".',
        },
        {
          key: 'D',
          text: 'Jika kebocoran basis data tidak terjadi dan layanan portal publik tidak terhenti, maka pembaruan sistem keamanan siber dijalankan.',
          optionAnalysis:
            'Benar. Kontraposisi dari $\\neg P \\Rightarrow (K \\lor L)$ adalah $\\neg(K \\lor L) \\Rightarrow P \\equiv (\\neg K \\land \\neg L) \\Rightarrow P$.',
        },
        {
          key: 'E',
          text: 'Pembaruan sistem keamanan siber tidak dijalankan, dan kebocoran basis data tidak terjadi maupun layanan tidak terhenti.',
          optionAnalysis: 'Salah. Bentuk $\\neg P \\land \\neg K \\land \\neg L$ merupakan ingkaran kalimat asal, bukan ekuivalensinya.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Misalkan $P$: pembaruan sistem keamanan siber dijalankan, $K$: kebocoran basis data terjadi, dan $L$: layanan portal publik terhenti.\nPernyataan asal: $\\neg P \\Rightarrow (K \\lor L)$.\n\nAmbil bentuk **kontraposisi** ($A \\Rightarrow B \\equiv \\neg B \\Rightarrow \\neg A$):\n$$\\neg(K \\lor L) \\Rightarrow \\neg(\\neg P)$$\nSederhanakan dengan Hukum De Morgan dan negasi ganda:\n$$(\\neg K \\land \\neg L) \\Rightarrow P$$\nDibaca: "Jika kebocoran basis data tidak terjadi **dan** layanan portal publik tidak terhenti, maka pembaruan sistem keamanan siber dijalankan."',
        fastTrick:
          'Tukar depan-belakang dan negasi keduanya: "($K$ **atau** $L$)" di belakang pindah ke depan menjadi "(tidak $K$ **dan** tidak $L$)", sementara "tidak $P$" di depan pindah ke belakang menjadi "$P$".',
      },
    },
    {
      id: 'TIU-V02-HOTS-14',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Silogisme Bikondisional ("Jika dan Hanya Jika")',
      stem: 'Subsidi tarif listrik rumah tangga diberikan **jika dan hanya jika** daya listrik terpasang di bawah $900\\text{ VA}$. Jika subsidi tarif listrik tidak diberikan, maka pelanggan dikenakan tarif penyesuaian nonsubsidi. Diketahui daya listrik terpasang di rumah Pak Hendra adalah $1.300\\text{ VA}$ (tidak di bawah $900\\text{ VA}$). Kesimpulan yang paling tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Tidak dapat ditarik kesimpulan karena bentuknya merupakan pengingkaran anteseden.',
          optionAnalysis:
            'Salah. Jebakan ini hanya berlaku pada implikasi satu arah ($\\Rightarrow$). Premis pertama memakai **jika dan hanya jika** ($\\iff$) yang sah dua arah.',
        },
        {
          key: 'B',
          text: 'Pak Hendra dikenakan tarif penyesuaian nonsubsidi.',
          optionAnalysis:
            'Benar. Karena $S \\iff D$ memuat $S \\Rightarrow D$, maka $\\neg D \\xrightarrow{MT} \\neg S \\xrightarrow{MP} N$.',
        },
        {
          key: 'C',
          text: 'Pak Hendra tetap menerima subsidi tarif listrik sebagian.',
          optionAnalysis: 'Salah. Karena syarat mutlak dua arah $\\neg D$ memaksa $\\neg S$ terjadi.',
        },
        {
          key: 'D',
          text: 'Jika Pak Hendra dikenakan tarif nonsubsidi, maka daya listriknya pasti di bawah $900\\text{ VA}$.',
          optionAnalysis: 'Salah. Justru berlawanan dengan aturan pembagian tarif yang berlaku.',
        },
        {
          key: 'E',
          text: 'Tarif penyesuaian nonsubsidi diberikan jika dan hanya jika daya listrik $1.300\\text{ VA}$.',
          optionAnalysis: 'Salah. Mempersempit aturan ke satu angka daya saja ($1.300\\text{ VA}$), padahal premis mencakup semua daya $\\ge 900\\text{ VA}$.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Misalkan $S$: subsidi tarif listrik diberikan, $D$: daya listrik terpasang di bawah $900\\text{ VA}$, dan $N$: pelanggan dikenakan tarif penyesuaian nonsubsidi.\n- Premis 1: $S \\iff D$, yang berarti $(S \\Rightarrow D) \\land (D \\Rightarrow S)$.\n- Premis 2: $\\neg S \\Rightarrow N$.\n- Premis 3 (Fakta): $\\neg D$ ($1.300\\text{ VA}$ tidak di bawah $900\\text{ VA}$).\n\nDari komponen $S \\Rightarrow D$ dan fakta $\\neg D$, melalui **Modus Tollens** sah disimpulkan $\\neg S$ (subsidi tidak diberikan). Selanjutnya dengan Premis 2 ($\\neg S \\Rightarrow N$) melalui **Modus Ponens**, diperoleh **$N$**: Pak Hendra dikenakan tarif penyesuaian nonsubsidi.',
        trapWarning:
          'Bedakan **Jika $D$ maka $S$** ($D \\Rightarrow S$) dengan **$S$ jika dan hanya jika $D$** ($S \\iff D$). Pada $D \\Rightarrow S$, fakta $\\neg D$ adalah kesesatan invers; pada $S \\iff D$, fakta $\\neg D$ sah menyimpulkan $\\neg S$!',
      },
    },
    {
      id: 'TIU-V02-HOTS-15',
      moduleId: 'TIU-V02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Inferensi Kebijakan Multi-Aturan (3 Implikasi + 2 Fakta)',
      stem: 'Sebuah instansi menerapkan tiga aturan pelaksanaan proyek:\n(1) Jika proyek lolos uji kelayakan, maka anggaran proyek dicairkan dan tim teknis diterjunkan.\n(2) Jika tim teknis diterjunkan, maka pembangunan fisik dimulai atau rekayasa lalu lintas diberlakukan.\n(3) Jika rekayasa lalu lintas diberlakukan, maka kepadatan kendaraan di jalur arteri meningkat.\n\nDiketahui proyek telah lolos uji kelayakan, namun pembangunan fisik belum dimulai. Simpulan yang paling tepat adalah ....',
      options: [
        {
          key: 'A',
          text: 'Anggaran proyek tidak dicairkan dan rekayasa lalu lintas tidak diberlakukan.',
          optionAnalysis: 'Salah. Karena proyek lolos uji kelayakan, anggaran wajib dicairkan.',
        },
        {
          key: 'B',
          text: 'Tim teknis belum diterjunkan sehingga kepadatan kendaraan di jalur arteri tidak meningkat.',
          optionAnalysis: 'Salah. Proyek sudah lolos uji kelayakan sehingga tim teknis pasti sudah diterjunkan.',
        },
        {
          key: 'C',
          text: 'Kepadatan kendaraan di jalur arteri meningkat, tetapi anggaran proyek belum tentu dicairkan.',
          optionAnalysis: 'Salah. Pencairan anggaran ($C$) dijamin langsung oleh lolosnya uji kelayakan ($U$).',
        },
        {
          key: 'D',
          text: 'Rekayasa lalu lintas tidak diberlakukan karena pembangunan fisik belum dimulai.',
          optionAnalysis: 'Salah. Justru karena pembangunan fisik belum dimulai ($\\neg J$), cabang $J \\lor R$ memaksa $R$ terjadi.',
        },
        {
          key: 'E',
          text: 'Anggaran proyek dicairkan dan kepadatan kendaraan di jalur arteri meningkat.',
          optionAnalysis:
            'Benar. $U \\Rightarrow (C \\land F)$ memberi $C$ dan $F$; $F \\Rightarrow (J \\lor R)$ bersama $\\neg J$ memberi $R$; lalu $R \\Rightarrow M$ memberi $M$. Jadi $C \\land M$ benar.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Simbolkan seluruh aturan dan fakta:\n- $U$: proyek lolos uji kelayakan\n- $C$: anggaran proyek dicairkan\n- $F$: tim teknis diterjunkan\n- $J$: pembangunan fisik dimulai\n- $R$: rekayasa lalu lintas diberlakukan\n- $M$: kepadatan kendaraan di jalur arteri meningkat\n\nAturan: (1) $U \\Rightarrow (C \\land F)$, (2) $F \\Rightarrow (J \\lor R)$, (3) $R \\Rightarrow M$. Fakta: $U$ dan $\\neg J$.\n\nLangkah deduksi lengkap:\n1. Dari $U$ dan Aturan (1) (**Modus Ponens**) $\\implies C \\land F$, sehingga **$C$ benar** dan **$F$ benar**.\n2. Dari $F$ dan Aturan (2) (**Modus Ponens**) $\\implies J \\lor R$.\n3. Dari $J \\lor R$ dan fakta $\\neg J$ (**Silogisme Disjungtif**) $\\implies R$ (rekayasa lalu lintas diberlakukan).\n4. Dari $R$ dan Aturan (3) (**Modus Ponens**) $\\implies M$ (kepadatan kendaraan meningkat).\n\nGabungan simpulan yang pasti benar adalah $C \\land M$: anggaran proyek dicairkan dan kepadatan kendaraan di jalur arteri meningkat.',
        fastTrick:
          'Coret semua cabang yang dipicu fakta $U$, simpan komponen yang pasti hidup ($C$ dan $F$). Lalu gunakan $\\neg J$ untuk menutup satu cabang di Aturan (2) dan ikuti arus panah hingga ujung ($R \\to M$).',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-V02-01',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Sebutkan dua bentuk pernyataan yang selalu ekuivalen dengan implikasi $p \\Rightarrow q$!',
      back: '1. Kontraposisi: $\\neg q \\Rightarrow \\neg p$\n2. Disjungsi: $\\neg p \\lor q$',
      memoryHook: 'Tukar lalu negasi (kontraposisi), atau negasikan yang depan lalu ganti panah jadi ATAU.',
    },
    {
      id: 'FC-TIU-V02-02',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Mengapa argumen $(p \\Rightarrow q,\\ q) \\therefore p$ dan $(p \\Rightarrow q,\\ \\neg p) \\therefore \\neg q$ dinyatakan TIDAK SAH?',
      back: 'Keduanya merupakan kesesatan formal: **Konvers** (mengiyakan konsekuen) dan **Invers** (mengingkari anteseden). Panah satu arah tidak bisa dibalik atau dinegasikan searah.',
      memoryHook: 'Hanya Ponens (depan benar) & Tollens (belakang salah) yang sah!',
    },
    {
      id: 'FC-TIU-V02-03',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Apa perbedaan utama Modus Ponens dan Modus Tollens?',
      back: '**Modus Ponens:** $p \\Rightarrow q,\\ p \\therefore q$\n**Modus Tollens:** $p \\Rightarrow q,\\ \\neg q \\therefore \\neg p$',
      memoryHook: 'Ponens = Positif dari depan; Tollens = Tolak dari belakang.',
    },
    {
      id: 'FC-TIU-V02-04',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Tuliskan rumus ingkaran (negasi) dari implikasi $\\neg(p \\Rightarrow q)$!',
      back: '$\\neg(p \\Rightarrow q) \\equiv p \\land \\neg q$ ("$p$ terjadi, tetapi $q$ tidak terjadi").',
      memoryHook: 'Negasi "Jika-Maka" bukan "Jika-Maka", melainkan "Depan benar DAN Belakang ingkar".',
    },
    {
      id: 'FC-TIU-V02-05',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Tuliskan dua rumus Hukum De Morgan untuk konjungsi dan disjungsi!',
      back: '1. $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$\n2. $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$',
      memoryHook: 'Masuknya tanda negasi selalu membalik DAN $\\leftrightarrow$ ATAU.',
    },
    {
      id: 'FC-TIU-V02-06',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Bagaimana terjemahan arah panah untuk kalimat "$p$ **hanya jika** $q$"?',
      back: '$p \\Rightarrow q$ (karena $q$ adalah syarat perlu terjadinya $p$, bukan sebaliknya).',
      memoryHook: '"Jika" menempel di depan panah; "Hanya jika" menempel di ujung panah!',
    },
    {
      id: 'FC-TIU-V02-07',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Bagaimana mengubah premis disjungsi "$p$ atau $q$" dan "$p$ kecuali $q$" ke bentuk implikasi?',
      back: 'Keduanya ekuivalen dengan $\\neg p \\Rightarrow q$ (dan $\\neg q \\Rightarrow p$). Jika salah satu diingkari, yang lain wajib terjadi.',
      memoryHook: 'Pilih satu gugur $\\rightarrow$ yang lain wajib meluncur.',
    },
    {
      id: 'FC-TIU-V02-08',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Apa ingkaran dari kuantor universal "Semua $A$ adalah $B$"?',
      back: '"Ada/Sebagian $A$ bukan $B$" ($\\exists x: A(x) \\land \\neg B(x)$), BUKAN "Semua $A$ bukan $B$".',
      memoryHook: 'Cukup satu contoh penyangkal (Ada yang bukan) untuk meruntuhkan kata "Semua".',
    },
    {
      id: 'FC-TIU-V02-09',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Apa ingkaran dari kuantor eksistensial "Ada/Sebagian $A$ yang $B$"?',
      back: '"Semua $A$ bukan $B$" atau "Tidak ada $A$ yang $B$" ($\\forall x: A(x) \\Rightarrow \\neg B(x)$).',
      memoryHook: 'Negasi "Ada" = "Tidak ada sama sekali" (Semua bukan).',
    },
    {
      id: 'FC-TIU-V02-10',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Apa hasil kombinasi kuantor: (1) Semua + Semua, (2) Semua + Sebagian, dan (3) Sebagian + Sebagian?',
      back: '1. Semua + Semua $\\rightarrow$ **Semua**\n2. Semua + Sebagian $\\rightarrow$ **Sebagian**\n3. Sebagian + Sebagian $\\rightarrow$ **Tidak dapat ditarik kesimpulan**',
      memoryHook: 'Dua "Sebagian" tidak pernah bisa menyambung rantai!',
    },
    {
      id: 'FC-TIU-V02-11',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Apa kesimpulan sah dari kaidah Dilema Konstruktif: $p \\Rightarrow q$, $r \\Rightarrow s$, dan $p \\lor r$?',
      back: '$q \\lor s$ (dihubungkan dengan **atau**, bukan **dan**).',
      memoryHook: 'Premis pakai ATAU $\\rightarrow$ Simpulan juga pakai ATAU.',
    },
    {
      id: 'FC-TIU-V02-12',
      moduleId: 'TIU-V02',
      category: 'TIU',
      front: 'Mengapa pada premis bikondisional "$p$ jika dan hanya jika $q$" ($p \\iff q$), fakta $\\neg q$ maupun $\\neg p$ keduanya sah menghasilkan kesimpulan?',
      back: 'Karena $p \\iff q$ berarti $(p \\Rightarrow q) \\land (q \\Rightarrow p)$, sehingga arah panah berlaku dua arah dan memvalidasi konvers maupun invers.',
      memoryHook: 'Jika dan hanya jika = Panah dua arah ($\\Leftrightarrow$), tidak ada kesesatan invers/konvers.',
    },
  ],
};
