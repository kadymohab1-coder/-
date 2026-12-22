import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: null,
        includeAssets: [
          'favicon.ico',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: '/',
          name: 'نور رمضان | NOOR RAMADAN',
          short_name: 'نور رمضان',
          description: 'رفيقك إلى الطاعة والخير — القرآن الكريم، الختمة، الأذكار، المسبحة، الأحاديث، الأدعية، ومواقيت الصلاة.',
          dir: 'rtl',
          lang: 'ar',
          orientation: 'portrait-primary',
          theme_color: '#1b060b',
          background_color: '#1b060b',
          display: 'standalone',
          display_override: ['standalone', 'minimal-ui'],
          start_url: '/',
          scope: '/',
          prefer_related_applications: false,
          categories: ['lifestyle', 'education', 'books', 'utilities'],
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
          screenshots: [
            {
              src: '/promo/home-mobile.jpg',
              sizes: '824x1830',
              type: 'image/jpeg',
              form_factor: 'narrow',
              label: 'الصفحة الرئيسية ومواقيت الصلاة — نور رمضان',
            },
            {
              src: '/promo/quran-mobile.jpg',
              sizes: '824x1830',
              type: 'image/jpeg',
              form_factor: 'narrow',
              label: 'القرآن الكريم كاملاً — نور رمضان',
            },
            {
              src: '/promo/azkar-mobile.jpg',
              sizes: '824x1830',
              type: 'image/jpeg',
              form_factor: 'narrow',
              label: 'الأذكار اليومية والمسبحة — نور رمضان',
            },
            {
              src: '/promo/prayer-mobile.jpg',
              sizes: '824x1830',
              type: 'image/jpeg',
              form_factor: 'narrow',
              label: 'مواقيت الصلاة والإمساكية — نور رمضان',
            },
            {
              src: '/promo/home-desktop.jpg',
              sizes: '2560x1440',
              type: 'image/jpeg',
              form_factor: 'wide',
              label: 'واجهة سطح المكتب — نور رمضان',
            },
          ],
        },
        workbox: {
          clientsClaim: true,
          skipWaiting: true,
          cleanupOutdatedCaches: true,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//, /^\/quiz-bank\//, /^\/promo\//],
          globPatterns: ['**/*.{js,css,html,ico,png,jpg,svg,woff,woff2}'],
          globIgnores: ['**/promo/**', '**/quiz-bank/**'],
          maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
          runtimeCaching: [
            {
              urlPattern: /\/quiz-bank\/.*\.json$/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'quiz-bank-cache',
                expiration: {maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 7},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/api\.alquran\.cloud\/v1\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'quran-data-cache',
                expiration: {maxEntries: 150, maxAgeSeconds: 60 * 60 * 24 * 90},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/gh\/fawazahmed0\/hadith-api@1\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'hadith-data-cache',
                expiration: {maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 90},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/api\.aladhan\.com\/v1\/.*/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'prayer-times-cache',
                expiration: {maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 7},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
            {
              urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/gh\/abodehq\/Athan-MP3@master\/Sounds\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'noor-adhan-audio-v1',
                expiration: {maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 180},
                cacheableResponse: {statuses: [0, 200]},
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
