import {useMemo, useState} from 'react';
import {Check, Copy, HandHeart, Heart, Search, Share2} from 'lucide-react';
import {HeritageEmptyState, HeritageSectionBanner} from '../components/HeritageFeedback';
import {ShareCardModal} from '../components/ShareCardModal';
import {DUA_CATEGORIES, DUA_ITEMS} from '../data/duas';
import type {DuaCategory} from '../types';
import type {ShareCardPayload} from '../utils/shareCard';

interface DuasPageProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onViewDua?: (item: {id: string; title: string; category: DuaCategory; categoryLabel: string}) => void;
  onRecordSearch?: (query: string) => void;
  initialQuery?: string;
  recentSearches?: string[];
}

export function DuasPage({
  favorites,
  onToggleFavorite,
  onViewDua,
  onRecordSearch,
  initialQuery = '',
  recentSearches = [],
}: DuasPageProps) {
  const [category, setCategory] = useState<DuaCategory | 'all' | 'saved'>('all');
  const [query, setQuery] = useState(initialQuery);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sharePayload, setSharePayload] = useState<ShareCardPayload | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim();
    return DUA_ITEMS.filter((item) => {
      if (category === 'saved' && !favorites.includes(item.id)) return false;
      if (category !== 'all' && category !== 'saved' && item.category !== category) return false;
      if (!q) return true;
      return item.title.includes(q) || item.text.includes(q);
    });
  }, [category, query, favorites]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked silently
    }
  };

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        variant="centered"
        title="مكتبة الأدعية"
        subtitle="أدعية مأثورة ومصنّفة بسكينة وهدوء — احفظها وانسخها وشاركها بضغطة واحدة"
        meta={`${DUA_ITEMS.length} دعاء · المفضلة: ${favorites.length}`}
        themeClass="section-banner-duas"
        icon={HandHeart}
      />

      <div className="space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-gold-600 dark:text-gold-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onBlur={() => {
              if (query.trim().length >= 2) onRecordSearch?.(query.trim());
            }}
            placeholder="ابحث في الأدعية..."
            className="w-full min-h-[48px] pr-11 pl-4 rounded-2xl heritage-card text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
          />
        </div>
        {recentSearches.length > 0 && !query && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-semibold text-gold-700 dark:text-gold-300 shrink-0">بحث سابق:</span>
            {recentSearches.slice(0, 4).map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuery(q)}
                className="min-h-[30px] px-2.5 rounded-xl heritage-card-soft text-[11px] font-semibold text-burgundy-900 dark:text-cream-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {[
          {id: 'all' as const, label: 'الكل'},
          {id: 'saved' as const, label: `المفضلة (${favorites.length})`},
          ...DUA_CATEGORIES,
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategory(tab.id)}
            className={`min-h-[40px] px-4 rounded-2xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              category === tab.id
                ? 'heritage-tab-active'
                : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <HeritageEmptyState
          icon={HandHeart}
          title="لا توجد أدعية مطابقة"
          description="جرّب البحث بكلمة أخرى أو اختر تصنيفاً مختلفاً."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((dua) => {
            const isFav = favorites.includes(dua.id);
            const isCopied = copiedId === dua.id;
            const catLabel = DUA_CATEGORIES.find((c) => c.id === dua.category)?.label ?? 'أدعية';
            return (
              <article
                key={dua.id}
                className="heritage-card rounded-3xl p-5 sm:p-7 text-center space-y-4 islamic-lattice-bg"
              >
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-brown-700/75 dark:text-cream-200/65">
                    {catLabel}
                    {dua.source ? ` · ${dua.source}` : ''}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-gold-700 dark:text-gold-300 leading-snug">
                    {dua.title}
                  </h2>
                  <div className="flex items-center justify-center gap-2 pt-1" aria-hidden="true">
                    <span className="w-8 h-px bg-[var(--border-gold-strong)]" />
                    <span className="w-1.5 h-1.5 rotate-45 bg-gold-400/80" />
                    <span className="w-8 h-px bg-[var(--border-gold-strong)]" />
                  </div>
                </div>

                <p className="font-display text-xl sm:text-2xl leading-[2.25] text-burgundy-900 dark:text-cream-50 max-w-2xl mx-auto">
                  {dua.text}
                </p>

                <div className="pt-3 border-t border-[var(--border-gold)] flex items-center justify-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() =>
                      setSharePayload({
                        theme: 'dua',
                        kicker: dua.title,
                        body: dua.text,
                        source: dua.source || 'أدعية مأثورة',
                      })
                    }
                    className="min-h-[42px] px-4 rounded-xl heritage-card-soft text-xs font-bold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5 text-gold-600 dark:text-gold-300" />
                    <span>مشاركة</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleCopy(dua.id, dua.text);
                      onViewDua?.({id: dua.id, title: dua.title, category: dua.category, categoryLabel: catLabel});
                    }}
                    className="min-h-[42px] px-4 rounded-xl heritage-card-soft text-xs font-bold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 text-gold-600 dark:text-gold-300" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-gold-600 dark:text-gold-300" />
                    )}
                    <span>{isCopied ? 'تم النسخ' : 'نسخ'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onToggleFavorite(dua.id);
                      onViewDua?.({id: dua.id, title: dua.title, category: dua.category, categoryLabel: catLabel});
                    }}
                    className={`min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer border transition-colors ${
                      isFav
                        ? 'heritage-tab-active'
                        : 'heritage-card-soft text-burgundy-900 dark:text-cream-100 border-transparent hover:border-gold-400/60'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                    <span>{isFav ? 'في المفضلة' : 'حفظ'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ShareCardModal payload={sharePayload} onClose={() => setSharePayload(null)} />
    </div>
  );
}
