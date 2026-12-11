import { useEffect, useState } from 'react'

/** "● Live · updated 4s ago" — listens for the event fired by useLiveData. */
export function LiveIndicator() {
  const [last, setLast] = useState(Date.now())
  const [, tick] = useState(0)
  useEffect(() => {
    const onUpdate = () => setLast(Date.now())
    window.addEventListener('data-updated', onUpdate)
    const t = setInterval(() => tick((n) => n + 1), 1000)
    return () => {
      window.removeEventListener('data-updated', onUpdate)
      clearInterval(t)
    }
  }, [])
  const secs = Math.max(0, Math.round((Date.now() - last) / 1000))
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      Live · updated {secs}s ago
    </span>
  )
}
