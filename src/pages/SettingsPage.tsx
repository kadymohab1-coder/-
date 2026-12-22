import {useState} from 'react';
import type {User} from 'firebase/auth';
import {Bell, ChevronLeft, Moon, Settings, Sun, Trash2} from 'lucide-react';
import {AccountSyncCard} from '../components/AccountSyncCard';
import {CountryCitySelector} from '../components/CountryCitySelector';
import {HeritageSectionBanner} from '../components/HeritageFeedback';
import {OwnerPromoGallery} from '../components/OwnerPromoGallery';
import {PWAInstallButton} from '../components/PWAInstallButton';
import {CALCULATION_METHODS} from '../data/cities';
import type {AppTheme} from '../types';

const APP_MEDALLION_URL = '/assets/aistudio/1797734998683_4378cd5c.jpg';

interface SettingsPageProps {
  theme: AppTheme;
  onToggleTheme: () => void;
  fontSize: number;
  onChangeFontSize: (size: number) => void;
  selectedCityId: string;
  onSelectCity: (cityId: string) => void;
  methodId: number;
  onSelectMethod: (methodId: number) => void;
  onClearLocalData: () => void;
  user: User | null;
  authReady: boolean;
  lastSyncedAt: string | null;
  syncing: boolean;
  syncMessage: string | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onPushSync: () => Promise<void>;
  onPullSync: () => Promise<void>;
  onOpenNotifications?: () => void;
  isOwner?: boolean;
}

