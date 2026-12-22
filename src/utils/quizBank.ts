import type {
  QuizBankManifest,
  QuizBankOverlay,
  QuizCategoryId,
  QuizCategoryMeta,
  QuizDifficulty,
  QuizQuestion,
} from '../types/quiz';

export const QUIZ_BANK_BASE_URL = '/quiz-bank';
export const QUIZ_OVERLAY_STORAGE_KEY = 'noor_quiz_bank_overlay_v1';

export const QUIZ_DIFFICULTY_LABELS: Record<QuizDifficulty, string> = {
  easy: 'سهل',
  medium: 'متوسط',
  hard: 'صعب',
};

export const QUIZ_LENGTH_OPTIONS = [10, 20, 30, 50] as const;

export const QUIZ_CATEGORY_ORDER: QuizCategoryId[] = [
  'quran',
  'prophets',
  'seerah',
  'sahaba',
  'hadith',
  'fiqh',
  'ramadan',
  'quran_stories',
  'history',
  'general',
];

const categoryCache = new Map<QuizCategoryId, QuizQuestion[]>();
let manifestCache: QuizBankManifest | null = null;

export function emptyOverlay(): QuizBankOverlay {
  return {added: [], edited: {}, deletedIds: []};
}

export function loadQuizOverlay(): QuizBankOverlay {
  try {
    const raw = localStorage.getItem(QUIZ_OVERLAY_STORAGE_KEY);
    if (!raw) return emptyOverlay();
    const parsed = JSON.parse(raw) as Partial<QuizBankOverlay>;
    return {
      added: Array.isArray(parsed.added) ? parsed.added : [],
      edited: parsed.edited && typeof parsed.edited === 'object' ? parsed.edited : {},
      deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
    };
  } catch {
    return emptyOverlay();
  }
}

export function saveQuizOverlay(overlay: QuizBankOverlay): void {
  try {
    localStorage.setItem(QUIZ_OVERLAY_STORAGE_KEY, JSON.stringify(overlay));
  } catch {
    // Storage quota exceeded
  }
}

export function applyOverlay(questions: QuizQuestion[], overlay: QuizBankOverlay): QuizQuestion[] {
  const deleted = new Set(overlay.deletedIds);
  const out: QuizQuestion[] = [];
  for (const q of questions) {
    if (deleted.has(q.id)) continue;
    out.push(overlay.edited[q.id] ?? q);
  }
  return out;
}

export function mergeCategoryWithOverlay(
  categoryId: QuizCategoryId | 'all',
  baseQuestions: QuizQuestion[],
  overlay: QuizBankOverlay
): QuizQuestion[] {
  const merged = applyOverlay(baseQuestions, overlay);
  const addedForCat =
    categoryId === 'all'
      ? overlay.added
      : overlay.added.filter((q) => q.category === categoryId);
  const deleted = new Set(overlay.deletedIds);
  for (const q of addedForCat) {
    if (deleted.has(q.id)) continue;
    if (!merged.some((existing) => existing.id === q.id)) {
      merged.push(overlay.edited[q.id] ?? q);
    }
  }
  return merged;
}

export async function fetchQuizManifest(forceRefresh = false): Promise<QuizBankManifest> {
  if (manifestCache && !forceRefresh) return manifestCache;
  const res = await fetch(`${QUIZ_BANK_BASE_URL}/manifest.json`, {
    cache: forceRefresh ? 'no-cache' : 'default',
  });
  if (!res.ok) throw new Error('تعذّر تحميل فهرس بنك الأسئلة');
  const data = (await res.json()) as QuizBankManifest;
  manifestCache = data;
  return data;
}

export async function fetchCategoryQuestions(
  categoryMeta: QuizCategoryMeta,
  forceRefresh = false
): Promise<QuizQuestion[]> {
  if (categoryCache.has(categoryMeta.id) && !forceRefresh) {
    return categoryCache.get(categoryMeta.id)!;
  }
  const url = `${QUIZ_BANK_BASE_URL}/${categoryMeta.file.replace(/^\/+/, '')}`;
  const res = await fetch(url, {
    cache: forceRefresh ? 'no-cache' : 'default',
  });
  if (!res.ok) throw new Error(`تعذّر تحميل أسئلة تصنيف: ${categoryMeta.nameAr}`);
  const data = (await res.json()) as QuizQuestion[];
  if (!Array.isArray(data)) throw new Error('بنية ملف الأسئلة غير صالحة');
  categoryCache.set(categoryMeta.id, data);
  return data;
}

