import { CategoryType, StudyModule } from '@/types/skd';
import { twk01Nasionalisme } from './twk/twk-01-nasionalisme';
import { twk02Integritas } from './twk/twk-02-integritas';
import { twk03BelaNegara } from './twk/twk-03-bela-negara';
import { twk04Pancasila } from './twk/twk-04-pancasila';
import { twk05Uud1945 } from './twk/twk-05-uud1945';
import { twk06NkriBhinneka } from './twk/twk-06-nkri-bhinneka';
import { twk07BahasaNegara } from './twk/twk-07-bahasa-negara';
import { twk08Sejarah } from './twk/twk-08-sejarah';
import { tiuV01Analogi } from './tiu/tiu-v01-analogi';
import { tiuV02Silogisme } from './tiu/tiu-v02-silogisme';
import { tiuV03Analitis } from './tiu/tiu-v03-analitis';
import { tiuN01Berhitung } from './tiu/tiu-n01-berhitung';
import { tiuN02Deret } from './tiu/tiu-n02-deret';
import { tiuN03PerbandinganXy } from './tiu/tiu-n03-perbandingan-xy';
import { tiuN04RasioPekerja } from './tiu/tiu-n04-rasio-pekerja';
import { tiuN05JarakKecepatan } from './tiu/tiu-n05-jarak-kecepatan';
import { tiuN06AritmetikaTabel } from './tiu/tiu-n06-aritmetika-tabel';
import { tiuN07StatistikaPerluang } from './tiu/tiu-n07-statistika-peluang';
import { tiuF01AnalogiGambar } from './tiu/tiu-f01-analogi-gambar';
import { tiuF02Ketidaksamaan } from './tiu/tiu-f02-ketidaksamaan';
import { tiuF03SerialMatriks } from './tiu/tiu-f03-serial-matriks';
import { tkp01Pelayanan } from './tkp/tkp-01-pelayanan';
import { tkp02JejaringKerja } from './tkp/tkp-02-jejaring-kerja';
import { tkp03SosialBudaya } from './tkp/tkp-03-sosial-budaya';
import { tkp04Tik } from './tkp/tkp-04-tik';
import { tkp05Profesionalisme } from './tkp/tkp-05-profesionalisme';
import { tkp06Antiradikalisme } from './tkp/tkp-06-antiradikalisme';

export interface CurriculumCatalogItem {
  id: string;
  category: CategoryType;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  filePath: string;
}