export function SettingsPage({
  theme,
  onToggleTheme,
  fontSize,
  onChangeFontSize,
  selectedCityId,
  onSelectCity,
  methodId,
  onSelectMethod,
  onClearLocalData,
  user,
  authReady,
  lastSyncedAt,
  syncing,
  syncMessage,
  onSignIn,
  onSignOut,
  onPushSync,
  onPullSync,
  onOpenNotifications,
  isOwner = false,
}: SettingsPageProps) {
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <div className="space-y-6 pb-8">
      <HeritageSectionBanner
        variant="minimal"
        title="الإعدادات والحساب"
        subtitle="إدارة حسابك ومظهر التطبيق وإعدادات المواقيت"
        themeClass="section-banner-settings"
        icon={Settings}
      />

      {/* Group 1: Account & App */}
      <section className="space-y-2">
        <h2 className="text-xs font-bold text-gold-700 dark:text-gold-300 px-1.5">
          الحساب والتطبيق
        </h2>
        <div className="space-y-2.5">
          <AccountSyncCard
            user={user}
            authReady={authReady}
            lastSyncedAt={lastSyncedAt}
            syncing={syncing}
            syncMessage={syncMessage}
            onSignIn={onSignIn}
            onSignOut={onSignOut}
            onPushSync={onPushSync}
            onPullSync={onPullSync}
          />

          <div className="heritage-card rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden">
            {onOpenNotifications && (
              <button
                type="button"
                onClick={onOpenNotifications}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-right hover:bg-cream-200/40 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl heritage-card-soft flex items-center justify-center text-gold-600 dark:text-gold-300 shrink-0">
                    <Bell className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50">
                      الإشعارات والتذكيرات
                    </p>
                    <p className="text-[11px] text-brown-700 dark:text-cream-200/70 truncate">
                      تنبيهات الصلاة والأذكار والقرآن والسحور والإفطار
                    </p>
                  </div>
                </div>
                <ChevronLeft className="w-4 h-4 text-brown-700/60 dark:text-cream-200/50 shrink-0" />
              </button>
            )}

            <div className="px-4 py-3.5 space-y-2.5">
              <div>
                <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50">
                  تثبيت التطبيق على الهاتف
                </p>
                <p className="text-[11px] text-brown-700 dark:text-cream-200/70 mt-0.5">
                  للوصول السريع والمحتوى المحفوظ دون إنترنت
                </p>
              </div>
              <PWAInstallButton compact />
            </div>
          </div>
        </div>
      </section>

      {/* Group 2: Appearance & Reading */}
      <section className="space-y-2">
        <h2 className="text-xs font-bold text-gold-700 dark:text-gold-300 px-1.5">
          المظهر والقراءة
        </h2>
        <div className="heritage-card rounded-2xl divide-y divide-[var(--border-gold)] overflow-hidden">
          <div className="p-4 space-y-2.5">
            <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50">
              وضع الألوان
            </p>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl heritage-card-soft">
              <button
                type="button"
                onClick={() => {
                  if (theme !== 'dark') onToggleTheme();
                }}
                className={`min-h-[42px] px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'heritage-tab-active'
                    : 'text-burgundy-900 dark:text-cream-200'
                }`}
              >
                <Moon className="w-4 h-4" />
                <span>الوضع الليلي</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (theme !== 'light') onToggleTheme();
                }}
                className={`min-h-[42px] px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'heritage-tab-active'
                    : 'text-burgundy-900 dark:text-cream-200'
                }`}
              >
                <Sun className="w-4 h-4" />
                <span>الوضع النهاري</span>
              </button>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50">
                حجم خط المصحف
              </p>
              <span className="text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums">
                {fontSize} px
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={38}
              step={2}
              value={fontSize}
              onChange={(e) => onChangeFontSize(Number(e.target.value))}
              className="w-full accent-[#2563eb] cursor-pointer"
              aria-label="حجم خط القراءة"
            />
            <p
              className="font-display text-burgundy-900 dark:text-cream-100 leading-relaxed pt-1 text-center heritage-card-soft rounded-xl py-2.5 px-3"
              style={{fontSize: `${fontSize}px`}}
            >
              رَمَضَانُ شَهْرُ الْخَيْرِ وَالْبَرَكَةِ
            </p>
          </div>

          {isOwner && (
            <div className="p-4">
              <OwnerPromoGallery />
            </div>
          )}
        </div>
      </section>

      {/* Group 3: Prayer Times */}
      <section className="space-y-2">
        <h2 className="text-xs font-bold text-gold-700 dark:text-gold-300 px-1.5">
          المواقيت والموقع
        </h2>
        <div className="heritage-card rounded-2xl p-4 space-y-3.5">
          <CountryCitySelector
            idPrefix="settings"
            selectedCityId={selectedCityId}
            onSelectCity={onSelectCity}
            minHeightClass="min-h-[46px]"
          />

          <div className="pt-3 border-t border-[var(--border-gold)]">
            <label
              htmlFor="settings-method"
              className="block text-xs font-bold text-gold-700 dark:text-gold-300 mb-1.5"
            >
              طريقة حساب المواقيت
            </label>
            <select
              id="settings-method"
              value={methodId}
              onChange={(e) => onSelectMethod(Number(e.target.value))}
              className="w-full min-h-[46px] px-3 rounded-xl heritage-card-soft text-sm font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer"
            >
              {CALCULATION_METHODS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Group 4: Storage & Data */}
      <section className="space-y-2">
        <h2 className="text-xs font-bold text-gold-700 dark:text-gold-300 px-1.5">
          البيانات
        </h2>
        <div className="heritage-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-bold text-burgundy-900 dark:text-cream-50">
              مسح البيانات المحلية
            </p>
            <p className="text-[11px] text-brown-700 dark:text-cream-200/75 leading-relaxed mt-0.5">
              يمسح النسخة المحفوظة على هذا الجهاز فقط دون حذف بياناتك السحابية.
            </p>
          </div>

          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="min-h-[42px] px-4 rounded-xl heritage-card-soft border border-red-500/30 text-xs font-bold text-red-700 dark:text-red-300 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Trash2 className="w-4 h-4" />
              <span>مسح محلي</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onClearLocalData();
                  setConfirmClear(false);
                }}
                className="min-h-[42px] px-4 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                تأكيد
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="min-h-[42px] px-3.5 rounded-xl heritage-card-soft text-burgundy-900 dark:text-cream-100 text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                إلغاء
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Compact Brand Footer */}
      <section className="flex items-center gap-3.5 px-2 pt-2">
        <img
          src={APP_MEDALLION_URL}
          alt="شعار نور رمضان الرسمي"
          className="w-12 h-12 rounded-xl object-cover border border-[var(--border-gold-strong)] shrink-0"
        />
        <div className="min-w-0">
          <h3 className="font-display text-base font-bold text-burgundy-900 dark:text-cream-50 leading-tight">
            نور رمضان
          </h3>
          <p className="text-[11px] text-brown-700 dark:text-cream-200/75 leading-snug mt-0.5">
            القرآن الكريم · الختمة · الأذكار · المسبحة · الأحاديث · الأدعية · المواقيت
          </p>
        </div>
      </section>
    </div>
  );
}
