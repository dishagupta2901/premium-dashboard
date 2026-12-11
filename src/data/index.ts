import type { DataSource } from './DataSource'
import { ApiDataSource } from './ApiDataSource'
import { SampleDataSource } from './SampleDataSource'

/** Set VITE_API_URL to use the live Google Sheets backend; otherwise sample data is used. */
const apiUrl = import.meta.env.VITE_API_URL as string | undefined
export const dataSource: DataSource = apiUrl ? new ApiDataSource(apiUrl) : new SampleDataSource()

/** How often the UI re-fetches (ms). */
export const REFRESH_INTERVAL = Number(import.meta.env.VITE_REFRESH_MS ?? 10000)
