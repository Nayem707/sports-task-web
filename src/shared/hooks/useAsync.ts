import { useCallback, useEffect, useState } from 'react'
import { normalizeError, type ApiError } from '@/shared/api/errors'

type AsyncState<T> = {
  data: T | null
  error: ApiError | null
  status: 'idle' | 'loading' | 'success' | 'error'
}

export function useAsync<T>(loader: () => Promise<T>, deps: unknown[]): AsyncState<T> & { reload: () => void } {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    error: null,
    status: 'loading',
  })
  const [tick, setTick] = useState(0)

  const reload = useCallback(() => {
    setState((current) => ({ ...current, status: 'loading', error: null }))
    setTick((value) => value + 1)
  }, [])

  useEffect(() => {
    let cancelled = false
    loader()
      .then((data) => {
        if (!cancelled) setState({ data, error: null, status: 'success' })
      })
      .catch((error: unknown) => {
        if (!cancelled) setState({ data: null, error: normalizeError(error), status: 'error' })
      })
    return () => {
      cancelled = true
    }
    // The caller owns dependency identity; tick forces reload.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick])

  return { ...state, reload }
}
