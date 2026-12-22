export type ReminderKey = 'prayer' | 'dhikr' | 'kindSpeech';

export interface HeartReminder {
  id: ReminderKey;
  title: string;
  text: string;
}

export const REMINDER_TEXTS: Record<ReminderKey, string> = {
  prayer: 'حافظ على صلاتك، فهي صلتك بربنا.',
  dhikr: 'أكثر من الاستغفار والصلاة على النبي ﷺ.',
  kindSpeech:
    'ابتعد عن الألفاظ السيئة والشتائم، وحافظ على طيب كلامك؛ فالكلمة الطيبة صدقة، وجمال أخلاقك من جمال إيمانك.',
};

export const HEART_REMINDERS: HeartReminder[] = [
  {
    id: 'prayer',
    title: 'الصلاة',
    text: REMINDER_TEXTS.prayer,
  },
  {
    id: 'dhikr',
    title: 'الاستغفار والصلاة على النبي',
    text: REMINDER_TEXTS.dhikr,
  },
  {
    id: 'kindSpeech',
    title: 'الكلمة الطيبة وحسن الخلق',
    text: REMINDER_TEXTS.kindSpeech,
  },
];
