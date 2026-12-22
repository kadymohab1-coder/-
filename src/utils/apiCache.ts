/**
 * Lightweight in-memory JSON fetch cache with in-flight request deduplication.
 * Prevents duplicate concurrent API requests and reduces mobile network usage.
 */

interface CacheEntry {
  data: unknown;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheEntry>();
const inFlightRequests = new Map<string, Promise<unknown>>();
const MAX_CACHE_ENTRIES = 120;

export async function cachedFetchJson<T>(
  url: string,
  options: {ttlMs?: number; bypassCache?: boolean} = {}
): Promise<T> {
  const {ttlMs = 5 * 60 * 1000, bypassCache = false} = options;

  // Allow only https: (or same-origin relative) URLs
  if (!url.startsWith('https://') && !url.startsWith('/')) {
    throw new Error('Blocked unsafe request URL');
  }

  const now = Date.now();
  if (!bypassCache) {
    const cached = memoryCache.get(url);
    if (cached && cached.expiresAt > now) {
      return cached.data as T;
    }
    const pending = inFlightRequests.get(url);
    if (pending) {
      return pending as Promise<T>;
    }
  }

  const requestPromise = (async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        const err = new Error(`Request failed (${res.status})`) as Error & {status?: number};
        err.status = res.status;
        throw err;
      }
      const data = await res.json();
      if (memoryCache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = memoryCache.keys().next().value;
        if (oldestKey) memoryCache.delete(oldestKey);
      }
      memoryCache.set(url, {data, expiresAt: Date.now() + ttlMs});
      return data as T;
    } finally {
      inFlightRequests.delete(url);
    }
  })();

  inFlightRequests.set(url, requestPromise);
  return requestPromise;
}

export function clearApiCache(): void {
  memoryCache.clear();
  inFlightRequests.clear();
}
