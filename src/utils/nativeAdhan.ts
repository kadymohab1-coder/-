import {Capacitor} from '@capacitor/core';
import {LocalNotifications} from '@capacitor/local-notifications';
import type {LocalNotificationSchema} from '@capacitor/local-notifications';
import type {NotificationSettings, PrayerScheduleData} from '../types';
import {
  ADHAN_PRAYER_AR,
  FAJR_SPECIAL_MUEZZIN,
  MUEZZIN_OPTIONS,
} from './adhan';
import type {AdhanPrayerKey, AdhanSettings} from './adhan';

// Numeric notification ID ranges managed by Noor Ramadan so we can reschedule safely
const ADHAN_ID_BASE = 51000; // Exact Adhan voice alarms (next 7 days x 5 prayers = 35)
const PRAYER_OFFSET_ID_BASE = 52000; // Pre-prayer reminder offsets
const RAMADAN_ID_BASE = 53000; // Suhoor & Iftar reminders
const TEST_NOTIFICATION_ID = 59901;

// Android res/raw/<name>.mp3 resource names (lowercase, underscores only)
export const MUEZZIN_RAW_SOUND_MAP: Record<string, string> = {
  makkah: 'adhan_makkah.mp3',
  alafasy: 'adhan_alafasy.mp3',
  nasser: 'adhan_nasser.mp3',
  abdulbasit: 'adhan_abdulbasit.mp3',
  minshawi: 'adhan_minshawi.mp3',
  refat: 'adhan_refat.mp3',
  fajr_malek: 'adhan_fajr_malek.mp3',
};

export function isNativeApp(): boolean {
  return Capacitor.isNativePlatform();
}

export function isNativeAndroid(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
}

function getChannelId(muezzinId: string): string {
  return `noor_adhan_${muezzinId}`;
}

function getSoundFile(muezzinId: string): string {
  return MUEZZIN_RAW_SOUND_MAP[muezzinId] ?? MUEZZIN_RAW_SOUND_MAP.makkah;
}

export interface NativePermissionResult {
  notificationsGranted: boolean;
  exactAlarmsGranted: boolean;
}

export async function ensureNativeAdhanPermissions(
  promptExactSetting = false
): Promise<NativePermissionResult> {
  if (!isNativeApp()) {
    return {notificationsGranted: false, exactAlarmsGranted: false};
  }

  let notificationsGranted = false;
  let exactAlarmsGranted = true;

  try {
    const current = await LocalNotifications.checkPermissions();
    if (current.display === 'granted') {
      notificationsGranted = true;
    } else {
      const requested = await LocalNotifications.requestPermissions();
      notificationsGranted = requested.display === 'granted';
    }
  } catch {
    notificationsGranted = false;
  }

  if (isNativeAndroid()) {
    try {
      const exact = await LocalNotifications.checkExactNotificationSetting();
      exactAlarmsGranted = exact.exact_alarm === 'granted';
      if (!exactAlarmsGranted && promptExactSetting) {
        const updated = await LocalNotifications.changeExactNotificationSetting();
        exactAlarmsGranted = updated.exact_alarm === 'granted';
      }
    } catch {
      // Older Android versions allow exact alarms by default
      exactAlarmsGranted = true;
    }
  }

  return {notificationsGranted, exactAlarmsGranted};
}

async function ensureAdhanChannels(adhanSettings: AdhanSettings): Promise<void> {
  if (!isNativeAndroid()) return;

  const targetIds = new Set<string>([adhanSettings.muezzinId]);
  if (adhanSettings.useFajrSpecial) {
    targetIds.add(FAJR_SPECIAL_MUEZZIN.id);
  }

  for (const id of targetIds) {
    const meta =
      id === FAJR_SPECIAL_MUEZZIN.id
        ? FAJR_SPECIAL_MUEZZIN
        : MUEZZIN_OPTIONS.find((m) => m.id === id) ?? MUEZZIN_OPTIONS[0];

    try {
      await LocalNotifications.createChannel({
        id: getChannelId(meta.id),
        name: `أذان الصلاة — ${meta.name}`,
        description: 'تنبيهات مواقيت الصلاة بصوت المؤذن حتى عند إغلاق التطبيق',
        importance: 5,
        visibility: 1,
        sound: getSoundFile(meta.id),
        vibration: true,
        lights: true,
        lightColor: '#D4AF5A',
      });
    } catch {
      // Ignore if channel already exists with immutable settings
    }
  }

  // Separate lighter channel for pre-prayer / Suhoor / Iftar reminders
  try {
    await LocalNotifications.createChannel({
      id: 'noor_reminders_general',
      name: 'تذكيرات نور رمضان',
      description: 'تذكيرات قبل الصلاة والسحور والإفطار',
      importance: 4,
      visibility: 1,
      vibration: true,
    });
  } catch {
    // Ignore
  }
}

