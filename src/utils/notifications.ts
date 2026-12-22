import type {
  NotificationSettings,
  PageId,
  PrayerScheduleData,
  ReminderId,
} from '../types';

export const NOTIFICATION_SETTINGS_KEY = 'noor_notification_settings_v1';
export const SENT_NOTIFICATIONS_KEY = 'noor_sent_notifications_v1';

export interface ReminderMeta {
  id: ReminderId;
  label: string;
  description: string;
  mode: 'time' | 'prayer_offset';
  defaultTime?: string;
  defaultOffsetMin?: number;
  offsetLabel?: string;
  targetPage: PageId;
}

export const BUILTIN_REMINDERS: ReminderMeta[] = [
  {
    id: 'prayer',
    label: 'تنبيهات مواقيت الصلاة',
    description: 'تذكير بالصلوات الخمس وفق موقعك وطريقة الحساب المختارة',
    mode: 'prayer_offset',
    defaultOffsetMin: 5,
    offsetLabel: 'قبل الأذان (دقائق)',
    targetPage: 'prayer',
  },
  {
    id: 'quran',
    label: 'تذكير قراءة القرآن',
    description: 'موعد يومي ثابت لقراءة وردك من المصحف الشريف',
    mode: 'time',
    defaultTime: '20:30',
    targetPage: 'quran',
  },
  {
    id: 'morning_azkar',
    label: 'تذكير أذكار الصباح',
    description: 'ابدأ يومك بالأذكار الصباحية الصحيحة',
    mode: 'time',
    defaultTime: '06:30',
    targetPage: 'azkar',
  },
  {
    id: 'evening_azkar',
    label: 'تذكير أذكار المساء',
    description: 'حصّن مساءك بأذكار المساء والسكينة',
    mode: 'time',
    defaultTime: '17:00',
    targetPage: 'azkar',
  },
  {
    id: 'good_deeds',
    label: 'تذكير الأعمال الصالحة',
    description: 'تذكير لطيف بأداء عمل خير أو متابعة مهام اليوم',
    mode: 'time',
    defaultTime: '14:00',
    targetPage: 'tasks',
  },
  {
    id: 'khatma',
    label: 'تذكير خطة الختمة',
    description: 'حافظ على تقدمك اليومي في الأجزاء الثلاثين',
    mode: 'time',
    defaultTime: '22:00',
    targetPage: 'khatma',
  },
  {
    id: 'suhoor',
    label: 'تذكير السحور',
    description: 'تذكير قبل أذان الفجر للاستعداد للسحور',
    mode: 'prayer_offset',
    defaultOffsetMin: 45,
    offsetLabel: 'قبل الفجر (دقائق)',
    targetPage: 'prayer',
  },
  {
    id: 'iftar',
    label: 'تذكير الإفطار',
    description: 'تذكير قبل أذان المغرب للدعاء والاستعداد للإفطار',
    mode: 'prayer_offset',
    defaultOffsetMin: 10,
    offsetLabel: 'قبل المغرب (دقائق)',
    targetPage: 'prayer',
  },
];

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  reminders: {
    prayer: {enabled: false, time: '00:00', offsetMinutes: 5},
    quran: {enabled: false, time: '20:30', offsetMinutes: 0},
    morning_azkar: {enabled: false, time: '06:30', offsetMinutes: 0},
    evening_azkar: {enabled: false, time: '17:00', offsetMinutes: 0},
    good_deeds: {enabled: false, time: '14:00', offsetMinutes: 0},
    khatma: {enabled: false, time: '22:00', offsetMinutes: 0},
    suhoor: {enabled: false, time: '03:30', offsetMinutes: 45},
    iftar: {enabled: false, time: '17:50', offsetMinutes: 10},
  },
  customReminders: [],
};

export function loadNotificationSettings(): NotificationSettings {
  try {
    const raw = localStorage.getItem(NOTIFICATION_SETTINGS_KEY);
    if (!raw) return DEFAULT_NOTIFICATION_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<NotificationSettings>;
    return {
      reminders: {
        ...DEFAULT_NOTIFICATION_SETTINGS.reminders,
        ...(parsed.reminders || {}),
      },
      customReminders: Array.isArray(parsed.customReminders) ? parsed.customReminders : [],
    };
  } catch {
    return DEFAULT_NOTIFICATION_SETTINGS;
  }
}

