import {DUA_ITEMS} from '../data/duas';
import type {CalendarDayRow, DuaItem, GeoLocationCoords} from '../types';
import {CITIES} from '../data/cities';

const LIVE_DAILY_CACHE_KEY = 'noor_live_daily_cache_v1';
const LIVE_CALENDAR_CACHE_KEY = 'noor_live_calendar_cache_v1';

// Curated global ayah numbers (verified AlQuran Cloud numbering) for daily reflection
const DAILY_AYAH_GLOBAL_NUMBERS = [
  190, // Al-Baqarah 183 (fasting prescribed)
  192, // Al-Baqarah 185 (month of Ramadan)
  193, // Al-Baqarah 186 (I am near)
  208, // Al-Baqarah 201 (Rabbana atina)
  262, // Al-Baqarah 255 (Ayat al-Kursi)
  293, // Al-Baqarah 286 (no soul burdened beyond capacity)
  1735, // Ar-Ra'd 28 (by remembrance of Allah hearts find rest)
  1790, // Ibrahim 40 (make me establish prayer)
  2053, // Al-Isra 24 (mercy for parents)
  2462, // Taha 114 (increase me in knowledge)
  3574, // Al-Ahzab 41 (remember Allah often)
  4111, // Az-Zumar 53 (do not despair of the mercy of Allah)
  5220, // At-Talaq 2 (way out for those mindful of Allah)
  5221, // At-Talaq 3 (Allah is sufficient)
  6095, // Ash-Sharh 5 (with hardship comes ease)
  6096, // Ash-Sharh 6 (indeed with hardship comes ease)
  6126, // Al-Qadr 1
  6128, // Al-Qadr 3
  6130, // Al-Qadr 5
  160, // Al-Baqarah 153 (seek help through patience and prayer)
];

export interface LiveDailyVerse {
  globalNumber: number;
  text: string;
  surahNumber: number;
  surahName: string;
  numberInSurah: number;
}

export interface LiveDailyHadith {
  hadithnumber: number;
  text: string;
  sourceLabel: string;
}

interface DailyCachePayload {
  dateKey: string;
  verse?: LiveDailyVerse;
  hadith?: LiveDailyHadith;
}

interface CalendarCachePayload {
  cacheKey: string;
  rows: CalendarDayRow[];
}

export function getTodayKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`;
}

export function getDayOfYear(date: Date = new Date()): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function getDailyDua(date: Date = new Date()): DuaItem {
  const idx = getDayOfYear(date) % DUA_ITEMS.length;
  return DUA_ITEMS[idx];
}

function readDailyCache(): DailyCachePayload | null {
  try {
    const raw = localStorage.getItem(LIVE_DAILY_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DailyCachePayload;
    return parsed?.dateKey === getTodayKey() ? parsed : null;
  } catch {
    return null;
  }
}

function writeDailyCache(partial: Partial<DailyCachePayload>): void {
  try {
    const existing = readDailyCache() ?? {dateKey: getTodayKey()};
    const next: DailyCachePayload = {
      ...existing,
      ...partial,
      dateKey: getTodayKey(),
    };
    localStorage.setItem(LIVE_DAILY_CACHE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota errors
  }
}

export async function fetchLiveDailyVerse(forceRefresh = false): Promise<LiveDailyVerse> {
  if (!forceRefresh) {
    const cached = readDailyCache();
    if (cached?.verse?.text) return cached.verse;
  }

  const dayIdx = getDayOfYear() % DAILY_AYAH_GLOBAL_NUMBERS.length;
  const globalNumber = DAILY_AYAH_GLOBAL_NUMBERS[dayIdx];
  const res = await fetch(`https://api.alquran.cloud/v1/ayah/${globalNumber}/quran-uthmani`);
  if (!res.ok) throw new Error('تعذّر تحميل آية اليوم');
  const json = await res.json();
  const data = json?.data;
  if (!data?.text || !data?.surah?.number) {
    throw new Error('بيانات الآية غير مكتملة');
  }
  const verse: LiveDailyVerse = {
    globalNumber,
    text: String(data.text).trim(),
    surahNumber: Number(data.surah.number),
    surahName: String(data.surah.name),
    numberInSurah: Number(data.numberInSurah),
  };
  writeDailyCache({verse});
  return verse;
}