async function cancelManagedNotifications(): Promise<void> {
  try {
    const pending = await LocalNotifications.getPending();
    const toCancel = pending.notifications
      .filter((n) => n.id >= ADHAN_ID_BASE && n.id < TEST_NOTIFICATION_ID)
      .map((n) => ({id: n.id}));
    if (toCancel.length > 0) {
      await LocalNotifications.cancel({notifications: toCancel});
    }
  } catch {
    // Ignore
  }
}

function parsePrayerDate(baseDate: Date, hhmm: string): Date | null {
  const clean = hhmm.trim().split(' ')[0];
  const [hStr, mStr] = clean.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
  const d = new Date(baseDate);
  d.setHours(h, m, 0, 0);
  return d;
}

export interface NativeScheduleSummary {
  native: boolean;
  scheduledCount: number;
  notificationsGranted: boolean;
  exactAlarmsGranted: boolean;
}

/**
 * Schedules exact native AlarmManager prayer notifications for the next 7 days.
 * Runs only inside Capacitor native Android/iOS apps; safe no-op on web/PWA.
 */
export async function syncNativeAdhanAlarms(params: {
  prayerData: PrayerScheduleData | null;
  adhanSettings: AdhanSettings;
  notifSettings: NotificationSettings;
  days?: number;
}): Promise<NativeScheduleSummary> {
  if (!isNativeApp()) {
    return {
      native: false,
      scheduledCount: 0,
      notificationsGranted: false,
      exactAlarmsGranted: false,
    };
  }

  const {prayerData, adhanSettings, notifSettings, days = 7} = params;
  const perms = await ensureNativeAdhanPermissions(false);

  await cancelManagedNotifications();

  if (!prayerData || !perms.notificationsGranted) {
    return {
      native: true,
      scheduledCount: 0,
      ...perms,
    };
  }

  await ensureAdhanChannels(adhanSettings);

  const notifications: LocalNotificationSchema[] = [];
  const nowMs = Date.now() + 5000; // only schedule strictly future events
  const prayerOrder: AdhanPrayerKey[] = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const baseDate = new Date();
  const cityText = prayerData.cityLabel ? ` (${prayerData.cityLabel})` : '';

  let adhanIdx = 0;
  let offsetIdx = 0;
  let ramadanIdx = 0;

  for (let d = 0; d < days; d++) {
    const dayDate = new Date(baseDate);
    dayDate.setDate(baseDate.getDate() + d);

    for (const prayer of prayerOrder) {
      const raw = prayerData.timings[prayer];
      if (!raw) continue;
      const target = parsePrayerDate(dayDate, raw);
      if (!target) continue;

      const arName = ADHAN_PRAYER_AR[prayer];

      // 1) Exact Adhan voice alarm (uses dedicated Android res/raw muezzin channel)
      if (adhanSettings.enabled && target.getTime() > nowMs) {
        const useFajr = prayer === 'Fajr' && adhanSettings.useFajrSpecial;
        const chosenId = useFajr ? FAJR_SPECIAL_MUEZZIN.id : adhanSettings.muezzinId;
        notifications.push({
          id: ADHAN_ID_BASE + adhanIdx++,
          title: `حان الآن موعد أذان ${arName}`,
          body: `دخول وقت صلاة ${arName}${cityText}`,
          channelId: getChannelId(chosenId),
          sound: getSoundFile(chosenId),
          schedule: {
            at: target,
            allowWhileIdle: true,
          },
          extra: {
            targetPage: 'prayer',
            prayer,
            muezzinId: chosenId,
          },
        });
      }

      // 2) Pre-prayer reminder offset
      const prayerCfg = notifSettings.reminders.prayer;
      if (prayerCfg?.enabled && (prayerCfg.offsetMinutes ?? 0) > 0) {
        const reminderTime = new Date(target.getTime() - prayerCfg.offsetMinutes * 60 * 1000);
        if (reminderTime.getTime() > nowMs) {
          notifications.push({
            id: PRAYER_OFFSET_ID_BASE + offsetIdx++,
            title: `اقترب موعد صلاة ${arName}`,
            body: `يتبقى ${prayerCfg.offsetMinutes} دقائق على أذان ${arName}${cityText}`,
            channelId: 'noor_reminders_general',
            schedule: {
              at: reminderTime,
              allowWhileIdle: true,
            },
            extra: {
              targetPage: 'prayer',
              prayer,
            },
          });
        }
      }
    }

    // 3) Suhoor reminder
    if (notifSettings.reminders.suhoor?.enabled && prayerData.timings.Fajr) {
      const fajr = parsePrayerDate(dayDate, prayerData.timings.Fajr);
      const offset = Math.max(10, notifSettings.reminders.suhoor.offsetMinutes ?? 45);
      if (fajr) {
        const suhoorTime = new Date(fajr.getTime() - offset * 60 * 1000);
        if (suhoorTime.getTime() > nowMs) {
          notifications.push({
            id: RAMADAN_ID_BASE + ramadanIdx++,
            title: 'وقت السحور',
            body: `يتبقى ${offset} دقيقة على أذان الفجر — تسحّروا فإن في السحور بركة.`,
            channelId: 'noor_reminders_general',
            schedule: {
              at: suhoorTime,
              allowWhileIdle: true,
            },
            extra: {targetPage: 'prayer'},
          });
        }
      }
    }

    // 4) Iftar reminder
    if (notifSettings.reminders.iftar?.enabled && prayerData.timings.Maghrib) {
      const maghrib = parsePrayerDate(dayDate, prayerData.timings.Maghrib);
      const offset = Math.max(0, notifSettings.reminders.iftar.offsetMinutes ?? 10);
      if (maghrib) {
        const iftarTime = new Date(maghrib.getTime() - offset * 60 * 1000);
        if (iftarTime.getTime() > nowMs) {
          notifications.push({
            id: RAMADAN_ID_BASE + ramadanIdx++,
            title: offset > 0 ? 'اقترب موعد الإفطار' : 'حان موعد الإفطار',
            body:
              offset > 0
                ? `يتبقى ${offset} دقائق على أذان المغرب — اغتنم وقت الدعاء.`
                : 'حان الآن موعد أذان المغرب. تقبّل الله صيامكم وقيامكم.',
            channelId: 'noor_reminders_general',
            schedule: {
              at: iftarTime,
              allowWhileIdle: true,
            },
            extra: {targetPage: 'prayer'},
          });
        }
      }
    }
  }

  if (notifications.length > 0) {
    await LocalNotifications.schedule({notifications});
  }

  return {
    native: true,
    scheduledCount: notifications.length,
    ...perms,
  };
}

/**
 * Fires a native Android notification 3 seconds from now using the chosen muezzin's
 * sound channel so the user can test background Adhan audio with the screen locked.
 */
export async function scheduleNativeAdhanTest(adhanSettings: AdhanSettings): Promise<boolean> {
  if (!isNativeApp()) return false;
  const perms = await ensureNativeAdhanPermissions(true);
  if (!perms.notificationsGranted) return false;
  await ensureAdhanChannels(adhanSettings);

  const meta =
    MUEZZIN_OPTIONS.find((m) => m.id === adhanSettings.muezzinId) ?? MUEZZIN_OPTIONS[0];
  await LocalNotifications.schedule({
    notifications: [
      {
        id: TEST_NOTIFICATION_ID,
        title: `تجربة الأذان — ${meta.name}`,
        body: 'تم تفعيل منبّه الأذان الأصلي بنجاح ويعمل حتى عند إغلاق التطبيق.',
        channelId: getChannelId(meta.id),
        sound: getSoundFile(meta.id),
        schedule: {
          at: new Date(Date.now() + 3000),
          allowWhileIdle: true,
        },
        extra: {targetPage: 'prayer'},
      },
    ],
  });
  return true;
}
