import {lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {Award, X} from 'lucide-react';
import {onAuthStateChanged, signInWithPopup, signOut} from 'firebase/auth';
import type {User} from 'firebase/auth';
import {HeritageLoader} from './components/HeritageFeedback';
import {ArchDivider} from './components/HeritageOrnaments';
import {
  ALL_NAV_ITEMS,
  BottomTabBar,
  LandscapeSideRail,
  MainMenuDrawer,
  TopHeader,
} from './components/Navigation';
import {AdhanNowBanner} from './components/AdhanNowBanner';
import {NotificationCenterSheet} from './components/NotificationCenterSheet';
import {OfflineIndicator} from './components/OfflineIndicator';
import {useAdhanPlayer} from './hooks/useAdhanPlayer';
import {auth, googleProvider} from './firebase';
import {cachedFetchJson} from './utils/apiCache';
import {getExactDueAdhanPrayer, getNextExactPrayerDelay} from './utils/adhan';
import {isNativeApp, syncNativeAdhanAlarms} from './utils/nativeAdhan';
import {
  loadActivity,
  loadNotifications,
  pushAppNotification,
  recordAzkarViewed,
  recordDuaViewed,
  recordFeatureUsed,
  recordRecitationPlayed,
  recordSearchQuery,
  recordSurahOpened,
  recordTaskCompleted,
  saveActivity,
  saveNotifications,
} from './utils/activityTracker';
import {
  evaluateDueReminders,
  loadNotificationSettings,
  loadSentKeys,
  saveNotificationSettings,
  saveSentKeys,
  showLocalNotification,
} from './utils/notifications';
import {ensureUserProfile, pullSyncState, pushSyncState} from './utils/cloudSync';
import {
  evaluateAchievements,
  loadAchievementsState,
  mergeAchievementsWithRemote,
  recordActiveToday,
  recordQuranReadToday,
  saveAchievementsState,
  toSyncPayload,
} from './utils/achievements';
import {AZKAR_ITEMS} from './data/azkar';
import {CITIES, DEFAULT_TASKS} from './data/cities';
import {HomePage} from './pages/HomePage';

const AchievementsPage = lazy(() =>
  import('./pages/AchievementsPage').then((m) => ({default: m.AchievementsPage}))
);
const AzkarPage = lazy(() => import('./pages/AzkarPage').then((m) => ({default: m.AzkarPage})));
const DuasPage = lazy(() => import('./pages/DuasPage').then((m) => ({default: m.DuasPage})));
const HadithPage = lazy(() => import('./pages/HadithPage').then((m) => ({default: m.HadithPage})));
const KhatmaPage = lazy(() => import('./pages/KhatmaPage').then((m) => ({default: m.KhatmaPage})));
const LivePage = lazy(() => import('./pages/LivePage').then((m) => ({default: m.LivePage})));
const MyRamadanPage = lazy(() =>
  import('./pages/MyRamadanPage').then((m) => ({default: m.MyRamadanPage}))
);
const NotificationsPage = lazy(() =>
  import('./pages/NotificationsPage').then((m) => ({default: m.NotificationsPage}))
);
const PrayerTimesPage = lazy(() =>
  import('./pages/PrayerTimesPage').then((m) => ({default: m.PrayerTimesPage}))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({default: m.PrivacyPolicyPage}))
);
const QuizPage = lazy(() => import('./pages/QuizPage').then((m) => ({default: m.QuizPage})));
const QuranPage = lazy(() => import('./pages/QuranPage').then((m) => ({default: m.QuranPage})));
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({default: m.SettingsPage}))
);
const TasbihPage = lazy(() => import('./pages/TasbihPage').then((m) => ({default: m.TasbihPage})));
const TasksPage = lazy(() => import('./pages/TasksPage').then((m) => ({default: m.TasksPage})));
import type {
  AchievementProgressItem,
  AppNotificationItem,
  AppTheme,
  AyahBookmark,
  AzkarCategory,
  DailyTask,
  GeoLocationCoords,
  HadithItem,
  KhatmaPlan,
  LastReadPosition,
  NotificationSettings,
  PageId,
  PrayerScheduleData,
  SearchHistoryEntry,
  SmartUserActivity,
  StoredAchievementsState,
  TasbihSession,
} from './types';

const STORAGE_KEYS = {
  theme: 'noor_theme',
  fontSize: 'noor_font_size',
  cityId: 'noor_city_id',
  methodId: 'noor_method_id',
  geoCoords: 'noor_geo_coords',
  tasks: 'noor_tasks',
  azkarCounts: 'noor_azkar_counts',
  azkarFavorites: 'noor_azkar_favorites',
  duaFavorites: 'noor_dua_favorites',
  hadithFavorites: 'noor_hadith_favorites',
  tasbihSessions: 'noor_tasbih_sessions',
  khatmaPlans: 'noor_khatma_plans',
  activeKhatmaId: 'noor_active_khatma_id',
  bookmarks: 'noor_quran_bookmarks',
  ayahBookmarks: 'noor_quran_ayah_bookmarks',
  lastRead: 'noor_quran_last_read',
};

const OWNER_EMAIL = 'kadymohab1@gmail.com';

