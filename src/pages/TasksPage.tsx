import {useState} from 'react';
import type {FormEvent} from 'react';
import {Check, CheckSquare, Plus, RotateCcw, Trash2} from 'lucide-react';
import {HeritageEmptyState, HeritageSectionBanner} from '../components/HeritageFeedback';
import {HeartReminderStrip} from '../components/HeartReminderStrip';
import type {DailyTask} from '../types';

interface TasksPageProps {
  tasks: DailyTask[];
  onToggleTask: (id: string) => void;
  onAddTask: (title: string, note?: string) => void;
  onDeleteTask: (id: string) => void;
  onResetTasks: () => void;
}

const SUGGESTED_TASKS = [
  'قراءة ورد القرآن اليومي',
  'أذكار الصباح والمساء',
  'الإكثار من الاستغفار والصلاة على النبي ﷺ',
  'حفظ اللسان وقول الكلام الطيب',
  'صدقة يومية',
  'صلاة التراويح أو القيام',
  'الدعاء للوالدين والمسلمين',
];

function PlannerRing({percent}: {percent: number}) {
  const size = 68;
  const stroke = 6;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (Math.max(0, Math.min(100, percent)) / 100) * c;

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{width: size, height: size}}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-cream-200 dark:text-burgundy-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="text-gold-600 dark:text-gold-400 transition-all duration-300"
        />
      </svg>
      <span className="absolute text-sm font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
        {percent}%
      </span>
    </div>
  );
}