export function clearQuizBankCache(): void {
  manifestCache = null;
  categoryCache.clear();
}

export function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Deterministic PRNG (mulberry32) used for the Daily Challenge */
function createSeededRng(seedStr: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Efficient random selection with repetition prevention:
 * 1. Filters by difficulty
 * 2. Prioritizes completely unseen questions
 * 3. Then answered-long-ago (not in recentIds)
 * 4. Only falls back to recentIds if the filtered pool is smaller than desired count
 */
export function selectQuizQuestions(params: {
  pool: QuizQuestion[];
  count: number;
  difficulty: QuizDifficulty | 'all';
  answeredIds: string[];
  recentIds: string[];
  seed?: string;
}): QuizQuestion[] {
  const {pool, count, difficulty, answeredIds, recentIds, seed} = params;
  const rng = seed ? createSeededRng(seed) : Math.random;
  const filtered = difficulty === 'all' ? pool : pool.filter((q) => q.difficulty === difficulty);
  if (filtered.length === 0) return [];

  const answeredSet = new Set(answeredIds);
  const recentSet = new Set(recentIds);

  const unseen = shuffleArray(
    filtered.filter((q) => !answeredSet.has(q.id)),
    rng
  );
  const olderSeen = shuffleArray(
    filtered.filter((q) => answeredSet.has(q.id) && !recentSet.has(q.id)),
    rng
  );
  const recent = shuffleArray(
    filtered.filter((q) => recentSet.has(q.id)),
    rng
  );

  const ordered = [...unseen, ...olderSeen, ...recent];
  return ordered.slice(0, Math.min(count, ordered.length));
}

/**
 * Loads ONLY the needed category files to build a quiz session cleanly.
 * For "all" categories, it pulls proportionally across categories without forcing
 * all categories to stay permanently expanded in memory.
 */
export async function loadSessionQuestions(params: {
  manifest: QuizBankManifest;
  overlay: QuizBankOverlay;
  category: QuizCategoryId | 'all';
  difficulty: QuizDifficulty | 'all';
  count: number;
  answeredIds: string[];
  recentIds: string[];
  seed?: string;
}): Promise<QuizQuestion[]> {
  const {manifest, overlay, category, difficulty, count, answeredIds, recentIds, seed} = params;

  if (category !== 'all') {
    const meta = manifest.categories.find((c) => c.id === category);
    if (!meta) return [];
    const base = await fetchCategoryQuestions(meta);
    const pool = mergeCategoryWithOverlay(category, base, overlay);
    return selectQuizQuestions({pool, count, difficulty, answeredIds, recentIds, seed});
  }

  const rng = seed ? createSeededRng(seed) : Math.random;
  const categories = shuffleArray(manifest.categories, rng);
  const picked: QuizQuestion[] = [];
  const usedIds = new Set<string>();
  const perCategoryTarget = Math.max(1, Math.ceil(count / categories.length));

  // First pass: fetch only categories needed, pick fair slice from each
  for (const meta of categories) {
    const base = await fetchCategoryQuestions(meta);
    const pool = mergeCategoryWithOverlay(meta.id, base, overlay);
    const slice = selectQuizQuestions({
      pool,
      count: perCategoryTarget,
      difficulty,
      answeredIds,
      recentIds,
      seed: seed ? `${seed}:${meta.id}` : undefined,
    });
    for (const q of slice) {
      if (!usedIds.has(q.id)) {
        usedIds.add(q.id);
        picked.push(q);
      }
    }
  }

  // If still short due to difficulty filtering, fill from remaining cached categories
  if (picked.length < count) {
    const remaining: QuizQuestion[] = [];
    for (const meta of categories) {
      const base = categoryCache.get(meta.id) ?? [];
      const pool = mergeCategoryWithOverlay(meta.id, base, overlay);
      for (const q of pool) {
        if (!usedIds.has(q.id) && (difficulty === 'all' || q.difficulty === difficulty)) {
          remaining.push(q);
        }
      }
    }
    const extra = selectQuizQuestions({
      pool: remaining,
      count: count - picked.length,
      difficulty: 'all',
      answeredIds,
      recentIds,
      seed: seed ? `${seed}:extra` : undefined,
    });
    picked.push(...extra);
  }

  return shuffleArray(picked, rng).slice(0, Math.min(count, picked.length));
}

export async function loadQuestionsByIds(params: {
  manifest: QuizBankManifest;
  overlay: QuizBankOverlay;
  ids: string[];
  maxCount?: number;
}): Promise<QuizQuestion[]> {
  const {manifest, overlay, ids, maxCount = 50} = params;
  const targetIds = new Set(ids.slice(0, maxCount));
  if (targetIds.size === 0) return [];

  const found: QuizQuestion[] = [];
  const seen = new Set<string>();

  // First check overlay added questions
  for (const q of overlay.added) {
    if (targetIds.has(q.id) && !seen.has(q.id)) {
      seen.add(q.id);
      found.push(overlay.edited[q.id] ?? q);
    }
  }

  if (found.length >= targetIds.size) return found;

  // Infer category prefix from id convention "<cat>_0001" to load only needed files
  const neededCategories = new Set<QuizCategoryId>();
  for (const id of targetIds) {
    if (seen.has(id)) continue;
    const matched = manifest.categories.find((c) => id.startsWith(`${c.id}_`));
    if (matched) neededCategories.add(matched.id);
    else {
      for (const c of manifest.categories) neededCategories.add(c.id);
    }
  }

  for (const catId of neededCategories) {
    const meta = manifest.categories.find((c) => c.id === catId);
    if (!meta) continue;
    const base = await fetchCategoryQuestions(meta);
    const merged = mergeCategoryWithOverlay(catId, base, overlay);
    for (const q of merged) {
      if (targetIds.has(q.id) && !seen.has(q.id)) {
        seen.add(q.id);
        found.push(q);
      }
    }
    if (found.length >= targetIds.size) break;
  }

  return found;
}

export function validateQuizQuestion(q: unknown): {valid: boolean; error?: string} {
  if (!q || typeof q !== 'object') return {valid: false, error: 'صيغة السؤال غير صالحة'};
  const item = q as Partial<QuizQuestion>;
  if (!item.question || typeof item.question !== 'string' || item.question.trim().length < 8) {
    return {valid: false, error: 'نص السؤال قصير جداً أو فارغ'};
  }
  if (!item.category || !QUIZ_CATEGORY_ORDER.includes(item.category)) {
    return {valid: false, error: 'التصنيف غير صالح'};
  }
  if (!item.difficulty || !['easy', 'medium', 'hard'].includes(item.difficulty)) {
    return {valid: false, error: 'مستوى الصعوبة غير صالح'};
  }
  if (!Array.isArray(item.choices) || item.choices.length !== 4) {
    return {valid: false, error: 'يجب إدخال 4 خيارات بالضبط'};
  }
  const normalizedChoices = item.choices.map((c) => String(c ?? '').trim());
  if (normalizedChoices.some((c) => c.length === 0)) {
    return {valid: false, error: 'لا يمكن ترك أحد الخيارات فارغاً'};
  }
  if (new Set(normalizedChoices).size !== 4) {
    return {valid: false, error: 'يجب أن تكون الخيارات الأربعة مختلفة'};
  }
  if (
    typeof item.correctIndex !== 'number' ||
    ![0, 1, 2, 3].includes(item.correctIndex)
  ) {
    return {valid: false, error: 'يجب تحديد إجابة صحيحة واحدة (1–4)'};
  }
  if (!item.explanation || typeof item.explanation !== 'string' || item.explanation.trim().length < 5) {
    return {valid: false, error: 'يرجى كتابة شرح مختصر للإجابة الصحيحة'};
  }
  if (!item.reference || typeof item.reference !== 'string' || item.reference.trim().length < 3) {
    return {valid: false, error: 'يرجى ذكر المرجع الإسلامي الموثوق'};
  }
  return {valid: true};
}

export function normalizeQuestionText(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