const DEFAULT_KHATMA_PLANS: KhatmaPlan[] = [
  {
    id: 'khatma-main',
    name: 'ختمة رمضان الأولى',
    dailyJuzGoal: 1,
    completedJuz: [],
    createdAt: new Date().toISOString(),
  },
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const PRIVACY_PATH = '/privacy-policy';
const DEFAULT_DOCUMENT_TITLE = 'نور رمضان | القرآن والأذكار ومواقيت الصلاة';

const VALID_PAGE_IDS = new Set<PageId>([
  'home',
  'my_ramadan',
  'achievements',
  'live',
  'quran',
  'khatma',
  'azkar',
  'tasbih',
  'hadith',
  'duas',
  'quiz',
  'prayer',
  'tasks',
  'notifications',
  'settings',
  'privacy_policy',
]);

interface NoorHistoryState {
  noorPage: PageId;
  noorDepth: number;
  noorSub?: 'surah' | 'juz' | 'quiz_session' | 'menu' | 'notif';
  surahNumber?: number;
  ayahNumber?: number | null;
  juzNumber?: number;
}

function isValidPageId(value: unknown): value is PageId {
  return typeof value === 'string' && VALID_PAGE_IDS.has(value as PageId);
}

function isPrivacyPathname(pathname: string): boolean {
  return pathname.replace(/\/+$/, '') === PRIVACY_PATH;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    if (typeof window === 'undefined') return 'home';
    if (isPrivacyPathname(window.location.pathname)) return 'privacy_policy';
    const st = window.history.state as Partial<NoorHistoryState> | null;
    return isValidPageId(st?.noorPage) ? st.noorPage : 'home';
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [pendingJuz, setPendingJuz] = useState<number | null>(null);
  const [pendingSurah, setPendingSurah] = useState<{surahNumber: number; ayahNumber?: number | null} | null>(null);
  const [pendingSearch, setPendingSearch] = useState<{scope: SearchHistoryEntry['scope']; query: string} | null>(null);
  const [restoredQuranView, setRestoredQuranView] = useState<
    | {type: 'surah'; surahNumber: number; ayahNumber?: number | null; nonce: number}
    | {type: 'juz'; juzNumber: number; nonce: number}
    | {type: 'list'; nonce: number}
    | null
  >(null);
  const [quizCloseSignal, setQuizCloseSignal] = useState(0);
  const historyDepthRef = useRef(0);
  const currentPageRef = useRef<PageId>(currentPage);
  currentPageRef.current = currentPage;
  const [activity, setActivity] = useState<SmartUserActivity>(() => loadActivity());
  const [notifications, setNotifications] = useState<AppNotificationItem[]>(() => loadNotifications());
  const [notifSettings, setNotifSettings] = useState<NotificationSettings>(() =>
    loadNotificationSettings()
  );
  const [achievementsState, setAchievementsState] = useState<StoredAchievementsState>(() =>
    loadAchievementsState()
  );
  const [celebrationBadge, setCelebrationBadge] = useState<AchievementProgressItem | null>(null);
  const adhan = useAdhanPlayer();

  const [theme, setTheme] = useState<AppTheme>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [fontSize, setFontSize] = useState<number>(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEYS.fontSize));
    return saved >= 20 && saved <= 38 ? saved : 26;
  });

  const [selectedCityId, setSelectedCityId] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.cityId) || 'cairo';
  });

  const [methodId, setMethodId] = useState<number>(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEYS.methodId));
    return saved > 0 ? saved : 5;
  });

  const [geoCoords, setGeoCoords] = useState<GeoLocationCoords | null>(() =>
    readJson<GeoLocationCoords | null>(STORAGE_KEYS.geoCoords, null)
  );
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoStatus, setGeoStatus] = useState<string | null>(null);

  const [tasks, setTasks] = useState<DailyTask[]>(() => {
    const saved = readJson<DailyTask[]>(STORAGE_KEYS.tasks, DEFAULT_TASKS);
    return Array.isArray(saved) ? saved : DEFAULT_TASKS;
  });

  const [azkarCategory, setAzkarCategory] = useState<AzkarCategory>('morning');
  const [azkarCounts, setAzkarCounts] = useState<Record<string, number>>(() =>
    readJson<Record<string, number>>(STORAGE_KEYS.azkarCounts, {})
  );
  const [azkarFavorites, setAzkarFavorites] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.azkarFavorites, [])
  );
  const [duaFavorites, setDuaFavorites] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.duaFavorites, [])
  );
  const [hadithFavorites, setHadithFavorites] = useState<HadithItem[]>(() =>
    readJson<HadithItem[]>(STORAGE_KEYS.hadithFavorites, [])
  );
  const [tasbihSessions, setTasbihSessions] = useState<TasbihSession[]>(() =>
    readJson<TasbihSession[]>(STORAGE_KEYS.tasbihSessions, [])
  );

  const [khatmaPlans, setKhatmaPlans] = useState<KhatmaPlan[]>(() => {
    const saved = readJson<KhatmaPlan[]>(STORAGE_KEYS.khatmaPlans, DEFAULT_KHATMA_PLANS);
    return saved.length > 0 ? saved : DEFAULT_KHATMA_PLANS;
  });
  const [activeKhatmaId, setActiveKhatmaId] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.activeKhatmaId) || DEFAULT_KHATMA_PLANS[0].id;
  });

  const [bookmarks, setBookmarks] = useState<number[]>(() =>
    readJson<number[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [ayahBookmarks, setAyahBookmarks] = useState<AyahBookmark[]>(() =>
    readJson<AyahBookmark[]>(STORAGE_KEYS.ayahBookmarks, [])
  );
  const [lastRead, setLastRead] = useState<LastReadPosition | null>(() =>
    readJson<LastReadPosition | null>(STORAGE_KEYS.lastRead, null)
  );

  const [prayerData, setPrayerData] = useState<PrayerScheduleData | null>(null);
  const [prayerLoading, setPrayerLoading] = useState(false);
  const [prayerError, setPrayerError] = useState<string | null>(null);

  // Firebase Auth & Cloud Sync state
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(() =>
    localStorage.getItem('noor_last_synced_at')
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.body.dataset.section = currentPage;
    return () => {
      delete document.body.dataset.section;
    };
  }, [currentPage]);

  useEffect(() => {
    document.documentElement.classList.remove('last-ten-active');
    localStorage.removeItem('noor_owner_last_ten_preview_v1');
    localStorage.removeItem('noor_last_ten_nights_v1');
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const initialSt = window.history.state as Partial<NoorHistoryState> | null;
    if (isValidPageId(initialSt?.noorPage) && typeof initialSt.noorDepth === 'number') {
      historyDepthRef.current = initialSt.noorDepth;
    } else {
      historyDepthRef.current = 0;
      const initialPage: PageId = isPrivacyPathname(window.location.pathname)
        ? 'privacy_policy'
        : currentPageRef.current;
      window.history.replaceState(
        {noorPage: initialPage, noorDepth: 0} satisfies NoorHistoryState,
        '',
        window.location.pathname + window.location.search
      );
    }

    const handlePopState = (event: PopStateEvent) => {
      const st = event.state as Partial<NoorHistoryState> | null;
      historyDepthRef.current = typeof st?.noorDepth === 'number' ? st.noorDepth : 0;

      const targetPage: PageId = isPrivacyPathname(window.location.pathname)
        ? 'privacy_policy'
        : isValidPageId(st?.noorPage)
          ? st.noorPage
          : 'home';

      setMenuOpen(st?.noorSub === 'menu');
      setNotifOpen(st?.noorSub === 'notif');
      setCurrentPage(targetPage);

      if (targetPage === 'quran') {
        const nonce = Date.now();
        if (st?.noorSub === 'surah' && typeof st.surahNumber === 'number') {
          setRestoredQuranView({
            type: 'surah',
            surahNumber: st.surahNumber,
            ayahNumber: st.ayahNumber ?? null,
            nonce,
          });
        } else if (st?.noorSub === 'juz' && typeof st.juzNumber === 'number') {
          setRestoredQuranView({
            type: 'juz',
            juzNumber: st.juzNumber,
            nonce,
          });
        } else if (st?.noorSub !== 'menu' && st?.noorSub !== 'notif') {
          setRestoredQuranView({type: 'list', nonce});
        }
      } else {
        setRestoredQuranView(null);
      }

      if (targetPage === 'quiz' && st?.noorSub !== 'quiz_session' && st?.noorSub !== 'menu' && st?.noorSub !== 'notif') {
        setQuizCloseSignal((n) => n + 1);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title =
      currentPage === 'privacy_policy'
        ? 'Privacy Policy | سياسة الخصوصية — نور رمضان'
        : DEFAULT_DOCUMENT_TITLE;
  }, [currentPage]);

  useEffect(() => localStorage.setItem(STORAGE_KEYS.fontSize, String(fontSize)), [fontSize]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.cityId, selectedCityId), [selectedCityId]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.methodId, String(methodId)), [methodId]);
  useEffect(() => {
    if (geoCoords) localStorage.setItem(STORAGE_KEYS.geoCoords, JSON.stringify(geoCoords));
    else localStorage.removeItem(STORAGE_KEYS.geoCoords);
  }, [geoCoords]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks)), [tasks]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.azkarCounts, JSON.stringify(azkarCounts)), [azkarCounts]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.azkarFavorites, JSON.stringify(azkarFavorites)), [azkarFavorites]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.duaFavorites, JSON.stringify(duaFavorites)), [duaFavorites]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.hadithFavorites, JSON.stringify(hadithFavorites)), [hadithFavorites]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.tasbihSessions, JSON.stringify(tasbihSessions)), [tasbihSessions]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.khatmaPlans, JSON.stringify(khatmaPlans)), [khatmaPlans]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.activeKhatmaId, activeKhatmaId), [activeKhatmaId]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks)), [bookmarks]);
  useEffect(() => localStorage.setItem(STORAGE_KEYS.ayahBookmarks, JSON.stringify(ayahBookmarks)), [ayahBookmarks]);
  useEffect(() => {
    if (lastRead) localStorage.setItem(STORAGE_KEYS.lastRead, JSON.stringify(lastRead));
  }, [lastRead]);
  useEffect(() => saveActivity(activity), [activity]);
  useEffect(() => saveNotifications(notifications), [notifications]);
  useEffect(() => saveNotificationSettings(notifSettings), [notifSettings]);
  useEffect(() => saveAchievementsState(achievementsState), [achievementsState]);

  const evaluatedAchievements = useMemo(
    () =>
      evaluateAchievements({
        stored: achievementsState,
        activity,
        khatmaPlans,
        azkarCounts,
        tasks,
        tasbihSessions,
        bookmarksCount:
          bookmarks.length + ayahBookmarks.length + azkarFavorites.length + duaFavorites.length,
      }),
    [
      achievementsState,
      activity,
      khatmaPlans,
      azkarCounts,
      tasks,
      tasbihSessions,
      bookmarks.length,
      ayahBookmarks.length,
      azkarFavorites.length,
      duaFavorites.length,
    ]
  );

  // Persist newly unlocked achievement timestamps & show a gentle celebration banner once
  useEffect(() => {
    const newIds = evaluatedAchievements.newlyUnlockedIds;
    if (newIds.length === 0) return;

    const firstToCelebrate = newIds
      .filter((id) => !achievementsState.celebratedIds.includes(id))
      .map((id) => evaluatedAchievements.items.find((i) => i.id === id) ?? null)
      .find((item) => item !== null) ?? null;

    if (firstToCelebrate) {
      setCelebrationBadge(firstToCelebrate);
    }

    const nowIso = new Date().toISOString();
    setAchievementsState((prev) => {
      const nextUnlockedAt = {...prev.unlockedAt};
      const nextCelebrated = new Set(prev.celebratedIds);
      newIds.forEach((id) => {
        if (!nextUnlockedAt[id]) {
          nextUnlockedAt[id] = nowIso;
        }
        nextCelebrated.add(id);
      });
      return {
        ...prev,
        unlockedAt: nextUnlockedAt,
        celebratedIds: Array.from(nextCelebrated),
      };
    });

    setNotifications((prev) => {
      let next = prev;
      newIds.forEach((id) => {
        const badge = evaluatedAchievements.items.find((i) => i.id === id);
        if (!badge) return;
        next = pushAppNotification(next, {
          title: `وسام جديد: ${badge.title}`,
          body: badge.encouragement,
          category: 'progress',
          targetPage: 'achievements',
          dedupeKey: `badge-unlock-${badge.id}`,
        });
      });
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [evaluatedAchievements.newlyUnlockedIds.join('|')]);

  // Phase 3: Check due reminders + exact Adhan voice alarm with tight wake timer & visibility catch-up
  useEffect(() => {
    const hasAnyEnabled =
      adhan.settings.enabled ||
      Object.values(notifSettings.reminders).some((r) => r.enabled) ||
      notifSettings.customReminders.some((c) => c.enabled);
    if (!hasAnyEnabled) return;

    const runCheck = () => {
      const now = new Date();
      const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const sentKeys = loadSentKeys();
      const nextSent = {...sentKeys};
      let dirty = false;

      // Exact prayer Adhan voice trigger (runs even if user set pre-reminder offset > 0)
      if (adhan.settings.enabled) {
        const exact = getExactDueAdhanPrayer({prayerData, now, sentKeys: nextSent});
        if (exact) {
          nextSent[exact.dedupeKey] = todayKey;
          dirty = true;
          const cityLabel = prayerData?.cityLabel ?? '';
          void showLocalNotification({
            title: `حان الآن موعد أذان ${exact.prayerLabel}`,
            body: cityLabel
              ? `دخول وقت صلاة ${exact.prayerLabel} (${cityLabel}).`
              : `دخول وقت صلاة ${exact.prayerLabel}.`,
            tag: exact.dedupeKey,
            urgent: true,
          });
          void adhan.playAdhan({
            prayer: exact.prayer,
            prayerLabel: exact.prayerLabel,
            cityLabel,
          });
          setNotifications((prev) =>
            pushAppNotification(prev, {
              title: `حان الآن موعد أذان ${exact.prayerLabel}`,
              body: cityLabel
                ? `دخول وقت صلاة ${exact.prayerLabel} (${cityLabel}).`
                : `دخول وقت صلاة ${exact.prayerLabel}.`,
              category: 'system',
              targetPage: 'prayer',
              dedupeKey: exact.dedupeKey,
            })
          );
        }
      }

      const due = evaluateDueReminders({
        settings: notifSettings,
        prayerData,
        now,
        sentKeys: nextSent,
      });

      if (due.length > 0) {
        dirty = true;
        due.forEach((ev) => {
          nextSent[ev.dedupeKey] = todayKey;
          void showLocalNotification({
            title: ev.title,
            body: ev.body,
            tag: ev.dedupeKey,
            urgent: ev.dedupeKey.includes(':prayer:') || ev.dedupeKey.includes(':iftar:'),
          });
        });

        setNotifications((prev) => {
          let next = prev;
          due.forEach((ev) => {
            next = pushAppNotification(next, {
              title: ev.title,
              body: ev.body,
              category: ev.category,
              targetPage: ev.targetPage,
              dedupeKey: ev.dedupeKey,
            });
          });
          return next;
        });
      }

      if (dirty) {
        saveSentKeys(nextSent);
      }
    };

    runCheck();
    const intervalId = window.setInterval(runCheck, 15000);

    // Exact-millisecond timeout for the next prayer time while app is active/installed
    const nextPrayer = adhan.settings.enabled ? getNextExactPrayerDelay(prayerData, new Date()) : null;
    const exactTimeoutId =
      nextPrayer && nextPrayer.delayMs > 0 && nextPrayer.delayMs < 24 * 60 * 60 * 1000
        ? window.setTimeout(runCheck, Math.min(nextPrayer.delayMs + 400, 2147483000))
        : null;

    const handleWake = () => {
      if (document.visibilityState === 'visible') {
        runCheck();
      }
    };
    document.addEventListener('visibilitychange', handleWake);
    window.addEventListener('focus', runCheck);
    window.addEventListener('pageshow', runCheck);

    return () => {
      window.clearInterval(intervalId);
      if (exactTimeoutId !== null) window.clearTimeout(exactTimeoutId);
      document.removeEventListener('visibilitychange', handleWake);
      window.removeEventListener('focus', runCheck);
      window.removeEventListener('pageshow', runCheck);
    };
  }, [notifSettings, prayerData, adhan.settings.enabled, adhan.playAdhan]);

  // Native Android/iOS APK: sync exact 7-day AlarmManager prayer notifications (no-op on web/PWA)
  useEffect(() => {
    if (!isNativeApp()) return;
    void syncNativeAdhanAlarms({
      prayerData,
      adhanSettings: adhan.settings,
      notifSettings,
      days: 7,
    });
  }, [prayerData, adhan.settings, notifSettings]);

  const fetchPrayerTimes = useCallback(
    async (cityId: string, method: number, coords: GeoLocationCoords | null) => {
      const cityObj = CITIES.find((c) => c.id === cityId) ?? CITIES[0];
      setPrayerLoading(true);
      setPrayerError(null);
      try {
        const url = coords
          ? `https://api.aladhan.com/v1/timings?latitude=${coords.latitude}&longitude=${coords.longitude}&method=${method}`
          : `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(
              cityObj.city
            )}&country=${encodeURIComponent(cityObj.country)}&method=${method}`;
        const json = await cachedFetchJson<{
          data?: {
            timings?: PrayerScheduleData['timings'];
            date?: {hijri?: {day?: string; month?: {ar?: string}; year?: string}; readable?: string};
          };
        }>(url, {ttlMs: 15 * 60 * 1000});
        const timings = json?.data?.timings;
        const hijri = json?.data?.date?.hijri;
        const gregorian = json?.data?.date?.readable;
        if (!timings?.Fajr) throw new Error('بيانات المواقيت غير مكتملة');

        setPrayerData({
          timings: {
            Fajr: timings.Fajr,
            Sunrise: timings.Sunrise,
            Dhuhr: timings.Dhuhr,
            Asr: timings.Asr,
            Maghrib: timings.Maghrib,
            Isha: timings.Isha,
          },
          hijriDate: hijri ? `${hijri.day} ${hijri.month?.ar ?? ''} ${hijri.year} هـ` : '',
          gregorianDate: gregorian || '',
          cityLabel: coords
            ? 'موقعك الحالي'
            : cityObj.countryLabel
              ? `${cityObj.label}، ${cityObj.countryLabel}`
              : cityObj.label,
        });
      } catch {
        setPrayerError('تعذّر تحميل مواقيت الصلاة حالياً. تحقق من الاتصال وأعد المحاولة.');
      } finally {
        setPrayerLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchPrayerTimes(selectedCityId, methodId, geoCoords);
  }, [selectedCityId, methodId, geoCoords, fetchPrayerTimes]);

  const handleUseGeoLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoStatus('متصفحك لا يدعم تحديد الموقع التلقائي.');
      return;
    }
    setGeoLoading(true);
    setGeoStatus(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoCoords({
          latitude: Number(pos.coords.latitude.toFixed(4)),
          longitude: Number(pos.coords.longitude.toFixed(4)),
        });
        setGeoStatus('تم تحديث المواقيت حسب موقعك الحالي.');
        setGeoLoading(false);
      },
      () => {
        setGeoStatus('تعذّر الحصول على إذن الموقع. يمكنك اختيار مدينتك يدوياً.');
        setGeoLoading(false);
      },
      {enableHighAccuracy: false, timeout: 10000}
    );
  };

  const navigate = (
    page: PageId,
    sub?: {
      surahNumber?: number;
      ayahNumber?: number | null;
      juzNumber?: number;
    }
  ) => {
    const isOverlayOpen =
      typeof window !== 'undefined' &&
      (window.history.state?.noorSub === 'menu' || window.history.state?.noorSub === 'notif');

    setMenuOpen(false);
    setNotifOpen(false);
    setRestoredQuranView(null);

    if (typeof window !== 'undefined') {
      const targetPath = page === 'privacy_policy' ? PRIVACY_PATH : '/';
      const currentSt = window.history.state as Partial<NoorHistoryState> | null;
      const isDuplicate =
        !isOverlayOpen &&
        !sub?.surahNumber &&
        !sub?.juzNumber &&
        currentSt?.noorPage === page &&
        !currentSt?.noorSub;

      if (!isDuplicate) {
        const nextState: NoorHistoryState = {
          noorPage: page,
          noorDepth: isOverlayOpen ? historyDepthRef.current : historyDepthRef.current + 1,
          ...(sub?.surahNumber
            ? {noorSub: 'surah' as const, surahNumber: sub.surahNumber, ayahNumber: sub.ayahNumber ?? null}
            : sub?.juzNumber
              ? {noorSub: 'juz' as const, juzNumber: sub.juzNumber}
              : {}),
        };
        if (isOverlayOpen) {
          window.history.replaceState(nextState, '', targetPath);
        } else {
          historyDepthRef.current = nextState.noorDepth;
          window.history.pushState(nextState, '', targetPath);
        }
      }
    }

    setCurrentPage(page);
    if (page !== 'privacy_policy') {
      const label = ALL_NAV_ITEMS.find((i) => i.id === page)?.label ?? page;
      setActivity((prev) => recordFeatureUsed(prev, page, label));
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleGoBack = () => {
    if (typeof window !== 'undefined' && historyDepthRef.current > 0) {
      window.history.back();
      return;
    }
    if (currentPageRef.current !== 'home') {
      navigate('home');
    }
  };

  const handleOpenMenu = () => {
    setMenuOpen(true);
    if (typeof window !== 'undefined' && window.history.state?.noorSub !== 'menu') {
      const nextDepth = historyDepthRef.current + 1;
      historyDepthRef.current = nextDepth;
      window.history.pushState(
        {noorPage: currentPageRef.current, noorDepth: nextDepth, noorSub: 'menu'} satisfies NoorHistoryState,
        '',
        window.location.pathname + window.location.search
      );
    }
  };

  const handleCloseMenu = () => {
    if (typeof window !== 'undefined' && window.history.state?.noorSub === 'menu') {
      window.history.back();
    } else {
      setMenuOpen(false);
    }
  };

  const handleOpenNotif = () => {
    setNotifOpen(true);
    if (typeof window !== 'undefined' && window.history.state?.noorSub !== 'notif') {
      const nextDepth = historyDepthRef.current + 1;
      historyDepthRef.current = nextDepth;
      window.history.pushState(
        {noorPage: currentPageRef.current, noorDepth: nextDepth, noorSub: 'notif'} satisfies NoorHistoryState,
        '',
        window.location.pathname + window.location.search
      );
    }
  };

  const handleCloseNotif = () => {
    if (typeof window !== 'undefined' && window.history.state?.noorSub === 'notif') {
      window.history.back();
    } else {
      setNotifOpen(false);
    }
  };

  const handleQuranSubViewChange = (
    sub: {type: 'surah'; surahNumber: number; ayahNumber?: number | null} | {type: 'juz'; juzNumber: number},
    replace = false
  ) => {
    if (typeof window === 'undefined') return;
    const baseState: NoorHistoryState = {
      noorPage: 'quran',
      noorDepth: replace ? historyDepthRef.current : historyDepthRef.current + 1,
      noorSub: sub.type,
      ...(sub.type === 'surah'
        ? {surahNumber: sub.surahNumber, ayahNumber: sub.ayahNumber ?? null}
        : {juzNumber: sub.juzNumber}),
    };
    if (replace) {
      window.history.replaceState(baseState, '', '/');
    } else {
      historyDepthRef.current = baseState.noorDepth;
      window.history.pushState(baseState, '', '/');
    }
  };

  const handleQuizSessionStart = () => {
    if (typeof window === 'undefined') return;
    if (window.history.state?.noorSub === 'quiz_session') return;
    const nextDepth = historyDepthRef.current + 1;
    historyDepthRef.current = nextDepth;
    window.history.pushState(
      {noorPage: 'quiz', noorDepth: nextDepth, noorSub: 'quiz_session'} satisfies NoorHistoryState,
      '',
      '/'
    );
  };

  const handleOpenSurahFromDashboard = (surahNumber: number, ayahNumber?: number | null) => {
    setPendingSurah({surahNumber, ayahNumber: ayahNumber ?? null});
    navigate('quran', {surahNumber, ayahNumber: ayahNumber ?? null});
  };

  const handleRunSearchFromDashboard = (entry: SearchHistoryEntry) => {
    setPendingSearch({scope: entry.scope, query: entry.query});
    if (entry.scope === 'quran_surah' || entry.scope === 'quran_verse') navigate('quran');
    else if (entry.scope === 'duas') navigate('duas');
    else if (entry.scope === 'hadith') navigate('hadith');
  };

  const handleSelectCity = (cityId: string) => {
    setSelectedCityId(cityId);
    const matched = CITIES.find((c) => c.id === cityId);
    if (matched) setMethodId(matched.method);
  };

  const handleToggleBookmark = (surahNumber: number) => {
    setBookmarks((prev) =>
      prev.includes(surahNumber) ? prev.filter((n) => n !== surahNumber) : [...prev, surahNumber]
    );
  };

  const handleToggleAyahBookmark = (item: AyahBookmark) => {
    setAyahBookmarks((prev) => {
      const exists = prev.some(
        (b) => b.surahNumber === item.surahNumber && b.ayahNumber === item.ayahNumber
      );
      return exists
        ? prev.filter((b) => !(b.surahNumber === item.surahNumber && b.ayahNumber === item.ayahNumber))
        : [item, ...prev];
    });
  };

  const handleIncrementZikr = (id: string, target: number) => {
    setAzkarCounts((prev) => {
      const current = prev[id] ?? 0;
      if (current >= target) return prev;
      return {...prev, [id]: current + 1};
    });
    setAchievementsState((prev) => recordActiveToday(prev));
  };

  const handleResetZikr = (id: string) => {
    setAzkarCounts((prev) => ({...prev, [id]: 0}));
  };

  const handleResetAzkarCategory = (cat: AzkarCategory) => {
    const ids = AZKAR_ITEMS.filter((i) => i.category === cat).map((i) => i.id);
    setAzkarCounts((prev) => {
      const next = {...prev};
      ids.forEach((id) => {
        next[id] = 0;
      });
      return next;
    });
  };

  const handleToggleAzkarFavorite = (id: string) => {
    setAzkarFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleToggleDuaFavorite = (id: string) => {
    setDuaFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleToggleHadithFavorite = (item: HadithItem) => {
    setHadithFavorites((prev) => {
      const exists = prev.some(
        (f) => f.collection === item.collection && f.hadithnumber === item.hadithnumber
      );
      return exists
        ? prev.filter(
            (f) => !(f.collection === item.collection && f.hadithnumber === item.hadithnumber)
          )
        : [item, ...prev];
    });
  };

  const handleSaveTasbihSession = (dhikr: string, count: number, target: number) => {
    const session: TasbihSession = {
      id: `ts-${Date.now()}`,
      dhikr,
      count,
      target,
      savedAt: new Date().toISOString(),
    };
    setTasbihSessions((prev) => [session, ...prev]);
    setAchievementsState((prev) => recordActiveToday(prev));
  };

  const handleClearTasbihSessions = () => {
    setTasbihSessions([]);
  };

  const handleCreateKhatmaPlan = (name: string, dailyJuzGoal: number) => {
    const newPlan: KhatmaPlan = {
      id: `khatma-${Date.now()}`,
      name,
      dailyJuzGoal,
      completedJuz: [],
      createdAt: new Date().toISOString(),
    };
    setKhatmaPlans((prev) => [...prev, newPlan]);
    setActiveKhatmaId(newPlan.id);
  };

  const handleDeleteKhatmaPlan = (id: string) => {
    setKhatmaPlans((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((p) => p.id !== id);
      if (activeKhatmaId === id) setActiveKhatmaId(next[0].id);
      return next;
    });
  };

  const handleToggleKhatmaJuz = (planId: string, juz: number) => {
    setAchievementsState((prev) => recordActiveToday(prev));
    setKhatmaPlans((prev) =>
      prev.map((p) => {
        if (p.id !== planId) return p;
        const done = p.completedJuz.includes(juz);
        const nextCompleted = done
          ? p.completedJuz.filter((j) => j !== juz)
          : [...p.completedJuz, juz].sort((a, b) => a - b);
        if (!done && nextCompleted.length === 1) {
          setNotifications((nPrev) =>
            pushAppNotification(nPrev, {
              title: 'أول جزء مكتمل في الختمة',
              body: `بارك الله فيك! أتممت الجزء الأول في خطة «${p.name}».`,
              category: 'khatma',
              targetPage: 'khatma',
              dedupeKey: `khatma-first-juz-${p.id}`,
            })
          );
        } else if (!done && nextCompleted.length === 30) {
          setNotifications((nPrev) =>
            pushAppNotification(nPrev, {
              title: 'مبارك إتمام الختمة!',
              body: `تقبّل الله منك! اكتملت الأجزاء الثلاثون في «${p.name}».`,
              category: 'khatma',
              targetPage: 'khatma',
              dedupeKey: `khatma-done-${p.id}`,
            })
          );
        }
        return {...p, completedJuz: nextCompleted};
      })
    );
  };

  const handleUpdateKhatmaGoal = (planId: string, dailyJuzGoal: number) => {
    setKhatmaPlans((prev) =>
      prev.map((p) => (p.id === planId ? {...p, dailyJuzGoal} : p))
    );
  };

  const handleOpenQuranJuz = (juzNumber: number) => {
    setPendingJuz(juzNumber);
    navigate('quran', {juzNumber});
  };

  const handleToggleTask = (id: string) => {
    const matched = tasks.find((t) => t.id === id);
    if (matched && !matched.completed) {
      setActivity((prev) => recordTaskCompleted(prev, matched.id, matched.title));
      setAchievementsState((prev) => recordActiveToday(prev));
    }
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? {...t, completed: !t.completed} : t))
    );
  };

  const handleAddTask = (title: string, note?: string) => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    const cleanNote = note?.trim();
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setTasks((prev) => [
      {id, title: cleanTitle, ...(cleanNote ? {note: cleanNote} : {}), completed: false},
      ...(Array.isArray(prev) ? prev : []),
    ]);
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleResetTasks = () => {
    setTasks((prev) => prev.map((t) => ({...t, completed: false})));
  };

  const handleSignIn = async () => {
    setSyncMessage(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await ensureUserProfile(cred.user);
      setSyncMessage('تم تسجيل الدخول بنجاح.');
    } catch {
      setSyncMessage('تعذّر إتمام تسجيل الدخول. يرجى المحاولة مرة أخرى.');
    }
  };

  const handleSignOut = async () => {
    setSyncMessage(null);
    await signOut(auth);
    setSyncMessage('تم تسجيل الخروج.');
  };

  const handlePushSync = async () => {
    if (!user) return;
    setSyncing(true);
    setSyncMessage(null);
    try {
      await pushSyncState(user, {
        theme,
        fontSize,
        cityId: selectedCityId,
        methodId,
        surahBookmarks: bookmarks,
        ayahBookmarks,
        azkarFavorites,
        duaFavorites,
        hadithFavorites,
        khatmaPlans,
        activeKhatmaId,
        tasks,
        tasbihSessions,
        lastRead,
        achievements: toSyncPayload(achievementsState),
      });
      const nowIso = new Date().toISOString();
      setLastSyncedAt(nowIso);
      localStorage.setItem('noor_last_synced_at', nowIso);
      setSyncMessage('تم رفع بياناتك إلى السحابة بنجاح.');
    } catch {
      setSyncMessage('تعذّر رفع البيانات إلى السحابة الآن.');
    } finally {
      setSyncing(false);
    }
  };

  const handlePullSync = async () => {
    if (!user) return;
    setSyncing(true);
    setSyncMessage(null);
    try {
      const remote = await pullSyncState(user);
      if (!remote) {
        setSyncMessage('لا توجد نسخة محفوظة على السحابة لهذا الحساب بعد.');
        return;
      }
      if (remote.theme) setTheme(remote.theme);
      if (typeof remote.fontSize === 'number') setFontSize(remote.fontSize);
      if (remote.cityId) setSelectedCityId(remote.cityId);
      if (typeof remote.methodId === 'number') setMethodId(remote.methodId);
      if (remote.surahBookmarks) setBookmarks(remote.surahBookmarks);
      if (remote.ayahBookmarks) setAyahBookmarks(remote.ayahBookmarks);
      if (remote.azkarFavorites) setAzkarFavorites(remote.azkarFavorites);
      if (remote.duaFavorites) setDuaFavorites(remote.duaFavorites);
      if (remote.hadithFavorites) setHadithFavorites(remote.hadithFavorites);
      if (remote.khatmaPlans && remote.khatmaPlans.length > 0) setKhatmaPlans(remote.khatmaPlans);
      if (remote.activeKhatmaId) setActiveKhatmaId(remote.activeKhatmaId);
      if (remote.tasks && remote.tasks.length > 0) setTasks(remote.tasks);
      if (remote.tasbihSessions) setTasbihSessions(remote.tasbihSessions);
      if (remote.lastRead) setLastRead(remote.lastRead);
      if (remote.achievements) {
        setAchievementsState((prev) => mergeAchievementsWithRemote(prev, remote.achievements));
      }
      const nowIso = new Date().toISOString();
      setLastSyncedAt(nowIso);
      localStorage.setItem('noor_last_synced_at', nowIso);
      setSyncMessage('تم استرجاع بياناتك من السحابة بنجاح.');
    } catch {
      setSyncMessage('تعذّر استرجاع البيانات من السحابة الآن.');
    } finally {
      setSyncing(false);
    }
  };

  const handleClearLocalData = () => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    setTasks(DEFAULT_TASKS);
    setAzkarCounts({});
    setAzkarFavorites([]);
    setDuaFavorites([]);
    setHadithFavorites([]);
    setTasbihSessions([]);
    setGeoCoords(null);
    setGeoStatus(null);
    setKhatmaPlans(DEFAULT_KHATMA_PLANS);
    setActiveKhatmaId(DEFAULT_KHATMA_PLANS[0].id);
    setBookmarks([]);
    setAyahBookmarks([]);
    setLastRead(null);
    setFontSize(26);
    setSelectedCityId('cairo');
    setMethodId(5);
    setTheme('dark');
  };

  const completedAzkarCount = AZKAR_ITEMS.filter(
    (item) => (azkarCounts[item.id] ?? 0) >= item.repeat
  ).length;

  const activeKhatmaPlan = khatmaPlans.find((p) => p.id === activeKhatmaId) ?? khatmaPlans[0];
  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const duaRecentSearches = activity.searchHistory
    .filter((s) => s.scope === 'duas')
    .map((s) => s.query);

  const isOwner = Boolean(
    authReady && user?.email && user.email.toLowerCase() === OWNER_EMAIL
  );

  return (
    <div className="min-h-dvh flex flex-col">
      <TopHeader
        currentPage={currentPage}
        unreadNotifications={unreadNotifications}
        onOpenNotifications={handleOpenNotif}
        onOpenMenu={handleOpenMenu}
        onNavigate={navigate}
        onGoBack={handleGoBack}
      />

      <LandscapeSideRail currentPage={currentPage} onNavigate={navigate} />

      <main className="app-content-offset flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-24">
        <div key={currentPage} className="animate-page-enter">
        <Suspense fallback={<HeritageLoader label="جاري فتح القسم..." />}>
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenAzkarCategory={(cat) => {
              setAzkarCategory(cat);
              navigate('azkar');
            }}
            prayerData={prayerData}
            prayerLoading={prayerLoading}
            tasks={tasks}
            lastRead={lastRead}
            completedAzkarCount={completedAzkarCount}
            totalAzkarCount={AZKAR_ITEMS.length}
          />
        )}

        {currentPage === 'my_ramadan' && (
          <MyRamadanPage
            activity={activity}
            lastRead={lastRead}
            activeKhatma={activeKhatmaPlan}
            tasks={tasks}
            completedAzkarCount={completedAzkarCount}
            totalAzkarCount={AZKAR_ITEMS.length}
            surahBookmarksCount={bookmarks.length}
            ayahBookmarksCount={ayahBookmarks.length}
            azkarFavoritesCount={azkarFavorites.length}
            duaFavoritesCount={duaFavorites.length}
            hadithFavorites={hadithFavorites}
            tasbihSessions={tasbihSessions}
            onNavigate={navigate}
            onOpenSurah={handleOpenSurahFromDashboard}
            onOpenAzkarCategory={(cat) => {
              setAzkarCategory(cat);
              navigate('azkar');
            }}
            onRunSearch={handleRunSearchFromDashboard}
            onClearSearchHistory={() =>
              setActivity((prev) => ({...prev, searchHistory: []}))
            }
          />
        )}

        {currentPage === 'quran' && (
          <QuranPage
            lastRead={lastRead}
            onSaveLastRead={setLastRead}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            ayahBookmarks={ayahBookmarks}
            onToggleAyahBookmark={handleToggleAyahBookmark}
            initialFontScale={fontSize}
            initialJuzToOpen={pendingJuz}
            onClearInitialJuz={() => setPendingJuz(null)}
            initialSurahToOpen={pendingSurah}
            onClearInitialSurah={() => setPendingSurah(null)}
            initialSurahQuery={pendingSearch?.scope === 'quran_surah' ? pendingSearch.query : ''}
            initialVerseQuery={pendingSearch?.scope === 'quran_verse' ? pendingSearch.query : ''}
            onClearInitialSearch={() => setPendingSearch(null)}
            onSurahOpened={(info) => {
              setActivity((prev) => recordSurahOpened(prev, info));
              setAchievementsState((prev) => recordQuranReadToday(prev));
            }}
            onRecitationPlayed={(info) =>
              setActivity((prev) => recordRecitationPlayed(prev, info))
            }
            onRecordSearch={(scope, q) =>
              setActivity((prev) => recordSearchQuery(prev, scope, q))
            }
            restoredSubView={restoredQuranView}
            onSubViewChange={handleQuranSubViewChange}
            onRequestBack={handleGoBack}
          />
        )}

        {currentPage === 'khatma' && (
          <KhatmaPage
            plans={khatmaPlans}
            activePlanId={activeKhatmaId}
            onSelectPlan={setActiveKhatmaId}
            onCreatePlan={handleCreateKhatmaPlan}
            onDeletePlan={handleDeleteKhatmaPlan}
            onToggleJuz={handleToggleKhatmaJuz}
            onUpdateGoal={handleUpdateKhatmaGoal}
            onOpenQuranJuz={handleOpenQuranJuz}
          />
        )}

        {currentPage === 'azkar' && (
          <AzkarPage
            category={azkarCategory}
            onCategoryChange={setAzkarCategory}
            counts={azkarCounts}
            onIncrement={handleIncrementZikr}
            onResetItem={handleResetZikr}
            onResetCategory={handleResetAzkarCategory}
            favorites={azkarFavorites}
            onToggleFavorite={handleToggleAzkarFavorite}
            onViewZikr={(item) =>
              setActivity((prev) => recordAzkarViewed(prev, item))
            }
          />
        )}

        {currentPage === 'tasbih' && (
          <TasbihPage
            sessions={tasbihSessions}
            onSaveSession={handleSaveTasbihSession}
            onClearSessions={handleClearTasbihSessions}
          />
        )}

        {currentPage === 'hadith' && (
          <HadithPage
            favorites={hadithFavorites}
            onToggleFavorite={handleToggleHadithFavorite}
            initialQuery={pendingSearch?.scope === 'hadith' ? pendingSearch.query : ''}
            onRecordSearch={(q) =>
              setActivity((prev) => recordSearchQuery(prev, 'hadith', q))
            }
          />
        )}

        {currentPage === 'duas' && (
          <DuasPage
            favorites={duaFavorites}
            onToggleFavorite={handleToggleDuaFavorite}
            initialQuery={pendingSearch?.scope === 'duas' ? pendingSearch.query : ''}
            recentSearches={duaRecentSearches}
            onViewDua={(item) =>
              setActivity((prev) => recordDuaViewed(prev, item))
            }
            onRecordSearch={(q) =>
              setActivity((prev) => recordSearchQuery(prev, 'duas', q))
            }
          />
        )}

        {currentPage === 'quiz' && (
          <QuizPage
            isOwner={isOwner}
            closeSessionSignal={quizCloseSignal}
            onSessionStart={handleQuizSessionStart}
            onRequestBack={handleGoBack}
          />
        )}

        {currentPage === 'prayer' && (
          <PrayerTimesPage
            selectedCityId={selectedCityId}
            onSelectCity={handleSelectCity}
            methodId={methodId}
            onSelectMethod={setMethodId}
            geoCoords={geoCoords}
            onUseGeoLocation={handleUseGeoLocation}
            geoStatus={geoStatus}
            geoLoading={geoLoading}
            onClearGeoLocation={() => {
              setGeoCoords(null);
              setGeoStatus(null);
            }}
            prayerData={prayerData}
            loading={prayerLoading}
            error={prayerError}
            onRetry={() => fetchPrayerTimes(selectedCityId, methodId, geoCoords)}
          />
        )}

        {currentPage === 'tasks' && (
          <TasksPage
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onAddTask={handleAddTask}
            onDeleteTask={handleDeleteTask}
            onResetTasks={handleResetTasks}
          />
        )}

        {currentPage === 'achievements' && (
          <AchievementsPage
            achievements={evaluatedAchievements.items}
            storedState={achievementsState}
            activity={activity}
            khatmaPlans={khatmaPlans}
            tasks={tasks}
            completedAzkarCount={completedAzkarCount}
            totalAzkarCount={AZKAR_ITEMS.length}
            tasbihSessions={tasbihSessions}
            user={user}
            syncing={syncing}
            syncMessage={syncMessage}
            lastSyncedAt={lastSyncedAt}
            onSignIn={handleSignIn}
            onPushSync={handlePushSync}
            onPullSync={handlePullSync}
          />
        )}

        {currentPage === 'live' && (
          <LivePage
            prayerData={prayerData}
            prayerLoading={prayerLoading}
            selectedCityId={selectedCityId}
            methodId={methodId}
            geoCoords={geoCoords}
            tasks={tasks}
            completedAzkarCount={completedAzkarCount}
            totalAzkarCount={AZKAR_ITEMS.length}
            activeKhatma={activeKhatmaPlan}
            onNavigate={navigate}
            onOpenSurah={handleOpenSurahFromDashboard}
          />
        )}

        {currentPage === 'notifications' && (
          <NotificationsPage
            settings={notifSettings}
            notifications={notifications}
            prayerData={prayerData}
            adhanSettings={adhan.settings}
            adhanIsPlaying={adhan.isPlaying}
            adhanIsLoading={adhan.isLoading}
            adhanIsCached={adhan.isCurrentCached}
            adhanIsCaching={adhan.isCaching}
            onUpdateAdhanSettings={adhan.updateSettings}
            onPreviewAdhan={() =>
              void adhan.playAdhan({
                prayerLabel: 'تجربة',
                cityLabel: prayerData?.cityLabel ?? '',
                isPreview: true,
              })
            }
            onStopAdhan={() => adhan.stopAdhan(true)}
            onCacheAdhan={adhan.cacheSelectedMuezzin}
            onChangeSettings={setNotifSettings}
            onRecordTestNotification={(title, body) =>
              setNotifications((prev) =>
                pushAppNotification(prev, {
                  title,
                  body,
                  category: 'system',
                  targetPage: 'notifications',
                })
              )
            }
            onMarkAllRead={() =>
              setNotifications((prev) => prev.map((n) => ({...n, read: true})))
            }
            onDismissNotification={(id) =>
              setNotifications((prev) => prev.filter((n) => n.id !== id))
            }
            onClearHistory={() => setNotifications([])}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'settings' && (
          <SettingsPage
            theme={theme}
            onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            fontSize={fontSize}
            onChangeFontSize={setFontSize}
            selectedCityId={selectedCityId}
            onSelectCity={handleSelectCity}
            methodId={methodId}
            onSelectMethod={setMethodId}
            onClearLocalData={handleClearLocalData}
            user={user}
            authReady={authReady}
            lastSyncedAt={lastSyncedAt}
            syncing={syncing}
            syncMessage={syncMessage}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            onPushSync={handlePushSync}
            onPullSync={handlePullSync}
            onOpenNotifications={() => navigate('notifications')}
            isOwner={isOwner}
          />
        )}

        {currentPage === 'privacy_policy' && (
          <PrivacyPolicyPage onBackHome={() => navigate('home')} />
        )}
        </Suspense>
        </div>

        {/* Site Footer Attribution */}
        <footer className="mt-10 pt-2 pb-4 text-center space-y-2">
          <ArchDivider className="max-w-xs mx-auto" />
          <div className="space-y-1">
            <p className="font-display text-base text-gold-700 dark:text-gold-300">
              نور رمضان · رفيقك إلى الطاعة والخير
            </p>
            <p className="text-xs text-brown-700 dark:text-cream-200/80">
              تصميم وتطوير{' '}
              <span className="font-bold text-burgundy-900 dark:text-cream-50">مهاب إبراهيم</span>
              <span className="mx-1.5 text-gold-600/70 dark:text-gold-400/70" aria-hidden="true">
                |
              </span>
              <span
                dir="ltr"
                className="font-semibold tracking-wide text-burgundy-900 dark:text-gold-200"
              >
                MOHAB IBRAHIM
              </span>
            </p>
            <p className="pt-1">
              <a
                href={PRIVACY_PATH}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('privacy_policy');
                }}
                className="inline-flex items-center justify-center min-h-[36px] px-2 text-xs font-semibold text-gold-700 dark:text-gold-300 hover:underline underline-offset-4 transition-colors"
              >
                سياسة الخصوصية | Privacy Policy
              </a>
            </p>
          </div>
        </footer>
      </main>

      <BottomTabBar currentPage={currentPage} onNavigate={navigate} />

      <OfflineIndicator />

      <MainMenuDrawer
        open={menuOpen}
        currentPage={currentPage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onClose={handleCloseMenu}
        onNavigate={navigate}
      />

      <NotificationCenterSheet
        open={notifOpen}
        notifications={notifications}
        onClose={handleCloseNotif}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({...n, read: true})))
        }
        onDismiss={(id) =>
          setNotifications((prev) => prev.filter((n) => n.id !== id))
        }
        onClearAll={() => setNotifications([])}
        onNavigate={navigate}
      />

      {celebrationBadge && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-14 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-md z-50 animate-page-enter"
        >
          <div className="heritage-card-elevated rounded-2xl p-3.5 flex items-center gap-3 border-gold-400/75 shadow-2xl">
            <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold-300 to-gold-500 text-burgundy-950 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </span>
            <button
              type="button"
              onClick={() => {
                setCelebrationBadge(null);
                navigate('achievements');
              }}
              className="flex-1 text-right min-w-0 cursor-pointer"
            >
              <p className="text-[11px] font-bold text-gold-700 dark:text-gold-300">
                ما شاء الله! وسام جديد
              </p>
              <p className="font-display text-lg font-bold text-burgundy-900 dark:text-cream-50 truncate">
                {celebrationBadge.title}
              </p>
            </button>
            <button
              type="button"
              aria-label="إغلاق التهنئة"
              onClick={() => setCelebrationBadge(null)}
              className="min-h-[38px] min-w-[38px] flex items-center justify-center text-brown-700 dark:text-cream-200 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {adhan.activeAlert && (
        <AdhanNowBanner
          alert={adhan.activeAlert}
          isPlaying={adhan.isPlaying}
          isLoading={adhan.isLoading}
          onReplay={() =>
            void adhan.playAdhan({
              prayerLabel: adhan.activeAlert!.prayerLabel,
              cityLabel: adhan.activeAlert!.cityLabel,
              isPreview: adhan.activeAlert!.isPreview,
              overrideMuezzin: adhan.activeAlert!.muezzin,
            })
          }
          onStop={() => adhan.stopAdhan(true)}
          onDismiss={() => adhan.stopAdhan(true)}
        />
      )}
    </div>
  );
}
