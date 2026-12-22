import {useEffect, useRef, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Pause,
  Play,
  Repeat,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {getSurahAudioUrl, RECITERS} from '../utils/quranCache';

interface QuranAudioPlayerProps {
  surahNumber: number;
  surahName: string;
  onPrevSurah?: () => void;
  onNextSurah?: () => void;
  onPlayStarted?: (info: {
    surahNumber: number;
    surahName: string;
    reciterId: string;
    reciterName: string;
  }) => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function QuranAudioPlayer({
  surahNumber,
  surahName,
  onPrevSurah,
  onNextSurah,
  onPlayStarted,
}: QuranAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [reciterId, setReciterId] = useState<string>(RECITERS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [repeat, setRepeat] = useState(false);
  const [muted, setMuted] = useState(false);

  const audioUrl = getSurahAudioUrl(reciterId, surahNumber);

  // Stop & reset cleanly when Surah or reciter changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.load();
    setIsPlaying(false);
    setIsLoading(false);
    setError(null);
    setCurrentTime(0);
    setDuration(0);
  }, [audioUrl]);

  // Register Android background/lock-screen media controls when supported
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    const reciterName = RECITERS.find((r) => r.id === reciterId)?.name || 'قارئ';
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: surahName,
        artist: reciterName,
        album: 'نور رمضان — القرآن الكريم',
      });
      navigator.mediaSession.setActionHandler('play', () => {
        audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        audioRef.current?.pause();
        setIsPlaying(false);
      });
      navigator.mediaSession.setActionHandler('previoustrack', onPrevSurah || null);
      navigator.mediaSession.setActionHandler('nexttrack', onNextSurah || null);
    } catch {
      // Ignore unsupported mediaSession actions
    }
  }, [surahName, reciterId, onPrevSurah, onNextSurah]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      await audio.play();
      setIsPlaying(true);
      const reciterName = RECITERS.find((r) => r.id === reciterId)?.name || 'قارئ';
      onPlayStarted?.({surahNumber, surahName, reciterId, reciterName});
    } catch {
      setError('تعذّر تشغيل التلاوة الصوتية حالياً. تحقق من الاتصال أو جرّب قارئاً آخر.');
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSeek = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setCurrentTime(value);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !muted;
    setMuted(!muted);
  };

  return (
    <div className="heritage-card rounded-2xl p-3.5 sm:p-4 space-y-3">
      <audio
        ref={audioRef}
        src={audioUrl}
        preload="none"
        loop={repeat}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onWaiting={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onEnded={() => {
          if (!repeat) setIsPlaying(false);
        }}
        onError={() => {
          setIsLoading(false);
          setIsPlaying(false);
          setError('تعذّر تحميل الصوت لهذه السورة من القارئ المختار.');
        }}
      />

      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-gold-700 dark:text-gold-300">
            التلاوة الصوتية · {surahName}
          </p>
        </div>

        <select
          aria-label="اختيار القارئ"
          value={reciterId}
          onChange={(e) => setReciterId(e.target.value)}
          className="min-h-[38px] px-2.5 rounded-lg heritage-card-soft text-xs font-semibold text-burgundy-900 dark:text-cream-100 focus:outline-none focus:border-gold-400 cursor-pointer"
        >
          {RECITERS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </div>

      {/* Progress Scrubber */}
      <div className="flex items-center gap-2.5">
        <span className="text-[11px] font-semibold text-brown-700 dark:text-cream-200/80 tabular-nums w-10 text-left">
          {formatSeconds(currentTime)}
        </span>
        <input
          type="range"
          min={0}
          max={duration || 1}
          step={1}
          value={currentTime}
          onChange={(e) => handleSeek(Number(e.target.value))}
          aria-label="شريط تقدم التلاوة"
          className="flex-1 accent-[#b88f39] cursor-pointer"
        />
        <span className="text-[11px] font-semibold text-brown-700 dark:text-cream-200/80 tabular-nums w-10">
          {formatSeconds(duration)}
        </span>
      </div>

      {/* Transport Controls */}
      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setRepeat((r) => !r)}
          aria-label="تكرار السورة"
          className={`min-h-[42px] min-w-[42px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            repeat
              ? 'bg-gold-500/20 text-gold-700 dark:text-gold-300 border border-gold-400/50'
              : 'text-brown-700 dark:text-cream-200/75 hover:bg-gold-500/10'
          }`}
        >
          <Repeat className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onPrevSurah}
          disabled={!onPrevSurah}
          aria-label="السورة السابقة"
          className="min-h-[42px] min-w-[42px] rounded-full flex items-center justify-center text-burgundy-900 dark:text-cream-100 hover:bg-gold-500/10 disabled:opacity-35 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل التلاوة'}
          className="min-h-[48px] min-w-[48px] rounded-full bg-burgundy-800 text-gold-300 border border-gold-400/60 flex items-center justify-center hover:bg-burgundy-700 active:scale-95 transition-all cursor-pointer"
        >
          {isLoading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : isPlaying ? (
            <Pause className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5 mr-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={onNextSurah}
          disabled={!onNextSurah}
          aria-label="السورة التالية"
          className="min-h-[42px] min-w-[42px] rounded-full flex items-center justify-center text-burgundy-900 dark:text-cream-100 hover:bg-gold-500/10 disabled:opacity-35 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'إلغاء كتم الصوت' : 'كتم الصوت'}
          className="min-h-[42px] min-w-[42px] rounded-full flex items-center justify-center text-brown-700 dark:text-cream-200/75 hover:bg-gold-500/10 transition-colors cursor-pointer"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {error && (
        <p className="text-[11px] text-center text-burgundy-700 dark:text-gold-300">
          {error}
        </p>
      )}
    </div>
  );
}
