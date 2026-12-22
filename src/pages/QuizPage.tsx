import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import type {ComponentType} from 'react';
import {
  ArrowLeft,
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Compass,
  Database,
  Flame,
  Footprints,
  Landmark,
  LayoutGrid,
  MoonStar,
  Play,
  RotateCcw,
  Scale,
  ScrollText,
  Share2,
  Sparkles,
  Timer,
  Users,
  XCircle,
} from 'lucide-react';
import {QuizBankManager} from '../components/QuizBankManager';
import {QuizSelectSheet} from '../components/QuizSelectSheet';
import type {QuizSelectOption} from '../components/QuizSelectSheet';
import {ShareCardModal} from '../components/ShareCardModal';
import type {ShareCardPayload} from '../utils/shareCard';
import type {
  QuizAnswerRecord,
  QuizBankManifest,
  QuizBankOverlay,
  QuizCategoryId,
  QuizDifficulty,
  QuizMode,
  QuizProgressState,
  QuizQuestion,
} from '../types/quiz';
import {
  clearQuizBankCache,
  fetchQuizManifest,
  loadQuestionsByIds,
  loadQuizOverlay,
  loadSessionQuestions,
  QUIZ_DIFFICULTY_LABELS,
  QUIZ_LENGTH_OPTIONS,
  saveQuizOverlay,
} from '../utils/quizBank';
import {
  createEmptyQuizProgress,
  getTodayDateKey,
  loadQuizProgress,
  recordCompletedQuiz,
  saveQuizProgress,
} from '../utils/quizProgress';

type QuizTab = 'play' | 'progress' | 'review' | 'manage';

const CHOICE_LETTERS = ['أ', 'ب', 'ج', 'د'] as const;

const CATEGORY_ICONS: Record<QuizCategoryId, ComponentType<{className?: string}>> = {
  quran: BookOpen,
  prophets: Compass,
  seerah: Footprints,
  sahaba: Users,
  hadith: ScrollText,
  fiqh: Scale,
  ramadan: MoonStar,
  quran_stories: BookMarked,
  history: Landmark,
  general: Sparkles,
};

const CATEGORY_ACCENTS: Record<QuizCategoryId, string> = {
  quran: 'from-sky-500/25 to-blue-600/25 text-sky-300 border-sky-400/25',
  prophets: 'from-purple-500/25 to-indigo-600/25 text-purple-300 border-purple-400/25',
  seerah: 'from-blue-500/25 to-indigo-600/25 text-blue-300 border-blue-400/25',
  sahaba: 'from-violet-500/25 to-purple-600/25 text-violet-300 border-violet-400/25',
  hadith: 'from-cyan-500/25 to-blue-600/25 text-cyan-300 border-cyan-400/25',
  fiqh: 'from-indigo-500/25 to-blue-600/25 text-indigo-300 border-indigo-400/25',
  ramadan: 'from-purple-500/28 to-sky-500/22 text-purple-200 border-purple-300/28',
  quran_stories: 'from-fuchsia-500/22 to-purple-600/25 text-fuchsia-300 border-fuchsia-400/25',
  history: 'from-sky-500/22 to-violet-600/25 text-sky-200 border-sky-400/25',
  general: 'from-indigo-500/25 to-cyan-500/22 text-indigo-200 border-indigo-300/25',
};

interface QuizPageProps {
  isOwner?: boolean;
  closeSessionSignal?: number;
  onSessionStart?: () => void;
  onRequestBack?: () => void;
}

