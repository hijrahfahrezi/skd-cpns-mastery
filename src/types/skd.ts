export type CategoryType = 'TWK' | 'TIU' | 'TKP';

export type QuestionTier = 'MICRO_DRILL' | 'HOTS' | 'SIMULATOR';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

// ==========================================
// 1. PARAMETRIC SVG ENGINE (FIGURAL & DIAGRAM)
// ==========================================
export type FiguralShapeType =
  | 'triangle'
  | 'square'
  | 'pentagon'
  | 'hexagon'
  | 'circle'
  | 'diamond'
  | 'arrow'
  | 'cross'
  | 'star';

export interface FiguralElement {
  shape: FiguralShapeType;
  x: number; // 0 - 100 (viewBox 100x100)
  y: number; // 0 - 100
  size: number; // radius atau panjang sisi (mis. 15 - 40)
  rotation?: number; // derajat (0, 45, 90, 135, 180, 270)
  flipX?: boolean;
  flipY?: boolean;
  fill?: 'solid' | 'none' | 'striped' | 'gray';
  strokeWidth?: number;
  dots?: { x: number; y: number; filled: boolean }[];
}

export interface FiguralGraphic {
  kind: 'single' | 'sequence' | 'analogy' | 'matrix3x3';
  panels: {
    label?: string; // mis. "A", "B", "?", "1"
    isQuestionMark?: boolean;
    elements: FiguralElement[];
  }[];
}

// ==========================================
// 2. CONCEPT BLUEPRINT (MATERI VISUAL)
// ==========================================
export interface BlueprintWorkedExample {
  pattern?: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export type BlueprintSection = (
  | {
      type: 'summary';
      title: string;
      content: string; // Mendukung inline LaTeX $...$
      keyPoints: string[];
    }
  | {
      type: 'comparison_table';
      title: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'timeline';
      title: string;
      events: {
        date: string;
        title: string;
        significance: string;
      }[];
    }
  | {
      type: 'formula_derivation';
      title: string;
      fundamentalConcept: string; // Penurunan konsep dari nol (LaTeX)
      fastTrick: string; // Rumus cepat / pola pintas (LaTeX)
      commonTrap: string; // Jebakan yang sering mengecoh peserta
    }
) & {
  workedExamples?: BlueprintWorkedExample[];
};

// ==========================================
// 3. STRUKTUR SOAL (TWK, TIU, TKP)
// ==========================================
export interface QuestionOption {
  key: OptionKey;
  text: string;
  figural?: FiguralGraphic; // Untuk opsi jawaban bergambar (TIU Figural)
  tkpScore?: 1 | 2 | 3 | 4 | 5; // Wajib diisi untuk kategori TKP
  optionAnalysis?: string; // Penjelasan kenapa opsi ini benar/salah/bernilai X
}

export interface Question {
  id: string; // Format: "TWK-04-MD-01" atau "TIU-N02-HOTS-05"
  moduleId: string;
  category: CategoryType;
  tier: QuestionTier;
  subTopicTag: string; // Label arketipe pola (mis. "Deret Tabel Indeks Melompat")
  stem: string; // Teks soal (mendukung LaTeX)
  tableData?: {
    headers: string[];
    rows: string[][];
  }; // Untuk Deret Angka Tabel & Analisis Data TIU
  figural?: FiguralGraphic; // Untuk stimulus soal Figural TIU
  options: QuestionOption[];
  correctAnswer?: OptionKey; // Wajib untuk TWK & TIU
  explanation: {
    fundamentalApproach: string; // Pembahasan utama / dasar hukum / konsep matematis
    fastTrick?: string; // Khusus TIU: cara cepat setelah paham konsep dasar
    trapWarning?: string; // Peringatan jebakan soal HOTS
  };
}

// ==========================================
// 4. FLASHCARD (SPACED REPETITION)
// ==========================================
export interface Flashcard {
  id: string; // Format: "FC-TWK-04-01"
  moduleId: string;
  category: CategoryType;
  front: string; // Pertanyaan / Pasal / Rumus
  back: string; // Jawaban ringkas & tajam
  memoryHook?: string; // Jembatan keledai / kata kunci hafalan
}

// ==========================================
// 5. MODUL KURIKULUM UTUH
// ==========================================
export interface StudyModule {
  id: string; // Contoh: "TWK-01", "TIU-N02", "TKP-01"
  category: CategoryType;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  blueprint: BlueprintSection[];
  microDrills: Question[]; // Target: 5 soal dasar
  hotsQuestions: Question[]; // Target: 15 soal HOTS terkurasi
  flashcards: Flashcard[]; // Target: 12 kartu hafalan
}
