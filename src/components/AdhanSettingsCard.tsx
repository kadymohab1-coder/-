import {useState} from 'react';
import {
  CalendarPlus,
  Check,
  Download,
  Loader2,
  Play,
  Square,
  Volume2,
} from 'lucide-react';
import type {AdhanSettings} from '../utils/adhan';
import {
  downloadPrayerCalendarIcs,
  MUEZZIN_OPTIONS,
  resolveMuezzin,
} from '../utils/adhan';
import {
  ensureNativeAdhanPermissions,
  isNativeApp,
  scheduleNativeAdhanTest,
} from '../utils/nativeAdhan';
import type {PrayerScheduleData} from '../types';

interface AdhanSettingsCardProps {
  settings: AdhanSettings;
  prayerData: PrayerScheduleData | null;
  prayerReminderEnabled: boolean;
  prayerOffsetMinutes: number;
  isPlaying: boolean;
  isLoading: boolean;
  isCurrentCached: boolean;
  isCaching: boolean;
  onUpdateSettings: (patch: Partial<AdhanSettings>) => void;
  onEnsureExactPrayerReminder: () => void;
  onPreview: () => void;
  onStop: () => void;
  onCacheOffline: () => Promise<boolean>;
}

export function AdhanSettingsCard({
  settings,
  prayerData,
  prayerReminderEnabled,
  prayerOffsetMinutes,
  isPlaying,
  isLoading,
  isCurrentCached,
  isCaching,
  onUpdateSettings,
  onEnsureExactPrayerReminder,
  onPreview,
  onStop,
  onCacheOffline,
}: AdhanSettingsCardProps) {
  const [cacheNote, setCacheNote] = useState<string | null>(null);
  const [icsNote, setIcsNote] = useState<string | null>(null);
  const [nativeNote, setNativeNote] = useState<string | null>(null);

  const selectedMuezzin = resolveMuezzin(settings);
  const nativeMode = isNativeApp();

  const handleCacheClick = async () => {
    setCacheNote(null);
    const ok = await onCacheOffline();
    setCacheNote(
      ok
        ? 'تم حفظ صوت المؤذن على جهازك للعمل دون إنترنت.'
        : 'تعذّر الحفظ حالياً. تأكد من اتصالك بالإنترنت.'
    );
  };

  const handleNativeTest = async () => {
    setNativeNote(null);
    const ok = await scheduleNativeAdhanTest(settings);
    setNativeNote(
      ok
        ? 'أقفل الشاشة الآن — سيصلك إشعار الأذان بعد 3 ثوانٍ.'
        : 'يرجى السماح بإذن الإشعارات والمنبّهات الدقيقة من إعدادات الهاتف.'
    );
  };

  const handleEnableExactAlarms = async () => {
    const res = await ensureNativeAdhanPermissions(true);
    setNativeNote(
      res.exactAlarmsGranted
        ? 'تم تفعيل المنبّهات الدقيقة للأذان بنجاح.'
        : 'يمكنك تفعيل «المنبّهات والتذكيرات» من إعدادات التطبيق في الهاتف.'
    );
  };

  const handleExportIcs = () => {
    if (!prayerData) return;
    downloadPrayerCalendarIcs(prayerData, 7);
    setIcsNote('تم تحميل ملف مواقيت 7 أيام — افتحه لإضافته لتقويم الهاتف كمنبّه موثوق حتى لو التطبيق مغلق.');
  };

  return (
    <section
      className={`heritage-card-elevated rounded-2xl p-4 sm:p-5 space-y-4 ${
        settings.enabled ? 'border-gold-500/60 dark:border-gold-400/60' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span className="w-10 h-10 rounded-xl bg-gold-500/15 dark:bg-gold-400/15 border border-gold-500/40 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0">
            <Volume2 className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50 leading-tight">
              صوت المؤذن عند الأذان
            </h2>
            <p className="text-xs text-brown-700 dark:text-cream-200/80 mt-0.5 leading-relaxed">
              تشغيل أذان حقيقي تلقائياً عند دخول وقت الصلاة مع إشعار واهتزاز الهاتف
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={settings.enabled}
          aria-label="تفعيل صوت المؤذن"
          onClick={() => {
            const nextEnabled = !settings.enabled;
            onUpdateSettings({enabled: nextEnabled});
            if (nextEnabled && (!prayerReminderEnabled || prayerOffsetMinutes !== 0)) {
              onEnsureExactPrayerReminder();
            }
          }}
          className={`min-h-[44px] min-w-[64px] px-2 rounded-xl text-xs font-bold border transition-colors shrink-0 cursor-pointer ${
            settings.enabled
              ? 'heritage-tab-active'
              : 'heritage-card-soft text-brown-700 dark:text-cream-200/75'
          }`}
        >
          {settings.enabled ? 'مفعّل' : 'متوقف'}
        </button>
      </div>

      {/* Muezzin Picker (native select preserved) */}
      <div className="space-y-1.5 pt-3 border-t border-[var(--border-gold)]">
        <label
          htmlFor="adhan-muezzin-select"
          className="block text-xs font-bold text-gold-700 dark:text-gold-300"
        >
          اختر صوت المؤذن
        </label>
        <select
          id="adhan-muezzin-select"
          value={settings.muezzinId}
          onChange={(e) => {
            setCacheNote(null);
            onUpdateSettings({muezzinId: e.target.value});
          }}
          className="w-full min-h-[46px] px-3 rounded-xl heritage-card-soft text-sm font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer"
        >
          {MUEZZIN_OPTIONS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} — {m.subtitle}
            </option>
          ))}
        </select>
      </div>

      {/* Special Fajr Adhan Toggle */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-burgundy-900 dark:text-cream-50">
            أذان الفجر المميّز
          </p>
          <p className="text-[11px] text-brown-700 dark:text-cream-200/70">
            يتضمّن «الصلاة خير من النوم» عند أذان الفجر فقط
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={settings.useFajrSpecial}
          aria-label="أذان الفجر المميز"
          onClick={() => onUpdateSettings({useFajrSpecial: !settings.useFajrSpecial})}
          className={`min-h-[38px] min-w-[58px] px-2 rounded-xl text-[11px] font-bold border transition-colors shrink-0 cursor-pointer ${
            settings.useFajrSpecial
              ? 'heritage-tab-active'
              : 'heritage-card-soft text-brown-700 dark:text-cream-200/75'
          }`}
        >
          {settings.useFajrSpecial ? 'نعم' : 'لا'}
        </button>
      </div>

      {/* Volume Slider */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-gold-700 dark:text-gold-300">مستوى صوت الأذان</span>
          <span className="font-bold text-burgundy-900 dark:text-cream-100 tabular-nums">
            {Math.round(settings.volume * 100)}%
          </span>
        </div>
        <input
          type="range"
          min={20}
          max={100}
          step={5}
          value={Math.round(settings.volume * 100)}
          onChange={(e) => onUpdateSettings({volume: Number(e.target.value) / 100})}
          aria-label="مستوى صوت الأذان"
          className="w-full accent-[#d4af5a] cursor-pointer"
        />
      </div>

      {/* Preview / Stop + Offline Cache Buttons */}
      <div className="flex items-center gap-2 flex-wrap">
        {isPlaying ? (
          <button
            type="button"
            onClick={onStop}
            className="heritage-btn-gold min-h-[44px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>إيقاف التجربة</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onPreview}
            disabled={isLoading}
            className="heritage-btn-primary min-h-[44px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>تجربة صوت {selectedMuezzin.name.replace('أذان ', '')}</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleCacheClick}
          disabled={isCaching || isCurrentCached}
          className="heritage-btn-secondary min-h-[44px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-80"
        >
          {isCaching ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : isCurrentCached ? (
            <Check className="w-3.5 h-3.5 text-gold-600 dark:text-gold-300" />
          ) : (
            <Download className="w-3.5 h-3.5 text-gold-600 dark:text-gold-300" />
          )}
          <span>{isCurrentCached ? 'محفوظ دون إنترنت' : 'حفظ دون إنترنت'}</span>
        </button>
      </div>

      {cacheNote && (
        <p className="text-[11px] font-semibold text-gold-700 dark:text-gold-300 leading-relaxed">
          {cacheNote}
        </p>
      )}

      {/* Native Android APK Exact Alarm Controls (shown inside installed Capacitor APK) */}
      {nativeMode ? (
        <div className="pt-3 border-t border-[var(--border-gold)] space-y-2.5">
          <div>
            <p className="text-xs font-bold text-gold-700 dark:text-gold-300">
              وضع تطبيق الهاتف الأصلي مفعّل
            </p>
            <p className="text-[11px] text-brown-700 dark:text-cream-200/80 leading-relaxed mt-0.5">
              تُجدوَل منبّهات الصلاة تلقائياً في نظام أندرويد لسبعة أيام قادمة وتعمل بصوت المؤذن حتى لو كان التطبيق مغلقاً تماماً.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleNativeTest}
              className="heritage-btn-primary min-h-[42px] px-3.5 rounded-xl text-xs font-bold cursor-pointer"
            >
              تجربة أذان الخلفية (3 ثوانٍ)
            </button>
            <button
              type="button"
              onClick={handleEnableExactAlarms}
              className="heritage-btn-secondary min-h-[42px] px-3.5 rounded-xl text-xs font-bold cursor-pointer"
            >
              إذن المنبّهات الدقيقة
            </button>
          </div>
          {nativeNote && (
            <p className="text-[11px] font-semibold text-gold-700 dark:text-gold-300 leading-relaxed">
              {nativeNote}
            </p>
          )}
        </div>
      ) : (
        <div className="pt-3 border-t border-[var(--border-gold)] space-y-2">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-burgundy-900 dark:text-cream-50">
                منبّه موثوق حتى لو التطبيق مغلق تماماً
              </p>
              <p className="text-[11px] text-brown-700 dark:text-cream-200/75 leading-relaxed mt-0.5">
                لضمان التنبيه في الموعد حتى بعد إغلاق التطبيق أو إعادة تشغيل الهاتف، أضف مواقيت 7 أيام إلى تقويم هاتفك بضغطة واحدة.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportIcs}
              disabled={!prayerData}
              className="heritage-btn-secondary min-h-[42px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <CalendarPlus className="w-4 h-4 text-gold-600 dark:text-gold-300" />
              <span>تصدير للتقويم</span>
            </button>
          </div>

          {icsNote && (
            <p className="text-[11px] font-semibold text-gold-700 dark:text-gold-300 leading-relaxed">
              {icsNote}
            </p>
          )}

          <p className="text-[11px] text-brown-700/80 dark:text-cream-200/65 leading-relaxed">
            يدعم المشروع جدولة الأذان الأصلي تلقائياً عند بناء نسخة Android APK عبر Capacitor (التعليمات في ملف ANDROID_APK_GUIDE.md).
          </p>
        </div>
      )}
    </section>
  );
}
