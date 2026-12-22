import {Clock, Heart, Sparkles} from 'lucide-react';
import {HEART_REMINDERS, type ReminderKey} from '../data/reminders';

const REMINDER_ICONS = {
  prayer: Clock,
  dhikr: Sparkles,
  kindSpeech: Heart,
} as const;

interface HeartReminderStripProps {
  reminderKey: ReminderKey;
  label?: string;
}

export function HeartReminderStrip({reminderKey, label}: HeartReminderStripProps) {
  const item = HEART_REMINDERS.find((r) => r.id === reminderKey);
  if (!item) return null;
  const Icon = REMINDER_ICONS[reminderKey];

  return (
    <aside
      aria-label={label ?? item.title}
      className="heritage-card-soft rounded-2xl px-4 py-3 border border-gold-600/25 dark:border-gold-400/25 flex items-start gap-3"
    >
      <span className="w-8 h-8 rounded-xl bg-cream-50/85 dark:bg-burgundy-800/90 border border-gold-600/30 dark:border-gold-400/30 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0 mt-0.5">
        <Icon className="w-4 h-4" />
      </span>
      <div className="min-w-0 space-y-0.5">
        <p className="text-[11px] font-bold text-gold-700 dark:text-gold-300">
          {label ?? item.title}
        </p>
        <p className="text-xs sm:text-sm font-medium text-burgundy-900 dark:text-cream-100 leading-relaxed">
          {item.text}
        </p>
      </div>
    </aside>
  );
}

interface HeartRemindersCardProps {
  title?: string;
}

export function HeartRemindersCard({title = 'همسة اليوم الإيمانية'}: HeartRemindersCardProps) {
  return (
    <section
      aria-label={title}
      className="heritage-card rounded-2xl p-4 sm:p-5 space-y-3 islamic-lattice-bg"
    >
      <div className="flex items-center gap-2">
        <span className="w-8 h-8 rounded-xl bg-gold-500/15 border border-gold-600/30 dark:border-gold-400/30 flex items-center justify-center text-gold-700 dark:text-gold-300 shrink-0">
          <Heart className="w-4 h-4" />
        </span>
        <h2 className="font-display text-lg sm:text-xl font-bold text-burgundy-900 dark:text-cream-50">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {HEART_REMINDERS.map((item) => {
          const Icon = REMINDER_ICONS[item.id];
          return (
            <div
              key={item.id}
              className="heritage-card-soft rounded-xl p-3 space-y-1.5 border border-gold-600/20 dark:border-gold-400/20"
            >
              <p className="text-xs font-bold text-gold-700 dark:text-gold-300 inline-flex items-center gap-1.5">
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.title}</span>
              </p>
              <p className="text-xs text-burgundy-900 dark:text-cream-100 leading-relaxed">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
