import { useEffect, useState } from 'react'
import { fetchCollection, isSupabaseConfigured } from '../lib/content.js'

export function usePublicCollection(table, fallbackData = [], options = {}) {
  const [data, setData] = useState(fallbackData)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    if (!isSupabaseConfigured) {
      setData(fallbackData)
      setLoading(false)
      return () => { active = false }
    }
    setLoading(true)
    setError('')
    fetchCollection(table, options).then(({ data: rows, error: fetchError }) => {
      if (!active) return
      if (fetchError) {
        setError('We could not load this information right now. Please try again shortly.')
      } else {
        setData(rows || [])
      }
      setLoading(false)
    }).catch(() => {
      if (!active) return
      setError('We could not load this information right now. Please try again shortly.')
      setLoading(false)
    })
    return () => { active = false }
  // The static list is a stable module constant in callers; query options are
  // primitive settings. This refetches when the table or limit changes.
  }, [table, options.limit, options.upcomingOnly])

  return { data, loading, error }
}
