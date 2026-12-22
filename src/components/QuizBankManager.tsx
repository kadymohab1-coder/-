import {useEffect, useMemo, useState} from 'react';
import {
  Download,
  Edit3,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  QuizBankManifest,
  QuizBankOverlay,
  QuizCategoryId,
  QuizDifficulty,
  QuizQuestion,
} from '../types/quiz';
import {
  fetchCategoryQuestions,
  mergeCategoryWithOverlay,
  normalizeQuestionText,
  QUIZ_DIFFICULTY_LABELS,
  validateQuizQuestion,
} from '../utils/quizBank';
import {QuizSelectSheet} from './QuizSelectSheet';

interface QuizBankManagerProps {
  manifest: QuizBankManifest;
  overlay: QuizBankOverlay;
  onChangeOverlay: (next: QuizBankOverlay) => void;
  onRefreshBank: () => Promise<void>;
}

const PAGE_SIZE = 15;

export function QuizBankManager({
  manifest,
  overlay,
  onChangeOverlay,
  onRefreshBank,
}: QuizBankManagerProps) {
  const [selectedCat, setSelectedCat] = useState<QuizCategoryId>(
    manifest.categories[0]?.id ?? 'quran'
  );
  const [baseQuestions, setBaseQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<QuizQuestion | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [importText, setImportText] = useState('');
  const [showImport, setShowImport] = useState(false);

  const loadCategory = async (catId: QuizCategoryId, force = false) => {
    const meta = manifest.categories.find((c) => c.id === catId);
    if (!meta) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const items = await fetchCategoryQuestions(meta, force);
      setBaseQuestions(items);
    } catch {
      setErrorMsg('تعذّر تحميل محتوى هذا التصنيف.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadCategory(selectedCat);
    setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCat]);

  const mergedQuestions = useMemo(
    () => mergeCategoryWithOverlay(selectedCat, baseQuestions, overlay),
    [selectedCat, baseQuestions, overlay]
  );

  const filtered = useMemo(() => {
    const q = normalizeQuestionText(search);
    if (!q) return mergedQuestions;
    return mergedQuestions.filter(
      (item) =>
        normalizeQuestionText(item.question).includes(q) ||
        normalizeQuestionText(item.reference).includes(q)
    );
  }, [mergedQuestions, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const startNewQuestion = () => {
    setErrorMsg(null);
    setStatusMsg(null);
    setIsNew(true);
    setEditing({
      id: `${selectedCat}_custom_${Date.now()}`,
      category: selectedCat,
      difficulty: 'medium',
      question: '',
      choices: ['', '', '', ''],
      correctIndex: 0,
      explanation: '',
      reference: '',
    });
  };

  const handleSaveEdit = () => {
    if (!editing) return;
    const cleaned: QuizQuestion = {
      ...editing,
      question: editing.question.trim(),
      choices: editing.choices.map((c) => c.trim()) as [string, string, string, string],
      explanation: editing.explanation.trim(),
      reference: editing.reference.trim(),
    };
    const check = validateQuizQuestion(cleaned);
    if (!check.valid) {
      setErrorMsg(check.error || 'البيانات غير مكتملة.');
      return;
    }

    const normNew = normalizeQuestionText(cleaned.question);
    const duplicate = mergedQuestions.some(
      (q) => q.id !== cleaned.id && normalizeQuestionText(q.question) === normNew
    );
    if (duplicate) {
      setErrorMsg('يوجد سؤال مطابق في هذا التصنيف بالفعل.');
      return;
    }

    if (isNew) {
      onChangeOverlay({
        ...overlay,
        added: [cleaned, ...overlay.added],
      });
      setStatusMsg('تمت الإضافة وحفظ التعديل محلياً.');
    } else {
      onChangeOverlay({
        ...overlay,
        edited: {...overlay.edited, [cleaned.id]: cleaned},
      });
      setStatusMsg('تم تحديث السؤال بنجاح.');
    }
    setErrorMsg(null);
    setEditing(null);
  };

  const handleDelete = (id: string) => {
    onChangeOverlay({
      ...overlay,
      deletedIds: overlay.deletedIds.includes(id)
        ? overlay.deletedIds
        : [...overlay.deletedIds, id],
      added: overlay.added.filter((q) => q.id !== id),
    });
    setStatusMsg('تم الحذف من القائمة النشطة.');
  };

  const handleExportCategory = () => {
    const blob = new Blob([JSON.stringify(mergedQuestions, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedCat}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(`تم تصدير ملف ${selectedCat}.json بنجاح.`);
  };

  const handleImportJson = () => {
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const parsed = JSON.parse(importText) as unknown;
      if (!Array.isArray(parsed)) {
        setErrorMsg('يجب أن يكون المحتوى مصفوفة JSON.');
        return;
      }
      const existingNorms = new Set(mergedQuestions.map((q) => normalizeQuestionText(q.question)));
      const validNew: QuizQuestion[] = [];
      let skipped = 0;

      for (let i = 0; i < parsed.length; i += 1) {
        const raw = parsed[i] as Partial<QuizQuestion>;
        const candidate: QuizQuestion = {
          id:
            raw.id && typeof raw.id === 'string' ? raw.id : `${selectedCat}_imp_${Date.now()}_${i}`,
          category: raw.category ?? selectedCat,
          difficulty: (raw.difficulty ?? 'medium') as QuizDifficulty,
          question: String(raw.question ?? '').trim(),
          choices: Array.isArray(raw.choices)
            ? (raw.choices.map((c) => String(c ?? '').trim()) as [string, string, string, string])
            : ['', '', '', ''],
          correctIndex: (raw.correctIndex ?? 0) as 0 | 1 | 2 | 3,
          explanation: String(raw.explanation ?? '').trim(),
          reference: String(raw.reference ?? '').trim(),
        };
        const check = validateQuizQuestion(candidate);
        const norm = normalizeQuestionText(candidate.question);
        if (!check.valid || existingNorms.has(norm)) {
          skipped += 1;
          continue;
        }
        existingNorms.add(norm);
        validNew.push(candidate);
      }

      if (validNew.length === 0) {
        setErrorMsg('لم يتم العثور على عناصر جديدة صالحة للاستيراد.');
        return;
      }

      onChangeOverlay({
        ...overlay,
        added: [...validNew, ...overlay.added],
      });
      setStatusMsg(`تم الاستيراد بنجاح (تم تخطي ${skipped} مكرر أو غير صالح).`);
      setImportText('');
      setShowImport(false);
    } catch {
      setErrorMsg('صيغة JSON غير صالحة. تأكد من سلامة الأقواس والفواصل.');
    }
  };

  const handleRefreshFromServer = async () => {
    setRefreshing(true);
    setStatusMsg(null);
    try {
      await onRefreshBank();
      await loadCategory(selectedCat, true);
      setStatusMsg('تم تحديث المحتوى من الخادم دون إعادة بناء الموقع.');
    } catch {
      setErrorMsg('تعذّر التحديث حالياً.');
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="quiz-glass rounded-3xl p-5 space-y-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="space-y-1">
            <h3 className="quiz-display text-lg font-bold text-white">
              إدارة المحتوى (خاص بالمالك)
            </h3>
            <p className="text-xs text-slate-300/80">
              إضافة وتعديل وحذف العناصر أو استيراد وتصدير ملفات JSON وتحديثها مباشرة من الخادم.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleRefreshFromServer}
              disabled={refreshing}
              className="quiz-btn-ghost min-h-[40px] px-3.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer quiz-focus-ring"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-sky-300 ${refreshing ? 'animate-spin' : ''}`} />
              <span>تحديث من الخادم</span>
            </button>
            <button
              type="button"
              onClick={handleExportCategory}
              className="quiz-btn-ghost min-h-[40px] px-3.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer quiz-focus-ring"
            >
              <Download className="w-3.5 h-3.5 text-purple-300" />
              <span>تصدير JSON</span>
            </button>
            <button
              type="button"
              onClick={() => setShowImport((v) => !v)}
              className="quiz-btn-ghost min-h-[40px] px-3.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer quiz-focus-ring"
            >
              <Upload className="w-3.5 h-3.5 text-sky-300" />
              <span>استيراد دفعة</span>
            </button>
            <button
              type="button"
              onClick={startNewQuestion}
              className="quiz-btn-primary min-h-[40px] px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer quiz-focus-ring"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>إضافة جديدة</span>
            </button>
          </div>
        </div>

        {(overlay.added.length > 0 ||
          Object.keys(overlay.edited).length > 0 ||
          overlay.deletedIds.length > 0) && (
          <p className="text-[11px] text-sky-300 font-medium">
            توجد تعديلات محلية نشطة · يمكنك تصدير ملف JSON لتثبيتها على الخادم.
          </p>
        )}

        {statusMsg && (
          <p className="text-xs font-medium text-emerald-200 bg-emerald-500/15 border border-emerald-400/30 rounded-2xl px-3.5 py-2.5">
            {statusMsg}
          </p>
        )}
        {errorMsg && (
          <p className="text-xs font-medium text-rose-200 bg-rose-500/15 border border-rose-400/30 rounded-2xl px-3.5 py-2.5">
            {errorMsg}
          </p>
        )}

        {showImport && (
          <div className="space-y-2.5 pt-3 border-t border-indigo-300/15">
            <label htmlFor="quiz-import-json" className="block text-xs font-medium text-indigo-200">
              الصق مصفوفة JSON للاستيراد والتحقق التلقائي:
            </label>
            <textarea
              id="quiz-import-json"
              rows={5}
              dir="ltr"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder='[{"category":"quran","difficulty":"easy","question":"...","choices":["...","...","...","..."],"correctIndex":0,"explanation":"...","reference":"..."}]'
              className="w-full p-3 rounded-2xl quiz-glass-soft text-xs font-mono text-slate-100 placeholder:text-slate-500 quiz-focus-ring"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleImportJson}
                className="quiz-btn-primary min-h-[42px] px-4 rounded-xl text-xs font-semibold cursor-pointer quiz-focus-ring"
              >
                استيراد والتحقق
              </button>
              <button
                type="button"
                onClick={() => setShowImport(false)}
                className="quiz-btn-ghost min-h-[42px] px-4 rounded-xl text-xs font-medium cursor-pointer quiz-focus-ring"
              >
                إلغاء
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <QuizSelectSheet
            ariaLabel="اختيار التصنيف للإدارة"
            sheetTitle="اختر التصنيف"
            minHeightClass="min-h-[46px]"
            value={selectedCat}
            options={manifest.categories.map((c) => ({
              value: c.id,
              label: c.nameAr,
            }))}
            onChange={setSelectedCat}
          />

          <div className="relative">
            <Search className="w-4 h-4 text-sky-300/80 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="بحث في النص أو المرجع..."
              className="w-full min-h-[46px] pr-10 pl-3.5 rounded-2xl quiz-glass-soft text-sm text-white placeholder:text-slate-400 quiz-focus-ring"
            />
          </div>
        </div>
      </div>

      {/* Editor Card */}
      {editing && (
        <div className="quiz-glass rounded-3xl p-5 space-y-3.5 border-sky-400/40 animate-quiz-in">
          <div className="flex items-center justify-between">
            <h4 className="quiz-display text-lg font-bold text-white">
              {isNew ? 'إضافة جديدة' : 'تعديل المحتوى'}
            </h4>
            <button
              type="button"
              onClick={() => setEditing(null)}
              aria-label="إغلاق المحرر"
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl quiz-btn-ghost cursor-pointer quiz-focus-ring"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <QuizSelectSheet
              ariaLabel="التصنيف"
              sheetTitle="اختر التصنيف"
              minHeightClass="min-h-[44px]"
              value={editing.category}
              options={manifest.categories.map((c) => ({
                value: c.id,
                label: c.nameAr,
              }))}
              onChange={(nextCat) => setEditing({...editing, category: nextCat})}
            />

            <QuizSelectSheet
              ariaLabel="مستوى الصعوبة"
              sheetTitle="اختر المستوى"
              minHeightClass="min-h-[44px]"
              value={editing.difficulty}
              options={[
                {value: 'easy', label: 'سهل'},
                {value: 'medium', label: 'متوسط'},
                {value: 'hard', label: 'صعب'},
              ]}
              onChange={(nextDiff) => setEditing({...editing, difficulty: nextDiff})}
            />
          </div>

          <textarea
            rows={2}
            value={editing.question}
            onChange={(e) => setEditing({...editing, question: e.target.value})}
            placeholder="نص السؤال..."
            className="w-full p-3 rounded-2xl quiz-glass-soft text-sm text-white placeholder:text-slate-400 quiz-focus-ring"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="correct-choice"
                  checked={editing.correctIndex === idx}
                  onChange={() => setEditing({...editing, correctIndex: idx as 0 | 1 | 2 | 3})}
                  aria-label={`الإجابة الصحيحة هي الخيار ${idx + 1}`}
                  className="accent-sky-400 shrink-0 w-4 h-4"
                />
                <input
                  type="text"
                  value={editing.choices[idx]}
                  onChange={(e) => {
                    const nextChoices = [...editing.choices] as [string, string, string, string];
                    nextChoices[idx] = e.target.value;
                    setEditing({...editing, choices: nextChoices});
                  }}
                  placeholder={`الخيار ${idx + 1}`}
                  className="flex-1 min-h-[42px] px-3 rounded-xl quiz-glass-soft text-sm text-white placeholder:text-slate-400 quiz-focus-ring"
                />
              </div>
            ))}
          </div>

          <textarea
            rows={2}
            value={editing.explanation}
            onChange={(e) => setEditing({...editing, explanation: e.target.value})}
            placeholder="شرح مختصر للإجابة الصحيحة..."
            className="w-full p-3 rounded-2xl quiz-glass-soft text-sm text-white placeholder:text-slate-400 quiz-focus-ring"
          />

          <input
            type="text"
            value={editing.reference}
            onChange={(e) => setEditing({...editing, reference: e.target.value})}
            placeholder="المرجع الموثوق (مثال: صحيح البخاري / سورة البقرة: 255)"
            className="w-full min-h-[44px] px-3 rounded-xl quiz-glass-soft text-sm text-white placeholder:text-slate-400 quiz-focus-ring"
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveEdit}
              className="quiz-btn-primary min-h-[44px] px-5 rounded-xl text-xs font-semibold cursor-pointer quiz-focus-ring"
            >
              حفظ
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="quiz-btn-ghost min-h-[44px] px-4 rounded-xl text-xs font-medium cursor-pointer quiz-focus-ring"
            >
              إلغاء
            </button>
          </div>
        </div>
      )}

      {/* Paginated List */}
      {loading ? (
        <div className="quiz-glass rounded-3xl p-8 text-center space-y-2.5">
          <div className="w-8 h-8 rounded-full border-2 border-indigo-400/30 border-t-sky-400 animate-spin mx-auto" />
          <p className="text-xs text-indigo-100/75">جاري التحميل...</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {pageItems.map((q) => (
            <div key={q.id} className="quiz-glass rounded-2xl p-4 space-y-1.5">
              <div className="flex items-start justify-between gap-2.5">
                <p className="text-sm font-semibold text-white leading-relaxed">{q.question}</p>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNew(false);
                      setEditing({
                        ...q,
                        choices: [...q.choices] as [string, string, string, string],
                      });
                    }}
                    aria-label="تعديل"
                    className="min-h-[36px] min-w-[36px] rounded-xl quiz-btn-ghost flex items-center justify-center text-sky-300 cursor-pointer quiz-focus-ring"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(q.id)}
                    aria-label="حذف"
                    className="min-h-[36px] min-w-[36px] rounded-xl quiz-btn-ghost flex items-center justify-center text-rose-300 cursor-pointer quiz-focus-ring"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-300/85">
                الإجابة: <strong className="text-emerald-300">{q.choices[q.correctIndex]}</strong>
                <span className="mx-1.5 text-indigo-400/50">·</span>
                <span>{QUIZ_DIFFICULTY_LABELS[q.difficulty]}</span>
                <span className="mx-1.5 text-indigo-400/50">·</span>
                <span className="text-sky-200/85">{q.reference}</span>
              </p>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="quiz-glass rounded-2xl p-6 text-center text-sm text-slate-300/80">
              لا توجد نتائج مطابقة لبحثك.
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="quiz-btn-ghost min-h-[40px] px-4 rounded-xl text-xs font-medium disabled:opacity-40 cursor-pointer quiz-focus-ring"
              >
                السابق
              </button>
              <span className="text-xs font-medium text-sky-300 tabular-nums">
                صفحة {safePage} من {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="quiz-btn-ghost min-h-[40px] px-4 rounded-xl text-xs font-medium disabled:opacity-40 cursor-pointer quiz-focus-ring"
              >
                التالي
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
