import {
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ChevronLeft,
  CircleDot,
  Clock,
  Compass,
  HandHeart,
  Headphones,
  History,
  MoonStar,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {HeritageEmptyState, HeritageSectionBanner} from '../components/HeritageFeedback';
import {ArchDivider} from '../components/HeritageOrnaments';
import type {
  AzkarCategory,
  DailyTask,
  HadithItem,
  KhatmaPlan,
  LastReadPosition,
  PageId,
  SearchHistoryEntry,
  SmartUserActivity,
  TasbihSession,
} from '../types';
import {formatRelativeArabicTime, isSameLocalDay} from '../utils/activityTracker';

interface MyRamadanPageProps {
  activity: SmartUserActivity;
  lastRead: LastReadPosition | null;
  activeKhatma: KhatmaPlan;
  tasks: DailyTask[];
  completedAzkarCount: number;
  totalAzkarCount: number;
  surahBookmarksCount: number;
  ayahBookmarksCount: number;
  azkarFavoritesCount: number;
  duaFavoritesCount: number;
  hadithFavorites: HadithItem[];
  tasbihSessions: TasbihSession[];
  onNavigate: (page: PageId) => void;
  onOpenSurah: (surahNumber: number, ayahNumber?: number | null) => void;
  onOpenAzkarCategory: (category: AzkarCategory) => void;
  onRunSearch: (entry: SearchHistoryEntry) => void;
  onClearSearchHistory: () => void;
}

const SEARCH_SCOPE_LABELS: Record<SearchHistoryEntry['scope'], string> = {
  quran_surah: 'سورة',
  quran_verse: 'آية قرآنية',
  duas: 'دعاء',
  hadith: 'حديث',
};

function MiniRing({
  percent,
  label,
  valueText,
}: {
  percent: number;
  label: string;
  valueText: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const r = 24;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;

  return (
    <div className="heritage-card rounded-2xl p-3.5 flex flex-col items-center text-center gap-2">
      <div className="relative w-14 h-14 flex items-center justify-center">
        <svg viewBox="0 0 60 60" className="w-14 h-14 -rotate-90" aria-hidden="true">
          <circle
            cx="30"
            cy="30"
            r={r}
            stroke="currentColor"
            strokeWidth="4.5"
            fill="none"
            className="text-cream-200 dark:text-burgundy-800"
          />
          <circle
            cx="30"
            cy="30"
            r={r}
            stroke="currentColor"
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            className="text-gold-600 dark:text-gold-400 transition-all duration-300"
          />
        </svg>
        <span className="absolute text-xs font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
          {clamped}%
        </span>
      </div>
      <div>
        <p className="text-xs font-bold text-burgundy-900 dark:text-cream-50">{label}</p>
        <p className="text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums mt-0.5">
          {valueText}
        </p>
      </div>
    </div>
  );
}

export function MyRamadanPage({
  activity,
  lastRead,
  activeKhatma,
  tasks,
  completedAzkarCount,
  totalAzkarCount,
  surahBookmarksCount,
  ayahBookmarksCount,
  azkarFavoritesCount,
  duaFavoritesCount,
  hadithFavorites,
  tasbihSessions,
  onNavigate,
  onOpenSurah,
  onOpenAzkarCategory,
  onRunSearch,
  onClearSearchHistory,
}: MyRamadanPageProps) {
  const khatmaCompleted = activeKhatma.completedJuz.length;
  const khatmaPercent = Math.round((khatmaCompleted / 30) * 100);

  const doneTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  const taskPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const azkarPercent =
    totalAzkarCount > 0 ? Math.round((completedAzkarCount / totalAzkarCount) * 100) : 0;

  const quranSurahProgress = lastRead
    ? Math.round((lastRead.ayahNumber / Math.max(1, lastRead.totalAyahs)) * 100)
    : 0;

  const todayLogs = activity.activityLog.filter((item) => isSameLocalDay(item.timestamp));
  const totalTasbihCount = tasbihSessions.reduce((acc, s) => acc + s.count, 0);

  // Personal achievements computed strictly from real saved data (zero fabricated items)
  const achievements = [
    {
      id: 'first-juz',
      title: 'أول جزء في الختمة',
      detail: khatmaCompleted >= 1 ? `أتممت ${khatmaCompleted} من 30 جزءاً` : 'أكمل جزءاً واحداً في خطة الختمة',
      unlocked: khatmaCompleted >= 1,
    },
    {
      id: 'first-khatma',
      title: 'ختمة كاملة',
      detail: khatmaCompleted >= 30 ? 'تمت الختمة بحمد الله' : `متبقي ${30 - khatmaCompleted} جزءاً`,
      unlocked: khatmaCompleted >= 30,
    },
    {
      id: 'quran-reader',
      title: 'موضع قراءة محفوظ',
      detail: lastRead ? `آخر قراءة: ${lastRead.surahName}` : 'افتح سورة من القرآن للبدء',
      unlocked: !!lastRead,
    },
    {
      id: 'azkar-start',
      title: 'مواظبة على الذكر',
      detail: completedAzkarCount > 0 ? `أتممت ${completedAzkarCount} ذكراً اليوم` : 'أكمل أول ذكر اليوم',
      unlocked: completedAzkarCount > 0,
    },
    {
      id: 'daily-tasks',
      title: 'إنجاز مهام اليوم',
      detail: totalTasks > 0 && doneTasks === totalTasks ? 'اكتملت جميع مهامك اليوم' : `${doneTasks} من ${totalTasks} مهام`,
      unlocked: totalTasks > 0 && doneTasks === totalTasks,
    },
    {
      id: 'tasbih-saver',
      title: 'جلسات التسبيح',
      detail: totalTasbihCount > 0 ? `إجمالي ${totalTasbihCount} تسبيحة محفوظة` : 'احفظ أول جلسة تسبيح',
      unlocked: totalTasbihCount > 0,
    },
  ];
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6 pb-6">
      <HeritageSectionBanner
        variant="split"
        title="رمضاني"
        subtitle="لوحتك الشخصية المبنية على نشاطك الحقيقي وتقدّمك المحفوظ فقط"
        meta={`نشاط اليوم: ${todayLogs.length} · الإنجازات المحققة: ${unlockedCount} من ${achievements.length}`}
        themeClass="section-banner-khatma"
        icon={Compass}
      />

      {/* Continue Where You Left Off */}
      {lastRead ? (
        <section className="heritage-card-elevated rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 islamic-lattice-bg">
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs font-bold text-gold-700 dark:text-gold-300">
              تابع من حيث توقفت
            </p>
            <h2 className="font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50 truncate">
              {lastRead.surahName}
            </h2>
            <p className="text-xs text-brown-700 dark:text-cream-200/80 tabular-nums">
              الآية {lastRead.ayahNumber} من {lastRead.totalAyahs} · {formatRelativeArabicTime(lastRead.updatedAt)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenSurah(lastRead.surahNumber, lastRead.ayahNumber)}
            className="heritage-btn-gold min-h-[44px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>استكمال</span>
          </button>
        </section>
      ) : (
        <HeritageEmptyState
          icon={BookOpen}
          title="ابدأ رحلتك اليوم"
          description="عند فتح أي سورة أو ذكر أو مهمة سيظهر هنا اختصار ذكي لتتابع من حيث توقفت."
          action={
            <button
              type="button"
              onClick={() => onNavigate('quran')}
              className="heritage-btn-primary min-h-[44px] px-5 rounded-xl text-xs font-bold cursor-pointer"
            >
              تصفح القرآن الكريم
            </button>
          }
        />
      )}

      {/* V4 Integrated Section Shortcuts */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          {id: 'live' as const, label: 'نور رمضان لايف', sub: 'الساعة والعدّادات'},
          {id: 'achievements' as const, label: 'الإنجازات', sub: 'الأوسمة والإحصائيات'},
          {id: 'notifications' as const, label: 'التذكيرات', sub: 'الجدول والسجل'},
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="heritage-card rounded-2xl p-3 text-right hover:border-gold-400/65 transition-colors cursor-pointer space-y-0.5"
          >
            <p className="text-xs font-bold text-burgundy-900 dark:text-cream-50 truncate">
              {item.label}
            </p>
            <p className="text-[11px] text-gold-700 dark:text-gold-300 truncate">{item.sub}</p>
          </button>
        ))}
      </section>

      {/* Real Progress Rings */}
      <section className="space-y-3">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50">
          تقدّمك الفعلي
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <MiniRing
            percent={khatmaPercent}
            label="الختمة"
            valueText={`${khatmaCompleted} / 30 جزء`}
          />
          <MiniRing
            percent={azkarPercent}
            label="الأذكار"
            valueText={`${completedAzkarCount} / ${totalAzkarCount}`}
          />
          <MiniRing
            percent={taskPercent}
            label="المهام اليومية"
            valueText={`${doneTasks} / ${totalTasks}`}
          />
          <MiniRing
            percent={quranSurahProgress}
            label={lastRead ? lastRead.surahName : 'القراءة'}
            valueText={lastRead ? `آية ${lastRead.ayahNumber}` : 'لم تبدأ بعد'}
          />
        </div>

        <div className="heritage-card rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div>
            <p className="text-lg font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
              {surahBookmarksCount + ayahBookmarksCount}
            </p>
            <p className="text-[11px] text-brown-700 dark:text-cream-200/75">علامات القرآن</p>
          </div>
          <div>
            <p className="text-lg font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
              {azkarFavoritesCount + duaFavoritesCount}
            </p>
            <p className="text-[11px] text-brown-700 dark:text-cream-200/75">أذكار وأدعية محفوظة</p>
          </div>
          <div>
            <p className="text-lg font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
              {hadithFavorites.length}
            </p>
            <p className="text-[11px] text-brown-700 dark:text-cream-200/75">أحاديث محفوظة</p>
          </div>
          <div>
            <p className="text-lg font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
              {totalTasbihCount}
            </p>
            <p className="text-[11px] text-brown-700 dark:text-cream-200/75">تسبيحة مسجلة</p>
          </div>
        </div>
      </section>

      {/* Quick Access Shortcuts */}
      <section className="space-y-3">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50">
          اختصارات سريعة
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            {id: 'quran' as const, label: 'القرآن الكريم', icon: BookOpen},
            {id: 'khatma' as const, label: 'الختمة', icon: BookMarked},
            {id: 'azkar' as const, label: 'الأذكار', icon: MoonStar},
            {id: 'tasks' as const, label: 'أهداف اليوم', icon: CheckSquare},
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="heritage-card rounded-2xl p-3 min-h-[56px] flex items-center gap-2.5 text-right hover:border-gold-500/60 transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4 text-gold-700 dark:text-gold-300 shrink-0" />
                <span className="text-xs font-bold text-burgundy-900 dark:text-cream-50 truncate">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Personal Achievements */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50">
            إنجازاتك الشخصية
          </h2>
          <span className="text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums">
            {unlockedCount} / {achievements.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {achievements.map((a) => (
            <div
              key={a.id}
              className={`heritage-card rounded-2xl p-3.5 flex items-center gap-3 ${
                a.unlocked ? 'border-gold-500/60 dark:border-gold-400/55' : 'opacity-75'
              }`}
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                  a.unlocked
                    ? 'bg-gold-500/20 border-gold-400/60 text-gold-700 dark:text-gold-300'
                    : 'bg-cream-200/70 dark:bg-burgundy-800/70 border-gold-600/20 text-brown-700/60 dark:text-cream-200/50'
                }`}
              >
                {a.unlocked ? <Award className="w-5 h-5" /> : <Sparkles className="w-4 h-4" />}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate">
                  {a.title}
                </p>
                <p className="text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums truncate">
                  {a.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ArchDivider />

      {/* Recently Opened Surahs & Played Recitations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-gold-700 dark:text-gold-300" />
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              سور فتحتها مؤخراً
            </h2>
          </div>

          {activity.recentSurahs.length === 0 ? (
            <div className="heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75">
              لم تفتح أي سورة بعد.
            </div>
          ) : (
            <div className="heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden">
              {activity.recentSurahs.slice(0, 5).map((s) => (
                <button
                  key={s.surahNumber}
                  type="button"
                  onClick={() => onOpenSurah(s.surahNumber, s.ayahNumber)}
                  className="w-full px-4 min-h-[54px] flex items-center justify-between gap-2 text-right hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="font-display text-lg font-bold text-burgundy-900 dark:text-cream-50 truncate">
                      {s.surahName}
                    </p>
                    <p className="text-[11px] text-brown-700 dark:text-cream-200/70 tabular-nums">
                      آية {s.ayahNumber} · {formatRelativeArabicTime(s.openedAt)}
                    </p>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-gold-600/80 dark:text-gold-400/80 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <Headphones className="w-4 h-4 text-gold-700 dark:text-gold-300" />
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              تلاوات استمعت إليها مؤخراً
            </h2>
          </div>

          {activity.recentRecitations.length === 0 ? (
            <div className="heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75">
              لم تشغّل أي تلاوة صوتية بعد.
            </div>
          ) : (
            <div className="heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden">
              {activity.recentRecitations.slice(0, 5).map((r) => (
                <button
                  key={`${r.surahNumber}-${r.reciterId}`}
                  type="button"
                  onClick={() => onOpenSurah(r.surahNumber)}
                  className="w-full px-4 min-h-[54px] flex items-center justify-between gap-2 text-right hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="font-display text-lg font-bold text-burgundy-900 dark:text-cream-50 truncate">
                      {r.surahName}
                    </p>
                    <p className="text-[11px] text-brown-700 dark:text-cream-200/70 truncate">
                      {r.reciterName} · {formatRelativeArabicTime(r.playedAt)}
                    </p>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-gold-600/80 dark:text-gold-400/80 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Recently Viewed Azkar & Duas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <MoonStar className="w-4 h-4 text-gold-700 dark:text-gold-300" />
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              أذكار تصفّحتها مؤخراً
            </h2>
          </div>

          {activity.recentAzkar.length === 0 ? (
            <div className="heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75">
              لا توجد أذكار مسجلة بعد.
            </div>
          ) : (
            <div className="heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden">
              {activity.recentAzkar.slice(0, 5).map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => onOpenAzkarCategory(a.category)}
                  className="w-full px-4 min-h-[54px] flex items-center justify-between gap-2 text-right hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate">
                      {a.title}
                    </p>
                    <p className="text-[11px] text-brown-700 dark:text-cream-200/70">
                      {a.categoryLabel} · {formatRelativeArabicTime(a.viewedAt)}
                    </p>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-gold-600/80 dark:text-gold-400/80 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <HandHeart className="w-4 h-4 text-gold-700 dark:text-gold-300" />
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              أدعية تصفّحتها مؤخراً
            </h2>
          </div>

          {activity.recentDuas.length === 0 ? (
            <div className="heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75">
              لا توجد أدعية مسجلة بعد.
            </div>
          ) : (
            <div className="heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden">
              {activity.recentDuas.slice(0, 5).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => onNavigate('duas')}
                  className="w-full px-4 min-h-[54px] flex items-center justify-between gap-2 text-right hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate">
                      {d.title}
                    </p>
                    <p className="text-[11px] text-brown-700 dark:text-cream-200/70">
                      {d.categoryLabel} · {formatRelativeArabicTime(d.viewedAt)}
                    </p>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-gold-600/80 dark:text-gold-400/80 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Recently Completed Tasks & Daily Activity Log */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gold-700 dark:text-gold-300" />
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              مهام أنجزتها مؤخراً
            </h2>
          </div>

          {activity.completedTasks.length === 0 ? (
            <div className="heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75">
              علّم أي مهمة كمكتملة ليظهر سجلك هنا.
            </div>
          ) : (
            <div className="heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden">
              {activity.completedTasks.slice(0, 6).map((t) => (
                <div key={`${t.id}-${t.completedAt}`} className="px-4 py-3 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-burgundy-900 dark:text-cream-50 truncate">
                    {t.title}
                  </span>
                  <span className="text-[11px] text-gold-700 dark:text-gold-300 whitespace-nowrap shrink-0">
                    {formatRelativeArabicTime(t.completedAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-gold-700 dark:text-gold-300" />
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              سجل نشاط اليوم
            </h2>
          </div>

          {todayLogs.length === 0 ? (
            <div className="heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75">
              لا يوجد نشاط مسجّل اليوم بعد.
            </div>
          ) : (
            <div className="heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden">
              {todayLogs.slice(0, 6).map((log) => (
                <button
                  key={log.id}
                  type="button"
                  onClick={() => onNavigate(log.targetPage)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-2 text-right hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate">
                      {log.title}
                    </p>
                    <p className="text-[11px] text-brown-700 dark:text-cream-200/70 truncate">
                      {log.detail}
                    </p>
                  </div>
                  <span className="text-[11px] text-gold-700 dark:text-gold-300 whitespace-nowrap shrink-0">
                    {formatRelativeArabicTime(log.timestamp)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Recently Used Features & Search History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="space-y-2.5">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gold-700 dark:text-gold-300" />
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              أقسام استخدمتها مؤخراً
            </h2>
          </div>

          {activity.recentFeatures.length === 0 ? (
            <div className="heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75">
              تصفّح أقسام الموقع لتظهر هنا لسرعة الوصول.
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {activity.recentFeatures.map((f) => (
                <button
                  key={f.pageId}
                  type="button"
                  onClick={() => onNavigate(f.pageId)}
                  className="heritage-btn-secondary min-h-[40px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <CircleDot className="w-3.5 h-3.5 text-gold-600 dark:text-gold-400" />
                  <span>{f.label}</span>
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-gold-700 dark:text-gold-300" />
              <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
                سجل البحث
              </h2>
            </div>

            {activity.searchHistory.length > 0 && (
              <button
                type="button"
                onClick={onClearSearchHistory}
                className="min-h-[36px] px-2 text-xs font-semibold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>مسح</span>
              </button>
            )}
          </div>

          {activity.searchHistory.length === 0 ? (
            <div className="heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75">
              لم تقم بأي عمليات بحث بعد.
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {activity.searchHistory.slice(0, 10).map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => onRunSearch(entry)}
                  className="heritage-card rounded-xl px-3 min-h-[38px] text-xs font-semibold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 transition-colors cursor-pointer"
                >
                  <span>{entry.query}</span>
                  <span className="text-[10px] text-gold-700 dark:text-gold-300 mr-1.5">
                    · {SEARCH_SCOPE_LABELS[entry.scope]}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
