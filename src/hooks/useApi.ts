import { useCallback, useEffect, useRef, useState } from 'react'
import { isApiConfigured } from '../services/apiClient'

interface UseApiOptions<T> {
  /** Used when the API is unconfigured, errors, or returns nothing usable. */
  fallback?: T
  /** Skip the request entirely (e.g. waiting on a route param). */
  enabled?: boolean
}

interface UseApiResult<T> {
  data: T | undefined
  loading: boolean
  error: string | null
  /** True when `data` came from the local fallback rather than the API. */
  isFallback: boolean
  refetch: () => void
}

/**
 * Runs an async service call and tracks loading/error state. Aborts in-flight
 * requests on unmount or dependency change, and degrades to `fallback` so the
 * storefront keeps rendering when the backend is unreachable.
 */
export function useApi<T>(
  fetcher: (signal: AbortSignal) => Promise<T>,
  deps: unknown[],
  options: UseApiOptions<T> = {}
): UseApiResult<T> {
  const { fallback, enabled = true } = options

  const [data, setData] = useState<T | undefined>(fallback)
  const [loading, setLoading] = useState(enabled && isApiConfigured())
  const [error, setError] = useState<string | null>(null)
  const [isFallback, setIsFallback] = useState(!isApiConfigured())
  const [nonce, setNonce] = useState(0)

  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  const refetch = useCallback(() => setNonce((n) => n + 1), [])

  useEffect(() => {
    if (!enabled) return

    if (!isApiConfigured()) {
      setData(fallback)
      setIsFallback(true)
      setLoading(false)
      return
    }

    const controller = new AbortController()
    let active = true

    setLoading(true)
    setError(null)

    fetcherRef
      .current(controller.signal)
      .then((result) => {
        if (!active) return
        const isEmptyArray = Array.isArray(result) && result.length === 0
        if (result === undefined || result === null || isEmptyArray) {
          setData(fallback)
          setIsFallback(fallback !== undefined)
        } else {
          setData(result)
          setIsFallback(false)
        }
      })
      .catch((err: Error) => {
        if (!active || err.name === 'AbortError') return
        setError(err.message)
        setData(fallback)
        setIsFallback(fallback !== undefined)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
      controller.abort()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, enabled, nonce])

  return { data, loading, error, isFallback, refetch }
}