export const CURRICULUM_CATALOG: CurriculumCatalogItem[] = [
  // ==========================================
  // TWK — TES WAWASAN KEBANGSAAN (8 MODUL)
  // ==========================================
  {
    id: 'TWK-01',
    category: 'TWK',
    order: 1,
    title: 'Nasionalisme & Geopolitik',
    subtitle:
      'Konsep bangsa, Wawasan Nusantara, Ketahanan Nasional (Astagrata), AGHT, dan Politik Bebas Aktif.',
    estimatedMinutes: 60,
    filePath: 'src/data/twk/twk-01-nasionalisme.ts',
  },
  {
    id: 'TWK-02',
    category: 'TWK',
    order: 2,
    title: 'Integritas & Anti-Korupsi',
    subtitle:
      '9 nilai integritas KPK, perbedaan suap vs gratifikasi vs pemerasan, benturan kepentingan, dan BerAKHLAK.',
    estimatedMinutes: 55,
    filePath: 'src/data/twk/twk-02-integritas.ts',
  },
  {
    id: 'TWK-03',
    category: 'TWK',
    order: 3,
    title: 'Bela Negara & Sishankamrata',
    subtitle:
      'Pasal 27(3) & 30 UUD 1945, UU No. 23 Tahun 2019 (PSDN), 5 nilai bela negara, dan bela negara era digital.',
    estimatedMinutes: 50,
    filePath: 'src/data/twk/twk-03-bela-negara.ts',
  },
  {
    id: 'TWK-04',
    category: 'TWK',
    order: 4,
    title: 'Pilar Negara: Pancasila',
    subtitle:
      'Kronologi perumusan BPUPKI–PPKI, kedudukan & dimensi ideologi terbuka, serta 45 butir pengamalan sila 1–5.',
    estimatedMinutes: 65,
    filePath: 'src/data/twk/twk-04-pancasila.ts',
  },
  {
    id: 'TWK-05',
    category: 'TWK',
    order: 5,
    title: 'Pilar Negara: UUD 1945 & Ketatanegaraan',
    subtitle:
      'Makna Pembukaan, sejarah konstitusi, komparasi sebelum vs sesudah Amandemen I–IV, lembaga negara, dan HAM.',
    estimatedMinutes: 75,
    filePath: 'src/data/twk/twk-05-uud1945.ts',
  },
  {
    id: 'TWK-06',
    category: 'TWK',
    order: 6,
    title: 'Pilar Negara: NKRI & Bhinneka Tunggal Ika',
    subtitle:
      'Sistem presidensial, otonomi daerah, Deklarasi Djuanda & hukum laut UNCLOS, serta mitigasi konflik SARA.',
    estimatedMinutes: 60,
    filePath: 'src/data/twk/twk-06-nkri-bhinneka.ts',
  },
  {
    id: 'TWK-07',
    category: 'TWK',
    order: 7,
    title: 'Bahasa Negara & EYD V',
    subtitle:
      'Kedudukan Bahasa Indonesia, kaidah EYD Edisi V, kata baku, kalimat efektif, ide pokok paragraf, dan tata naskah.',
    estimatedMinutes: 60,
    filePath: 'src/data/twk/twk-07-bahasa-negara.ts',
  },
  {
    id: 'TWK-08',
    category: 'TWK',
    order: 8,
    title: 'Sejarah Perjuangan Bangsa',
    subtitle:
      'Politik Etis, Pergerakan Nasional, pendudukan Jepang, Proklamasi, diplomasi Linggarjati–KMB, hingga Reformasi.',
    estimatedMinutes: 70,
    filePath: 'src/data/twk/twk-08-sejarah.ts',
  },

  // ==========================================
  // TIU — TES INTELEGENSIA UMUM (13 MODUL)
  // ==========================================
  {
    id: 'TIU-V01',
    category: 'TIU',
    order: 9,
    title: 'Verbal: Analogi Kata & Kalimat Sejajar',
    subtitle:
      'Pemetaan relasi logis pasangan kata dan pola kalimat sejajar (sebab-akibat, syarat-hasil, alat-fungsi).',
    estimatedMinutes: 45,
    filePath: 'src/data/tiu/tiu-v01-analogi.ts',
  },
  {
    id: 'TIU-V02',
    category: 'TIU',
    order: 10,
    title: 'Verbal: Silogisme & Logika Proposisi',
    subtitle:
      'Implikasi, kontraposisi, hukum De Morgan, ingkaran kuantor (semua/sebagian), dan silogisme 3 premis.',
    estimatedMinutes: 55,
    filePath: 'src/data/tiu/tiu-v02-silogisme.ts',
  },
  {
    id: 'TIU-V03',
    category: 'TIU',
    order: 11,
    title: 'Verbal: Penalaran Analitis',
    subtitle:
      'Strategi matriks eliminasi untuk urutan posisi duduk sejajar/melingkar, jadwal, dan kombinasi syarat.',
    estimatedMinutes: 60,
    filePath: 'src/data/tiu/tiu-v03-analitis.ts',
  },
  {
    id: 'TIU-N01',
    category: 'TIU',
    order: 12,
    title: 'Numerik: Berhitung Cepat & Aljabar',
    subtitle:
      'Konversi pecahan istimewa, eksponen, bentuk akar, dan identitas aljabar untuk penyederhanaan tanpa hitung kasar.',
    estimatedMinutes: 55,
    filePath: 'src/data/tiu/tiu-n01-berhitung.ts',
  },
  {
    id: 'TIU-N02',
    category: 'TIU',
    order: 13,
    title: 'Numerik: Deret Angka & Deret Tabel',
    subtitle:
      'Pola 1–3 larik, Fibonacci, bertingkat, serta 3 model Deret Tabel terbaru (indeks melompat, kuadrat, matriks 3x3).',
    estimatedMinutes: 60,
    filePath: 'src/data/tiu/tiu-n02-deret.ts',
  },
  {
    id: 'TIU-N03',
    category: 'TIU',
    order: 14,
    title: 'Numerik: Perbandingan X vs Y & Kecukupan Data',
    subtitle:
      'Sifat pertidaksamaan, uji titik domain bilangan, serta format Kecukupan Data (Data Sufficiency) 2 pernyataan.',
    estimatedMinutes: 60,
    filePath: 'src/data/tiu/tiu-n03-perbandingan-xy.ts',
  },
  {
    id: 'TIU-N04',
    category: 'TIU',
    order: 15,
    title: 'Numerik: Perbandingan Senilai & Berbalik Nilai',
    subtitle:
      'Konsep laju kerja dan rumus universal Subjek-Waktu-Objek untuk proyek terhenti dan penambahan pekerja.',
    estimatedMinutes: 55,
    filePath: 'src/data/tiu/tiu-n04-rasio-pekerja.ts',
  },
  {
    id: 'TIU-N05',
    category: 'TIU',
    order: 16,
    title: 'Numerik: Jarak, Kecepatan & Waktu',
    subtitle:
      'Kinematika linear, berpapasan (waktu sama vs beda), susul-menyusul, dan kecepatan rata-rata harmonik.',
    estimatedMinutes: 55,
    filePath: 'src/data/tiu/tiu-n05-jarak-kecepatan.ts',
  },
  {
    id: 'TIU-N06',
    category: 'TIU',
    order: 17,
    title: 'Numerik: Aritmetika Sosial & Tabel Data',
    subtitle:
      'Untung-rugi, diskon bertingkat, bruto-netto-tara, bunga tunggal, dan interpretasi rasio tabel statistik.',
    estimatedMinutes: 55,
    filePath: 'src/data/tiu/tiu-n06-aritmetika-tabel.ts',
  },
  {
    id: 'TIU-N07',
    category: 'TIU',
    order: 18,
    title: 'Numerik: Statistika, Himpunan & Peluang',
    subtitle:
      'Rata-rata gabungan, diagram Venn 2–3 himpunan, kaidah pencacahan, permutasi, kombinasi, dan peluang.',
    estimatedMinutes: 60,
    filePath: 'src/data/tiu/tiu-n07-statistika-peluang.ts',
  },
  {
    id: 'TIU-F01',
    category: 'TIU',
    order: 19,
    title: 'Figural: Analogi Gambar (A : B = C : D)',
    subtitle:
      'Transformasi rotasi, refleksi, penambahan elemen, dan inversi arsiran menggunakan visual SVG parametrik.',
    estimatedMinutes: 45,
    filePath: 'src/data/tiu/tiu-f01-analogi-gambar.ts',
  },
  {
    id: 'TIU-F02',
    category: 'TIU',
    order: 20,
    title: 'Figural: Ketidaksamaan Gambar',
    subtitle:
      'Membedakan hasil rotasi murni terhadap pencerminan (refleksi) serta anomali jumlah sisi dan posisi titik.',
    estimatedMinutes: 45,
    filePath: 'src/data/tiu/tiu-f02-ketidaksamaan.ts',
  },
  {
    id: 'TIU-F03',
    category: 'TIU',
    order: 21,
    title: 'Figural: Serial & Matriks 3x3',
    subtitle:
      'Kelanjutan pola langkah bertahap dan operasi penggabungan/XOR gambar pada grid matriks 3x3.',
    estimatedMinutes: 50,
    filePath: 'src/data/tiu/tiu-f03-serial-matriks.ts',
  },

  // ==========================================
  // TKP — TES KARAKTERISTIK PRIBADI (6 MODUL)
  // ==========================================
  {
    id: 'TKP-01',
    category: 'TKP',
    order: 22,
    title: 'Pelayanan Publik',
    subtitle:
      'Kalibrasi skor 1–5 untuk dilema kecepatan layanan, keadilan tanpa diskriminasi, dan kepatuhan SOP.',
    estimatedMinutes: 45,
    filePath: 'src/data/tkp/tkp-01-pelayanan.ts',
  },
  {
    id: 'TKP-02',
    category: 'TKP',
    order: 23,
    title: 'Jejaring Kerja & Kolaborasi',
    subtitle:
      'Sinergi lintas unit, komunikasi efektif, keterbukaan terhadap kritik, dan mendahulukan tujuan tim.',
    estimatedMinutes: 45,
    filePath: 'src/data/tkp/tkp-02-jejaring-kerja.ts',
  },
  {
    id: 'TKP-03',
    category: 'TKP',
    order: 24,
    title: 'Sosial Budaya & Keberagaman',
    subtitle:
      'Adaptasi lingkungan baru, penghormatan adat/agama, inklusivitas, dan penyelesaian gesekan kultural.',
    estimatedMinutes: 45,
    filePath: 'src/data/tkp/tkp-03-sosial-budaya.ts',
  },
  {
    id: 'TKP-04',
    category: 'TKP',
    order: 25,
    title: 'Teknologi Informasi & Komunikasi (TIK)',
    subtitle:
      'Digitalisasi birokrasi, efisiensi kerja berbasis sistem, pendampingan rekan gagap teknologi, dan keamanan data.',
    estimatedMinutes: 45,
    filePath: 'src/data/tkp/tkp-04-tik.ts',
  },
  {
    id: 'TKP-05',
    category: 'TKP',
    order: 26,
    title: 'Profesionalisme & Integritas Kerja',
    subtitle:
      'Fokus pada tanggung jawab utama di bawah tekanan, menolak gratifikasi/intervensi, dan pengembangan diri.',
    estimatedMinutes: 45,
    filePath: 'src/data/tkp/tkp-05-profesionalisme.ts',
  },
  {
    id: 'TKP-06',
    category: 'TKP',
    order: 27,
    title: 'Anti Radikalisme',
    subtitle:
      'Deteksi dini paham intoleran/ekstremis, verifikasi informasi provokatif, dan pelaporan sesuai prosedur.',
    estimatedMinutes: 45,
    filePath: 'src/data/tkp/tkp-06-antiradikalisme.ts',
  },
];

