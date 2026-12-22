import type {ComponentType, ReactNode} from 'react';
import {CornerFiligree, CrescentEmblem, HangingLantern} from './HeritageOrnaments';

export type SectionBannerVariant =
  | 'classic'
  | 'split'
  | 'planner'
  | 'trophy'
  | 'editorial'
  | 'centered'
  | 'minimal';

interface SectionBannerProps {
  title: string;
  subtitle: string;
  themeClass: string;
  icon: ComponentType<{className?: string}>;
  meta?: string;
  rightSlot?: ReactNode;
  variant?: SectionBannerVariant;
}

export function HeritageSectionBanner({
  title,
  subtitle,
  themeClass,
  icon: Icon,
  meta,
  rightSlot,
  variant = 'classic',
}: SectionBannerProps) {
  if (variant === 'minimal') {
    return (
      <header className={`relative pb-4 border-b border-[var(--border-gold)] ${themeClass} !bg-none`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl heritage-card-soft flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0">
              <Icon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-bold text-burgundy-900 dark:text-cream-50 leading-tight truncate">
                {title}
              </h1>
              <p className="text-xs text-brown-700 dark:text-cream-200/75 leading-snug mt-0.5">
                {subtitle}
              </p>
            </div>
          </div>
          {rightSlot ? (
            <div className="shrink-0">{rightSlot}</div>
          ) : meta ? (
            <span className="text-xs font-bold text-gold-700 dark:text-gold-300 tabular-nums shrink-0 whitespace-nowrap">
              {meta}
            </span>
          ) : null}
        </div>
      </header>
    );
  }

  if (variant === 'editorial') {
    return (
      <header
        className={`section-banner-shell relative overflow-hidden border-y border-gold-400/45 px-5 py-6 sm:px-8 sm:py-7 text-center text-cream-50 ${themeClass}`}
      >
        <div
          aria-hidden="true"
          className="section-banner-pattern absolute inset-0 opacity-60 pointer-events-none"
        />
        <div className="relative flex flex-col items-center gap-2 max-w-xl mx-auto">
          <div className="flex items-center gap-2.5 text-xs font-semibold text-gold-300">
            <span aria-hidden="true" className="w-7 h-px bg-gold-300/50" />
            <Icon className="w-4 h-4 shrink-0" />
            {meta && <span className="tabular-nums">{meta}</span>}
            <span aria-hidden="true" className="w-7 h-px bg-gold-300/50" />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-cream-50 leading-tight text-balance">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/85 leading-relaxed max-w-md">
            {subtitle}
          </p>
        </div>
      </header>
    );
  }

  if (variant === 'centered') {
    return (
      <header
        className={`section-banner-shell relative overflow-hidden rounded-3xl border border-gold-400/35 px-5 py-7 sm:px-8 sm:py-8 text-center text-cream-50 shadow-lg ${themeClass}`}
      >
        <div className="relative flex flex-col items-center gap-2.5 max-w-lg mx-auto">
          <span className="w-12 h-12 rounded-full bg-white/10 border border-gold-300/45 flex items-center justify-center text-gold-300 shadow-inner">
            <Icon className="w-5 h-5" />
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-cream-50 leading-tight text-balance">
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/85 leading-relaxed">
            {subtitle}
          </p>
          {meta && (
            <p className="text-[11px] font-semibold text-gold-300/95 tabular-nums pt-0.5">
              {meta}
            </p>
          )}
        </div>
      </header>
    );
  }

  if (variant === 'trophy') {
    return (
      <header
        className={`section-banner-shell relative overflow-hidden rounded-3xl border border-gold-400/45 px-5 py-6 sm:px-7 sm:py-7 text-cream-50 shadow-xl ${themeClass}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-gold-300/60 to-transparent pointer-events-none"
        />
        <div className="relative flex items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            {meta && (
              <p className="text-xs font-semibold text-gold-300 tabular-nums">
                {meta}
              </p>
            )}
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-cream-50 leading-tight text-balance">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-cream-200/80 leading-relaxed max-w-md">
              {subtitle}
            </p>
          </div>
          <div className="shrink-0">
            {rightSlot ?? (
              <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-gold-300 via-gold-400 to-gold-600 text-burgundy-950 border-2 border-gold-200/80 flex items-center justify-center shadow-lg">
                <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
              </span>
            )}
          </div>
        </div>
      </header>
    );
  }

  if (variant === 'planner') {
    return (
      <header
        className={`section-banner-shell relative overflow-hidden rounded-2xl border border-gold-400/35 px-4 py-4 sm:px-6 sm:py-5 text-cream-50 shadow-md ${themeClass}`}
      >
        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/10 border border-gold-300/35 flex items-center justify-center text-gold-300 shrink-0">
              <Icon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-xl sm:text-2xl font-bold text-cream-50 leading-tight">
                {title}
              </h1>
              <p className="text-[11px] sm:text-xs text-cream-200/80 mt-0.5 leading-snug">
                {subtitle}
              </p>
            </div>
          </div>
          {rightSlot ? (
            <div className="shrink-0">{rightSlot}</div>
          ) : meta ? (
            <span className="text-xs font-bold text-gold-300 tabular-nums shrink-0 whitespace-nowrap">
              {meta}
            </span>
          ) : null}
        </div>
      </header>
    );
  }

  if (variant === 'split') {
    return (
      <header
        className={`section-banner-shell relative overflow-hidden rounded-2xl border border-gold-400/40 px-4 py-5 sm:px-6 sm:py-6 text-cream-50 shadow-lg ${themeClass}`}
      >
        <div
          aria-hidden="true"
          className="section-banner-pattern absolute inset-0 opacity-50 pointer-events-none"
        />
        <div className="relative flex items-center justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-gold-300">
              <Icon className="w-4 h-4 shrink-0" />
              {meta && <span className="tabular-nums truncate">{meta}</span>}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-cream-50 leading-tight text-balance">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-cream-200/80 leading-relaxed">
              {subtitle}
            </p>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </header>
    );
  }

  return (
    <header
      className={`section-banner-shell relative overflow-hidden arch-section-frame border border-gold-400/40 px-4 py-5 sm:px-6 sm:py-6 text-cream-50 shadow-lg ${themeClass}`}
    >
      <div aria-hidden="true" className="section-banner-pattern absolute inset-0 islamic-star-band opacity-85 pointer-events-none" />
      <div
        aria-hidden="true"
        className="section-ornament absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold-300/75 to-transparent"
      />
      <CornerFiligree className="section-ornament w-6 h-6 text-gold-300/70 absolute top-2.5 right-2.5 pointer-events-none" />
      <CornerFiligree flip className="section-ornament w-6 h-6 text-gold-300/70 absolute top-2.5 left-2.5 pointer-events-none" />
      <HangingLantern className="section-ornament w-6 h-11 text-gold-300/55 absolute top-0 left-9 hidden sm:block animate-lantern-sway-delayed pointer-events-none" />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gold-400/15 border border-gold-300/45 flex items-center justify-center text-gold-300 shrink-0 shadow-inner">
            <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
          </span>

          <div className="min-w-0 space-y-1">
            {meta && (
              <p className="text-[11px] font-semibold text-gold-300/95 tabular-nums truncate">
                {meta}
              </p>
            )}
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-cream-50 leading-tight text-balance">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-cream-200/85 leading-relaxed">
              {subtitle}
            </p>
          </div>
        </div>

        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </header>
  );
}

export function HeritageLoader({label}: {label: string}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="heritage-card rounded-2xl p-8 sm:p-10 flex flex-col items-center justify-center gap-3 text-center islamic-lattice-bg"
    >
      <div className="relative w-12 h-12 flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-gold-500/20 border-t-gold-400 animate-spin"
        />
        <CrescentEmblem className="w-5 h-5 text-gold-600 dark:text-gold-300" />
      </div>
      <p className="font-display text-lg font-bold text-burgundy-900 dark:text-cream-100">
        {label}
      </p>
    </div>
  );
}

export function HeritageEmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: ComponentType<{className?: string}>;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="heritage-card rounded-2xl p-7 sm:p-9 text-center flex flex-col items-center gap-3 islamic-lattice-bg">
      <span className="w-12 h-12 rounded-2xl bg-cream-200/80 dark:bg-burgundy-800 border border-gold-500/35 dark:border-gold-400/35 flex items-center justify-center text-gold-700 dark:text-gold-300">
        <Icon className="w-5 h-5" />
      </span>
      <div className="space-y-1 max-w-sm">
        <p className="font-display text-xl font-bold text-burgundy-900 dark:text-cream-50">
          {title}
        </p>
        {description && (
          <p className="text-xs sm:text-sm text-brown-700 dark:text-cream-200/80 leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="pt-1">{action}</div>}
    </div>
  );
}
