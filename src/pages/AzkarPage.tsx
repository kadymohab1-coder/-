import {useEffect, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Focus,
  Heart,
  LayoutList,
  MoonStar,
  RotateCcw,
  Share2,
} from 'lucide-react';
import {HeritageSectionBanner} from '../components/HeritageFeedback';
import {HeartReminderStrip} from '../components/HeartReminderStrip';
import {ShareCardModal} from '../components/ShareCardModal';
import {AZKAR_CATEGORIES, AZKAR_ITEMS} from '../data/azkar';
import type {AzkarCategory} from '../types';
import type {ShareCardPayload} from '../utils/shareCard';

interface AzkarPageProps {
  category: AzkarCategory;
  onCategoryChange: (cat: AzkarCategory) => void;
  counts: Record<string, number>;
  onIncrement: (id: string, target: number) => void;
  onResetItem: (id: string) => void;
  onResetCategory: (cat: AzkarCategory) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onViewZikr?: (item: {id: string; title: string; category: AzkarCategory; categoryLabel: string}) => void;
}

export function AzkarPage({
  category,
  onCategoryChange,
  counts,
  onIncrement,
  onResetItem,
  onResetCategory,
  favorites,
  onToggleFavorite,
  onViewZikr,
}: AzkarPageProps) {
  const [viewMode, setViewMode] = useState<'list' | 'focus'>('list');
  const [focusIndex, setFocusIndex] = useState(0);
  const [sharePayload, setSharePayload] = useState<ShareCardPayload | null>(null);

  const items = AZKAR_ITEMS.filter((item) => item.category === category);
  const completedInCat = items.filter((item) => (counts[item.id] ?? 0) >= item.repeat).length;
  const totalCompleted = AZKAR_ITEMS.filter((item) => (counts[item.id] ?? 0) >= item.repeat).length;
  const activeCatLabel = AZKAR_CATEGORIES.find((c) => c.id === category)?.label ?? 'أذكار';

  useEffect(() => {
    setFocusIndex(0);
  }, [category]);

  const safeFocusIndex = items.length > 0 ? Math.min(focusIndex, items.length - 1) : 0;
  const focusedItem = items[safeFocusIndex];

  const openShare = (title: string, text: string, source: string) => {
    setSharePayload({
      theme: 'azkar',
      kicker: `${activeCatLabel} · ${title}`,
      body: text,
      source,
    });
  };

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        title="الأذكار اليومية"
        subtitle="سبعة أقسام من الأذكار الصحيحة مع وضع تركيز هادئ وعدّاد تفاعلي"
        meta={`القسم: ${completedInCat} من ${items.length} · اليوم: ${totalCompleted} من ${AZKAR_ITEMS.length}`}
        themeClass="section-banner-azkar"
        icon={MoonStar}
      />

      <HeartReminderStrip reminderKey="dhikr" label="تذكير الأذكار" />

      {/* Scrollable 7 Category Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {AZKAR_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onCategoryChange(cat.id)}
            className={`min-h-[42px] px-3.5 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              category === cat.id
                ? 'heritage-tab-active'
                : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Mode Switch & Controls */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl heritage-card-soft">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`min-h-[36px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'list'
                ? 'heritage-tab-active'
                : 'text-burgundy-900 dark:text-cream-200'
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
            <span>قائمة</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('focus')}
            className={`min-h-[36px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              viewMode === 'focus'
                ? 'heritage-tab-active'
                : 'text-burgundy-900 dark:text-cream-200'
            }`}
          >
            <Focus className="w-3.5 h-3.5" />
            <span>وضع التركيز</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gold-700 dark:text-gold-300 tabular-nums">
            المفضلة: {favorites.length}
          </span>
          <button
            type="button"
            onClick={() => onResetCategory(category)}
            className="min-h-[38px] px-3 rounded-xl text-xs font-semibold text-gold-700 dark:text-gold-300 hover:bg-gold-500/15 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة ضبط</span>
          </button>
        </div>
      </div>

      {viewMode === 'focus' && focusedItem ? (
        (() => {
          const count = counts[focusedItem.id] ?? 0;
          const isDone = count >= focusedItem.repeat;
          const isFav = favorites.includes(focusedItem.id);
          const pct = Math.min(100, Math.round((count / focusedItem.repeat) * 100));
          const radius = 38;
          const circumference = 2 * Math.PI * radius;
          const offset = circumference - (pct / 100) * circumference;

          return (
            <section className="heritage-card-elevated rounded-3xl p-5 sm:p-7 space-y-5 animate-page-enter">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-gold-700 dark:text-gold-300">
                  <span className="tabular-nums">
                    ذكر {safeFocusIndex + 1} من {items.length}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openShare(focusedItem.title, focusedItem.text, focusedItem.source)}
                      aria-label="مشاركة الذكر كصورة"
                      className="min-h-[38px] min-w-[38px] rounded-xl heritage-card-soft flex items-center justify-center cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(focusedItem.id)}
                      aria-label={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                      className="min-h-[38px] min-w-[38px] rounded-xl heritage-card-soft flex items-center justify-center cursor-pointer"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current text-gold-500' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onResetItem(focusedItem.id)}
                      aria-label={`إعادة عد ${focusedItem.title}`}
                      className="min-h-[38px] min-w-[38px] rounded-xl heritage-card-soft flex items-center justify-center cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="w-full h-1.5 rounded-full bg-cream-200/70 dark:bg-burgundy-800/70 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gold-500 transition-transform duration-300 origin-right"
                    style={{transform: `scaleX(${(safeFocusIndex + 1) / Math.max(1, items.length)})`}}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onIncrement(focusedItem.id, focusedItem.repeat);
                  onViewZikr?.({
                    id: focusedItem.id,
                    title: focusedItem.title,
                    category: focusedItem.category,
                    categoryLabel: activeCatLabel,
                  });
                }}
                className="w-full text-center space-y-6 py-3 active:scale-[0.99] transition-transform cursor-pointer"
              >
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-gold-700 dark:text-gold-300">
                    {focusedItem.title}
                  </h2>
                  <p className="text-xs text-brown-700 dark:text-cream-200/70 tabular-nums">
                    {focusedItem.source} · التكرار: {focusedItem.repeat}
                  </p>
                </div>

                <p className="font-display text-2xl sm:text-3xl leading-[2.2] text-burgundy-900 dark:text-cream-50">
                  {focusedItem.text}
                </p>

                <div className="flex flex-col items-center gap-2 pt-2">
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <svg viewBox="0 0 92 92" className="w-24 h-24 -rotate-90" aria-hidden="true">
                      <circle
                        cx="46"
                        cy="46"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        className="text-cream-200 dark:text-burgundy-800"
                      />
                      <circle
                        cx="46"
                        cy="46"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        className="text-gold-600 dark:text-gold-400 transition-all duration-200"
                      />
                    </svg>
                    <span className="absolute text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
                      {count}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-gold-700 dark:text-gold-300">
                    {isDone ? 'اكتمل الذكر، انتقل للتالي' : 'اضغط في أي مكان داخل البطاقة للعد'}
                  </span>
                </div>
              </button>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-gold-600/15 dark:border-gold-400/15">
                <button
                  type="button"
                  disabled={safeFocusIndex <= 0}
                  onClick={() => setFocusIndex((i) => Math.max(0, i - 1))}
                  className="heritage-btn-secondary min-h-[44px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-35"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>السابق</span>
                </button>
                <span className="text-[11px] font-semibold text-brown-700 dark:text-cream-200/75 tabular-nums">
                  {pct}% من هذا الذكر
                </span>
                <button
                  type="button"
                  disabled={safeFocusIndex >= items.length - 1}
                  onClick={() => setFocusIndex((i) => Math.min(items.length - 1, i + 1))}
                  className="heritage-btn-primary min-h-[44px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-35"
                >
                  <span>التالي</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </section>
          );
        })()
      ) : (
        /* Azkar List Cards */
        <div className="space-y-3.5">
          {items.map((item) => {
            const count = counts[item.id] ?? 0;
            const isDone = count >= item.repeat;
            const isFav = favorites.includes(item.id);
            const pct = Math.min(100, Math.round((count / item.repeat) * 100));
            const radius = 20;
            const circumference = 2 * Math.PI * radius;
            const offset = circumference - (pct / 100) * circumference;

            return (
              <article
                key={item.id}
                className={`heritage-card rounded-2xl p-4 sm:p-5 transition-colors ${
                  isDone ? 'border-gold-500/70 dark:border-gold-400/65' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-bold text-gold-700 dark:text-gold-300 leading-tight">
                      {item.title}
                    </h2>
                    <p className="text-[11px] text-brown-700 dark:text-cream-200/70 mt-0.5 tabular-nums">
                      {item.source} · التكرار: {item.repeat}
                    </p>
                  </div>

                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openShare(item.title, item.text, item.source)}
                      aria-label={`مشاركة ${item.title} كصورة`}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-brown-700 dark:text-cream-200/70 hover:text-gold-600 dark:hover:text-gold-300 hover:bg-gold-500/10 transition-colors cursor-pointer"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(item.id)}
                      aria-label={isFav ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                      className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl hover:bg-gold-500/10 transition-colors cursor-pointer ${
                        isFav ? 'text-gold-600 dark:text-gold-300' : 'text-brown-700/60 dark:text-cream-200/50'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onResetItem(item.id)}
                      aria-label={`إعادة عد ${item.title}`}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-brown-700 dark:text-cream-200/70 hover:text-gold-600 dark:hover:text-gold-300 hover:bg-gold-500/10 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onIncrement(item.id, item.repeat);
                    onViewZikr?.({id: item.id, title: item.title, category: item.category, categoryLabel: activeCatLabel});
                  }}
                  className="w-full text-right active:scale-[0.99] transition-transform cursor-pointer space-y-4"
                >
                  <p className="font-display text-xl sm:text-2xl leading-[2.1] text-burgundy-900 dark:text-cream-50">
                    {item.text}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-gold-600/15 dark:border-gold-400/15">
                    <span className="text-xs font-bold text-gold-700 dark:text-gold-300">
                      {isDone ? 'اكتمل الذكر، بارك الله فيك' : 'اضغط هنا للعد'}
                    </span>

                    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 48 48" className="w-12 h-12 -rotate-90" aria-hidden="true">
                        <circle
                          cx="24"
                          cy="24"
                          r={radius}
                          stroke="currentColor"
                          strokeWidth="3"
                          fill="none"
                          className="text-cream-200 dark:text-burgundy-800"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r={radius}
                          stroke="currentColor"
                          strokeWidth="3"
                          fill="none"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={offset}
                          className="text-gold-600 dark:text-gold-400 transition-all duration-200"
                        />
                      </svg>
                      <span className="absolute text-xs font-bold text-burgundy-900 dark:text-cream-50 tabular-nums">
                        {count}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      )}

      <ShareCardModal payload={sharePayload} onClose={() => setSharePayload(null)} />
    </div>
  );
}
