export type PageId =
  | 'home'
  | 'my_ramadan'
  | 'quran'
  | 'khatma'
  | 'azkar'
  | 'tasbih'
  | 'hadith'
  | 'duas'
  | 'prayer'
  | 'tasks'
  | 'achievements'
  | 'live'
  | 'notifications'
  | 'quiz'
  | 'settings'
  | 'privacy_policy';

export type AppTheme = 'dark' | 'light';

export type ReadingTheme = 'parchment' | 'burgundy' | 'sepia';

export interface LastReadPosition {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  totalAyahs: number;
  updatedAt: string;
}

export interface CalculationMethodOption {
  id: number;
  label: string;
}

export type QuranTab = 'surahs' | 'juz' | 'search' | 'saved';

export type QuranDisplayMode = 'continuous' | 'verse';

export interface AyahBookmark {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  textPreview: string;
}

export interface ReciterOption {
  id: string;
  name: string;
  style: string;
}

export interface SurahSummary {
  number: number;
  name: string;
  englishName: string;
  revelationType: 'Meccan' | 'Medinan';
  numberOfAyahs: number;
}

export interface Ayah {
  number: number;
  numberInSurah: number;
  text: string;
  juz?: number;
  page?: number;
  surah?: {
    number: number;
    name: string;
    englishName: string;
    revelationType: 'Meccan' | 'Medinan';
    numberOfAyahs: number;
  };
}

export interface SurahDetail extends SurahSummary {
  ayahs: Ayah[];
}

export interface SearchAyahHit {
  number: number;
  numberInSurah: number;
  text: string;
  surah: {
    number: number;
    name: string;
    englishName: string;
    numberOfAyahs: number;
  };
}

export interface PrayerScheduleData {
  timings: Record<'Fajr' | 'Sunrise' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha', string>;
  hijriDate: string;
  gregorianDate: string;
  cityLabel: string;
}

export interface CityOption {
  id: string;
  label: string;
  city: string;
  country: string;
  countryLabel?: string;
  method: number;
}

export type AzkarCategory =
  | 'morning'
  | 'evening'
  | 'after_prayer'
  | 'sleep'
  | 'wakeup'
  | 'general'
  | 'ramadan';

export interface ZikrItem {
  id: string;
  category: AzkarCategory;
  title: string;
  text: string;
  repeat: number;
  source: string;
}

export interface KhatmaPlan {
  id: string;
  name: string;
  dailyJuzGoal: number;
  completedJuz: number[];
  createdAt: string;
}

export type DuaCategory =
  | 'ramadan'
  | 'forgiveness'
  | 'guidance'
  | 'parents'
  | 'rizq'
  | 'protection'
  | 'qadr';

export interface DuaItem {
  id: string;
  category: DuaCategory;
  title: string;
  text: string;
  source?: string;
}

export type HadithCollectionId = 'bukhari' | 'muslim';

export interface HadithItem {
  hadithnumber: number;
  text: string;
  collection: HadithCollectionId;
  sectionName?: string;
}

export interface TasbihSession {
  id: string;
  dhikr: string;
  count: number;
  target: number;
  savedAt: string;
}

export interface GeoLocationCoords {
  latitude: number;
  longitude: number;
}

export interface CalendarDayRow {
  dayNumber: number;
  hijriDay: string;
  hijriMonthAr: string;
  gregorianReadable: string;
  weekdayAr: string;
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  isToday: boolean;
}

export interface DailyTask {
  id: string;
  title: string;
  note?: string;
  completed: boolean;
}

export type SearchScope = 'quran_surah' | 'quran_verse' | 'duas' | 'hadith';

export interface RecentSurahItem {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  totalAyahs: number;
  openedAt: string;
}

export interface RecentRecitationItem {
  surahNumber: number;
  surahName: string;
  reciterId: string;
  reciterName: string;
  playedAt: string;
}

export interface RecentAzkarItem {
  id: string;
  title: string;
  category: AzkarCategory;
  categoryLabel: string;
  viewedAt: string;
}

export interface RecentDuaItem {
  id: string;
  title: string;
  category: DuaCategory;
  categoryLabel: string;
  viewedAt: string;
}

export interface RecentFeatureItem {
  pageId: PageId;
  label: string;
  usedAt: string;
}

export interface CompletedTaskEvent {
  id: string;
  title: string;
  completedAt: string;
}

export interface SearchHistoryEntry {
  id: string;
  scope: SearchScope;
  query: string;
  searchedAt: string;
}

export interface ActivityLogItem {
  id: string;
  kind: 'quran' | 'recitation' | 'azkar' | 'dua' | 'task' | 'khatma' | 'tasbih';
  title: string;
  detail: string;
  targetPage: PageId;
  timestamp: string;
}

export interface SmartUserActivity {
  recentSurahs: RecentSurahItem[];
  recentRecitations: RecentRecitationItem[];
  recentAzkar: RecentAzkarItem[];
  recentDuas: RecentDuaItem[];
  recentFeatures: RecentFeatureItem[];
  completedTasks: CompletedTaskEvent[];
  searchHistory: SearchHistoryEntry[];
  activityLog: ActivityLogItem[];
}

export interface AppNotificationItem {
  id: string;
  title: string;
  body: string;
  category: 'progress' | 'khatma' | 'azkar' | 'task' | 'system';
  targetPage?: PageId;
  dedupeKey?: string;
  read: boolean;
  createdAt: string;
}

export type ReminderId =
  | 'prayer'
  | 'quran'
  | 'morning_azkar'
  | 'evening_azkar'
  | 'good_deeds'
  | 'khatma'
  | 'suhoor'
  | 'iftar';

export interface ReminderSetting {
  enabled: boolean;
  time: string;
  offsetMinutes: number;
}

export interface CustomReminder {
  id: string;
  title: string;
  note: string;
  time: string;
  enabled: boolean;
}

export interface NotificationSettings {
  reminders: Record<ReminderId, ReminderSetting>;
  customReminders: CustomReminder[];
}

export type AchievementCategory = 'quran' | 'azkar' | 'worship' | 'consistency';

export interface AchievementSyncPayload {
  unlockedIds: string[];
  quranReadDates: string[];
  activeDates: string[];
  celebratedIds: string[];
}

export interface StoredAchievementsState {
  unlockedAt: Record<string, string>;
  celebratedIds: string[];
  quranReadDates: string[];
  activeDates: string[];
}

export interface AchievementProgressItem {
  id: string;
  title: string;
  description: string;
  encouragement: string;
  category: AchievementCategory;
  current: number;
  target: number;
  percent: number;
  unlocked: boolean;
  unlockedAt?: string;
}


