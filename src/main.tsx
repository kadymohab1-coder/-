import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import {AppErrorBoundary} from './components/AppErrorBoundary.tsx';
import App from './App.tsx';
import './index.css';

const isNativeShell =
  typeof window !== 'undefined' &&
  Boolean((window as unknown as {Capacitor?: {isNativePlatform?: () => boolean}}).Capacitor?.isNativePlatform?.());

if (!isNativeShell && 'serviceWorker' in navigator) {
  registerSW({immediate: true});
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
