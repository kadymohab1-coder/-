import {doc, getDoc, serverTimestamp, setDoc, updateDoc} from 'firebase/firestore';
import type {User} from 'firebase/auth';
import {db, handleFirestoreError, OperationType} from '../firebase';
import type {
  AchievementSyncPayload,
  AppTheme,
  AyahBookmark,
  DailyTask,
  HadithItem,
  KhatmaPlan,
  LastReadPosition,
  TasbihSession,
} from '../types';

export interface SyncPayload {
  theme: AppTheme;
  fontSize: number;
  cityId: string;
  methodId: number;
  surahBookmarks: number[];
  ayahBookmarks: AyahBookmark[];
  azkarFavorites: string[];
  duaFavorites: string[];
  hadithFavorites: HadithItem[];
  khatmaPlans: KhatmaPlan[];
  activeKhatmaId: string;
  tasks: DailyTask[];
  tasbihSessions: TasbihSession[];
  lastRead: LastReadPosition | null;
  achievements?: AchievementSyncPayload;
}

export async function ensureUserProfile(user: User): Promise<void> {
  const path = `users/${user.uid}/private/profile`;
  const ref = doc(db, 'users', user.uid, 'private', 'profile');
  try {
    const snap = await getDoc(ref);
    const displayName = (user.displayName || 'مستخدم نور رمضان').slice(0, 120);
    const email = (user.email || '').slice(0, 200);
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerId: user.uid,
        displayName,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        displayName,
        email,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function pushSyncState(user: User, payload: SyncPayload): Promise<void> {
  const path = `users/${user.uid}/sync/state`;
  const ref = doc(db, 'users', user.uid, 'sync', 'state');

  const safeData: Record<string, unknown> = {
    ownerId: user.uid,
    theme: payload.theme === 'light' ? 'light' : 'dark',
    fontSize: Math.min(48, Math.max(16, Number(payload.fontSize) || 26)),
    cityId: (payload.cityId || 'cairo').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'cairo',
    methodId: Math.min(99, Math.max(0, Number(payload.methodId) || 5)),
    surahBookmarks: payload.surahBookmarks.filter((n) => typeof n === 'number').slice(0, 114),
    ayahBookmarks: payload.ayahBookmarks.slice(0, 100),
    azkarFavorites: payload.azkarFavorites.filter((s) => typeof s === 'string').slice(0, 100),
    duaFavorites: payload.duaFavorites.filter((s) => typeof s === 'string').slice(0, 100),
    hadithFavorites: payload.hadithFavorites.slice(0, 100),
    khatmaPlans: payload.khatmaPlans.slice(0, 10),
    activeKhatmaId:
      (payload.activeKhatmaId || 'khatma-main').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128) ||
      'khatma-main',
    tasks: payload.tasks.slice(0, 100),
    tasbihSessions: payload.tasbihSessions.slice(0, 100),
    updatedAt: serverTimestamp(),
  };

  if (payload.lastRead) {
    safeData.lastRead = {
      surahNumber: payload.lastRead.surahNumber,
      surahName: payload.lastRead.surahName.slice(0, 100),
      ayahNumber: payload.lastRead.ayahNumber,
      totalAyahs: payload.lastRead.totalAyahs,
      updatedAt: String(payload.lastRead.updatedAt).slice(0, 64),
    };
  }

  if (payload.achievements) {
    safeData.achievements = {
      unlockedIds: payload.achievements.unlockedIds.filter((s) => typeof s === 'string').slice(0, 30),
      quranReadDates: payload.achievements.quranReadDates.filter((s) => typeof s === 'string').slice(-120),
      activeDates: payload.achievements.activeDates.filter((s) => typeof s === 'string').slice(-120),
      celebratedIds: payload.achievements.celebratedIds.filter((s) => typeof s === 'string').slice(0, 30),
    };
  }

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, safeData);
    } else {
      const {ownerId: _omit, ...updateFields} = safeData;
      void _omit;
      await updateDoc(ref, updateFields);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function pullSyncState(user: User): Promise<Partial<SyncPayload> | null> {
  const path = `users/${user.uid}/sync/state`;
  const ref = doc(db, 'users', user.uid, 'sync', 'state');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      theme: data.theme === 'light' ? 'light' : 'dark',
      fontSize: typeof data.fontSize === 'number' ? data.fontSize : 26,
      cityId: typeof data.cityId === 'string' ? data.cityId : 'cairo',
      methodId: typeof data.methodId === 'number' ? data.methodId : 5,
      surahBookmarks: Array.isArray(data.surahBookmarks) ? data.surahBookmarks : [],
      ayahBookmarks: Array.isArray(data.ayahBookmarks) ? data.ayahBookmarks : [],
      azkarFavorites: Array.isArray(data.azkarFavorites) ? data.azkarFavorites : [],
      duaFavorites: Array.isArray(data.duaFavorites) ? data.duaFavorites : [],
      hadithFavorites: Array.isArray(data.hadithFavorites) ? data.hadithFavorites : [],
      khatmaPlans: Array.isArray(data.khatmaPlans) ? data.khatmaPlans : [],
      activeKhatmaId: typeof data.activeKhatmaId === 'string' ? data.activeKhatmaId : 'khatma-main',
      tasks: Array.isArray(data.tasks) ? data.tasks : [],
      tasbihSessions: Array.isArray(data.tasbihSessions) ? data.tasbihSessions : [],
      lastRead: data.lastRead ?? null,
      achievements:
        data.achievements && typeof data.achievements === 'object'
          ? {
              unlockedIds: Array.isArray(data.achievements.unlockedIds)
                ? data.achievements.unlockedIds
                : [],
              quranReadDates: Array.isArray(data.achievements.quranReadDates)
                ? data.achievements.quranReadDates
                : [],
              activeDates: Array.isArray(data.achievements.activeDates)
                ? data.achievements.activeDates
                : [],
              celebratedIds: Array.isArray(data.achievements.celebratedIds)
                ? data.achievements.celebratedIds
                : [],
            }
          : undefined,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}
