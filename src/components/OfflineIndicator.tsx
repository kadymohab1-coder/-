import {useEffect, useState} from 'react';
import {WifiOff} from 'lucide-react';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-[72px] inset-x-4 sm:inset-x-auto sm:left-4 z-40 rounded-xl bg-brown-900 text-cream-50 border border-gold-400/50 px-3.5 py-2 text-xs font-semibold shadow-xl flex items-center justify-center gap-2"
    >
      <WifiOff className="w-4 h-4 text-gold-300 shrink-0" />
      <span>وضع عدم الاتصال — يمكنك قراءة السور والأذكار المحفوظة</span>
    </div>
  );
}
