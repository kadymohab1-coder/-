import type {PrayerScheduleData} from '../types';

export const ADHAN_SETTINGS_KEY = 'noor_adhan_settings_v1';
export const ADHAN_CACHE_NAME = 'noor-adhan-audio-v1';

export type AdhanPrayerKey = 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';

export const ADHAN_PRAYER_AR: Record<AdhanPrayerKey, string> = {
  Fajr: 'الفجر',
  Dhuhr: 'الظهر',
  Asr: 'العصر',
  Maghrib: 'المغرب',
  Isha: 'العشاء',
};

export interface MuezzinOption {
  id: string;
  name: string;
  subtitle: string;
  url: string;
  isFajrSpecial?: boolean;
}

const CDN_BASE = 'https://cdn.jsdelivr.net/gh/abodehq/Athan-MP3@master/Sounds';

export const MUEZZIN_OPTIONS: MuezzinOption[] = [
  {
    id: 'makkah',
    name: 'أذان الحرم المكي',
    subtitle: 'المسجد الحرام — مكة المكرمة',
    url: `${CDN_BASE}/Athan%20Makkah.mp3`,
  },
  {
    id: 'alafasy',
    name: 'مشاري راشد العفاسي',
    subtitle: 'صوت خاشع ومؤثّر',
    url: `${CDN_BASE}/Athan%20Mishary%20Alafasi.mp3`,
  },
  {
    id: 'nasser',
    name: 'ناصر القطامي',
    subtitle: 'أذان نقي وعذب',
    url: `${CDN_BASE}/Athan%20Nasser%20Alqatami.mp3`,
  },
  {
    id: 'abdulbasit',
    name: 'عبد الباسط عبد الصمد',
    subtitle: 'الأذان المصري الخالد',
    url: `${CDN_BASE}/Athan%20Abed%20Albase6.mp3`,
  },
  {
    id: 'minshawi',
    name: 'محمد صديق المنشاوي',
    subtitle: 'خشوع وسكينة',
    url: `${CDN_BASE}/Athan%20Mohammad%20Almenshawy.mp3`,
  },
  {
    id: 'refat',
    name: 'الشيخ محمد رفعت',
    subtitle: 'صوت إذاعة القاهرة الكلاسيكي',
    url: `${CDN_BASE}/Athan%20Mohammad%20Ref3at.mp3`,
  },
];

export const FAJR_SPECIAL_MUEZZIN: MuezzinOption = {
  id: 'fajr_malek',
  name: 'أذان الفجر — مالك شيبة',
  subtitle: 'يتضمّن «الصلاة خير من النوم»',
  url: `${CDN_BASE}/Athan%20Al-fajer%20-%20Malek%20chebae.mp3`,
  isFajrSpecial: true,
};

export interface AdhanSettings {
  enabled: boolean;
  muezzinId: string;
  useFajrSpecial: boolean;
  volume: number; // 0.2 to 1.0
  playAtExactTime: boolean; // trigger Adhan even if pre-reminder offset > 0
}

export const DEFAULT_ADHAN_SETTINGS: AdhanSettings = {
  enabled: false,
  muezzinId: 'makkah',
  useFajrSpecial: true,
  volume: 0.95,
  playAtExactTime: true,
};

export function loadAdhanSettings(): AdhanSettings {
  try {
    const raw = localStorage.getItem(ADHAN_SETTINGS_KEY);
    if (!raw) return DEFAULT_ADHAN_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AdhanSettings>;
    const validId = MUEZZIN_OPTIONS.some((m) => m.id === parsed.muezzinId)
      ? (parsed.muezzinId as string)
      : DEFAULT_ADHAN_SETTINGS.muezzinId;
    const rawVol = Number(parsed.volume);
    const volume = Number.isFinite(rawVol) ? Math.min(1, Math.max(0.2, rawVol)) : 0.95;
    return {
      enabled: Boolean(parsed.enabled),
      muezzinId: validId,
      useFajrSpecial: parsed.useFajrSpecial !== false,
      volume,
      playAtExactTime: parsed.playAtExactTime !== false,
    };
  } catch {
    return DEFAULT_ADHAN_SETTINGS;
  }
}

export function saveAdhanSettings(settings: AdhanSettings): void {
  try {
    localStorage.setItem(ADHAN_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage error
  }
}

export function resolveMuezzin(settings: AdhanSettings, prayer?: AdhanPrayerKey): MuezzinOption {
  if (prayer === 'Fajr' && settings.useFajrSpecial) {
    return FAJR_SPECIAL_MUEZZIN;
  }
  return MUEZZIN_OPTIONS.find((m) => m.id === settings.muezzinId) ?? MUEZZIN_OPTIONS[0];
}

export async function isAudioCached(url: string): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) return false;
  try {
    const cache = await caches.open(ADHAN_CACHE_NAME);
    const match = await cache.match(url);
    return Boolean(match);
  } catch {
    return false;
  }
}

export async function cacheAdhanAudio(url: string): Promise<boolean> {
  if (typeof window === 'undefined' || !('caches' in window)) return false;
  try {
    const cache = await caches.open(ADHAN_CACHE_NAME);
    const existing = await cache.match(url);
    if (existing) return true;
    const res = await fetch(url, {mode: 'cors'});
    if (!res.ok) return false;
    await cache.put(url, res);
    // Ask browser to avoid evicting saved offline prayer assets on mobile
    if (navigator.storage && typeof navigator.storage.persist === 'function') {
      void navigator.storage.persist().catch(() => {});
    }
    return true;
  } catch {
    return false;
  }
}

