import type {ReciterOption, SurahDetail} from '../types';

export const RECITERS: ReciterOption[] = [
  {id: 'ar.alafasy', name: 'مشاري راشد العفاسي', style: 'مرتل'},
  {id: 'ar.husary', name: 'محمود خليل الحصري', style: 'مرتل'},
  {id: 'ar.abdulbasitmurattal', name: 'عبد الباسط عبد الصمد', style: 'مرتل'},
  {id: 'ar.minshawi', name: 'محمد صديق المنشاوي', style: 'مرتل'},
  {id: 'ar.mahermuaiqly', name: 'ماهر المعيقلي', style: 'مرتل'},
];

export function getSurahAudioUrl(reciterId: string, surahNumber: number): string {
  return `https://cdn.islamic.network/quran/audio-surah/128/${reciterId}/${surahNumber}.mp3`;
}

// Lightweight IndexedDB cache for complete offline Surah storage
const DB_NAME = 'noor_ramadan_quran_db';
const DB_VERSION = 1;
const STORE_NAME = 'surahs';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not supported'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {keyPath: 'number'});
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveSurahOffline(surah: SurahDetail): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(surah);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Graceful no-op if browser blocks IndexedDB (e.g. strict private mode)
  }
}

export async function getSurahOffline(surahNumber: number): Promise<SurahDetail | null> {
  try {
    const db = await openDb();
    return await new Promise<SurahDetail | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(surahNumber);
      req.onsuccess = () => resolve((req.result as SurahDetail) || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function listOfflineSurahNumbers(): Promise<number[]> {
  try {
    const db = await openDb();
    return await new Promise<number[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAllKeys();
      req.onsuccess = () =>
        resolve((req.result as number[]).filter((n) => typeof n === 'number'));
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function removeSurahOffline(surahNumber: number): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(surahNumber);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Graceful no-op
  }
}
