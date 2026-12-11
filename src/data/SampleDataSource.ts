import type { DataSource } from './DataSource'
import type { Activity, Appointment, AppointmentStatus, Client, DatasetName, Datasets, MonthlyMetric, Service } from './types'

// Small seeded RNG so sample data is stable between reloads
let seed = 42
const rand = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)]

const first = ['Aarav', 'Meera', 'Liam', 'Sofia', 'Noah', 'Ananya', 'Emma', 'Kabir', 'Olivia', 'Ishaan', 'Mia', 'Lucas', 'Zara', 'Ethan', 'Riya']
const last = ['Sharma', 'Müller', 'Smith', 'Patel', 'García', 'Rossi', 'Khan', 'Brown', 'Nair', 'Weber']
const cities = ['Berlin', 'Munich', 'Mumbai', 'London', 'Amsterdam', 'Bengaluru', 'Vienna', 'Zurich']
const staff = ['Dr. Klein', 'Dr. Mehta', 'Anna Lee', 'Tom Becker']
const serviceNames = ['Initial Consultation', 'Follow-up Session', 'Strategy Workshop', 'Annual Review', 'Onboarding Call', 'Premium Assessment']

const clients: Client[] = Array.from({ length: 48 }, (_, i) => {
  const name = `${pick(first)} ${pick(last)}`
  return {
    id: `C-${1001 + i}`,
    name,
    email: `${name.toLowerCase().replace(/[^a-z]+/g, '.')}@example.com`,
    city: pick(cities),
    plan: pick(['Basic', 'Pro', 'Enterprise'] as const),
    status: pick(['Active', 'Active', 'Active', 'Inactive', 'Lead'] as const),
    value: Math.round(500 + rand() * 9500),
    joined: new Date(2025, Math.floor(rand() * 12), 1 + Math.floor(rand() * 28)).toISOString(),
  }
})

const services: Service[] = serviceNames.map((name, i) => ({
  id: `S-${201 + i}`,
  name,
  category: pick(['Consulting', 'Assessment', 'Support']),
  price: Math.round(80 + rand() * 420),
  bookings: Math.round(20 + rand() * 180),
  rating: Math.round((3.8 + rand() * 1.2) * 10) / 10,
  status: rand() > 0.15 ? 'Active' : 'Paused',
}))

const now = new Date()
const appointments: Appointment[] = Array.from({ length: 36 }, (_, i) => {
  const d = new Date(now)
  d.setDate(d.getDate() + Math.floor(rand() * 7) - 1)
  d.setHours(9 + Math.floor(rand() * 8), rand() > 0.5 ? 30 : 0, 0, 0)
  return {
    id: `A-${3001 + i}`,
    client: pick(clients).name,
    service: pick(serviceNames),
    staff: pick(staff),
    date: d.toISOString(),
    status: pick(['Confirmed', 'Confirmed', 'Completed', 'Completed', 'Completed', 'Pending', 'Cancelled'] as const),
  }
}).sort((a, b) => a.date.localeCompare(b.date))

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const metrics: MonthlyMetric[] = months.map((month, i) => ({
  id: month,
  month,
  revenue: Math.round(18000 + i * 1800 + rand() * 6000),
  appointments: Math.round(120 + i * 9 + rand() * 40),
}))

const activity: Activity[] = Array.from({ length: 6 }, (_, i) => ({
  id: `E-${i}`,
  text: `${pick(clients).name} booked ${pick(serviceNames)}`,
  time: new Date(now.getTime() - (i + 1) * 23 * 60000).toISOString(),
}))

/** Simulates new rows arriving in the sheet, so the live refresh is visible in demos. */
function simulateChange() {
  const a = pick(appointments)
  const next: AppointmentStatus = pick(['Confirmed', 'Completed', 'Pending'])
  if (a.status !== next) {
    a.status = next
    activity.unshift({ id: `E-${Date.now()}`, text: `${a.client} – ${a.service} is now ${next.toLowerCase()}`, time: new Date().toISOString() })
    activity.length = Math.min(activity.length, 8)
  }
  metrics[metrics.length - 1].revenue += Math.round(rand() * 400)
}

const store: { [K in DatasetName]: Datasets[K][] } = { clients, services, appointments, activity, metrics }

export class SampleDataSource implements DataSource {
  async getRows<K extends DatasetName>(dataset: K): Promise<Datasets[K][]> {
    if (dataset === 'activity') simulateChange()
    await new Promise((r) => setTimeout(r, 150))
    return structuredClone(store[dataset])
  }
}