export function QuizPage({
  isOwner = false,
  closeSessionSignal = 0,
  onSessionStart,
  onRequestBack,
}: QuizPageProps) {
  const [manifest, setManifest] = useState<QuizBankManifest | null>(null);
  const [loadingManifest, setLoadingManifest] = useState(true);
  const [manifestError, setManifestError] = useState<string | null>(null);

  const [overlay, setOverlay] = useState<QuizBankOverlay>(() => loadQuizOverlay());
  const [progress, setProgress] = useState<QuizProgressState>(() => loadQuizProgress());

  const [activeTab, setActiveTab] = useState<QuizTab>('play');

  // Quiz setup filters
  const [categoryFilter, setCategoryFilter] = useState<QuizCategoryId | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<QuizDifficulty | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [timedMode, setTimedMode] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(20);
  const [timedOut, setTimedOut] = useState<boolean>(false);
  const [sharePayload, setSharePayload] = useState<ShareCardPayload | null>(null);

  // Active session state
  const [sessionLoading, setSessionLoading] = useState(false);
  const [sessionMode, setSessionMode] = useState<QuizMode>('standard');
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [answers, setAnswers] = useState<QuizAnswerRecord[]>([]);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const startedAtRef = useRef<number>(0);
  const setupRef = useRef<HTMLElement | null>(null);
  const [lastDurationSec, setLastDurationSec] = useState(0);
  const TIMED_SECONDS_PER_QUESTION = 20;

  // Scope the standalone midnight-navy identity strictly while QuizPage is mounted
  useEffect(() => {
    document.body.classList.add('quiz-mode-active');
    return () => {
      document.body.classList.remove('quiz-mode-active');
    };
  }, []);

  const loadManifest = useCallback(async (force = false) => {
    setLoadingManifest(true);
    setManifestError(null);
    try {
      if (force) clearQuizBankCache();
      const data = await fetchQuizManifest(force);
      setManifest(data);
    } catch {
      setManifestError('تعذّر تحميل أقسام الاختبار حالياً. تحقق من الاتصال وأعد المحاولة.');
    } finally {
      setLoadingManifest(false);
    }
  }, []);

  useEffect(() => {
    void loadManifest(false);
  }, [loadManifest]);

  useEffect(() => saveQuizOverlay(overlay), [overlay]);
  useEffect(() => saveQuizProgress(progress), [progress]);

  const todayKey = getTodayDateKey();
  const dailyDone = Boolean(progress.dailyRecords[todayKey]?.completed);

  const startSession = async (mode: QuizMode, specificIds?: string[]) => {
    if (!manifest) return;
    setSessionLoading(true);
    setSessionError(null);
    try {
      let picked: QuizQuestion[] = [];
      if (mode === 'review_wrong') {
        const ids = specificIds ?? progress.incorrectIds;
        picked = await loadQuestionsByIds({
          manifest,
          overlay,
          ids,
          maxCount: 50,
        });
      } else if (mode === 'daily') {
        picked = await loadSessionQuestions({
          manifest,
          overlay,
          category: 'all',
          difficulty: 'all',
          count: 10,
          answeredIds: progress.answeredIds,
          recentIds: progress.recentIds,
          seed: `daily:${todayKey}`,
        });
      } else {
        picked = await loadSessionQuestions({
          manifest,
          overlay,
          category: categoryFilter,
          difficulty: difficultyFilter,
          count: questionCount,
          answeredIds: progress.answeredIds,
          recentIds: progress.recentIds,
        });
      }

      if (picked.length === 0) {
        setSessionError('لا توجد تحديات مطابقة لهذا الاختيار حالياً. جرّب تصنيفاً أو مستوى آخر.');
        return;
      }

      setSessionMode(mode);
      setSessionQuestions(picked);
      setCurrentIndex(0);
      setSelectedChoice(null);
      setTimedOut(false);
      setTimeLeft(TIMED_SECONDS_PER_QUESTION);
      setAnswers([]);
      setSessionComplete(false);
      startedAtRef.current = Date.now();
      onSessionStart?.();
      window.scrollTo({top: 0, behavior: 'smooth'});
    } catch {
      setSessionError('تعذّر تجهيز جلسة الاختبار حالياً. أعد المحاولة.');
    } finally {
      setSessionLoading(false);
    }
  };

  const resetSessionLocal = useCallback(() => {
    setSessionQuestions([]);
    setCurrentIndex(0);
    setSelectedChoice(null);
    setTimedOut(false);
    setTimeLeft(TIMED_SECONDS_PER_QUESTION);
    setAnswers([]);
    setSessionComplete(false);
  }, []);

  useEffect(() => {
    if (closeSessionSignal > 0) {
      resetSessionLocal();
    }
  }, [closeSessionSignal, resetSessionLocal]);

  const exitSession = () => {
    if (onRequestBack) {
      onRequestBack();
    } else {
      resetSessionLocal();
    }
  };

  const handleSelectChoice = (idx: number) => {
    if (selectedChoice !== null || timedOut) return;
    const current = sessionQuestions[currentIndex];
    if (!current) return;
    setSelectedChoice(idx);
    const rec: QuizAnswerRecord = {
      questionId: current.id,
      category: current.category,
      difficulty: current.difficulty,
      selectedIndex: idx,
      correctIndex: current.correctIndex,
      isCorrect: idx === current.correctIndex,
    };
    setAnswers((prev) => [...prev, rec]);
  };

  // Optional Timed Challenge countdown (20s per question)
  useEffect(() => {
    const active = sessionQuestions.length > 0 && !sessionComplete;
    if (!timedMode || !active || selectedChoice !== null || timedOut) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [timedMode, sessionQuestions.length, sessionComplete, selectedChoice, timedOut, currentIndex]);

  useEffect(() => {
    const active = sessionQuestions.length > 0 && !sessionComplete;
    if (!timedMode || !active || timeLeft !== 0 || selectedChoice !== null || timedOut) return;
    const current = sessionQuestions[currentIndex];
    if (!current) return;
    setTimedOut(true);
    setAnswers((prev) => [
      ...prev,
      {
        questionId: current.id,
        category: current.category,
        difficulty: current.difficulty,
        selectedIndex: -1,
        correctIndex: current.correctIndex,
        isCorrect: false,
      },
    ]);
  }, [timedMode, timeLeft, sessionQuestions, sessionComplete, selectedChoice, timedOut, currentIndex]);

  const handleNext = () => {
    if (currentIndex + 1 < sessionQuestions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedChoice(null);
      setTimedOut(false);
      setTimeLeft(TIMED_SECONDS_PER_QUESTION);
    } else {
      const durationSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
      setLastDurationSec(durationSec);
      setSessionComplete(true);
      setProgress((prev) =>
        recordCompletedQuiz(prev, {
          mode: sessionMode,
          categoryFilter: sessionMode === 'daily' ? 'all' : categoryFilter,
          difficultyFilter: sessionMode === 'daily' ? 'all' : difficultyFilter,
          answers,
          durationSec,
        })
      );
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const handlePickCategoryCard = (catId: QuizCategoryId) => {
    setCategoryFilter(catId);
    setDifficultyFilter('all');
    setupRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
  };

  const currentQuestion = sessionQuestions[currentIndex];
  const categoryNameMap = useMemo(() => {
    const map = new Map<QuizCategoryId, string>();
    if (manifest) {
      for (const c of manifest.categories) map.set(c.id, c.nameAr);
    }
    return map;
  }, [manifest]);

  // Clean options WITHOUT any visible question counts
  const categoryOptions = useMemo<QuizSelectOption<QuizCategoryId | 'all'>[]>(() => {
    if (!manifest) return [];
    return [
      {
        value: 'all',
        label: 'جميع التصنيفات',
        description: 'جولة متنوعة من كافة العلوم الإسلامية',
        icon: LayoutGrid,
      },
      ...manifest.categories.map((c) => ({
        value: c.id as QuizCategoryId | 'all',
        label: c.nameAr,
        description: c.descriptionAr,
        icon: CATEGORY_ICONS[c.id] ?? Sparkles,
      })),
    ];
  }, [manifest]);

  const difficultyOptions: QuizSelectOption<QuizDifficulty | 'all'>[] = [
    {value: 'all', label: 'جميع المستويات', description: 'مزيج متوازن بين التأسيس والتعمّق'},
    {value: 'easy', label: 'سهل', description: 'أساسيات المعرفة الإسلامية الميسّرة'},
    {value: 'medium', label: 'متوسط', description: 'تحديات متنوعة لترسيخ الفهم'},
    {value: 'hard', label: 'صعب', description: 'مسائل دقيقة للمتعمقين والباحثين'},
  ];

  const inActiveQuiz = sessionQuestions.length > 0 && !sessionComplete;
  const runCorrect = answers.filter((a) => a.isCorrect).length;
  const runWrongIds = answers.filter((a) => !a.isCorrect).map((a) => a.questionId);
  const runAccuracy =
    answers.length > 0 ? Math.round((runCorrect / answers.length) * 100) : 0;

  const overallAttempted = progress.totalCorrect + progress.totalIncorrect;
  const overallAccuracy =
    overallAttempted > 0 ? Math.round((progress.totalCorrect / overallAttempted) * 100) : 0;

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - runAccuracy / 100);

  return (
    <div className="quiz-universe space-y-5 pb-6">
      {/* Standalone Midnight-Navy Hero Header */}
      <section className="relative overflow-hidden rounded-3xl quiz-glass-hero p-5 sm:p-7">
        <div
          aria-hidden="true"
          className="absolute inset-0 quiz-grid-pattern opacity-60 pointer-events-none"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 220 220"
          className="w-44 h-44 sm:w-52 sm:h-52 absolute -left-10 -top-10 text-sky-400/18 pointer-events-none"
          fill="none"
        >
          <circle cx="110" cy="110" r="88" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="110" cy="110" r="64" stroke="url(#quizGeoGrad)" strokeWidth="1.2" />
          <path
            d="M110 26 L128 82 L184 100 L128 118 L110 174 L92 118 L36 100 L92 82 Z"
            stroke="url(#quizGeoGrad)"
            strokeWidth="1.1"
          />
          <defs>
            <linearGradient id="quizGeoGrad" x1="0" y1="0" x2="220" y2="220">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-sky-300/90">
            <span>نور رمضان</span>
            <span aria-hidden="true" className="text-indigo-400/60">·</span>
            <span className="text-purple-200/85">تحديات معرفية موثقة</span>
          </div>
          <h1 className="quiz-display text-[clamp(1.65rem,5vw,2.5rem)] font-bold text-white leading-tight text-balance">
            اختبر معلوماتك الإسلامية
          </h1>
          <p className="text-sm text-indigo-100/75 max-w-xl leading-relaxed">
            تجربة معرفية هادئة بتصنيفات متنوعة، وشروحات واضحة، ومراجع إسلامية معتمدة.
          </p>
        </div>
      </section>

      {loadingManifest ? (
        <div className="quiz-glass rounded-3xl p-10 text-center space-y-3">
          <div className="w-10 h-10 rounded-full border-2 border-indigo-400/30 border-t-sky-400 animate-spin mx-auto" />
          <p className="text-sm text-indigo-100/80">جاري تجهيز التجربة...</p>
        </div>
      ) : manifestError || !manifest ? (
        <div className="quiz-glass rounded-3xl p-6 text-center space-y-4">
          <p className="text-sm text-slate-200">{manifestError}</p>
          <button
            type="button"
            onClick={() => void loadManifest(true)}
            className="quiz-btn-primary min-h-[46px] px-6 rounded-2xl text-xs font-semibold cursor-pointer quiz-focus-ring"
          >
            إعادة المحاولة
          </button>
        </div>
      ) : inActiveQuiz && currentQuestion ? (
        /* Focus-Mode Active Quiz Player */
        <section className="space-y-4 animate-quiz-in">
          <div className="quiz-glass rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-indigo-200">
              <span className="tabular-nums">
                {currentIndex + 1} / {sessionQuestions.length}
                {sessionMode === 'daily' && ' · التحدي اليومي'}
                {sessionMode === 'review_wrong' && ' · مراجعة الأخطاء'}
              </span>
              <span className="text-emerald-300 tabular-nums">
                إجابات صحيحة: {runCorrect}
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden">
              <div
                className="h-full rounded-full quiz-progress-bar transition-transform duration-300 origin-right"
                style={{
                  transform: `scaleX(${Math.max(0.04, (currentIndex + 1) / sessionQuestions.length)})`,
                }}
              />
            </div>

            <div className="flex items-center justify-between gap-2 text-[12px] text-slate-300/90 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <span>{categoryNameMap.get(currentQuestion.category) ?? currentQuestion.category}</span>
                <span aria-hidden="true" className="text-indigo-400/50">·</span>
                <span className="text-sky-300/90">
                  المستوى: {QUIZ_DIFFICULTY_LABELS[currentQuestion.difficulty]}
                </span>
              </div>
              {timedMode && (
                <span
                  className={`inline-flex items-center gap-1 font-bold tabular-nums ${
                    timeLeft <= 5 ? 'text-rose-300 animate-pulse' : 'text-sky-300'
                  }`}
                >
                  <Timer className="w-3.5 h-3.5" />
                  <span>{timeLeft} ث</span>
                </span>
              )}
            </div>

            {timedMode && (
              <div className="w-full h-1.5 rounded-full bg-slate-800/90 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 origin-right ${
                    timeLeft <= 5
                      ? 'bg-gradient-to-l from-rose-500 to-amber-400'
                      : 'bg-gradient-to-l from-sky-400 to-purple-400'
                  }`}
                  style={{
                    transform: `scaleX(${Math.max(0, timeLeft / TIMED_SECONDS_PER_QUESTION)})`,
                  }}
                />
              </div>
            )}
          </div>

          <div
            key={currentQuestion.id}
            className="quiz-glass rounded-3xl p-5 sm:p-7 space-y-6 animate-quiz-in"
          >
            <h2 className="quiz-display text-lg sm:text-2xl font-semibold text-white leading-relaxed text-balance">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.choices.map((choice, idx) => {
                const isAnswered = selectedChoice !== null || timedOut;
                const isCorrectChoice = idx === currentQuestion.correctIndex;
                const isUserPicked = idx === selectedChoice;

                let cardStyle =
                  'bg-[#0f1736]/80 border-indigo-300/16 text-slate-100 hover:border-sky-400/55 hover:bg-indigo-950/85';
                let letterStyle =
                  'bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-indigo-300/25 text-sky-200';

                if (isAnswered) {
                  if (isCorrectChoice) {
                    cardStyle =
                      'bg-emerald-500/15 border-emerald-400/65 text-emerald-50 shadow-[0_0_24px_-12px_rgba(16,185,129,0.65)]';
                    letterStyle =
                      'bg-emerald-500/30 border border-emerald-300/60 text-emerald-100';
                  } else if (isUserPicked) {
                    cardStyle =
                      'bg-rose-500/15 border-rose-400/65 text-rose-50 shadow-[0_0_24px_-12px_rgba(244,63,94,0.6)]';
                    letterStyle = 'bg-rose-500/30 border border-rose-300/60 text-rose-100';
                  } else {
                    cardStyle = 'bg-[#0b1128]/55 border-white/8 text-slate-400 opacity-60';
                    letterStyle = 'bg-slate-800/70 border border-white/10 text-slate-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleSelectChoice(idx)}
                    className={`w-full min-h-[56px] px-4 py-3.5 rounded-2xl border text-right text-sm sm:text-[15px] font-medium flex items-center gap-3.5 transition-all duration-150 cursor-pointer disabled:cursor-default quiz-focus-ring active:scale-[0.99] ${cardStyle}`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${letterStyle}`}
                    >
                      {CHOICE_LETTERS[idx]}
                    </span>
                    <span className="flex-1 leading-relaxed">{choice}</span>
                    {isAnswered && isCorrectChoice && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
                    )}
                    {isAnswered && isUserPicked && !isCorrectChoice && (
                      <XCircle className="w-5 h-5 text-rose-300 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {(selectedChoice !== null || timedOut) && (
              <div className="rounded-2xl bg-indigo-950/60 border border-indigo-300/22 p-4 sm:p-5 space-y-2 animate-quiz-in">
                <p
                  className={`text-sm font-semibold flex items-center gap-2 ${
                    !timedOut && selectedChoice === currentQuestion.correctIndex
                      ? 'text-emerald-300'
                      : 'text-rose-300'
                  }`}
                >
                  {timedOut ? (
                    <>
                      <Timer className="w-4 h-4 shrink-0" />
                      <span>انتهى الوقت — الصواب: {currentQuestion.choices[currentQuestion.correctIndex]}</span>
                    </>
                  ) : selectedChoice === currentQuestion.correctIndex ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>إجابة صحيحة، أحسنت</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 shrink-0" />
                      <span>الصواب: {currentQuestion.choices[currentQuestion.correctIndex]}</span>
                    </>
                  )}
                </p>
                <p className="text-xs sm:text-sm text-indigo-50/90 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
                <p className="text-[12px] text-sky-300/90 pt-1">
                  المرجع: {currentQuestion.reference}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={exitSession}
                className="quiz-btn-ghost min-h-[46px] px-4 rounded-2xl text-xs font-medium cursor-pointer quiz-focus-ring whitespace-nowrap"
              >
                إنهاء الجلسة
              </button>
              {(selectedChoice !== null || timedOut) && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="quiz-btn-primary min-h-[46px] px-6 rounded-2xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer quiz-focus-ring whitespace-nowrap"
                >
                  <span>
                    {currentIndex + 1 < sessionQuestions.length ? 'التالي' : 'عرض النتيجة'}
                  </span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>
      ) : sessionComplete ? (
        /* Results Summary View */
        <section className="quiz-glass rounded-3xl p-6 sm:p-8 text-center space-y-6 animate-quiz-in">
          <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
            <svg viewBox="0 0 112 112" className="w-full h-full -rotate-90">
              <circle
                cx="56"
                cy="56"
                r={ringRadius}
                stroke="rgba(148, 163, 255, 0.16)"
                strokeWidth="9"
                fill="none"
              />
              <circle
                cx="56"
                cy="56"
                r={ringRadius}
                stroke="url(#quizScoreGrad)"
                strokeWidth="9"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="transition-all duration-700"
              />
              <defs>
                <linearGradient id="quizScoreGrad" x1="0" y1="0" x2="112" y2="112">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white tabular-nums">{runAccuracy}%</span>
              <span className="text-[11px] text-indigo-200/80">الدقة</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-sky-300 text-xs font-medium">
              <Award className="w-4 h-4" />
              <span>ملخص الجلسة</span>
            </div>
            <h2 className="quiz-display text-2xl sm:text-3xl font-bold text-white text-balance">
              {runAccuracy >= 80
                ? 'أداء رائع ومتميّز'
                : runAccuracy >= 50
                  ? 'نتيجة طيبة، واصل التقدّم'
                  : 'خطوة جميلة في طريق التعلّم'}
            </h2>
            <p className="text-sm text-indigo-100/75 tabular-nums inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-300" />
              <span>الزمن: {lastDurationSec} ثانية</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
            <div className="quiz-glass-soft rounded-2xl p-4">
              <p className="text-2xl font-bold text-emerald-300 tabular-nums">{runCorrect}</p>
              <p className="text-xs text-slate-300 mt-0.5">إجابات صحيحة</p>
            </div>
            <div className="quiz-glass-soft rounded-2xl p-4">
              <p className="text-2xl font-bold text-rose-300 tabular-nums">{runWrongIds.length}</p>
              <p className="text-xs text-slate-300 mt-0.5">إجابات خاطئة</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2.5 flex-wrap pt-1">
            <button
              type="button"
              onClick={() => {
                const modeLabel =
                  sessionMode === 'daily'
                    ? 'التحدي اليومي'
                    : sessionMode === 'review_wrong'
                      ? 'جلسة مراجعة الأخطاء'
                      : categoryFilter === 'all'
                        ? 'جولة شاملة في العلوم الإسلامية'
                        : categoryNameMap.get(categoryFilter) ?? 'اختبر معلوماتك';
                setSharePayload({
                  theme: 'quiz',
                  kicker: `نور رمضان · ${modeLabel}`,
                  highlightMetric: `${runAccuracy}%`,
                  body:
                    runAccuracy >= 80
                      ? 'أداء رائع في اختبار المعرفة الإسلامية'
                      : runAccuracy >= 50
                        ? 'نتيجة طيبة في اختبار المعرفة الإسلامية'
                        : 'خطوة جديدة في طريق التعلّم المعرفي',
                  subtitle: `صحيح: ${runCorrect} · خطأ: ${runWrongIds.length} · الزمن: ${lastDurationSec} ث${timedMode ? ' · تحدي الوقت' : ''}`,
                });
              }}
              className="quiz-btn-ghost min-h-[48px] px-5 rounded-2xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer quiz-focus-ring"
            >
              <Share2 className="w-4 h-4 text-purple-300" />
              <span>مشاركة النتيجة</span>
            </button>
            {runWrongIds.length > 0 && (
              <button
                type="button"
                onClick={() => void startSession('review_wrong', runWrongIds)}
                className="quiz-btn-ghost min-h-[48px] px-5 rounded-2xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer quiz-focus-ring"
              >
                <RotateCcw className="w-4 h-4 text-sky-300" />
                <span>مراجعة الأخطاء</span>
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                void startSession(sessionMode === 'review_wrong' ? 'standard' : sessionMode)
              }
              className="quiz-btn-primary min-h-[48px] px-6 rounded-2xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer quiz-focus-ring"
            >
              <Play className="w-4 h-4" />
              <span>اختبار جديد</span>
            </button>
            <button
              type="button"
              onClick={exitSession}
              className="quiz-btn-ghost min-h-[48px] px-5 rounded-2xl text-xs font-medium cursor-pointer quiz-focus-ring"
            >
              العودة للتصنيفات
            </button>
          </div>
        </section>
      ) : (
        /* Main Standalone Quiz Hub */
        <>
          <nav
            aria-label="أقسام الاختبار"
            className="quiz-glass rounded-2xl p-1.5 grid gap-1.5"
            style={{gridTemplateColumns: `repeat(${isOwner ? 4 : 3}, minmax(0, 1fr))`}}
          >
            {(
              [
                {id: 'play', label: 'الاختبار', icon: Play},
                {id: 'progress', label: 'التقدّم', icon: BarChart3},
                {id: 'review', label: 'المراجعة', icon: BookOpenCheck},
                ...(isOwner ? [{id: 'manage' as const, label: 'الإدارة', icon: Database}] : []),
              ] as Array<{id: QuizTab; label: string; icon: typeof Play}>
            ).map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`min-h-[44px] px-2.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap quiz-focus-ring ${
                    active
                      ? 'quiz-tab-active'
                      : 'border-transparent text-indigo-200/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.label}</span>
                </button>
              );
            })}
          </nav>

          {sessionError && (
            <p className="text-xs font-medium text-rose-200 bg-rose-500/15 border border-rose-400/30 rounded-2xl px-4 py-3">
              {sessionError}
            </p>
          )}

          {activeTab === 'play' && (
            <div className="space-y-5 animate-quiz-in">
              {/* Top Grid: Daily Challenge + Custom Launch Deck */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                {/* Daily Challenge Spotlight */}
                <section className="lg:col-span-5 rounded-3xl quiz-daily-card p-5 sm:p-6 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-200">
                      <Flame className="w-4 h-4 text-purple-200" />
                      <span className="tabular-nums">التحدي اليومي · سلسلة {progress.dailyStreak} يوم</span>
                    </div>
                    <h2 className="quiz-display text-2xl font-bold text-white leading-snug text-balance">
                      {dailyDone ? 'أتممت تحدي اليوم بنجاح' : 'تحدٍّ متجدد ينتظرك اليوم'}
                    </h2>
                    <p className="text-xs sm:text-sm text-indigo-100/80 leading-relaxed">
                      {dailyDone
                        ? `أعلى نتيجة سجّلتها اليوم: ${progress.dailyRecords[todayKey]?.score ?? 0} من ${progress.dailyRecords[todayKey]?.total ?? 10}`
                        : 'مجموعة متجددة يومياً من مختلف العلوم الإسلامية مع منع التكرار.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={sessionLoading}
                    onClick={() => void startSession('daily')}
                    className="w-full min-h-[48px] px-5 rounded-2xl bg-white/14 hover:bg-white/22 border border-white/25 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.985] quiz-focus-ring"
                  >
                    <Sparkles className="w-4 h-4 text-sky-200" />
                    <span>{dailyDone ? 'إعادة تحدي اليوم' : 'ابدأ التحدي اليومي'}</span>
                  </button>
                </section>

                {/* Custom Quiz Configurator */}
                <section
                  ref={setupRef}
                  className="lg:col-span-7 quiz-glass rounded-3xl p-5 sm:p-6 space-y-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <h2 className="quiz-display text-lg font-bold text-white">
                      إعداد جلسة مخصصة
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <QuizSelectSheet
                        id="quiz-category"
                        label="التصنيف"
                        sheetTitle="اختر التصنيف"
                        value={categoryFilter}
                        options={categoryOptions}
                        onChange={setCategoryFilter}
                      />

                      <QuizSelectSheet
                        id="quiz-difficulty"
                        label="مستوى الصعوبة"
                        sheetTitle="اختر المستوى"
                        value={difficultyFilter}
                        options={difficultyOptions}
                        onChange={setDifficultyFilter}
                      />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-indigo-200/85 mb-2">طول الجلسة</p>
                      <div className="grid grid-cols-4 gap-2">
                        {QUIZ_LENGTH_OPTIONS.map((num) => {
                          const active = questionCount === num;
                          return (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setQuestionCount(num)}
                              className={`min-h-[46px] rounded-2xl border text-sm font-semibold tabular-nums transition-all cursor-pointer quiz-focus-ring ${
                                active
                                  ? 'quiz-tab-active text-white'
                                  : 'quiz-glass-soft text-indigo-100/85 hover:border-sky-400/40'
                              }`}
                            >
                              {num}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setTimedMode((v) => !v)}
                      aria-pressed={timedMode}
                      className={`w-full min-h-[48px] px-4 rounded-2xl border flex items-center justify-between gap-3 transition-all cursor-pointer quiz-focus-ring ${
                        timedMode
                          ? 'quiz-tab-active text-white'
                          : 'quiz-glass-soft text-indigo-100/85 hover:border-sky-400/40'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-semibold">
                        <Timer className="w-4 h-4 text-sky-300" />
                        <span>وضع تحدي الوقت (20 ثانية لكل فقرة)</span>
                      </span>
                      <span
                        className={`w-10 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                          timedMode ? 'bg-sky-400 justify-start' : 'bg-slate-700 justify-end'
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-white shadow-sm" />
                      </span>
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={sessionLoading}
                    onClick={() => void startSession('standard')}
                    className="quiz-btn-primary w-full min-h-[52px] rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55 quiz-focus-ring"
                  >
                    <Play className="w-4 h-4" />
                    <span>{sessionLoading ? 'جاري تجهيز الجلسة...' : 'ابدأ الاختبار'}</span>
                  </button>
                </section>
              </div>

              {/* Clean 10-Category Explorer Grid — ZERO question counts */}
              <section className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 px-1">
                  <h3 className="quiz-display text-lg font-bold text-white">
                    استكشف التصنيفات
                  </h3>
                  <span className="text-xs text-indigo-200/70">اختر تصنيفاً للبدء</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {manifest.categories.map((cat) => {
                    const Icon = CATEGORY_ICONS[cat.id] ?? Sparkles;
                    const accent = CATEGORY_ACCENTS[cat.id] ?? CATEGORY_ACCENTS.general;
                    const isSelected = categoryFilter === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handlePickCategoryCard(cat.id)}
                        className={`rounded-2xl p-4 text-right flex items-start gap-3.5 cursor-pointer quiz-focus-ring ${
                          isSelected
                            ? 'quiz-category-card quiz-category-card-active'
                            : 'quiz-category-card'
                        }`}
                      >
                        <span
                          className={`w-11 h-11 rounded-2xl bg-gradient-to-br border flex items-center justify-center shrink-0 ${accent}`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="min-w-0 flex-1 space-y-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-white truncate">
                              {cat.nameAr}
                            </span>
                            {isSelected && (
                              <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" />
                            )}
                          </span>
                          <span className="block text-[12px] text-slate-300/80 leading-relaxed line-clamp-2">
                            {cat.descriptionAr}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="space-y-4 animate-quiz-in">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="quiz-glass rounded-2xl p-4 space-y-1">
                  <p className="text-2xl font-bold text-white tabular-nums">
                    {progress.totalQuizzes}
                  </p>
                  <p className="text-xs text-indigo-200/75">اختبارات مكتملة</p>
                </div>
                <div className="quiz-glass rounded-2xl p-4 space-y-1">
                  <p className="text-2xl font-bold text-sky-300 tabular-nums">
                    {overallAccuracy}%
                  </p>
                  <p className="text-xs text-indigo-200/75">نسبة الدقة</p>
                </div>
                <div className="quiz-glass rounded-2xl p-4 space-y-1">
                  <p className="text-2xl font-bold text-emerald-300 tabular-nums">
                    {progress.totalCorrect}
                  </p>
                  <p className="text-xs text-indigo-200/75">إجابات صحيحة</p>
                </div>
                <div className="quiz-glass rounded-2xl p-4 space-y-1">
                  <p className="text-2xl font-bold text-purple-300 tabular-nums">
                    {progress.dailyStreak}
                  </p>
                  <p className="text-xs text-indigo-200/75">سلسلة الأيام</p>
                </div>
              </div>

              <section className="quiz-glass rounded-3xl p-5 sm:p-6 space-y-4">
                <h3 className="quiz-display text-lg font-bold text-white">
                  أداؤك حسب التصنيف
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {manifest.categories.map((cat) => {
                    const st = progress.categoryStats[cat.id];
                    const pct =
                      st && st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : 0;
                    return (
                      <div key={cat.id} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-slate-100 truncate">{cat.nameAr}</span>
                          <span className="text-sky-300 tabular-nums shrink-0">
                            {st?.attempted > 0 ? `${pct}%` : 'لم يُختبر بعد'}
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden">
                          <div
                            className="h-full rounded-full quiz-progress-bar transition-transform duration-500 origin-right"
                            style={{transform: `scaleX(${pct / 100})`}}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {progress.history.length > 0 && (
                <section className="quiz-glass rounded-3xl p-5 sm:p-6 space-y-3">
                  <h3 className="quiz-display text-lg font-bold text-white">
                    سجل الجلسات الأخيرة
                  </h3>
                  <div className="divide-y divide-indigo-300/12">
                    {progress.history.slice(0, 12).map((run) => (
                      <div
                        key={run.id}
                        className="py-3 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="space-y-0.5 min-w-0">
                          <p className="font-semibold text-white truncate">
                            {run.mode === 'daily'
                              ? 'التحدي اليومي'
                              : run.mode === 'review_wrong'
                                ? 'مراجعة الأخطاء'
                                : run.categoryFilter === 'all'
                                  ? 'جميع التصنيفات'
                                  : categoryNameMap.get(run.categoryFilter) ?? run.categoryFilter}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {new Date(run.completedAt).toLocaleDateString('ar-EG')} · {run.durationSec} ثانية
                          </p>
                        </div>
                        <span className="font-semibold text-sky-300 tabular-nums shrink-0">
                          {run.accuracy}%
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {progress.totalQuizzes > 0 && (
                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={() => setProgress(createEmptyQuizProgress())}
                    className="quiz-btn-ghost min-h-[42px] px-5 rounded-2xl text-xs font-medium cursor-pointer quiz-focus-ring"
                  >
                    إعادة تعيين السجل المحلي
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'review' && (
            <section className="quiz-glass rounded-3xl p-7 sm:p-9 text-center space-y-4 animate-quiz-in">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/25 to-purple-500/25 border border-sky-400/30 text-sky-300 flex items-center justify-center mx-auto">
                <BookOpenCheck className="w-7 h-7" />
              </div>
              <h3 className="quiz-display text-2xl font-bold text-white">
                مراجعة الإجابات الخاطئة
              </h3>
              {progress.incorrectIds.length === 0 ? (
                <p className="text-sm text-indigo-100/75 max-w-md mx-auto leading-relaxed">
                  لا توجد إجابات خاطئة محفوظة حالياً. عند خطئك في أي تحدٍّ سيُحفظ هنا تلقائياً لتراجعه وتثبّت المعلومة.
                </p>
              ) : (
                <>
                  <p className="text-sm text-indigo-100/80 max-w-md mx-auto leading-relaxed">
                    لديك إجابات محفوظة تحتاج إلى مراجعة سريعة. عند إجابتها بشكل صحيح تُزال تلقائياً من هذه القائمة.
                  </p>
                  <button
                    type="button"
                    disabled={sessionLoading}
                    onClick={() => void startSession('review_wrong')}
                    className="quiz-btn-primary min-h-[48px] px-6 rounded-2xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer quiz-focus-ring"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>بدء جلسة المراجعة</span>
                  </button>
                </>
              )}
            </section>
          )}

          {activeTab === 'manage' && isOwner && (
            <div className="animate-quiz-in">
              <QuizBankManager
                manifest={manifest}
                overlay={overlay}
                onChangeOverlay={setOverlay}
                onRefreshBank={() => loadManifest(true)}
              />
            </div>
          )}
        </>
      )}

      <ShareCardModal
        payload={sharePayload}
        onClose={() => setSharePayload(null)}
        variant="quiz"
      />
    </div>
  );
}
