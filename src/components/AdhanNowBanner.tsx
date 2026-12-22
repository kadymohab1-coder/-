import {Play, Square, Volume2, X} from 'lucide-react';
import type {ActiveAdhanAlert} from '../hooks/useAdhanPlayer';

interface AdhanNowBannerProps {
  alert: ActiveAdhanAlert;
  isPlaying: boolean;
  isLoading: boolean;
  onReplay: () => void;
  onStop: () => void;
  onDismiss: () => void;
}

export function AdhanNowBanner({
  alert,
  isPlaying,
  isLoading,
  onReplay,
  onStop,
  onDismiss,
}: AdhanNowBannerProps) {
  return (
    <div
      role="alertdialog"
      aria-live="assertive"
      aria-label={alert.isPreview ? 'تجربة صوت المؤذن' : `حان موعد أذان ${alert.prayerLabel}`}
      className="fixed inset-x-3 top-16 sm:top-20 z-50 max-w-md mx-auto animate-page-enter"
    >
      <div className="rounded-2xl bg-gradient-to-br from-[#14234e] via-[#1c1a3a] to-[#0b1026] border border-gold-300/60 shadow-2xl p-4 text-cream-50">
        <div className="flex items-start gap-3">
          <span className="w-11 h-11 rounded-2xl bg-gold-400/20 border border-gold-300/50 flex items-center justify-center text-gold-300 shrink-0">
            <Volume2 className={`w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} />
          </span>

          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-gold-300">
              {alert.isPreview
                ? 'تجربة صوت المؤذن'
                : alert.cityLabel
                  ? `حان الآن موعد الصلاة · ${alert.cityLabel}`
                  : 'حان الآن موعد الصلاة'}
            </p>
            <h3 className="font-display text-xl font-bold text-white leading-tight mt-0.5">
              {alert.isPreview ? alert.muezzin.name : `أذان صلاة ${alert.prayerLabel}`}
            </h3>
            <p className="text-xs text-cream-200/80 mt-0.5 truncate">
              {alert.muezzin.name}
              {isLoading ? ' · جاري التشغيل...' : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="إغلاق"
            className="min-h-[36px] min-w-[36px] rounded-lg flex items-center justify-center text-cream-200/75 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {alert.error && (
          <p className="text-xs text-amber-200 mt-2.5 leading-relaxed">{alert.error}</p>
        )}

        {alert.needsUserTap && !isPlaying && (
          <p className="text-[11px] text-cream-200/85 mt-2 leading-relaxed">
            منع المتصفح التشغيل التلقائي للصوت — اضغط على «تشغيل الأذان» لسماعه الآن.
          </p>
        )}

        <div className="flex items-center gap-2 mt-3">
          {isPlaying ? (
            <button
              type="button"
              onClick={onStop}
              className="flex-1 min-h-[42px] px-4 rounded-xl bg-amber-400 text-[#1c1005] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>إيقاف الأذان</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onReplay}
              className="flex-1 min-h-[42px] px-4 rounded-xl bg-gold-400 text-[#1c1005] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>تشغيل الأذان</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
