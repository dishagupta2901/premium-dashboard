export type AppointmentStatus = 'Confirmed' | 'Pending' | 'Cancelled' | 'Completed'

export interface Client {
  id: string
  name: string
  email: string
  city: string
  plan: 'Basic' | 'Pro' | 'Enterprise'
  status: 'Active' | 'Inactive' | 'Lead'
  value: number
  joined: string
}

export interface Service {
  id: string
  name: string
  category: string
  price: number
  bookings: number
  rating: number
  status: 'Active' | 'Paused'
}

export interface Appointment {
  id: string
  client: string
  service: string
  staff: string
  date: string // ISO date-time
  status: AppointmentStatus
}

export interface Activity {
  id: string
  text: string
  time: string
}

export interface MonthlyMetric {
  id: string
  month: string
  revenue: number
  appointments: number
}

/** Map of dataset name -> row type. Each name maps to one sheet/range. */
export interface Datasets {
  clients: Client
  services: Service
  appointments: Appointment
  activity: Activity
  metrics: MonthlyMetric
}
export type DatasetName = keyof Datasets
