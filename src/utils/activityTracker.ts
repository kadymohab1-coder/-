import type {
  ActivityLogItem,
  AppNotificationItem,
  AzkarCategory,
  CompletedTaskEvent,
  PageId,
  RecentAzkarItem,
  RecentDuaItem,
  RecentFeatureItem,
  RecentRecitationItem,
  RecentSurahItem,
  SearchHistoryEntry,
  SearchScope,
  SmartUserActivity,
} from '../types';

export const ACTIVITY_STORAGE_KEY = 'noor_smart_activity_v1';
export const NOTIFICATIONS_STORAGE_KEY = 'noor_global_notifications_v1';

const MAX_ITEMS = 12;
const MAX_LOGS = 24;
const MAX_NOTIFICATIONS = 30;

export const EMPTY_ACTIVITY: SmartUserActivity = {
  recentSurahs: [],
  recentRecitations: [],
  recentAzkar: [],
  recentDuas: [],
  recentFeatures: [],
  completedTasks: [],
  searchHistory: [],
  activityLog: [],
};

export function loadActivity(): SmartUserActivity {
  try {
    const raw = localStorage.getItem(ACTIVITY_STORAGE_KEY);
    if (!raw) return EMPTY_ACTIVITY;
    const parsed = JSON.parse(raw) as Partial<SmartUserActivity>;
    return {
      recentSurahs: Array.isArray(parsed.recentSurahs) ? parsed.recentSurahs : [],
      recentRecitations: Array.isArray(parsed.recentRecitations) ? parsed.recentRecitations : [],
      recentAzkar: Array.isArray(parsed.recentAzkar) ? parsed.recentAzkar : [],
      recentDuas: Array.isArray(parsed.recentDuas) ? parsed.recentDuas : [],
      recentFeatures: Array.isArray(parsed.recentFeatures) ? parsed.recentFeatures : [],
      completedTasks: Array.isArray(parsed.completedTasks) ? parsed.completedTasks : [],
      searchHistory: Array.isArray(parsed.searchHistory) ? parsed.searchHistory : [],
      activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : [],
    };
  } catch {
    return EMPTY_ACTIVITY;
  }
}

export function saveActivity(activity: SmartUserActivity): void {
  try {
    localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(activity));
  } catch {
    // Storage quota exceeded or disabled
  }
}

export function loadNotifications(): AppNotificationItem[] {
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AppNotificationItem[]) : [];
  } catch {
    return [];
  }
}

export function saveNotifications(items: AppNotificationItem[]): void {
  try {
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(items.slice(0, MAX_NOTIFICATIONS)));
  } catch {
    // Storage quota exceeded or disabled
  }
}

function prependLog(
  logs: ActivityLogItem[],
  entry: Omit<ActivityLogItem, 'id' | 'timestamp'>
): ActivityLogItem[] {
  const next: ActivityLogItem = {
    ...entry,
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
  };
  return [next, ...logs].slice(0, MAX_LOGS);
}

export function recordSurahOpened(
  prev: SmartUserActivity,
  item: Omit<RecentSurahItem, 'openedAt'>
): SmartUserActivity {
  const now = new Date().toISOString();
  const nextSurahs: RecentSurahItem[] = [
    {...item, openedAt: now},
    ...prev.recentSurahs.filter((s) => s.surahNumber !== item.surahNumber),
  ].slice(0, MAX_ITEMS);

  return {
    ...prev,
    recentSurahs: nextSurahs,
    activityLog: prependLog(prev.activityLog, {
      kind: 'quran',
      title: `تلاوة ${item.surahName}`,
      detail: `الآية ${item.ayahNumber} من ${item.totalAyahs}`,
      targetPage: 'quran',
    }),
  };
}

export function recordRecitationPlayed(
  prev: SmartUserActivity,
  item: Omit<RecentRecitationItem, 'playedAt'>
): SmartUserActivity {
  const now = new Date().toISOString();
  const nextRecitations: RecentRecitationItem[] = [
    {...item, playedAt: now},
    ...prev.recentRecitations.filter(
      (r) => !(r.surahNumber === item.surahNumber && r.reciterId === item.reciterId)
    ),
  ].slice(0, MAX_ITEMS);

  return {
    ...prev,
    recentRecitations: nextRecitations,
    activityLog: prependLog(prev.activityLog, {
      kind: 'recitation',
      title: `الاستماع إلى ${item.surahName}`,
      detail: item.reciterName,
      targetPage: 'quran',
    }),
  };
}

