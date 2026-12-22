import {useEffect, useId, useState} from 'react';
import type {ComponentType} from 'react';
import {Check, ChevronDown, X} from 'lucide-react';

export interface QuizSelectOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  icon?: ComponentType<{className?: string}>;
}

interface QuizSelectSheetProps<T extends string = string> {
  id?: string;
  label?: string;
  ariaLabel?: string;
  value: T;
  options: QuizSelectOption<T>[];
  onChange: (value: T) => void;
  sheetTitle?: string;
  minHeightClass?: string;
}

export function QuizSelectSheet<T extends string = string>({
  id,
  label,
  ariaLabel,
  value,
  options,
  onChange,
  sheetTitle,
  minHeightClass = 'min-h-[50px]',
}: QuizSelectSheetProps<T>) {
  const [open, setOpen] = useState(false);
  const autoId = useId();
  const triggerId = id ?? autoId;
  const activeOption = options.find((opt) => opt.value === value) ?? options[0];
  const ActiveIcon = activeOption?.icon;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleSelect = (nextValue: T) => {
    onChange(nextValue);
    setOpen(false);
  };

  return (
    <div>
      {label && (
        <label
          htmlFor={triggerId}
          className="block text-xs font-medium text-indigo-200/85 mb-1.5"
        >
          {label}
        </label>
      )}

      <button
        id={triggerId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel ?? label}
        onClick={() => setOpen(true)}
        className={`w-full ${minHeightClass} px-3.5 rounded-2xl quiz-glass-soft quiz-focus-ring text-sm font-medium text-slate-100 hover:border-sky-400/50 flex items-center justify-between gap-2.5 text-right transition-colors cursor-pointer`}
      >
        <span className="flex items-center gap-2.5 min-w-0">
          {ActiveIcon && (
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500/25 to-purple-500/25 border border-indigo-300/20 flex items-center justify-center text-sky-300 shrink-0">
              <ActiveIcon className="w-3.5 h-3.5" />
            </span>
          )}
          <span className="truncate">{activeOption?.label ?? ''}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-sky-300/90 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={sheetTitle ?? label ?? ariaLabel ?? 'اختر عنصراً'}
        >
          <button
            type="button"
            aria-label="إغلاق القائمة"
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-[#02040e]/78 backdrop-blur-sm cursor-pointer"
          />

          <div className="quiz-universe relative z-10 w-full sm:max-w-md max-h-[82dvh] flex flex-col bg-[#0b1128] border-t sm:border border-indigo-300/25 rounded-t-3xl sm:rounded-3xl shadow-2xl shadow-blue-950/70 overflow-hidden animate-quiz-in">
            <div className="sm:hidden pt-2.5 flex justify-center">
              <span
                aria-hidden="true"
                className="w-10 h-1 rounded-full bg-indigo-300/30"
              />
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-3 border-b border-indigo-300/15 bg-gradient-to-l from-blue-600/12 via-purple-600/10 to-transparent">
              <h3 className="quiz-display text-lg font-bold text-white truncate">
                {sheetTitle ?? label ?? ariaLabel ?? 'اختر من القائمة'}
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="إغلاق"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-indigo-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 quiz-focus-ring"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              role="listbox"
              aria-label={sheetTitle ?? label ?? ariaLabel}
              className="flex-1 overflow-y-auto p-3 pb-safe space-y-1.5"
            >
              {options.map((opt) => {
                const selected = opt.value === value;
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => handleSelect(opt.value)}
                    className={`w-full min-h-[54px] px-3.5 py-2.5 rounded-2xl border text-right flex items-center gap-3 transition-all cursor-pointer quiz-focus-ring ${
                      selected
                        ? 'quiz-tab-active text-white'
                        : 'bg-slate-900/45 border-indigo-300/12 text-slate-200 hover:border-sky-400/40 hover:bg-indigo-950/60'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                        selected
                          ? 'bg-gradient-to-br from-sky-400/30 to-purple-500/35 border-sky-300/50 text-sky-200'
                          : 'bg-indigo-950/75 border-indigo-300/15 text-indigo-300/90'
                      }`}
                    >
                      {Icon ? (
                        <Icon className="w-4 h-4" />
                      ) : selected ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-indigo-300/35" />
                      )}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-snug truncate">
                        {opt.label}
                      </span>
                      {opt.description && (
                        <span
                          className={`block text-[11px] truncate mt-0.5 ${
                            selected ? 'text-indigo-100/80' : 'text-slate-400'
                          }`}
                        >
                          {opt.description}
                        </span>
                      )}
                    </span>

                    {selected && (
                      <span className="w-6 h-6 rounded-full bg-gradient-to-br from-sky-400 to-purple-500 text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
