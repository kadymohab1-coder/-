import {useEffect, useMemo, useRef, useState} from 'react';
import type {FormEvent} from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Minus,
  Plus,
  RefreshCw,
  Search,
  Share2,
  Trash2,
} from 'lucide-react';
import {HeritageEmptyState, HeritageLoader} from '../components/HeritageFeedback';
import {ArchDivider, CornerFiligree, RosetteNumber} from '../components/HeritageOrnaments';
import {QuranAudioPlayer} from '../components/QuranAudioPlayer';
import {ShareCardModal} from '../components/ShareCardModal';
import type {ShareCardPayload} from '../utils/shareCard';
import type {
  Ayah,
  AyahBookmark,
  LastReadPosition,
  QuranDisplayMode,
  QuranTab,
  ReadingTheme,
  SearchAyahHit,
  SurahDetail,
  SurahSummary,
} from '../types';
import {
  getSurahOffline,
  listOfflineSurahNumbers,
  removeSurahOffline,
  saveSurahOffline,
} from '../utils/quranCache';
import {buildQuranSearchCandidates, normalizeArabic} from '../utils/arabicText';
import {cachedFetchJson} from '../utils/apiCache';

interface QuranPageProps {
  lastRead: LastReadPosition | null;
  onSaveLastRead: (pos: LastReadPosition) => void;
  bookmarks: number[];
  onToggleBookmark: (surahNumber: number) => void;
  ayahBookmarks: AyahBookmark[];
  onToggleAyahBookmark: (bookmark: AyahBookmark) => void;
  initialFontScale?: number;
  initialJuzToOpen?: number | null;
  onClearInitialJuz?: () => void;
  initialSurahToOpen?: {surahNumber: number; ayahNumber?: number | null} | null;
  onClearInitialSurah?: () => void;
  initialVerseQuery?: string;
  initialSurahQuery?: string;
  onClearInitialSearch?: () => void;
  onSurahOpened?: (info: {
    surahNumber: number;
    surahName: string;
    ayahNumber: number;
    totalAyahs: number;
  }) => void;
  onRecitationPlayed?: (info: {
    surahNumber: number;
    surahName: string;
    reciterId: string;
    reciterName: string;
  }) => void;
  onRecordSearch?: (scope: 'quran_surah' | 'quran_verse', query: string) => void;
  restoredSubView?:
    | {type: 'surah'; surahNumber: number; ayahNumber?: number | null; nonce: number}
    | {type: 'juz'; juzNumber: number; nonce: number}
    | {type: 'list'; nonce: number}
    | null;
  onSubViewChange?: (
    sub: {type: 'surah'; surahNumber: number; ayahNumber?: number | null} | {type: 'juz'; juzNumber: number},
    replace?: boolean
  ) => void;
  onRequestBack?: () => void;
}

const QURAN_IMAGE = '/src/assets/images/quran_rahl_lantern_1797732803058.jpg';

const READING_THEME_STYLES: Record<
  ReadingTheme,
  {label: string; container: string; ayahText: string; meta: string; divider: string; highlight: string}
> = {
  parchment: {
    label: 'ورق كريمي',
    container: 'bg-cream-100 text-brown-950 border-gold-500/40',
    ayahText: 'text-brown-950',
    meta: 'text-brown-700',
    divider: 'border-gold-600/20',
    highlight: 'bg-gold-400/20',
  },
  burgundy: {
    label: 'عنابي ليلي',
    container: 'bg-burgundy-900 text-cream-50 border-gold-400/35',
    ayahText: 'text-cream-50',
    meta: 'text-gold-300',
    divider: 'border-gold-400/20',
    highlight: 'bg-gold-400/15',
  },
  sepia: {
    label: 'بني دافئ',
    container: 'bg-[#e8d9be] text-[#2c1a10] border-[#9e7b2f]/40',
    ayahText: 'text-[#2c1a10]',
    meta: 'text-[#5b3b24]',
    divider: 'border-[#8f6b24]/25',
    highlight: 'bg-[#b88f39]/20',
  },
};

