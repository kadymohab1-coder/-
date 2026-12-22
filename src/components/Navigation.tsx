import {
  ArrowRight,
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
  Home,
  Menu,
  Moon,
  MoonStar,
  Radio,
  ScrollText,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import type {ComponentType} from 'react';
import type {AppTheme, PageId} from '../types';
import {ArchDivider, CornerFiligree} from './HeritageOrnaments';
import {PWAInstallButton} from './PWAInstallButton';

const APP_ICON_URL = '/assets/aistudio/1797734998683_4378cd5c.jpg';
const APP_MEDALLION_URL = '/assets/aistudio/1797734998683_4378cd5c.jpg';

export interface NavItem {
  id: PageId;
  label: string;
  shortLabel: string;
  subtitle: string;
  icon: ComponentType<{className?: string}>;
}

export const BOTTOM_NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'الرئيسية',
    shortLabel: 'الرئيسية',
    subtitle: 'تهنئة رمضان ولوحة اليوم',
    icon: Home,
  },
  {
    id: 'quran',
    label: 'القرآن الكريم',
    shortLabel: 'القرآن',
    subtitle: '114 سورة و30 جزءاً',
    icon: BookOpen,
  },
  {
    id: 'azkar',
    label: 'الأذكار اليومية',
    shortLabel: 'الأذكار',
    subtitle: 'سبعة أقسام من الأذكار الصحيحة',
    icon: MoonStar,
  },
  {
    id: 'prayer',
    label: 'مواقيت الصلاة',
    shortLabel: 'الصلاة',
    subtitle: 'المواقيت اليومية حسب مدينتك',
    icon: Clock,
  },
  {
    id: 'tasks',
    label: 'المهام اليومية',
    shortLabel: 'المهام',
    subtitle: 'متابعة عبادات وأعمال رمضان',
    icon: CheckSquare,
  },
];

export const ALL_NAV_ITEMS: NavItem[] = [
  BOTTOM_NAV_ITEMS[0],
  {
    id: 'my_ramadan',
    label: 'رمضاني',
    shortLabel: 'رمضاني',
    subtitle: 'لوحة نشاطك وتقدّمك وسجلك الشخصي',
    icon: Compass,
  },
  {
    id: 'achievements',
    label: 'الإنجازات والأوسمة',
    shortLabel: 'الإنجازات',
    subtitle: 'الأوسمة والإحصائيات والخط الزمني',
    icon: Award,
  },
  {
    id: 'live',
    label: 'نور رمضان لايف',
    shortLabel: 'لايف',
    subtitle: 'الساعة الحية والعدّادات وآية وحديث اليوم',
    icon: Radio,
  },
  BOTTOM_NAV_ITEMS[1],
  {
    id: 'khatma',
    label: 'ختمة القرآن',
    shortLabel: 'الختمة',
    subtitle: 'متابعة الأجزاء الثلاثين والخطط',
    icon: BookMarked,
  },
  BOTTOM_NAV_ITEMS[2],
  {
    id: 'tasbih',
    label: 'المسبحة الإلكترونية',
    shortLabel: 'المسبحة',
    subtitle: 'عدّاد التسبيح والأهداف وحفظ الجلسات',
    icon: CircleDot,
  },
  {
    id: 'hadith',
    label: 'مكتبة الأحاديث',
    shortLabel: 'الأحاديث',
    subtitle: 'صحيح البخاري وصحيح مسلم',
    icon: ScrollText,
  },
  {
    id: 'duas',
    label: 'مكتبة الأدعية',
    shortLabel: 'الأدعية',
    subtitle: 'أدعية رمضان والمغفرة وليلة القدر',
    icon: HandHeart,
  },
  {
    id: 'quiz',
    label: 'اختبر معلوماتك',
    shortLabel: 'الاختبار',
    subtitle: 'بنك أسئلة إسلامية موثقة والتحدي اليومي',
    icon: HelpCircle,
  },
  BOTTOM_NAV_ITEMS[3],
  BOTTOM_NAV_ITEMS[4],
  {
    id: 'notifications',
    label: 'التذكيرات والإشعارات',
    shortLabel: 'التذكيرات',
    subtitle: 'الصلاة والقرآن والأذكار والسحور والإفطار',
    icon: Bell,
  },
  {
    id: 'settings',
    label: 'الإعدادات',
    shortLabel: 'الإعدادات',
    subtitle: 'المظهر والخط والمدينة والبيانات',
    icon: Settings,
  },
];

