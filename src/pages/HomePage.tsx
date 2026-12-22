import {
  Award,
  Bell,
  BookMarked,
  BookOpen,
  CheckSquare,
  ChevronLeft,
  CircleDot,
  Clock,
  Compass,
  HandHeart,
  HelpCircle,
  MoonStar,
  Radio,
  ScrollText,
  Settings,
} from 'lucide-react';
import {HeartRemindersCard} from '../components/HeartReminderStrip';
import type {AzkarCategory, DailyTask, LastReadPosition, PageId, PrayerScheduleData} from '../types';
import {
  formatToArabic12h,
  getArabicGregorianDate,
  getDaysUntilEid,
  getFallbackHijriDate,
  getNextPrayer,
  PRAYER_LABELS,
} from '../utils/prayer';
import {
  ArchCrownLine,
  ArchDivider,
  CornerFiligree,
  CrescentEmblem,
  HangingLantern,
} from '../components/HeritageOrnaments';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenAzkarCategory: (category: AzkarCategory) => void;
  prayerData: PrayerScheduleData | null;
  prayerLoading: boolean;
  tasks: DailyTask[];
  lastRead: LastReadPosition | null;
  completedAzkarCount: number;
  totalAzkarCount: number;
}

const HERO_IMAGE = '/src/assets/images/hero_ramadan_lantern_1797732802394.jpg';
const TILE_IMAGE = '/src/assets/images/heritage_arabesque_tile_1797732801664.jpg';

const QUICK_ACCESS_ITEMS = [
  {id: 'my_ramadan' as const, title: 'رمضاني', desc: 'نشاطك وتقدّمك', icon: Compass, tone: 'from-gold-500/18 to-burgundy-800/12'},
  {id: 'live' as const, title: 'لايف', desc: 'الساعة والعدّادات الحية', icon: Radio, tone: 'from-burgundy-700/18 to-gold-500/15'},
  {id: 'achievements' as const, title: 'الإنجازات', desc: 'الأوسمة والإحصائيات', icon: Award, tone: 'from-gold-500/18 to-brown-800/12'},
  {id: 'khatma' as const, title: 'ختمة القرآن', desc: 'الأجزاء الثلاثون', icon: BookMarked, tone: 'from-burgundy-800/10 to-gold-500/10'},
  {id: 'hadith' as const, title: 'الأحاديث', desc: 'البخاري ومسلم', icon: ScrollText, tone: 'from-brown-800/10 to-gold-500/10'},
  {id: 'duas' as const, title: 'الأدعية', desc: 'أدعية مصنفة', icon: HandHeart, tone: 'from-burgundy-700/10 to-gold-500/10'},
  {id: 'quiz' as const, title: 'اختبر معلوماتك', desc: 'بنك أسئلة إسلامية موثقة', icon: HelpCircle, tone: 'from-gold-500/18 to-burgundy-800/12'},
  {id: 'tasbih' as const, title: 'المسبحة', desc: 'تسبيح وحفظ الجلسات', icon: CircleDot, tone: 'from-brown-700/10 to-gold-400/10'},
  {id: 'azkar' as const, title: 'الأذكار', desc: 'سبعة أقسام يومية', icon: MoonStar, tone: 'from-burgundy-800/10 to-brown-800/10'},
  {id: 'quran' as const, title: 'القرآن الكريم', desc: 'قراءة وتلاوة', icon: BookOpen, tone: 'from-gold-500/15 to-burgundy-800/10'},
  {id: 'prayer' as const, title: 'الصلاة', desc: 'المواقيت والإمساكية', icon: Clock, tone: 'from-brown-800/10 to-burgundy-800/10'},
  {id: 'tasks' as const, title: 'المهام', desc: 'خطة اليوم', icon: CheckSquare, tone: 'from-burgundy-700/10 to-brown-800/10'},
  {id: 'notifications' as const, title: 'التذكيرات', desc: 'إشعارات الصلاة والورد', icon: Bell, tone: 'from-gold-500/14 to-burgundy-800/10'},
  {id: 'settings' as const, title: 'الإعدادات', desc: 'المظهر والخط', icon: Settings, tone: 'from-brown-800/10 to-gold-600/10'},
];

