import {useState} from 'react';
import type {FormEvent} from 'react';
import {BookMarked, BookOpen, Check, Plus, Trash2} from 'lucide-react';
import {HeritageSectionBanner} from '../components/HeritageFeedback';
import type {KhatmaPlan} from '../types';

interface KhatmaPageProps {
  plans: KhatmaPlan[];
  activePlanId: string;
  onSelectPlan: (id: string) => void;
  onCreatePlan: (name: string, dailyJuzGoal: number) => void;
  onDeletePlan: (id: string) => void;
  onToggleJuz: (planId: string, juz: number) => void;
  onUpdateGoal: (planId: string, dailyJuzGoal: number) => void;
  onOpenQuranJuz: (juzNumber: number) => void;
}

const TOTAL_PAGES = 604;

function KhatmaProgressRing({
  percent,
  completed,
  size = 96,
}: {
  percent: number;
  completed: number;
  size?: number;
}) {
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.max(0, Math.min(100, percent)) / 100) * circumference;

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{width: size, height: size}}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(147, 197, 253, 0.22)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#93c5fd"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-display text-xl font-bold text-white leading-none tabular-nums">
          {percent}%
        </span>
        <span className="text-[10px] font-semibold text-blue-200 tabular-nums mt-0.5">
          {completed}/30
        </span>
      </div>
    </div>
  );
}

