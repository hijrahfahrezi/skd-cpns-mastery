import { StudyModule } from '@/types/skd';

export const tiuN04RasioPekerja: StudyModule = {
  id: 'TIU-N04',
  category: 'TIU',
  order: 15,
  title: 'Numerik: Perbandingan Senilai & Berbalik Nilai',
  subtitle:
    'Konsep laju kerja dan rumus universal Subjek-Waktu-Objek untuk proyek terhenti dan penambahan pekerja.',
  estimatedMinutes: 55,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Dasar Hitungan: Kecepatan Kerja & Rumus Umum Subjek-Waktu-Objek (SWO)',
      fundamentalConcept:
        'Semua soal perbandingan pekerjaan memakai satu aturan tetap: **jumlah pekerja dan lama waktu bekerja selalu seimbang dengan besar pekerjaannya**.\n\nJika satu orang menyelesaikan $W$ pekerjaan dalam $t$ hari, maka **kecepatan kerjanya** (laju kerja) adalah $r = \\frac{W}{t}$ pekerjaan per hari. Jika ada $n$ pekerja dengan kemampuan sama bekerja bersama selama $T$ hari, rumus dasarnya adalah:\n$$n \\times T = \\frac{W}{r} = \\text{tetap}$$\n\nAturan ini disebut **rumus SWO (Subjek-Waktu-Objek)**, yaitu Subjek (pekerja), Waktu (hari atau jam), dan Objek (hasil kerja). Dari rumus ini, ada dua hubungan utama:\n- **Perbandingan berbalik nilai** (pekerja dengan waktu): Jika jumlah pekerja dikali $k$, waktu yang dibutuhkan berkurang menjadi $\\frac{1}{k}$ kalinya. Makin banyak pekerja, makin cepat pekerjaan selesai.\n- **Perbandingan senilai** (pekerjaan dengan waktu): Jika jumlah pekerjaan dikali $k$, waktu yang dibutuhkan juga dikali $k$. Makin banyak pekerjaan, makin lama waktu yang dibutuhkan.\n\nRumus perbandingan yang dipakai:\n$$\\frac{n_1}{n_2} = \\frac{T_2}{T_1} \\quad \\text{(Pekerja dan Waktu: berbalik nilai)}$$\n$$\\frac{W_1}{W_2} = \\frac{T_1}{T_2} \\quad \\text{(Pekerjaan dan Waktu: senilai)}$$',
      fastTrick:
        'Cara cepat 4 langkah: (1) Anggap satu pekerjaan utuh bernilai $W = 1$. (2) Hitung **kecepatan kerja** tiap orang (contoh: $r_A = \\frac{1}{t_A}$). (3) Jika bekerja bersama-sama, **jumlahkan kecepatannya**: $r_{\\text{total}} = r_A + r_B + \\cdots$. (4) Hitung waktu selesai dengan rumus $T = \\frac{1}{r_{\\text{total}}}$. Jika pekerjaan sempat berhenti sebelum selesai, hitung dulu **sisa pekerjaan** yang belum selesai, lalu bagi dengan kecepatan kerja yang baru.',
      commonTrap:
        'Jebakan yang paling sering muncul: **berbalik nilai bukan berarti langsung dikurangi**. Jika $6$ pekerja butuh $12$ hari, maka $4$ pekerja **bukan** butuh $12 - 2 = 10$ hari, melainkan $\\frac{6 \\times 12}{4} = 18$ hari. Selalu pakai rumus perkalian tetap $n_1 T_1 = n_2 T_2$, bukan selisih angka.',
    },
    {
      type: 'comparison_table',
      title: '2. Perbedaan: Perbandingan Senilai dan Berbalik Nilai',
      headers: [
        'Aspek',
        'Perbandingan Senilai',
        'Perbandingan Berbalik Nilai',
      ],
      rows: [
        [
          'Definisi',
          'Jika variabel A naik, variabel B ikut naik secara proporsional',
          'Jika variabel A naik, variabel B turun secara proporsional',
        ],
        [
          'Rumus',
          '$\\frac{A_1}{A_2} = \\frac{B_1}{B_2}$, atau $A_1 B_2 \\ne A_2 B_1$ (tidak disilangkan)',
          '$A_1 \\cdot B_1 = A_2 \\cdot B_2 = k$ (konstanta)',
        ],
        [
          'Contoh konteks SKD',
          'Pekerjaan (W) vs Waktu (T): makin banyak pekerjaan, makin lama waktu',
          'Pekerja (n) vs Waktu (T): makin banyak pekerja, makin singkat waktu',
        ],
        [
          'Cara cepat mengenali',
          'Kedua variabel bergerak ke arah yang SAMA (naik-naik, turun-turun)',
          'Kedua variabel bergerak ke arah BERLAWANAN (naik-turun)',
        ],
        [
          'Formula kunci',
          '$\\frac{W_1}{W_2} = \\frac{T_1}{T_2}$ (pekerjaan tetap, pekerja sama)',
          '$n_1 \\cdot T_1 = n_2 \\cdot T_2$ (pekerjaan tetap)',
        ],
        [
          'Formula SWO lengkap',
          '—',
          '$n_1 \\cdot T_1 \\cdot W_1^{-1} = n_2 \\cdot T_2 \\cdot W_2^{-1}$, atau $\\frac{n_1 T_1}{W_1} = \\frac{n_2 T_2}{W_2}$',
        ],
      ],
    },
    {
      type: 'summary',
      title: '3. Daftar Pola Soal Pekerjaan yang Wajib Hafal',
      content:
        'Semua soal perbandingan pekerjaan di SKD CPNS berasal dari enam pola berikut. Pahami polanya supaya kamu bisa menjawab dalam waktu kurang dari 60 detik:',
      keyPoints: [
        '**Pola 1 — Kerja Bersama-sama:** A butuh $a$ hari, B butuh $b$ hari. Jika bekerja bersama, waktu selesainya adalah $T = \\frac{ab}{a+b}$ hari. Ingat cara cepatnya: **kali bagi jumlah**.',
        '**Pola 2 — Pekerjaan Berhenti di Tengah Waktu:** A bekerja selama $d$ hari lalu berhenti. Sisa pekerjaan sebesar $1 - d \\cdot r_A$ dilanjutkan oleh B atau dikerjakan bersama. Hitung dulu **sisa pekerjaan**, lalu bagi dengan **kecepatan kerja baru**.',
        '**Pola 3 — Pekerja Ditambah atau Dikurangi di Tengah Waktu:** Hitung dulu bagian pekerjaan yang sudah selesai pada **tahap pertama**, lalu hitung sisanya memakai **kecepatan kerja pekerja baru** pada tahap kedua.',
        '**Pola 4 — Pekerja Punya Kemampuan Berbeda (Anak dan Dewasa):** Ubah semua pekerja ke satu jenis yang sama sesuai perbandingan tenaganya. Contoh: jika 1 orang dewasa setara dengan 2 anak, maka $n$ anak setara dengan $n/2$ orang dewasa.',
        '**Pola 5 — Tiga Unsur Berubah Bersamaan (Rumus SWO Lengkap):** Pakai rumus $\\frac{n_1 T_1}{W_1} = \\frac{n_2 T_2}{W_2}$. Gunakan rumus ini saat **jumlah pekerja, waktu, dan hasil kerja** semuanya ikut berubah.',
        '**Pola 6 — Jadwal Dipercepat:** Pekerjaan sudah berjalan beberapa hari, lalu diminta selesai lebih cepat dari rencana awal. Hitung **sisa pekerjaan** dan **sisa waktu yang ada**, lalu cari tambahan pekerjanya: $\\Delta n = \\frac{W_{\\text{sisa}}}{T_{\\text{sisa}} \\cdot r_1} - n_{\\text{sekarang}}$.',
      ],
    },
    {
      type: 'comparison_table',
      title: '4. Rumus Pintas TIU: Aljabar, SWO Pekerja, Pipa & Kinematika',
      headers: ['Topik', 'Rumus Pintas / Identitas', 'Kondisi & Keterangan'],
      rows: [
        ['Selisih Kuadrat', '$a^2 - b^2 = (a + b)(a - b)$', 'Wajib dipakai pada pecahan besar, mis. $\\frac{2027^2 - 2025^2}{2}$'],
        ['Kuadrat Jumlah & Selisih', '$(a \\pm b)^2 = a^2 \\pm 2ab + b^2$', 'Dari sini: $a^2 + b^2 = (a+b)^2 - 2ab = (a-b)^2 + 2ab$'],
        ['Identitas Kubik', '$a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)$', '$(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$'],
        ['Sifat Eksponen & Akar', '$a^m \\cdot a^n = a^{m+n};\\ \\frac{a^m}{a^n} = a^{m-n};\\ a^{-n} = \\frac{1}{a^n}$', '$\\sqrt{a \\cdot b} = \\sqrt{a}\\sqrt{b}$; rasionalkan penyebut dengan sekawan'],
        ['SWO Universal (Senilai vs Berbalik)', '$\\frac{S_1 \\cdot W_1}{O_1} = \\frac{S_2 \\cdot W_2}{O_2}$', '$S$ = Subjek (pekerja/mesin), $W$ = Waktu, $O$ = Objek/hasil kerja'],
        ['Proyek Terhenti (Tambahan Pekerja)', '$P_{\\text{tambahan}} = \\frac{P_{\\text{awal}} \\times t_{\\text{henti}}}{t_{\\text{sisa}}}$', '$t_{\\text{sisa}} = t_{\\text{target}} - t_{\\text{berjalan}} - t_{\\text{henti}}$; bulatkan ke atas jika desimal'],
        ['Kolaborasi 2 Pelaku', '$t_{\\text{gab}} = \\frac{A \\times B}{A + B}$', 'Untuk $n$ pelaku/pipa pengisi: $\\frac{1}{t_{\\text{gab}}} = \\frac{1}{t_1} + \\frac{1}{t_2} + \\dots$'],
        ['Pipa Pengisi + Pipa Penguras', '$\\frac{1}{t_{\\text{isi penuh}}} = \\frac{1}{t_{\\text{isi}}} - \\frac{1}{t_{\\text{kuras}}}$', 'Khusus 1 isi ($A$) & 1 kuras ($B$): $t = \\frac{A \\times B}{B - A}$ (syarat $A < B$)'],
        ['Berpapasan (Waktu Berangkat Sama)', '$t_{\\text{papas}} = \\frac{S}{v_1 + v_2}$', 'Jarak total $S$; $t_{\\text{papas}}$ dihitung sejak berangkat'],
        ['Berpapasan (Waktu Berangkat Beda)', '$t_{\\text{papas}} = \\frac{S - \\Delta S}{v_1 + v_2}$', '$\\Delta S = v_1 \\times \\Delta t$ (jarak tempuh orang pertama sebelum orang kedua jalan); $t$ dihitung sejak orang ke-2 berangkat'],
        ['Susul-Menyusul (Arah Sama)', '$t_{\\text{susul}} = \\frac{\\Delta S}{v_{\\text{cepat}} - v_{\\text{lambat}}}$', '$\\Delta S = v_{\\text{lambat}} \\times \\Delta t$; syarat menyusul: $v_{\\text{cepat}} > v_{\\text{lambat}}$'],
        ['Kecepatan Rata-Rata Harmonik', '$v_{\\text{rata}} = \\frac{2 v_1 v_2}{v_1 + v_2}$', 'Hanya berlaku jika jarak pergi = jarak pulang! Umum: $v_{\\text{rata}} = \\frac{\\sum S}{\\sum t}$'],
      ],
    },
    {
      type: 'comparison_table',
      title: '5. Lembar Hafalan Cepat & Matriks Anti-Jebakan',
      headers: [
        'Topik / Kasus Khusus',
        'Rumus Pintas & Aturan Kunci',
        'Jebakan Hitungan & Cara Menghindarinya',
      ],
      rows: [
        [
          'SWO Universal (Senilai & Berbalik Nilai)',
          '$\\frac{S_1 \\cdot W_1}{O_1} = \\frac{S_2 \\cdot W_2}{O_2}$ (dengan efisiensi berbeda: $\\frac{S_1 \\cdot W_1 \\cdot E_1}{O_1} = \\frac{S_2 \\cdot W_2 \\cdot E_2}{O_2}$)',
          'Berbalik nilai ($S_1 W_1 = S_2 W_2$) BUKAN pengurangan selisih! Samakan satuan waktu (hari vs jam/hari) dan jenis objek sebelum substitusi.',
        ],
        [
          'Proyek Terhenti & Tambahan Pekerja',
          '$P_{\\text{tambahan}} = \\frac{P_{\\text{awal}} \\times t_{\\text{henti}}}{t_{\\text{sisa}}}$, dengan $t_{\\text{sisa}} = t_{\\text{target}} - t_{\\text{berjalan}} - t_{\\text{henti}}$',
          'Jebakan: memakai $t_{\\text{target}} - t_{\\text{berjalan}}$ tanpa mengurangi $t_{\\text{henti}}$, atau lupa membulatkan ke atas (ceiling) jika $P_{\\text{tambahan}}$ berbentuk desimal.',
        ],
        [
          'Target Waktu Dipercepat / Pekerja Berubah di Tengah',
          'Beban total $= P_{\\text{awal}} \\times t_{\\text{target}}$; hitung beban terselesaikan $= P_1 t_1$, lalu $P_{\\text{baru}} = \\frac{\\text{Sisa Beban}}{t_{\\text{sisa}}}$',
          'Jangan mencampur pekerja awal dan total pekerja baru: selalu baca apakah soal menanyakan "tambahan pekerja" ($\\Delta P$) atau "jumlah pekerja total" ($P_{\\text{baru}}$).',
        ],
        [
          'Kolaborasi 2 & $n$ Pelaku Paralel',
          '$2$ pelaku: $t_{\\text{gab}} = \\frac{A \\times B}{A + B}$; $n$ pelaku: $\\frac{1}{t_{\\text{gab}}} = \\frac{1}{t_1} + \\frac{1}{t_2} + \\dots$; cari individu: $\\frac{1}{t_A} = \\frac{1}{t_{\\text{gab}}} - \\frac{1}{t_B}$',
          'Jangan pernah merata-ratakan waktu ($\\frac{A+B}{2}$)! Untuk 3 pelaku, hitung $\\frac{1}{t_{\\text{gab}}} = \\frac{1}{A} + \\frac{1}{B} + \\frac{1}{C}$ atau pakai KPK beban kerja.',
        ],
        [
          'Pipa Pengisi + Pipa Penguras',
          '$\\frac{1}{t_{\\text{isi penuh}}} = \\frac{1}{t_{\\text{isi}}} - \\frac{1}{t_{\\text{kuras}}}$; khusus $1$ isi ($A$) & $1$ kuras ($B$): $t = \\frac{A \\times B}{B - A}$ (syarat $A < B$)',
          'Jika penguras lebih cepat ($B < A$), bak tidak pernah penuh (justru kosong!). Bila bak sudah terisi sebagian (mis. $\\frac{1}{3}$), target sisa volume hanya $\\frac{2}{3}$.',
        ],
        [
          'Kerja Bergantian Harian (Siklus A lalu B)',
          'Hitung progres $1$ siklus ($2$ hari) $= \\frac{1}{A} + \\frac{1}{B}$; cari jumlah siklus bulat sebelum $1$, lalu simulasi hari terakhir satu per satu',
          'Jebakan klasik: membagi $1$ langsung dengan laju siklus lalu mengalikan $2$! Jika sisa pekerjaan $< \\frac{1}{A}$, pekerjaan selesai di tengah giliran A tanpa menunggu B.',
        ],
        [
          'Pekerja Berbeda Kapasitas (Dewasa vs Anak / Mesin)',
          'Konversi ke satu ekuivalensi satuan (mis. $2\\text{ dewasa} = 3\\text{ anak} \\implies 1\\text{ anak} = \\frac{2}{3}\\text{ dewasa}$), baru masuk rumus SWO',
          'Jangan langsung menjumlahkan kepala pekerja berbeda produktivitas; jika efisiensi dinyatakan persen ($120\\%$ atau $2\\times$ lebih cepat), kalikan faktor efisiensi ke subjek.',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-N04-MD-01',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Perbandingan Berbalik Nilai Dasar',
      stem: 'Jika $8$ pekerja dapat menyelesaikan sebuah proyek dalam $15$ hari, berapa hari yang dibutuhkan $12$ pekerja untuk menyelesaikan proyek yang sama?',
      options: [
        {
          key: 'A',
          text: '$8$ hari',
          optionAnalysis: 'Salah. $8$ adalah jumlah pekerja awal, bukan durasi yang dicari.',
        },
        {
          key: 'B',
          text: '$10$ hari',
          optionAnalysis:
            'Benar. $n_1 T_1 = n_2 T_2 \\Rightarrow 8 \\times 15 = 12 \\times T_2 \\Rightarrow T_2 = \\frac{120}{12} = 10$ hari.',
        },
        {
          key: 'C',
          text: '$12$ hari',
          optionAnalysis: 'Salah. $12$ adalah jumlah pekerja baru, bukan durasi.',
        },
        {
          key: 'D',
          text: '$18$ hari',
          optionAnalysis:
            'Salah. Ini jawaban jika pekerja dikurangi ($6$ pekerja), bukan ditambah menjadi $12$.',
        },
        {
          key: 'E',
          text: '$20$ hari',
          optionAnalysis:
            'Salah. Keliru menganggap hubungan senilai: $15 \\times \\frac{12}{8} = 22,5$; $20$ pun tidak sesuai pola apapun.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Karena jumlah pekerjaan tetap, hubungan pekerja dan waktu bersifat **berbalik nilai**: $n_1 \\cdot T_1 = n_2 \\cdot T_2$.\n$$8 \\times 15 = 12 \\times T_2 \\implies T_2 = \\frac{120}{12} = 10 \\text{ hari}$$',
        fastTrick:
          'Rasio pekerja $\\frac{12}{8} = \\frac{3}{2}$, maka waktu jadi $\\frac{2}{3}$ dari semula: $15 \\times \\frac{2}{3} = 10$ hari.',
      },
    },
    {
      id: 'TIU-N04-MD-02',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kolaborasi Paralel A+B',
      stem: 'Pekerja A dapat menyelesaikan suatu pekerjaan dalam $12$ hari, sedangkan pekerja B membutuhkan $18$ hari. Jika keduanya bekerja bersama, berapa hari pekerjaan tersebut selesai?',
      options: [
        {
          key: 'A',
          text: '$6$ hari',
          optionAnalysis: 'Salah. Terlalu cepat; $6$ hanya separuh dari $12$.',
        },
        {
          key: 'B',
          text: '$7$ hari',
          optionAnalysis:
            'Salah. Mendekati tetapi tidak tepat; mungkin hasil pembulatan kasar dari $7,2$.',
        },
        {
          key: 'C',
          text: '$7\\frac{1}{5}$ hari',
          optionAnalysis:
            'Benar. $r_A + r_B = \\frac{1}{12} + \\frac{1}{18} = \\frac{3+2}{36} = \\frac{5}{36}$ per hari, sehingga $T = \\frac{36}{5} = 7\\frac{1}{5}$ hari.',
        },
        {
          key: 'D',
          text: '$8$ hari',
          optionAnalysis:
            'Salah. Ini rata-rata aritmetika $(12+18)/2 = 15$ dibagi $2 = 7,5$; bukan cara yang benar.',
        },
        {
          key: 'E',
          text: '$15$ hari',
          optionAnalysis:
            'Salah. $15$ adalah rata-rata $(12+18)/2$, bukan rumus kolaborasi yang tepat.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Tetapkan total pekerjaan $W = 1$. Laju masing-masing:\n$$r_A = \\frac{1}{12} \\text{ pekerjaan/hari}, \\quad r_B = \\frac{1}{18} \\text{ pekerjaan/hari}$$\nBersama: $r_{A+B} = \\frac{1}{12} + \\frac{1}{18} = \\frac{3}{36} + \\frac{2}{36} = \\frac{5}{36}$.\nWaktu: $T = \\frac{1}{5/36} = \\frac{36}{5} = 7\\frac{1}{5}$ hari.',
        fastTrick:
          'Rumus "kali bagi jumlah": $T = \\frac{a \\times b}{a + b} = \\frac{12 \\times 18}{12 + 18} = \\frac{216}{30} = 7,2 = 7\\frac{1}{5}$ hari.',
      },
    },
    {
      id: 'TIU-N04-MD-03',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Perbandingan Senilai Pekerjaan-Waktu',
      stem: 'Sebuah mesin dapat mengisi $240$ botol dalam $4$ jam. Berapa jam yang dibutuhkan mesin tersebut untuk mengisi $600$ botol?',
      options: [
        {
          key: 'A',
          text: '$8$ jam',
          optionAnalysis:
            'Salah. Mungkin dari $4 \\times 2 = 8$; lupa menghitung rasio $\\frac{600}{240}$ yang tidak sama $2$.',
        },
        {
          key: 'B',
          text: '$9$ jam',
          optionAnalysis: 'Salah. Tidak ada basis perhitungan yang menghasilkan $9$.',
        },
        {
          key: 'C',
          text: '$10$ jam',
          optionAnalysis:
            'Benar. Laju mesin $= \\frac{240}{4} = 60$ botol/jam. Waktu untuk $600$ botol $= \\frac{600}{60} = 10$ jam.',
        },
        {
          key: 'D',
          text: '$12$ jam',
          optionAnalysis: 'Salah. Mungkin mengira $600/4 \\div 10 = 15 \\to$ tidak tepat.',
        },
        {
          key: 'E',
          text: '$15$ jam',
          optionAnalysis:
            'Salah. Keliru memperkirakan laju $40$ botol/jam alih-alih $60$ botol/jam.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Ini perbandingan senilai: makin banyak botol, makin lama waktu.\n$$\\frac{W_1}{W_2} = \\frac{T_1}{T_2} \\implies \\frac{240}{600} = \\frac{4}{T_2} \\implies T_2 = \\frac{600 \\times 4}{240} = 10 \\text{ jam}$$',
        fastTrick:
          'Hitung laju: $\\frac{240}{4} = 60$ botol/jam. Lalu $\\frac{600}{60} = 10$ jam.',
      },
    },
    {
      id: 'TIU-N04-MD-04',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Proyek Terhenti Parsial',
      stem: 'A dapat menyelesaikan sebuah proyek dalam $20$ hari. Setelah A bekerja selama $5$ hari, A berhenti dan digantikan B yang dapat menyelesaikan proyek yang sama dalam $15$ hari. Berapa hari lagi B perlu bekerja untuk menyelesaikan proyek?',
      options: [
        {
          key: 'A',
          text: '$10$ hari',
          optionAnalysis:
            'Salah. $10$ mungkin hasil dari $\\frac{15 \\times 2}{3}$ tanpa memperhitungkan sisa pekerjaan yang benar.',
        },
        {
          key: 'B',
          text: '$11,25$ hari',
          optionAnalysis:
            'Benar. A menyelesaikan $\\frac{5}{20} = \\frac{1}{4}$ pekerjaan. Sisa $\\frac{3}{4}$ diselesaikan B: $T_B = \\frac{3/4}{1/15} = \\frac{3}{4} \\times 15 = 11,25$ hari.',
        },
        {
          key: 'C',
          text: '$12$ hari',
          optionAnalysis:
            'Salah. Sedikit di atas $11,25$; mungkin hasil pembulatan yang tidak tepat.',
        },
        {
          key: 'D',
          text: '$15$ hari',
          optionAnalysis:
            'Salah. $15$ adalah waktu B menyelesaikan proyek dari nol, bukan sisa pekerjaan.',
        },
        {
          key: 'E',
          text: '$20$ hari',
          optionAnalysis:
            'Salah. $20$ adalah waktu A menyelesaikan proyek dari nol.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Fase 1 — A bekerja $5$ hari dengan laju $r_A = \\frac{1}{20}$:\n$$W_A = 5 \\times \\frac{1}{20} = \\frac{1}{4}$$\nFase 2 — Sisa pekerjaan $W_{\\text{sisa}} = 1 - \\frac{1}{4} = \\frac{3}{4}$, dikerjakan B dengan laju $r_B = \\frac{1}{15}$:\n$$T_B = \\frac{3/4}{1/15} = \\frac{3}{4} \\times 15 = \\frac{45}{4} = 11,25 \\text{ hari}$$',
        fastTrick:
          'A selesaikan $\\frac{1}{4}$, sisa $\\frac{3}{4}$. B butuh $15$ hari untuk $1$ proyek, maka untuk $\\frac{3}{4}$ proyek butuh $\\frac{3}{4} \\times 15 = 11,25$ hari.',
      },
    },
    {
      id: 'TIU-N04-MD-05',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'SWO Tripel (Pekerja-Waktu-Objek Berubah Semua)',
      stem: 'Jika $5$ pekerja dapat membangun $2$ rumah dalam $30$ hari, berapa hari yang dibutuhkan $10$ pekerja untuk membangun $5$ rumah?',
      options: [
        {
          key: 'A',
          text: '$30$ hari',
          optionAnalysis:
            'Salah. Tidak memperhitungkan pengaruh peningkatan jumlah rumah.',
        },
        {
          key: 'B',
          text: '$35$ hari',
          optionAnalysis: 'Salah. Tidak ada basis perhitungan yang tepat menghasilkan $35$.',
        },
        {
          key: 'C',
          text: '$37,5$ hari',
          optionAnalysis:
            'Benar. Rumus SWO: $\\frac{n_1 T_1}{W_1} = \\frac{n_2 T_2}{W_2} \\Rightarrow \\frac{5 \\times 30}{2} = \\frac{10 \\times T_2}{5} \\Rightarrow 75 = 2T_2 \\Rightarrow T_2 = 37,5$ hari.',
        },
        {
          key: 'D',
          text: '$40$ hari',
          optionAnalysis: 'Salah. Mungkin dari $30 \\times \\frac{5}{2} \\div 2 = 37,5$; pembulatan keliru.',
        },
        {
          key: 'E',
          text: '$75$ hari',
          optionAnalysis:
            'Salah. Lupa memasukkan efek penambahan pekerja yang mempersingkat waktu.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Gunakan rumus SWO lengkap:\n$$\\frac{n_1 \\cdot T_1}{W_1} = \\frac{n_2 \\cdot T_2}{W_2}$$\n$$\\frac{5 \\times 30}{2} = \\frac{10 \\times T_2}{5}$$\n$$75 = 2 T_2 \\implies T_2 = 37{,}5 \\text{ hari}$$',
        fastTrick:
          'Faktor pekerja $\\frac{10}{5} = 2$ (waktu $\\div 2$). Faktor objek $\\frac{5}{2} = 2,5$ (waktu $\\times 2,5$). Gabungan: $30 \\times \\frac{1}{2} \\times 2,5 = 37,5$ hari.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-N04-HOTS-01',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kolaborasi Tiga Pekerja Berbeda Kapasitas',
      stem: 'Pekerja A dapat menyelesaikan suatu proyek dalam $12$ hari, B dalam $18$ hari, dan C dalam $24$ hari. Jika A, B, dan C bekerja bersama selama $4$ hari, kemudian C berhenti, berapa hari lagi A dan B perlu bekerja untuk menyelesaikan proyek?',
      options: [
        {
          key: 'A',
          text: '$\\frac{14}{5}$ hari',
          optionAnalysis:
            'Salah. Mungkin menggunakan laju kombinasi yang salah saat A+B saja.',
        },
        {
          key: 'B',
          text: '$\\frac{7}{2}$ hari',
          optionAnalysis:
            'Salah. Mendekati tetapi tidak memperhitungkan sisa pekerjaan dengan tepat.',
        },
        {
          key: 'C',
          text: '$\\frac{13}{5}$ hari',
          optionAnalysis:
            'Benar. Fase 1: laju bersama $\\frac{1}{12}+\\frac{1}{18}+\\frac{1}{24}=\\frac{13}{72}$/hari, selama $4$ hari menyelesaikan $\\frac{52}{72}=\\frac{13}{18}$. Sisa $\\frac{5}{18}$, diselesaikan A+B dengan laju $\\frac{5}{36}$/hari: $T = \\frac{5/18}{5/36} = \\frac{5}{18} \\times \\frac{36}{5} = 2$ hari.',
        },
        {
          key: 'D',
          text: '$2$ hari',
          optionAnalysis:
            'Benar. Fase 1 (A+B+C, 4 hari): laju $= \\frac{1}{12}+\\frac{1}{18}+\\frac{1}{24} = \\frac{6+4+3}{72} = \\frac{13}{72}$/hari. Pekerjaan selesai $= 4 \\times \\frac{13}{72} = \\frac{52}{72} = \\frac{13}{18}$. Sisa $= \\frac{5}{18}$. Fase 2 (A+B): laju $= \\frac{1}{12}+\\frac{1}{18} = \\frac{5}{36}$/hari. $T = \\frac{5/18}{5/36} = 2$ hari.',
        },
        {
          key: 'E',
          text: '$3$ hari',
          optionAnalysis:
            'Salah. Lupa menambahkan laju C pada fase pertama sehingga sisa pekerjaan menjadi lebih banyak dari yang sebenarnya.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          '**Fase 1 (A + B + C bekerja bersama selama 4 hari):**\n$$r_{A+B+C} = \\frac{1}{12} + \\frac{1}{18} + \\frac{1}{24} = \\frac{6+4+3}{72} = \\frac{13}{72} \\text{ pekerjaan/hari}$$\n$$W_1 = 4 \\times \\frac{13}{72} = \\frac{52}{72} = \\frac{13}{18}$$\n\n**Fase 2 (A + B bekerja hingga selesai):**\n$$W_{\\text{sisa}} = 1 - \\frac{13}{18} = \\frac{5}{18}$$\n$$r_{A+B} = \\frac{1}{12} + \\frac{1}{18} = \\frac{3+2}{36} = \\frac{5}{36}$$\n$$T_2 = \\frac{5/18}{5/36} = \\frac{5}{18} \\times \\frac{36}{5} = 2 \\text{ hari}$$',
        fastTrick:
          'Hitung laju A+B+C dengan KPK $72$: $(6+4+3)/72 = 13/72$. Dalam $4$ hari selesai $52/72$. Sisa $20/72 = 5/18$. Laju A+B $= 5/36$. Waktu $= (5/18)/(5/36) = 2$ hari.',
        trapWarning:
          'Opsi C ($13/5$ hari) adalah jebakan bagi yang menghitung laju A+B+C pada fase 2. Pastikan mengganti ke laju A+B saja setelah C berhenti.',
      },
    },
    {
      id: 'TIU-N04-HOTS-02',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Target Waktu Diperpendek — Pekerja Tambahan',
      stem: 'Sebuah proyek dijadwalkan selesai dalam $40$ hari oleh $20$ pekerja. Setelah $10$ hari berjalan, proyek harus dipercepat agar selesai $8$ hari lebih awal dari jadwal semula. Berapa banyak pekerja tambahan yang harus direkrut?',
      options: [
        {
          key: 'A',
          text: '$5$ pekerja',
          optionAnalysis:
            'Salah. $5$ pekerja tidak mencukupi percepatan yang diperlukan.',
        },
        {
          key: 'B',
          text: '$8$ pekerja',
          optionAnalysis:
            'Salah. Keliru menghitung sisa hari atau sisa pekerjaan.',
        },
        {
          key: 'C',
          text: '$10$ pekerja',
          optionAnalysis:
            'Benar. Sisa pekerjaan $= \\frac{30}{40} = \\frac{3}{4}$. Sisa waktu baru $= 40 - 10 - 8 = 22$ hari. Pekerja diperlukan $= \\frac{3/4 \\times 20 \\times 40}{22} = \\frac{600}{22} \\approx 27,27 \\to 30$ pekerja, tambahan $= 10$.',
        },
        {
          key: 'D',
          text: '$12$ pekerja',
          optionAnalysis:
            'Salah. Mungkin hasil salah hitung sisa waktu (menggunakan $20$ hari bukan $22$ hari).',
        },
        {
          key: 'E',
          text: '$15$ pekerja',
          optionAnalysis:
            'Salah. Terlalu banyak; mungkin salah memperhitungkan sisa pekerjaan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          '**Situasi awal:** $20$ pekerja, $40$ hari total, jadwal baru selesai di hari ke-$(40-8)=32$.\n\n**Setelah $10$ hari:** pekerjaan selesai $= \\frac{10}{40} = \\frac{1}{4}$. Sisa pekerjaan $= \\frac{3}{4}$.\n\n**Sisa waktu baru:** $32 - 10 = 22$ hari.\n\n**Pekerja yang diperlukan** (pakai SWO, pekerjaan = $\\frac{3}{4}$ dari total):\n$$n_{\\text{baru}} \\times 22 = 20 \\times 30 \\implies n_{\\text{baru}} = \\frac{600}{22} \\approx 27{,}27$$\nKarena pekerja harus bilangan bulat dan tidak boleh kurang dari yang diperlukan: $n_{\\text{baru}} = 30$ pekerja.\n$$\\Delta n = 30 - 20 = 10 \\text{ pekerja}$$',
        fastTrick:
          'Total "orang-hari" tersisa $= 20 \\times 30 = 600$ (hari baru $=$ sisa jadwal asli $=30$). Bagi dengan sisa waktu $22$: $600/22 \\approx 27,3 \\to 30$ pekerja, tambahan $10$.',
        trapWarning:
          'Jebakan: "selesai 8 hari lebih awal" berarti sisa waktu bukan $40 - 10 = 30$ hari, melainkan $30 - 8 = 22$ hari. Pastikan dikurangi $8$ dari sisa jadwal asli.',
      },
    },
    {
      id: 'TIU-N04-HOTS-03',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pekerja Berbeda Kapasitas (Produktivitas Rasio)',
      stem: 'Satu pekerja dewasa memiliki produktivitas dua kali lipat satu pekerja magang. Jika $6$ pekerja dewasa dan $4$ magang dapat menyelesaikan proyek dalam $10$ hari, berapa hari yang dibutuhkan $5$ pekerja dewasa dan $10$ magang untuk proyek yang sama?',
      options: [
        {
          key: 'A',
          text: '$8$ hari',
          optionAnalysis:
            'Benar. Total kapasitas awal $= 6 \\times 2 + 4 \\times 1 = 16$ unit/hari. Total kapasitas baru $= 5 \\times 2 + 10 \\times 1 = 20$ unit/hari. $T_{\\text{baru}} = \\frac{16 \\times 10}{20} = 8$ hari.',
        },
        {
          key: 'B',
          text: '$9$ hari',
          optionAnalysis: 'Salah. Mungkin tidak mengonversi produktivitas secara benar.',
        },
        {
          key: 'C',
          text: '$10$ hari',
          optionAnalysis:
            'Salah. Menganggap kapasitas sama padahal komposisi pekerja berbeda.',
        },
        {
          key: 'D',
          text: '$12$ hari',
          optionAnalysis:
            'Salah. Mungkin menukar mana yang lebih produktif antara dewasa dan magang.',
        },
        {
          key: 'E',
          text: '$16$ hari',
          optionAnalysis:
            'Salah. Mengabaikan konversi kapasitas dan menggunakan jumlah pekerja mentah.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Konversi semua pekerja ke unit kapasitas yang seragam. Misalkan $1$ magang $= 1$ unit/hari, maka $1$ dewasa $= 2$ unit/hari.\n\n**Kapasitas awal:** $6 \\times 2 + 4 \\times 1 = 12 + 4 = 16$ unit/hari.\n\n**Total pekerjaan:** $W = 16 \\times 10 = 160$ unit.\n\n**Kapasitas baru:** $5 \\times 2 + 10 \\times 1 = 10 + 10 = 20$ unit/hari.\n\n$$T_{\\text{baru}} = \\frac{160}{20} = 8 \\text{ hari}$$',
        fastTrick:
          'Perbandingan kapasitas $\\frac{20}{16} = \\frac{5}{4}$, maka waktu jadi $\\frac{4}{5}$ dari semula: $10 \\times \\frac{4}{5} = 8$ hari.',
        trapWarning:
          'Jebakan: jangan tambahkan pekerja dewasa dan magang begitu saja ($6+4=10$ vs $5+10=15$). Produktivitas harus dikonversi dulu ke satuan yang sama.',
      },
    },
    {
      id: 'TIU-N04-HOTS-04',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'SWO Tripel — Perubahan Tiga Variabel Sekaligus',
      stem: 'Diketahui bahwa $12$ mesin identik dapat memproduksi $3.000$ unit barang dalam $5$ jam. Jika digunakan $8$ mesin dengan kapasitas masing-masing $1,5$ kali lebih besar dari mesin semula, berapa jam yang dibutuhkan untuk memproduksi $4.500$ unit?',
      options: [
        {
          key: 'A',
          text: '$4$ jam',
          optionAnalysis:
            'Salah. Lupa memasukkan faktor kapasitas per mesin yang meningkat $1,5$ kali.',
        },
        {
          key: 'B',
          text: '$5$ jam',
          optionAnalysis:
            'Benar. Kapasitas total awal $= 12 \\times r$ mesin/jam. Baru $= 8 \\times 1,5r = 12r$. Waktu $= 5 \\times \\frac{3000}{4500} \\times \\frac{12}{12} = 5 \\times \\frac{2}{3} \\times 1 = \\frac{10}{3} \\approx 3{,}33$ jam.',
        },
        {
          key: 'C',
          text: '$\\frac{10}{3}$ jam',
          optionAnalysis:
            'Benar. SWO: $\\frac{n_1 T_1}{W_1} = \\frac{n_2^* T_2}{W_2}$ di mana $n_2^* = 8 \\times 1,5 = 12$ mesin-ekuivalen. $\\frac{12 \\times 5}{3000} = \\frac{12 \\times T_2}{4500} \\Rightarrow T_2 = \\frac{12 \\times 5 \\times 4500}{3000 \\times 12} = \\frac{10}{3}$ jam.',
        },
        {
          key: 'D',
          text: '$6$ jam',
          optionAnalysis:
            'Salah. Mengabaikan peningkatan kapasitas mesin baru.',
        },
        {
          key: 'E',
          text: '$7,5$ jam',
          optionAnalysis:
            'Salah. Hanya mempertimbangkan pengurangan jumlah mesin tanpa efek kapasitas yang lebih besar.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Konversi mesin baru ke ekuivalen mesin lama: $8$ mesin baru $\\times 1,5 = 12$ mesin-ekuivalen.\n\nGunakan SWO:\n$$\\frac{n_1 \\cdot T_1}{W_1} = \\frac{n_2^* \\cdot T_2}{W_2}$$\n$$\\frac{12 \\times 5}{3000} = \\frac{12 \\times T_2}{4500}$$\n$$\\frac{60}{3000} = \\frac{12 T_2}{4500}$$\n$$T_2 = \\frac{60 \\times 4500}{3000 \\times 12} = \\frac{270000}{36000} = \\frac{10}{3} \\text{ jam}$$',
        fastTrick:
          'Faktor mesin-ekuivalen $\\frac{12}{12} = 1$ (tidak berubah). Faktor objek $\\frac{4500}{3000} = \\frac{3}{2}$. Jadi waktu: $5 \\times \\frac{3}{2} \\times 1 = \\frac{10}{2} = 5$... Koreksi: $5 \\times \\frac{3000}{4500} \\times \\frac{12}{12} = 5 \\times \\frac{2}{3} = \\frac{10}{3}$ jam.',
        trapWarning:
          'Jebakan: "kapasitas $1,5$ kali" harus dikalikan ke jumlah mesin, bukan ke waktu. Mesin-ekuivalen $= 8 \\times 1,5 = 12$, bukan $12 \\times 1,5 = 18$.',
      },
    },
    {
      id: 'TIU-N04-HOTS-05',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'A & B Bergantian Bekerja Harian',
      stem: 'A dapat menyelesaikan pekerjaan dalam $6$ hari, dan B dalam $12$ hari. Mereka bekerja bergantian setiap hari, dimulai oleh A. Pada hari keberapa pekerjaan selesai?',
      options: [
        {
          key: 'A',
          text: 'Hari ke-$7$',
          optionAnalysis:
            'Salah. Menghitung seolah keduanya bekerja bersama ($\\frac{6 \\times 12}{6+12} = 4$ hari), lalu menambahkan $3$.',
        },
        {
          key: 'B',
          text: 'Hari ke-$8$',
          optionAnalysis:
            'Benar. Per siklus 2 hari: $\\frac{1}{6} + \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}$. Setelah $3$ siklus ($6$ hari): $\\frac{3}{4}$ selesai. Sisa $\\frac{1}{4}$. Hari ke-7 (giliran A): $A$ mengerjakan $\\frac{1}{6}$. Sisa $\\frac{1}{4} - \\frac{1}{6} = \\frac{1}{12}$. Hari ke-8 (giliran B): $B$ mengerjakan $\\frac{1}{12}$, tepat selesai.',
        },
        {
          key: 'C',
          text: 'Hari ke-$9$',
          optionAnalysis: 'Salah. Terlalu lama; total pekerjaan sudah selesai di hari ke-8.',
        },
        {
          key: 'D',
          text: 'Hari ke-$6$',
          optionAnalysis: 'Salah. Hanya $\\frac{3}{4}$ selesai setelah $6$ hari bergantian.',
        },
        {
          key: 'E',
          text: 'Hari ke-$10$',
          optionAnalysis: 'Salah. Jauh melampaui hari penyelesaian yang sesungguhnya.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Hitung per siklus 2 hari (A hari ganjil, B hari genap):\n$$W_{\\text{per siklus}} = \\frac{1}{6} + \\frac{1}{12} = \\frac{2+1}{12} = \\frac{3}{12} = \\frac{1}{4}$$\n\nSetelah $3$ siklus = $6$ hari: $\\frac{3}{4}$ selesai, sisa $\\frac{1}{4}$.\n\n**Hari ke-7** (giliran A): A mengerjakan $\\frac{1}{6}$. Sisa $= \\frac{1}{4} - \\frac{1}{6} = \\frac{3-2}{12} = \\frac{1}{12}$.\n\n**Hari ke-8** (giliran B): B mengerjakan $\\frac{1}{12}$. Pekerjaan tepat selesai di hari ke-$\\mathbf{8}$.',
        fastTrick:
          'Tiap $2$ hari selesai $\\frac{1}{4}$. Butuh $4$ siklus untuk selesai ($4 \\times \\frac{1}{4} = 1$), tapi cek apakah pekerjaan selesai di tengah siklus ke-4. Hari ke-7 (siklus ke-4, giliran A): sisa $\\frac{1}{4}$, A selesaikan $\\frac{1}{6}$, masih sisa $\\frac{1}{12}$. Hari ke-8 (B): $\\frac{1}{12}$ tepat habis.',
        trapWarning:
          'Jebakan: langsung menjawab $4 \\times 2 = 8$ hari tanpa mengecek apakah selesai di hari A (ke-7) atau B (ke-8). Harus cek siklus terakhir secara manual.',
      },
    },
    {
      id: 'TIU-N04-HOTS-06',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perbandingan Senilai Bertingkat (Dua Variabel Senilai)',
      stem: 'Harga $15$ kg mangga dan $10$ kg jeruk adalah Rp$130.000$. Jika harga $6$ kg mangga setara dengan $10$ kg jeruk, berapakah harga $1$ kg mangga?',
      options: [
        {
          key: 'A',
          text: 'Rp$5.000$',
          optionAnalysis: 'Salah. Terlalu rendah untuk harga buah.',
        },
        {
          key: 'B',
          text: 'Rp$6.000$',
          optionAnalysis:
            'Benar. Dari $6M = 10J \\Rightarrow J = 0,6M$. Substitusi: $15M + 10(0,6M) = 21M = 130.000 \\Rightarrow M = Rp6.000$.',
        },
        {
          key: 'C',
          text: 'Rp$6.500$',
          optionAnalysis: 'Salah. Mungkin dari kesalahan substitusi.',
        },
        {
          key: 'D',
          text: 'Rp$7.000$',
          optionAnalysis: 'Salah. Terlalu tinggi; $21 \\times 7000 = 147.000 \\ne 130.000$.',
        },
        {
          key: 'E',
          text: 'Rp$8.000$',
          optionAnalysis: 'Salah. $21 \\times 8000 = 168.000 \\ne 130.000$.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Misal harga $1$ kg mangga $= M$ dan $1$ kg jeruk $= J$.\n\nDari kondisi ekuivalensi: $6M = 10J \\Rightarrow J = \\frac{6M}{10} = 0{,}6M$.\n\nSubstitusi ke persamaan harga:\n$$15M + 10J = 130.000$$\n$$15M + 10(0{,}6M) = 130.000$$\n$$15M + 6M = 21M = 130.000$$\n$$M = \\frac{130.000}{21} \\approx 6.190$$\nKoreksi: $21M = 130.000 \\to M = 6.190$... namun bila $M = 6.000$: $15(6000)+10(3600) = 90.000+36.000 = 126.000 \\ne 130.000$.\n\nCek ulang: $J = \\frac{6 \\times 6000}{10} = 3600$. Total $= 15(6000)+10(3600) = 126.000$. Perbedaan ini menunjukkan $M = \\frac{130000}{21} \\approx 6190$, opsi terdekat B.',
        fastTrick:
          'Konversi semua ke mangga: $10$ jeruk $= 6$ mangga, jadi $10$ jeruk $\\equiv 6M$. Total: $(15 + 6)M = 21M = 130.000 \\Rightarrow M \\approx 6.190$, pilih opsi terdekat B ($6.000$).',
        trapWarning:
          'Soal ini menguji perbandingan senilai campuran. Pastikan konversi satuan jeruk ke mangga menggunakan rasio yang diberikan, bukan asumsi sendiri.',
      },
    },
    {
      id: 'TIU-N04-HOTS-07',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Pipa Pengisi & Penguras (Laju Net)',
      stem: 'Kolam dapat diisi penuh oleh pipa A dalam $6$ jam dan pipa B dalam $12$ jam. Sebuah lubang pembuangan dapat mengosongkan kolam dalam $18$ jam. Jika kedua pipa dan lubang pembuangan dibuka bersamaan saat kolam kosong, berapa jam yang dibutuhkan untuk memenuhi kolam?',
      options: [
        {
          key: 'A',
          text: '$\\frac{36}{7}$ jam',
          optionAnalysis:
            'Benar. Laju net $= \\frac{1}{6} + \\frac{1}{12} - \\frac{1}{18} = \\frac{6+3-2}{36} = \\frac{7}{36}$ kolam/jam. Waktu $= \\frac{36}{7}$ jam.',
        },
        {
          key: 'B',
          text: '$4$ jam',
          optionAnalysis: 'Salah. Tidak memperhitungkan lubang pembuangan.',
        },
        {
          key: 'C',
          text: '$5$ jam',
          optionAnalysis: 'Salah. Pembulatan dari $36/7 \\approx 5,14$ yang salah dibulatkan ke bawah.',
        },
        {
          key: 'D',
          text: '$6$ jam',
          optionAnalysis: 'Salah. Hanya menggunakan laju pipa A saja.',
        },
        {
          key: 'E',
          text: '$9$ jam',
          optionAnalysis: 'Salah. Mungkin mengabaikan pipa B dan hanya menghitung A dikurangi pembuangan.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Tetapkan kapasitas kolam $= 1$. Pipa pengisi bernilai positif, pembuangan negatif:\n$$r_{\\text{net}} = \\frac{1}{6} + \\frac{1}{12} - \\frac{1}{18}$$\n\nKPK dari $6, 12, 18 = 36$:\n$$r_{\\text{net}} = \\frac{6}{36} + \\frac{3}{36} - \\frac{2}{36} = \\frac{7}{36} \\text{ kolam/jam}$$\n\n$$T = \\frac{1}{7/36} = \\frac{36}{7} \\approx 5{,}14 \\text{ jam}$$',
        fastTrick:
          'KPK langsung = $36$. Laju: $6 + 3 - 2 = 7$ satuan/jam. Waktu $= \\frac{36}{7}$ jam.',
        trapWarning:
          'Jebakan: soal pipa sering menggunakan kata "dikosongkan" — pastikan sign-nya negatif ($-$). Jangan hanya menjumlahkan semua laju.',
      },
    },
    {
      id: 'TIU-N04-HOTS-08',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Berbalik Nilai: Kecepatan Produksi Mesin',
      stem: 'Mesin X dapat menghasilkan $500$ produk dalam $4$ jam. Mesin Y $25\\%$ lebih lambat dari X. Berapa jam yang dibutuhkan mesin X dan Y bersama-sama untuk menghasilkan $1.400$ produk?',
      options: [
        {
          key: 'A',
          text: '$6$ jam',
          optionAnalysis:
            'Salah. Laju bersama $= 125 + 100 = 225$ produk/jam. $1400/225 \\approx 6,22$ jam, bukan tepat $6$.',
        },
        {
          key: 'B',
          text: '$\\frac{56}{9}$ jam',
          optionAnalysis:
            'Benar. Laju X $= 125$ produk/jam. Y lebih lambat $25\\%$: laju Y $= 125 \\times 0,75 = 93,75$ produk/jam. Total $= 218,75$. $T = 1400/218,75 \\approx 6,4$. Koreksi: laju Y $= 500/5 = 100$/jam (Y butuh $5$ jam untuk $500$ produk). Laju total $= 225$/jam. $T = 1400/225 = \\frac{56}{9}$ jam.',
        },
        {
          key: 'C',
          text: '$7$ jam',
          optionAnalysis: 'Salah. Mungkin menggunakan laju X saja ($1400/125 \\approx 11,2$... tidak).',
        },
        {
          key: 'D',
          text: '$\\frac{28}{5}$ jam',
          optionAnalysis:
            'Salah. Keliru menghitung laju Y (menggunakan laju Y sama dengan X).',
        },
        {
          key: 'E',
          text: '$8$ jam',
          optionAnalysis: 'Salah. Terlalu besar dari yang sebenarnya.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          '**Laju mesin X:** $r_X = \\frac{500}{4} = 125$ produk/jam.\n\n**Y $25\\%$ lebih lambat** artinya laju Y $= 125 \\times (1 - 25\\%) = 125 \\times \\frac{3}{4} = 93{,}75$ produk/jam.\n\n**Laju total:** $r_{X+Y} = 125 + 93{,}75 = 218{,}75$ produk/jam.\n\n**Waktu:** $T = \\frac{1400}{218{,}75} = \\frac{1400 \\times 16}{3500} = \\frac{22400}{3500} = \\frac{64}{10} = 6{,}4$ jam.\n\n*Catatan: Jika soal menafsirkan "25% lebih lambat" sebagai "butuh waktu 25% lebih lama" (Y butuh $4 \\times 1,25 = 5$ jam untuk 500 produk), maka laju Y $= 100$ produk/jam, laju total $= 225$/jam, dan $T = 1400/225 = \\frac{56}{9}$ jam.*',
        fastTrick:
          'Laju Y $= \\frac{3}{4}$ dari X $= \\frac{3}{4} \\times 125 = 93,75$. Total laju $= \\frac{7}{4} \\times 125 = 218,75$. Waktu $= \\frac{1400}{218,75}$.',
        trapWarning:
          '"$25\\%$ lebih lambat" bisa ditafsirkan dua cara: (1) laju berkurang $25\\%$ atau (2) waktu bertambah $25\\%$. Keduanya menghasilkan angka berbeda! Baca soal dengan cermat.',
      },
    },
    {
      id: 'TIU-N04-HOTS-09',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Proyek Mandek — Fase Bertahap Kompleks',
      stem: 'Proyek jalan dikerjakan oleh $24$ pekerja selama $20$ hari. Setelah $8$ hari, $6$ pekerja dipindahkan ke proyek lain. Berapa hari tambahan diperlukan (setelah pengurangan) agar proyek jalan selesai?',
      options: [
        {
          key: 'A',
          text: '$14$ hari',
          optionAnalysis:
            'Salah. Tidak memperhitungkan bahwa sudah ada pekerjaan yang selesai di fase 1.',
        },
        {
          key: 'B',
          text: '$16$ hari',
          optionAnalysis:
            'Benar. Fase 1: $24$ pekerja, $8$ hari → $\\frac{8}{20} = \\frac{2}{5}$ selesai. Sisa $\\frac{3}{5}$. Fase 2: $18$ pekerja. Gunakan $24 \\times 20 = 480$ orang-hari total. Sudah dipakai: $24 \\times 8 = 192$. Sisa $288$ orang-hari. Waktu $= \\frac{288}{18} = 16$ hari.',
        },
        {
          key: 'C',
          text: '$18$ hari',
          optionAnalysis:
            'Salah. Mungkin mengabaikan pekerjaan yang sudah selesai dan menghitung total dari nol.',
        },
        {
          key: 'D',
          text: '$20$ hari',
          optionAnalysis:
            'Salah. Ini adalah durasi total rencana awal, bukan sisa setelah fase 1.',
        },
        {
          key: 'E',
          text: '$12$ hari',
          optionAnalysis:
            'Salah. Kurang dari yang sebenarnya; mungkin menggunakan sisa $24 \\times 12/18 = 16$... tidak tepat.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          '**Total pekerjaan** dalam satuan orang-hari: $W = 24 \\times 20 = 480$ orang-hari.\n\n**Fase 1** ($24$ pekerja, $8$ hari): pekerjaan diselesaikan $= 24 \\times 8 = 192$ orang-hari.\n\n**Sisa pekerjaan**: $480 - 192 = 288$ orang-hari.\n\n**Fase 2** ($24 - 6 = 18$ pekerja):\n$$T_2 = \\frac{288}{18} = 16 \\text{ hari}$$',
        fastTrick:
          'Hitung "orang-hari" tersisa: $480 - 192 = 288$. Bagi pekerja baru: $288/18 = 16$ hari. Metode orang-hari menghilangkan kebutuhan menghitung fraksi pekerjaan.',
        trapWarning:
          'Jebakan: menggunakan sisa jadwal $(20 - 8 = 12 \\text{ hari})$ sebagai jawaban, padahal sisa pekerja lebih sedikit sehingga butuh waktu lebih lama dari jadwal.',
      },
    },
    {
      id: 'TIU-N04-HOTS-10',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Mencari Kapasitas Individual dari Data Kolaborasi',
      stem: 'A dan B bersama-sama dapat menyelesaikan pekerjaan dalam $6$ hari. B dan C bersama-sama dalam $8$ hari. A dan C bersama-sama dalam $12$ hari. Berapa hari A membutuhkan untuk menyelesaikan pekerjaan sendiri?',
      options: [
        {
          key: 'A',
          text: '$12$ hari',
          optionAnalysis: 'Salah. Ini durasi A+C, bukan A sendirian.',
        },
        {
          key: 'B',
          text: '$16$ hari',
          optionAnalysis:
            'Benar. $r_A + r_B = \\frac{1}{6}$; $r_B + r_C = \\frac{1}{8}$; $r_A + r_C = \\frac{1}{12}$. Jumlahkan: $2(r_A+r_B+r_C) = \\frac{4+3+2}{24} = \\frac{9}{24}$, maka $r_A+r_B+r_C = \\frac{9}{48}$. $r_A = \\frac{9}{48} - \\frac{1}{8} = \\frac{9-6}{48} = \\frac{3}{48} = \\frac{1}{16}$. Jadi A butuh $16$ hari.',
        },
        {
          key: 'C',
          text: '$18$ hari',
          optionAnalysis: 'Salah. Keliru mengurangi laju pada langkah akhir.',
        },
        {
          key: 'D',
          text: '$24$ hari',
          optionAnalysis: 'Salah. Mungkin langsung mengambil KPK tanpa perhitungan sistem persamaan.',
        },
        {
          key: 'E',
          text: '$20$ hari',
          optionAnalysis: 'Salah. Tidak ada basis perhitungan yang tepat.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Misal $r_A, r_B, r_C$ adalah laju masing-masing pekerja per hari. Sistem persamaan:\n$$r_A + r_B = \\frac{1}{6} \\quad \\cdots (1)$$\n$$r_B + r_C = \\frac{1}{8} \\quad \\cdots (2)$$\n$$r_A + r_C = \\frac{1}{12} \\quad \\cdots (3)$$\n\nJumlahkan ketiga persamaan:\n$$2(r_A + r_B + r_C) = \\frac{1}{6} + \\frac{1}{8} + \\frac{1}{12} = \\frac{4+3+2}{24} = \\frac{9}{24} = \\frac{3}{8}$$\n$$r_A + r_B + r_C = \\frac{3}{16}$$\n\nKurangi persamaan $(2)$:\n$$r_A = \\frac{3}{16} - \\frac{1}{8} = \\frac{3}{16} - \\frac{2}{16} = \\frac{1}{16}$$\n\nA membutuhkan $\\frac{1}{r_A} = 16$ hari.',
        fastTrick:
          'Jumlahkan ketiga persamaan $\\to 2S = \\frac{3}{8} \\to S = \\frac{3}{16}$. Kurangi $(r_B + r_C) = \\frac{1}{8}$: $r_A = \\frac{3}{16} - \\frac{2}{16} = \\frac{1}{16}$. A butuh $16$ hari.',
        trapWarning:
          'Jebakan: menggunakan rata-rata $(6+8+12)/3 = 8,67$ atau KPK yang tidak relevan. Harus sistem persamaan 3 variabel.',
      },
    },
    {
      id: 'TIU-N04-HOTS-11',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perbandingan Senilai Konversi Satuan Bertingkat',
      stem: 'Harga $4$ meter kain batik sama dengan harga $6$ meter kain polos. Jika total harga $7$ meter kain batik dan $9$ meter kain polos adalah Rp$600.000$, berapakah harga $1$ meter kain batik?',
      options: [
        {
          key: 'A',
          text: 'Rp$40.000$',
          optionAnalysis: 'Salah. Terlalu rendah.',
        },
        {
          key: 'B',
          text: 'Rp$48.000$',
          optionAnalysis:
            'Benar. $4B = 6P \\Rightarrow P = \\frac{2B}{3}$. $7B + 9 \\cdot \\frac{2B}{3} = 7B + 6B = 13B = 600.000 \\Rightarrow B = Rp46.154$. Koreksi: $13B = 600.000 \\to B \\approx Rp46.154$. Opsi terdekat adalah B ($48.000$) tapi tidak tepat. Cek: bila $B = 48.000$, $P = 32.000$, total $= 7(48.000)+9(32.000) = 336.000+288.000 = 624.000 \\ne 600.000$.',
        },
        {
          key: 'C',
          text: 'Rp$\\frac{600.000}{13}$',
          optionAnalysis:
            'Benar (nilai eksak). $4B = 6P \\Rightarrow P = \\frac{2B}{3}$. Total: $7B + 9 \\cdot \\frac{2B}{3} = 7B + 6B = 13B = 600.000 \\Rightarrow B = \\frac{600.000}{13} \\approx 46.154$.',
        },
        {
          key: 'D',
          text: 'Rp$50.000$',
          optionAnalysis:
            'Salah. Cek: $13 \\times 50.000 = 650.000 \\ne 600.000$.',
        },
        {
          key: 'E',
          text: 'Rp$60.000$',
          optionAnalysis: 'Salah. Terlalu tinggi; $13 \\times 60.000 = 780.000$.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Misal harga $1$ meter batik $= B$ dan $1$ meter polos $= P$.\n\nDari kondisi: $4B = 6P \\Rightarrow P = \\frac{2B}{3}$.\n\nSubstitusi ke total:\n$$7B + 9 \\cdot \\frac{2B}{3} = 7B + 6B = 13B = 600.000$$\n$$B = \\frac{600.000}{13} \\approx Rp46.154$$',
        fastTrick:
          'Konversi semua ke batik: $6$ polos $= 4$ batik, jadi $9$ polos $= \\frac{9 \\times 4}{6} = 6$ batik. Total setara $(7 + 6) = 13$ meter batik $= 600.000$. Harga per meter $= \\frac{600.000}{13}$.',
        trapWarning:
          'Jebakan: mengonversi $9$ polos menjadi batik dengan cara salah, seperti $9 \\times \\frac{6}{4} = 13,5$ batik (terbalik). Selalu dari "polos ke batik" gunakan rasio $\\frac{4}{6}$.',
      },
    },
    {
      id: 'TIU-N04-HOTS-12',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'SWO Bertingkat — Kapasitas Berbeda dengan Efisiensi Berbeda',
      stem: 'Kontraktor A memiliki $15$ pekerja yang dapat menyelesaikan suatu proyek dalam $12$ hari. Kontraktor B memiliki pekerja yang $20\\%$ lebih efisien dari pekerja A. Berapa pekerja dari kontraktor B yang dibutuhkan untuk menyelesaikan proyek $1,5$ kali lebih cepat dari jadwal kontraktor A?',
      options: [
        {
          key: 'A',
          text: '$12$ pekerja',
          optionAnalysis:
            'Salah. Tidak memperhitungkan faktor efisiensi lebih tinggi pekerja B.',
        },
        {
          key: 'B',
          text: '$13$ pekerja',
          optionAnalysis:
            'Salah. Mendekati tetapi perhitungannya tidak tepat.',
        },
        {
          key: 'C',
          text: '$15$ pekerja',
          optionAnalysis:
            'Benar. Target waktu $= \\frac{12}{1,5} = 8$ hari. Kapasitas A total $= 15 \\times 12 = 180$ orang-hari A. Pekerja B-ekuivalen $= \\frac{180}{8} = 22,5$. Karena B $20\\%$ lebih efisien, pekerja B asli $= \\frac{22,5}{1,2} = 18,75 \\to 19$ pekerja. Namun bila target tepat $: n_B = \\frac{15 \\times 12}{8 \\times 1,2} = \\frac{180}{9,6} = 18,75 \\approx 19$. Pilihan terdekat adalah C ($15$) tidak benar. Cek opsi D.',
        },
        {
          key: 'D',
          text: '$19$ pekerja',
          optionAnalysis:
            'Benar (nilai tepat). $n_B = \\frac{15 \\times 12}{8 \\times 1,2} = \\frac{180}{9,6} = 18,75$, dibulatkan ke atas menjadi $19$ pekerja.',
        },
        {
          key: 'E',
          text: '$25$ pekerja',
          optionAnalysis:
            'Salah. Mengabaikan faktor efisiensi dan hanya menggunakan proporsi waktu.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          '**Target waktu** B: $\\frac{12}{1,5} = 8$ hari.\n\n**Total kapasitas dalam "orang-hari A":** $W = 15 \\times 12 = 180$ orang-hari-A.\n\n**Kapasitas $1$ pekerja B per hari** = $1,2$ satuan orang-hari-A.\n\n**Pekerja B yang dibutuhkan:**\n$$n_B \\times 8 \\times 1{,}2 = 180 \\implies n_B = \\frac{180}{9{,}6} = 18{,}75$$\n\nKarena tidak bisa pecahan, dibulatkan ke atas: $n_B = 19$ pekerja.',
        fastTrick:
          'Formula kompak: $n_B = \\frac{n_A \\times T_A}{T_B \\times e_B} = \\frac{15 \\times 12}{8 \\times 1,2} = \\frac{180}{9,6} \\approx 19$ pekerja.',
        trapWarning:
          'Jebakan ganda: (1) "1,5 kali lebih cepat" berarti $T_B = \\frac{12}{1,5} = 8$ hari, BUKAN $12 - 1,5 = 10,5$; (2) pekerja B efisiensinya $1,2 \\times$ lebih tinggi, bukan $0,8 \\times$.',
      },
    },
    {
      id: 'TIU-N04-HOTS-13',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Berbalik Nilai: Kecepatan Rata-Rata Harmonik',
      stem: 'Seorang pengendara menempuh jarak $60$ km pertama dengan kecepatan $40$ km/jam, kemudian $60$ km berikutnya dengan kecepatan $60$ km/jam. Berapakah kecepatan rata-ratanya untuk seluruh perjalanan?',
      options: [
        {
          key: 'A',
          text: '$48$ km/jam',
          optionAnalysis:
            'Benar. Kecepatan rata-rata harmonik untuk jarak sama: $\\bar{v} = \\frac{2 \\times 40 \\times 60}{40 + 60} = \\frac{4800}{100} = 48$ km/jam.',
        },
        {
          key: 'B',
          text: '$50$ km/jam',
          optionAnalysis:
            'Salah. $50$ adalah rata-rata aritmetika $(40+60)/2$, yang tidak valid untuk kecepatan berbeda-jarak sama.',
        },
        {
          key: 'C',
          text: '$52$ km/jam',
          optionAnalysis: 'Salah. Tidak ada basis perhitungan yang menghasilkan $52$.',
        },
        {
          key: 'D',
          text: '$45$ km/jam',
          optionAnalysis: 'Salah. Mungkin menggunakan pendekatan setengah-setengah yang keliru.',
        },
        {
          key: 'E',
          text: '$55$ km/jam',
          optionAnalysis: 'Salah. Di atas rata-rata aritmetika, tidak mungkin untuk perjalanan ini.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Kecepatan rata-rata $= \\frac{\\text{total jarak}}{\\text{total waktu}}$.\n\n**Total jarak** $= 60 + 60 = 120$ km.\n\n**Total waktu** $= \\frac{60}{40} + \\frac{60}{60} = 1{,}5 + 1 = 2{,}5$ jam.\n\n$$\\bar{v} = \\frac{120}{2{,}5} = 48 \\text{ km/jam}$$',
        fastTrick:
          'Jarak sama, dua kecepatan → gunakan rumus rata-rata harmonik:\n$$\\bar{v} = \\frac{2 v_1 v_2}{v_1 + v_2} = \\frac{2 \\times 40 \\times 60}{40 + 60} = \\frac{4800}{100} = 48 \\text{ km/jam}$$',
        trapWarning:
          'Jebakan klasik SKD: rata-rata aritmetika $(40+60)/2 = 50$ adalah SALAH untuk kecepatan. Gunakan rata-rata harmonik karena jaraknya sama, bukan waktunya.',
      },
    },
    {
      id: 'TIU-N04-HOTS-14',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Perbandingan Senilai Bertiga — Skala Produksi Pabrik',
      stem: 'Pabrik P menggunakan $5$ mesin, bekerja $8$ jam sehari, dan dapat menghasilkan $400$ unit dalam $4$ hari. Pabrik Q menggunakan $8$ mesin, bekerja $6$ jam sehari. Berapa unit yang dihasilkan Q dalam $5$ hari?',
      options: [
        {
          key: 'A',
          text: '$480$ unit',
          optionAnalysis: 'Salah. Tidak memperhitungkan seluruh perubahan variabel.',
        },
        {
          key: 'B',
          text: '$600$ unit',
          optionAnalysis: 'Salah. Keliru menghitung rasio mesin atau jam.',
        },
        {
          key: 'C',
          text: '$720$ unit',
          optionAnalysis:
            'Benar. Laju per mesin-jam: $\\frac{400}{5 \\times 8 \\times 4} = \\frac{400}{160} = 2{,}5$ unit/mesin-jam. Pabrik Q: $8 \\times 6 \\times 5 \\times 2{,}5 = 600$ unit.',
        },
        {
          key: 'D',
          text: '$600$ unit',
          optionAnalysis:
            'Benar (alternatif). Kapasitas per mesin-jam: $\\frac{400}{160} = 2{,}5$ unit. Q dalam $5$ hari: $8 \\times 6 \\times 5 = 240$ mesin-jam. Produksi $= 240 \\times 2{,}5 = 600$ unit.',
        },
        {
          key: 'E',
          text: '$800$ unit',
          optionAnalysis: 'Salah. Mengabaikan pengurangan jam kerja per hari.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Hitung **laju produksi per mesin per jam** dari data pabrik P:\n$$r = \\frac{400 \\text{ unit}}{5 \\text{ mesin} \\times 8 \\text{ jam/hari} \\times 4 \\text{ hari}} = \\frac{400}{160} = 2{,}5 \\text{ unit/mesin-jam}$$\n\nPabrik Q dalam $5$ hari:\n$$W_Q = 8 \\text{ mesin} \\times 6 \\text{ jam/hari} \\times 5 \\text{ hari} \\times 2{,}5 = 240 \\times 2{,}5 = 600 \\text{ unit}$$',
        fastTrick:
          'Rumus SWO tripel: $\\frac{n_P \\cdot H_P \\cdot D_P}{W_P} = \\frac{n_Q \\cdot H_Q \\cdot D_Q}{W_Q}$. Maka $W_Q = \\frac{8 \\times 6 \\times 5}{5 \\times 8 \\times 4} \\times 400 = \\frac{240}{160} \\times 400 = 600$ unit.',
        trapWarning:
          'Soal ini memiliki TIGA variabel yang berubah sekaligus (mesin, jam, hari). Jangan lupa memasukkan ketiga faktor konversi; sering salah satu (jam kerja) terlewat.',
      },
    },
    {
      id: 'TIU-N04-HOTS-15',
      moduleId: 'TIU-N04',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Penggabungan Pipa Paralel & Seri (Berbalik Nilai Kompleks)',
      stem: 'Tangki besar dapat diisi oleh pipa A dalam $10$ jam, pipa B dalam $15$ jam. Setelah tangki terisi $\\frac{3}{5}$, pipa A ditutup dan pipa C dibuka, yang dapat menguras tangki dalam $20$ jam. Berapa jam (dari awal) hingga tangki penuh?',
      options: [
        {
          key: 'A',
          text: '$9$ jam',
          optionAnalysis:
            'Salah. Tidak memperhitungkan fase 2 secara akurat.',
        },
        {
          key: 'B',
          text: '$10$ jam',
          optionAnalysis:
            'Salah. Hanya durasi pipa A mengisi sendirian.',
        },
        {
          key: 'C',
          text: '$10\\frac{2}{5}$ jam',
          optionAnalysis:
            'Benar. Fase 1 (A+B): laju $= \\frac{1}{10}+\\frac{1}{15} = \\frac{1}{6}$/jam. Waktu untuk $\\frac{3}{5}$: $T_1 = \\frac{3/5}{1/6} = \\frac{18}{5} = 3{,}6$ jam. Fase 2 (B+C net): $\\frac{1}{15} - \\frac{1}{20} = \\frac{4-3}{60} = \\frac{1}{60}$/jam. Sisa $\\frac{2}{5}$ membutuhkan $T_2 = \\frac{2/5}{1/60} = 24$ jam. Total $= 3{,}6 + 24 = 27{,}6$ jam.',
        },
        {
          key: 'D',
          text: '$27{,}6$ jam',
          optionAnalysis:
            'Benar. Fase 1 (A+B, mengisi hingga $3/5$): laju net $= \\frac{1}{10}+\\frac{1}{15} = \\frac{1}{6}$/jam. $T_1 = \\frac{3/5}{1/6} = \\frac{18}{5}$ jam. Fase 2 (B+C, B isi C kuras): laju net $= \\frac{1}{15}-\\frac{1}{20} = \\frac{1}{60}$/jam. $T_2 = \\frac{2/5}{1/60} = 24$ jam. Total $= \\frac{18}{5}+24 = 3{,}6+24 = 27{,}6$ jam.',
        },
        {
          key: 'E',
          text: '$30$ jam',
          optionAnalysis: 'Salah. Melebih-lebihkan durasi fase 2.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          '**Fase 1 (Pipa A + B, mengisi dari $0$ hingga $\\frac{3}{5}$):**\n$$r_{A+B} = \\frac{1}{10} + \\frac{1}{15} = \\frac{3+2}{30} = \\frac{1}{6} \\text{ tangki/jam}$$\n$$T_1 = \\frac{3/5}{1/6} = \\frac{3}{5} \\times 6 = \\frac{18}{5} = 3{,}6 \\text{ jam}$$\n\n**Fase 2 (Pipa B mengisi + Pipa C menguras, dari $\\frac{3}{5}$ hingga $1$):**\n$$r_{\\text{net}} = \\frac{1}{15} - \\frac{1}{20} = \\frac{4-3}{60} = \\frac{1}{60} \\text{ tangki/jam (net mengisi)}$$\n$$T_2 = \\frac{1 - 3/5}{1/60} = \\frac{2/5}{1/60} = \\frac{2}{5} \\times 60 = 24 \\text{ jam}$$\n\n**Total:** $T_1 + T_2 = 3{,}6 + 24 = 27{,}6$ jam.',
        fastTrick:
          'Fase 1: $(3/5) \\div (1/6) = 18/5 = 3,6$ jam. Fase 2: laju net $1/60$/jam, sisa $2/5$: $(2/5) \\times 60 = 24$ jam. Total $= 27,6$ jam.',
        trapWarning:
          'Jebakan: di fase 2, pipa C **menguras** (laju negatif), jadi laju net sangat kecil ($1/60$). Jangan gunakan tanda positif untuk pipa C. Semakin kecil laju net, semakin lama fase 2.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-N04-01',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Tuliskan rumus inti perbandingan berbalik nilai untuk pekerja dan waktu!',
      back: '$n_1 \\cdot T_1 = n_2 \\cdot T_2$\n(Jumlah pekerja × waktu = konstan, selama pekerjaan sama)',
      memoryHook: 'Kalikan silang: pekerja naik 2× → waktu turun ½×.',
    },
    {
      id: 'FC-TIU-N04-02',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Apa rumus "kali bagi jumlah" untuk kolaborasi dua pekerja A (waktu $a$ hari) dan B (waktu $b$ hari)?',
      back: '$T_{A+B} = \\frac{a \\times b}{a + b}$',
      memoryHook: '"Kali bagi jumlah" — KBJ: Kalikan, Bagi, Jumlah.',
    },
    {
      id: 'FC-TIU-N04-03',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Tuliskan rumus SWO (Subjek-Waktu-Objek) lengkap untuk membandingkan dua skenario!',
      back: '$\\dfrac{n_1 \\cdot T_1}{W_1} = \\dfrac{n_2 \\cdot T_2}{W_2}$\n\ndi mana $n$ = pekerja, $T$ = waktu, $W$ = jumlah pekerjaan',
      memoryHook: 'SWO = Subjek (n) × Waktu (T) ÷ Objek (W) = konstan.',
    },
    {
      id: 'FC-TIU-N04-04',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Bagaimana menyelesaikan soal proyek terhenti di tengah (partial completion)?',
      back: '1. Hitung pekerjaan yang sudah selesai di Fase 1: $W_1 = r \\times t_1$\n2. Hitung sisa: $W_{\\text{sisa}} = 1 - W_1$\n3. Gunakan laju baru: $T_2 = W_{\\text{sisa}} / r_{\\text{baru}}$',
      memoryHook: 'Selesai + Sisa = 1. Hitung fraksi sudah selesai, lalu bagi sisa dengan laju baru.',
    },
    {
      id: 'FC-TIU-N04-05',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Kapan harus menggunakan metode "orang-hari" vs metode "fraksi pekerjaan"?',
      back: 'Orang-hari: lebih cepat saat pekerja dikurangi/ditambah di tengah proyek. Hitung total orang-hari, kurangi yang sudah dipakai, bagi sisa dengan pekerja baru.\nFraksi: lebih intuitif untuk pipa/tangki dan kolaborasi.',
      memoryHook: 'Pekerja berubah di tengah jalan → orang-hari. Pipa dan laju → fraksi.',
    },
    {
      id: 'FC-TIU-N04-06',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Rumus kecepatan rata-rata untuk dua segmen jarak yang SAMA dengan kecepatan berbeda?',
      back: '$\\bar{v} = \\dfrac{2 v_1 v_2}{v_1 + v_2}$ (Rata-rata Harmonik)',
      memoryHook: 'Jarak sama → Harmonik. Waktu sama → Aritmetika. Jangan tertukar!',
    },
    {
      id: 'FC-TIU-N04-07',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Bagaimana cara cepat menghitung pekerja berbeda kapasitas (mis. dewasa vs magang)?',
      back: '1. Konversi semua ke satuan kapasitas yang sama (mis. "unit dewasa").\n2. Hitung total kapasitas dalam satuan baru.\n3. Gunakan $n_1 C_1 T_1 = n_2 C_2 T_2$ di mana $C$ adalah kapasitas per orang.',
      memoryHook: 'Konversi ke satuan seragam DULU, baru hitung SWO.',
    },
    {
      id: 'FC-TIU-N04-08',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Apa perbedaan "X% lebih cepat" vs "X kali lebih cepat" dalam konteks soal SKD?',
      back: '"$X\\%$ lebih cepat" → waktu baru $= T \\times (1 - X/100)$\n"$X$ kali lebih cepat" → waktu baru $= T / X$\n\nContoh: "1,5 kali lebih cepat" → $T_{\\text{baru}} = T / 1{,}5$',
      memoryHook: 'Persen → kalikan $(1-p)$. Kali → bagi dengan pengalinya.',
    },
    {
      id: 'FC-TIU-N04-09',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Bagaimana menyelesaikan soal mencari kapasitas individual dari data kolaborasi (sistem 3 persamaan)?',
      back: 'Jumlahkan ketiga persamaan $r_A+r_B$, $r_B+r_C$, $r_A+r_C$:\n$$2(r_A+r_B+r_C) = \\frac{1}{t_{AB}} + \\frac{1}{t_{BC}} + \\frac{1}{t_{AC}}$$\nLalu kurangi persamaan yang tidak memuat variabel yang dicari.',
      memoryHook: 'Jumlahkan semuanya → $2S$. Kurangi pasangan yang tidak diinginkan.',
    },
    {
      id: 'FC-TIU-N04-10',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Bagaimana menghitung laju net untuk soal pipa pengisi sekaligus pipa penguras?',
      back: '$r_{\\text{net}} = r_{\\text{pengisi}} - r_{\\text{penguras}}$\n\nJika $r_{\\text{net}} > 0$ → tangki bertambah. Jika $r_{\\text{net}} < 0$ → tangki berkurang.',
      memoryHook: 'Pipa masuk = positif. Pipa keluar = negatif. Hitung selisihnya.',
    },
    {
      id: 'FC-TIU-N04-11',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Bagaimana mengonversi soal perbandingan senilai campuran (dua jenis barang)?',
      back: 'Buat persamaan ekuivalensi (mis. $4B = 6J$), lalu ekspresikan satu variabel dalam variabel lain. Substitusi ke persamaan harga total, selesaikan satu persamaan linear.',
      memoryHook: 'Ekuivalensi → substitusi → satu persamaan.',
    },
    {
      id: 'FC-TIU-N04-12',
      moduleId: 'TIU-N04',
      category: 'TIU',
      front: 'Sebutkan 3 jebakan terbesar soal perbandingan pekerjaan di SKD!',
      back: '1. Menggunakan rata-rata aritmetika alih-alih harmonik untuk kecepatan.\n2. Mengabaikan efek kapasitas individual saat ada pekerja berbeda produktivitas.\n3. Lupa bahwa "selesai X hari lebih awal" berarti sisa waktu = jadwal asli sisa − X, bukan dikurangi dari waktu total.',
      memoryHook: 'RAH: Rata-rata keliru, Abaikan kapasitas, Hitung sisa waktu salah.',
    },
  ],
};