export async function fetchLiveDailyHadith(forceRefresh = false): Promise<LiveDailyHadith> {
  if (!forceRefresh) {
    const cached = readDailyCache();
    if (cached?.hadith?.text) return cached.hadith;
  }

  const res = await fetch(
    'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-bukhari/sections/30.min.json'
  );
  if (!res.ok) throw new Error('تعذّر تحميل حديث اليوم');
  const json = await res.json();
  const rawList: Array<{text?: string; hadithnumber?: number}> = Array.isArray(json?.hadiths)
    ? json.hadiths.filter((h: {text?: string}) => h.text && h.text.trim().length > 15 && h.text.trim().length < 480)
    : [];
  if (rawList.length === 0) throw new Error('لا توجد أحاديث متاحة');

  const chosen = rawList[getDayOfYear() % rawList.length];
  const hadith: LiveDailyHadith = {
    hadithnumber: Number(chosen.hadithnumber) || 0,
    text: String(chosen.text).trim(),
    sourceLabel: 'صحيح البخاري · كتاب الصوم',
  };
  writeDailyCache({hadith});
  return hadith;
}

export async function fetchLiveMonthlyCalendar(params: {
  selectedCityId: string;
  methodId: number;
  geoCoords: GeoLocationCoords | null;
}): Promise<CalendarDayRow[]> {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const todayDate = today.getDate();
  const locKey = params.geoCoords
    ? `geo-${params.geoCoords.latitude}-${params.geoCoords.longitude}`
    : params.selectedCityId;
  const cacheKey = `${getTodayKey()}-${locKey}-${params.methodId}`;

  try {
    const raw = localStorage.getItem(LIVE_CALENDAR_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CalendarCachePayload;
      if (parsed?.cacheKey === cacheKey && Array.isArray(parsed.rows) && parsed.rows.length > 0) {
        return parsed.rows;
      }
    }
  } catch {
    // Ignore cache read error
  }

  let url = '';
  if (params.geoCoords) {
    url = `https://api.aladhan.com/v1/calendar/${year}/${month}?latitude=${params.geoCoords.latitude}&longitude=${params.geoCoords.longitude}&method=${params.methodId}`;
  } else {
    const cityObj = CITIES.find((c) => c.id === params.selectedCityId) ?? CITIES[0];
    url = `https://api.aladhan.com/v1/calendarByCity/${year}/${month}?city=${encodeURIComponent(
      cityObj.city
    )}&country=${encodeURIComponent(cityObj.country)}&method=${params.methodId}`;
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error('تعذّر تحميل التقويم');
  const json = await res.json();
  const list = Array.isArray(json?.data) ? json.data : [];
  const rows: CalendarDayRow[] = list.map(
    (entry: {
      timings: Record<string, string>;
      date: {
        readable: string;
        gregorian: {day: string};
        hijri: {day: string; month?: {ar?: string}; weekday?: {ar?: string}};
      };
    }) => ({
      dayNumber: Number(entry.date.gregorian.day),
      hijriDay: entry.date.hijri.day,
      hijriMonthAr: entry.date.hijri.month?.ar ?? '',
      gregorianReadable: entry.date.readable,
      weekdayAr: entry.date.hijri.weekday?.ar ?? '',
      fajr: entry.timings.Fajr,
      sunrise: entry.timings.Sunrise,
      dhuhr: entry.timings.Dhuhr,
      asr: entry.timings.Asr,
      maghrib: entry.timings.Maghrib,
      isha: entry.timings.Isha,
      isToday: Number(entry.date.gregorian.day) === todayDate,
    })
  );

  try {
    const payload: CalendarCachePayload = {cacheKey, rows};
    localStorage.setItem(LIVE_CALENDAR_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore cache write error
  }

  return rows;
}