export function QuranPage({
  lastRead,
  onSaveLastRead,
  bookmarks,
  onToggleBookmark,
  ayahBookmarks,
  onToggleAyahBookmark,
  initialFontScale = 26,
  initialJuzToOpen = null,
  onClearInitialJuz,
  initialSurahToOpen = null,
  onClearInitialSurah,
  initialVerseQuery = '',
  initialSurahQuery = '',
  onClearInitialSearch,
  onSurahOpened,
  onRecitationPlayed,
  onRecordSearch,
  restoredSubView = null,
  onSubViewChange,
  onRequestBack,
}: QuranPageProps) {
  const [activeTab, setActiveTab] = useState<QuranTab>(initialVerseQuery ? 'search' : 'surahs');
  const [surahs, setSurahs] = useState<SurahSummary[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState(initialSurahQuery);
  const [revelationFilter, setRevelationFilter] = useState<'all' | 'Meccan' | 'Medinan'>('all');

  // Reader state
  const [selectedSurah, setSelectedSurah] = useState<SurahDetail | null>(null);
  const [selectedJuz, setSelectedJuz] = useState<{number: number; ayahs: Ayah[]} | null>(null);
  const [loadingReader, setLoadingReader] = useState(false);
  const [readerError, setReaderError] = useState<string | null>(null);
  const [displayMode, setDisplayMode] = useState<QuranDisplayMode>('continuous');
  const [fontSize, setFontSize] = useState<number>(initialFontScale);
  const [readingTheme, setReadingTheme] = useState<ReadingTheme>('parchment');
  const [targetAyah, setTargetAyah] = useState<number | null>(null);

  // Offline Surah caching (IndexedDB)
  const [offlineSurahs, setOfflineSurahs] = useState<number[]>([]);
  const [savingOffline, setSavingOffline] = useState(false);

  // Live verse search state
  const [verseQuery, setVerseQuery] = useState(initialVerseQuery);
  const [verseResults, setVerseResults] = useState<SearchAyahHit[]>([]);
  const [verseSurahFilter, setVerseSurahFilter] = useState<string>('all');
  const [searchingVerses, setSearchingVerses] = useState(false);
  const [verseError, setVerseError] = useState<string | null>(null);
  const [hasSearchedVerses, setHasSearchedVerses] = useState(false);
  const [lastSearchedLabel, setLastSearchedLabel] = useState('');
  const [inSurahQuery, setInSurahQuery] = useState('');
  const [sharePayload, setSharePayload] = useState<ShareCardPayload | null>(null);

  const ayahRefs = useRef<Record<number, HTMLElement | null>>({});

  const fetchSurahList = async () => {
    setLoadingList(true);
    setListError(null);
    try {
      const json = await cachedFetchJson<{data?: SurahSummary[]}>(
        'https://api.alquran.cloud/v1/surah',
        {ttlMs: 60 * 60 * 1000}
      );
      if (!Array.isArray(json.data) || json.data.length !== 114) {
        throw new Error('بيانات السور غير مكتملة');
      }
      setSurahs(json.data);
    } catch {
      setListError('تعذّر تحميل قائمة السور من الخادم. يرجى التحقق من الاتصال والمحاولة مجدداً.');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchSurahList();
    listOfflineSurahNumbers().then(setOfflineSurahs);
  }, []);

  useEffect(() => {
    if (initialJuzToOpen && initialJuzToOpen >= 1 && initialJuzToOpen <= 30) {
      setActiveTab('juz');
      void openJuz(initialJuzToOpen, 'skip');
      onClearInitialJuz?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialJuzToOpen]);

  useEffect(() => {
    if (initialSurahToOpen && initialSurahToOpen.surahNumber >= 1 && initialSurahToOpen.surahNumber <= 114) {
      void openSurah(initialSurahToOpen.surahNumber, initialSurahToOpen.ayahNumber ?? null, 'skip');
      onClearInitialSurah?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSurahToOpen]);

  useEffect(() => {
    if (!restoredSubView) return;
    if (restoredSubView.type === 'list') {
      setSelectedSurah(null);
      setSelectedJuz(null);
      setTargetAyah(null);
    } else if (restoredSubView.type === 'surah') {
      if (selectedSurah?.number === restoredSubView.surahNumber && !selectedJuz) return;
      void openSurah(restoredSubView.surahNumber, restoredSubView.ayahNumber ?? null, 'skip');
    } else if (restoredSubView.type === 'juz') {
      if (selectedJuz?.number === restoredSubView.juzNumber && !selectedSurah) return;
      setActiveTab('juz');
      void openJuz(restoredSubView.juzNumber, 'skip');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restoredSubView?.nonce]);

  useEffect(() => {
    if (initialSurahQuery) {
      setActiveTab('surahs');
      setSearchQuery(initialSurahQuery);
      onClearInitialSearch?.();
    } else if (initialVerseQuery) {
      setActiveTab('search');
      setVerseQuery(initialVerseQuery);
      void runVerseSearch(initialVerseQuery);
      onClearInitialSearch?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialVerseQuery, initialSurahQuery]);

  // Scroll to target ayah when jumping from search, bookmark, or Continue Reading
  useEffect(() => {
    if (!selectedSurah || !targetAyah) return;
    const timer = window.setTimeout(() => {
      const el = ayahRefs.current[targetAyah];
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
    }, 150);
    return () => window.clearTimeout(timer);
  }, [selectedSurah, targetAyah, displayMode]);

  const openSurah = async (
    surahNumber: number,
    jumpToAyah: number | null = null,
    historyMode: 'push' | 'replace' | 'skip' = 'push'
  ) => {
    setLoadingReader(true);
    setReaderError(null);
    setSelectedJuz(null);
    setTargetAyah(jumpToAyah);
    setInSurahQuery('');

    try {
      // Prefer offline cache when available for instant loading & offline support
      let detail = await getSurahOffline(surahNumber);

      if (!detail || detail.ayahs.length !== detail.numberOfAyahs) {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`);
        if (!res.ok) throw new Error('فشل تحميل السورة');
        const json = await res.json();
        detail = {
          number: json.data.number,
          name: json.data.name,
          englishName: json.data.englishName,
          revelationType: json.data.revelationType,
          numberOfAyahs: json.data.numberOfAyahs,
          ayahs: json.data.ayahs,
        };
        if (detail.ayahs.length !== detail.numberOfAyahs) {
          throw new Error('لم تكتمل جميع آيات السورة');
        }
        // Auto-cache previously opened Surah for offline reading
        await saveSurahOffline(detail);
        setOfflineSurahs((prev) =>
          prev.includes(detail!.number) ? prev : [...prev, detail!.number]
        );
      }

      setSelectedSurah(detail);
      if (historyMode !== 'skip') {
        onSubViewChange?.(
          {type: 'surah', surahNumber: detail.number, ayahNumber: jumpToAyah},
          historyMode === 'replace'
        );
      }
      const pos = {
        surahNumber: detail.number,
        surahName: detail.name,
        ayahNumber: jumpToAyah || 1,
        totalAyahs: detail.numberOfAyahs,
      };
      onSaveLastRead({
        ...pos,
        updatedAt: new Date().toISOString(),
      });
      onSurahOpened?.(pos);
      if (!jumpToAyah) {
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    } catch {
      setReaderError('تعذّر تحميل آيات السورة في الوقت الحالي. تأكد من الاتصال وأعد المحاولة.');
    } finally {
      setLoadingReader(false);
    }
  };

  const openJuz = async (
    juzNumber: number,
    historyMode: 'push' | 'replace' | 'skip' = 'push'
  ) => {
    setLoadingReader(true);
    setReaderError(null);
    setSelectedSurah(null);
    setTargetAyah(null);
    try {
      const json = await cachedFetchJson<{data?: {ayahs?: Ayah[]}}>(
        `https://api.alquran.cloud/v1/juz/${juzNumber}/quran-uthmani`,
        {ttlMs: 60 * 60 * 1000}
      );
      if (!Array.isArray(json.data?.ayahs) || json.data.ayahs.length === 0) {
        throw new Error('بيانات الجزء غير مكتملة');
      }
      setSelectedJuz({number: juzNumber, ayahs: json.data.ayahs});
      if (historyMode !== 'skip') {
        onSubViewChange?.({type: 'juz', juzNumber}, historyMode === 'replace');
      }
      window.scrollTo({top: 0, behavior: 'smooth'});
    } catch {
      setReaderError('تعذّر تحميل آيات هذا الجزء حالياً. تحقق من الاتصال وأعد المحاولة.');
    } finally {
      setLoadingReader(false);
    }
  };

  const handleToggleOfflineSave = async (surah: SurahDetail) => {
    setSavingOffline(true);
    const isCached = offlineSurahs.includes(surah.number);
    try {
      if (isCached) {
        await removeSurahOffline(surah.number);
        setOfflineSurahs((prev) => prev.filter((n) => n !== surah.number));
      } else {
        await saveSurahOffline(surah);
        setOfflineSurahs((prev) => (prev.includes(surah.number) ? prev : [...prev, surah.number]));
      }
    } finally {
      setSavingOffline(false);
    }
  };

  const runVerseSearch = async (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (trimmed.length < 2) {
      setVerseError('اكتب حرفين أو كلمة واحدة على الأقل للبحث في الآيات.');
      return;
    }
    setSearchingVerses(true);
    setVerseError(null);
    setHasSearchedVerses(true);
    setVerseSurahFilter('all');
    setLastSearchedLabel(trimmed);
    onRecordSearch?.('quran_verse', trimmed);

    const candidates = buildQuranSearchCandidates(trimmed);
    let foundMatches: SearchAyahHit[] = [];
    let networkFailed = false;

    try {
      for (const candidate of candidates) {
        const url = `https://api.alquran.cloud/v1/search/${encodeURIComponent(
          candidate
        )}/all/quran-simple-clean`;
        const res = await fetch(url);
        if (res.status === 404) {
          continue;
        }
        if (!res.ok) {
          networkFailed = true;
          break;
        }
        const json = await res.json();
        const matches: SearchAyahHit[] = Array.isArray(json.data?.matches)
          ? json.data.matches
          : [];
        if (matches.length > 0) {
          foundMatches = matches.slice(0, 80);
          break;
        }
      }

      if (networkFailed && foundMatches.length === 0) {
        setVerseError('تعذّر إجراء البحث في الوقت الحالي. تحقق من الاتصال وأعد المحاولة.');
        setVerseResults([]);
      } else {
        setVerseResults(foundMatches);
      }
    } catch {
      setVerseError('تعذّر إجراء البحث في الوقت الحالي. يرجى التحقق من الاتصال والمحاولة مجدداً.');
      setVerseResults([]);
    } finally {
      setSearchingVerses(false);
    }
  };

  const handleVerseSearch = async (e: FormEvent) => {
    e.preventDefault();
    await runVerseSearch(verseQuery);
  };

  const isAyahBookmarked = (surahNumber: number, ayahNumber: number) =>
    ayahBookmarks.some((b) => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber);

  const filteredSurahs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const qNorm = normalizeArabic(searchQuery);
    return surahs.filter((s) => {
      if (revelationFilter !== 'all' && s.revelationType !== revelationFilter) return false;
      if (!q) return true;
      const nameNorm = normalizeArabic(s.name);
      const nameWithoutPrefix = nameNorm.replace(/^سوره\s+/, '');
      return (
        nameNorm.includes(qNorm) ||
        nameWithoutPrefix.includes(qNorm) ||
        s.name.includes(q) ||
        s.englishName.toLowerCase().includes(q) ||
        String(s.number) === q
      );
    });
  }, [surahs, searchQuery, revelationFilter]);

  const verseResultSurahs = useMemo(() => {
    const map = new Map<number, {number: number; name: string; count: number}>();
    verseResults.forEach((hit) => {
      const existing = map.get(hit.surah.number);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(hit.surah.number, {
          number: hit.surah.number,
          name: hit.surah.name,
          count: 1,
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => a.number - b.number);
  }, [verseResults]);

  const visibleVerseResults = useMemo(() => {
    if (verseSurahFilter === 'all') return verseResults;
    const targetNum = Number(verseSurahFilter);
    return verseResults.filter((hit) => hit.surah.number === targetNum);
  }, [verseResults, verseSurahFilter]);

  const inSurahMatches = useMemo(() => {
    if (!selectedSurah) return [];
    const norm = normalizeArabic(inSurahQuery);
    if (norm.length < 2) return [];
    return selectedSurah.ayahs.filter(
      (a) => normalizeArabic(a.text).includes(norm) || String(a.numberInSurah) === norm
    );
  }, [selectedSurah, inSurahQuery]);

  const savedSurahItems = useMemo(
    () => surahs.filter((s) => bookmarks.includes(s.number)),
    [surahs, bookmarks]
  );

  // SHARED READER TOOLBAR (Font Size, Display Mode, Theme)
  const renderReaderControls = (style: (typeof READING_THEME_STYLES)[ReadingTheme]) => (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5">
          {(['parchment', 'sepia', 'burgundy'] as ReadingTheme[]).map((themeKey) => (
            <button
              key={themeKey}
              type="button"
              onClick={() => setReadingTheme(themeKey)}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                readingTheme === themeKey
                  ? 'bg-burgundy-800 text-gold-300 border-gold-400/70'
                  : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
              }`}
            >
              {READING_THEME_STYLES[themeKey].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setDisplayMode('continuous')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
              displayMode === 'continuous'
                ? 'bg-burgundy-800 text-gold-300 border-gold-400/60'
                : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
            }`}
          >
            متصل
          </button>
          <button
            type="button"
            onClick={() => setDisplayMode('verse')}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
              displayMode === 'verse'
                ? 'bg-burgundy-800 text-gold-300 border-gold-400/60'
                : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
            }`}
          >
            آية بآية
          </button>
        </div>
      </div>

      <p className={`text-[11px] ${style.meta} px-1`}>
        في وضع «آية بآية» يمكنك الضغط على أي آية لحفظ موضع القراءة أو إضافتها للمفضلة.
      </p>
    </div>
  );

  // ==================== SURAH READER VIEW ====================
  if (selectedSurah) {
    const style = READING_THEME_STYLES[readingTheme];
    const isBookmarked = bookmarks.includes(selectedSurah.number);
    const isOffline = offlineSurahs.includes(selectedSurah.number);
    const isAtTawbah = selectedSurah.number === 9;
    const isAlFatihah = selectedSurah.number === 1;

    return (
      <div className="space-y-4 pb-6">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              if (onRequestBack) {
                onRequestBack();
              } else {
                setSelectedSurah(null);
                setTargetAyah(null);
              }
            }}
            className="min-h-[44px] px-3 rounded-xl heritage-card flex items-center gap-2 text-xs font-bold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 text-gold-600 dark:text-gold-400" />
            <span>العودة</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFontSize((v) => Math.max(18, v - 2))}
              aria-label="تصغير الخط"
              className="min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center text-burgundy-900 dark:text-cream-100 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setFontSize((v) => Math.min(42, v + 2))}
              aria-label="تكبير الخط"
              className="min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center text-burgundy-900 dark:text-cream-100 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleToggleOfflineSave(selectedSurah)}
              disabled={savingOffline}
              aria-label={isOffline ? 'إزالة من القراءة دون إنترنت' : 'حفظ السورة بدون إنترنت'}
              className={`min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center cursor-pointer ${
                isOffline ? 'text-gold-600 dark:text-gold-300' : 'text-brown-700 dark:text-cream-200'
              }`}
            >
              {isOffline ? <CheckCircle2 className="w-5 h-5" /> : <Download className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => onToggleBookmark(selectedSurah.number)}
              aria-label={isBookmarked ? 'إزالة من المفضلة' : 'حفظ السورة في المفضلة'}
              className="min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center text-gold-600 dark:text-gold-400 cursor-pointer"
            >
              {isBookmarked ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Audio Recitation Player */}
        <QuranAudioPlayer
          surahNumber={selectedSurah.number}
          surahName={selectedSurah.name}
          onPrevSurah={selectedSurah.number > 1 ? () => openSurah(selectedSurah.number - 1) : undefined}
          onNextSurah={selectedSurah.number < 114 ? () => openSurah(selectedSurah.number + 1) : undefined}
          onPlayStarted={onRecitationPlayed}
        />

        {renderReaderControls(style)}

        {/* Quick In-Surah Ayah Search */}
        <div className="space-y-2">
          <div className="relative">
            <Search className="w-4 h-4 text-gold-600 dark:text-gold-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={inSurahQuery}
              onChange={(e) => setInSurahQuery(e.target.value)}
              placeholder={`ابحث داخل ${selectedSurah.name} أو اكتب رقم الآية...`}
              className="w-full min-w-0 min-h-[44px] pr-10 pl-4 rounded-xl heritage-card text-xs sm:text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
            />
          </div>
          {inSurahQuery.trim().length >= 2 && (
            <div className="heritage-card rounded-xl p-2.5 space-y-1.5 max-h-56 overflow-y-auto">
              {inSurahMatches.length === 0 ? (
                <p className="text-xs text-center text-brown-700 dark:text-cream-200/75 py-2">
                  لا توجد آيات مطابقة داخل هذه السورة.
                </p>
              ) : (
                <>
                  <p className="text-[11px] font-bold text-gold-700 dark:text-gold-300 px-1 tabular-nums">
                    {inSurahMatches.length} نتيجة داخل السورة
                  </p>
                  {inSurahMatches.slice(0, 20).map((ayah) => (
                    <button
                      key={ayah.number}
                      type="button"
                      onClick={() => {
                        setTargetAyah(ayah.numberInSurah);
                        const el = ayahRefs.current[ayah.numberInSurah];
                        if (el) el.scrollIntoView({behavior: 'smooth', block: 'center'});
                      }}
                      className="w-full text-right rounded-lg px-2.5 py-2 hover:bg-cream-200/60 dark:hover:bg-burgundy-800/60 transition-colors cursor-pointer"
                    >
                      <span className="text-[11px] font-bold text-gold-700 dark:text-gold-300 tabular-nums">
                        آية {ayah.numberInSurah}
                      </span>
                      <p className="font-display text-base text-burgundy-900 dark:text-cream-50 line-clamp-2 leading-relaxed">
                        {ayah.text}
                      </p>
                    </button>
                  ))}
                </>
              )}
            </div>
          )}
        </div>

        {/* Complete Authentic Uthmani Surah Card */}
        <article className={`rounded-3xl border p-5 sm:p-8 shadow-lg transition-colors ${style.container}`}>
          <header className={`text-center pb-5 border-b ${style.divider}`}>
            <p className={`text-xs font-semibold mb-1 tabular-nums ${style.meta}`}>
              السورة {selectedSurah.number} ·{' '}
              {selectedSurah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} ·{' '}
              {selectedSurah.numberOfAyahs} آية
              {isOffline && ' · محفوظة أوفلاين'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-relaxed">
              {selectedSurah.name}
            </h1>
            {!isAtTawbah && !isAlFatihah && (
              <p className="font-display text-xl sm:text-2xl mt-3 opacity-90">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
            )}
          </header>

          {displayMode === 'continuous' ? (
            <div
              className={`pt-6 text-right font-quran ${style.ayahText}`}
              style={{fontSize: `${fontSize}px`}}
            >
              {selectedSurah.ayahs.map((ayah) => {
                const isTargeted = targetAyah === ayah.numberInSurah;
                return (
                  <span
                    key={ayah.number}
                    ref={(el) => {
                      ayahRefs.current[ayah.numberInSurah] = el;
                    }}
                    className={`inline rounded-md px-0.5 ${isTargeted ? style.highlight : ''}`}
                  >
                    <span>{ayah.text}</span>
                    <span
                      className={`inline-flex items-center justify-center mx-1.5 text-[0.52em] font-sans font-bold tabular-nums px-1.5 py-0.5 rounded-full border align-middle ${style.meta} ${style.divider}`}
                    >
                      {ayah.numberInSurah}
                    </span>{' '}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className={`divide-y ${style.divider} pt-2`}>
              {selectedSurah.ayahs.map((ayah) => {
                const savedAyah = isAyahBookmarked(selectedSurah.number, ayah.numberInSurah);
                const isCurrentLastRead =
                  lastRead?.surahNumber === selectedSurah.number &&
                  lastRead?.ayahNumber === ayah.numberInSurah;

                return (
                  <div
                    key={ayah.number}
                    ref={(el) => {
                      ayahRefs.current[ayah.numberInSurah] = el;
                    }}
                    className={`py-4 px-2 rounded-xl space-y-2.5 ${
                      targetAyah === ayah.numberInSurah ? style.highlight : ''
                    }`}
                  >
                    <p
                      className={`text-right font-quran ${style.ayahText}`}
                      style={{fontSize: `${fontSize}px`}}
                    >
                      {ayah.text}
                    </p>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`tabular-nums font-semibold ${style.meta}`}>
                        آية {ayah.numberInSurah}
                        {ayah.juz ? ` · جزء ${ayah.juz}` : ''}
                        {ayah.page ? ` · ص ${ayah.page}` : ''}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onSaveLastRead({
                              surahNumber: selectedSurah.number,
                              surahName: selectedSurah.name,
                              ayahNumber: ayah.numberInSurah,
                              totalAyahs: selectedSurah.numberOfAyahs,
                              updatedAt: new Date().toISOString(),
                            })
                          }
                          className={`min-h-[36px] px-2.5 rounded-lg border text-[11px] font-bold cursor-pointer ${
                            isCurrentLastRead
                              ? 'bg-burgundy-800 text-gold-300 border-gold-400/60'
                              : `${style.meta} ${style.divider}`
                          }`}
                        >
                          {isCurrentLastRead ? 'موضعك الحالي' : 'حفظ الموضع'}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setSharePayload({
                              theme: 'quran',
                              kicker: `${selectedSurah.name} · آية ${ayah.numberInSurah}`,
                              body: ayah.text,
                              source: 'القرآن الكريم · الرسم العثماني',
                            })
                          }
                          aria-label="مشاركة الآية كصورة"
                          className={`min-h-[36px] min-w-[36px] rounded-lg border flex items-center justify-center cursor-pointer ${style.meta} ${style.divider}`}
                        >
                          <Share2 className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onToggleAyahBookmark({
                              surahNumber: selectedSurah.number,
                              surahName: selectedSurah.name,
                              ayahNumber: ayah.numberInSurah,
                              textPreview: ayah.text.slice(0, 90),
                            })
                          }
                          aria-label={savedAyah ? 'إزالة العلامة المرجعية للآية' : 'حفظ الآية'}
                          className={`min-h-[36px] min-w-[36px] rounded-lg border flex items-center justify-center cursor-pointer ${style.meta} ${style.divider}`}
                        >
                          {savedAyah ? (
                            <BookmarkCheck className="w-4 h-4 text-gold-600 dark:text-gold-400" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Previous / Next Surah Footer Navigation */}
          <footer className={`mt-8 pt-4 border-t ${style.divider} flex items-center justify-between gap-2`}>
            <button
              type="button"
              disabled={selectedSurah.number <= 1}
              onClick={() => void openSurah(selectedSurah.number - 1, null, 'replace')}
              className="min-h-[44px] px-4 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold flex items-center gap-1 disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
              <span>السورة السابقة</span>
            </button>

            <span className={`text-[11px] tabular-nums ${style.meta}`}>
              {selectedSurah.number} / 114
            </span>

            <button
              type="button"
              disabled={selectedSurah.number >= 114}
              onClick={() => void openSurah(selectedSurah.number + 1, null, 'replace')}
              className="min-h-[44px] px-4 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold flex items-center gap-1 disabled:opacity-35 cursor-pointer"
            >
              <span>السورة التالية</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </footer>
        </article>

        <ShareCardModal payload={sharePayload} onClose={() => setSharePayload(null)} />
      </div>
    );
  }

  // ==================== JUZ READER VIEW ====================
  if (selectedJuz) {
    const style = READING_THEME_STYLES[readingTheme];
    return (
      <div className="space-y-4 pb-6">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              if (onRequestBack) {
                onRequestBack();
              } else {
                setSelectedJuz(null);
              }
            }}
            className="min-h-[44px] px-3 rounded-xl heritage-card flex items-center gap-2 text-xs font-bold text-burgundy-900 dark:text-cream-100 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 text-gold-600 dark:text-gold-400" />
            <span>قائمة الأجزاء</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFontSize((v) => Math.max(18, v - 2))}
              aria-label="تصغير الخط"
              className="min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center text-burgundy-900 dark:text-cream-100 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setFontSize((v) => Math.min(42, v + 2))}
              aria-label="تكبير الخط"
              className="min-h-[44px] min-w-[44px] rounded-xl heritage-card flex items-center justify-center text-burgundy-900 dark:text-cream-100 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {renderReaderControls(style)}

        <article className={`rounded-3xl border p-5 sm:p-8 shadow-lg ${style.container}`}>
          <header className={`text-center pb-5 border-b ${style.divider}`}>
            <p className={`text-xs font-semibold mb-1 tabular-nums ${style.meta}`}>
              {selectedJuz.ayahs.length} آية
            </p>
            <h1 className="font-display text-3xl font-bold">
              الجزء {selectedJuz.number}
            </h1>
          </header>

          <div className="pt-4 space-y-5">
            {selectedJuz.ayahs.map((ayah, idx) => {
              const prevSurahNum = idx > 0 ? selectedJuz.ayahs[idx - 1].surah?.number : null;
              const isNewSurah = ayah.surah && ayah.surah.number !== prevSurahNum;

              return (
                <div key={ayah.number} className="space-y-2">
                  {isNewSurah && ayah.surah && (
                    <div className={`text-center py-3 my-2 border-y ${style.divider}`}>
                      <h2 className="font-display text-2xl font-bold">{ayah.surah.name}</h2>
                      {ayah.numberInSurah === 1 && ayah.surah.number !== 9 && ayah.surah.number !== 1 && (
                        <p className="font-display text-lg mt-1 opacity-90">
                          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                        </p>
                      )}
                    </div>
                  )}
                  <p
                    className={`text-right font-quran ${style.ayahText}`}
                    style={{fontSize: `${fontSize}px`}}
                  >
                    {ayah.text}{' '}
                    <span
                      className={`inline-flex items-center justify-center mx-1 text-[0.52em] font-sans font-bold tabular-nums px-1.5 py-0.5 rounded-full border align-middle ${style.meta} ${style.divider}`}
                    >
                      {ayah.numberInSurah}
                    </span>
                  </p>
                </div>
              );
            })}
          </div>

          <footer className={`mt-8 pt-4 border-t ${style.divider} flex items-center justify-between gap-2`}>
            <button
              type="button"
              disabled={selectedJuz.number <= 1}
              onClick={() => void openJuz(selectedJuz.number - 1, 'replace')}
              className="min-h-[44px] px-4 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold flex items-center gap-1 disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
              <span>الجزء السابق</span>
            </button>

            <span className={`text-[11px] tabular-nums ${style.meta}`}>
              {selectedJuz.number} / 30
            </span>

            <button
              type="button"
              disabled={selectedJuz.number >= 30}
              onClick={() => void openJuz(selectedJuz.number + 1, 'replace')}
              className="min-h-[44px] px-4 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold flex items-center gap-1 disabled:opacity-35 cursor-pointer"
            >
              <span>الجزء التالي</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
          </footer>
        </article>
      </div>
    );
  }

  // ==================== MAIN QURAN HUB ====================
  return (
    <div className="space-y-5 pb-6">
      {/* Arch Header Card */}
      <section className="relative overflow-hidden rounded-3xl arch-card-top border border-gold-400/45 bg-burgundy-950 h-[175px] sm:h-[205px] shadow-xl">
        <img
          src={QURAN_IMAGE}
          alt="مصحف تراثي مذهب موضوع على حامل خشبي بجانب فانوس نحاسي"
          referrerPolicy="no-referrer"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-burgundy-950 via-burgundy-950/65 to-burgundy-950/20"
        />
        <CornerFiligree className="w-6 h-6 text-gold-300/60 absolute bottom-3 right-3 pointer-events-none" />
        <CornerFiligree flip className="w-6 h-6 text-gold-300/60 absolute bottom-3 left-3 pointer-events-none" />
        <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-cream-50">
            القرآن الكريم
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/90 mt-0.5 tabular-nums">
            114 سورة · 30 جزءاً · 6,236 آية · {offlineSurahs.length} سورة محفوظة أوفلاين
          </p>
        </div>
      </section>

      {/* Continue Reading Banner */}
      {lastRead && (
        <button
          type="button"
          onClick={() => openSurah(lastRead.surahNumber, lastRead.ayahNumber)}
          className="w-full heritage-card rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-gold-400/60 transition-colors text-right cursor-pointer"
        >
          <div>
            <p className="text-xs text-gold-700 dark:text-gold-300 font-semibold">
              متابعة القراءة
            </p>
            <p className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              {lastRead.surahName}
            </p>
            <p className="text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums">
              الآية {lastRead.ayahNumber} من {lastRead.totalAyahs}
            </p>
          </div>
          <span className="min-h-[40px] px-4 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold flex items-center whitespace-nowrap">
            استكمال
          </span>
        </button>
      )}

      {/* Primary Section Tabs */}
      <div className="grid grid-cols-4 gap-1.5">
        {[
          {id: 'surahs' as const, label: 'السور'},
          {id: 'juz' as const, label: 'الأجزاء'},
          {id: 'search' as const, label: 'بحث الآيات'},
          {id: 'saved' as const, label: 'المحفوظات'},
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[42px] px-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'heritage-tab-active'
                : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {readerError && (
        <div className="rounded-2xl p-4 bg-burgundy-800/90 border border-gold-400/40 text-cream-50 text-xs flex items-center justify-between gap-3">
          <span>{readerError}</span>
          <button
            type="button"
            onClick={() => setReaderError(null)}
            className="text-gold-300 font-bold min-h-[36px] px-2 cursor-pointer"
          >
            إغلاق
          </button>
        </div>
      )}

      {loadingReader && (
        <HeritageLoader label="جاري تحميل النص العثماني الكامل..." />
      )}

      {/* TAB 1: 114 SURAHS */}
      {activeTab === 'surahs' && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gold-600 dark:text-gold-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onBlur={() => {
                if (searchQuery.trim().length >= 2) onRecordSearch?.('quran_surah', searchQuery.trim());
              }}
              placeholder="ابحث باسم السورة أو رقمها (مثال: البقرة، الكهف، 18)..."
              className="w-full min-w-0 min-h-[46px] pr-10 pl-4 rounded-xl heritage-card text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {[
              {id: 'all' as const, label: 'الكل (114)'},
              {id: 'Meccan' as const, label: 'مكية'},
              {id: 'Medinan' as const, label: 'مدنية'},
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setRevelationFilter(f.id)}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                  revelationFilter === f.id
                    ? 'bg-burgundy-800 text-gold-300 border-gold-400/60'
                    : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {loadingList ? (
            <div className="space-y-2.5">
              {Array.from({length: 8}).map((_, i) => (
                <div key={i} className="h-16 rounded-2xl heritage-card animate-pulse opacity-70" />
              ))}
            </div>
          ) : listError ? (
            <div className="heritage-card rounded-2xl p-6 text-center space-y-3">
              <p className="text-sm text-burgundy-900 dark:text-cream-100">{listError}</p>
              <button
                type="button"
                onClick={fetchSurahList}
                className="min-h-[44px] px-5 rounded-xl bg-burgundy-800 text-gold-300 text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>إعادة المحاولة</span>
              </button>
            </div>
          ) : filteredSurahs.length === 0 ? (
            <HeritageEmptyState
              icon={Search}
              title="لم يتم العثور على سورة مطابقة"
              description="جرّب كتابة اسم السورة دون تشكيل أو اكتب رقمها من 1 إلى 114."
            />
          ) : (
            <div className="heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15 overflow-hidden">
              {filteredSurahs.map((surah) => {
                const isSaved = bookmarks.includes(surah.number);
                const isOffline = offlineSurahs.includes(surah.number);
                return (
                  <div
                    key={surah.number}
                    className="flex items-center justify-between gap-2 px-3.5 py-2 hover:bg-cream-200/45 dark:hover:bg-burgundy-800/45 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => openSurah(surah.number)}
                      className="flex-1 flex items-center gap-3.5 min-h-[56px] text-right cursor-pointer"
                    >
                      <RosetteNumber number={surah.number} className="w-10 h-10" />
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-burgundy-900 dark:text-cream-50 leading-tight">
                          {surah.name}
                        </h3>
                        <p className="text-xs text-brown-700 dark:text-cream-200/75 tabular-nums">
                          {surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} ·{' '}
                          {surah.numberOfAyahs} آية
                          {isOffline && ' · محفوظة أوفلاين'}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(surah.number)}
                      aria-label={isSaved ? 'إزالة من المحفوظات' : 'حفظ السورة'}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-gold-600 dark:text-gold-400 hover:bg-gold-500/15 cursor-pointer shrink-0"
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-5 h-5" />
                      ) : (
                        <Bookmark className="w-4 h-4 opacity-70" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: 30 JUZ */}
      {activeTab === 'juz' && (
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
          {Array.from({length: 30}, (_, i) => i + 1).map((juzNum) => (
            <button
              key={juzNum}
              type="button"
              onClick={() => openJuz(juzNum)}
              className="heritage-card rounded-2xl p-3.5 min-h-[78px] flex flex-col items-center justify-center gap-1 hover:border-gold-400/65 transition-colors cursor-pointer"
            >
              <span className="text-[11px] text-gold-700 dark:text-gold-300 font-semibold">
                الجزء
              </span>
              <span className="font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50 tabular-nums leading-none">
                {juzNum}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* TAB 3: LIVE VERSE SEARCH */}
      {activeTab === 'search' && (
        <div className="space-y-4">
          <form onSubmit={handleVerseSearch} className="flex items-center gap-2">
            <input
              type="search"
              value={verseQuery}
              onChange={(e) => {
                setVerseQuery(e.target.value);
                if (verseError) setVerseError(null);
              }}
              placeholder="ابحث بكلمة من الآية (مثال: الصبر، رمضان، ليلة القدر)..."
              className="flex-1 min-w-0 min-h-[46px] px-4 rounded-xl heritage-card text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
            />
            <button
              type="submit"
              disabled={searchingVerses}
              className="heritage-btn-primary min-h-[46px] px-4 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              {searchingVerses ? 'جاري البحث...' : 'بحث'}
            </button>
          </form>

          {/* Quick Authentic Keyword Suggestions */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {['رمضان', 'ليلة القدر', 'الصبر', 'الرحمة', 'المغفرة', 'الصلاة', 'التوبة'].map(
              (keyword) => (
                <button
                  key={keyword}
                  type="button"
                  onClick={() => {
                    setVerseQuery(keyword);
                    void runVerseSearch(keyword);
                  }}
                  className="min-h-[36px] px-3 rounded-lg heritage-card-soft text-xs font-semibold text-burgundy-900 dark:text-cream-100 hover:border-gold-400/60 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {keyword}
                </button>
              )
            )}
          </div>

          {verseError && (
            <div className="heritage-card rounded-2xl p-4 text-center text-xs text-burgundy-800 dark:text-gold-300">
              {verseError}
            </div>
          )}

          {searchingVerses ? (
            <HeritageLoader label="جاري البحث في آيات القرآن الكريم..." />
          ) : hasSearchedVerses && verseResults.length === 0 && !verseError ? (
            <HeritageEmptyState
              icon={Search}
              title={`لم يتم العثور على آيات مطابقة لـ «${lastSearchedLabel}»`}
              description="جرّب كلمة قرآنية أقصر مثل الصبر أو الرحمة أو رمضان أو ليلة القدر."
            />
          ) : verseResults.length > 0 ? (
            <div className="space-y-3">
              {/* Result Summary & Surah Filter List */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <p className="text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums">
                  {visibleVerseResults.length} آية مطابقة لـ «{lastSearchedLabel}»
                </p>

                <div className="flex items-center gap-2">
                  {verseResultSurahs.length > 1 && (
                    <select
                      aria-label="تصفية النتائج حسب السورة"
                      value={verseSurahFilter}
                      onChange={(e) => setVerseSurahFilter(e.target.value)}
                      className="min-h-[38px] px-2.5 rounded-lg heritage-card text-xs font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer"
                    >
                      <option value="all">كل السور ({verseResults.length})</option>
                      {verseResultSurahs.map((s) => (
                        <option key={s.number} value={String(s.number)}>
                          {s.name} ({s.count})
                        </option>
                      ))}
                    </select>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setVerseQuery('');
                      setVerseResults([]);
                      setHasSearchedVerses(false);
                      setVerseSurahFilter('all');
                      setVerseError(null);
                    }}
                    className="min-h-[38px] px-2.5 rounded-lg heritage-card-soft text-xs font-semibold text-brown-700 dark:text-cream-200 cursor-pointer"
                  >
                    مسح
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {visibleVerseResults.map((hit) => (
                  <button
                    key={hit.number}
                    type="button"
                    onClick={() => openSurah(hit.surah.number, hit.numberInSurah)}
                    className="w-full heritage-card rounded-2xl p-4 text-right space-y-1.5 hover:border-gold-400/60 transition-colors cursor-pointer"
                  >
                    <p className="text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums">
                      {hit.surah.name} · آية {hit.numberInSurah}
                    </p>
                    <p className="font-display text-xl text-burgundy-900 dark:text-cream-50 leading-loose">
                      {hit.text}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* TAB 4: BOOKMARKS (SURAHS & AYAHS) */}
      {activeTab === 'saved' && (
        <div className="space-y-4">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              السور المحفوظة ({savedSurahItems.length})
            </h2>
            {savedSurahItems.length === 0 ? (
              <div className="heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75 text-center">
                لم تحفظ أي سورة بعد. اضغط على أيقونة العلامة بجانب أي سورة لحفظها.
              </div>
            ) : (
              <div className="heritage-card rounded-2xl divide-y divide-gold-600/15 dark:divide-gold-400/15">
                {savedSurahItems.map((surah) => (
                  <div key={surah.number} className="flex items-center justify-between px-3.5 py-2">
                    <button
                      type="button"
                      onClick={() => openSurah(surah.number)}
                      className="flex-1 flex items-center gap-3 min-h-[50px] text-right cursor-pointer"
                    >
                      <RosetteNumber number={surah.number} className="w-9 h-9" />
                      <span className="font-display text-lg font-bold text-burgundy-900 dark:text-cream-50">
                        {surah.name}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(surah.number)}
                      aria-label="إزالة"
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center text-brown-700 dark:text-cream-200/70 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              الآيات المحفوظة ({ayahBookmarks.length})
            </h2>
            {ayahBookmarks.length === 0 ? (
              <div className="heritage-card rounded-2xl p-4 text-xs text-brown-700 dark:text-cream-200/75 text-center">
                افتح أي سورة واختر وضع «آية بآية» لحفظ آياتك المفضلة.
              </div>
            ) : (
              <div className="space-y-2.5">
                {ayahBookmarks.map((b) => (
                  <div
                    key={`${b.surahNumber}-${b.ayahNumber}`}
                    className="heritage-card rounded-2xl p-4 flex items-start justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => openSurah(b.surahNumber, b.ayahNumber)}
                      className="flex-1 text-right space-y-1 cursor-pointer"
                    >
                      <p className="text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums">
                        {b.surahName} · آية {b.ayahNumber}
                      </p>
                      <p className="font-display text-lg text-burgundy-900 dark:text-cream-50 leading-relaxed">
                        {b.textPreview}...
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleAyahBookmark(b)}
                      aria-label="حذف العلامة"
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center text-brown-700 dark:text-cream-200/70 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      <ArchDivider className="pt-2" />
    </div>
  );
}
