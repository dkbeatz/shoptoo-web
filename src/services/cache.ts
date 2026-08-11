/**
 * Small in-flight + TTL cache for read-only catalogue calls.
 *
 * Without this, every component that mounts a catalogue hook (products appear
 * on the home page, category page, search, product detail…) issues its own
 * request on every navigation.
 */

interface Entry<T> {
  expires: number
  promise: Promise<T>
}

const store = new Map<string, Entry<unknown>>()

const DEFAULT_TTL_MS = 60_000

export function cached<T>(key: string, factory: () => Promise<T>, ttlMs = DEFAULT_TTL_MS): Promise<T> {
  const now = Date.now()
  const hit = store.get(key)
  if (hit && hit.expires > now) return hit.promise as Promise<T>

  const promise = factory().catch((err) => {
    // Never cache failures — the next caller should retry.
    store.delete(key)
    throw err
  })

  store.set(key, { expires: now + ttlMs, promise })
  return promise
}

/** Drop cached entries (all, or those whose key starts with `prefix`). */
export function invalidateCache(prefix?: string) {
  if (!prefix) {
    store.clear()
    return
  }
  for (const key of store.keys()) {
    if (key.startsWith(prefix)) store.delete(key)
  }
}
