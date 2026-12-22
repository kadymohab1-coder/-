import {useCallback, useEffect, useRef, useState} from 'react';
import {
  cacheAdhanAudio,
  getPlayableAudioUrl,
  isAudioCached,
  loadAdhanSettings,
  resolveMuezzin,
  saveAdhanSettings,
} from '../utils/adhan';
import type {AdhanPrayerKey, AdhanSettings, MuezzinOption} from '../utils/adhan';

export interface ActiveAdhanAlert {
  prayerLabel: string;
  cityLabel: string;
  muezzin: MuezzinOption;
  isPreview: boolean;
  needsUserTap: boolean;
  error: string | null;
}

export function useAdhanPlayer() {
  const [settings, setSettings] = useState<AdhanSettings>(() => loadAdhanSettings());
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isCurrentCached, setIsCurrentCached] = useState(false);
  const [isCaching, setIsCaching] = useState(false);
  const [activeAlert, setActiveAlert] = useState<ActiveAdhanAlert | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    saveAdhanSettings(settings);
  }, [settings]);

  // Check if selected muezzin audio is cached locally
  useEffect(() => {
    let alive = true;
    const muezzin = resolveMuezzin(settings);
    void isAudioCached(muezzin.url).then((cached) => {
      if (alive) setIsCurrentCached(cached);
    });
    return () => {
      alive = false;
    };
  }, [settings.muezzinId]);

  const cleanupObjectUrl = useCallback(() => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
  }, []);

  const stopAdhan = useCallback((dismissBanner = true) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setIsLoading(false);
    if (dismissBanner) {
      setActiveAlert(null);
    }
    if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
      try {
        navigator.mediaSession.playbackState = 'none';
      } catch {
        // Ignore
      }
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = settings.volume;
    }
  }, [settings.volume]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      cleanupObjectUrl();
    };
  }, [cleanupObjectUrl]);

  const playAdhan = useCallback(
    async (options: {
      prayer?: AdhanPrayerKey;
      prayerLabel: string;
      cityLabel: string;
      isPreview?: boolean;
      overrideMuezzin?: MuezzinOption;
    }) => {
      const muezzin = options.overrideMuezzin ?? resolveMuezzin(settings, options.prayer);

      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.preload = 'auto';
      }
      const audio = audioRef.current;

      audio.pause();
      cleanupObjectUrl();
      setIsLoading(true);
      setActiveAlert({
        prayerLabel: options.prayerLabel,
        cityLabel: options.cityLabel,
        muezzin,
        isPreview: Boolean(options.isPreview),
        needsUserTap: false,
        error: null,
      });

      const playableUrl = await getPlayableAudioUrl(muezzin.url);
      if (playableUrl.startsWith('blob:')) {
        objectUrlRef.current = playableUrl;
      }

      audio.src = playableUrl;
      audio.volume = settings.volume;

      audio.onended = () => {
        setIsPlaying(false);
        setIsLoading(false);
        if (options.isPreview) {
          setActiveAlert(null);
        }
      };

      audio.onerror = () => {
        setIsPlaying(false);
        setIsLoading(false);
        setActiveAlert((prev) =>
          prev
            ? {
                ...prev,
                needsUserTap: false,
                error: 'تعذّر تحميل صوت المؤذن. تحقق من الاتصال بالإنترنت وحاول مجدداً.',
              }
            : null
        );
      };

      try {
        await audio.play();
        setIsPlaying(true);
        setIsLoading(false);
        // Set Media Session so phone lock screen shows prayer title + Stop button
        if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
          try {
            navigator.mediaSession.metadata = new MediaMetadata({
              title: options.isPreview
                ? `تجربة: ${muezzin.name}`
                : `أذان صلاة ${options.prayerLabel}`,
              artist: muezzin.name,
              album: 'نور رمضان',
              artwork: [
                {src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png'},
                {src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png'},
              ],
            });
            navigator.mediaSession.setActionHandler('pause', () => stopAdhan(true));
            navigator.mediaSession.setActionHandler('stop', () => stopAdhan(true));
            navigator.mediaSession.playbackState = 'playing';
          } catch {
            // Ignore unsupported MediaSession
          }
        }
        // Cache silently in background for future offline playback
        void cacheAdhanAudio(muezzin.url).then((ok) => {
          if (ok && muezzin.id === settings.muezzinId) {
            setIsCurrentCached(true);
          }
        });
      } catch {
        // Browser autoplay policy blocked un-gestured playback — keep banner visible with tap-to-play CTA
        setIsPlaying(false);
        setIsLoading(false);
        setActiveAlert((prev) =>
          prev
            ? {
                ...prev,
                needsUserTap: true,
                error: null,
              }
            : null
        );
      }
    },
    [settings, cleanupObjectUrl, stopAdhan]
  );

  // One-tap unlock + cache selected muezzin so future prayer alarms play more reliably
  const cacheSelectedMuezzin = useCallback(async () => {
    const muezzin = resolveMuezzin(settings);
    setIsCaching(true);
    try {
      const ok = await cacheAdhanAudio(muezzin.url);
      setIsCurrentCached(ok);
      if (settings.useFajrSpecial) {
        const fajr = resolveMuezzin(settings, 'Fajr');
        void cacheAdhanAudio(fajr.url);
      }
      return ok;
    } finally {
      setIsCaching(false);
    }
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<AdhanSettings>) => {
    setSettings((prev) => ({...prev, ...patch}));
  }, []);

  return {
    settings,
    updateSettings,
    isPlaying,
    isLoading,
    isCurrentCached,
    isCaching,
    activeAlert,
    playAdhan,
    stopAdhan,
    cacheSelectedMuezzin,
  };
}
