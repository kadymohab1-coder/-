import {useEffect, useState} from 'react';
import {Check, Copy, Download, Share2, X} from 'lucide-react';
import {renderShareCardBlob} from '../utils/shareCard';
import type {ShareCardPayload} from '../utils/shareCard';

interface ShareCardModalProps {
  payload: ShareCardPayload | null;
  onClose: () => void;
  variant?: 'default' | 'quiz';
}

export function ShareCardModal({payload, onClose, variant = 'default'}: ShareCardModalProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!payload) {
      setPreviewUrl(null);
      setBlob(null);
      setStatus(null);
      return;
    }

    let cancelled = false;
    let objectUrl: string | null = null;
    setLoading(true);
    setStatus(null);

    renderShareCardBlob(payload)
      .then((rendered) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(rendered);
        setBlob(rendered);
        setPreviewUrl(objectUrl);
      })
      .catch(() => {
        if (!cancelled) setStatus('تعذّر تجهيز البطاقة حالياً.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKeyDown);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [payload, onClose]);

  if (!payload) return null;

  const isQuiz = variant === 'quiz';

  const handleDownload = () => {
    if (!previewUrl) return;
    const a = document.createElement('a');
    a.href = previewUrl;
    a.download = `noor-ramadan-${payload.theme}-${Date.now()}.png`;
    a.click();
    setStatus('تم تحميل البطاقة جاهزة للنشر.');
  };

  const handleShare = async () => {
    if (!blob) return;
    const file = new File([blob], `noor-ramadan-${payload.theme}.png`, {type: 'image/png'});
    const text = `${payload.kicker}\n${payload.body}${payload.source ? `\n— ${payload.source}` : ''}\nنور رمضان`;

    if (navigator.share) {
      try {
        if (navigator.canShare && navigator.canShare({files: [file]})) {
          await navigator.share({files: [file], title: 'نور رمضان', text});
          return;
        }
        await navigator.share({title: 'نور رمضان', text});
        return;
      } catch {
        // User cancelled or share unsupported — fall through gently
      }
    }

    handleDownload();
  };

  const handleCopyText = async () => {
    const text = `${payload.body}${payload.source ? `\n— ${payload.source}` : ''}\nنور رمضان | noor-ramadan.ai.studio`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setStatus('تم نسخ النص إلى الحافظة.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus('تعذّر نسخ النص تلقائياً.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="مشاركة بطاقة مصممة"
    >
      <button
        type="button"
        aria-label="إغلاق"
        onClick={onClose}
        className={`fixed inset-0 backdrop-blur-sm cursor-pointer ${
          isQuiz ? 'bg-[#02040e]/82' : 'bg-black/75'
        }`}
      />

      <div
        className={`relative z-10 w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-3xl p-4 sm:p-5 space-y-4 shadow-2xl ${
          isQuiz
            ? 'quiz-universe bg-[#0b1128] border border-indigo-300/25 shadow-blue-950/70 animate-quiz-in'
            : 'heritage-card-elevated animate-page-enter'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <h3
            className={
              isQuiz
                ? 'quiz-display text-xl font-bold text-white'
                : 'font-display text-xl font-bold text-burgundy-900 dark:text-cream-50'
            }
          >
            مشاركة البطاقة كصورة
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className={`min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center cursor-pointer ${
              isQuiz
                ? 'quiz-glass-soft text-indigo-100 hover:text-white'
                : 'heritage-card-soft text-burgundy-900 dark:text-cream-100'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          className={`relative aspect-square w-full rounded-2xl overflow-hidden flex items-center justify-center border ${
            isQuiz
              ? 'bg-[#050816] border-indigo-300/25'
              : 'bg-black/30 border-gold-400/25'
          }`}
        >
          {loading ? (
            <div
              className={`w-9 h-9 rounded-full border-2 animate-spin ${
                isQuiz
                  ? 'border-indigo-400/30 border-t-sky-400'
                  : 'border-gold-400/30 border-t-gold-300'
              }`}
            />
          ) : previewUrl ? (
            <img
              src={previewUrl}
              alt="معاينة بطاقة المشاركة المصممة"
              className="w-full h-full object-contain"
            />
          ) : (
            <p className="text-xs text-cream-200/80">تعذّر عرض المعاينة</p>
          )}
        </div>

        {status && (
          <p
            className={`text-xs font-semibold text-center ${
              isQuiz ? 'text-sky-300' : 'text-gold-700 dark:text-gold-300'
            }`}
          >
            {status}
          </p>
        )}

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            disabled={!blob}
            onClick={() => void handleShare()}
            className={`min-h-[46px] px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 ${
              isQuiz ? 'quiz-btn-primary' : 'heritage-btn-gold'
            }`}
          >
            <Share2 className="w-4 h-4 shrink-0" />
            <span>مشاركة</span>
          </button>
          <button
            type="button"
            disabled={!previewUrl}
            onClick={handleDownload}
            className={`min-h-[46px] px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 ${
              isQuiz ? 'quiz-btn-ghost' : 'heritage-btn-primary'
            }`}
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>تحميل</span>
          </button>
          <button
            type="button"
            onClick={() => void handleCopyText()}
            className={`min-h-[46px] px-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
              isQuiz ? 'quiz-btn-ghost' : 'heritage-btn-secondary'
            }`}
          >
            {copied ? <Check className="w-4 h-4 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
            <span>{copied ? 'نُسخ' : 'نسخ'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