function TaskRow({
  task,
  onToggleTask,
  onDeleteTask,
}: {
  task: DailyTask;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}) {
  return (
    <div
      className={`flex items-center gap-2 px-3.5 py-2 transition-colors ${
        task.completed
          ? 'opacity-75 hover:opacity-100'
          : 'hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45'
      }`}
    >
      <button
        type="button"
        onClick={() => onToggleTask(task.id)}
        className="flex-1 flex items-center gap-3 min-h-[54px] text-right cursor-pointer"
      >
        <span
          className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
            task.completed
              ? 'bg-gold-500 border-gold-500 text-burgundy-950'
              : 'border-gold-600/55 dark:border-gold-400/55 bg-transparent'
          }`}
        >
          {task.completed && <Check className="w-4 h-4 stroke-[2.8]" />}
        </span>
        <span className="min-w-0">
          <span
            className={`block text-sm font-bold leading-snug ${
              task.completed
                ? 'line-through text-brown-700/70 dark:text-cream-200/55'
                : 'text-burgundy-900 dark:text-cream-50'
            }`}
          >
            {task.title}
          </span>
          {task.note && (
            <span className="block text-xs text-brown-700/75 dark:text-cream-200/65 mt-0.5">
              {task.note}
            </span>
          )}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onDeleteTask(task.id)}
        aria-label={`حذف ${task.title}`}
        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-brown-700/65 dark:text-cream-200/55 hover:text-gold-700 dark:hover:text-gold-300 transition-colors cursor-pointer shrink-0"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}

export function TasksPage({
  tasks,
  onToggleTask,
  onAddTask,
  onDeleteTask,
  onResetTasks,
}: TasksPageProps) {
  const [newTitle, setNewTitle] = useState('');
  const [newNote, setNewNote] = useState('');
  const [showNote, setShowNote] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{type: 'ok' | 'err'; text: string} | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('all');

  const pendingTasks = tasks.filter((t) => !t.completed);
  const doneTasks = tasks.filter((t) => t.completed);
  const doneCount = doneTasks.length;
  const totalCount = tasks.length;
  const progress = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const submitTask = (titleRaw: string, noteRaw = '') => {
    const trimmed = titleRaw.trim();
    if (!trimmed) {
      setFormFeedback({type: 'err', text: 'يرجى كتابة اسم المهمة أولاً.'});
      return;
    }
    const cleanNote = noteRaw.trim();
    onAddTask(trimmed, cleanNote || undefined);
    setNewTitle('');
    setNewNote('');
    setShowNote(false);
    if (filter === 'done') {
      setFilter('all');
    }
    setFormFeedback({type: 'ok', text: `تمت إضافة «${trimmed}» بنجاح.`});
    window.setTimeout(() => {
      setFormFeedback((curr) => (curr?.text.includes(trimmed) ? null : curr));
    }, 2600);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitTask(newTitle, newNote);
  };

  const visibleSuggestions = SUGGESTED_TASKS.filter(
    (s) => !tasks.some((t) => t.title.trim() === s)
  );

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        variant="planner"
        title="المخطط اليومي"
        subtitle="تُحفظ مهامك تلقائياً على هذا الجهاز لمتابعة يومك بهدوء"
        meta={`${doneCount}/${totalCount}`}
        themeClass="section-banner-tasks"
        icon={CheckSquare}
      />

      {/* Daily Planner Progress Ring Card */}
      <section className="heritage-card rounded-2xl p-4 sm:p-5 flex items-center gap-4">
        <PlannerRing percent={progress} />
        <div className="flex-1 min-w-0 space-y-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 leading-tight">
              {totalCount === 0
                ? 'ابدأ يومك بإضافة أول مهمة'
                : doneCount === totalCount
                  ? 'أتممت مهام اليوم كلها، ما شاء الله'
                  : `متبقي ${pendingTasks.length} ${pendingTasks.length === 1 ? 'مهمة' : 'مهام'} لليوم`}
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold text-brown-700 dark:text-cream-200/80 tabular-nums flex-wrap">
            <span>مكتملة: {doneCount}</span>
            <span aria-hidden="true">·</span>
            <span>متبقية: {pendingTasks.length}</span>
            <span aria-hidden="true">·</span>
            <span>الإجمالي: {totalCount}</span>
          </div>
        </div>
      </section>

      <HeartReminderStrip reminderKey="kindSpeech" label="طيب الكلام وحسن الخلق" />

      {/* Add Task Composer */}
      <section className="heritage-card rounded-2xl p-3.5 sm:p-4 space-y-2.5">
        <form onSubmit={handleSubmit} className="space-y-2">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => {
                setNewTitle(e.target.value);
                if (formFeedback?.type === 'err') setFormFeedback(null);
              }}
              placeholder="أضف مهمة رمضانية جديدة..."
              enterKeyHint="done"
              className="flex-1 min-w-0 min-h-[46px] px-4 rounded-xl heritage-card-soft text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
            />
            <button
              type="submit"
              aria-label="إضافة مهمة"
              className="heritage-btn-primary min-h-[46px] px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 px-1">
            <button
              type="button"
              onClick={() => setShowNote((v) => !v)}
              className="text-xs font-semibold text-gold-700 dark:text-gold-300 hover:underline cursor-pointer"
            >
              {showNote ? 'إخفاء الملاحظة' : '+ إضافة ملاحظة اختيارية'}
            </button>
            {formFeedback && (
              <p
                role="status"
                className={`text-xs font-semibold ${
                  formFeedback.type === 'ok'
                    ? 'text-gold-700 dark:text-gold-300'
                    : 'text-burgundy-700 dark:text-cream-100'
                }`}
              >
                {formFeedback.text}
              </p>
            )}
          </div>

          {showNote && (
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="ملاحظة أو تفاصيل إضافية (اختياري)..."
              className="w-full min-w-0 min-h-[42px] px-4 rounded-xl heritage-card-soft text-xs text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
            />
          )}
        </form>

        {visibleSuggestions.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 border-t border-[var(--border-gold)]">
            {visibleSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => submitTask(suggestion)}
                className="min-h-[36px] px-3 rounded-lg heritage-card-soft text-[11px] font-semibold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1"
              >
                <Plus className="w-3 h-3 text-gold-700 dark:text-gold-300" />
                <span>{suggestion}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Filters & Reset */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1 p-1 rounded-xl heritage-card-soft">
          {[
            {id: 'all' as const, label: 'الكل'},
            {id: 'pending' as const, label: 'المتبقية'},
            {id: 'done' as const, label: 'المكتملة'},
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                filter === tab.id
                  ? 'heritage-tab-active'
                  : 'text-burgundy-900 dark:text-cream-200 hover:text-gold-700 dark:hover:text-gold-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {doneCount > 0 && (
          <button
            type="button"
            onClick={onResetTasks}
            className="min-h-[40px] px-3 rounded-xl text-xs font-semibold text-gold-700 dark:text-gold-300 hover:bg-gold-500/15 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إلغاء التحديد</span>
          </button>
        )}
      </div>

      {/* Grouped Task Lists */}
      {filter === 'all' ? (
        tasks.length === 0 ? (
          <HeritageEmptyState
            icon={CheckSquare}
            title="لا توجد مهام حالياً"
            description="أضف مهمة جديدة بالأعلى أو اختر من الاقتراحات السريعة."
          />
        ) : (
          <div className="space-y-4">
            {pendingTasks.length > 0 && (
              <section className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-xs font-bold text-burgundy-900 dark:text-cream-100">
                    المهام المتبقية
                  </h3>
                  <span className="text-xs text-brown-700 dark:text-cream-200/70 tabular-nums">
                    {pendingTasks.length}
                  </span>
                </div>
                <div className="heritage-card rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden">
                  {pendingTasks.map((task) => (
                    <TaskRow
                      key={task.id}
                      task={task}
                      onToggleTask={onToggleTask}
                      onDeleteTask={onDeleteTask}
                    />
                  ))}
                </div>
              </section>
            )}

            {doneTasks.length > 0 && (
              <section className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-xs font-bold text-gold-700 dark:text-gold-300">
                    المهام المكتملة
                  </h3>
                  <span className="text-xs text-gold-700 dark:text-gold-300 tabular-nums">
                    {doneTasks.length}
                  </span>
                </div>
                <div className="heritage-card-soft rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden">
                  {doneTasks.map((task) => (
                    <TaskRow
                      key={task.id}
                      task={task}
                      onToggleTask={onToggleTask}
                      onDeleteTask={onDeleteTask}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )
      ) : filter === 'pending' ? (
        pendingTasks.length === 0 ? (
          <HeritageEmptyState
            icon={CheckSquare}
            title="لا توجد مهام متبقية"
            description="أحسنت! أكملت جميع مهامك المدرجة حالياً."
          />
        ) : (
          <div className="heritage-card rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden">
            {pendingTasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                onToggleTask={onToggleTask}
                onDeleteTask={onDeleteTask}
              />
            ))}
          </div>
        )
      ) : doneTasks.length === 0 ? (
        <HeritageEmptyState
          icon={CheckSquare}
          title="لا توجد مهام مكتملة بعد"
          description="اضغط على أي مهمة لإنجازها وستظهر هنا."
        />
      ) : (
        <div className="heritage-card rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden">
          {doneTasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              onToggleTask={onToggleTask}
              onDeleteTask={onDeleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
}
