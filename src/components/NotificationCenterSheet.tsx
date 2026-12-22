import {Bell, CheckCheck, ChevronLeft, Trash2, X} from 'lucide-react';
import type {AppNotificationItem, PageId} from '../types';
import {formatRelativeArabicTime} from '../utils/activityTracker';
import {HeritageEmptyState} from './HeritageFeedback';
import {CornerFiligree} from './HeritageOrnaments';

interface NotificationCenterSheetProps {
  open: boolean;
  notifications: AppNotificationItem[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onDismiss: (id: string) => void;
  onClearAll: () => void;
  onNavigate: (page: PageId) => void;
}

const CATEGORY_LABELS: Record<AppNotificationItem['category'], string> = {
  progress: 'تقدّم وإنجاز',
  khatma: 'الختمة',
  azkar: 'الأذكار',
  task: 'المهام',
  system: 'إشعار عام',
};

export function NotificationCenterSheet({
  open,
  notifications,
  onClose,
  onMarkAllRead,
  onDismiss,
  onClearAll,
  onNavigate,
}: NotificationCenterSheetProps) {
  if (!open) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="مركز الإشعارات"
    >
      <button
        type="button"
        aria-label="إغلاق مركز الإشعارات"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs cursor-pointer"
      />

      <section className="relative z-10 w-full sm:max-w-md max-h-[82dvh] rounded-t-3xl sm:rounded-3xl bg-cream-100 dark:bg-burgundy-900 border border-gold-600/35 dark:border-gold-400/40 shadow-2xl flex flex-col overflow-hidden islamic-lattice-bg">
        {/* Grab handle on mobile */}
        <div className="sm:hidden flex justify-center pt-2.5">
          <span className="w-10 h-1 rounded-full bg-gold-600/35 dark:bg-gold-400/40" />
        </div>

        <header className="relative px-5 pt-4 pb-3.5 border-b border-gold-600/20 dark:border-gold-400/20 flex items-center justify-between gap-2">
          <CornerFiligree className="w-5 h-5 text-gold-500/50 dark:text-gold-300/55 absolute top-2 right-2 pointer-events-none" />
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-gold-500/15 dark:bg-gold-400/15 border border-gold-500/40 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0">
              <Bell className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50 leading-tight">
                مركز الإشعارات
              </h2>
              <p className="text-[11px] text-brown-700 dark:text-cream-200/75 tabular-nums">
                {unreadCount > 0 ? `${unreadCount} غير مقروءة` : 'لا توجد إشعارات غير مقروءة'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-burgundy-900 dark:text-cream-100 hover:bg-burgundy-800/10 dark:hover:bg-burgundy-800/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {notifications.length > 0 && (
          <div className="px-4 py-2 border-b border-gold-600/15 dark:border-gold-400/15 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              disabled={unreadCount === 0}
              className="min-h-[38px] px-2.5 rounded-lg text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
            >
              <CheckCheck className="w-4 h-4" />
              <span>تحديد الكل كمقروء</span>
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="min-h-[38px] px-2.5 rounded-lg text-xs font-semibold text-brown-700 dark:text-cream-200/75 hover:text-burgundy-800 dark:hover:text-gold-300 inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>مسح السجل</span>
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 pb-safe">
          {notifications.length === 0 ? (
            <HeritageEmptyState
              icon={Bell}
              title="مركز الإشعارات هادئ الآن"
              description="ستظهر هنا تنبيهات تقدّمك الحقيقي عند إتمام الأجزاء أو الأذكار أو المهام اليومية."
            />
          ) : (
            notifications.map((n) => (
              <article
                key={n.id}
                className={`heritage-card rounded-2xl p-3.5 space-y-1.5 transition-colors ${
                  n.read ? 'opacity-80' : 'border-gold-500/55 dark:border-gold-400/55'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-gold-700 dark:text-gold-300 tabular-nums">
                      {CATEGORY_LABELS[n.category]} · {formatRelativeArabicTime(n.createdAt)}
                      {!n.read && ' · جديد'}
                    </p>
                    <h3 className="text-sm font-bold text-burgundy-900 dark:text-cream-50 leading-snug mt-0.5">
                      {n.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDismiss(n.id)}
                    aria-label="حذف الإشعار"
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-brown-700/65 dark:text-cream-200/55 hover:text-burgundy-800 dark:hover:text-gold-300 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-brown-700 dark:text-cream-200/80 leading-relaxed">
                  {n.body}
                </p>

                {n.targetPage && (
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(n.targetPage!);
                      onClose();
                    }}
                    className="pt-1 text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-0.5 cursor-pointer"
                  >
                    <span>الانتقال للقسم</span>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                )}
              </article>
            ))
          )}
        </div>

        <footer className="px-4 py-3 border-t border-gold-600/20 dark:border-gold-400/20 pb-safe">
          <button
            type="button"
            onClick={() => {
              onNavigate('notifications');
              onClose();
            }}
            className="heritage-btn-primary w-full min-h-[44px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span>إدارة التذكيرات والجدول</span>
          </button>
        </footer>
      </section>
    </div>
  );
}
