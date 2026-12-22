import type {PrayerScheduleData} from '../types';

export const PRAYER_LABELS: Record<keyof PrayerScheduleData['timings'], string> = {
  Fajr: 'الفجر',
  Sunrise: 'الشروق',
  Dhuhr: 'الظهر',
  Asr: 'العصر',
  Maghrib: 'المغرب',
  Isha: 'العشاء',
};

export const PRAYER_ORDER: Array<keyof PrayerScheduleData['timings']> = [
  'Fajr',
  'Sunrise',
  'Dhuhr',
  'Asr',
  'Maghrib',
  'Isha',
];

function cleanTime(raw: string): string {
  return raw.split(' ')[0].trim();
}

export function formatToArabic12h(time24: string): string {
  const clean = cleanTime(time24);
  const [hStr, mStr] = clean.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return clean;
  const period = h >= 12 ? 'م' : 'ص';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function getNextPrayer(
  timings: PrayerScheduleData['timings'],
  now: Date = new Date()
): {key: keyof PrayerScheduleData['timings']; label: string; time: string; remainingText: string} {
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  for (const key of PRAYER_ORDER) {
    if (key === 'Sunrise') continue;
    const clean = cleanTime(timings[key]);
    const [hStr, mStr] = clean.split(':');
    const prayerMinutes = Number(hStr) * 60 + Number(mStr);
    if (prayerMinutes > nowMinutes) {
      const diff = prayerMinutes - nowMinutes;
      const hrs = Math.floor(diff / 60);
      const mins = diff % 60;
      const remainingText =
        hrs > 0
          ? `بعد ${hrs} ساعة و${mins} دقيقة`
          : mins > 0
            ? `بعد ${mins} دقيقة`
            : 'الآن';
      return {key, label: PRAYER_LABELS[key], time: clean, remainingText};
    }
  }

  // Fallback to next day's Fajr
  const fajrClean = cleanTime(timings.Fajr);
  const [hStr, mStr] = fajrClean.split(':');
  const fajrMinutes = Number(hStr) * 60 + Number(mStr);
  const diff = 24 * 60 - nowMinutes + fajrMinutes;
  const hrs = Math.floor(diff / 60);
  const mins = diff % 60;
  return {
    key: 'Fajr',
    label: PRAYER_LABELS.Fajr,
    time: fajrClean,
    remainingText: `بعد ${hrs} ساعة و${mins} دقيقة`,
  };
}

export function getFallbackHijriDate(): string {
  try {
    return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat('ar', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  }
}

export function getArabicGregorianDate(): string {
  return new Intl.DateTimeFormat('ar', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}

export function getDaysUntilEid(): {
  days: number;
  label: string;
  heroTitle: string;
  heroSubtitle: string;
  hijriMonth: number;
  hijriDay: number;
  isRamadan: boolean;
} {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
      month: 'numeric',
      day: 'numeric',
    }).formatToParts(new Date());
    const month = Number(parts.find((p) => p.type === 'month')?.value ?? 1);
    const day = Number(parts.find((p) => p.type === 'day')?.value ?? 1);

    if (month === 9) {
      const remaining = Math.max(1, 30 - day + 1);
      return {
        days: remaining,
        label:
          remaining === 1
            ? 'غداً عيد الفطر المبارك بإذن الله'
            : `متبقي ${remaining} يوماً على عيد الفطر`,
        heroTitle: 'رمضان مبارك، نورٌ وطمأنينة',
        heroSubtitle:
          'تقبل الله منا ومنكم الصيام والقيام وصالح الأعمال. ابدأ يومك بالذكر وتلاوة كتاب الله.',
        hijriMonth: month,
        hijriDay: day,
        isRamadan: true,
      };
    }

    if (month === 10 && day <= 3) {
      return {
        days: 0,
        label: 'عيد فطر مبارك، تقبل الله طاعاتكم',
        heroTitle: 'عيد فطر مبارك',
        heroSubtitle: 'أعاده الله علينا وعليكم بالخير واليمن والبركات.',
        hijriMonth: month,
        hijriDay: day,
        isRamadan: false,
      };
    }

    // Approximate days remaining until 1 Ramadan
    let monthsUntilRamadan = 0;
    if (month < 9) {
      monthsUntilRamadan = 9 - month - 1;
    } else {
      monthsUntilRamadan = 12 - month + 8;
    }
    const approxDays = Math.max(1, Math.round(monthsUntilRamadan * 29.5 + (30 - day)));
    return {
      days: approxDays,
      label: `متبقي نحو ${approxDays} يوماً على شهر رمضان المبارك`,
      heroTitle: 'أهلاً بك في نور رمضان',
      heroSubtitle:
        'استعد للشهر المبارك بالقرآن والأذكار والصلوات. اللهم بلغنا رمضان لا فاقدين ولا مفقودين.',
      hijriMonth: month,
      hijriDay: day,
      isRamadan: false,
    };
  } catch {
    return {
      days: 0,
      label: 'أيام مباركة وتقبل الله الطاعات',
      heroTitle: 'أهلاً بك في نور رمضان',
      heroSubtitle: 'رفيقك إلى الطاعة والذكر وتلاوة القرآن الكريم.',
      hijriMonth: 7,
      hijriDay: 1,
      isRamadan: false,
    };
  }
}

export function getCountdownToTime(
  time24: string,
  now: Date = new Date()
): {formatted: string; passedToday: boolean; totalSeconds: number} {
  const clean = cleanTime(time24);
  const [hStr, mStr] = clean.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) {
    return {formatted: '00:00:00', passedToday: false, totalSeconds: 0};
  }
  const target = new Date(now);
  target.setHours(h, m, 0, 0);
  let passedToday = false;
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 1);
    passedToday = true;
  }
  const diffSec = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  const hrs = Math.floor(diffSec / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;
  return {
    formatted: `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
    passedToday,
    totalSeconds: diffSec,
  };
}
