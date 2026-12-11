import { useEffect, useState } from 'react'
import { dataSource, REFRESH_INTERVAL } from '../data'
import type { DatasetName, Datasets } from '../data/types'

/** Loads a dataset and re-fetches it on an interval, so the screen updates without a page refresh. */
export function useLiveData<K extends DatasetName>(dataset: K) {
  const [rows, setRows] = useState<Datasets[K][]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    const load = () =>
      dataSource
        .getRows(dataset)
        .then((r) => {
          if (!alive) return
          setRows(r)
          setError(null)
          window.dispatchEvent(new Event('data-updated'))
        })
        .catch((e: Error) => alive && setError(e.message))
        .finally(() => alive && setLoading(false))
    load()
    const t = setInterval(load, REFRESH_INTERVAL)
    return () => {
      alive = false
      clearInterval(t)
    }
  }, [dataset])

  return { rows, loading, error }
}
