import {useEffect, useMemo, useState} from 'react';
import {
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  Copy,
  HandHeart,
  MoonStar,
  Radio,
  RefreshCw,
  ScrollText,
  Share2,
  Sparkles,
  Sunrise,
  Sunset,
} from 'lucide-react';
import {HeritageLoader, HeritageSectionBanner} from '../components/HeritageFeedback';
import {HeartRemindersCard} from '../components/HeartReminderStrip';
import {ShareCardModal} from '../components/ShareCardModal';
import type {ShareCardPayload} from '../utils/shareCard';
import type {
  CalendarDayRow,
  DailyTask,
  GeoLocationCoords,
  KhatmaPlan,
  PageId,
  PrayerScheduleData,
} from '../types';
import {
  fetchLiveDailyHadith,
  fetchLiveDailyVerse,
  fetchLiveMonthlyCalendar,
  getDailyDua,
} from '../utils/liveContent';
import type {LiveDailyHadith, LiveDailyVerse} from '../utils/liveContent';
import {
  formatToArabic12h,
  getArabicGregorianDate,
  getCountdownToTime,
  getDaysUntilEid,
  getFallbackHijriDate,
  getNextPrayer,
} from '../utils/prayer';

interface LivePageProps {
  prayerData: PrayerScheduleData | null;
  prayerLoading: boolean;
  selectedCityId: string;
  methodId: number;
  geoCoords: GeoLocationCoords | null;
  tasks: DailyTask[];
  completedAzkarCount: number;
  totalAzkarCount: number;
  activeKhatma: KhatmaPlan;
  onNavigate: (page: PageId) => void;
  onOpenSurah: (surahNumber: number, ayahNumber?: number | null) => void;
}

