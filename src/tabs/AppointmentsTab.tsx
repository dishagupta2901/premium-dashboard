import { useState } from 'react'
import { Card, Skeleton, StatusBadge, formatTime } from '../components/ui'
import { useLiveData } from '../hooks/useLiveData'
import type { AppointmentStatus } from '../data/types'

const statuses: AppointmentStatus[] = ['Confirmed', 'Pending', 'Completed', 'Cancelled']

export function AppointmentsTab() {
  const { rows, loading } = useLiveData('appointments')
  const [status, setStatus] = useState<AppointmentStatus | 'All'>('All')

  const visible = rows.filter((a) => status === 'All' || a.status === status)
  const byDay = visible.reduce<Record<string, typeof rows>>((acc, a) => {
    const day = new Date(a.date).toLocaleDateString('en', { weekday: 'long', day: 'numeric', month: 'long' })
    ;(acc[day] ??= []).push(a)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statuses.map((s) => (
          <button key={s} onClick={() => setStatus(status === s ? 'All' : s)} className="text-left">
            <Card className={`transition hover:shadow-md ${status === s ? 'ring-2 ring-[var(--brand)]' : ''}`}>
              <StatusBadge status={s} />
              <p className="mt-3 text-3xl font-semibold tabular-nums text-slate-900 dark:text-white">{rows.filter((a) => a.status === s).length}</p>
            </Card>
          </button>
        ))}
      </div>

      <Card title={status === 'All' ? 'Upcoming schedule' : `${status} appointments`}>
        {loading ? <Skeleton rows={8} /> : (
          <div className="space-y-6">
            {Object.entries(byDay).map(([day, items]) => (
              <div key={day}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{day}</p>
                <ul className="divide-y divide-slate-100 rounded-xl border border-slate-100 dark:divide-slate-800 dark:border-slate-800">
                  {items.map((a) => (
                    <li key={a.id} className="flex flex-wrap items-center gap-4 px-4 py-3 text-sm">
                      <span className="w-14 font-semibold tabular-nums text-slate-900 dark:text-white">{formatTime(a.date)}</span>
                      <div className="min-w-40 flex-1">
                        <p className="font-medium text-slate-800 dark:text-slate-200">{a.client}</p>
                        <p className="text-xs text-slate-400">{a.service}</p>
                      </div>
                      <span className="text-slate-500">{a.staff}</span>
                      <StatusBadge status={a.status} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {visible.length === 0 && <p className="py-8 text-center text-sm text-slate-400">No appointments.</p>}
          </div>
        )}
      </Card>
    </div>
  )
}