interface TopHeaderProps {
  currentPage: PageId;
  unreadNotifications: number;
  onOpenNotifications: () => void;
  onOpenMenu: () => void;
  onNavigate: (page: PageId) => void;
  onGoBack?: () => void;
}

export function TopHeader({
  currentPage,
  unreadNotifications,
  onOpenNotifications,
  onOpenMenu,
  onNavigate,
  onGoBack,
}: TopHeaderProps) {
  const activeItem = ALL_NAV_ITEMS.find((i) => i.id === currentPage);

  return (
    <header className="mobile-top-header sticky top-0 z-30 h-12 pt-safe heritage-header-surface backdrop-blur-md border-b">
      <div className="h-full max-w-5xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="فتح القائمة الرئيسية"
          className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-lg text-burgundy-900 dark:text-cream-100 hover:text-gold-600 dark:hover:text-gold-300 hover:bg-burgundy-800/10 dark:hover:bg-burgundy-800/70 transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 min-h-[44px] px-1.5 text-burgundy-900 dark:text-cream-100 hover:text-gold-600 dark:hover:text-gold-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <img
            src={APP_ICON_URL}
            alt="أيقونة نور رمضان"
            className="w-7 h-7 rounded-lg object-cover border border-gold-400/50 shrink-0"
          />
          <span className="font-display text-xl font-bold leading-none tracking-wide">
            {currentPage === 'home'
              ? 'نور رمضان'
              : currentPage === 'privacy_policy'
                ? 'سياسة الخصوصية'
                : activeItem?.label ?? 'نور رمضان'}
          </span>
        </button>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="فتح مركز الإشعارات"
            className="relative min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-gold-700 dark:text-gold-300 hover:bg-burgundy-800/10 dark:hover:bg-burgundy-800/70 transition-colors cursor-pointer"
          >
            <Bell className="w-[19px] h-[19px]" />
            {unreadNotifications > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-2.5 left-2.5 w-2 h-2 rounded-full bg-gold-500 ring-2 ring-cream-100 dark:ring-burgundy-950"
              />
            )}
          </button>

          {currentPage !== 'home' ? (
            <button
              type="button"
              onClick={() => (onGoBack ? onGoBack() : onNavigate('home'))}
              aria-label="الرجوع للصفحة السابقة"
              className="min-h-[44px] px-2 text-xs font-bold text-gold-700 dark:text-gold-300 hover:text-burgundy-900 dark:hover:text-cream-100 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 shrink-0" />
              <span>رجوع</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              aria-label="الإعدادات"
              className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-lg text-gold-700 dark:text-gold-400 hover:text-burgundy-900 dark:hover:text-cream-100 hover:bg-burgundy-800/10 dark:hover:bg-burgundy-800/70 transition-colors cursor-pointer"
            >
              <Settings className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

interface BottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function BottomTabBar({currentPage, onNavigate}: BottomNavProps) {
  return (
    <nav
      aria-label="التنقل السفلي"
      className="mobile-bottom-nav fixed bottom-0 inset-x-0 z-30 pb-safe heritage-header-surface backdrop-blur-md border-t"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-5 h-[60px]">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors cursor-pointer ${
                active
                  ? 'text-gold-700 dark:text-gold-300'
                  : 'text-brown-700/80 dark:text-cream-200/70 hover:text-burgundy-900 dark:hover:text-cream-100'
              }`}
            >
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-3 h-[2.5px] bg-gold-600 dark:bg-gold-400 rounded-b-full"
                />
              )}
              <Icon className="w-[20px] h-[20px]" />
              <span className="text-[11px] font-semibold whitespace-nowrap leading-none">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function LandscapeSideRail({currentPage, onNavigate}: BottomNavProps) {
  return (
    <nav
      aria-label="التنقل الجانبي"
      className="landscape-side-rail fixed inset-y-0 right-0 z-30 w-[72px] heritage-header-surface backdrop-blur-md border-l flex-col items-center justify-between py-2"
    >
      {BOTTOM_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = currentPage === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`relative w-full flex-1 flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors cursor-pointer ${
              active
                ? 'text-gold-700 dark:text-gold-300'
                : 'text-brown-700/80 dark:text-cream-200/70 hover:text-burgundy-900 dark:hover:text-cream-100'
            }`}
          >
            {active && (
              <span
                aria-hidden="true"
                className="absolute right-0 inset-y-2 w-[2.5px] bg-gold-600 dark:bg-gold-400 rounded-l-full"
              />
            )}
            <Icon className="w-[18px] h-[18px]" />
            <span className="text-[10px] font-semibold whitespace-nowrap leading-none">
              {item.shortLabel}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

interface MainMenuDrawerProps {
  open: boolean;
  currentPage: PageId;
  theme: AppTheme;
  onToggleTheme: () => void;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function MainMenuDrawer({
  open,
  currentPage,
  theme,
  onToggleTheme,
  onClose,
  onNavigate,
}: MainMenuDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="القائمة الرئيسية"
    >
      <button
        type="button"
        aria-label="إغلاق القائمة"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs cursor-pointer"
      />

      <aside className="relative z-10 w-[86%] max-w-[330px] h-full bg-cream-100 dark:bg-burgundy-900 border-l border-gold-600/35 dark:border-gold-400/35 flex flex-col shadow-2xl islamic-lattice-bg overflow-hidden">
        <div className="relative px-5 pt-6 pb-4 flex items-center justify-between border-b border-gold-600/20 dark:border-gold-400/25 bg-gradient-to-b from-cream-200/45 to-transparent dark:from-burgundy-800/60 dark:to-transparent">
          <CornerFiligree className="w-5 h-5 text-gold-500/55 dark:text-gold-300/60 absolute top-2 right-2 pointer-events-none" />
          <div className="flex items-center gap-3">
            <img
              src={APP_MEDALLION_URL}
              alt="شعار نور رمضان"
              className="w-12 h-12 rounded-xl object-cover border border-gold-400/65 shadow-md shrink-0"
            />
            <div>
              <h2 className="font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50 leading-tight">
                نور رمضان
              </h2>
              <p className="text-xs text-brown-700 dark:text-gold-300/90">
                رفيقك إلى الطاعة والخير
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق القائمة الرئيسية"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-burgundy-900 dark:text-cream-200 hover:bg-burgundy-800/10 dark:hover:bg-burgundy-800/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5" aria-label="أقسام الموقع">
          {ALL_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-right transition-colors min-h-[56px] cursor-pointer border ${
                  active
                    ? 'heritage-tab-active'
                    : 'bg-transparent border-transparent text-burgundy-900 dark:text-cream-100 hover:bg-cream-200/50 dark:hover:bg-burgundy-800/50 hover:border-gold-600/20 dark:hover:border-gold-400/20'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                    active
                      ? 'bg-gold-400/20 border-gold-300/60 text-gold-300'
                      : 'bg-cream-50/70 dark:bg-brown-900/70 border-gold-600/20 dark:border-gold-400/20 text-brown-700 dark:text-cream-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-bold leading-snug">{item.label}</span>
                  <span className={`block text-xs truncate ${active ? 'text-cream-200/85' : 'text-brown-700/80 dark:text-cream-200/70'}`}>
                    {item.subtitle}
                  </span>
                </span>
                <ChevronLeft className="w-4 h-4 text-gold-600/70 dark:text-gold-400/70 shrink-0" />
              </button>
            );
          })}
        </nav>

        <div className="px-4 py-3 border-t border-gold-600/20 dark:border-gold-400/20 space-y-2">
          <PWAInstallButton compact />
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full min-h-[46px] px-4 rounded-xl flex items-center justify-between text-sm font-semibold text-burgundy-900 dark:text-cream-100 bg-cream-200/70 dark:bg-burgundy-800/80 border border-gold-600/30 dark:border-gold-400/30 hover:border-gold-600/60 dark:hover:border-gold-400/60 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-gold-400" />
              ) : (
                <Moon className="w-4 h-4 text-gold-700" />
              )}
              <span>{theme === 'dark' ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}</span>
            </span>
          </button>
        </div>

        <div className="px-5 pb-5 pt-2 space-y-1">
          <ArchDivider className="mb-2.5" />
          <p className="font-display text-center text-sm text-gold-700 dark:text-gold-300 leading-relaxed">
            رمضان مبارك، تقبل الله منا ومنكم صالح الأعمال.
          </p>
          <p className="text-center text-[11px] text-brown-700/85 dark:text-cream-200/75">
            تطوير: <span className="font-bold">مهاب إبراهيم</span> ·{' '}
            <span dir="ltr" className="font-semibold">
              MOHAB IBRAHIM
            </span>
          </p>
        </div>
      </aside>
    </div>
  );
}
