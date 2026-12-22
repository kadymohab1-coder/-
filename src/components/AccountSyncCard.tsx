import {useState} from 'react';
import type {User} from 'firebase/auth';
import {CloudDownload, CloudUpload, Loader2, LogIn, LogOut, UserRound} from 'lucide-react';

interface AccountSyncCardProps {
  user: User | null;
  authReady: boolean;
  lastSyncedAt: string | null;
  syncing: boolean;
  syncMessage: string | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onPushSync: () => Promise<void>;
  onPullSync: () => Promise<void>;
}

export function AccountSyncCard({
  user,
  authReady,
  lastSyncedAt,
  syncing,
  syncMessage,
  onSignIn,
  onSignOut,
  onPushSync,
  onPullSync,
}: AccountSyncCardProps) {
  const [busyAuth, setBusyAuth] = useState(false);

  const handleSignIn = async () => {
    setBusyAuth(true);
    try {
      await onSignIn();
    } finally {
      setBusyAuth(false);
    }
  };

  const handleSignOut = async () => {
    setBusyAuth(true);
    try {
      await onSignOut();
    } finally {
      setBusyAuth(false);
    }
  };

  return (
    <section className="heritage-card rounded-2xl p-4 sm:p-5 space-y-3.5 islamic-lattice-bg">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
            الحساب والمزامنة السحابية
          </h2>
          <p className="text-xs text-brown-700 dark:text-cream-200/80">
            {user
              ? 'بياناتك محفوظة ويمكنك مزامنتها بين أجهزتك'
              : 'سجّل الدخول لحفظ علامات القرآن والختمة والمفضلة عبر أجهزتك'}
          </p>
        </div>
        {user?.photoURL ? (
          <img
            src={user.photoURL}
            alt={user.displayName || 'صورة الحساب'}
            referrerPolicy="no-referrer"
            className="w-11 h-11 rounded-full border border-gold-400/50 object-cover shrink-0"
          />
        ) : (
          <span className="w-11 h-11 rounded-full bg-cream-200 dark:bg-burgundy-800 border border-gold-400/35 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0">
            <UserRound className="w-5 h-5" />
          </span>
        )}
      </div>

      {!authReady ? (
        <div className="flex items-center gap-2 text-xs text-brown-700 dark:text-cream-200/75 py-2">
          <Loader2 className="w-4 h-4 animate-spin text-gold-500" />
          <span>جاري التحقق من حالة الحساب...</span>
        </div>
      ) : user ? (
        <div className="space-y-3">
          <div className="rounded-xl p-3 heritage-card-soft text-xs space-y-0.5">
            <p className="font-bold text-burgundy-900 dark:text-cream-50">
              {user.displayName || 'مستخدم نور رمضان'}
            </p>
            <p className="text-brown-700 dark:text-cream-200/75" dir="ltr">
              {user.email}
            </p>
            {lastSyncedAt && (
              <p className="text-[11px] text-gold-700 dark:text-gold-300 pt-1 tabular-nums">
                آخر مزامنة: {new Date(lastSyncedAt).toLocaleString('ar', {dateStyle: 'medium', timeStyle: 'short'})}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onPushSync}
              disabled={syncing}
              className="heritage-btn-primary min-h-[44px] px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
            >
              {syncing ? <Loader2 className="w-4 h-4 animate-spin" /> : <CloudUpload className="w-4 h-4" />}
              <span>رفع البيانات</span>
            </button>
            <button
              type="button"
              onClick={onPullSync}
              disabled={syncing}
              className="heritage-btn-secondary min-h-[44px] px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
            >
              <CloudDownload className="w-4 h-4 text-gold-600 dark:text-gold-400" />
              <span>استرجاع البيانات</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={busyAuth}
            className="heritage-btn-secondary w-full min-h-[44px] px-4 rounded-xl text-xs font-bold text-burgundy-800 dark:text-gold-300 inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleSignIn}
          disabled={busyAuth}
          className="heritage-btn-primary w-full min-h-[46px] px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          {busyAuth ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
          <span>تسجيل الدخول بحساب Google</span>
        </button>
      )}

      {syncMessage && (
        <p className="text-[11px] font-semibold text-gold-700 dark:text-gold-300">
          {syncMessage}
        </p>
      )}
    </section>
  );
}