export function saveNotificationSettings(settings: NotificationSettings): void {
  try {
    localStorage.setItem(NOTIFICATION_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage failure
  }
}

export type BrowserPermissionState = 'granted' | 'denied' | 'default' | 'unsupported';

export function isBrowserNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getNotificationPermission(): BrowserPermissionState {
  if (!isBrowserNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

export async function requestNotificationPermission(): Promise<BrowserPermissionState> {
  if (!isBrowserNotificationSupported()) return 'unsupported';
  try {
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return getNotificationPermission();
  }
}

export async function showLocalNotification(payload: {
  title: string;
  body: string;
  tag: string;
  urgent?: boolean;
}): Promise<boolean> {
  if (!isBrowserNotificationSupported() || Notification.permission !== 'granted') {
    return false;
  }

  // Prefer Service Worker notifications (required for Android Chrome reliability)
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready;
      if (reg && typeof reg.showNotification === 'function') {
        const options: NotificationOptions & {
          renotify?: boolean;
          vibrate?: number[];
          actions?: Array<{action: string; title: string}>;
        } = {
          body: payload.body,
          icon: '/pwa-192x192.png',
          badge: '/pwa-192x192.png',
          tag: payload.tag,
          dir: 'rtl',
          lang: 'ar',
          renotify: Boolean(payload.urgent),
          requireInteraction: Boolean(payload.urgent),
          vibrate: payload.urgent ? [350, 150, 350, 150, 500] : [180, 100, 180],
          actions: [{action: 'open', title: 'فتح التطبيق'}],
        };
        await reg.showNotification(payload.title, options);
        return true;
      }
    } catch {
      // Fall through to standard Notification API
    }
  }

  try {
    new Notification(payload.title, {
      body: payload.body,
      icon: '/pwa-192x192.png',
      tag: payload.tag,
      dir: 'rtl',
      lang: 'ar',
    });
    return true;
  } catch {
    return false;
  }
}

export function loadSentKeys(): Record<string, string> {
  try {
    const raw = localStorage.getItem(SENT_NOTIFICATIONS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, string>;
    const today = getLocalDateKey(new Date());
    const pruned: Record<string, string> = {};
    Object.entries(parsed).forEach(([k, day]) => {
      if (day === today) pruned[k] = day;
    });
    return pruned;
  } catch {
    return {};
  }
}

export function saveSentKeys(map: Record<string, string>): void {
  try {
    localStorage.setItem(SENT_NOTIFICATIONS_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage failure
  }
}

export function getLocalDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseMinutes(hhmm: string): number | null {
  const cleaned = hhmm.trim().split(' ')[0];
  const parts = cleaned.split(':');
  if (parts.length < 2) return null;
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (!Number.isFinite(h) || !Number.isFinite(m) || h < 0 || h > 23 || m < 0 || m > 59) {
    return null;
  }
  return h * 60 + m;
}

export interface DueReminderEvent {
  dedupeKey: string;
  title: string;
  body: string;
  category: 'progress' | 'khatma' | 'azkar' | 'task' | 'system';
  targetPage: PageId;
}

const PRAYER_AR_NAMES: Record<'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha', string> = {
  Fajr: 'الفجر',
  Dhuhr: 'الظهر',
  Asr: 'العصر',
  Maghrib: 'المغرب',
  Isha: 'العشاء',
};

export function evaluateDueReminders(params: {
  settings: NotificationSettings;
  prayerData: PrayerScheduleData | null;
  now: Date;
  sentKeys: Record<string, string>;
}): DueReminderEvent[] {
  const {settings, prayerData, now, sentKeys} = params;
  const today = getLocalDateKey(now);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const due: DueReminderEvent[] = [];

  const isDueMinute = (targetMin: number) => {
    const normalized = ((targetMin % 1440) + 1440) % 1440;
    const diff = nowMin - normalized;
    return diff >= 0 && diff <= 2;
  };

  // Fixed-time built-in reminders
  const fixedItems: Array<{
    id: Exclude<ReminderId, 'prayer' | 'suhoor' | 'iftar'>;
    title: string;
    body: string;
    category: DueReminderEvent['category'];
    targetPage: PageId;
  }> = [
    {
      id: 'quran',
      title: 'حان وقت ورد القرآن الكريم',
      body: 'خصّص بضع دقائق الآن لتلاوة وردك اليومي من كتاب الله.',
      category: 'progress',
      targetPage: 'quran',
    },
    {
      id: 'morning_azkar',
      title: 'أذكار الصباح',
      body: 'ابدأ يومك بحفظ الله وذكره مع أذكار الصباح الصحيحة.',
      category: 'azkar',
      targetPage: 'azkar',
    },
    {
      id: 'evening_azkar',
      title: 'أذكار المساء',
      body: 'اغتنم وقت المساء بأذكار السكينة والتحصين.',
      category: 'azkar',
      targetPage: 'azkar',
    },
    {
      id: 'good_deeds',
      title: 'تذكير الأعمال الصالحة',
      body: 'تفقّد مهامك اليومية واغتنم فرصة لعمل صالح يسير.',
      category: 'task',
      targetPage: 'tasks',
    },
    {
      id: 'khatma',
      title: 'متابعة ختمة القرآن',
      body: 'لا تنسَ تسجيل تقدّمك اليومي في خطة الختمة.',
      category: 'khatma',
      targetPage: 'khatma',
    },
  ];

  fixedItems.forEach((item) => {
    const cfg = settings.reminders[item.id];
    if (!cfg?.enabled) return;
    const min = parseMinutes(cfg.time);
    if (min === null || !isDueMinute(min)) return;
    const key = `${today}:${item.id}:${cfg.time}`;
    if (sentKeys[key]) return;
    due.push({
      dedupeKey: key,
      title: item.title,
      body: item.body,
      category: item.category,
      targetPage: item.targetPage,
    });
  });

  // Prayer-based reminders (real prayer times only)
  if (prayerData) {
    const prayerCfg = settings.reminders.prayer;
    if (prayerCfg?.enabled) {
      (['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const).forEach((pKey) => {
        const pMin = parseMinutes(prayerData.timings[pKey]);
        if (pMin === null) return;
        const offset = Math.max(0, prayerCfg.offsetMinutes ?? 0);
        const triggerMin = pMin - offset;
        if (!isDueMinute(triggerMin)) return;
        const key = `${today}:prayer:${pKey}:${offset}`;
        if (sentKeys[key]) return;
        due.push({
          dedupeKey: key,
          title:
            offset > 0
              ? `اقترب موعد صلاة ${PRAYER_AR_NAMES[pKey]}`
              : `حان موعد صلاة ${PRAYER_AR_NAMES[pKey]}`,
          body:
            offset > 0
              ? `يتبقى ${offset} دقائق على أذان ${PRAYER_AR_NAMES[pKey]} (${prayerData.cityLabel}).`
              : `حان الآن موعد أذان ${PRAYER_AR_NAMES[pKey]} (${prayerData.cityLabel}).`,
          category: 'system',
          targetPage: 'prayer',
        });
      });
    }

    const suhoorCfg = settings.reminders.suhoor;
    if (suhoorCfg?.enabled) {
      const fajrMin = parseMinutes(prayerData.timings.Fajr);
      const offset = Math.max(10, suhoorCfg.offsetMinutes ?? 45);
      if (fajrMin !== null && isDueMinute(fajrMin - offset)) {
        const key = `${today}:suhoor:${offset}`;
        if (!sentKeys[key]) {
          due.push({
            dedupeKey: key,
            title: 'وقت السحور',
            body: `يتبقى ${offset} دقيقة على أذان الفجر — تسحروا فإن في السحور بركة.`,
            category: 'system',
            targetPage: 'prayer',
          });
        }
      }
    }

    const iftarCfg = settings.reminders.iftar;
    if (iftarCfg?.enabled) {
      const maghribMin = parseMinutes(prayerData.timings.Maghrib);
      const offset = Math.max(0, iftarCfg.offsetMinutes ?? 10);
      if (maghribMin !== null && isDueMinute(maghribMin - offset)) {
        const key = `${today}:iftar:${offset}`;
        if (!sentKeys[key]) {
          due.push({
            dedupeKey: key,
            title: offset > 0 ? 'اقترب موعد الإفطار' : 'حان موعد الإفطار',
            body:
              offset > 0
                ? `يتبقى ${offset} دقائق على أذان المغرب — اغتنم وقت الدعاء قبل الإفطار.`
                : 'حان الآن موعد أذان المغرب. تقبّل الله صيامكم وقيامكم.',
            category: 'system',
            targetPage: 'prayer',
          });
        }
      }
    }
  }

  // Custom schedules
  settings.customReminders.forEach((cr) => {
    if (!cr.enabled) return;
    const min = parseMinutes(cr.time);
    if (min === null || !isDueMinute(min)) return;
    const key = `${today}:custom:${cr.id}:${cr.time}`;
    if (sentKeys[key]) return;
    due.push({
      dedupeKey: key,
      title: cr.title,
      body: cr.note || 'تذكيرك الشخصي في نور رمضان.',
      category: 'system',
      targetPage: 'notifications',
    });
  });

  return due;
}
