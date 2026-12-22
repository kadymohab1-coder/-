import {useEffect, useMemo, useState} from 'react';
import {Heart, RefreshCw, ScrollText, Search, Share2} from 'lucide-react';
import {
  HeritageEmptyState,
  HeritageLoader,
  HeritageSectionBanner,
} from '../components/HeritageFeedback';
import {ShareCardModal} from '../components/ShareCardModal';
import type {HadithCollectionId, HadithItem} from '../types';
import {cachedFetchJson} from '../utils/apiCache';
import type {ShareCardPayload} from '../utils/shareCard';

interface HadithPageProps {
  favorites: HadithItem[];
  onToggleFavorite: (item: HadithItem) => void;
  onRecordSearch?: (query: string) => void;
  initialQuery?: string;
}

const SECTION_PRESETS: Record<HadithCollectionId, Array<{id: number; label: string}>> = {
  bukhari: [
    {id: 30, label: 'كتاب الصوم'},
    {id: 2, label: 'كتاب الإيمان'},
    {id: 80, label: 'كتاب الدعوات'},
    {id: 81, label: 'كتاب الرقاق'},
    {id: 78, label: 'كتاب الأدب'},
  ],
  muslim: [
    {id: 13, label: 'كتاب الصيام'},
    {id: 1, label: 'كتاب الإيمان'},
    {id: 48, label: 'كتاب الذكر والدعاء'},
    {id: 45, label: 'كتاب البر والصلة'},
  ],
};

