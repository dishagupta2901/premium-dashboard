import { Briefcase, CalendarDays, LayoutDashboard, Users, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { OverviewTab } from '../tabs/OverviewTab'
import { DetailsTab } from '../tabs/DetailsTab'
import { AppointmentsTab } from '../tabs/AppointmentsTab'
import { clientsDetails, servicesDetails } from './detailsInstances'

export interface TabDef {
  id: string
  label: string
  icon: LucideIcon
  enabled: boolean
  render: () => ReactNode
}

/**
 * Tab registry. Turn a tab off with `enabled: false`.
 * Add a new Details instance: create a config in detailsInstances.tsx and add one line here.
 */
export const tabs: TabDef[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, enabled: true, render: () => <OverviewTab /> },
  { id: 'clients', label: 'Clients', icon: Users, enabled: true, render: () => <DetailsTab config={clientsDetails} /> },
  { id: 'services', label: 'Services', icon: Briefcase, enabled: true, render: () => <DetailsTab config={servicesDetails} /> },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays, enabled: true, render: () => <AppointmentsTab /> },
]
