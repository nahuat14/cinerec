import { useEffect, useState } from 'react'
import { api } from '../services/api.js'

export function useApi(path, { fallback = null, enabled = true } = {}) {
  const key = enabled ? path : null
  const [state, setState] = useState({ key: null, data: fallback, error: null })

  useEffect(() => {
    if (!key) return undefined

    const controller = new AbortController()

    api
      .get(key, { signal: controller.signal })
      .then((result) => setState({ key, data: result, error: null }))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setState({ key, data: fallback, error: err })
        }
      })

    return () => controller.abort()
  }, [key, fallback])

  const isCurrent = state.key === key

  return {
    data: isCurrent ? state.data : fallback,
    loading: Boolean(key) && !isCurrent,
    error: isCurrent ? state.error : null,
  }
}

export default useApi
