import type { DataSource } from './DataSource'
import type { DatasetName, Datasets } from './types'

/**
 * Reads from the Modal backend (backend/modal_app.py), which reads Google Sheets
 * with a service account. The browser never sees Google credentials.
 */
export class ApiDataSource implements DataSource {
  private baseUrl: string
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  async getRows<K extends DatasetName>(dataset: K): Promise<Datasets[K][]> {
    const res = await fetch(`${this.baseUrl}/api/data/${dataset}`)
    if (!res.ok) throw new Error(`Failed to load ${dataset}: ${res.status}`)
    return res.json()
  }
}
