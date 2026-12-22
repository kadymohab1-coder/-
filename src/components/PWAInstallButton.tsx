import {useState} from 'react';
import {Download, Share2, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export function PWAInstallButton({compact = false}: PWAInstallButtonProps) {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`${
          compact ? 'w-full min-h-[44px]' : 'w-full min-h-[48px]'
        } heritage-btn-gold px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer`}
      >
        <Download className="w-4 h-4" />
        <span>تثبيت تطبيق نور رمضان</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={`${
          compact ? 'w-full min-h-[44px]' : 'w-full min-h-[48px]'
        } heritage-btn-secondary px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer`}
      >
        {isIOS ? <Share2 className="w-4 h-4 text-gold-600 dark:text-gold-400" /> : <Download className="w-4 h-4 text-gold-600 dark:text-gold-400" />}
        <span>{isIOS ? 'تثبيت على آيفون / آيباد' : 'تثبيت كتطبيق على هاتفك'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="تثبيت التطبيق"
        >
          <div className="w-full max-w-sm rounded-3xl heritage-card p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50">
                تثبيت نور رمضان
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="إغلاق"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-burgundy-900 dark:text-cream-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <p className="text-sm text-brown-700 dark:text-cream-200/90 leading-relaxed">
                1. اضغط على زر <strong>المشاركة (Share)</strong> في شريط متصفح Safari.<br />
                2. اختر <strong>إضافة إلى الشاشة الرئيسية</strong> ثم اضغط <strong>إضافة</strong>.
              </p>
            ) : (
              <p className="text-sm text-brown-700 dark:text-cream-200/90 leading-relaxed">
                1. افتح قائمة المتصفح (النقاط الثلاث أعلى الشاشة في Chrome).<br />
                2. اختر <strong>تثبيت التطبيق</strong> أو <strong>إضافة إلى الشاشة الرئيسية</strong>.
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="heritage-btn-primary w-full min-h-[44px] rounded-xl text-xs font-bold cursor-pointer"
            >
              فهمت
            </button>
          </div>
        </div>
      )}
    </>
  );
}
