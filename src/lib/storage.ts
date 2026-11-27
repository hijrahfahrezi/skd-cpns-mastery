import { CardReviewState } from './sm2';

export interface SimulatorAttempt {
  id: string;
  date: string;
  twkScore: number;
  tiuScore: number;
  tkpScore: number;
  totalScore: number;
  passedAllThresholds: boolean;
  durationSeconds: number;
}

export interface UserProgress {
  completedBlueprints: string[]; // array of moduleId
  answeredQuestions: Record<
    string,
    {
      selectedOption: string;
      isOptimal: boolean; // Benar (TWK/TIU) atau Skor 5 (TKP)
      timestamp: string;
    }
  >;
  flashcardStates: Record<string, CardReviewState>;
  simulatorHistory: SimulatorAttempt[];
  studyDates: string[]; // YYYY-MM-DD untuk menghitung streak harian
}

const STORAGE_KEY = 'skd_cpns_2027_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedBlueprints: [],
  answeredQuestions: {},
  flashcardStates: {},
  simulatorHistory: [],
  studyDates: [],
};

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  const today = new Date().toISOString().split('T')[0];
  const updatedDates = progress.studyDates.includes(today)
    ? progress.studyDates
    : [...progress.studyDates, today];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ ...progress, studyDates: updatedDates })
  );
}

export function exportProgressJson(): string {
  return JSON.stringify(loadProgress(), null, 2);
}

export function importProgressJson(jsonString: string): boolean {
  try {
    const parsed = JSON.parse(jsonString) as UserProgress;
    if (typeof parsed.answeredQuestions !== 'object') return false;
    saveProgress(parsed);
    return true;
  } catch {
    return false;
  }
}
