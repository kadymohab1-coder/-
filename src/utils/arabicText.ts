/**
 * Arabic text normalization utilities for accurate Quran surah & ayah search.
 */

const ARABIC_DIACRITICS_REGEX =
  /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED\u0640]/g;

export function normalizeArabic(input: string): string {
  return input
    .toLowerCase()
    .replace(ARABIC_DIACRITICS_REGEX, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripArabicDiacritics(input: string): string {
  return input.replace(ARABIC_DIACRITICS_REGEX, '').replace(/\s+/g, ' ').trim();
}

/**
 * Generates ordered API search candidates for AlQuran Cloud `quran-simple-clean`.
 * Handles diacritics and common Arabic typing variations like trailing ه ↔ ة
 * (e.g., "الصلاه" → "الصلاة", "ليله القدر" → "ليلة القدر").
 */
export function buildQuranSearchCandidates(rawQuery: string): string[] {
  const trimmed = rawQuery.trim().replace(/\s+/g, ' ');
  if (!trimmed) return [];

  const seen = new Set<string>();
  const add = (value: string) => {
    const clean = value.trim().replace(/\s+/g, ' ');
    if (clean.length >= 2 && !seen.has(clean)) {
      seen.add(clean);
    }
  };

  const stripped = stripArabicDiacritics(trimmed);
  add(trimmed);
  add(stripped);

  // Convert word-ending ه -> ة (e.g. "الصلاه" -> "الصلاة", "الرحمه" -> "الرحمة")
  const haaToTaa = stripped
    .split(' ')
    .map((word) => (word.length >= 3 && word.endsWith('ه') ? `${word.slice(0, -1)}ة` : word))
    .join(' ');
  add(haaToTaa);

  // Convert word-ending ة -> ه just in case
  const taaToHaa = stripped
    .split(' ')
    .map((word) => (word.length >= 3 && word.endsWith('ة') ? `${word.slice(0, -1)}ه` : word))
    .join(' ');
  add(taaToHaa);

  // Normalize alef variants to plain ا (helps with hamza mismatches)
  const plainAlef = stripped.replace(/[أإآٱ]/g, 'ا');
  add(plainAlef);

  const plainAlefHaaToTaa = haaToTaa.replace(/[أإآٱ]/g, 'ا');
  add(plainAlefHaaToTaa);

  return Array.from(seen);
}
