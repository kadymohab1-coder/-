export type QuizCategoryId =
  | 'quran'
  | 'prophets'
  | 'seerah'
  | 'sahaba'
  | 'hadith'
  | 'fiqh'
  | 'ramadan'
  | 'quran_stories'
  | 'history'
  | 'general';

export type QuizDifficulty = 'easy' | 'medium' | 'hard';

export interface QuizQuestion {
  id: string;
  category: QuizCategoryId;
  difficulty: QuizDifficulty;
  question: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  reference: string;
}

export interface QuizCategoryMeta {
  id: QuizCategoryId;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  file: string;
  count: number;
  difficultyCounts: Record<QuizDifficulty, number>;
}

export interface QuizBankManifest {
  schemaVersion: number;
  bankVersion: string;
  updatedAt: string;
  totalQuestions: number;
  categories: QuizCategoryMeta[];
}

export interface QuizBankOverlay {
  added: QuizQuestion[];
  edited: Record<string, QuizQuestion>;
  deletedIds: string[];
}

export type QuizMode = 'standard' | 'daily' | 'review_wrong';

export interface QuizAnswerRecord {
  questionId: string;
  category: QuizCategoryId;
  difficulty: QuizDifficulty;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
}

export interface QuizCompletedRun {
  id: string;
  mode: QuizMode;
  categoryFilter: QuizCategoryId | 'all';
  difficultyFilter: QuizDifficulty | 'all';
  total: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  completedAt: string;
  durationSec: number;
}

export interface QuizCategoryStat {
  attempted: number;
  correct: number;
  incorrect: number;
}

export interface QuizDailyRecord {
  dateKey: string;
  completed: boolean;
  score: number;
  total: number;
}

export interface QuizProgressState {
  answeredIds: string[];
  recentIds: string[];
  incorrectIds: string[];
  categoryStats: Record<QuizCategoryId, QuizCategoryStat>;
  history: QuizCompletedRun[];
  totalQuizzes: number;
  totalCorrect: number;
  totalIncorrect: number;
  bestAccuracy: number;
  dailyRecords: Record<string, QuizDailyRecord>;
  dailyStreak: number;
}
