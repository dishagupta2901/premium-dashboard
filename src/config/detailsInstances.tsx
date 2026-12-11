import { StatusBadge, formatDate, formatMoney } from '../components/ui'
import type { DetailsConfig } from '../tabs/DetailsTab'

/** Instance 1 of the reusable Details tab */
export const clientsDetails: DetailsConfig<'clients'> = {
  dataset: 'clients',
  title: 'Clients',
  searchPlaceholder: 'Search by name, email or city…',
  searchKeys: ['name', 'email', 'city', 'id'],
  filters: [
    { key: 'status', label: 'Statuses' },
    { key: 'plan', label: 'Plans' },
    { key: 'city', label: 'Cities' },
  ],
  columns: [
    { key: 'name', label: 'Client', render: (r) => (
      <div>
        <p className="font-medium text-slate-900 dark:text-white">{r.name}</p>
        <p className="text-xs text-slate-400">{r.email}</p>
      </div>
    ) },
    { key: 'city', label: 'City' },
    { key: 'plan', label: 'Plan' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'value', label: 'Lifetime value', align: 'right', render: (r) => formatMoney(r.value) },
  ],
  titleKey: 'name',
  detailFields: [
    { key: 'id', label: 'Client ID' },
    { key: 'email', label: 'Email' },
    { key: 'city', label: 'City' },
    { key: 'plan', label: 'Plan' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'value', label: 'Lifetime value', render: (r) => formatMoney(r.value) },
    { key: 'joined', label: 'Customer since', render: (r) => formatDate(r.joined) },
  ],
}

/** Instance 2: same component, different dataset, fields and labels */
export const servicesDetails: DetailsConfig<'services'> = {
  dataset: 'services',
  title: 'Services',
  searchPlaceholder: 'Search services…',
  searchKeys: ['name', 'category'],
  filters: [
    { key: 'category', label: 'Categories' },
    { key: 'status', label: 'Statuses' },
  ],
  columns: [
    { key: 'name', label: 'Service', render: (r) => <span className="font-medium text-slate-900 dark:text-white">{r.name}</span> },
    { key: 'category', label: 'Category' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'bookings', label: 'Bookings', align: 'right' },
    { key: 'rating', label: 'Rating', align: 'right', render: (r) => `★ ${r.rating}` },
    { key: 'price', label: 'Price', align: 'right', render: (r) => formatMoney(r.price) },
  ],
  titleKey: 'name',
  detailFields: [
    { key: 'id', label: 'Service ID' },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price', render: (r) => formatMoney(r.price) },
    { key: 'bookings', label: 'Bookings' },
    { key: 'rating', label: 'Rating' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ],
}
