import {useEffect, useState} from 'react';
import {CalendarDays, Clock, Loader2, LocateFixed, Moon, RefreshCw, Sun, Sunrise, Sunset} from 'lucide-react';
import {CountryCitySelector} from '../components/CountryCitySelector';
import {HeritageLoader, HeritageSectionBanner} from '../components/HeritageFeedback';
import {HeartReminderStrip} from '../components/HeartReminderStrip';
import {CALCULATION_METHODS, CITIES} from '../data/cities';
import type {CalendarDayRow, GeoLocationCoords, PrayerScheduleData} from '../types';
import {
  formatToArabic12h,
  getCountdownToTime,
  getNextPrayer,
  PRAYER_LABELS,
  PRAYER_ORDER,
} from '../utils/prayer';

interface PrayerTimesPageProps {
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
  methodId: number;
  onSelectMethod: (methodId: number) => void;
  geoCoords: GeoLocationCoords | null;
  onUseGeoLocation: () => void;
  geoStatus: string | null;
  geoLoading: boolean;
  onClearGeoLocation: () => void;
  prayerData: PrayerScheduleData | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function PrayerTimesPage({
  selectedCityId,
  onSelectCity,
  methodId,
  onSelectMethod,
  geoCoords,
  onUseGeoLocation,
  geoStatus,
  geoLoading,
  onClearGeoLocation,
  prayerData,
  loading,
  error,
  onRetry,
}: PrayerTimesPageProps) {
  const [activeTab, setActiveTab] = useState<'today' | 'calendar'>('today');
  const [now, setNow] = useState(() => new Date());

  // Monthly Imsakiyah / Hijri Calendar state
  const [calendarRows, setCalendarRows] = useState<CalendarDayRow[]>([]);
  const [calendarLoading, setCalendarLoading] = useState(false);
  const [calendarError, setCalendarError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const fetchCalendar = async () => {
    setCalendarLoading(true);
    setCalendarError(null);
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const todayDate = today.getDate();

    try {
      let url = '';
      if (geoCoords) {
        url = `https://api.aladhan.com/v1/calendar/${year}/${month}?latitude=${geoCoords.latitude}&longitude=${geoCoords.longitude}&method=${methodId}`;
      } else {
        const cityObj = CITIES.find((c) => c.id === selectedCityId) ?? CITIES[0];
        url = `https://api.aladhan.com/v1/calendarByCity/${year}/${month}?city=${encodeURIComponent(
          cityObj.city
        )}&country=${encodeURIComponent(cityObj.country)}&method=${methodId}`;
      }
      const res = await fetch(url);
      if (!res.ok) throw new Error('تعذّر جلب التقويم');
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
      setCalendarRows(rows);
    } catch {
      setCalendarError('تعذّر تحميل الإمساكية والتقويم الشهري حالياً. أعد المحاولة لاحقاً.');
    } finally {
      setCalendarLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'calendar') {
      fetchCalendar();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, selectedCityId, methodId, geoCoords]);

  const nextPrayer = prayerData ? getNextPrayer(prayerData.timings, now) : null;
  const iftarCountdown = prayerData ? getCountdownToTime(prayerData.timings.Maghrib, now) : null;
  const suhoorCountdown = prayerData ? getCountdownToTime(prayerData.timings.Fajr, now) : null;
  const nextPrayerCountdown = nextPrayer ? getCountdownToTime(nextPrayer.time, now) : null;

  // Compute live solar arc progress between Fajr and Maghrib (0..1)
  const parseMinutes = (hhmm?: string): number | null => {
    if (!hhmm) return null;
    const m = hhmm.match(/(\d{1,2}):(\d{2})/);
    if (!m) return null;
    return Number(m[1]) * 60 + Number(m[2]);
  };
  const nowMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const fajrMin = parseMinutes(prayerData?.timings.Fajr);
  const maghribMin = parseMinutes(prayerData?.timings.Maghrib);
  const isDaytime =
    fajrMin !== null && maghribMin !== null && nowMinutes >= fajrMin && nowMinutes <= maghribMin;
  const solarProgress =
    fajrMin !== null && maghribMin !== null && maghribMin > fajrMin
      ? Math.max(0, Math.min(1, (nowMinutes - fajrMin) / (maghribMin - fajrMin)))
      : 0;
  const arcAngle = Math.PI - solarProgress * Math.PI;
  const sunX = 160 + Math.cos(arcAngle) * 124;
  const sunY = 128 - Math.sin(arcAngle) * 102;

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        title="مواقيت الصلاة والإمساكية"
        subtitle={
          prayerData
            ? `${prayerData.cityLabel} · ${prayerData.hijriDate}`
            : 'اختر مدينتك أو فعّل تحديد الموقع التلقائي'
        }
        themeClass="section-banner-prayer"
        icon={Clock}
      />

      <HeartReminderStrip reminderKey="prayer" label="تذكير الصلاة" />

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('today')}
          className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            activeTab === 'today'
              ? 'heritage-tab-active'
              : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>مواقيت اليوم</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('calendar')}
          className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
            activeTab === 'calendar'
              ? 'heritage-tab-active'
              : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
          }`}
        >
          <CalendarDays className="w-4 h-4" />
          <span>الإمساكية والتقويم</span>
        </button>
      </div>

      {/* Location & Method Controls */}
      <section className="heritage-card rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onUseGeoLocation}
            disabled={geoLoading}
            className={`min-h-[42px] px-3.5 rounded-xl text-xs font-bold border inline-flex items-center gap-2 transition-colors cursor-pointer ${
              geoCoords
                ? 'bg-gold-500/20 text-gold-700 dark:text-gold-300 border-gold-500/60'
                : 'bg-burgundy-800 text-gold-300 border-gold-400/50'
            }`}
          >
            {geoLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <LocateFixed className="w-4 h-4" />
            )}
            <span>{geoCoords ? 'تم تحديد موقعك تلقائياً' : 'تحديد الموقع تلقائياً'}</span>
          </button>

          {geoCoords && (
            <button
              type="button"
              onClick={onClearGeoLocation}
              className="min-h-[42px] px-3 rounded-xl heritage-card-soft text-xs font-semibold text-burgundy-900 dark:text-cream-200 cursor-pointer"
            >
              اختيار مدينة يدوياً
            </button>
          )}
        </div>

        {geoStatus && (
          <p className="text-[11px] text-gold-700 dark:text-gold-300">{geoStatus}</p>
        )}

        <div className="space-y-3">
          <CountryCitySelector
            idPrefix="prayer"
            selectedCityId={selectedCityId}
            onSelectCity={(cityId) => {
              onClearGeoLocation();
              onSelectCity(cityId);
            }}
          />

          <div>
            <label
              htmlFor="method-select"
              className="block text-xs font-bold text-gold-700 dark:text-gold-300 mb-1"
            >
              طريقة الحساب
            </label>
            <select
              id="method-select"
              value={methodId}
              onChange={(e) => onSelectMethod(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl heritage-card-soft text-sm font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer"
            >
              {CALCULATION_METHODS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {activeTab === 'today' ? (
        <>
          {/* Next Prayer + Live Iftar & Suhoor Countdowns */}
          {prayerData && nextPrayer && nextPrayerCountdown && iftarCountdown && suhoorCountdown && (
            <section className="space-y-3">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#17214d] via-[#2c2246] to-[#632f22] border border-gold-300/40 p-5 sm:p-6 text-center shadow-xl">
                {/* Live Fajr-to-Maghrib Solar Horizon Arc */}
                <div className="max-w-[320px] mx-auto -mt-1">
                  <svg viewBox="0 0 320 144" className="w-full h-auto" aria-hidden="true">
                    <defs>
                      <linearGradient id="dawnArcGrad" x1="0" y1="0" x2="320" y2="0">
                        <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.65" />
                        <stop offset="50%" stopColor="#fdba74" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#fb923c" stopOpacity="0.9" />
                      </linearGradient>
                    </defs>
                    <line x1="20" y1="128" x2="300" y2="128" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
                    <path
                      d="M 36 128 A 124 102 0 0 1 284 128"
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="3"
                      strokeDasharray="6 6"
                    />
                    {isDaytime && (
                      <path
                        d={`M 36 128 A 124 102 0 0 1 ${sunX.toFixed(1)} ${sunY.toFixed(1)}`}
                        fill="none"
                        stroke="url(#dawnArcGrad)"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    )}
                    <circle
                      cx={isDaytime ? sunX : 160}
                      cy={isDaytime ? sunY : 36}
                      r="11"
                      fill={isDaytime ? '#fdba74' : '#cbd5e1'}
                      opacity="0.28"
                    />
                    <circle
                      cx={isDaytime ? sunX : 160}
                      cy={isDaytime ? sunY : 36}
                      r="6"
                      fill={isDaytime ? '#ffedd5' : '#e2e8f0'}
                    />
                  </svg>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-orange-100/85 px-2 -mt-2 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Sunrise className="w-3.5 h-3.5 text-sky-300" />
                      {formatToArabic12h(prayerData.timings.Fajr)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      {isDaytime ? (
                        <Sun className="w-3.5 h-3.5 text-orange-300" />
                      ) : (
                        <Moon className="w-3.5 h-3.5 text-indigo-200" />
                      )}
                      {isDaytime ? 'مسار النهار' : 'سكون الليل'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Sunset className="w-3.5 h-3.5 text-orange-300" />
                      {formatToArabic12h(prayerData.timings.Maghrib)}
                    </span>
                  </div>
                </div>

                <div className="pt-4 space-y-1">
                  <p className="text-xs font-semibold text-orange-200/90">الصلاة القادمة</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                    {nextPrayer.label}
                  </h2>
                  <p className="text-sm font-semibold text-orange-100/85 tabular-nums">
                    موعد الأذان {formatToArabic12h(nextPrayer.time)}
                  </p>
                  <p
                    dir="ltr"
                    className="text-4xl sm:text-5xl font-bold text-orange-200 pt-2 tabular-nums tracking-wider"
                  >
                    {nextPrayerCountdown.formatted}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="heritage-card rounded-2xl p-4 text-center space-y-1">
                  <p className="text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1.5">
                    <Sunset className="w-3.5 h-3.5" />
                    <span>{iftarCountdown.passedToday ? 'إفطار الغد' : 'متبقي للإفطار'}</span>
                  </p>
                  <p
                    dir="ltr"
                    className="text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums"
                  >
                    {iftarCountdown.formatted}
                  </p>
                  <p className="text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums">
                    المغرب {formatToArabic12h(prayerData.timings.Maghrib)}
                  </p>
                </div>

                <div className="heritage-card rounded-2xl p-4 text-center space-y-1">
                  <p className="text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1.5">
                    <Sunrise className="w-3.5 h-3.5" />
                    <span>{suhoorCountdown.passedToday ? 'فجر الغد' : 'متبقي للفجر'}</span>
                  </p>
                  <p
                    dir="ltr"
                    className="text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums"
                  >
                    {suhoorCountdown.formatted}
                  </p>
                  <p className="text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums">
                    الفجر {formatToArabic12h(prayerData.timings.Fajr)}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Prayer Schedule List */}
          {loading && !prayerData ? (
            <div className="space-y-2.5">
              {Array.from({length: 6}).map((_, i) => (
                <div key={i} className="h-14 rounded-2xl heritage-card animate-pulse opacity-70" />
              ))}
            </div>
          ) : error ? (
            <div className="heritage-card rounded-2xl p-6 text-center space-y-3">
              <p className="text-sm text-burgundy-900 dark:text-cream-100">{error}</p>
              <button
                type="button"
                onClick={onRetry}
                className="min-h-[44px] px-5 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>إعادة المحاولة</span>
              </button>
            </div>
          ) : prayerData ? (
            <div className="heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden">
              {PRAYER_ORDER.map((key) => {
                const isNext = nextPrayer?.key === key;
                return (
                  <div
                    key={key}
                    className={`flex items-center justify-between px-4 sm:px-5 min-h-[58px] transition-colors ${
                      isNext
                        ? 'bg-gold-500/15 dark:bg-burgundy-800/85 text-gold-700 dark:text-gold-300'
                        : 'text-burgundy-900 dark:text-cream-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-display text-xl font-bold">{PRAYER_LABELS[key]}</span>
                      {isNext && <span className="text-[11px] font-bold">· القادمة</span>}
                    </div>
                    <span className="text-base font-bold tabular-nums">
                      {formatToArabic12h(prayerData.timings[key])}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : null}
        </>
      ) : (
        /* Monthly Imsakiyah & Hijri Calendar */
        <section className="space-y-3">
          {calendarLoading ? (
            <HeritageLoader label="جاري تحميل الإمساكية الشهرية..." />
          ) : calendarError ? (
            <div className="heritage-card rounded-2xl p-6 text-center space-y-3">
              <p className="text-sm text-burgundy-900 dark:text-cream-100">{calendarError}</p>
              <button
                type="button"
                onClick={fetchCalendar}
                className="heritage-btn-primary min-h-[44px] px-5 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>إعادة المحاولة</span>
              </button>
            </div>
          ) : (
            <div className="heritage-card rounded-2xl overflow-x-auto">
              <table className="w-full text-right text-xs min-w-[460px]">
                <thead className="bg-cream-200/70 dark:bg-burgundy-900 text-gold-700 dark:text-gold-300">
                  <tr>
                    <th className="py-3 px-3 font-bold">اليوم / الهجري</th>
                    <th className="py-3 px-2 font-bold">الفجر</th>
                    <th className="py-3 px-2 font-bold">الظهر</th>
                    <th className="py-3 px-2 font-bold">العصر</th>
                    <th className="py-3 px-2 font-bold">المغرب</th>
                    <th className="py-3 px-2 font-bold">العشاء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-600/15 dark:divide-gold-400/15">
                  {calendarRows.map((row) => (
                    <tr
                      key={row.dayNumber}
                      className={
                        row.isToday
                          ? 'bg-gold-500/20 dark:bg-burgundy-800 font-bold text-burgundy-900 dark:text-gold-300'
                          : 'text-burgundy-900 dark:text-cream-100'
                      }
                    >
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <div>
                          {row.hijriDay} {row.hijriMonthAr}
                          {row.isToday && ' · اليوم'}
                        </div>
                        <div className="text-[10px] opacity-70 tabular-nums">
                          {row.weekdayAr} · {row.dayNumber}
                        </div>
                      </td>
                      <td className="py-2.5 px-2 tabular-nums whitespace-nowrap">
                        {formatToArabic12h(row.fajr)}
                      </td>
                      <td className="py-2.5 px-2 tabular-nums whitespace-nowrap">
                        {formatToArabic12h(row.dhuhr)}
                      </td>
                      <td className="py-2.5 px-2 tabular-nums whitespace-nowrap">
                        {formatToArabic12h(row.asr)}
                      </td>
                      <td className="py-2.5 px-2 tabular-nums whitespace-nowrap font-bold">
                        {formatToArabic12h(row.maghrib)}
                      </td>
                      <td className="py-2.5 px-2 tabular-nums whitespace-nowrap">
                        {formatToArabic12h(row.isha)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      <p className="text-[11px] text-center text-brown-700 dark:text-cream-200/70 leading-relaxed">
        هذه المواقيت محسوبة فلكياً وفق الموقع وطريقة الحساب المختارة، وقد تختلف بدقيقة أو دقيقتين عن التقويم المحلي.
      </p>
    </div>
  );
}
