import {AZKAR_ITEMS} from '../data/azkar';
import type {
  AchievementProgressItem,
  AchievementSyncPayload,
  DailyTask,
  KhatmaPlan,
  SmartUserActivity,
  StoredAchievementsState,
  TasbihSession,
} from '../types';

export const ACHIEVEMENTS_STORAGE_KEY = 'noor_achievements_v1';

const MAX_DATES = 120;
const MAX_BADGE_IDS = 30;

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const EMPTY_ACHIEVEMENTS_STATE: StoredAchievementsState = {
  unlockedAt: {},
  celebratedIds: [],
  quranReadDates: [],
  activeDates: [],
};

export function loadAchievementsState(): StoredAchievementsState {
  try {
    const raw = localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);
    if (!raw) return EMPTY_ACHIEVEMENTS_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredAchievementsState>;
    return {
      unlockedAt:
        parsed.unlockedAt && typeof parsed.unlockedAt === 'object' && !Array.isArray(parsed.unlockedAt)
          ? parsed.unlockedAt
          : {},
      celebratedIds: Array.isArray(parsed.celebratedIds)
        ? parsed.celebratedIds.filter((s) => typeof s === 'string').slice(0, MAX_BADGE_IDS)
        : [],
      quranReadDates: Array.isArray(parsed.quranReadDates)
        ? parsed.quranReadDates.filter((s) => typeof s === 'string').slice(-MAX_DATES)
        : [],
      activeDates: Array.isArray(parsed.activeDates)
        ? parsed.activeDates.filter((s) => typeof s === 'string').slice(-MAX_DATES)
        : [],
    };
  } catch {
    return EMPTY_ACHIEVEMENTS_STATE;
  }
}

export function saveAchievementsState(state: StoredAchievementsState): void {
  try {
    localStorage.setItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded or unavailable
  }
}

export function appendUniqueDate(dates: string[], dateKey: string = getLocalDateKey()): string[] {
  if (dates.includes(dateKey)) return dates;
  return [...dates, dateKey].sort().slice(-MAX_DATES);
}

export function recordQuranReadToday(prev: StoredAchievementsState): StoredAchievementsState {
  const today = getLocalDateKey();
  const nextQuran = appendUniqueDate(prev.quranReadDates, today);
  const nextActive = appendUniqueDate(prev.activeDates, today);
  if (nextQuran === prev.quranReadDates && nextActive === prev.activeDates) return prev;
  return {...prev, quranReadDates: nextQuran, activeDates: nextActive};
}

export function recordActiveToday(prev: StoredAchievementsState): StoredAchievementsState {
  const today = getLocalDateKey();
  const nextActive = appendUniqueDate(prev.activeDates, today);
  if (nextActive === prev.activeDates) return prev;
  return {...prev, activeDates: nextActive};
}