export function HomePage({
  onNavigate,
  onOpenAzkarCategory,
  prayerData,
  prayerLoading,
  tasks,
  lastRead,
  completedAzkarCount,
  totalAzkarCount,
}: HomePageProps) {
  const hijriDate = prayerData?.hijriDate || getFallbackHijriDate();
  const gregorianDate = prayerData?.gregorianDate || getArabicGregorianDate();
  const eidInfo = getDaysUntilEid();
  const nextPrayer = prayerData ? getNextPrayer(prayerData.timings) : null;

  const doneTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  const taskPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
  const azkarPercent = totalAzkarCount > 0 ? Math.round((completedAzkarCount / totalAzkarCount) * 100) : 0;

  return (
    <div className="space-y-6 pb-4">
      {/* Ramadan Greeting Arch Hero */}
      <section className="relative overflow-hidden rounded-3xl arch-card-top border border-gold-400/45 bg-burgundy-950 shadow-2xl">
          <div className="relative h-[270px] sm:h-[310px] w-full overflow-hidden">
            <img
              src={HERO_IMAGE}
              alt="فانوس رمضاني نحاسي مضاء تحت قوس إسلامي مع هلال السماء"
              referrerPolicy="no-referrer"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-burgundy-950 via-burgundy-950/65 to-burgundy-950/20"
            />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold-300/80 to-transparent" />

            <HangingLantern className="w-8 h-14 text-gold-300/85 absolute top-0 left-5 sm:left-7 animate-lantern-sway pointer-events-none" />
            <HangingLantern className="w-7 h-12 text-gold-300/70 absolute top-0 right-5 sm:right-7 hidden sm:block animate-lantern-sway-delayed pointer-events-none" />

            <CornerFiligree className="w-7 h-7 text-gold-300/55 absolute bottom-3 right-3 pointer-events-none" />
            <CornerFiligree flip className="w-7 h-7 text-gold-300/55 absolute bottom-3 left-3 pointer-events-none" />

            <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-gold-200 mb-2">
                <CrescentEmblem className="w-4 h-4 shrink-0 text-gold-300 animate-star-twinkle" />
                <span>{hijriDate}</span>
                <span aria-hidden="true" className="opacity-65">·</span>
                <span className="truncate">{gregorianDate}</span>
              </div>

              <h1 className="font-display text-[clamp(2rem,6.5vw,3.1rem)] font-bold text-cream-50 leading-tight text-balance">
                {eidInfo.heroTitle}
              </h1>
              <p className="text-sm text-cream-200/90 mt-1.5 max-w-xl leading-relaxed">
                {eidInfo.heroSubtitle}
              </p>
              <div className="mt-3.5 flex items-center justify-between gap-3 flex-wrap">
                <p className="text-xs font-bold text-gold-300 tabular-nums">
                  {eidInfo.label}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('quran')}
                  className="heritage-btn-gold min-h-[40px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{lastRead ? 'استكمال التلاوة' : 'افتح المصحف'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

      {/* Next Prayer & Today's Schedule */}
      <section className="relative overflow-hidden heritage-card-elevated rounded-2xl p-4 sm:p-6 islamic-lattice-bg">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="min-w-0">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 leading-tight">
              مواقيت الصلاة اليوم
            </h2>
            <p className="text-xs text-brown-700 dark:text-cream-200/80 mt-0.5 truncate">
              {prayerData ? prayerData.cityLabel : 'جاري جلب المواقيت...'}
              {nextPrayer && (
                <>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span className="text-gold-700 dark:text-gold-300 font-bold tabular-nums">
                    {nextPrayer.label} {nextPrayer.remainingText}
                  </span>
                </>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('prayer')}
            className="heritage-btn-secondary min-h-[42px] px-3 rounded-xl text-xs font-bold text-gold-700 dark:text-gold-300 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>التفاصيل</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {prayerLoading && !prayerData ? (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {Array.from({length: 6}).map((_, i) => (
              <div
                key={i}
                className="h-14 rounded-xl bg-cream-200/75 dark:bg-burgundy-800/75 animate-pulse"
              />
            ))}
          </div>
        ) : prayerData ? (
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {(['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const).map((key) => {
              const isNext = nextPrayer?.key === key;
              return (
                <div
                  key={key}
                  className={`rounded-xl py-2.5 px-2 text-center border transition-colors ${
                    isNext
                      ? 'heritage-tab-active text-cream-50'
                      : 'bg-cream-200/60 dark:bg-burgundy-900/80 text-burgundy-900 dark:text-cream-100 border-gold-600/20 dark:border-gold-400/20'
                  }`}
                >
                  <div
                    className={`text-[11px] font-semibold ${
                      isNext ? 'text-gold-300' : 'text-brown-700 dark:text-cream-200/75'
                    }`}
                  >
                    {PRAYER_LABELS[key]}
                  </div>
                  <div className="text-xs font-bold mt-0.5 tabular-nums whitespace-nowrap">
                    {formatToArabic12h(prayerData.timings[key])}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('prayer')}
            className="w-full min-h-[48px] rounded-xl text-xs font-semibold text-gold-700 dark:text-gold-300 bg-cream-200/55 dark:bg-burgundy-800/65 border border-gold-600/25 dark:border-gold-400/25 hover:border-gold-400/55 transition-colors cursor-pointer"
          >
            افتح صفحة مواقيت الصلاة لإعادة المحاولة أو اختيار مدينتك
          </button>
        )}
      </section>

      {/* Quran Reading Progress & Daily Tasks Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('quran')}
          className="heritage-card rounded-2xl p-4 sm:p-5 text-right hover:border-gold-500/65 dark:hover:border-gold-400/65 transition-all active:scale-[0.99] cursor-pointer flex flex-col justify-between gap-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gold-700 dark:text-gold-300">
                القرآن الكريم
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 mt-0.5 truncate">
                {lastRead ? `متابعة ${lastRead.surahName}` : 'ابدأ تلاوة القرآن'}
              </h3>
              <p className="text-xs text-brown-700 dark:text-cream-200/75 mt-1 tabular-nums">
                {lastRead
                  ? `الآية ${lastRead.ayahNumber} من ${lastRead.totalAyahs}`
                  : '114 سورة بالنص العثماني الكامل'}
              </p>
            </div>
            <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cream-200 to-cream-100 dark:from-burgundy-800 dark:to-burgundy-900 border border-gold-600/35 dark:border-gold-400/35 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0">
              <BookOpen className="w-5 h-5" />
            </span>
          </div>

          <div className="flex items-center justify-between text-xs font-bold text-gold-700 dark:text-gold-300 pt-2.5 border-t border-gold-600/15 dark:border-gold-400/15">
            <span>{lastRead ? 'استكمال القراءة' : 'تصفح السور'}</span>
            <ChevronLeft className="w-4 h-4" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('tasks')}
          className="heritage-card rounded-2xl p-4 sm:p-5 text-right hover:border-gold-500/65 dark:hover:border-gold-400/65 transition-all active:scale-[0.99] cursor-pointer flex flex-col justify-between gap-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gold-700 dark:text-gold-300">
                المهام اليومية
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50 mt-0.5 tabular-nums">
                {doneTasks} من {totalTasks} مكتملة
              </h3>
              <div className="mt-2.5 h-2 w-full rounded-full bg-cream-200 dark:bg-burgundy-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-gold-300 to-gold-500 transition-all duration-300"
                  style={{width: `${taskPercent}%`}}
                />
              </div>
            </div>
            <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cream-200 to-cream-100 dark:from-burgundy-800 dark:to-burgundy-900 border border-gold-600/35 dark:border-gold-400/35 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0">
              <CheckSquare className="w-5 h-5" />
            </span>
          </div>

          <div className="flex items-center justify-between text-xs font-bold text-gold-700 dark:text-gold-300 pt-2.5 border-t border-gold-600/15 dark:border-gold-400/15">
            <span>إدارة مهام اليوم</span>
            <span className="tabular-nums">{taskPercent}%</span>
          </div>
        </button>
      </section>

      {/* Azkar Shortcuts */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50">
              اختصارات الأذكار اليومية
            </h2>
            <p className="text-xs text-brown-700 dark:text-cream-200/75 tabular-nums">
              أتممت {completedAzkarCount} من {totalAzkarCount} ذكراً ({azkarPercent}%)
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('azkar')}
            className="min-h-[44px] px-2.5 text-xs font-bold text-gold-700 dark:text-gold-300 hover:underline cursor-pointer whitespace-nowrap"
          >
            عرض الكل
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            {id: 'morning' as const, label: 'أذكار الصباح', sub: 'بداية اليوم'},
            {id: 'evening' as const, label: 'أذكار المساء', sub: 'سكينة المساء'},
            {id: 'ramadan' as const, label: 'أذكار رمضان', sub: 'الإفطار والصلاة'},
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenAzkarCategory(item.id)}
              className="heritage-card rounded-2xl p-3 text-center hover:border-gold-500/65 dark:hover:border-gold-400/65 active:scale-[0.98] transition-all min-h-[82px] flex flex-col items-center justify-center gap-1 cursor-pointer islamic-lattice-bg"
            >
              <span className="font-display text-sm sm:text-base font-bold text-burgundy-900 dark:text-cream-50 leading-tight">
                {item.label}
              </span>
              <span className="text-[11px] text-brown-700 dark:text-cream-200/75">
                {item.sub}
              </span>
            </button>
          ))}
        </div>
      </section>

      <ArchDivider />

      {/* Quick Access to All Active Sections */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-burgundy-900 dark:text-cream-50">
            أقسام نور رمضان
          </h2>
          <span className="text-[11px] font-semibold text-gold-700 dark:text-gold-300 tabular-nums">
            {QUICK_ACCESS_ITEMS.length} أقسام
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {QUICK_ACCESS_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`heritage-card rounded-2xl p-3.5 text-right flex items-center gap-3 hover:border-gold-500/65 dark:hover:border-gold-400/65 active:scale-[0.985] transition-all min-h-[70px] cursor-pointer bg-gradient-to-l ${item.tone}`}
              >
                <span className="w-10 h-10 rounded-xl bg-cream-50/80 dark:bg-burgundy-800/90 border border-gold-600/30 dark:border-gold-400/30 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0">
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate">
                    {item.title}
                  </span>
                  <span className="block text-[11px] text-brown-700 dark:text-cream-200/75 truncate">
                    {item.desc}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <HeartRemindersCard />

      {/* Heritage Reflection Arch Card */}
      <section className="relative overflow-hidden arch-section-frame border border-gold-400/45 bg-burgundy-950 shadow-xl">
        <img
          src={TILE_IMAGE}
          alt="زخرفة هندسية إسلامية باللون العنابي والخشب الداكن والذهب"
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-burgundy-950/92 via-burgundy-950/80 to-brown-950/88"
        />
        <CornerFiligree className="w-6 h-6 text-gold-300/60 absolute top-3 right-3 pointer-events-none" />
        <CornerFiligree flip className="w-6 h-6 text-gold-300/60 absolute top-3 left-3 pointer-events-none" />

        <div className="relative px-5 py-6 sm:px-8 sm:py-7 text-center space-y-2.5">
          <div className="max-w-[200px] mx-auto text-gold-300/80">
            <ArchCrownLine />
          </div>
          <p className="text-xs font-semibold text-gold-300">دعاء مأثور</p>
          <p className="font-display text-xl sm:text-2xl text-cream-50 leading-loose text-balance">
            اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي
          </p>
          <p className="text-xs text-cream-200/80">دعاء ليلة القدر · رواه الترمذي</p>
        </div>
      </section>
    </div>
  );
}
