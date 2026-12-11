import { Search } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { Card, Skeleton } from '../components/ui'
import { DataTable, type Column } from '../components/DataTable'
import { DetailDrawer } from '../components/DetailDrawer'
import { useLiveData } from '../hooks/useLiveData'
import type { DatasetName, Datasets } from '../data/types'

/**
 * Everything that differs between instances of the Details tab lives in this config.
 * New dataset = new config object (see config/detailsInstances.tsx). No component changes.
 */
export interface DetailsConfig<K extends DatasetName> {
  dataset: K
  title: string
  searchPlaceholder: string
  searchKeys: (keyof Datasets[K] & string)[]
  filters: { key: keyof Datasets[K] & string; label: string }[]
  columns: Column<Datasets[K]>[]
  titleKey: keyof Datasets[K] & string
  detailFields: { key: keyof Datasets[K] & string; label: string; render?: (row: Datasets[K]) => ReactNode }[]
}

export function DetailsTab<K extends DatasetName>({ config }: { config: DetailsConfig<K> }) {
  const { rows, loading } = useLiveData(config.dataset)
  const [query, setQuery] = useState('')
  const [filterValues, setFilterValues] = useState<Record<string, string>>({})
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const options = useMemo(
    () => Object.fromEntries(config.filters.map((f) => [f.key, [...new Set(rows.map((r) => String(r[f.key])))].sort()])),
    [rows, config.filters],
  )

  const visible = rows.filter((r) => {
    const q = query.trim().toLowerCase()
    const matchesQuery = !q || config.searchKeys.some((k) => String(r[k]).toLowerCase().includes(q))
    const matchesFilters = Object.entries(filterValues).every(([k, v]) => !v || String(r[k as keyof typeof r]) === v)
    return matchesQuery && matchesFilters
  })

  const selected = rows.find((r) => r.id === selectedId)

  return (
    <>
      <Card>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={config.searchPlaceholder}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand-soft)] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </div>
          {config.filters.map((f) => (
            <select
              key={f.key}
              value={filterValues[f.key] ?? ''}
              onChange={(e) => setFilterValues((s) => ({ ...s, [f.key]: e.target.value }))}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-[var(--brand)] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option value="">All {f.label.toLowerCase()}</option>
              {options[f.key]?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ))}
        </div>
        {loading ? <Skeleton rows={8} /> : <DataTable rows={visible} columns={config.columns} onRowClick={(r) => setSelectedId(r.id)} />}
        <p className="mt-3 text-xs text-slate-400">{visible.length} of {rows.length} records</p>
      </Card>

      <DetailDrawer title={selected ? String(selected[config.titleKey]) : ''} open={!!selected} onClose={() => setSelectedId(null)}>
        {selected && (
          <dl className="divide-y divide-slate-100 dark:divide-slate-800">
            {config.detailFields.map((f) => (
              <div key={f.key} className="flex justify-between gap-4 py-3 text-sm">
                <dt className="text-slate-500">{f.label}</dt>
                <dd className="text-right font-medium text-slate-900 dark:text-slate-100">{f.render ? f.render(selected) : String(selected[f.key])}</dd>
              </div>
            ))}
          </dl>
        )}
      </DetailDrawer>
    </>
  )
}
