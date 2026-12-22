import type {
  QuizAnswerRecord,
  QuizCategoryId,
  QuizCategoryStat,
  QuizDifficulty,
  QuizMode,
  QuizProgressState,
} from '../types/quiz';
import {QUIZ_CATEGORY_ORDER} from './quizBank';

export const QUIZ_PROGRESS_STORAGE_KEY = 'noor_quiz_progress_v1';
const MAX_RECENT_IDS = 180;
const MAX_ANSWERED_IDS = 5000;
const MAX_INCORRECT_IDS = 250;
const MAX_HISTORY_RUNS = 50;

export function getTodayDateKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function emptyCategoryStats(): Record<QuizCategoryId, QuizCategoryStat> {
  const stats = {} as Record<QuizCategoryId, QuizCategoryStat>;
  for (const cat of QUIZ_CATEGORY_ORDER) {
    stats[cat] = {attempted: 0, correct: 0, incorrect: 0};
  }
  return stats;
}

export function createEmptyQuizProgress(): QuizProgressState {
  return {
    answeredIds: [],
    recentIds: [],
    incorrectIds: [],
    categoryStats: emptyCategoryStats(),
    history: [],
    totalQuizzes: 0,
    totalCorrect: 0,
    totalIncorrect: 0,
    bestAccuracy: 0,
    dailyRecords: {},
    dailyStreak: 0,
  };
}

export function loadQuizProgress(): QuizProgressState {
  try {
    const raw = localStorage.getItem(QUIZ_PROGRESS_STORAGE_KEY);
    if (!raw) return createEmptyQuizProgress();
    const parsed = JSON.parse(raw) as Partial<QuizProgressState>;
    const baseStats = emptyCategoryStats();
    if (parsed.categoryStats && typeof parsed.categoryStats === 'object') {
      for (const cat of QUIZ_CATEGORY_ORDER) {
        const s = parsed.categoryStats[cat];
        if (s && typeof s === 'object') {
          baseStats[cat] = {
            attempted: Number(s.attempted) || 0,
            correct: Number(s.correct) || 0,
            incorrect: Number(s.incorrect) || 0,
          };
        }
      }
    }
    return {
      answeredIds: Array.isArray(parsed.answeredIds) ? parsed.answeredIds.slice(-MAX_ANSWERED_IDS) : [],
      recentIds: Array.isArray(parsed.recentIds) ? parsed.recentIds.slice(-MAX_RECENT_IDS) : [],
      incorrectIds: Array.isArray(parsed.incorrectIds) ? parsed.incorrectIds.slice(-MAX_INCORRECT_IDS) : [],
      categoryStats: baseStats,
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, MAX_HISTORY_RUNS) : [],
      totalQuizzes: Number(parsed.totalQuizzes) || 0,
      totalCorrect: Number(parsed.totalCorrect) || 0,
      totalIncorrect: Number(parsed.totalIncorrect) || 0,
      bestAccuracy: Number(parsed.bestAccuracy) || 0,
      dailyRecords: parsed.dailyRecords && typeof parsed.dailyRecords === 'object' ? parsed.dailyRecords : {},
      dailyStreak: Number(parsed.dailyStreak) || 0,
    };
  } catch {
    return createEmptyQuizProgress();
  }
}

export function saveQuizProgress(state: QuizProgressState): void {
  try {
    localStorage.setItem(QUIZ_PROGRESS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded
  }
}

function computeDailyStreak(records: Record<string, {completed: boolean}>, todayKey: string): number {
  let streak = 0;
  const cursor = new Date(`${todayKey}T12:00:00`);
  for (let i = 0; i < 365; i += 1) {
    const k = getTodayDateKey(cursor);
    if (records[k]?.completed) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0) {
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function recordCompletedQuiz(
  prev: QuizProgressState,
  params: {
    mode: QuizMode;
    categoryFilter: QuizCategoryId | 'all';
    difficultyFilter: QuizDifficulty | 'all';
    answers: QuizAnswerRecord[];
    durationSec: number;
  }
): QuizProgressState {
  const {mode, categoryFilter, difficultyFilter, answers, durationSec} = params;
  if (answers.length === 0) return prev;

  const answeredSet = new Set(prev.answeredIds);
  const recentList = [...prev.recentIds];
  const incorrectSet = new Set(prev.incorrectIds);
  const categoryStats: Record<QuizCategoryId, QuizCategoryStat> = {...prev.categoryStats};

  let correct = 0;
  let incorrect = 0;

  for (const a of answers) {
    answeredSet.add(a.questionId);
    const existingIdx = recentList.indexOf(a.questionId);
    if (existingIdx !== -1) recentList.splice(existingIdx, 1);
    recentList.push(a.questionId);

    const catPrev = categoryStats[a.category] ?? {attempted: 0, correct: 0, incorrect: 0};
    if (a.isCorrect) {
      correct += 1;
      incorrectSet.delete(a.questionId);
      categoryStats[a.category] = {
        attempted: catPrev.attempted + 1,
        correct: catPrev.correct + 1,
        incorrect: catPrev.incorrect,
      };
    } else {
      incorrect += 1;
      incorrectSet.add(a.questionId);
      categoryStats[a.category] = {
        attempted: catPrev.attempted + 1,
        correct: catPrev.correct,
        incorrect: catPrev.incorrect + 1,
      };
    }
  }

  const total = answers.length;
  const accuracy = Math.round((correct / total) * 100);
  const todayKey = getTodayDateKey();

  const dailyRecords = {...prev.dailyRecords};
  if (mode === 'daily') {
    dailyRecords[todayKey] = {
      dateKey: todayKey,
      completed: true,
      score: Math.max(correct, dailyRecords[todayKey]?.score ?? 0),
      total,
    };
  }

  const newRun = {
    id: `quiz_${Date.now()}`,
    mode,
    categoryFilter,
    difficultyFilter,
    total,
    correct,
    incorrect,
    accuracy,
    completedAt: new Date().toISOString(),
    durationSec: Math.max(1, Math.round(durationSec)),
  };

  return {
    answeredIds: Array.from(answeredSet).slice(-MAX_ANSWERED_IDS),
    recentIds: recentList.slice(-MAX_RECENT_IDS),
    incorrectIds: Array.from(incorrectSet).slice(-MAX_INCORRECT_IDS),
    categoryStats,
    history: [newRun, ...prev.history].slice(0, MAX_HISTORY_RUNS),
    totalQuizzes: prev.totalQuizzes + 1,
    totalCorrect: prev.totalCorrect + correct,
    totalIncorrect: prev.totalIncorrect + incorrect,
    bestAccuracy: Math.max(prev.bestAccuracy, accuracy),
    dailyRecords,
    dailyStreak: computeDailyStreak(dailyRecords, todayKey),
  };
}
