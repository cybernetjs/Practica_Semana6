import { useState, useEffect, useCallback } from 'react'

const useFetch = (fetchFn, deps = [], immediate = true) => {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(immediate)
  const [error, setError]     = useState(null)

  const execute = useCallback(async (signal) => {
    setLoading(true)
    setError(null)

    try {
      const result = await fetchFn()

      if (signal?.aborted) return

      setData(result)
    } catch (err) {
      if (signal?.aborted) return
      setError(err.message || 'Error inesperado')
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }, deps)

  useEffect(() => {
    if (!immediate) return

    const controller = new AbortController()
    execute(controller.signal)

    return () => controller.abort()
  }, [execute])

  const refetch = useCallback(() => {
    const controller = new AbortController()
    execute(controller.signal)
    return () => controller.abort()
  }, [execute])

  return { data, loading, error, refetch }
}

export default useFetch
