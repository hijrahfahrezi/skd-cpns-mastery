import { StudyModule } from '@/types/skd';

export const tiuF02Ketidaksamaan: StudyModule = {
  id: 'TIU-F02',
  category: 'TIU',
  order: 20,
  title: 'Figural: Ketidaksamaan Gambar',
  subtitle:
    'Membedah anomali rotasi murni terhadap refleksi (pencerminan), paritas jumlah sisi, konsistensi arsiran, momen kopel, dan relasi posisi elemen via SVG parametrik.',
  estimatedMinutes: 45,
  blueprint: [
    {
      type: 'formula_derivation',
      title: '1. Konsep Dasar: Rotasi (Putaran) vs Refleksi (Pencerminan)',
      fundamentalConcept:
        'Soal Ketidaksamaan Gambar menampilkan lima pilihan $A, B, C, D, E$. **Empat gambar memiliki sifat tetap yang sama** ($I(G) = k$), sedangkan **satu gambar menyalahi sifat tersebut**. Kasus yang paling sering keluar di SKD CPNS adalah membedakan **rotasi 2D (putaran datar)** dengan **refleksi (pencerminan)**. Pada rotasi ($\\det(R) = +1$), susunan kiri dan kanan tetap sama sehingga keempat gambar bisa disamakan posisinya hanya dengan diputar. Sebaliknya, pada pencerminan ($\\det(M) = -1$), posisi kiri dan kanan saling tertukar sehingga gambar **tidak bisa disamakan tanpa dibalik**.',
      fastTrick:
        'Gunakan **Cara Cek Arah Hadap (Kiri-Kanan)**: tentukan arah dari pangkal ke ujung kepala bangun utama (misalnya ujung panah atau puncak segitiga). Setelah itu, cek apakah tanda kecil berada di sebelah **kanan** atau **kiri** arah hadap tersebut. Semua gambar hasil putaran memiliki letak tanda di sisi yang sama, sedangkan gambar hasil pencerminan pasti berpindah ke sisi lawannya.',
      commonTrap:
        'Peserta sering langsung memilih **gambar yang posisinya miring ($45^\\circ, 135^\\circ, 225^\\circ, 315^\\circ$)** sebagai jawaban berbeda. Padahal, keempat gambar yang sama justru diputar ke sudut miring, sedangkan gambar hasil pencerminan sering ditampilkan dalam posisi tegak ($0^\\circ$ atau $180^\\circ$).',
    },
    {
      type: 'comparison_table',
      title: '2. Enam Penyebab Gambar Berbeda di Soal SKD',
      headers: ['Arketipe Anomali', 'Invarian pada 4 Gambar Benar', 'Ciri Pelanggaran pada 1 Gambar Anomali'],
      rows: [
        [
          '1. Rotasi vs Refleksi (Kiralitas)',
          'Penanda selalu di sisi kanan (atau kiri) sumbu utama saat diputar di bidang 2D.',
          'Penanda berpindah ke sisi berlawanan akibat pencerminan sumbu (`flipX`/`flipY`).',
        ],
        [
          '2. Jumlah Sisi & Paritas Poligon',
          'Semua memiliki jumlah sisi ganjil (3, 5) atau genap (4, 6), atau $n_{\\text{sisi}} = n_{\\text{titik}}$.',
          'Satu bangun berparitas beda atau jumlah titik tidak sama dengan jumlah sisi.',
        ],
        [
          '3. Urutan Siklis & Momen Kopel',
          'Urutan 3 elemen selalu searah jarum jam (CW) atau panah berpasangan memutar CW.',
          'Urutan berbalik berlawanan jarum jam (CCW) meskipun bentuknya tampak mirip.',
        ],
        [
          '4. Relasi Sudut & Topologi Irisan',
          'Dua panah selalu tegak lurus ($90^\\circ$) atau titik berada di dalam irisan dua bangun.',
          'Sudut berubah ($180^\\circ$) atau titik keluar dari daerah irisan.',
        ],
        [
          '5. Korelasi Atribut Ganda',
          'Sisi ganjil selalu hitam & genap putih, atau warna luar-dalam selalu kontras.',
          'Satu panel melanggar aturan bersyarat (misal sisi genap tetapi berwarna hitam).',
        ],
        [
          '6. Posisi Relatif terhadap Sudut/Sisi',
          'Penanda selalu menempel pada titik sudut poligon atau dua titik selalu berseberangan diagonal.',
          'Penanda bergeser ke tengah sisi datar atau dua titik berada pada sisi bersebelahan.',
        ],
      ],
    },
    {
      type: 'summary',
      title: '3. Langkah Cek Cepat 15 Detik (Dari yang Paling Mudah)',
      content:
        'Jangan langsung membayangkan putaran gambar di awal karena cara itu memakan waktu. Periksa gambar secara berurutan mulai dari ciri jumlah yang paling cepat dilihat hingga pengecekan arah hadap.',
      keyPoints: [
        '**Langkah 1 — Hitung Jumlah & Corak (3 detik)**: Cek jumlah bagian gambar, jumlah sisi segi banyak ($n$), jumlah titik hitam atau putih, serta corak isinya (kosong, hitam penuh, abu-abu, atau garis miring).',
        '**Langkah 2 — Cek Hubungan Bagian Dalam (5 detik)**: Periksa hubungan antarbagian di satu kotak, seperti selisih sisi bangun luar dan dalam, sudut antara dua panah, letak titik di dalam atau luar irisan, serta posisi tanda di sudut atau tengah sisi datar.',
        '**Langkah 3 — Cek Arah Hadap Kiri-Kanan (7 detik)**: Jika jumlah dan bentuk semua gambar sama persis, tentukan satu garis arah acuan (pangkal $\\to$ ujung). Lalu cek apakah bagian pendamping berada di sebelah kanan atau kiri garis arah tersebut.',
      ],
    },
    {
      type: 'formula_derivation',
      title: '4. Cara Cek Arah Putar untuk Gambar dengan Banyak Bagian',
      fundamentalConcept:
        'Jika kotak gambar tidak memiliki panah atau segitiga yang jelas, perhatikan susunan 3 bagian berbeda $P, Q, R$ yang membentuk pola segitiga atau huruf L. Kesamaan hasil putaran ditentukan oleh **urutan arah putarnya** ($P \\to Q \\to R$ searah jarum jam atau berlawanan jarum jam). Secara hitungan, tanda nilai penentu $\\det([\\vec{PQ}, \\vec{PR}])$ selalu tetap untuk semua putaran $R(\\theta) \\in SO(2)$, tetapi tandanya berubah menjadi berlawanan saat gambar dicerminkan.',
      fastTrick:
        'Tarik garis urutan dari bagian $P \\to Q \\to R$ lewat jalur terdekatnya. Lihat arah putarnya, apakah **searah jarum jam (CW)** atau **berlawanan arah jarum jam (CCW)**. Pada 4 pilihan jawaban, arah putarnya selalu sama, sedangkan pada 1 pilihan arahnya terbalik.',
      commonTrap:
        'Jangan hanya menghafal letak di layar (misalnya "lingkaran selalu di atas"), karena putaran $90^\\circ$ atau $180^\\circ$ pasti menggeser lingkaran ke samping atau ke bawah. Yang selalu tetap saat gambar diputar adalah **urutan letak antarbagiannya**, bukan letak atas-bawahnya di layar.',
    },
    {
      type: 'comparison_table',
      title: '5. Matriks Penalaran Analitis & Transformasi Figural',
      headers: ['Tipe Soal', 'Aturan / Strategi Inti', 'Ciri & Jebakan Umum'],
      rows: [
        ['Urutan Linear (Antrean/Ranking)', 'Gunakan tanda `>` atau slot bernomor $1\\dots n$; kunci dulu syarat mutlak (ujung/tengah/berjarak tepat).', 'Jangan mengasumsikan "A di depan B" berarti tepat di sebelahnya kecuali ada kata "tepat/langsung".'],
        ['Meja Bundar (Siklis)', 'Gambar lingkaran dengan slot bernomor searah jam; "berhadapan" pada $n$ kursi genap = selisih posisi $n/2$.', 'Kiri/kanan dilihat dari perspektif orang yang **menghadap ke pusat meja**, bukan dari mata pembaca!'],
        ['Jadwal & Penugasan Kombinasi', 'Buat matriks baris $\\times$ kolom; beri tanda $\\checkmark$ untuk pasti dan $\\times$ untuk larangan.', 'Mulai dari premis negatif ("tidak boleh bersama", "bukan hari Senin") untuk mencoret kandidat cepat.'],
        ['Figural: Analogi ($A : B = C : D$)', 'Audit 4 parameter: (1) Rotasi sudut, (2) Refleksi cermin, (3) Perubahan jumlah sisi/titik, (4) Inversi warna/arsiran.', 'Sering ada aturan gabungan: rotasi $90^\\circ$ CW + inversi arsiran (hitam $\\leftrightarrow$ putih).'],
        ['Figural: Ketidaksamaan (Rotasi vs Refleksi)', 'Bangun hasil **rotasi** murni tetap kongruen orientasinya (urutan jarum jam elemen sama); hasil **refleksi** membalik orientasi kiri-kanan.', 'Gunakan metode "jalan searah jarum jam" dari ujung panah/titik: jika urutan titik-arsiran berbalik, itulah cerminan (anomali)!'],
        ['Figural: Serial (Lanjutan Gambar)', 'Lacak tiap elemen secara terpisah (elemen 1 gerak $+45^\\circ$ CW, elemen 2 gerak $+90^\\circ$ CCW atau lompat sudut).', 'Waspadai pola rotasi bertambah bertingkat: $+45^\\circ, +90^\\circ, +135^\\circ, +180^\\circ$.'],
        ['Figural: Matriks $3 \\times 3$', 'Cek baris demi baris atau kolom demi kolom untuk 3 hukum: (1) Penjumlahan elemen, (2) Pengurangan, (3) **XOR** (sama hilang, beda tetap).', 'Hukum XOR paling sering muncul di HOTS: garis/titik yang muncul di sel 1 dan sel 2 akan **hilang** di sel 3!'],
      ],
    },
    {
      type: 'comparison_table',
      title: '6. Ringkasan Hafalan Cepat & Cara Cek Pilihan dalam 15 Detik',
      headers: [
        'Fase Pindai (Target Waktu)',
        'Parameter SVG yang Diaudit',
        'Kriteria Coret Cepat & Anti-Jebakan',
      ],
      rows: [
        [
          'Fase 1 (0–3 Detik): Audit Kuantitatif',
          'Jumlah elemen, jumlah sisi poligon ($n$ ganjil vs genap), jumlah titik hitam/putih, dan tipe isian (`none`, `solid`, `gray`, `striped`).',
          'Jika 4 panel bersisi ganjil ($3, 5$) dan 1 genap ($4$), atau 4 berarsir `striped` dan 1 `gray`, langsung pilih tanpa memutar gambar.',
        ],
        [
          'Fase 2 (3–8 Detik): Relasi Internal & Sudut',
          'Sudut antar-dua garis/panah ($90^\\circ$ vs $180^\\circ$), posisi titik (di dalam vs luar irisan), serta tempelan pada sudut vs sisi datar.',
          'Cek korelasi bersyarat: misal poligon ganjil wajib `solid` dan genap wajib `none`—satu pelanggar korelasi adalah anomali.',
        ],
        [
          'Fase 3 (8–15 Detik): Uji Kiralitas (Rotasi vs Refleksi)',
          'Aturan **Putar Kepala / Jalan Searah Jarum Jam (CW)**: tentukan vektor ekor $\\to$ kepala lalu cek sisi **kiri/kanan** penanda atau urutan siklis $P \\to Q \\to R$.',
          'Semua rotasi 2D murni ($\\det=+1$) menjaga sisi penanda dan urutan CW/CCW identik; hanya refleksi (`flipX`/`flipY`, $\\det=-1$) yang membalik sisi.',
        ],
        [
          'Anti-Jebakan Sudut Miring',
          'Panel berotasi miring ($45^\\circ, 135^\\circ, 225^\\circ, 315^\\circ$) vs panel tegak ($0^\\circ, 180^\\circ$).',
          'Jangan pernah menebak gambar miring sebagai anomali! Sering kali 4 gambar rotasi berada pada sudut miring sedangkan gambar cerminan justru tampil tegak.',
        ],
      ],
    },
  ],
  microDrills: [
    {
      id: 'TIU-F02-MD-01',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Paritas Jumlah Sisi Poligon (Ganjil vs Genap)',
      stem: 'Tentukan satu gambar yang memiliki pola berbeda dari keempat gambar lainnya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 54, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Segitiga memiliki 3 sisi (bilangan ganjil).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Segilima memiliki 5 sisi (bilangan ganjil).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Benar (Anomali). Persegi memiliki 4 sisi (bilangan genap), sedangkan keempat opsi lainnya bersisi ganjil (3 atau 5 sisi).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 54, rotation: 180, fill: 'none' }] }],
          },
          optionAnalysis: 'Segitiga terbalik tetap memiliki 3 sisi (bilangan ganjil).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, rotation: 90, fill: 'none' }] }],
          },
          optionAnalysis: 'Segilima yang diputar $90^\\circ$ tetap memiliki 5 sisi (bilangan ganjil).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Hitung jumlah sisi poligon pada setiap opsi: A ($3$ sisi), B ($5$ sisi), C ($4$ sisi), D ($3$ sisi), dan E ($5$ sisi). Empat bangun bersisi **ganjil** ($3$ dan $5$), sedangkan hanya Opsi C (persegi) yang memiliki jumlah sisi **genap** ($4$ sisi).',
        fastTrick:
          'Langsung hitung sisi: $3, 5, 4, 3, 5$ — angka $4$ sendirian sebagai bilangan genap (Opsi C).',
        trapWarning:
          'Jangan memilih D atau E hanya karena posisinya diputar; rotasi tidak mengubah jumlah sisi poligon.',
      },
    },
    {
      id: 'TIU-F02-MD-02',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Konsistensi Jenis Arsiran Bangun',
      stem: 'Pilihlah satu gambar yang tidak sekelompok dengan empat gambar lainnya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 56, fill: 'striped' }] }],
          },
          optionAnalysis: 'Segitiga menggunakan isian garis arsir diagonal (`striped`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 50, fill: 'striped' }] }],
          },
          optionAnalysis: 'Persegi menggunakan isian garis arsir diagonal (`striped`).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 54, fill: 'striped' }] }],
          },
          optionAnalysis: 'Segienam menggunakan isian garis arsir diagonal (`striped`).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 54, fill: 'striped' }] }],
          },
          optionAnalysis: 'Segilima menggunakan isian garis arsir diagonal (`striped`).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'diamond', x: 50, y: 50, size: 58, fill: 'gray' }] }],
          },
          optionAnalysis: 'Benar (Anomali). Belah ketupat diisi warna abu-abu solid (`gray`), sedangkan empat bangun lainnya berarsir garis miring.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Kelima opsi menampilkan jenis poligon yang berbeda-beda, sehingga pembeda bukan berasal dari jumlah sisi. Amati atribut isian (tekstur): A, B, C, dan D semuanya memiliki **arsiran garis miring (`striped`)**, sedangkan Opsi E diisi warna **abu-abu polos (`gray`)**.',
        fastTrick:
          'Saat semua bangun berbeda bentuk, langsung pindai kesamaan warna/arsirannya (Opsi E polos abu-abu sendiri).',
        trapWarning:
          'Jangan terkecoh menghitung jumlah sisi (3, 4, 6, 5, 4) karena dua bangun sama-sama memiliki 4 sisi (B dan E).',
      },
    },
    {
      id: 'TIU-F02-MD-03',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Rotasi Murni vs Refleksi Dasar (Panah + 1 Titik)',
      stem: 'Empat gambar berikut identik setelah diputar pada bidang datar. Manakah satu gambar yang berbeda?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 0,
                    fill: 'none',
                    dots: [{ x: 24, y: 0, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah menghadap ke atas ($0^\\circ$); titik hitam berada di sisi kanan arah panah.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 45,
                    fill: 'none',
                    dots: [{ x: 24, y: 0, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Hasil rotasi $45^\\circ$ CW dari A; titik hitam tetap di sisi kanan arah panah.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 90,
                    fill: 'none',
                    dots: [{ x: 24, y: 0, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Hasil rotasi $90^\\circ$ CW dari A (menghadap kanan, titik di bawah = sisi kanan panah).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 180,
                    flipX: true,
                    fill: 'none',
                    dots: [{ x: 24, y: 0, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Panah menghadap ke bawah ($180^\\circ$), namun titik hitam berada di sisi kanan layar—yang merupakan sisi KIRI dari arah hadap panah (hasil pencerminan).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 270,
                    fill: 'none',
                    dots: [{ x: 24, y: 0, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Hasil rotasi $270^\\circ$ CW dari A (menghadap kiri, titik di atas = sisi kanan panah).',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Gunakan orientasi lokal relatif terhadap arah panah (ekor ke ujung lancip). Pada A, B, C, dan E, apabila kita menghadap searah ujung panah, titik hitam selalu berada di **sebelah kanan**. Pada D, panah menghadap ke bawah sehingga sebelah kanan arah panah seharusnya di sisi kiri layar; namun titik justru berada di sisi kanan layar (**sebelah kiri arah panah**), yang hanya bisa terjadi melalui refleksi.',
        fastTrick:
          'Putar gambar A sebesar $180^\\circ$: panah mengarah ke bawah dan titik kanan harus pindah ke kiri. Di D titiknya masih di kanan (Opsi D salah).',
        trapWarning:
          'Hati-hati pada B yang miring $45^\\circ$: kemiringan bukanlah anomali, melainkan rotasi sah.',
      },
    },
    {
      id: 'TIU-F02-MD-04',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Posisi Relatif Elemen (Di Dalam vs Di Luar)',
      stem: 'Tentukan satu gambar yang polanya berbeda dari keempat gambar lainnya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 58, size: 52, fill: 'none' },
                  { shape: 'circle', x: 50, y: 20, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Lingkaran hitam kecil berada di LUAR segilima, sedangkan pada empat opsi lainnya lingkaran hitam berada di DALAM bangun utama.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 58, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Lingkaran hitam kecil berada di dalam persegi.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 56, size: 64, fill: 'none' },
                  { shape: 'circle', x: 50, y: 60, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Lingkaran hitam kecil berada di dalam segitiga.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 58, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Lingkaran hitam kecil berada di dalam segienam.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 50, size: 62, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 14, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Lingkaran hitam kecil berada di dalam belah ketupat.',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Periksa relasi keterlingkupan (*containment*) antara bangun utama putih dan lingkaran hitam kecil: pada opsi B, C, D, dan E, lingkaran hitam berada **di dalam** area poligon utama, sedangkan pada opsi A lingkaran hitam berada **di luar** puncak segilima.',
        fastTrick:
          'Cek posisi titik/lingkaran hitam: B, C, D, E terkurung di dalam; hanya A yang lepas di luar.',
        trapWarning:
          'Jangan terkecoh dengan variasi bentuk poligon luar (3, 4, 5, 6 sisi), fokuslah pada hubungan posisi elemen.',
      },
    },
    {
      id: 'TIU-F02-MD-05',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'MICRO_DRILL',
      subTopicTag: 'Kesesuaian Sumbu Arah (Ortogonal vs Diagonal)',
      stem: 'Manakah gambar yang arah orientasinya berbeda pola dari empat gambar lainnya?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 0, fill: 'solid' }] }],
          },
          optionAnalysis: 'Panah mengarah lurus vertikal ke atas ($0^\\circ$, kelipatan $90^\\circ$).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 45, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar (Anomali). Panah menunjuk arah miring diagonal ($45^\\circ$), sedangkan empat panah lainnya sejajar sumbu tegak atau mendatar (kelipatan $90^\\circ$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 90, fill: 'solid' }] }],
          },
          optionAnalysis: 'Panah mengarah lurus horizontal ke kanan ($90^\\circ$, kelipatan $90^\\circ$).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 180, fill: 'solid' }] }],
          },
          optionAnalysis: 'Panah mengarah lurus vertikal ke bawah ($180^\\circ$, kelipatan $90^\\circ$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'arrow', x: 50, y: 50, size: 54, rotation: 270, fill: 'solid' }] }],
          },
          optionAnalysis: 'Panah mengarah lurus horizontal ke kiri ($270^\\circ$, kelipatan $90^\\circ$).',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Empat panah (A, C, D, E) memiliki sudut orientasi kelipatan $90^\\circ$ ($0^\\circ, 90^\\circ, 180^\\circ, 270^\\circ$), yakni sejajar sumbu koordinat vertikal atau horizontal (ortogonal). Hanya Opsi B yang berorientasi miring $45^\\circ$ (diagonal).',
        fastTrick:
          'Empat panah menunjuk 4 arah mata angin utama (atas, kanan, bawah, kiri); B sendirian miring.',
        trapWarning:
          'Soal ini membedakan sudut sumbu utama vs diagonal pada bangun tunggal simetris, bukan refleksi kiri-kanan.',
      },
    },
  ],
  hotsQuestions: [
    {
      id: 'TIU-F02-HOTS-01',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kiralitas Rotasi vs Refleksi (Panah + 2 Titik Berbeda Warna)',
      stem: 'Empat dari lima gambar di bawah ini merupakan hasil rotasi dari satu gambar yang sama. Tentukan satu gambar yang merupakan hasil pencerminan (berbeda):',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 45,
                    fill: 'none',
                    dots: [
                      { x: 24, y: -8, filled: true },
                      { x: -24, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $45^\\circ$ CW: titik hitam di kanan depan panah, titik putih di kiri belakang panah.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 135,
                    fill: 'none',
                    dots: [
                      { x: 24, y: -8, filled: true },
                      { x: -24, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $135^\\circ$ CW: titik hitam tetap di kanan depan panah, titik putih di kiri belakang.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 225,
                    flipX: true,
                    fill: 'none',
                    dots: [
                      { x: 24, y: -8, filled: true },
                      { x: -24, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Akibat refleksi, posisi titik hitam dan putih bertukar sisi: titik hitam pindah ke KIRI depan panah dan titik putih ke KANAN belakang panah.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 315,
                    fill: 'none',
                    dots: [
                      { x: 24, y: -8, filled: true },
                      { x: -24, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $315^\\circ$ CW ($45^\\circ$ CCW): titik hitam di kanan depan, titik putih di kiri belakang.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'arrow',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 180,
                    fill: 'none',
                    dots: [
                      { x: 24, y: -8, filled: true },
                      { x: -24, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $180^\\circ$: panah ke bawah, titik hitam di sisi kiri layar (= kanan arah panah), titik putih di sisi kanan layar (= kiri arah panah).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Tetapkan vektor acuan dari ekor menuju ujung kepala panah. Pada transformasi rotasi murni $R(\\theta)$ (opsi A, B, D, E), **titik hitam selalu berada di sebelah kanan depan panah** dan **titik putih selalu di sebelah kiri belakang panah**. Pada Opsi C (panah menunjuk kiri bawah $225^\\circ$), posisi kedua titik terbalik: titik hitam justru berada di sebelah kiri arah hadap panah (bawah-kanan layar) dan titik putih di sebelah kanan arah hadap panah (atas-kiri layar).',
        fastTrick:
          'Cukup lacak 1 titik saja (misal titik hitam): pada A, B, D, E titik hitam selalu di sisi kanan arah panah; di C pindah ke kiri.',
        trapWarning:
          'Opsi E ($180^\\circ$) sering dipilih secara keliru karena titik hitamnya di kiri layar, padahal jika Anda menghadap ke bawah searah panah, sisi kiri layar adalah sebelah kanan Anda!',
      },
    },
    {
      id: 'TIU-F02-HOTS-02',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Invarian Kuantitatif: Jumlah Sisi = Jumlah Titik Dalam',
      stem: 'Tentukan satu gambar yang tidak memenuhi aturan hubungan internal seperti keempat gambar lainnya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'triangle',
                    x: 50,
                    y: 50,
                    size: 66,
                    fill: 'none',
                    dots: [
                      { x: 0, y: -7, filled: true },
                      { x: -8, y: 7, filled: true },
                      { x: 8, y: 7, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Segitiga ($3$ sisi) berisi tepat $3$ titik hitam ($n_{\\text{sisi}} = n_{\\text{titik}} = 3$).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 56,
                    fill: 'none',
                    dots: [
                      { x: -10, y: -10, filled: true },
                      { x: 10, y: -10, filled: true },
                      { x: -10, y: 10, filled: true },
                      { x: 10, y: 10, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Persegi ($4$ sisi) berisi tepat $4$ titik hitam ($n_{\\text{sisi}} = n_{\\text{titik}} = 4$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    fill: 'none',
                    dots: [
                      { x: 0, y: -14, filled: true },
                      { x: 13.3, y: -4.3, filled: true },
                      { x: 8.2, y: 11.3, filled: true },
                      { x: -8.2, y: 11.3, filled: true },
                      { x: -13.3, y: -4.3, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Segilima ($5$ sisi) berisi tepat $5$ titik hitam ($n_{\\text{sisi}} = n_{\\text{titik}} = 5$).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'hexagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    fill: 'none',
                    dots: [
                      { x: 0, y: -14, filled: true },
                      { x: 13.3, y: -4.3, filled: true },
                      { x: 8.2, y: 11.3, filled: true },
                      { x: -8.2, y: 11.3, filled: true },
                      { x: -13.3, y: -4.3, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Segienam memiliki $6$ sisi, tetapi hanya berisi $5$ titik hitam ($6 \\ne 5$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'diamond',
                    x: 50,
                    y: 50,
                    size: 68,
                    fill: 'none',
                    dots: [
                      { x: 0, y: -14, filled: true },
                      { x: 10, y: 0, filled: true },
                      { x: 0, y: 14, filled: true },
                      { x: -10, y: 0, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Belah ketupat ($4$ sisi) berisi tepat $4$ titik hitam ($n_{\\text{sisi}} = n_{\\text{titik}} = 4$).',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Invarian yang berlaku pada A, B, C, dan E adalah persamaan jumlah sisi poligon luar dengan jumlah titik di dalamnya: $n_{\\text{sisi}} = n_{\\text{titik}}$ ($3=3$, $4=4$, $5=5$, $4=4$). Pada Opsi D, poligon luar adalah segienam ($6$ sisi) namun titik di dalamnya hanya berjumlah $5$ sehingga $n_{\\text{sisi}} \\ne n_{\\text{titik}}$.',
        fastTrick:
          'Bandingkan jumlah sisi dan jumlah titik tiap kotak: A(3:3), B(4:4), C(5:5), D(6:5!), E(4:4).',
        trapWarning:
          'Opsi B dan E sama-sama bersisi 4, sehingga pembeda bukanlah bentuk belah ketupat vs persegi, melainkan ketidakcocokan $6$ vs $5$ pada D.',
      },
    },
    {
      id: 'TIU-F02-HOTS-03',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kiralitas Konfigurasi L-Shape 3 Elemen',
      stem: 'Empat dari lima susunan bangun membentuk sudut siku-siku berikut merupakan hasil rotasi satu sama lain. Manakah satu susunan yang berbeda?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 36, y: 64, size: 20, fill: 'none' },
                  { shape: 'circle', x: 36, y: 36, size: 20, fill: 'solid' },
                  { shape: 'star', x: 64, y: 64, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Dari sudut siku-siku (persegi) menghadap ke lingkaran hitam (atas), bintang berada di sebelah KANAN.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 36, y: 36, size: 20, fill: 'none' },
                  { shape: 'circle', x: 64, y: 36, size: 20, fill: 'solid' },
                  { shape: 'star', x: 36, y: 64, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $90^\\circ$ CW dari A: menghadap dari persegi ke lingkaran (kanan), bintang berada di bawah (sebelah KANAN).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 64, y: 36, size: 20, fill: 'none' },
                  { shape: 'circle', x: 64, y: 64, size: 20, fill: 'solid' },
                  { shape: 'star', x: 36, y: 36, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $180^\\circ$ dari A: menghadap dari persegi ke lingkaran (bawah), bintang berada di kiri layar (sebelah KANAN).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 64, y: 64, size: 20, fill: 'none' },
                  { shape: 'circle', x: 36, y: 64, size: 20, fill: 'solid' },
                  { shape: 'star', x: 64, y: 36, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $270^\\circ$ CW dari A: menghadap dari persegi ke lingkaran (kiri), bintang berada di atas (sebelah KANAN).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 64, y: 64, size: 20, fill: 'none' },
                  { shape: 'circle', x: 64, y: 36, size: 20, fill: 'solid' },
                  { shape: 'star', x: 36, y: 64, size: 22, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Merupakan hasil pencerminan horizontal dari A: menghadap dari persegi ke lingkaran (atas), bintang berpindah ke sebelah KIRI.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Ambil persegi putih sebagai titik sudut siku-siku $O$, lalu tarik garis pandang dari $O$ menuju lingkaran hitam. Pada A, B, C, dan D, bintang selalu terletak membentuk sudut $+90^\\circ$ searah jarum jam (**di sebelah kanan** garis pandang $O \\to \\bullet$). Pada Opsi E, dari persegi (kanan bawah) menghadap ke lingkaran (kanan atas), bintang berada di kiri bawah—yakni $-90^\\circ$ (**di sebelah kiri** garis pandang), hasil pencerminan.',
        fastTrick:
          'Bandingkan A dan E secara langsung: di A lingkaran di atas & bintang di kanan; di E lingkaran tetap di atas tetapi bintang pindah ke kiri!',
        trapWarning:
          'Jangan hanya melihat letak persegi di pojok kanan bawah (D dan E sama-sama punya persegi di kanan bawah), cek urutan lengan lingkaran dan bintangnya.',
      },
    },
    {
      id: 'TIU-F02-HOTS-04',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Relasi Sudut Antar Dua Panah ($90^\\circ$ vs $180^\\circ$)',
      stem: 'Perhatikan sudut relatif antara kedua panah di setiap panel. Manakah satu panel yang berbeda pola?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 32, y: 50, size: 36, rotation: 45, fill: 'none' },
                  { shape: 'arrow', x: 68, y: 50, size: 36, rotation: 225, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Panah pertama mengarah $45^\\circ$ dan panah kedua $225^\\circ$; selisih sudutnya $180^\\circ$ (sejajar berlawanan arah), bukan $90^\\circ$ tegak lurus.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 32, y: 50, size: 36, rotation: 0, fill: 'none' },
                  { shape: 'arrow', x: 68, y: 50, size: 36, rotation: 90, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah $0^\\circ$ dan $90^\\circ$ membentuk sudut tepat $90^\\circ$ (tegak lurus).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 32, y: 50, size: 36, rotation: 45, fill: 'none' },
                  { shape: 'arrow', x: 68, y: 50, size: 36, rotation: 135, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah $45^\\circ$ dan $135^\\circ$ membentuk selisih sudut $90^\\circ$ (tegak lurus).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 32, size: 36, rotation: 90, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 68, size: 36, rotation: 180, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah $90^\\circ$ dan $180^\\circ$ membentuk sudut tepat $90^\\circ$ (tegak lurus).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 32, y: 50, size: 36, rotation: 180, fill: 'none' },
                  { shape: 'arrow', x: 68, y: 50, size: 36, rotation: 270, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah $180^\\circ$ dan $270^\\circ$ membentuk sudut tepat $90^\\circ$ (tegak lurus).',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Hitung selisih sudut $|\\theta_2 - \\theta_1|$ antara dua panah pada masing-masing panel:\n- A: $|225^\\circ - 45^\\circ| = 180^\\circ$ (sejajar berlawanan arah)\n- B: $|90^\\circ - 0^\\circ| = 90^\\circ$\n- C: $|135^\\circ - 45^\\circ| = 90^\\circ$\n- D: $|180^\\circ - 90^\\circ| = 90^\\circ$\n- E: $|270^\\circ - 180^\\circ| = 90^\\circ$\nEmpat opsi mempertahankan hubungan tegak lurus ($90^\\circ$), hanya Opsi A yang berlawanan lurus ($180^\\circ$).',
        fastTrick:
          'Cek ketegaklurusan antar dua panah: B, C, D, E semuanya membentuk sudut siku-siku $90^\\circ$; A sejajar bertolak belakang.',
        trapWarning:
          'Jangan memilih D karena susunan panahnya vertikal (atas-bawah) atau C karena panahnya miring $45^\\circ$; sudut antar-panahnya tetap $90^\\circ$.',
      },
    },
    {
      id: 'TIU-F02-HOTS-05',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Kontras Warna Pasangan Bangun (Berlawanan vs Sama)',
      stem: 'Tentukan satu panel yang melanggar konsistensi warna pasangan bangun seperti pada empat panel lainnya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 32, y: 50, size: 28, fill: 'none' },
                  { shape: 'triangle', x: 68, y: 50, size: 32, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Kedua bangun sama-sama berwarna putih (`none`), sedangkan empat panel lainnya selalu memasangkan satu bangun hitam (`solid`) dan satu bangun putih (`none`).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 32, y: 50, size: 30, fill: 'solid' },
                  { shape: 'square', x: 68, y: 50, size: 28, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Satu bangun hitam dan satu bangun putih (warna kontras/berlawanan).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 32, size: 32, fill: 'none' },
                  { shape: 'diamond', x: 50, y: 68, size: 32, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Satu bangun putih dan satu bangun hitam (warna kontras/berlawanan).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 32, y: 50, size: 30, fill: 'solid' },
                  { shape: 'hexagon', x: 68, y: 50, size: 30, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Satu bangun hitam dan satu bangun putih (warna kontras/berlawanan).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 32, size: 30, fill: 'none' },
                  { shape: 'circle', x: 50, y: 68, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Satu bangun putih dan satu bangun hitam (warna kontras/berlawanan).',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Amati pasangan warna pada tiap panel: B (hitam–putih), C (putih–hitam), D (hitam–putih), dan E (putih–hitam). Keempatnya mematuhi invarian **paritas warna berlawanan** (1 `solid` + 1 `none`). Hanya Opsi A yang memiliki dua bangun dengan warna identik (sama-sama putih `none`).',
        fastTrick:
          'Hitung bangun hitam di tiap kotak: B(1), C(1), D(1), E(1), sedangkan A(0).',
        trapWarning:
          'Variasi susunan horizontal (A, B, D) vs vertikal (C, E) sengaja dibuat sebagai pengecoh agar perhatian teralihkan dari warna.',
      },
    },
    {
      id: 'TIU-F02-HOTS-06',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Urutan Siklis 3 Bentuk Mengelilingi Pusat (CW vs CCW)',
      stem: 'Amati urutan melingkar ketiga bangun (lingkaran, persegi, segitiga) pada tiap panel. Manakah satu panel yang urutannya terbalik?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 26, size: 20, fill: 'none' },
                  { shape: 'square', x: 71, y: 62, size: 19, fill: 'none' },
                  { shape: 'triangle', x: 29, y: 62, size: 21, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Mengikuti arah jarum jam (CW): Lingkaran (atas) $\\to$ Persegi (kanan bawah) $\\to$ Segitiga (kiri bawah).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 62, y: 29, size: 20, fill: 'none' },
                  { shape: 'triangle', x: 62, y: 71, size: 21, fill: 'none' },
                  { shape: 'square', x: 26, y: 50, size: 19, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Jika ditelusuri searah jarum jam (CW) dari Lingkaran (kanan atas) akan bertemu Segitiga (kanan bawah) lalu Persegi (kiri)—urutannya berlawanan arah jarum jam (CCW)!',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 74, y: 50, size: 20, fill: 'none' },
                  { shape: 'square', x: 38, y: 71, size: 19, fill: 'none' },
                  { shape: 'triangle', x: 38, y: 29, size: 21, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Mengikuti arah jarum jam (CW): Lingkaran (kanan) $\\to$ Persegi (kiri bawah) $\\to$ Segitiga (kiri atas).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 74, size: 20, fill: 'none' },
                  { shape: 'square', x: 29, y: 38, size: 19, fill: 'none' },
                  { shape: 'triangle', x: 71, y: 38, size: 21, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Mengikuti arah jarum jam (CW): Lingkaran (bawah) $\\to$ Persegi (kiri atas) $\\to$ Segitiga (kanan atas).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 26, y: 50, size: 20, fill: 'none' },
                  { shape: 'square', x: 62, y: 29, size: 19, fill: 'none' },
                  { shape: 'triangle', x: 62, y: 71, size: 21, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Mengikuti arah jarum jam (CW): Lingkaran (kiri) $\\to$ Persegi (kanan atas) $\\to$ Segitiga (kanan bawah).',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pada empat opsi (A, C, D, E), penelusuran melingkar **searah jarum jam (CW)** selalu menghasilkan siklus tetap: **Lingkaran $\\to$ Persegi $\\to$ Segitiga**. Pada Opsi B, penelusuran searah jarum jam menghasilkan **Lingkaran $\\to$ Segitiga $\\to$ Persegi**, yang merupakan siklus terbalik (CCW untuk Lingkaran $\\to$ Persegi $\\to$ Segitiga).',
        fastTrick:
          'Tunjuk Lingkaran lalu geser searah jarum jam ke bangun berikutnya: di A, C, D, E bangun berikutnya selalu Persegi; hanya di B bangun berikutnya adalah Segitiga.',
        trapWarning:
          'Bentuk segitiga tidak ikut diputar sebagai penanda, fokuslah pada posisi relatif ketiga bangun mengelilingi titik pusat.',
      },
    },
    {
      id: 'TIU-F02-HOTS-07',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Selisih Jumlah Sisi Bangun Luar dan Dalam ($n_{\\text{luar}} - n_{\\text{dalam}} = 1$)',
      stem: 'Tentukan satu gambar yang hubungan jumlah sisi bangun luar dan bangun dalamnya berbeda dari keempat lainnya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 50, y: 50, size: 68, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 52, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Bangun luar $4$ sisi (persegi), bangun dalam $3$ sisi (segitiga): selisih $4 - 3 = 1$.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'pentagon', x: 50, y: 50, size: 72, fill: 'none' },
                  { shape: 'square', x: 50, y: 52, size: 28, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Bangun luar $5$ sisi (segilima), bangun dalam $4$ sisi (persegi): selisih $5 - 4 = 1$.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 72, fill: 'none' },
                  { shape: 'pentagon', x: 50, y: 52, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Bangun luar $6$ sisi (segienam), bangun dalam $5$ sisi (segilima): selisih $6 - 5 = 1$.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 50, y: 50, size: 74, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 52, size: 28, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Bangun luar $4$ sisi (belah ketupat), bangun dalam $3$ sisi (segitiga): selisih $4 - 3 = 1$.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 50, size: 72, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 52, size: 30, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Bangun luar $6$ sisi (segienam) dan bangun dalam $3$ sisi (segitiga), sehingga selisihnya $6 - 3 = 3 \\ne 1$.',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Nyatakan jumlah sisi bangun luar sebagai $n_{\\text{luar}}$ dan bangun dalam sebagai $n_{\\text{dalam}}$. Pada A ($4-3=1$), B ($5-4=1$), C ($6-5=1$), dan D ($4-3=1$), berlaku aturan konstan $n_{\\text{luar}} - n_{\\text{dalam}} = 1$. Pada Opsi E, $n_{\\text{luar}} = 6$ dan $n_{\\text{dalam}} = 3$, sehingga selisihnya adalah $3$.',
        fastTrick:
          'Ubah tiap gambar jadi pasangan angka $(n_{\\text{luar}}, n_{\\text{dalam}})$: A(4,3), B(5,4), C(6,5), D(4,3), E(6,3). Langsung terlihat E meloncat 3 sisi.',
        trapWarning:
          'Semua bangun luar putih dan semua bangun dalam hitam—jangan tertipu mencari perbedaan warna.',
      },
    },
    {
      id: 'TIU-F02-HOTS-08',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Posisi Penanda pada Segilima (Titik Sudut vs Sisi Datar)',
      stem: 'Perhatikan posisi titik hitam di dalam segilima beraturan pada setiap opsi. Manakah satu gambar yang berbeda?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    rotation: 0,
                    fill: 'none',
                    dots: [{ x: 0, y: -21, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam terletak tepat menghadap sudut lancip puncak atas segilima.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    rotation: 90,
                    fill: 'none',
                    dots: [{ x: 0, y: -21, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Segilima diputar $90^\\circ$ CW; titik hitam tetap menempel di sudut lancip (kanan).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    rotation: 135,
                    fill: 'none',
                    dots: [{ x: 0, y: 17, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Titik hitam bergeser menghadap bagian tengah SISI DATAR (kiri atas), bukan di dalam sudut lancip.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    rotation: 225,
                    fill: 'none',
                    dots: [{ x: 0, y: -21, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Segilima diputar $225^\\circ$ CW; titik hitam tetap menempel di sudut lancip (kiri bawah).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    rotation: 315,
                    fill: 'none',
                    dots: [{ x: 0, y: -21, filled: true }],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Segilima diputar $315^\\circ$ CW; titik hitam tetap menempel di sudut lancip (kiri atas).',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada poligon beraturan dengan jumlah sisi ganjil (segilima), setiap sudut lancip berhadapan langsung dengan sisi datar di seberangnya. Pada A, B, D, dan E, titik hitam berada tepat di dekat **titik sudut puncak**. Pada Opsi C, meski segilima hanya tampak miring $135^\\circ$, titik hitam justru berpindah ke seberang sudut, yakni menempel pada **sisi datar**.',
        fastTrick:
          'Cek apakah titik menempel pada sudut lancip atau garis datar: A, B, D, E di sudut; C di garis datar.',
        trapWarning:
          'Orientasi C, D, E sama-sama miring kelipatan $45^\\circ$, sehingga melihat arah miring tidak cukup—periksa bagian segilima mana yang disentuh titik.',
      },
    },
    {
      id: 'TIU-F02-HOTS-09',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Konservasi Selisih Titik Hitam dan Putih ($n_{\\text{hitam}} - n_{\\text{putih}} = 2$)',
      stem: 'Amati komposisi titik hitam dan titik putih di dalam masing-masing bangun. Manakah satu panel yang berbeda?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'pentagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    fill: 'none',
                    dots: [
                      { x: 0, y: -14, filled: true },
                      { x: 13, y: -3, filled: true },
                      { x: -13, y: -3, filled: true },
                      { x: -8, y: 12, filled: false },
                      { x: 8, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Terdapat $3$ titik hitam dan $2$ titik putih sehingga selisihnya $3 - 2 = 1$, berbeda dari keempat panel lainnya yang memiliki selisih $2$.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 60,
                    fill: 'none',
                    dots: [
                      { x: -10, y: 0, filled: true },
                      { x: 10, y: 0, filled: true },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Terdapat $2$ titik hitam dan $0$ titik putih ($2 - 0 = 2$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'circle',
                    x: 50,
                    y: 50,
                    size: 64,
                    fill: 'none',
                    dots: [
                      { x: -12, y: -8, filled: true },
                      { x: 12, y: -8, filled: true },
                      { x: -12, y: 10, filled: true },
                      { x: 12, y: 10, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Terdapat $3$ titik hitam dan $1$ titik putih ($3 - 1 = 2$).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'hexagon',
                    x: 50,
                    y: 50,
                    size: 64,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -10, filled: true },
                      { x: 0, y: -10, filled: true },
                      { x: 14, y: -10, filled: true },
                      { x: -14, y: 10, filled: true },
                      { x: 0, y: 10, filled: false },
                      { x: 14, y: 10, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Terdapat $4$ titik hitam dan $2$ titik putih ($4 - 2 = 2$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 45,
                    fill: 'none',
                    dots: [
                      { x: -14, y: -12, filled: true },
                      { x: 0, y: -12, filled: true },
                      { x: 14, y: -12, filled: true },
                      { x: -14, y: 0, filled: true },
                      { x: 14, y: 0, filled: true },
                      { x: -14, y: 12, filled: false },
                      { x: 0, y: 12, filled: false },
                      { x: 14, y: 12, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Terdapat $5$ titik hitam dan $3$ titik putih ($5 - 3 = 2$).',
        },
      ],
      correctAnswer: 'A',
      explanation: {
        fundamentalApproach:
          'Hitung selisih $n_{\\text{hitam}} - n_{\\text{putih}}$ pada tiap opsi:\n- A: $3 - 2 = 1$\n- B: $2 - 0 = 2$\n- C: $3 - 1 = 2$\n- D: $4 - 2 = 2$\n- E: $5 - 3 = 2$\nEmpat opsi memiliki invarian jumlah titik hitam **selalu lebih banyak $2$ buah** daripada titik putih (dan sekaligus berjumlah total genap), sedangkan pada Opsi A selisihnya hanya $1$.',
        fastTrick:
          'Cek selisih hitam minus putih (atau paritas total titik: B=2, C=4, D=6, E=8 semuanya genap, hanya A=5 ganjil!).',
        trapWarning:
          'Jangan terkecoh melihat jumlah titik hitam = 3 pada A dan C—selalu hitung pula jumlah titik putihnya.',
      },
    },
    {
      id: 'TIU-F02-HOTS-10',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Topologi Sudut Persegi (Diagonal Berseberangan vs Sisi Bersebelahan)',
      stem: 'Perhatikan letak dua titik (satu hitam dan satu putih) di sudut-sudut persegi pada tiap opsi. Manakah satu gambar yang berbeda?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 0,
                    fill: 'none',
                    dots: [
                      { x: -18, y: -18, filled: true },
                      { x: 18, y: 18, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam (kiri atas) dan titik putih (kanan bawah) berada pada sudut yang berseberangan diagonal.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 0,
                    fill: 'none',
                    dots: [
                      { x: 18, y: -18, filled: true },
                      { x: -18, y: 18, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam (kanan atas) dan titik putih (kiri bawah) berada pada sudut yang berseberangan diagonal.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 45,
                    fill: 'none',
                    dots: [
                      { x: -16, y: -16, filled: true },
                      { x: 16, y: 16, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Persegi miring $45^\\circ$; titik hitam (sudut atas) dan titik putih (sudut bawah) tetap berseberangan diagonal.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 62,
                    rotation: 0,
                    fill: 'none',
                    dots: [
                      { x: -18, y: -18, filled: true },
                      { x: 18, y: -18, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Titik hitam (kiri atas) dan titik putih (kanan atas) berada pada dua sudut yang BERSEBELAHAN pada satu sisi atas, bukan berseberangan diagonal.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  {
                    shape: 'square',
                    x: 50,
                    y: 50,
                    size: 56,
                    rotation: 45,
                    fill: 'none',
                    dots: [
                      { x: 16, y: -16, filled: true },
                      { x: -16, y: 16, filled: false },
                    ],
                  },
                ],
              },
            ],
          },
          optionAnalysis: 'Persegi miring $45^\\circ$; titik hitam (sudut kanan) dan titik putih (sudut kiri) tetap berseberangan diagonal.',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Pada sebuah persegi terdapat 4 sudut. Dua sudut dapat memiliki hubungan **berseberangan diagonal** (terpisah 2 sisi) atau **bersebelahan** (terhubung langsung oleh 1 sisi). Pada opsi A, B, C, dan E, titik hitam dan putih selalu menempati dua sudut yang berseberangan diagonal melewati pusat persegi. Hanya pada Opsi D kedua titik berada di sisi atas yang sama (bersebelahan).',
        fastTrick:
          'Tarik garis lurus menghubungkan titik hitam ke putih: pada A, B, C, E garisnya membelah titik pusat persegi; pada D garisnya mendatar di tepi atas.',
        trapWarning:
          'Opsi C dan E memutar persegi $45^\\circ$ sehingga tampak seperti belah ketupat—itu hanyalah pengecoh rotasi.',
      },
    },
    {
      id: 'TIU-F02-HOTS-11',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Momen Kopel Dua Panah (Putaran CW vs CCW)',
      stem: 'Amati arah aliran putaran yang dibentuk oleh pasangan dua panah pada setiap panel. Manakah satu gambar yang berbeda arah putarnya?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 30, y: 50, size: 36, rotation: 0, fill: 'none' },
                  { shape: 'arrow', x: 70, y: 50, size: 36, rotation: 180, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah kiri ke atas, panah kanan ke bawah: bersama-sama membentuk aliran putar searah jarum jam (CW).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 30, size: 36, rotation: 270, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 70, size: 36, rotation: 90, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Panah atas mengarah ke KIRI dan panah bawah mengarah ke KANAN, sehingga membentuk aliran putar BERLAWANAN arah jarum jam (CCW).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 36, y: 36, size: 36, rotation: 45, fill: 'none' },
                  { shape: 'arrow', x: 64, y: 64, size: 36, rotation: 225, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah kiri-atas ke kanan-atas ($45^\\circ$), panah kanan-bawah ke kiri-bawah ($225^\\circ$): membentuk aliran putar CW.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 64, y: 36, size: 36, rotation: 135, fill: 'none' },
                  { shape: 'arrow', x: 36, y: 64, size: 36, rotation: 315, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah kanan-atas ke kanan-bawah ($135^\\circ$), panah kiri-bawah ke kiri-atas ($315^\\circ$): membentuk aliran putar CW.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 30, size: 36, rotation: 90, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 70, size: 36, rotation: 270, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah atas ke kanan ($90^\\circ$), panah bawah ke kiri ($270^\\circ$): membentuk aliran putar CW.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Pasangan dua vektor berlawanan arah yang tidak segaris membentuk **momen kopel** dengan arah rotasi tetap (CW atau CCW) yang invarian terhadap rotasi 2D. Pada A, C, D, dan E, kedua panah berputar mengelilingi pusat panel **searah jarum jam (CW)**. Pada Opsi B (panah atas ke kiri, panah bawah ke kanan), kopel tersebut memutar pusat panel **berlawanan arah jarum jam (CCW)**.',
        fastTrick:
          'Bayangkan kedua panah sedang memutar roda kemudi di tengah kotak: A, C, D, E memutar setir ke kanan (CW), sedangkan B memutar setir ke kiri (CCW).',
        trapWarning:
          'Opsi B dan E sama-sama berpasangan secara horizontal (atas-bawah), sehingga Anda wajib memeriksa arah panahnya (jangan tertukar!).',
      },
    },
    {
      id: 'TIU-F02-HOTS-12',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Korelasi Paritas Sisi & Warna (Ganjil-Hitam vs Genap-Putih)',
      stem: 'Tentukan satu bangun yang melanggar aturan hubungan antara jumlah sisi dan warnanya:',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'triangle', x: 50, y: 50, size: 58, rotation: 0, fill: 'solid' }] }],
          },
          optionAnalysis: 'Segitiga ($3$ sisi = ganjil) berwarna hitam (`solid`) — sesuai aturan.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'square', x: 50, y: 50, size: 52, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Persegi ($4$ sisi = genap) berwarna putih (`none`) — sesuai aturan.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'diamond', x: 50, y: 50, size: 60, rotation: 0, fill: 'solid' }] }],
          },
          optionAnalysis: 'Benar (Anomali). Belah ketupat memiliki $4$ sisi (genap), seharusnya berwarna putih (`none`), tetapi di sini berwarna hitam (`solid`).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'pentagon', x: 50, y: 50, size: 58, rotation: 180, fill: 'solid' }] }],
          },
          optionAnalysis: 'Segilima ($5$ sisi = ganjil) berwarna hitam (`solid`) — sesuai aturan.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [{ elements: [{ shape: 'hexagon', x: 50, y: 50, size: 58, rotation: 0, fill: 'none' }] }],
          },
          optionAnalysis: 'Segienam ($6$ sisi = genap) berwarna putih (`none`) — sesuai aturan.',
        },
      ],
      correctAnswer: 'C',
      explanation: {
        fundamentalApproach:
          'Pada soal berkorelasi ganda (*dual-attribute*), satu parameter saja (jumlah sisi atau warna saja) tidak cukup memisahkan anomali: terdapat 3 bangun hitam (A, C, D) dan 2 bangun putih (B, E), serta 2 bangun ganjil dan 3 bangun genap. Hubungan yang dipenuhi 4 opsi adalah fungsi paritas: **sisi ganjil $\\to$ hitam (`solid`)** dan **sisi genap $\\to$ putih (`none`)**. Belah ketupat (C) bersisi $4$ (genap) tetapi berwarna hitam sehingga melanggar aturan.',
        fastTrick:
          'Pasangkan (Sisi, Warna): A(3, Hitam), B(4, Putih), C(4, Hitam!), D(5, Hitam), E(6, Putih). Terlihat C bertabrakan dengan B.',
        trapWarning:
          'Jangan langsung memilih B atau E hanya karena keduanya berwarna putih (minoritas 2 vs 3); soal HOTS sering mengunci aturan korelasi ganda.',
      },
    },
    {
      id: 'TIU-F02-HOTS-13',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Topologi Irisan Dua Bangun (Dalam Irisan vs Luar Irisan)',
      stem: 'Perhatikan posisi titik hitam kecil terhadap dua bangun yang saling berpotongan. Manakah satu panel yang berbeda?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 38, y: 50, size: 46, fill: 'none' },
                  { shape: 'square', x: 62, y: 50, size: 44, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam berada tepat di dalam daerah irisan lingkaran dan persegi.',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'diamond', x: 38, y: 50, size: 52, fill: 'none' },
                  { shape: 'circle', x: 62, y: 50, size: 46, fill: 'none' },
                  { shape: 'circle', x: 28, y: 50, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Titik hitam berada hanya di dalam belah ketupat (sebelah kiri), di LUAR daerah irisan dengan lingkaran.',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'circle', x: 50, y: 38, size: 46, fill: 'none' },
                  { shape: 'triangle', x: 50, y: 64, size: 52, fill: 'none' },
                  { shape: 'circle', x: 50, y: 52, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam berada tepat di dalam daerah irisan lingkaran dan segitiga.',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'square', x: 38, y: 38, size: 42, fill: 'none' },
                  { shape: 'square', x: 62, y: 62, size: 42, fill: 'none' },
                  { shape: 'circle', x: 50, y: 50, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam berada tepat di dalam daerah irisan kedua persegi.',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'hexagon', x: 50, y: 38, size: 46, fill: 'none' },
                  { shape: 'circle', x: 50, y: 62, size: 46, fill: 'none' },
                  { shape: 'circle', x: 50, y: 49, size: 8, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Titik hitam berada tepat di dalam daerah irisan segienam dan lingkaran.',
        },
      ],
      correctAnswer: 'B',
      explanation: {
        fundamentalApproach:
          'Dalam topologi diagram dua himpunan $A$ dan $B$, titik hitam pada A, C, D, dan E menempati wilayah irisan $A \\cap B$ (berada di dalam kedua bangun sekaligus). Pada Opsi B, titik hitam hanya menempati wilayah $A \\setminus B$ (di dalam belah ketupat saja, tidak masuk ke dalam lingkaran).',
        fastTrick:
          'Cek keanggotaan titik: di A, C, D, E titik dikurung oleh 2 garis bangun sekaligus; di B hanya dikurung oleh belah ketupat.',
        trapWarning:
          'Pada B, garis tepi kiri lingkaran melintas tepat di sebelah kanan titik, jangan sekilas mengira titik tersebut di tengah-tengah.',
      },
    },
    {
      id: 'TIU-F02-HOTS-14',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Orientasi Relatif Elemen Dalam terhadap Puncak Bangun Luar',
      stem: 'Perhatikan arah panah hitam di dalam segitiga putih pada tiap opsi. Manakah satu gambar yang berbeda?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 50, size: 74, rotation: 0, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 26, rotation: 0, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Segitiga menunjuk ke atas ($0^\\circ$) dan panah di dalamnya ikut menunjuk ke puncak segitiga ($0^\\circ$).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 50, size: 74, rotation: 90, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 26, rotation: 90, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Segitiga menunjuk ke kanan ($90^\\circ$) dan panah di dalamnya ikut menunjuk ke puncak segitiga ($90^\\circ$).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 50, size: 74, rotation: 180, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 26, rotation: 180, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Segitiga menunjuk ke bawah ($180^\\circ$) dan panah di dalamnya ikut menunjuk ke puncak segitiga ($180^\\circ$).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 50, size: 74, rotation: 270, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 26, rotation: 270, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Segitiga menunjuk ke kiri ($270^\\circ$) dan panah di dalamnya ikut menunjuk ke puncak segitiga ($270^\\circ$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'triangle', x: 50, y: 50, size: 74, rotation: 45, fill: 'none' },
                  { shape: 'arrow', x: 50, y: 50, size: 26, rotation: 225, fill: 'solid' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Puncak segitiga menunjuk kanan atas ($45^\\circ$), namun panah di dalamnya berbalik $180^\\circ$ menunjuk ke kiri bawah ($225^\\circ$, ke arah sisi alas).',
        },
      ],
      correctAnswer: 'E',
      explanation: {
        fundamentalApproach:
          'Bandingkan sudut orientasi segitiga luar ($\\theta_{\\triangle}$) dan panah dalam ($\\theta_{\\to}$). Pada opsi A, B, C, dan D berlaku $\\theta_{\\to} = \\theta_{\\triangle}$, artinya panah selalu menunjuk ke arah **titik sudut puncak utama** segitiga (yang berseberangan dengan sisi alas). Pada Opsi E, $\\theta_{\\triangle} = 45^\\circ$ sedangkan $\\theta_{\\to} = 225^\\circ = \\theta_{\\triangle} + 180^\\circ$, sehingga panah menunjuk tegak lurus ke arah sisi alas.',
        fastTrick:
          'Cek apakah ujung panah mengarah ke sudut lancip atau menabrak sisi datar: di A–D mengarah ke sudut, di E menabrak sisi datar.',
        trapWarning:
          'Jangan memilih C hanya karena segitiganya terbalik menghadap bawah; yang menentukan kesamaan adalah relasi panah terhadap segitiganya.',
      },
    },
    {
      id: 'TIU-F02-HOTS-15',
      moduleId: 'TIU-F02',
      category: 'TIU',
      tier: 'HOTS',
      subTopicTag: 'Relasi Sudut Orbit 3 Elemen (Depan–Samping Kanan–Belakang)',
      stem: 'Amati posisi persegi putih dan lingkaran putih yang mengorbit panah hitam di tengah. Manakah satu konfigurasi yang tidak dapat diperoleh melalui rotasi dari keempat konfigurasi lainnya?',
      options: [
        {
          key: 'A',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 50, size: 32, rotation: 0, fill: 'solid' },
                  { shape: 'square', x: 80, y: 50, size: 14, fill: 'none' },
                  { shape: 'circle', x: 50, y: 80, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Panah menghadap atas ($0^\\circ$); persegi berada di sisi KANAN panah ($90^\\circ$) dan lingkaran di BELAKANG ekor ($180^\\circ$).',
        },
        {
          key: 'B',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 50, size: 32, rotation: 90, fill: 'solid' },
                  { shape: 'square', x: 50, y: 80, size: 14, fill: 'none' },
                  { shape: 'circle', x: 20, y: 50, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $90^\\circ$ CW dari A: panah ke kanan ($90^\\circ$), persegi di sisi KANAN panah (bawah), lingkaran di BELAKANG ekor (kiri).',
        },
        {
          key: 'C',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 50, size: 32, rotation: 135, fill: 'solid' },
                  { shape: 'square', x: 29, y: 71, size: 14, fill: 'none' },
                  { shape: 'circle', x: 29, y: 29, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $135^\\circ$ CW dari A: panah ke kanan bawah ($135^\\circ$), persegi di sisi KANAN panah (kiri bawah), lingkaran di BELAKANG ekor (kiri atas).',
        },
        {
          key: 'D',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 50, size: 32, rotation: 225, fill: 'solid' },
                  { shape: 'square', x: 71, y: 71, size: 14, fill: 'none' },
                  { shape: 'circle', x: 71, y: 29, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Benar (Anomali). Panah ke kiri bawah ($225^\\circ$) dengan lingkaran tetap di belakang ekor ($45^\\circ$), namun persegi berada di sisi KIRI panah (kanan bawah $135^\\circ$), bukan di sisi kanan ($315^\\circ$).',
        },
        {
          key: 'E',
          text: '',
          figural: {
            kind: 'single',
            panels: [
              {
                elements: [
                  { shape: 'arrow', x: 50, y: 50, size: 32, rotation: 315, fill: 'solid' },
                  { shape: 'square', x: 71, y: 29, size: 14, fill: 'none' },
                  { shape: 'circle', x: 71, y: 71, size: 14, fill: 'none' },
                ],
              },
            ],
          },
          optionAnalysis: 'Rotasi $315^\\circ$ CW dari A: panah ke kiri atas ($315^\\circ$), persegi di sisi KANAN panah (kanan atas), lingkaran di BELAKANG ekor (kanan bawah).',
        },
      ],
      correctAnswer: 'D',
      explanation: {
        fundamentalApproach:
          'Uji posisi orbit relatif terhadap arah panah $\\theta$: pada opsi A, B, C, dan E, **lingkaran berada di belakang ekor** ($\\theta + 180^\\circ$) dan **persegi berada $90^\\circ$ di sisi kanan arah panah** ($\\theta + 90^\\circ$). Pada Opsi D ($\\theta = 225^\\circ$), lingkaran benar di $\\theta + 180^\\circ = 45^\\circ$, tetapi persegi berada di $135^\\circ = \\theta - 90^\\circ$ (**sisi kiri arah panah**), yang merupakan pencerminan terhadap sumbu panah.',
        fastTrick:
          'Dari A ($0^\\circ$): lingkaran di belakang ekor, persegi di kanan panah. Cek D ($225^\\circ$): menghadap ke kiri bawah, sisi kanan Anda seharusnya di kiri atas, tetapi persegi malah di kanan bawah!',
        trapWarning:
          'Opsi D dan E memiliki posisi koordinat persegi-lingkaran di sisi kanan layar yang identik, sehingga tanpa mengecek arah panah Anda bisa terjebak.',
      },
    },
  ],
  flashcards: [
    {
      id: 'FC-TIU-F02-01',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Apa prinsip matematis paling mendasar yang membedakan 4 gambar hasil rotasi dari 1 gambar hasil refleksi?',
      back: 'Rotasi 2D mempertahankan orientasi (determinan $+1$, kiralitas sama), sedangkan refleksi/pencerminan membalik orientasi kiri-kanan (determinan $-1$, kiralitas berlawanan).',
      memoryHook: 'Rotasi bisa diimpitkan dengan memutar kertas; refleksi hanya bisa diimpitkan dengan membalik kertas!',
    },
    {
      id: 'FC-TIU-F02-02',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Bagaimana cara kerja Teknik "Putar Kepala" pada soal Ketidaksamaan Gambar?',
      back: 'Tentukan satu vektor acuan (misal ekor $\\to$ ujung panah), bayangkan diri menghadap ke arah vektor tersebut, lalu cek apakah penanda berada di sisi kanan atau sisi kiri.',
      memoryHook: 'Kunci arah hadap dulu, baru cek kanan atau kiri!',
    },
    {
      id: 'FC-TIU-F02-03',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Mengapa sudut miring $45^\\circ, 135^\\circ, 225^\\circ$ sering menjadi jebakan pada soal Odd-One-Out?',
      back: 'Karena peserta cenderung mengira gambar yang posisinya miring adalah gambar berbeda, padahal rotasi miring tetap sah sedangkan gambar tegak justru bisa merupakan hasil refleksi.',
      memoryHook: 'Miring bukan berarti beda—cek kiralitasnya!',
    },
    {
      id: 'FC-TIU-F02-04',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Sebutkan urutan 3 langkah Protokol Pindai Cepat 15 Detik untuk soal Ketidaksamaan Gambar!',
      back: '1. Hitung kuantitatif (jumlah sisi, jumlah elemen, warna/arsir).\n2. Cek relasi internal (sudut antar-elemen, irisan, posisi sudut vs sisi).\n3. Uji kiralitas rotasi vs refleksi.',
      memoryHook: 'Hitung dulu $\\to$ Cek relasi $\\to$ Baru putar!',
    },
    {
      id: 'FC-TIU-F02-05',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Bagaimana cara menguji rotasi vs refleksi pada 3 elemen berbeda yang tersusun melingkar atau membentuk huruf L?',
      back: 'Lacak urutan siklis ketiganya (misal $P \\to Q \\to R$). Pada 4 gambar hasil rotasi, arah putaran siklus (CW atau CCW) selalu identik; pada gambar refleksi, arah siklusnya berbalik.',
      memoryHook: 'Rotasi menjaga arah jarum jam (CW tetap CW)!',
    },
    {
      id: 'FC-TIU-F02-06',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Apa yang dimaksud dengan "Momen Kopel" pada soal ketidaksamaan dua panah?',
      back: 'Dua panah sejajar yang mengarah berlawanan dan terpisah jarak membentuk aliran putar CW atau CCW terhadap pusat. Kopel CW tidak pernah bisa diputar menjadi kopel CCW.',
      memoryHook: 'Bayangkan memutar setir mobil: ke kanan (CW) atau ke kiri (CCW).',
    },
    {
      id: 'FC-TIU-F02-07',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Apa ciri khas soal ketidaksamaan bertipe "Korelasi Atribut Ganda"?',
      back: 'Tidak ada satu atribut tunggal yang memisahkan 4 vs 1 (misal jumlah hitam 3 vs 2, sisi ganjil 2 vs 3), melainkan kombinasi keduanya—misal sisi ganjil wajib hitam dan sisi genap wajib putih.',
      memoryHook: 'Kalau hitung satu ciri buntu, pasangkan dua ciri sekaligus!',
    },
    {
      id: 'FC-TIU-F02-08',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Pada poligon dengan jumlah sisi ganjil (segitiga, segilima), setiap titik sudut berhadapan langsung dengan apa?',
      back: 'Setiap titik sudut berhadapan langsung dengan bagian tengah sisi datar di seberangnya—berbeda dari poligon genap yang sudutnya berhadapan dengan sudut.',
      memoryHook: 'Poligon ganjil: Sudut $\\leftrightarrow$ Sisi Datar.',
    },
    {
      id: 'FC-TIU-F02-09',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Apa uji cepat membedakan dua titik yang berseberangan diagonal vs bersebelahan di sudut persegi?',
      back: 'Tarik garis lurus menghubungkan kedua titik: jika garis memotong titik tengah persegi maka berseberangan diagonal; jika sejajar tepi maka bersebelahan.',
      memoryHook: 'Lewat pusat = diagonal; lewat tepi = bersebelahan.',
    },
    {
      id: 'FC-TIU-F02-10',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Dalam soal topologi dua bangun yang bertumpukan, istilah himpunan apa yang sering diuji oleh sebuah titik kecil?',
      back: 'Irisan ($A \\cap B$, titik di dalam kedua bangun sekaligus) vs selisih ($A \\setminus B$, titik hanya di dalam salah satu bangun).',
      memoryHook: 'Cek apakah titik dikurung oleh 2 garis batas atau hanya 1!',
    },
    {
      id: 'FC-TIU-F02-11',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Apa dua invarian kuantitatif yang paling sering dipakai saat ke-5 gambar memiliki poligon berbeda?',
      back: '1. Kesamaan jumlah sisi dengan jumlah titik ($n_{\\text{sisi}} = n_{\\text{titik}}$).\n2. Selisih tetap jumlah sisi luar dan dalam ($n_{\\text{luar}} - n_{\\text{dalam}} = k$).',
      memoryHook: 'Beda poligon = ubah jadi angka sisi!',
    },
    {
      id: 'FC-TIU-F02-12',
      moduleId: 'TIU-F02',
      category: 'TIU',
      front: 'Jika sebuah panah berorientasi $\\theta = 180^\\circ$ (ke bawah) memiliki penanda di sebelah kanan arah hadapnya, di sisi mana penanda itu tampak pada layar?',
      back: 'Di sebelah KIRI layar, karena orientasi ke bawah membalik kanan-kiri relatif terhadap pembaca yang menghadap ke atas.',
      memoryHook: 'Hadap ke bawah = kanan panah ada di kiri layar!',
    },
  ],
};
