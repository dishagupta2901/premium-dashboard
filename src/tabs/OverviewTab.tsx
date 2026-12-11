import { CalendarCheck, CheckCircle2, Euro, Users } from 'lucide-react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card, KpiCard, Skeleton, formatMoney } from '../components/ui'
import { useLiveData } from '../hooks/useLiveData'

const tooltipStyle = { borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12, boxShadow: '0 4px 12px rgb(0 0 0 / 0.06)' }

export function OverviewTab() {
  const clients = useLiveData('clients')
  const appointments = useLiveData('appointments')
  const metrics = useLiveData('metrics')
  const activity = useLiveData('activity')

  const active = clients.rows.filter((c) => c.status === 'Active').length
  const appts = appointments.rows
  const confirmed = appts.filter((a) => a.status === 'Confirmed' || a.status === 'Completed').length
  const revenue = metrics.rows.at(-1)?.revenue ?? 0

  const byService = Object.entries(
    appts.reduce<Record<string, number>>((acc, a) => ({ ...acc, [a.service]: (acc[a.service] ?? 0) + 1 }), {}),
  ).map(([service, count]) => ({ service: service.split(' ')[0], count }))

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Active clients" value={String(active)} delta={8.2} icon={Users} />
        <KpiCard label="Appointments this week" value={String(appts.length)} delta={12.5} icon={CalendarCheck} />
        <KpiCard label="Confirmation rate" value={`${appts.length ? Math.round((confirmed / appts.length) * 100) : 0}%`} delta={-1.8} icon={CheckCircle2} />
        <KpiCard label="Revenue this month" value={formatMoney(revenue)} delta={15.3} icon={Euro} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Revenue" className="lg:col-span-2">
          {metrics.loading ? <Skeleton rows={6} /> : (
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={metrics.rows} margin={{ left: -10, right: 8 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--brand)" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="var(--brand)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#e2e8f0" strokeOpacity={0.6} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" tickFormatter={(v) => `€${v / 1000}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => formatMoney(Number(v))} />
                <Area type="monotone" dataKey="revenue" stroke="var(--brand)" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card title="Recent activity">
          {activity.loading ? <Skeleton /> : (
            <ul className="space-y-4">
              {activity.rows.slice(0, 6).map((e) => (
                <li key={e.id} className="flex gap-3 text-sm">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--brand)]" />
                  <div>
                    <p className="text-slate-700 dark:text-slate-300">{e.text}</p>
                    <p className="text-xs text-slate-400">{new Date(e.time).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card title="Appointments by service">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={byService} margin={{ left: -20 }}>
            <CartesianGrid vertical={false} stroke="#e2e8f0" strokeOpacity={0.6} />
            <XAxis dataKey="service" tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'var(--brand-soft)' }} />
            <Bar dataKey="count" fill="var(--brand)" radius={[6, 6, 0, 0]} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
