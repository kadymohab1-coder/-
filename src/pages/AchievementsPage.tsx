import {useMemo, useState} from 'react';
import type {User} from 'firebase/auth';
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Cloud,
  CloudDownload,
  CloudUpload,
  Flame,
  History,
  Lock,
  MoonStar,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {HeritageEmptyState, HeritageSectionBanner} from '../components/HeritageFeedback';
import type {
  AchievementCategory,
  AchievementProgressItem,
  DailyTask,
  KhatmaPlan,
  SmartUserActivity,
  StoredAchievementsState,
  TasbihSession,
} from '../types';
import {
  buildWeeklyBars,
  computeCurrentStreak,
  computeLongestStreak,
} from '../utils/achievements';
import {formatRelativeArabicTime, isSameLocalDay} from '../utils/activityTracker';

type AchievementsTab = 'gallery' | 'stats' | 'timeline' | 'sync';

interface AchievementsPageProps {
  achievements: AchievementProgressItem[];
  storedState: StoredAchievementsState;
  activity: SmartUserActivity;
  khatmaPlans: KhatmaPlan[];
  tasks: DailyTask[];
  completedAzkarCount: number;
  totalAzkarCount: number;
  tasbihSessions: TasbihSession[];
  user: User | null;
  syncing: boolean;
  syncMessage: string | null;
  lastSyncedAt: string | null;
  onSignIn: () => void;
  onPushSync: () => void;
  onPullSync: () => void;
}

const CATEGORY_LABELS: Record<AchievementCategory, string> = {
  quran: 'القرآن',
  azkar: 'الأذكار',
  worship: 'العبادات',
  consistency: 'الاستمرارية',
};

function getBadgeIcon(category: AchievementCategory) {
  if (category === 'quran') return BookOpen;
  if (category === 'azkar') return MoonStar;
  if (category === 'consistency') return Flame;
  return Trophy;
}