export function recordAzkarViewed(
  prev: SmartUserActivity,
  item: {id: string; title: string; category: AzkarCategory; categoryLabel: string}
): SmartUserActivity {
  const now = new Date().toISOString();
  const nextAzkar: RecentAzkarItem[] = [
    {...item, viewedAt: now},
    ...prev.recentAzkar.filter((a) => a.id !== item.id),
  ].slice(0, MAX_ITEMS);

  return {
    ...prev,
    recentAzkar: nextAzkar,
    activityLog: prependLog(prev.activityLog, {
      kind: 'azkar',
      title: item.title,
      detail: item.categoryLabel,
      targetPage: 'azkar',
    }),
  };
}

export function recordDuaViewed(
  prev: SmartUserActivity,
  item: Omit<RecentDuaItem, 'viewedAt'>
): SmartUserActivity {
  const now = new Date().toISOString();
  const nextDuas: RecentDuaItem[] = [
    {...item, viewedAt: now},
    ...prev.recentDuas.filter((d) => d.id !== item.id),
  ].slice(0, MAX_ITEMS);

  return {
    ...prev,
    recentDuas: nextDuas,
    activityLog: prependLog(prev.activityLog, {
      kind: 'dua',
      title: item.title,
      detail: item.categoryLabel,
      targetPage: 'duas',
    }),
  };
}

export function recordFeatureUsed(
  prev: SmartUserActivity,
  pageId: PageId,
  label: string
): SmartUserActivity {
  if (pageId === 'home' || pageId === 'my_ramadan') return prev;
  const now = new Date().toISOString();
  const nextFeatures: RecentFeatureItem[] = [
    {pageId, label, usedAt: now},
    ...prev.recentFeatures.filter((f) => f.pageId !== pageId),
  ].slice(0, 8);

  return {
    ...prev,
    recentFeatures: nextFeatures,
  };
}

export function recordTaskCompleted(
  prev: SmartUserActivity,
  taskId: string,
  title: string
): SmartUserActivity {
  const now = new Date().toISOString();
  const nextTasks: CompletedTaskEvent[] = [
    {id: taskId, title, completedAt: now},
    ...prev.completedTasks.filter((t) => t.id !== taskId),
  ].slice(0, MAX_ITEMS);

  return {
    ...prev,
    completedTasks: nextTasks,
    activityLog: prependLog(prev.activityLog, {
      kind: 'task',
      title: `إنجاز: ${title}`,
      detail: 'المهام اليومية',
      targetPage: 'tasks',
    }),
  };
}

export function recordSearchQuery(
  prev: SmartUserActivity,
  scope: SearchScope,
  rawQuery: string
): SmartUserActivity {
  const query = rawQuery.trim();
  if (query.length < 2) return prev;
  const now = new Date().toISOString();
  const nextHistory: SearchHistoryEntry[] = [
    {id: `sq-${Date.now()}`, scope, query, searchedAt: now},
    ...prev.searchHistory.filter(
      (s) => !(s.scope === scope && s.query.toLowerCase() === query.toLowerCase())
    ),
  ].slice(0, MAX_ITEMS);

  return {
    ...prev,
    searchHistory: nextHistory,
  };
}

export function isSameLocalDay(iso: string): boolean {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

export function formatRelativeArabicTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const diffSec = Math.floor((Date.now() - d.getTime()) / 1000);
  if (diffSec < 60) return 'الآن';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `منذ ${diffMin} د`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `منذ ${diffHr} س`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays === 1) return 'أمس';
  if (diffDays < 7) return `منذ ${diffDays} أيام`;
  return d.toLocaleDateString('ar', {month: 'short', day: 'numeric'});
}

export function pushAppNotification(
  prev: AppNotificationItem[],
  item: Omit<AppNotificationItem, 'id' | 'createdAt' | 'read'> & {dedupeKey?: string}
): AppNotificationItem[] {
  if (item.dedupeKey && prev.some((n) => n.dedupeKey === item.dedupeKey)) {
    return prev;
  }
  const next: AppNotificationItem = {
    id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: item.title,
    body: item.body,
    category: item.category,
    targetPage: item.targetPage,
    dedupeKey: item.dedupeKey,
    read: false,
    createdAt: new Date().toISOString(),
  };
  return [next, ...prev].slice(0, MAX_NOTIFICATIONS);
}
