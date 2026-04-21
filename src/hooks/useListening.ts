import { useState, useEffect } from 'react'
import type { NowPlaying } from '../types'

const API_BASE = import.meta.env.DEV
  ? 'http://localhost:8787'
  : 'https://rightnow.nabeel-rightnow.workers.dev'

export function useListening() {
  const [data, setData] = useState<NowPlaying | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchListening = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/listening`)
      if (!res.ok) throw new Error('Fetch failed')
      const json = await res.json()
      setData(json)
      setError(null)
    } catch (err) {
      setError('Could not load listening data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchListening()
    const interval = setInterval(fetchListening, 30000)
    return () => clearInterval(interval)
  }, [])

  return { data, loading, error }
}