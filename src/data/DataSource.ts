import type { DatasetName, Datasets } from './types'

/**
 * The UI only talks to this interface. Swap the implementation
 * (sample data, Google Sheets via backend, REST API, DB) without touching components.
 */
export interface DataSource {
  getRows<K extends DatasetName>(dataset: K): Promise<Datasets[K][]>
}