export async function getPlayableAudioUrl(url: string): Promise<string> {
  if (typeof window !== 'undefined' && 'caches' in window) {
    try {
      const cache = await caches.open(ADHAN_CACHE_NAME);
      const match = await cache.match(url);
      if (match) {
        const blob = await match.blob();
        if (blob.size > 0) {
          return URL.createObjectURL(blob);
        }
      }
    } catch {
      // Fallback to direct CDN URL
    }
  }
  return url;
}

// Compute exact ms until next upcoming prayer time (for tight foreground/background wake timer)
export function getNextExactPrayerDelay(
  prayerData: PrayerScheduleData | null,
  now: Date
): {prayer: AdhanPrayerKey; delayMs: number; timeStr: string} | null {
  if (!prayerData) return null;
  const order: AdhanPrayerKey[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  let best: {prayer: AdhanPrayerKey; delayMs: number; timeStr: string} | null = null;

  for (const prayer of order) {
    const raw = prayerData.timings[prayer];
    if (!raw) continue;
    const clean = raw.trim().split(' ')[0];
    const [hStr, mStr] = clean.split(':');
    const h = Number(hStr);
    const m = Number(mStr);
    if (!Number.isFinite(h) || !Number.isFinite(m)) continue;

    const target = new Date(now);
    target.setHours(h, m, 0, 0);
    if (target.getTime() <= now.getTime()) {
      target.setDate(target.getDate() + 1);
    }
    const delayMs = target.getTime() - now.getTime();
    if (!best || delayMs < best.delayMs) {
      best = {prayer, delayMs, timeStr: clean};
    }
  }

  return best;
}

export function getExactDueAdhanPrayer(params: {
  prayerData: PrayerScheduleData | null;
  now: Date;
  sentKeys: Record<string, string>;
}): {dedupeKey: string; prayer: AdhanPrayerKey; prayerLabel: string; timeStr: string} | null {
  const {prayerData, now, sentKeys} = params;
  if (!prayerData) return null;
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const order: AdhanPrayerKey[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

  for (const prayer of order) {
    const raw = prayerData.timings[prayer];
    if (!raw) continue;
    const clean = raw.trim().split(' ')[0];
    const [hStr, mStr] = clean.split(':');
    const h = Number(hStr);
    const m = Number(mStr);
    if (!Number.isFinite(h) || !Number.isFinite(m)) continue;
    const pMin = h * 60 + m;
    const diff = nowMin - pMin;
    if (diff >= 0 && diff <= 2) {
      const dedupeKey = `${today}:adhan-exact:${prayer}`;
      if (!sentKeys[dedupeKey]) {
        return {
          dedupeKey,
          prayer,
          prayerLabel: ADHAN_PRAYER_AR[prayer],
          timeStr: clean,
        };
      }
    }
  }
  return null;
}

// Generate RFC-5545 .ics calendar file for the next 7 days of prayer times
// so the user's phone Calendar/Alarm app alerts them reliably even when PWA is fully closed.
export function buildPrayerCalendarIcs(prayerData: PrayerScheduleData, days = 7): string {
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Noor Ramadan//Prayer Times//AR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:مواقيت الصلاة — ${prayerData.cityLabel}`,
  ];

  const pad = (n: number) => String(n).padStart(2, '0');
  const order: AdhanPrayerKey[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const base = new Date();
  const stamp = `${base.getUTCFullYear()}${pad(base.getUTCMonth() + 1)}${pad(base.getUTCDate())}T${pad(base.getUTCHours())}${pad(base.getUTCMinutes())}${pad(base.getUTCSeconds())}Z`;

  for (let d = 0; d < days; d++) {
    const dayDate = new Date(base);
    dayDate.setDate(base.getDate() + d);
    const y = dayDate.getFullYear();
    const mo = pad(dayDate.getMonth() + 1);
    const da = pad(dayDate.getDate());

    for (const prayer of order) {
      const raw = prayerData.timings[prayer];
      if (!raw) continue;
      const clean = raw.trim().split(' ')[0];
      const [hStr, mStr] = clean.split(':');
      const h = Number(hStr);
      const m = Number(mStr);
      if (!Number.isFinite(h) || !Number.isFinite(m)) continue;

      const endTotal = h * 60 + m + 15;
      const eh = Math.floor(endTotal / 60) % 24;
      const em = endTotal % 60;
      const dtStart = `${y}${mo}${da}T${pad(h)}${pad(m)}00`;
      const dtEnd = `${y}${mo}${da}T${pad(eh)}${pad(em)}00`;
      const arName = ADHAN_PRAYER_AR[prayer];

      lines.push(
        'BEGIN:VEVENT',
        `UID:noor-${y}${mo}${da}-${prayer}@noor-ramadan.ai.studio`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${dtStart}`,
        `DTEND:${dtEnd}`,
        `SUMMARY:أذان صلاة ${arName}`,
        `DESCRIPTION:حان الآن موعد صلاة ${arName} (${prayerData.cityLabel}) — عبر تطبيق نور رمضان`,
        'BEGIN:VALARM',
        'TRIGGER:PT0M',
        'ACTION:DISPLAY',
        `DESCRIPTION:حان الآن موعد صلاة ${arName}`,
        'END:VALARM',
        'END:VEVENT'
      );
    }
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadPrayerCalendarIcs(prayerData: PrayerScheduleData, days = 7): void {
  const ics = buildPrayerCalendarIcs(prayerData, days);
  const blob = new Blob([ics], {type: 'text/calendar;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'noor-ramadan-prayer-times.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
