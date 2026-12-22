interface OrnamentProps {
  className?: string;
}

export function CrescentEmblem({className = 'w-8 h-8'}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M31.5 9.5C23.5 10.6 17.5 17.4 17.5 25.6C17.5 34.5 24.7 41.7 33.6 41.7C35.8 41.7 37.9 41.2 39.8 40.4C36.6 43.3 32.3 45 27.6 45C17.6 45 9.5 36.9 9.5 26.9C9.5 16.9 17.6 8.8 27.6 8.8C29 8.8 30.3 9 31.5 9.5Z"
        fill="currentColor"
      />
      <path
        d="M33.5 14L34.9 17.6L38.7 17.9L35.8 20.4L36.7 24.1L33.5 22.1L30.3 24.1L31.2 20.4L28.3 17.9L32.1 17.6L33.5 14Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function HangingLantern({className = 'w-10 h-16'}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 44 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="22" y1="0" x2="22" y2="14" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.7" />
      <circle cx="22" cy="16" r="2.2" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M15 26C15 21.5 18 19 22 18C26 19 29 21.5 29 26H15Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path d="M12 29H32L30 33H14L12 29Z" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M14 33L11 54L22 61L33 54L30 33H14Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path d="M22 33V61" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
      <path d="M16 44H28" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.45" />
      <ellipse cx="22" cy="45" rx="3.4" ry="5.6" fill="#F2DFA8" fillOpacity="0.8" />
      <ellipse cx="22" cy="45" rx="6.5" ry="9" fill="#E7C97F" fillOpacity="0.16" />
      <path d="M14 61L18 65H26L30 61" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="22" cy="69" r="1.8" fill="currentColor" />
    </svg>
  );
}

export function ArchCrownLine({className = ''}: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 280 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 22H92C110 22 122 16 140 4C158 16 170 22 188 22H272"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      <path
        d="M132 16L140 8L148 16L140 24L132 16Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="140" cy="16" r="1.8" fill="currentColor" />
      <circle cx="98" cy="21" r="1.6" fill="currentColor" fillOpacity="0.6" />
      <circle cx="182" cy="21" r="1.6" fill="currentColor" fillOpacity="0.6" />
    </svg>
  );
}

export function CornerFiligree({
  className = 'w-6 h-6',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path d="M2 2V16C2 9 9 2 16 2H2Z" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.55" />
      <path d="M6 2V10M2 6H10" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.45" />
      <circle cx="5.5" cy="5.5" r="1.3" fill="currentColor" fillOpacity="0.65" />
    </svg>
  );
}

export function ArchDivider({className = ''}: OrnamentProps) {
  return (
    <div className={`flex items-center gap-3 w-full ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-l from-gold-500/55 via-gold-400/25 to-transparent dark:from-gold-400/55 dark:via-gold-400/20" />
      <svg viewBox="0 0 28 28" className="w-5 h-5 text-gold-600/80 dark:text-gold-400/85 shrink-0" fill="none">
        <path
          d="M14 2L17.2 10.8L26 14L17.2 17.2L14 26L10.8 17.2L2 14L10.8 10.8L14 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <rect
          x="10.2"
          y="10.2"
          width="7.6"
          height="7.6"
          transform="rotate(45 14 14)"
          fill="currentColor"
          fillOpacity="0.32"
        />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-r from-gold-500/55 via-gold-400/25 to-transparent dark:from-gold-400/55 dark:via-gold-400/20" />
    </div>
  );
}

export function RosetteNumber({
  number,
  className = 'w-10 h-10',
}: {
  number: number | string;
  className?: string;
}) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full text-gold-600/75 dark:text-gold-400/80" fill="none" aria-hidden="true">
        <rect
          x="7"
          y="7"
          width="26"
          height="26"
          rx="2"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <rect
          x="7"
          y="7"
          width="26"
          height="26"
          rx="2"
          transform="rotate(45 20 20)"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeWidth="1.15"
        />
      </svg>
      <span className="relative text-xs font-bold text-burgundy-900 dark:text-cream-100 tabular-nums">
        {number}
      </span>
    </div>
  );
}