export function AchievementsPage({
  achievements,
  storedState,
  activity,
  khatmaPlans,
  tasks,
  completedAzkarCount,
  totalAzkarCount,
  tasbihSessions,
  user,
  syncing,
  syncMessage,
  lastSyncedAt,
  onSignIn,
  onPushSync,
  onPullSync,
}: AchievementsPageProps) {
  const [activeTab, setActiveTab] = useState<AchievementsTab>('gallery');
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'progress'>('all');

  const unlockedBadges = useMemo(
    () => achievements.filter((a) => a.unlocked),
    [achievements]
  );
  const unlockedCount = unlockedBadges.length;
  const totalCount = achievements.length;
  const overallPercent = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;

  const latestUnlocked = useMemo(() => {
    if (unlockedBadges.length === 0) return null;
    return [...unlockedBadges].sort((a, b) => {
      const ta = a.unlockedAt ? new Date(a.unlockedAt).getTime() : 0;
      const tb = b.unlockedAt ? new Date(b.unlockedAt).getTime() : 0;
      return tb - ta;
    })[0];
  }, [unlockedBadges]);

  const closestLocked = useMemo(() => {
    const locked = achievements.filter((a) => !a.unlocked);
    if (locked.length === 0) return null;
    return [...locked].sort((a, b) => b.percent - a.percent)[0];
  }, [achievements]);

  const featuredBadge = latestUnlocked ?? closestLocked;
  const FeaturedIcon = featuredBadge ? getBadgeIcon(featuredBadge.category) : Trophy;

  const quranStreak = computeCurrentStreak(storedState.quranReadDates);
  const bestQuranStreak = computeLongestStreak(storedState.quranReadDates);
  const activeStreak = computeCurrentStreak(storedState.activeDates);

  const weeklyBars = useMemo(
    () => buildWeeklyBars(activity, storedState),
    [activity, storedState]
  );
  const maxWeeklyCount = Math.max(1, ...weeklyBars.map((b) => b.count));

  const todayActions = activity.activityLog.filter((item) => isSameLocalDay(item.timestamp)).length;
  const totalTasbih = tasbihSessions.reduce((sum, s) => sum + (Number(s.count) || 0), 0);
  const totalCompletedJuz = khatmaPlans.reduce((sum, p) => sum + p.completedJuz.length, 0);
  const completedTasksCount = tasks.filter((t) => t.completed).length;

  const filteredAchievements = achievements.filter((item) => {
    if (filter === 'unlocked') return item.unlocked;
    if (filter === 'progress') return !item.unlocked;
    return true;
  });

  const timelineItems = useMemo(() => {
    const badgeEvents = achievements
      .filter((a) => a.unlocked && a.unlockedAt)
      .map((a) => ({
        id: `badge-${a.id}`,
        title: `وسام: ${a.title}`,
        detail: a.encouragement,
        timestamp: a.unlockedAt!,
        isBadge: true,
      }));
    const logEvents = activity.activityLog.map((item) => ({
      id: item.id,
      title: item.title,
      detail: item.detail,
      timestamp: item.timestamp,
      isBadge: false,
    }));
    return [...badgeEvents, ...logEvents]
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 28);
  }, [achievements, activity.activityLog]);

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        variant="trophy"
        title="منصة الأوسمة والإنجازات"
        subtitle="كل خطوة صادقة في طاعة الله لها أثرها — تقدّم بهدوء وطمأنينة"
        meta={`${unlockedCount} من ${totalCount} وسام · ${overallPercent}%`}
        themeClass="section-banner-achievements"
        icon={Trophy}
      />

      {/* Featured Trophy Podium */}
      {featuredBadge && (
        <section className="rounded-3xl bg-gradient-to-br from-[#1b1b22] via-[#121216] to-[#0a0a0d] border border-gold-400/50 p-5 sm:p-6 shadow-xl text-cream-50">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center shrink-0 border-2 shadow-lg ${
                  featuredBadge.unlocked
                    ? 'bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 border-gold-200 text-burgundy-950'
                    : 'bg-white/5 border-gold-400/35 text-gold-300'
                }`}
              >
                <FeaturedIcon className="w-9 h-9" />
              </div>

              <div className="min-w-0 space-y-1">
                <p className="text-[11px] font-bold text-gold-300">
                  {latestUnlocked ? 'آخر وسام مكتسب' : 'أقرب وسام قادم'} · {CATEGORY_LABELS[featuredBadge.category]}
                </p>
                <h2 className="font-display text-2xl font-bold text-white leading-snug">
                  {featuredBadge.title}
                </h2>
                <p className="text-xs text-cream-200/80 leading-relaxed">
                  {featuredBadge.unlocked ? featuredBadge.encouragement : featuredBadge.description}
                </p>
                {!featuredBadge.unlocked && (
                  <p className="text-[11px] font-semibold text-gold-300 tabular-nums pt-0.5">
                    التقدّم: {featuredBadge.current} / {featuredBadge.target} ({featuredBadge.percent}%)
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 sm:border-r sm:border-white/10 sm:pr-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/10 text-center shrink-0">
              <div>
                <p className="text-[11px] text-cream-200/70">سلسلة القرآن</p>
                <p className="font-display text-xl font-bold text-gold-300 tabular-nums mt-0.5">
                  {quranStreak}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-cream-200/70">أفضل سلسلة</p>
                <p className="font-display text-xl font-bold text-white tabular-nums mt-0.5">
                  {bestQuranStreak}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-cream-200/70">نشاط اليوم</p>
                <p className="font-display text-xl font-bold text-white tabular-nums mt-0.5">
                  {todayActions}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/10 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-cream-200/80 tabular-nums">
              <span>تقدّمك الكلي في الأوسمة</span>
              <span className="text-gold-300">{overallPercent}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-l from-gold-200 via-gold-400 to-gold-500 transition-all duration-500"
                style={{width: `${overallPercent}%`}}
              />
            </div>
          </div>
        </section>
      )}

      {/* Segmented Tabs */}
      <div className="grid grid-cols-4 gap-1 p-1 rounded-2xl heritage-card-soft">
        {[
          {id: 'gallery' as const, label: 'الأوسمة', icon: Award},
          {id: 'stats' as const, label: 'الإحصائيات', icon: BarChart3},
          {id: 'timeline' as const, label: 'الخط الزمني', icon: History},
          {id: 'sync' as const, label: 'المزامنة', icon: Cloud},
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[42px] px-1 rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'heritage-tab-active'
                  : 'text-burgundy-900 dark:text-cream-200 hover:text-gold-700 dark:hover:text-gold-300'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: BADGE GALLERY */}
      {activeTab === 'gallery' && (
        <div className="space-y-3.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              {id: 'all' as const, label: `الكل (${totalCount})`},
              {id: 'unlocked' as const, label: `المفتوحة (${unlockedCount})`},
              {id: 'progress' as const, label: `قيد التقدّم (${totalCount - unlockedCount})`},
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  filter === f.id
                    ? 'heritage-tab-active'
                    : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {filteredAchievements.length === 0 ? (
            <HeritageEmptyState
              icon={Award}
              title="لا توجد أوسمة في هذا التصنيف حالياً"
              description="واصل عباداتك اليومية بهدوء وستُضاف أوسمتك تلقائياً دون أي ضغط."
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filteredAchievements.map((badge) => {
                const Icon = getBadgeIcon(badge.category);
                return (
                  <article
                    key={badge.id}
                    className={`rounded-2xl p-4 sm:p-5 flex flex-col gap-3 transition-all ${
                      badge.unlocked
                        ? 'heritage-card-elevated border-2 border-gold-400/70'
                        : 'heritage-card-soft opacity-80'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="relative shrink-0">
                        <span
                          className={`w-14 h-14 rounded-full flex items-center justify-center border-2 ${
                            badge.unlocked
                              ? 'bg-gradient-to-br from-gold-200 via-gold-400 to-gold-600 border-gold-200 text-burgundy-950 shadow-md'
                              : 'bg-cream-200/60 dark:bg-white/5 border-gold-600/20 dark:border-white/15 text-brown-700/55 dark:text-cream-200/45'
                          }`}
                        >
                          <Icon className="w-6 h-6" />
                        </span>
                        {!badge.unlocked && (
                          <span className="w-5 h-5 rounded-full bg-cream-50 dark:bg-burgundy-900 border border-gold-600/25 dark:border-white/20 flex items-center justify-center text-brown-700/70 dark:text-cream-200/60 absolute -bottom-0.5 -left-0.5">
                            <Lock className="w-2.5 h-2.5" />
                          </span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                          <span className={badge.unlocked ? 'text-gold-700 dark:text-gold-300' : 'text-brown-700/75 dark:text-cream-200/60'}>
                            {CATEGORY_LABELS[badge.category]}
                          </span>
                          {badge.unlocked ? (
                            <span className="inline-flex items-center gap-1 text-gold-700 dark:text-gold-300">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>مفتوح</span>
                            </span>
                          ) : (
                            <span className="text-brown-700/65 dark:text-cream-200/50 tabular-nums">
                              {badge.percent}%
                            </span>
                          )}
                        </div>
                        <h3 className={`font-display text-lg font-bold leading-snug mt-0.5 ${badge.unlocked ? 'text-burgundy-900 dark:text-cream-50' : 'text-burgundy-900/80 dark:text-cream-100/75'}`}>
                          {badge.title}
                        </h3>
                        <p className="text-xs text-brown-700 dark:text-cream-200/75 mt-0.5 leading-relaxed">
                          {badge.description}
                        </p>
                      </div>
                    </div>

                    {!badge.unlocked ? (
                      <div className="space-y-1.5 mt-auto pt-1">
                        <div className="flex items-center justify-between text-[11px] font-semibold tabular-nums text-brown-700/80 dark:text-cream-200/65">
                          <span>متبقي {Math.max(0, badge.target - badge.current)}</span>
                          <span>
                            {badge.current} / {badge.target}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-cream-200 dark:bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gold-500/75 dark:bg-gold-400/75 transition-all duration-300"
                            style={{width: `${badge.percent}%`}}
                          />
                        </div>
                      </div>
                    ) : (
                      <p className="text-[11px] text-brown-700/90 dark:text-cream-200/80 leading-relaxed pt-2 mt-auto border-t border-[var(--border-gold)]">
                        {badge.encouragement}
                        {badge.unlockedAt && (
                          <span className="block text-[10px] font-semibold text-gold-700 dark:text-gold-300 mt-0.5 tabular-nums">
                            أُنجز في{' '}
                            {new Date(badge.unlockedAt).toLocaleDateString('ar', {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        )}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: DAILY & WEEKLY STATISTICS */}
      {activeTab === 'stats' && (
        <div className="space-y-4">
          <section className="heritage-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
                  نشاطك خلال آخر 7 أيام
                </h3>
                <p className="text-xs text-brown-700 dark:text-cream-200/75">
                  مبني فقط على عباداتك المسجّلة فعلياً على هذا الجهاز
                </p>
              </div>
              <span className="text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums shrink-0">
                سلسلة: {activeStreak} يوم
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-36 pt-3">
              {weeklyBars.map((bar) => {
                const heightPct = bar.count > 0 ? Math.max(18, Math.round((bar.count / maxWeeklyCount) * 100)) : 8;
                return (
                  <div key={bar.dateKey} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10px] font-bold text-gold-700 dark:text-gold-300 tabular-nums">
                      {bar.count > 0 ? bar.count : '—'}
                    </span>
                    <div className="w-full max-w-[34px] h-20 rounded-xl bg-cream-200/70 dark:bg-burgundy-800/70 flex items-end overflow-hidden p-0.5">
                      <div
                        className={`w-full rounded-lg transition-all duration-300 ${
                          bar.count > 0
                            ? bar.isToday
                              ? 'bg-gradient-to-t from-gold-500 to-gold-300'
                              : 'bg-gold-500/70 dark:bg-gold-400/70'
                            : 'bg-brown-700/15 dark:bg-white/10'
                        }`}
                        style={{height: `${heightPct}%`}}
                      />
                    </div>
                    <span
                      className={`text-[10px] font-semibold truncate max-w-full ${
                        bar.isToday
                          ? 'text-gold-700 dark:text-gold-300'
                          : 'text-brown-700/80 dark:text-cream-200/70'
                      }`}
                    >
                      {bar.dayLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              {label: 'أجزاء الختمة', value: totalCompletedJuz},
              {label: 'الأذكار المكتملة', value: `${completedAzkarCount}/${totalAzkarCount}`},
              {label: 'مهام اليوم', value: `${completedTasksCount}/${tasks.length}`},
              {label: 'إجمالي التسبيحات', value: totalTasbih},
            ].map((stat) => (
              <div key={stat.label} className="heritage-card rounded-2xl p-4 text-center space-y-1">
                <p className="text-[11px] font-semibold text-brown-700 dark:text-cream-200/75">
                  {stat.label}
                </p>
                <p className="font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
                  {stat.value}
                </p>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* TAB 3: PERSONAL ACTIVITY TIMELINE */}
      {activeTab === 'timeline' && (
        <section className="heritage-card rounded-2xl p-4 sm:p-5 space-y-3">
          <h3 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
            الخط الزمني لإنجازاتك
          </h3>

          {timelineItems.length === 0 ? (
            <HeritageEmptyState
              icon={History}
              title="سجلك لا يزال فارغاً"
              description="ابدأ بتلاوة القرآن أو الأذكار أو إكمال مهمة لتظهر خطواتك هنا تلقائياً."
            />
          ) : (
            <div className="divide-y divide-[var(--border-gold)]">
              {timelineItems.map((entry) => (
                <div key={entry.id} className="py-3 flex items-start gap-3">
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border ${
                      entry.isBadge
                        ? 'bg-gold-500/20 border-gold-400 text-gold-700 dark:text-gold-300'
                        : 'bg-cream-200/70 dark:bg-burgundy-800/70 border-gold-600/20 dark:border-gold-400/20 text-brown-700 dark:text-cream-200'
                    }`}
                  >
                    {entry.isBadge ? <Award className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate">
                        {entry.title}
                      </p>
                      <span className="text-[11px] text-gold-700 dark:text-gold-300 whitespace-nowrap shrink-0">
                        {formatRelativeArabicTime(entry.timestamp)}
                      </span>
                    </div>
                    <p className="text-xs text-brown-700 dark:text-cream-200/75 leading-relaxed">
                      {entry.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: FIREBASE SYNC */}
      {activeTab === 'sync' && (
        <section className="heritage-card rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              حفظ الإنجازات ومزامنتها
            </h3>
            <p className="text-xs text-brown-700 dark:text-cream-200/80 leading-relaxed">
              تُحفظ أوسمتك وسلسلة أيامك تلقائياً على هذا الجهاز، وعند تسجيل الدخول يمكنك مزامنتها بأمان مع حسابك السحابي.
            </p>
          </div>

          {!user ? (
            <button
              type="button"
              onClick={onSignIn}
              className="heritage-btn-gold w-full min-h-[46px] rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Cloud className="w-4 h-4" />
              <span>تسجيل الدخول بحساب Google للمزامنة</span>
            </button>
          ) : (
            <div className="space-y-3">
              <div className="heritage-card-soft rounded-xl p-3 text-xs text-burgundy-900 dark:text-cream-100">
                <p className="font-bold">الحساب المتصل: {user.displayName || user.email}</p>
                {lastSyncedAt && (
                  <p className="text-brown-700 dark:text-cream-200/75 mt-0.5 tabular-nums">
                    آخر مزامنة:{' '}
                    {new Date(lastSyncedAt).toLocaleString('ar', {
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={syncing}
                  onClick={onPushSync}
                  className="heritage-btn-primary min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  <CloudUpload className="w-4 h-4" />
                  <span>{syncing ? 'جاري الرفع...' : 'رفع الإنجازات'}</span>
                </button>
                <button
                  type="button"
                  disabled={syncing}
                  onClick={onPullSync}
                  className="heritage-btn-secondary min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  <CloudDownload className="w-4 h-4" />
                  <span>{syncing ? 'جاري السحب...' : 'استرجاع ودمج'}</span>
                </button>
              </div>
            </div>
          )}

          {syncMessage && (
            <p className="text-xs font-semibold text-gold-700 dark:text-gold-300 text-center">
              {syncMessage}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