export function LivePage({
  prayerData,
  prayerLoading,
  selectedCityId,
  methodId,
  geoCoords,
  tasks,
  completedAzkarCount,
  totalAzkarCount,
  activeKhatma,
  onNavigate,
  onOpenSurah,
}: LivePageProps) {
  const [activeTab, setActiveTab] = useState<'live' | 'calendar'>('live');
  const [now, setNow] = useState(() => new Date());

  const [verse, setVerse] = useState<LiveDailyVerse | null>(null);
  const [verseLoading, setVerseLoading] = useState(true);
  const [verseError, setVerseError] = useState<string | null>(null);

  const [hadith, setHadith] = useState<LiveDailyHadith | null>(null);
  const [hadithLoading, setHadithLoading] = useState(true);
  const [hadithError, setHadithError] = useState<string | null>(null);

  const [calendarRows, setCalendarRows] = useState<CalendarDayRow[]>([]);
  const [calendarLoading, setCalendarLoading] = useState(false);
  const [calendarError, setCalendarError] = useState<string | null>(null);

  const [copiedDua, setCopiedDua] = useState(false);
  const [sharePayload, setSharePayload] = useState<ShareCardPayload | null>(null);

  // Real live digital clock ticking every second
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const loadVerse = async (force = false) => {
    setVerseLoading(true);
    setVerseError(null);
    try {
      const result = await fetchLiveDailyVerse(force);
      setVerse(result);
    } catch {
      setVerseError('تعذّر جلب آية اليوم من الخادم حالياً.');
    } finally {
      setVerseLoading(false);
    }
  };

  const loadHadith = async (force = false) => {
    setHadithLoading(true);
    setHadithError(null);
    try {
      const result = await fetchLiveDailyHadith(force);
      setHadith(result);
    } catch {
      setHadithError('تعذّر جلب حديث اليوم من الخادم حالياً.');
    } finally {
      setHadithLoading(false);
    }
  };

  const loadCalendar = async () => {
    setCalendarLoading(true);
    setCalendarError(null);
    try {
      const rows = await fetchLiveMonthlyCalendar({selectedCityId, methodId, geoCoords});
      setCalendarRows(rows);
    } catch {
      setCalendarError('تعذّر تحميل التقويم الشهري حالياً.');
    } finally {
      setCalendarLoading(false);
    }
  };

  useEffect(() => {
    void loadVerse();
    void loadHadith();
  }, []);

  useEffect(() => {
    if (activeTab === 'calendar') {
      void loadCalendar();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, selectedCityId, methodId, geoCoords]);

  const eidInfo = getDaysUntilEid();
  const hijriDate = prayerData?.hijriDate || getFallbackHijriDate();
  const gregorianDate = prayerData?.gregorianDate || getArabicGregorianDate();
  const nextPrayer = prayerData ? getNextPrayer(prayerData.timings, now) : null;
  const nextPrayerCountdown = nextPrayer ? getCountdownToTime(nextPrayer.time, now) : null;
  const iftarCountdown = prayerData ? getCountdownToTime(prayerData.timings.Maghrib, now) : null;
  const suhoorCountdown = prayerData ? getCountdownToTime(prayerData.timings.Fajr, now) : null;

  const dailyDua = useMemo(() => getDailyDua(now), [now.getDate(), now.getMonth()]); // eslint-disable-line react-hooks/exhaustive-deps

  const clockHours = now.getHours();
  const clockPeriod = clockHours >= 12 ? 'م' : 'ص';
  const clockH12 = String(clockHours % 12 === 0 ? 12 : clockHours % 12).padStart(2, '0');
  const clockMin = String(now.getMinutes()).padStart(2, '0');
  const clockSec = String(now.getSeconds()).padStart(2, '0');

  const pendingTasks = tasks.filter((t) => !t.completed).length;
  const remainingAzkar = Math.max(0, totalAzkarCount - completedAzkarCount);
  const completedJuz = activeKhatma.completedJuz.length;

  const dayProgressPct = useMemo(() => {
    const mins = now.getHours() * 60 + now.getMinutes();
    if (!prayerData?.timings?.Fajr || !prayerData?.timings?.Maghrib) {
      return Math.min(100, Math.max(2, Math.round((mins / 1440) * 100)));
    }
    const parseMin = (t: string) => {
      const m = t.match(/(\d{1,2}):(\d{2})/);
      return m ? Number(m[1]) * 60 + Number(m[2]) : null;
    };
    const fajr = parseMin(prayerData.timings.Fajr);
    const maghrib = parseMin(prayerData.timings.Maghrib);
    if (fajr === null || maghrib === null || maghrib <= fajr) {
      return Math.min(100, Math.max(2, Math.round((mins / 1440) * 100)));
    }
    if (mins < fajr) return 0;
    if (mins > maghrib) return 100;
    return Math.round(((mins - fajr) / (maghrib - fajr)) * 100);
  }, [now, prayerData]);

  const handleCopyDua = async () => {
    try {
      await navigator.clipboard.writeText(dailyDua.text);
      setCopiedDua(true);
      window.setTimeout(() => setCopiedDua(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        title="نور رمضان لايف"
        subtitle="الساعة الحية والعدّادات التلقائية والمحتوى اليومي من مصادر موثوقة"
        meta={
          eidInfo.isRamadan
            ? `اليوم ${eidInfo.hijriDay} من رمضان المبارك`
            : `${hijriDate}`
        }
        themeClass="section-banner-live"
        icon={Radio}
      />

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('live')}
          className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeTab === 'live'
              ? 'heritage-tab-active'
              : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
          }`}
        >
          <Radio className="w-4 h-4" />
          <span>اللوحة الحية</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('calendar')}
          className={`min-h-[44px] px-3 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            activeTab === 'calendar'
              ? 'heritage-tab-active'
              : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
          }`}
        >
          <CalendarDays className="w-4 h-4" />
          <span>تقويم الشهر</span>
        </button>
      </div>

      {activeTab === 'live' ? (
        <div className="space-y-4">
          {/* Studio Broadcast Live Digital Clock & Progress */}
          <section className="relative overflow-hidden rounded-3xl border border-gold-400/35 bg-gradient-to-br from-[#0e1422] via-[#131a2c] to-[#1f121b] p-5 sm:p-7 text-center shadow-2xl space-y-4">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.07] pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 18% 20%, rgba(244,63,94,0.8) 0%, transparent 45%), radial-gradient(circle at 82% 80%, rgba(226,197,116,0.65) 0%, transparent 45%)',
              }}
            />

            <div className="relative flex items-center justify-between gap-2 text-[11px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-rose-300">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span>بث حي مباشر</span>
              </span>
              <span className="text-cream-100/85 truncate max-w-[60%]">
                {prayerData?.cityLabel || 'التوقيت المحلي للجهاز'}
              </span>
            </div>

            <div
              dir="ltr"
              className="relative font-mono text-[clamp(2.6rem,11vw,4.6rem)] font-bold tracking-wider text-cream-50 tabular-nums leading-none py-1"
            >
              <span>{clockH12}</span>
              <span className="text-rose-400 mx-0.5">:</span>
              <span>{clockMin}</span>
              <span className="text-gold-300 text-[0.58em] align-top ml-1.5">
                {clockSec}
              </span>
              <span className="font-sans text-base sm:text-xl font-bold text-rose-200/90 ml-2 align-middle">
                {clockPeriod}
              </span>
            </div>

            <div className="relative flex items-center justify-center gap-2 flex-wrap text-xs sm:text-sm text-cream-200/85">
              <span className="font-bold text-cream-50">{hijriDate}</span>
              <span aria-hidden="true" className="text-rose-300/70">·</span>
              <span>{gregorianDate}</span>
            </div>

            <div className="relative pt-2 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-cream-200/75 tabular-nums">
                <span>{prayerData ? 'تقدّم النهار (الفجر ← المغرب)' : 'تقدّم اليوم'}</span>
                <span className="font-bold text-gold-300">{dayProgressPct}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-rose-500 via-amber-300 to-gold-300 transition-transform duration-500 origin-right"
                  style={{transform: `scaleX(${Math.max(0.02, dayProgressPct / 100)})`}}
                />
              </div>
            </div>

            <p className="relative text-xs font-bold text-gold-300 pt-0.5">
              {eidInfo.isRamadan
                ? `اليوم ${eidInfo.hijriDay} من شهر رمضان المبارك · ${eidInfo.label}`
                : eidInfo.label}
            </p>
          </section>

          {/* 3 Live Auto-Updating Countdowns */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="heritage-card rounded-2xl p-4 space-y-1.5 text-center">
              <div className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-gold-700 dark:text-gold-300">
                <Clock className="w-4 h-4" />
                <span>{nextPrayer ? `الصلاة القادمة: ${nextPrayer.label}` : 'الصلاة القادمة'}</span>
              </div>
              <p dir="ltr" className="font-mono text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
                {prayerLoading && !prayerData ? '--:--:--' : nextPrayerCountdown?.formatted ?? '—'}
              </p>
              <p className="text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums">
                {nextPrayer ? formatToArabic12h(nextPrayer.time) : 'تحقق من إعدادات المدينة'}
              </p>
            </div>

            <div className="heritage-card rounded-2xl p-4 space-y-1.5 text-center">
              <div className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-gold-700 dark:text-gold-300">
                <Sunset className="w-4 h-4" />
                <span>العد التنازلي للإفطار (المغرب)</span>
              </div>
              <p dir="ltr" className="font-mono text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
                {prayerLoading && !prayerData ? '--:--:--' : iftarCountdown?.formatted ?? '—'}
              </p>
              <p className="text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums">
                {prayerData ? formatToArabic12h(prayerData.timings.Maghrib) : '—'}
              </p>
            </div>

            <div className="heritage-card rounded-2xl p-4 space-y-1.5 text-center">
              <div className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-gold-700 dark:text-gold-300">
                <Sunrise className="w-4 h-4" />
                <span>العد التنازلي للسحور (الفجر)</span>
              </div>
              <p dir="ltr" className="font-mono text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
                {prayerLoading && !prayerData ? '--:--:--' : suhoorCountdown?.formatted ?? '—'}
              </p>
              <p className="text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums">
                {prayerData ? formatToArabic12h(prayerData.timings.Fajr) : '—'}
              </p>
            </div>
          </section>

          {/* Daily Quran Verse (Trusted AlQuran Cloud API) */}
          <section className="heritage-card-elevated rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-gold-700 dark:text-gold-300">
                <BookOpen className="w-4 h-4" />
                <span>آية اليوم</span>
              </div>
              {verse && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSharePayload({
                        theme: 'quran',
                        kicker: `${verse.surahName} · آية ${verse.numberInSurah}`,
                        body: verse.text,
                        source: 'آية اليوم · القرآن الكريم',
                      })
                    }
                    aria-label="مشاركة آية اليوم كصورة"
                    className="min-h-[34px] px-2.5 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>مشاركة</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenSurah(verse.surahNumber, verse.numberInSurah)}
                    className="text-xs font-bold text-gold-700 dark:text-gold-300 hover:underline cursor-pointer"
                  >
                    فتح في المصحف
                  </button>
                </div>
              )}
            </div>

            {verseLoading ? (
              <div className="h-16 rounded-xl bg-cream-200/60 dark:bg-burgundy-800/60 animate-pulse" />
            ) : verseError || !verse ? (
              <div className="flex items-center justify-between gap-2 text-xs text-brown-700 dark:text-cream-200/80">
                <span>{verseError || 'تعذّر تحميل الآية حالياً.'}</span>
                <button
                  type="button"
                  onClick={() => void loadVerse(true)}
                  className="min-h-[36px] px-3 rounded-lg heritage-card-soft font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>إعادة</span>
                </button>
              </div>
            ) : (
              <>
                <p className="font-quran text-xl sm:text-2xl text-burgundy-900 dark:text-cream-50 leading-loose text-right">
                  {verse.text}
                </p>
                <p className="text-xs font-semibold text-brown-700 dark:text-cream-200/75 tabular-nums">
                  {verse.surahName} · آية {verse.numberInSurah} · مصدر: النص العثماني (AlQuran Cloud)
                </p>
              </>
            )}
          </section>

          {/* Daily Hadith (Verified Sahih al-Bukhari) */}
          <section className="heritage-card rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-gold-700 dark:text-gold-300">
                <ScrollText className="w-4 h-4" />
                <span>حديث اليوم</span>
              </div>
              <div className="flex items-center gap-2">
                {hadith && (
                  <button
                    type="button"
                    onClick={() =>
                      setSharePayload({
                        theme: 'hadith',
                        kicker: 'حديث اليوم',
                        body: hadith.text,
                        source: `${hadith.sourceLabel} · رقم ${hadith.hadithnumber}`,
                      })
                    }
                    aria-label="مشاركة حديث اليوم كصورة"
                    className="min-h-[34px] px-2.5 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>مشاركة</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('hadith')}
                  className="text-xs font-bold text-gold-700 dark:text-gold-300 hover:underline cursor-pointer"
                >
                  مكتبة الأحاديث
                </button>
              </div>
            </div>

            {hadithLoading ? (
              <div className="h-20 rounded-xl bg-cream-200/60 dark:bg-burgundy-800/60 animate-pulse" />
            ) : hadithError || !hadith ? (
              <div className="flex items-center justify-between gap-2 text-xs text-brown-700 dark:text-cream-200/80">
                <span>{hadithError || 'تعذّر تحميل الحديث حالياً.'}</span>
                <button
                  type="button"
                  onClick={() => void loadHadith(true)}
                  className="min-h-[36px] px-3 rounded-lg heritage-card-soft font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>إعادة</span>
                </button>
              </div>
            ) : (
              <>
                <p className="font-display text-lg sm:text-xl text-burgundy-900 dark:text-cream-50 leading-loose">
                  {hadith.text}
                </p>
                <p className="text-xs font-semibold text-brown-700 dark:text-cream-200/75 tabular-nums">
                  {hadith.sourceLabel} · حديث رقم {hadith.hadithnumber}
                </p>
              </>
            )}
          </section>

          {/* Daily Authentic Dua */}
          <section className="heritage-card rounded-2xl p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-gold-700 dark:text-gold-300">
                <HandHeart className="w-4 h-4" />
                <span>دعاء اليوم · {dailyDua.title}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSharePayload({
                      theme: 'dua',
                      kicker: `دعاء اليوم · ${dailyDua.title}`,
                      body: dailyDua.text,
                      source: dailyDua.source || 'أدعية مأثورة',
                    })
                  }
                  aria-label="مشاركة دعاء اليوم كصورة"
                  className="min-h-[36px] px-2.5 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>مشاركة</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyDua}
                  className="min-h-[36px] px-2.5 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedDua ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedDua ? 'تم النسخ' : 'نسخ'}</span>
                </button>
              </div>
            </div>
            <p className="font-display text-xl text-burgundy-900 dark:text-cream-50 leading-loose">
              {dailyDua.text}
            </p>
            {dailyDua.source && (
              <p className="text-xs font-semibold text-brown-700 dark:text-cream-200/75">
                المصدر: {dailyDua.source}
              </p>
            )}
          </section>

          {/* Daily Worship Reminders */}
          <section className="heritage-card rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50 inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-600 dark:text-gold-300" />
                <span>تذكيرات عبادة اليوم</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('notifications')}
                className="min-h-[36px] px-2.5 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>التنبيهات</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('azkar')}
                className="heritage-card-soft rounded-xl p-3 text-right space-y-1 hover:border-gold-400/60 transition-colors cursor-pointer"
              >
                <p className="text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1">
                  <MoonStar className="w-3.5 h-3.5" />
                  <span>الأذكار</span>
                </p>
                <p className="text-xs text-burgundy-900 dark:text-cream-100 tabular-nums">
                  {remainingAzkar > 0
                    ? `متبقي ${remainingAzkar} ذكراً لورد اليوم`
                    : 'أتممت أذكار اليوم كاملة، تقبّل الله'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('khatma')}
                className="heritage-card-soft rounded-xl p-3 text-right space-y-1 hover:border-gold-400/60 transition-colors cursor-pointer"
              >
                <p className="text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>الختمة</span>
                </p>
                <p className="text-xs text-burgundy-900 dark:text-cream-100 tabular-nums">
                  {completedJuz} من 30 جزءاً مكتملة
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tasks')}
                className="heritage-card-soft rounded-xl p-3 text-right space-y-1 hover:border-gold-400/60 transition-colors cursor-pointer"
              >
                <p className="text-xs font-bold text-gold-700 dark:text-gold-300">المهام اليومية</p>
                <p className="text-xs text-burgundy-900 dark:text-cream-100 tabular-nums">
                  {pendingTasks > 0
                    ? `لديك ${pendingTasks} مهام متبقية`
                    : 'أتممت جميع مهامك لليوم!'}
                </p>
              </button>
            </div>
          </section>

          <HeartRemindersCard title="تذكير إيماني وأخلاقي" />
        </div>
      ) : (
        /* MONTHLY / RAMADAN CALENDAR TAB */
        <section className="heritage-card rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
                إمساكية وتقويم الشهر
              </h2>
              <p className="text-xs text-brown-700 dark:text-cream-200/75">
                {prayerData?.cityLabel || 'حسب مدينتك المختارة'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void loadCalendar()}
              className="min-h-[38px] px-3 rounded-lg heritage-card-soft text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>تحديث</span>
            </button>
          </div>

          {calendarLoading ? (
            <HeritageLoader label="جاري تحميل تقويم ومواقيت الشهر..." />
          ) : calendarError ? (
            <p className="text-xs text-center text-brown-700 dark:text-cream-200/80 py-6">
              {calendarError}
            </p>
          ) : (
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[520px] text-xs text-right border-collapse">
                <thead>
                  <tr className="border-b border-gold-600/25 dark:border-gold-400/25 text-gold-700 dark:text-gold-300">
                    <th className="py-2.5 px-2 font-bold">اليوم</th>
                    <th className="py-2.5 px-2 font-bold">الهجري</th>
                    <th className="py-2.5 px-2 font-bold">الفجر</th>
                    <th className="py-2.5 px-2 font-bold">الظهر</th>
                    <th className="py-2.5 px-2 font-bold">العصر</th>
                    <th className="py-2.5 px-2 font-bold">المغرب</th>
                    <th className="py-2.5 px-2 font-bold">العشاء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold-600/12 dark:divide-gold-400/12 tabular-nums">
                  {calendarRows.map((row) => (
                    <tr
                      key={row.dayNumber}
                      className={
                        row.isToday
                          ? 'bg-gold-500/18 dark:bg-gold-400/15 font-bold text-burgundy-950 dark:text-cream-50'
                          : 'text-burgundy-900 dark:text-cream-100'
                      }
                    >
                      <td className="py-2.5 px-2 whitespace-nowrap">
                        {row.weekdayAr} {row.dayNumber}
                      </td>
                      <td className="py-2.5 px-2 whitespace-nowrap">
                        {row.hijriDay} {row.hijriMonthAr}
                      </td>
                      <td className="py-2.5 px-2 whitespace-nowrap">{formatToArabic12h(row.fajr)}</td>
                      <td className="py-2.5 px-2 whitespace-nowrap">{formatToArabic12h(row.dhuhr)}</td>
                      <td className="py-2.5 px-2 whitespace-nowrap">{formatToArabic12h(row.asr)}</td>
                      <td className="py-2.5 px-2 whitespace-nowrap">{formatToArabic12h(row.maghrib)}</td>
                      <td className="py-2.5 px-2 whitespace-nowrap">{formatToArabic12h(row.isha)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      <ShareCardModal payload={sharePayload} onClose={() => setSharePayload(null)} />
    </div>
  );
}