export function HadithPage({
  favorites,
  onToggleFavorite,
  onRecordSearch,
  initialQuery = '',
}: HadithPageProps) {
  const [collection, setCollection] = useState<HadithCollectionId>('bukhari');
  const [sectionId, setSectionId] = useState<number>(30);
  const [viewMode, setViewMode] = useState<'browse' | 'saved'>('browse');
  const [hadiths, setHadiths] = useState<HadithItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState(initialQuery);
  const [sharePayload, setSharePayload] = useState<ShareCardPayload | null>(null);

  const sectionLabel =
    SECTION_PRESETS[collection].find((s) => s.id === sectionId)?.label ?? '';

  const loadSection = async (col: HadithCollectionId, sec: number) => {
    setLoading(true);
    setError(null);
    try {
      const edition = col === 'bukhari' ? 'ara-bukhari' : 'ara-muslim';
      const url = `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${edition}/sections/${sec}.min.json`;
      const json = await cachedFetchJson<{hadiths?: Array<{text?: string; hadithnumber?: number}>}>(
        url,
        {ttlMs: 30 * 60 * 1000}
      );
      const rawList = Array.isArray(json.hadiths) ? json.hadiths : [];
      const parsed: HadithItem[] = rawList
        .filter(
          (h): h is {text: string; hadithnumber: number} =>
            typeof h.text === 'string' && h.text.trim().length > 0
        )
        .slice(0, 60)
        .map((h) => ({
          hadithnumber: Number(h.hadithnumber) || 0,
          text: h.text.trim(),
          collection: col,
          sectionName: SECTION_PRESETS[col].find((s) => s.id === sec)?.label,
        }));
      setHadiths(parsed);
    } catch {
      setError('تعذّر تحميل الأحاديث حالياً. تحقق من الاتصال وأعد المحاولة.');
      setHadiths([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (viewMode === 'browse') {
      loadSection(collection, sectionId);
    }
  }, [collection, sectionId, viewMode]);

  const handleCollectionSwitch = (col: HadithCollectionId) => {
    setCollection(col);
    setSectionId(SECTION_PRESETS[col][0].id);
    setViewMode('browse');
    setQuery('');
  };

  const isFavorite = (item: HadithItem) =>
    favorites.some(
      (f) => f.collection === item.collection && f.hadithnumber === item.hadithnumber
    );

  const visibleItems = useMemo(() => {
    const base = viewMode === 'saved' ? favorites : hadiths;
    const q = query.trim();
    if (!q) return base;
    return base.filter((h) => h.text.includes(q) || String(h.hadithnumber) === q);
  }, [viewMode, favorites, hadiths, query]);

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        variant="editorial"
        title="مكتبة الأحاديث الصحيحة"
        subtitle="أحاديث موثّقة من صحيح البخاري وصحيح مسلم مع أرقامها وأبوابها"
        meta={`المفضلة: ${favorites.length}`}
        themeClass="section-banner-hadith"
        icon={ScrollText}
      />

      {/* Archival Underline Collection Switcher */}
      <div className="border-b border-[var(--border-gold)] flex items-center justify-around sm:justify-start sm:gap-6">
        <button
          type="button"
          onClick={() => handleCollectionSwitch('bukhari')}
          className={`min-h-[44px] px-2 text-xs sm:text-sm font-bold border-b-2 -mb-px transition-colors cursor-pointer whitespace-nowrap ${
            viewMode === 'browse' && collection === 'bukhari'
              ? 'border-gold-500 dark:border-gold-300 text-burgundy-900 dark:text-gold-300'
              : 'border-transparent text-brown-700/75 dark:text-cream-200/65 hover:text-burgundy-900 dark:hover:text-cream-100'
          }`}
        >
          صحيح البخاري
        </button>
        <button
          type="button"
          onClick={() => handleCollectionSwitch('muslim')}
          className={`min-h-[44px] px-2 text-xs sm:text-sm font-bold border-b-2 -mb-px transition-colors cursor-pointer whitespace-nowrap ${
            viewMode === 'browse' && collection === 'muslim'
              ? 'border-gold-500 dark:border-gold-300 text-burgundy-900 dark:text-gold-300'
              : 'border-transparent text-brown-700/75 dark:text-cream-200/65 hover:text-burgundy-900 dark:hover:text-cream-100'
          }`}
        >
          صحيح مسلم
        </button>
        <button
          type="button"
          onClick={() => setViewMode('saved')}
          className={`min-h-[44px] px-2 text-xs sm:text-sm font-bold border-b-2 -mb-px transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
            viewMode === 'saved'
              ? 'border-gold-500 dark:border-gold-300 text-burgundy-900 dark:text-gold-300'
              : 'border-transparent text-brown-700/75 dark:text-cream-200/65 hover:text-burgundy-900 dark:hover:text-cream-100'
          }`}
        >
          المفضلة ({favorites.length})
        </button>
      </div>

      {/* Chapter Index Strip & Search */}
      <div className="space-y-3">
        {viewMode === 'browse' && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {SECTION_PRESETS[collection].map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSectionId(sec.id)}
                className={`min-h-[38px] px-3.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sectionId === sec.id
                    ? 'heritage-tab-active'
                    : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>
        )}

        <div className="relative">
          <Search className="w-4 h-4 text-gold-600 dark:text-gold-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onBlur={() => {
              if (query.trim().length >= 2) onRecordSearch?.(query.trim());
            }}
            placeholder="ابحث داخل الأحاديث أو برقم الحديث..."
            className="w-full min-h-[46px] pr-10 pl-4 rounded-lg heritage-card text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
          />
        </div>
      </div>

      {loading ? (
        <HeritageLoader label={`جاري تحميل ${sectionLabel}...`} />
      ) : error && viewMode === 'browse' ? (
        <div className="heritage-card rounded-xl p-6 text-center space-y-3">
          <p className="text-sm text-burgundy-900 dark:text-cream-100">{error}</p>
          <button
            type="button"
            onClick={() => loadSection(collection, sectionId)}
            className="heritage-btn-primary min-h-[44px] px-5 rounded-lg text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>إعادة المحاولة</span>
          </button>
        </div>
      ) : visibleItems.length === 0 ? (
        <HeritageEmptyState
          icon={ScrollText}
          title={viewMode === 'saved' ? 'لا توجد أحاديث في المفضلة' : 'لا توجد أحاديث مطابقة'}
          description={
            viewMode === 'saved'
              ? 'اضغط على أيقونة القلب لحفظ الأحاديث التي ترغب في الرجوع إليها.'
              : 'جرّب البحث بكلمة أخرى أو برقم حديث مختلف.'
          }
        />
      ) : (
        <div className="space-y-4">
          {visibleItems.map((item) => {
            const fav = isFavorite(item);
            const colLabel = item.collection === 'bukhari' ? 'صحيح البخاري' : 'صحيح مسلم';
            return (
              <article
                key={`${item.collection}-${item.hadithnumber}`}
                className="heritage-card rounded-xl overflow-hidden"
              >
                {/* Archival Index Header */}
                <div className="px-4 sm:px-5 py-2.5 border-b border-[var(--border-gold)] bg-cream-100/55 dark:bg-white/[0.02] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-display text-base font-bold text-gold-700 dark:text-gold-300 tabular-nums shrink-0">
                      #{item.hadithnumber}
                    </span>
                    <span aria-hidden="true" className="text-brown-700/40 dark:text-cream-200/30">·</span>
                    <span className="text-xs font-semibold text-brown-700 dark:text-cream-200/80 truncate">
                      {colLabel}
                      {item.sectionName ? ` · ${item.sectionName}` : ''}
                    </span>
                  </div>
                </div>

                {/* Classic Literary Hadith Text */}
                <div className="px-4 sm:px-6 py-5 islamic-lattice-bg">
                  <p className="font-display text-lg sm:text-[1.3rem] leading-[2.15] text-burgundy-900 dark:text-cream-50">
                    {item.text}
                  </p>
                </div>

                {/* Quiet Footer Actions */}
                <div className="px-3 sm:px-5 py-1.5 border-t border-[var(--border-gold)] flex items-center justify-end gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setSharePayload({
                        theme: 'hadith',
                        kicker: item.sectionName || colLabel,
                        body: item.text,
                        source: `${colLabel} · حديث رقم ${item.hadithnumber}`,
                      })
                    }
                    className="min-h-[40px] px-3 rounded-lg text-xs font-semibold text-brown-700 dark:text-cream-200/80 hover:text-gold-700 dark:hover:text-gold-300 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>مشاركة</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item)}
                    className={`min-h-[40px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                      fav
                        ? 'text-gold-700 dark:text-gold-300'
                        : 'text-brown-700/75 dark:text-cream-200/70 hover:text-gold-700 dark:hover:text-gold-300'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${fav ? 'fill-current' : ''}`} />
                    <span>{fav ? 'محفوظ' : 'حفظ'}</span>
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