export function KhatmaPage({
  plans,
  activePlanId,
  onSelectPlan,
  onCreatePlan,
  onDeletePlan,
  onToggleJuz,
  onUpdateGoal,
  onOpenQuranJuz,
}: KhatmaPageProps) {
  const [showNewForm, setShowNewForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newGoal, setNewGoal] = useState(1);

  const activePlan = plans.find((p) => p.id === activePlanId) ?? plans[0];
  const completedCount = activePlan.completedJuz.length;
  const remainingJuz = 30 - completedCount;
  const percent = Math.round((completedCount / 30) * 100);
  const remainingPages = Math.max(0, Math.round((remainingJuz / 30) * TOTAL_PAGES));
  const estDays =
    remainingJuz === 0
      ? 0
      : Math.ceil(remainingJuz / Math.max(0.5, activePlan.dailyJuzGoal));

  const nextUnreadJuz =
    Array.from({length: 30}, (_, i) => i + 1).find(
      (j) => !activePlan.completedJuz.includes(j)
    ) ?? 1;

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    onCreatePlan(trimmed, newGoal);
    setNewName('');
    setNewGoal(1);
    setShowNewForm(false);
  };

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        variant="split"
        title="ختمة القرآن الكريم"
        subtitle="خريطة مرئية للأجزاء الثلاثين مع إمكانية إنشاء أكثر من خطة ختمة"
        meta={`${completedCount} من 30 جزءاً · ${percent}%`}
        themeClass="section-banner-khatma"
        icon={BookMarked}
        rightSlot={<KhatmaProgressRing percent={percent} completed={completedCount} size={84} />}
      />

      {/* Plans Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {plans.map((plan) => {
          const isActive = plan.id === activePlan.id;
          return (
            <button
              key={plan.id}
              type="button"
              onClick={() => onSelectPlan(plan.id)}
              className={`min-h-[42px] px-4 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'heritage-tab-active'
                  : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent hover:border-gold-400/40'
              }`}
            >
              {plan.name}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setShowNewForm((s) => !s)}
          className="min-h-[42px] px-3.5 rounded-xl heritage-card text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>خطة جديدة</span>
        </button>
      </div>

      {showNewForm && (
        <form onSubmit={handleCreate} className="heritage-card rounded-2xl p-4 sm:p-5 space-y-3.5">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="اسم الخطة (مثال: ختمة التهجد)..."
            className="w-full min-h-[46px] px-4 rounded-xl heritage-card-soft text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
          />
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-gold-700 dark:text-gold-300">
              الهدف اليومي:
            </span>
            {[1, 2, 3].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setNewGoal(g)}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  newGoal === g
                    ? 'heritage-tab-active'
                    : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
                }`}
              >
                {g === 1 ? 'جزء يومياً' : g === 2 ? 'جزءان يومياً' : '3 أجزاء يومياً'}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="heritage-btn-primary min-h-[44px] px-5 rounded-xl text-xs font-bold cursor-pointer"
            >
              إنشاء الخطة
            </button>
            <button
              type="button"
              onClick={() => setShowNewForm(false)}
              className="heritage-btn-secondary min-h-[44px] px-4 rounded-xl text-xs font-bold cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      {/* Sapphire Plan Summary & Continue Action */}
      <section className="heritage-card-elevated rounded-2xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-gold-700 dark:text-gold-300">
              {activePlan.name}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
              {remainingJuz === 0
                ? 'تمّت الختمة بحمد الله'
                : `الجزء التالي: الجزء ${nextUnreadJuz}`}
            </h2>
            <p className="text-xs text-brown-700 dark:text-cream-200/80 tabular-nums">
              {remainingJuz === 0
                ? 'تقبّل الله منك، يمكنك البدء بمراجعة جديدة متى شئت'
                : `متبقي ${remainingJuz} جزءاً · نحو ${remainingPages} صفحة · قرابة ${estDays} ${
                    estDays === 1 ? 'يوم' : 'أيام'
                  }`}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuranJuz(nextUnreadJuz)}
              className="heritage-btn-primary min-h-[46px] px-5 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              <span>
                {remainingJuz === 0 ? 'مراجعة من الجزء 1' : `متابعة القراءة (الجزء ${nextUnreadJuz})`}
              </span>
            </button>

            {plans.length > 1 && (
              <button
                type="button"
                onClick={() => onDeletePlan(activePlan.id)}
                aria-label="حذف الخطة"
                className="heritage-btn-secondary min-h-[46px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4" />
                <span>حذف</span>
              </button>
            )}
          </div>
        </div>

        {/* Clean Unboxed Key Numbers Strip */}
        <div className="grid grid-cols-3 divide-x divide-x-reverse divide-[var(--border-gold)] pt-3 border-t border-[var(--border-gold)] text-center">
          <div className="px-2">
            <p className="text-[11px] font-semibold text-brown-700 dark:text-cream-200/75">
              المكتملة
            </p>
            <p className="font-display text-xl sm:text-2xl font-bold text-gold-700 dark:text-gold-300 tabular-nums mt-0.5">
              {completedCount}
            </p>
          </div>
          <div className="px-2">
            <p className="text-[11px] font-semibold text-brown-700 dark:text-cream-200/75">
              المتبقية
            </p>
            <p className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums mt-0.5">
              {remainingJuz}
            </p>
          </div>
          <div className="px-2">
            <p className="text-[11px] font-semibold text-brown-700 dark:text-cream-200/75">
              أيام متوقعة
            </p>
            <p className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums mt-0.5">
              {estDays}
            </p>
          </div>
        </div>

        {/* Daily Goal Selector */}
        <div className="space-y-2 pt-2 border-t border-[var(--border-gold)]">
          <p className="text-xs font-bold text-gold-700 dark:text-gold-300">
            الهدف اليومي لهذه الخطة
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[
              {val: 1, label: 'جزء يومياً', sub: '30 يوماً'},
              {val: 2, label: 'جزءان يومياً', sub: '15 يوماً'},
              {val: 3, label: '3 أجزاء', sub: '10 أيام'},
            ].map((opt) => {
              const selected = activePlan.dailyJuzGoal === opt.val;
              return (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => onUpdateGoal(activePlan.id, opt.val)}
                  className={`min-h-[50px] px-2 rounded-xl border transition-colors cursor-pointer flex flex-col items-center justify-center ${
                    selected
                      ? 'heritage-tab-active'
                      : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent hover:border-gold-400/40'
                  }`}
                >
                  <span className="text-xs font-bold leading-tight">{opt.label}</span>
                  <span className={`text-[10px] tabular-nums mt-0.5 ${selected ? 'opacity-85' : 'opacity-65'}`}>
                    {opt.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 30 Juz Visual Reading Map */}
      <section className="heritage-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h3 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              خريطة الأجزاء الثلاثين
            </h3>
            <p className="text-xs text-brown-700 dark:text-cream-200/75 mt-0.5">
              اضغط على أي جزء لتحديده كمكتمل أو إلغاء تحديده
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-semibold text-brown-700 dark:text-cream-200/80">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-gold-500 inline-block" aria-hidden="true" />
              مكتمل
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm border-2 border-gold-500 inline-block" aria-hidden="true" />
              التالي
            </span>
          </div>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
          {Array.from({length: 30}, (_, i) => i + 1).map((juz) => {
            const done = activePlan.completedJuz.includes(juz);
            const isNext = !done && juz === nextUnreadJuz && remainingJuz > 0;
            return (
              <button
                key={juz}
                type="button"
                onClick={() => onToggleJuz(activePlan.id, juz)}
                aria-pressed={done}
                aria-label={`الجزء ${juz} ${done ? 'مكتمل' : 'غير مكتمل'}`}
                className={`relative min-h-[62px] rounded-xl border flex flex-col items-center justify-center transition-all duration-150 cursor-pointer active:scale-[0.97] ${
                  done
                    ? 'heritage-tab-active border-gold-400/80 shadow-sm'
                    : isNext
                      ? 'heritage-card-soft border-2 border-gold-500 dark:border-gold-400 text-gold-700 dark:text-gold-300 shadow-sm'
                      : 'heritage-card-soft text-burgundy-900 dark:text-cream-100 border-transparent hover:border-gold-400/50'
                }`}
              >
                <span className="text-base font-bold tabular-nums leading-none">{juz}</span>
                {done ? (
                  <Check className="w-3.5 h-3.5 mt-1 stroke-[2.6]" />
                ) : (
                  <span className="text-[10px] mt-1 font-semibold opacity-75">
                    {isNext ? 'التالي' : 'جزء'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
