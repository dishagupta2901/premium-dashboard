import type { ReactNode } from 'react'

export interface Column<Row> {
  key: keyof Row & string
  label: string
  render?: (row: Row) => ReactNode
  align?: 'left' | 'right'
}

/** Generic table used by every dataset. */
export function DataTable<Row extends { id: string }>({ rows, columns, onRowClick }: { rows: Row[]; columns: Column<Row>[]; onRowClick?: (row: Row) => void }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-xs font-medium uppercase tracking-wide text-slate-500 dark:border-slate-800">
            {columns.map((c) => (
              <th key={c.key} className={`px-3 py-2.5 ${c.align === 'right' ? 'text-right' : ''}`}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} onClick={() => onRowClick?.(row)} className="cursor-pointer border-b border-slate-100 transition-colors hover:bg-slate-50 dark:border-slate-800/60 dark:hover:bg-slate-800/40">
              {columns.map((c) => (
                <td key={c.key} className={`px-3 py-3 text-slate-700 dark:text-slate-300 ${c.align === 'right' ? 'text-right tabular-nums' : ''}`}>
                  {c.render ? c.render(row) : String(row[c.key])}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr><td colSpan={columns.length} className="py-10 text-center text-slate-400">No records match your filters.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
