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
      type: 'formula_derivation',
      title: '1. Dasar Logika Proposisi (Kalimat Pernyataan): Implikasi, Kontraposisi, & Hukum De Morgan',
      fundamentalConcept:
        'Dalam logika **proposisi** (kalimat pernyataan yang bernilai benar atau salah), **implikasi** $p \\Rightarrow q$ ("Jika $p$, maka $q$") hanya bernilai **salah** saat syarat depan ($p$) benar tetapi akibat belakang ($q$) salah. Ada dua bentuk yang nilainya selalu **sama (ekuivalen)** dengan $p \\Rightarrow q$. Pertama, **Kontraposisi** (tukar posisi lalu beri kata "tidak"): $p \\Rightarrow q \\equiv \\neg q \\Rightarrow \\neg p$. Kedua, **Bentuk "Atau" (Disjungsi)**: $p \\Rightarrow q \\equiv \\neg p \\lor q$. Akibatnya, **ingkaran (negasi)** dari $p \\Rightarrow q$ adalah $\\neg(p \\Rightarrow q) \\equiv \\neg(\\neg p \\lor q) \\equiv p \\land \\neg q$. Hasilnya bukan kalimat "jika–maka" lagi, melainkan gabungan **"dan"** ($p$ terjadi, tetapi $q$ tidak terjadi). Untuk kalimat gabungan yang memakai tanda **dan** ($\\land$) atau **atau** ($\\lor$), pakai **Hukum De Morgan** (aturan membalik tanda saat diingkari): $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$ dan $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$.',
      fastTrick:
        'Gunakan **3 Langkah Mengubah Kalimat ke Simbol** berikut. (1) Ubah semua **premis** (kalimat pernyataan dasar) ke bentuk panah $p \\Rightarrow q$. Jika ada kalimat "atau" ($p \\lor q$), langsung ubah menjadi $\\neg p \\Rightarrow q$ atau $\\neg q \\Rightarrow p$. (2) Susun urutan panah yang terhubung berurutan, misalnya $p \\Rightarrow q \\Rightarrow r$. (3) Saat memakai **Modus Tollens** (menarik kesimpulan mundur dari fakta akibat yang tidak terjadi, $\\neg r$), balik arah panah. Setelah itu, beri tanda tidak ($\\neg$) pada semua bagian dan balik tanda "dan"/"atau" sesuai **Hukum De Morgan**.',
      commonTrap:
        'Tiga kesalahan ini paling sering membuat peserta SKD salah memilih jawaban. (1) **Kesesatan Konvers** (salah membalik urutan): dari aturan $p \\Rightarrow q$ dan fakta $q$, langsung menyimpulkan $p$. (2) **Kesesatan Invers** (salah menegasi langsung): dari aturan $p \\Rightarrow q$ dan fakta $\\neg p$, langsung menyimpulkan $\\neg q$. (3) **Salah Mengingkari Implikasi**: menjawab ingkaran $p \\Rightarrow q$ dengan $\\neg p \\Rightarrow \\neg q$, atau lupa mengubah tanda **dan** ($\\land$) menjadi **atau** ($\\lor$) dan sebaliknya saat memakai **Hukum De Morgan**.',
    },
    {
      type: 'comparison_table',
      title: '2. Hukum Logika, Ekuivalensi, Negasi Implikasi & Kuantor',
      headers: ['Kaidah / Bentuk Logika', 'Notasi Formal & Ekuivalensi / Simpulan', 'Contoh Aplikasi & Jebakan'],
      rows: [
        ['Modus Ponens (Sah)', '$(p \\Rightarrow q) \\land p \\implies q$', 'Jika rajin belajar ($p$), lulus SKD ($q$). Budi rajin ($p$). Simpulan: Budi lulus SKD ($q$).'],
        ['Modus Tollens (Sah)', '$(p \\Rightarrow q) \\land \\neg q \\implies \\neg p$', 'Jika hujan, jalan basah. Jalan TIDAK basah ($\\neg q$). Simpulan: TIDAK hujan ($\\neg p$).'],
        ['Silogisme Hipotetis (Sah)', '$(p \\Rightarrow q) \\land (q \\Rightarrow r) \\implies (p \\Rightarrow r)$', 'Jika $A$ maka $B$, jika $B$ maka $C \\implies$ Jika $A$ maka $C$ (dan kontraposisinya $\\neg C \\Rightarrow \\neg A$).'],
        ['Silogisme Disjungtif', '$(p \\lor q) \\land \\neg p \\implies q$', 'Pilih ikut diklat atau mutasi. Tidak ikut diklat $\\implies$ mutasi.'],
        ['Ekuivalensi Implikasi (Kontraposisi & Disjungsi)', '$p \\Rightarrow q \\equiv \\neg q \\Rightarrow \\neg p \\equiv \\neg p \\lor q$', '"Jika lulus maka syukuran" $\\equiv$ "Jika tidak syukuran maka tidak lulus" $\\equiv$ "Tidak lulus ATAU syukuran".'],
        ['Negasi Implikasi (Ingkaran "Jika–Maka")', '$\\neg(p \\Rightarrow q) \\equiv p \\land \\neg q$', 'Jebakan! Negasi implikasi BUKAN implikasi lagi, melainkan DAN ($p$ terjadi TETAPI $q$ tidak terjadi).'],
        ['Hukum De Morgan', '$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$ ; $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$', 'Negasi "dan" berubah menjadi "atau"; negasi "atau" berubah menjadi "dan".'],
        ['Negasi Kuantor Universal ("Semua")', '$\\neg(\\forall x,\\, P(x)) \\equiv \\exists x,\\, \\neg P(x)$', 'Ingkaran "Semua ASN disiplin" adalah "Ada/Beberapa ASN yang tidak disiplin" (BUKAN "Semua ASN tidak disiplin").'],
        ['Negasi Kuantor Eksistensial ("Ada/Sebagian")', '$\\neg(\\exists x,\\, P(x)) \\equiv \\forall x,\\, \\neg P(x)$', 'Ingkaran "Beberapa peserta terlambat" adalah "Semua peserta tidak terlambat".'],
        ['Silogisme Kuantor ($\\text{Semua} + \\text{Sebagian}$)', '$(\\forall x, A \\to B) \\land (\\exists x, C \\land A) \\implies \\exists x, C \\land B$', 'Jika 1 premis memuat "Sebagian/Ada", kesimpulan wajib memuat "Sebagian/Ada/Sementara" (tidak boleh "Semua").'],
        ['Kesesatan: Affirming Consequent (TIDAK SAH)', '$(p \\Rightarrow q) \\land q \\not\\implies p$', 'Jika hujan, jalan basah. Jalan basah ($q$). TIDAK BISA disimpulkan hujan!'],
        ['Kesesatan: Denying Antecedent (TIDAK SAH)', '$(p \\Rightarrow q) \\land \\neg p \\not\\implies \\neg q$', 'Jika hujan, jalan basah. Tidak hujan ($\\neg p$). TIDAK BISA disimpulkan jalan tidak basah!'],
      ],
    },
    {
      type: 'comparison_table',
      title: '3. Logika Kuantor (Semua vs Sebagian) & Aturan Irisan Himpunan',
      headers: [
        'Tipe Kombinasi / Operasi',
        'Notasi Formal',
        'Aturan Penarikan Simpulan / Ingkaran',
      ],
      rows: [
        [
          'Universal + Universal',
          '$\\forall x (A(x) \\Rightarrow B(x))$ dan $\\forall x (B(x) \\Rightarrow C(x))$',
          'Simpulan sah bersifat **Universal**: $\\forall x (A(x) \\Rightarrow C(x))$ ("Semua $A$ adalah $C$").',
        ],
        [
          'Universal + Eksistensial',
          '$\\forall x (A(x) \\Rightarrow B(x))$ dan $\\exists x (A(x) \\land C(x))$',
          'Simpulan sah bersifat **Eksistensial**: $\\exists x (B(x) \\land C(x))$ ("Sebagian $B$ adalah $C$").',
        ],
        [
          'Eksistensial + Eksistensial',
          '$\\exists x (A(x) \\land B(x))$ dan $\\exists x (B(x) \\land C(x))$',
          '**TIDAK SAH.** Dua irisan "sebagian" di dalam $B$ belum tentu saling beririsan ($A \\cap C$ bisa kosong).',
        ],
        [
          'Universal Negatif ("Tidak ada $A$ yang $B$")',
          '$\\forall x (A(x) \\Rightarrow \\neg B(x))$',
          'Sama kuatnya dengan "Semua $A$ bukan $B$". Jika ada $C$ yang merupakan $A$, maka sebagian $C$ bukan $B$.',
        ],
        [
          'Ingkaran Kuantor Universal',
          '$\\neg(\\forall x, P(x)) \\equiv \\exists x, \\neg P(x)$',
          'Ingkaran "Semua $A$ adalah $B$" adalah **"Ada/Sebagian $A$ bukan $B$"** (bukan "Semua $A$ bukan $B$").',
        ],
        [
          'Ingkaran Kuantor Eksistensial',
          '$\\neg(\\exists x, P(x)) \\equiv \\forall x, \\neg P(x)$',
          'Ingkaran "Sebagian/Ada $A$ yang $B$" adalah **"Semua $A$ bukan $B$"** atau **"Tidak ada $A$ yang $B$"**.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '4. Langkah Mengerjakan Soal HOTS Silogisme 3 Premis & Pengecualian',
      content:
        'Pada soal SKD tingkat lanjut (**HOTS**), **premis** (kalimat pernyataan dasar) sering ditulis panjang dengan lebih dari satu kata hubung, kata pengecualian ("kecuali"), atau tiga premis yang urutannya diacak. Ikuti daftar langkah berikut agar tidak salah memilih jawaban:',
      keyPoints: [
        'Ubah kata hubung syarat dengan tepat. Kata **"jika"**, **"apabila"**, **"asalkan"**, dan **"bila"** menandai bagian syarat ($\\to$ letakkan di **kiri panah**). Kata **"hanya jika"** dan **"syarat mutlak"** menandai bagian akibat ($\\to$ letakkan di **kanan panah**).',
        'Untuk premis pengecualian ("Semua $A$ wajib $B$, kecuali $C$"), ubah ke bentuk syarat: $\\forall x: (A(x) \\land \\neg C(x)) \\Rightarrow B(x)$ (anggota $A$ yang bukan $C$ pasti mengalami $B$). Jika ada $A$ yang tidak mengalami $B$ ($\\neg B$), maka ia pasti masuk kelompok pengecualian $C$.',
        'Jika sisi kanan panah berisi dua akibat dengan kata **dan** ($p \\Rightarrow (q \\land r)$), cukup satu bagian saja yang tidak terjadi ($\\neg q$ atau $\\neg r$). Fakta itu sudah cukup untuk memakai **Modus Tollens** dan menyimpulkan $\\neg p$.',
        'Selalu periksa **Diagram Euler** (diagram lingkaran kelompok) pada soal **kuantor** (kata jumlah seperti **semua** atau **sebagian**). Jika kata penghubung yang sama di dua premis tidak pernah memakai kata **"semua"** (universal), kedua kelompok bisa jadi tidak bertemu. Jika begitu, jawabannya **"Tidak dapat ditarik kesimpulan"**.',
        'Kata **"Sementara"**, **"Sebagian"**, dan **"Ada"** dalam soal TIU punya arti yang sama, yaitu $\\exists$ (**minimal 1 anggota**). Kata-kata ini tidak berarti sebagian lainnya pasti tidak ikut.',
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Ringkasan Hafalan Cepat & Cara Mencoret Jawaban Salah dalam 15 Detik',
      headers: [
        'Hukum Logika / Pola Kuantor',
        'Rumus Ekuivalensi & Simpulan Sah',
        'Jebakan Fatal & Protokol Eliminasi Cepat',
      ],
      rows: [
        [
          'Ekuivalensi Implikasi (Kontraposisi & Disjungsi)',
          '$p \\Rightarrow q \\equiv \\neg q \\Rightarrow \\neg p \\equiv \\neg p \\lor q$',
          'Coret opsi **Konvers** ($q \\Rightarrow p$) dan **Invers** ($\\neg p \\Rightarrow \\neg q$); keduanya TIDAK ekuivalen dengan $p \\Rightarrow q$.',
        ],
        [
          'Negasi Implikasi & Hukum De Morgan',
          '$\\neg(p \\Rightarrow q) \\equiv p \\land \\neg q$; $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$; $\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$',
          'Negasi implikasi BUKAN implikasi lagi, melainkan **$p$ terjadi TETAPI $q$ tidak terjadi**; pastikan operator $\\land \\leftrightarrow \\lor$ ikut berbalik.',
        ],
        [
          'Negasi Kuantor Universal & Eksistensial',
          '$\\neg(\\forall x, P(x)) \\equiv \\exists x, \\neg P(x)$; $\\neg(\\exists x, P(x)) \\equiv \\forall x, \\neg P(x)$',
          'Ingkaran "Semua $A$ adalah $B$" adalah **"Ada/Sebagian $A$ bukan $B$"** (BUKAN "Semua $A$ bukan $B$").',
        ],
        [
          'Silogisme Kuantor (Semua + Sebagian)',
          '$(\\forall x, A \\to B) \\land (\\exists x, C \\land A) \\implies \\exists x, C \\land B$; kata **Sementara/Sebagian/Ada** bermakna sama ($\\exists$)',
          'Jika 1 premis memuat "Sebagian/Ada", langsung coret semua opsi berawalan **"Semua"**; jika kedua premis "Sebagian", jawab **"Tidak dapat ditarik kesimpulan"**.',
        ],
        [
          'Kaidah Sah: Ponens, Tollens, Hipotetis, Disjungtif',
          'Ponens: $(p \\Rightarrow q, p) \\vdash q$; Tollens: $(p \\Rightarrow q, \\neg q) \\vdash \\neg p$; Disjungtif: $(p \\lor q, \\neg p) \\vdash q$',
          'Waspadai **Affirming Consequent** ($p \\Rightarrow q, q \\not\\vdash p$) dan **Denying Antecedent** ($p \\Rightarrow q, \\neg p \\not\\vdash \\neg q$).',
        ],
        [
          'Operator Jebakan ("Hanya Jika" & "Kecuali")',
          '"$p$ hanya jika $q$" $\\equiv p \\Rightarrow q$; "Semua $A$ wajib $B$ kecuali $C$" $\\equiv (A \\land \\neg C) \\Rightarrow B$',
          'Jika muncul fakta $A$ dan $\\neg B$, langsung tarik simpulan bahwa subjek pasti masuk kelompok pengecualian $C$.',
        ],
      ],
    },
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