function parseDateKey(key: string): Date | null {
  const [y, m, d] = key.split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

export function computeCurrentStreak(dateKeys: string[], now: Date = new Date()): number {
  if (dateKeys.length === 0) return 0;
  const set = new Set(dateKeys);
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayKey = getLocalDateKey(cursor);
  if (!set.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!set.has(getLocalDateKey(cursor))) return 0;
  }
  let streak = 0;
  while (set.has(getLocalDateKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function computeLongestStreak(dateKeys: string[]): number {
  if (dateKeys.length === 0) return 0;
  const sorted = Array.from(new Set(dateKeys)).sort();
  let best = 1;
  let curr = 1;
  for (let i = 1; i < sorted.length; i += 1) {
    const prevDate = parseDateKey(sorted[i - 1]);
    const currDate = parseDateKey(sorted[i]);
    if (!prevDate || !currDate) continue;
    const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      curr += 1;
      if (curr > best) best = curr;
    } else if (diffDays > 1) {
      curr = 1;
    }
  }
  return best;
}

export interface AchievementEvalInput {
  stored: StoredAchievementsState;
  activity: SmartUserActivity;
  khatmaPlans: KhatmaPlan[];
  azkarCounts: Record<string, number>;
  tasks: DailyTask[];
  tasbihSessions: TasbihSession[];
  bookmarksCount: number;
}

export function evaluateAchievements(input: AchievementEvalInput): {
  items: AchievementProgressItem[];
  newlyUnlockedIds: string[];
} {
  const {stored, activity, khatmaPlans, azkarCounts, tasks, tasbihSessions, bookmarksCount} = input;

  const morningItems = AZKAR_ITEMS.filter((i) => i.category === 'morning');
  const eveningItems = AZKAR_ITEMS.filter((i) => i.category === 'evening');
  const morningDone = morningItems.filter((i) => (azkarCounts[i.id] ?? 0) >= i.repeat).length;
  const eveningDone = eveningItems.filter((i) => (azkarCounts[i.id] ?? 0) >= i.repeat).length;

  const maxCompletedJuz = khatmaPlans.reduce(
    (max, plan) => Math.max(max, plan.completedJuz.length),
    0
  );

  const tasksDone = tasks.filter((t) => t.completed).length;
  const tasksTotal = tasks.length;
  const totalTasbih = tasbihSessions.reduce((sum, s) => sum + (Number(s.count) || 0), 0);
  const quranStreak = Math.max(
    computeCurrentStreak(stored.quranReadDates),
    computeLongestStreak(stored.quranReadDates)
  );
  const openedSurahsCount = activity.recentSurahs.length;

  const definitions: Array<Omit<AchievementProgressItem, 'percent' | 'unlocked' | 'unlockedAt'>> = [
    {
      id: 'first_surah',
      title: 'بداية مع القرآن',
      description: 'فتح أول سورة للقراءة والتدبّر.',
      encouragement: 'خطوة مباركة! القليل الدائم أحب الأعمال إلى الله.',
      category: 'quran',
      current: Math.min(1, openedSurahsCount),
      target: 1,
    },
    {
      id: 'first_juz',
      title: 'أول جزء في الختمة',
      description: 'إتمام الجزء الأول ضمن خطة ختمة القرآن.',
      encouragement: 'هنيئاً لك هذا الفتح الطيب، وأعانك الله على ما تبقّى.',
      category: 'quran',
      current: Math.min(1, maxCompletedJuz),
      target: 1,
    },
    {
      id: 'quran_streak_7',
      title: 'سبعة أيام مع كتاب الله',
      description: 'قراءة القرآن لسبعة أيام متتالية.',
      encouragement: 'ما شاء الله! ثباتك على التلاوة نورٌ لقلبك.',
      category: 'consistency',
      current: Math.min(7, quranStreak),
      target: 7,
    },
    {
      id: 'first_khatma',
      title: 'إتمام الختمة المباركة',
      description: 'إكمال الأجزاء الثلاثين في خطة الختمة.',
      encouragement: 'تقبّل الله منك ورزقك بركة القرآن في حياتك.',
      category: 'quran',
      current: Math.min(30, maxCompletedJuz),
      target: 30,
    },
    {
      id: 'morning_azkar',
      title: 'نور الصباح',
      description: 'إتمام أذكار الصباح كاملةً.',
      encouragement: 'بداية مطمئنة تحفظ بها يومك بذكر الله.',
      category: 'azkar',
      current: morningDone,
      target: Math.max(1, morningItems.length),
    },
    {
      id: 'evening_azkar',
      title: 'سكينة المساء',
      description: 'إتمام أذكار المساء كاملةً.',
      encouragement: 'بارك الله في ذكرك وكتب لك الطمأنينة والسكينة.',
      category: 'azkar',
      current: eveningDone,
      target: Math.max(1, eveningItems.length),
    },
    {
      id: 'daily_goals',
      title: 'إنجاز أهداف اليوم',
      description: 'إكمال جميع المهام اليومية المسجّلة.',
      encouragement: 'أحسنت! تنظيم العبادة يُعين على البركة في الوقت.',
      category: 'worship',
      current: tasksDone,
      target: Math.max(1, tasksTotal),
    },
    {
      id: 'tasbih_100',
      title: 'ذاكر لله',
      description: 'الوصول إلى 100 تسبيحة محفوظة في المسبحة.',
      encouragement: 'لا يزال لسانك رطباً بذكر الله.',
      category: 'azkar',
      current: Math.min(100, totalTasbih),
      target: 100,
    },
    {
      id: 'bookmarks_5',
      title: 'رفيق الآيات',
      description: 'حفظ 5 سور أو آيات أو أذكار أو أدعية في المفضلة.',
      encouragement: 'جميل أن تجمع ما يلامس قلبك للعودة إليه.',
      category: 'consistency',
      current: Math.min(5, bookmarksCount),
      target: 5,
    },
  ];

  const newlyUnlockedIds: string[] = [];
  const items: AchievementProgressItem[] = definitions.map((def) => {
    const previouslyUnlocked = Boolean(stored.unlockedAt[def.id]);
    const meetsCriteria = def.current >= def.target && def.target > 0;
    const unlocked = previouslyUnlocked || meetsCriteria;
    if (meetsCriteria && !previouslyUnlocked) {
      newlyUnlockedIds.push(def.id);
    }
    const percent = Math.min(100, Math.round((def.current / def.target) * 100));
    return {
      ...def,
      percent: unlocked ? 100 : percent,
      unlocked,
      unlockedAt: stored.unlockedAt[def.id],
    };
  });

  return {items, newlyUnlockedIds};
}

export function buildWeeklyBars(
  activity: SmartUserActivity,
  stored: StoredAchievementsState,
  now: Date = new Date()
): Array<{dateKey: string; dayLabel: string; count: number; isToday: boolean}> {
  const counts = new Map<string, number>();

  for (const item of activity.activityLog) {
    const d = new Date(item.timestamp);
    if (Number.isNaN(d.getTime())) continue;
    const key = getLocalDateKey(d);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  for (const dateKey of stored.quranReadDates) {
    counts.set(dateKey, Math.max(1, counts.get(dateKey) ?? 0));
  }
  for (const dateKey of stored.activeDates) {
    counts.set(dateKey, Math.max(1, counts.get(dateKey) ?? 0));
  }

  const todayKey = getLocalDateKey(now);
  const result: Array<{dateKey: string; dayLabel: string; count: number; isToday: boolean}> = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    const key = getLocalDateKey(d);
    const dayLabel = d.toLocaleDateString('ar', {weekday: 'short'});
    result.push({
      dateKey: key,
      dayLabel,
      count: counts.get(key) ?? 0,
      isToday: key === todayKey,
    });
  }
  return result;
}

export function toSyncPayload(stored: StoredAchievementsState): AchievementSyncPayload {
  return {
    unlockedIds: Object.keys(stored.unlockedAt).slice(0, MAX_BADGE_IDS),
    quranReadDates: stored.quranReadDates.slice(-MAX_DATES),
    activeDates: stored.activeDates.slice(-MAX_DATES),
    celebratedIds: stored.celebratedIds.slice(0, MAX_BADGE_IDS),
  };
}

export function mergeAchievementsWithRemote(
  local: StoredAchievementsState,
  remote?: Partial<AchievementSyncPayload> | null
): StoredAchievementsState {
  if (!remote) return local;
  const nowIso = new Date().toISOString();
  const nextUnlockedAt = {...local.unlockedAt};
  if (Array.isArray(remote.unlockedIds)) {
    remote.unlockedIds.forEach((id) => {
      if (typeof id === 'string' && !nextUnlockedAt[id]) {
        nextUnlockedAt[id] = nowIso;
      }
    });
  }
  const celebratedSet = new Set([
    ...local.celebratedIds,
    ...(Array.isArray(remote.celebratedIds) ? remote.celebratedIds.filter((s) => typeof s === 'string') : []),
  ]);
  const quranDates = Array.from(
    new Set([
      ...local.quranReadDates,
      ...(Array.isArray(remote.quranReadDates) ? remote.quranReadDates.filter((s) => typeof s === 'string') : []),
    ])
  )
    .sort()
    .slice(-MAX_DATES);
  const activeDates = Array.from(
    new Set([
      ...local.activeDates,
      ...(Array.isArray(remote.activeDates) ? remote.activeDates.filter((s) => typeof s === 'string') : []),
    ])
  )
    .sort()
    .slice(-MAX_DATES);

  return {
    unlockedAt: nextUnlockedAt,
    celebratedIds: Array.from(celebratedSet).slice(0, MAX_BADGE_IDS),
    quranReadDates: quranDates,
    activeDates,
  };
}