export const ALL_MODULES: StudyModule[] = [
  twk01Nasionalisme,
  twk02Integritas,
  twk03BelaNegara,
  twk04Pancasila,
  twk05Uud1945,
  twk06NkriBhinneka,
  twk07BahasaNegara,
  twk08Sejarah,
  tiuV01Analogi,
  tiuV02Silogisme,
  tiuV03Analitis,
  tiuN01Berhitung,
  tiuN02Deret,
  tiuN03PerbandinganXy,
  tiuN04RasioPekerja,
  tiuN05JarakKecepatan,
  tiuN06AritmetikaTabel,
  tiuN07StatistikaPerluang,
  tiuF01AnalogiGambar,
  tiuF02Ketidaksamaan,
  tiuF03SerialMatriks,
  tkp01Pelayanan,
  tkp02JejaringKerja,
  tkp03SosialBudaya,
  tkp04Tik,
  tkp05Profesionalisme,
  tkp06Antiradikalisme,
];

export function getModuleById(id: string): StudyModule | undefined {
  return ALL_MODULES.find((m) => m.id.toUpperCase() === id.toUpperCase());
}

import { WORKED_EXAMPLES } from "./worked-examples";
ALL_MODULES.forEach((m) => { const map = WORKED_EXAMPLES[m.id]; if (map) m.blueprint.forEach((sec, i) => { if (map[i]) (sec as any).workedExamples = map[i]; }); });

import { HOTS_OVERRIDES } from "./hots-overrides";
ALL_MODULES.forEach((m) => { if (HOTS_OVERRIDES[m.id]?.length) { m.hotsQuestions = HOTS_OVERRIDES[m.id]; } });
