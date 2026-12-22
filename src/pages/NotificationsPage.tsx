import {useState} from 'react';
import type {FormEvent} from 'react';
import {
  Bell,
  BellOff,
  BellRing,
  CheckCheck,
  Clock,
  Plus,
  Send,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {AdhanSettingsCard} from '../components/AdhanSettingsCard';
import {HeritageEmptyState, HeritageSectionBanner} from '../components/HeritageFeedback';
import type {AdhanSettings} from '../utils/adhan';
import type {
  AppNotificationItem,
  NotificationSettings,
  PageId,
  PrayerScheduleData,
  ReminderId,
} from '../types';
import {formatRelativeArabicTime} from '../utils/activityTracker';
import {
  BUILTIN_REMINDERS,
  getNotificationPermission,
  requestNotificationPermission,
  showLocalNotification,
} from '../utils/notifications';
import type {BrowserPermissionState} from '../utils/notifications';

interface NotificationsPageProps {
  settings: NotificationSettings;
  notifications: AppNotificationItem[];
  prayerData: PrayerScheduleData | null;
  adhanSettings: AdhanSettings;
  adhanIsPlaying: boolean;
  adhanIsLoading: boolean;
  adhanIsCached: boolean;
  adhanIsCaching: boolean;
  onUpdateAdhanSettings: (patch: Partial<AdhanSettings>) => void;
  onPreviewAdhan: () => void;
  onStopAdhan: () => void;
  onCacheAdhan: () => Promise<boolean>;
  onChangeSettings: (next: NotificationSettings) => void;
  onRecordTestNotification: (title: string, body: string) => void;
  onMarkAllRead: () => void;
  onDismissNotification: (id: string) => void;
  onClearHistory: () => void;
  onNavigate: (page: PageId) => void;
}

const OFFSET_OPTIONS: Record<'prayer' | 'suhoor' | 'iftar', number[]> = {
  prayer: [0, 5, 10, 15],
  suhoor: [30, 45, 60, 90],
  iftar: [0, 5, 10, 15, 30],
};

export function NotificationsPage({
  settings,
  notifications,
  prayerData,
  adhanSettings,
  adhanIsPlaying,
  adhanIsLoading,
  adhanIsCached,
  adhanIsCaching,
  onUpdateAdhanSettings,
  onPreviewAdhan,
  onStopAdhan,
  onCacheAdhan,
  onChangeSettings,
  onRecordTestNotification,
  onMarkAllRead,
  onDismissNotification,
  onClearHistory,
  onNavigate,
}: NotificationsPageProps) {
  const [activeTab, setActiveTab] = useState<'reminders' | 'custom' | 'history'>('reminders');
  const [permission, setPermission] = useState<BrowserPermissionState>(() =>
    getNotificationPermission()
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Custom reminder form
  const [customTitle, setCustomTitle] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [customTime, setCustomTime] = useState('21:00');

  const enabledCount =
    Object.values(settings.reminders).filter((r) => r.enabled).length +
    settings.customReminders.filter((c) => c.enabled).length;

  const handleRequestPermission = async () => {
    const res = await requestNotificationPermission();
    setPermission(res);
    if (res === 'granted') {
      setStatusMessage('تم تفعيل إذن الإشعارات بنجاح. يمكنك الآن تشغيل التذكيرات التي تناسبك.');
    } else if (res === 'denied') {
      setStatusMessage(
        'تم رفض إذن الإشعارات في المتصفح. ستظل التذكيرات تُحفظ داخل مركز الإشعارات في التطبيق.'
      );
    } else if (res === 'unsupported') {
      setStatusMessage(
        'هذا المتصفح لا يدعم إشعارات النظام، لكن التذكيرات ستظهر داخل مركز الإشعارات في التطبيق.'
      );
    }
  };

  const handleTestNotification = async () => {
    const title = 'تجربة إشعار — نور رمضان';
    const body = 'تم تفعيل الإشعارات بنجاح، وستصلك تذكيراتك المختارة في أوقاتها.';
    const sent = await showLocalNotification({
      title,
      body,
      tag: `noor-test-${Date.now()}`,
    });
    onRecordTestNotification(title, body);
    setStatusMessage(
      sent
        ? 'تم إرسال إشعار تجريبي إلى جهازك وإضافته للسجل.'
        : 'تم تسجيل الإشعار التجريبي داخل مركز الإشعارات في التطبيق.'
    );
  };

  const updateReminder = (
    id: ReminderId,
    patch: Partial<NotificationSettings['reminders'][ReminderId]>
  ) => {
    onChangeSettings({
      ...settings,
      reminders: {
        ...settings.reminders,
        [id]: {...settings.reminders[id], ...patch},
      },
    });
  };

  const handleAddCustom = (e: FormEvent) => {
    e.preventDefault();
    const title = customTitle.trim();
    if (!title) return;
    onChangeSettings({
      ...settings,
      customReminders: [
        {
          id: `cust-${Date.now()}`,
          title,
          note: customNote.trim(),
          time: customTime,
          enabled: true,
        },
        ...settings.customReminders,
      ],
    });
    setCustomTitle('');
    setCustomNote('');
    setCustomTime('21:00');
  };

  const toggleCustom = (id: string) => {
    onChangeSettings({
      ...settings,
      customReminders: settings.customReminders.map((c) =>
        c.id === id ? {...c, enabled: !c.enabled} : c
      ),
    });
  };

  const deleteCustom = (id: string) => {
    onChangeSettings({
      ...settings,
      customReminders: settings.customReminders.filter((c) => c.id !== id),
    });
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-5 pb-6">
      <HeritageSectionBanner
        variant="minimal"
        title="مركز الإشعارات والتذكيرات"
        subtitle="إدارة تذكيرات الصلاة والقرآن والأذكار والسحور والإفطار والمواعيد المخصصة"
        meta={`مفعّلة الآن: ${enabledCount} · السجل: ${notifications.length}`}
        themeClass="section-banner-prayer"
        icon={BellRing}
      />

      {/* Permission Control Banner */}
      <section className="heritage-card-elevated rounded-2xl p-4 sm:p-5 space-y-3 islamic-lattice-bg">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl bg-gold-500/15 dark:bg-gold-400/15 border border-gold-500/45 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0">
            {permission === 'granted' ? (
              <BellRing className="w-5 h-5" />
            ) : permission === 'denied' ? (
              <BellOff className="w-5 h-5" />
            ) : (
              <ShieldAlert className="w-5 h-5" />
            )}
          </span>
          <div className="min-w-0 space-y-1">
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              {permission === 'granted'
                ? 'إشعارات المتصفح مفعّلة'
                : permission === 'denied'
                  ? 'إذن الإشعارات مرفوض'
                  : permission === 'unsupported'
                    ? 'إشعارات المتصفح غير مدعومة'
                    : 'تفعيل إذن الإشعارات'}
            </h2>
            <p className="text-xs text-brown-700 dark:text-cream-200/80 leading-relaxed">
              {permission === 'granted'
                ? 'يعمل على متصفحك ويدعم إشعارات Android Chrome أثناء فتح التطبيق أو تثبيته كتطبيق.'
                : permission === 'denied'
                  ? 'يمكنك السماح بالإشعارات من إعدادات المتصفح في أي وقت. ستستمر التذكيرات في الظهور داخل السجل هنا.'
                  : permission === 'unsupported'
                    ? 'متصفحك الحالي لا يدعم إشعارات النظام؛ ستظل التذكيرات متاحة داخل مركز الإشعارات.'
                    : 'نستأذنك قبل إرسال أي إشعار. يمكنك تفعيل أو إيقاف كل تذكير على حدة دون تكرار مزعج.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {permission === 'default' && (
            <button
              type="button"
              onClick={handleRequestPermission}
              className="heritage-btn-gold min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span>السماح بالإشعارات</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleTestNotification}
            className="heritage-btn-secondary min-h-[42px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4 text-gold-600 dark:text-gold-400" />
            <span>اختبار إشعار</span>
          </button>
        </div>

        {statusMessage && (
          <p className="text-xs font-semibold text-gold-700 dark:text-gold-300 leading-relaxed">
            {statusMessage}
          </p>
        )}
      </section>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1.5">
        {[
          {id: 'reminders' as const, label: 'التذكيرات'},
          {id: 'custom' as const, label: `مخصصة (${settings.customReminders.length})`},
          {id: 'history' as const, label: `السجل (${notifications.length})`},
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[42px] px-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
              activeTab === tab.id
                ? 'heritage-tab-active'
                : 'heritage-card-soft text-burgundy-900 dark:text-cream-200 border-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Built-in Reminders */}
      {activeTab === 'reminders' && (
        <div className="space-y-3">
          <AdhanSettingsCard
            settings={adhanSettings}
            prayerData={prayerData}
            prayerReminderEnabled={settings.reminders.prayer.enabled}
            prayerOffsetMinutes={settings.reminders.prayer.offsetMinutes}
            isPlaying={adhanIsPlaying}
            isLoading={adhanIsLoading}
            isCurrentCached={adhanIsCached}
            isCaching={adhanIsCaching}
            onUpdateSettings={onUpdateAdhanSettings}
            onEnsureExactPrayerReminder={() =>
              updateReminder('prayer', {enabled: true, offsetMinutes: 0})
            }
            onPreview={onPreviewAdhan}
            onStop={onStopAdhan}
            onCacheOffline={onCacheAdhan}
          />
          {BUILTIN_REMINDERS.map((meta) => {
            const cfg = settings.reminders[meta.id];
            const isPrayerOffset = meta.mode === 'prayer_offset';
            const offsets =
              meta.id === 'prayer' || meta.id === 'suhoor' || meta.id === 'iftar'
                ? OFFSET_OPTIONS[meta.id]
                : [];

            return (
              <section
                key={meta.id}
                className={`heritage-card rounded-2xl p-4 space-y-3 transition-colors ${
                  cfg.enabled ? 'border-gold-500/55 dark:border-gold-400/50' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50 leading-tight">
                      {meta.label}
                    </h3>
                    <p className="text-xs text-brown-700 dark:text-cream-200/75 mt-0.5 leading-relaxed">
                      {meta.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={cfg.enabled}
                    aria-label={meta.label}
                    onClick={() => updateReminder(meta.id, {enabled: !cfg.enabled})}
                    className={`min-h-[44px] min-w-[64px] px-2 rounded-xl text-xs font-bold border transition-colors shrink-0 cursor-pointer ${
                      cfg.enabled
                        ? 'heritage-tab-active'
                        : 'heritage-card-soft text-brown-700 dark:text-cream-200/75'
                    }`}
                  >
                    {cfg.enabled ? 'مفعّل' : 'متوقف'}
                  </button>
                </div>

                {isPrayerOffset ? (
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-gold-600/15 dark:border-gold-400/15">
                    <span className="text-xs font-semibold text-gold-700 dark:text-gold-300 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{meta.offsetLabel}</span>
                    </span>
                    <select
                      aria-label={meta.offsetLabel}
                      value={cfg.offsetMinutes}
                      onChange={(e) =>
                        updateReminder(meta.id, {offsetMinutes: Number(e.target.value)})
                      }
                      className="min-h-[40px] px-3 rounded-xl heritage-card-soft text-xs font-bold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer"
                    >
                      {offsets.map((min) => (
                        <option key={min} value={min}>
                          {min === 0 ? 'عند الأذان مباشرة' : `قبل ${min} دقيقة`}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-gold-600/15 dark:border-gold-400/15">
                    <span className="text-xs font-semibold text-gold-700 dark:text-gold-300 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>وقت التذكير اليومي</span>
                    </span>
                    <input
                      type="time"
                      value={cfg.time}
                      onChange={(e) => updateReminder(meta.id, {time: e.target.value})}
                      aria-label={`وقت ${meta.label}`}
                      className="min-h-[40px] px-3 rounded-xl heritage-card-soft text-xs font-bold text-burgundy-900 dark:text-cream-100 tabular-nums"
                    />
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* TAB 2: Custom Reminder Schedules */}
      {activeTab === 'custom' && (
        <div className="space-y-4">
          <form onSubmit={handleAddCustom} className="heritage-card rounded-2xl p-4 space-y-3">
            <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
              إضافة جدول تذكير مخصّص
            </h2>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="عنوان التذكير (مثال: صلاة الضحى، صدقة اليوم)..."
              className="w-full min-h-[46px] px-3.5 rounded-xl heritage-card-soft text-sm text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
            />
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="ملاحظة قصيرة اختيارية..."
              className="w-full min-h-[44px] px-3.5 rounded-xl heritage-card-soft text-xs text-burgundy-900 dark:text-cream-100 placeholder:text-brown-700/60 dark:placeholder:text-cream-200/50 focus:outline-none focus:border-gold-400"
            />
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <label className="flex items-center gap-2 text-xs font-bold text-gold-700 dark:text-gold-300">
                <Clock className="w-4 h-4" />
                <span>الوقت:</span>
                <input
                  type="time"
                  value={customTime}
                  onChange={(e) => setCustomTime(e.target.value)}
                  className="min-h-[42px] px-3 rounded-xl heritage-card-soft text-xs font-bold text-burgundy-900 dark:text-cream-100 tabular-nums"
                />
              </label>

              <button
                type="submit"
                className="heritage-btn-primary min-h-[44px] px-5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة التذكير</span>
              </button>
            </div>
          </form>

          {settings.customReminders.length === 0 ? (
            <HeritageEmptyState
              icon={Clock}
              title="لا توجد تذكيرات مخصصة بعد"
              description="أضف تذكيراتك الخاصة بالأوقات التي تناسب يومك."
            />
          ) : (
            <div className="space-y-2.5">
              {settings.customReminders.map((item) => (
                <div
                  key={item.id}
                  className={`heritage-card rounded-2xl p-4 flex items-center justify-between gap-3 ${
                    item.enabled ? 'border-gold-500/50 dark:border-gold-400/50' : ''
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-brown-700 dark:text-cream-200/75 tabular-nums truncate">
                      {item.time}
                      {item.note ? ` · ${item.note}` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleCustom(item.id)}
                      className={`min-h-[40px] px-3 rounded-xl text-xs font-bold border cursor-pointer ${
                        item.enabled ? 'heritage-tab-active' : 'heritage-card-soft text-brown-700 dark:text-cream-200'
                      }`}
                    >
                      {item.enabled ? 'مفعّل' : 'متوقف'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCustom(item.id)}
                      aria-label={`حذف ${item.title}`}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-brown-700/70 dark:text-cream-200/60 hover:text-burgundy-700 dark:hover:text-gold-300 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Notification History */}
      {activeTab === 'history' && (
        <div className="space-y-3">
          {notifications.length > 0 && (
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onMarkAllRead}
                disabled={unreadCount === 0}
                className="min-h-[40px] px-3 rounded-xl text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
              >
                <CheckCheck className="w-4 h-4" />
                <span>تحديد الكل كمقروء</span>
              </button>
              <button
                type="button"
                onClick={onClearHistory}
                className="min-h-[40px] px-3 rounded-xl text-xs font-semibold text-brown-700 dark:text-cream-200/75 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>مسح السجل</span>
              </button>
            </div>
          )}

          {notifications.length === 0 ? (
            <HeritageEmptyState
              icon={Bell}
              title="سجل الإشعارات فارغ"
              description="عند وصول أي تذكير أو تحقيق إنجاز حقيقي سيظهر هنا تلقائياً."
            />
          ) : (
            <div className="space-y-2.5">
              {notifications.map((n) => (
                <article
                  key={n.id}
                  className={`heritage-card rounded-2xl p-4 space-y-1.5 ${
                    n.read ? 'opacity-80' : 'border-gold-500/55 dark:border-gold-400/55'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-gold-700 dark:text-gold-300 tabular-nums">
                        {formatRelativeArabicTime(n.createdAt)}
                        {!n.read && ' · جديد'}
                      </p>
                      <h3 className="text-sm font-bold text-burgundy-900 dark:text-cream-50">
                        {n.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDismissNotification(n.id)}
                      aria-label="حذف الإشعار"
                      className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-brown-700/65 dark:text-cream-200/55 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-brown-700 dark:text-cream-200/80 leading-relaxed">
                    {n.body}
                  </p>
                  {n.targetPage && n.targetPage !== 'notifications' && (
                    <button
                      type="button"
                      onClick={() => onNavigate(n.targetPage!)}
                      className="pt-1 text-xs font-bold text-gold-700 dark:text-gold-300 cursor-pointer"
                    >
                      الانتقال إلى القسم
                    </button>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
