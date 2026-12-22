import {useRef, useState} from 'react';
import {CircleDot, RotateCcw, Save, Trash2, Vibrate, Volume2, VolumeX} from 'lucide-react';
import {HeritageEmptyState, HeritageSectionBanner} from '../components/HeritageFeedback';
import {HeartReminderStrip} from '../components/HeartReminderStrip';
import type {TasbihSession} from '../types';

interface TasbihPageProps {
  sessions: TasbihSession[];
  onSaveSession: (dhikr: string, count: number, target: number) => void;
  onClearSessions: () => void;
}

const DHIKR_OPTIONS = [
  'سُبْحَانَ اللَّهِ',
  'الْحَمْدُ لِلَّهِ',
  'اللَّهُ أَكْبَرُ',
  'لَا إِلَهَ إِلَّا اللَّهُ',
  'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ',
  'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
  'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ',
];

const TARGET_PRESETS = [33, 99, 100, 1000];

export function TasbihPage({
  sessions,
  onSaveSession,
  onClearSessions,
}: TasbihPageProps) {
  const [selectedDhikr, setSelectedDhikr] = useState(DHIKR_OPTIONS[0]);
  const [target, setTarget] = useState(33);
  const [count, setCount] = useState(0);
  const [justSaved, setJustSaved] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [vibrateEnabled, setVibrateEnabled] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const percent = Math.min(100, target > 0 ? Math.round((count / target) * 100) : 0);
  const isCompleted = count >= target;
  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  const playSoftTick = (completed: boolean) => {
    try {
      const Ctx = window.AudioContext || (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(completed ? 660 : 420, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (completed ? 0.25 : 0.06));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + (completed ? 0.26 : 0.07));
    } catch {
      // Ignore audio failures silently
    }
  };

  const handleTap = () => {
    const next = count + 1;
    setCount(next);
    setPulseKey((k) => k + 1);
    setJustSaved(false);
    if (soundEnabled) playSoftTick(next === target);
    if (vibrateEnabled && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(next === target ? [25, 40, 25] : 14);
    }
  };

  const handleReset = () => {
    setCount(0);
    setJustSaved(false);
  };

  const handleSave = () => {
    if (count <= 0) return;
    onSaveSession(selectedDhikr, count, target);
    setCount(0);
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 2200);
  };

  const totalSavedCount = sessions.reduce((acc, s) => acc + s.count, 0);

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        title="المسبحة الإلكترونية"
        subtitle="واجهة تسبيح لمسية هادئة مع حلقة تقدم تفاعلية"
        meta={`إجمالي الجلسات المحفوظة: ${totalSavedCount}`}
        themeClass="section-banner-tasbih"
        icon={CircleDot}
      />

      <HeartReminderStrip reminderKey="dhikr" label="تذكير الذكر" />

      {/* Focused Centered Amber Touch Ring Stage */}
      <section className="relative overflow-hidden heritage-card-elevated rounded-3xl p-5 sm:p-8 flex flex-col items-center gap-6 islamic-lattice-bg">
        {/* Ambient spotlight behind the ring */}
        <div
          aria-hidden="true"
          className="absolute w-72 h-72 rounded-full bg-amber-500/16 blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        />

        {/* Top quick toggles */}
        <div className="relative w-full flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            {TARGET_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTarget(preset)}
                className={`min-h-[38px] px-3 rounded-xl text-xs font-bold tabular-nums border transition-colors cursor-pointer ${
                  target === preset
                    ? 'heritage-tab-active'
                    : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSoundEnabled((v) => !v)}
              aria-label={soundEnabled ? 'كتم صوت النقر' : 'تفعيل صوت النقر'}
              className={`min-h-[38px] min-w-[38px] rounded-xl border flex items-center justify-center cursor-pointer transition-colors ${
                soundEnabled ? 'heritage-tab-active' : 'heritage-card-soft text-burgundy-900 dark:text-cream-200'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setVibrateEnabled((v) => !v)}
              aria-label={vibrateEnabled ? 'إيقاف الاهتزاز' : 'تفعيل الاهتزاز'}
              className={`min-h-[38px] min-w-[38px] rounded-xl border flex items-center justify-center cursor-pointer transition-colors ${
                vibrateEnabled ? 'heritage-tab-active' : 'heritage-card-soft text-burgundy-900 dark:text-cream-200'
              }`}
            >
              <Vibrate className="w-4 h-4" />
            </button>
          </div>
        </div>

        <p className="relative font-display text-2xl sm:text-3xl font-bold text-burgundy-900 dark:text-cream-50 text-center leading-relaxed max-w-md">
          {selectedDhikr}
        </p>

        {/* Oversized Tactile Counter Ring */}
        <button
          type="button"
          onClick={handleTap}
          aria-label="تسبيح"
          className="relative w-[248px] h-[248px] sm:w-[264px] sm:h-[264px] rounded-full flex items-center justify-center active:scale-[0.95] transition-transform duration-100 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-amber-400"
        >
          {pulseKey > 0 && (
            <span
              key={pulseKey}
              aria-hidden="true"
              className="absolute inset-3 rounded-full border-2 border-amber-400/55 animate-ping pointer-events-none"
              style={{animationDuration: '520ms', animationIterationCount: 1}}
            />
          )}

          <svg viewBox="0 0 240 240" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
            <circle
              cx="120"
              cy="120"
              r={radius}
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              className="text-cream-200 dark:text-burgundy-950/85"
            />
            <circle
              cx="120"
              cy="120"
              r={radius}
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="text-gold-600 dark:text-gold-400 transition-all duration-150"
            />
          </svg>

          <div className="relative w-[192px] h-[192px] sm:w-[206px] sm:h-[206px] rounded-full bg-gradient-to-b from-burgundy-800 to-burgundy-950 border border-gold-400/55 shadow-2xl flex flex-col items-center justify-center gap-1.5">
            <span className="text-6xl font-bold text-cream-50 tabular-nums leading-none">
              {count}
            </span>
            <span className="text-xs font-semibold text-gold-300 tabular-nums">
              {percent}% · الهدف {target}
            </span>
            <span className="text-[11px] text-cream-200/75 mt-1">
              {justSaved
                ? 'تم حفظ الجلسة'
                : isCompleted
                  ? 'أتممت الهدف'
                  : 'اضغط للعد'}
            </span>
          </div>
        </button>

        {/* Actions */}
        <div className="relative flex items-center gap-2.5 flex-wrap justify-center w-full max-w-xs">
          <button
            type="button"
            onClick={handleSave}
            disabled={count === 0}
            className="heritage-btn-gold flex-1 min-h-[46px] px-5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>حفظ الجلسة</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="heritage-btn-secondary min-h-[46px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>تصفير</span>
          </button>
        </div>
      </section>

      {/* Dhikr Quick Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {DHIKR_OPTIONS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => {
              setSelectedDhikr(d);
              setCount(0);
            }}
            className={`min-h-[48px] px-4 py-2 rounded-2xl font-display text-base border text-right transition-colors cursor-pointer ${
              selectedDhikr === d
                ? 'heritage-tab-active'
                : 'heritage-card text-burgundy-900 dark:text-cream-200 hover:border-gold-400/60'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Saved Sessions History */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
            سجل الجلسات ({sessions.length})
          </h2>
          {sessions.length > 0 && (
            <button
              type="button"
              onClick={onClearSessions}
              className="min-h-[40px] px-2.5 text-xs font-semibold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>مسح السجل</span>
            </button>
          )}
        </div>

        {sessions.length === 0 ? (
          <HeritageEmptyState
            icon={CircleDot}
            title="لا توجد جلسات محفوظة بعد"
            description="بعد إتمام التسبيح اضغط على «حفظ الجلسة» للاحتفاظ بسجلك اليومي."
          />
        ) : (
          <div className="heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden">
            {sessions.slice(0, 20).map((s) => (
              <div
                key={s.id}
                className="px-4 py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold text-burgundy-900 dark:text-cream-50 truncate">
                    {s.dhikr}
                  </p>
                  <p className="text-[11px] text-brown-700 dark:text-cream-200/70 tabular-nums">
                    {new Date(s.savedAt).toLocaleString('ar', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                </div>
                <span className="text-sm font-bold text-gold-700 dark:text-gold-300 tabular-nums shrink-0">
                  {s.count} / {s.target}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
