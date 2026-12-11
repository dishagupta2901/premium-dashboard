import { Menu, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { applyBrand, brands } from './config/branding'
import { tabs } from './config/tabs'
import { LiveIndicator } from './components/LiveIndicator'

const enabledTabs = tabs.filter((t) => t.enabled)

export default function App() {
  const [active, setActive] = useState(enabledTabs[0]?.id)
  const [brand, setBrand] = useState(brands[0])
  const [dark, setDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => applyBrand(brand), [brand])
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const tab = enabledTabs.find((t) => t.id === active) ?? enabledTabs[0]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-slate-200 bg-white p-4 transition-transform dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-8 flex items-center gap-3 px-2">
          {brand.logoUrl ? (
            <img src={brand.logoUrl} alt="" className="h-9 w-9 rounded-xl" />
          ) : (
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--brand)] font-semibold text-white">{brand.name[0]}</span>
          )}
          <span className="font-semibold tracking-tight">{brand.name}</span>
        </div>

        <nav className="space-y-1">
          {enabledTabs.map((t) => (
            <button
              key={t.id}
              onClick={() => { setActive(t.id); setMenuOpen(false) }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                t.id === tab?.id
                  ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              <t.icon size={18} /> {t.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <p className="px-2 text-xs font-medium uppercase tracking-wide text-slate-400">Branding (demo)</p>
          <div className="flex gap-2 px-2">
            {brands.map((b) => (
              <button key={b.id} title={b.name} onClick={() => setBrand(b)} style={{ background: b.color }}
                className={`h-6 w-6 rounded-full ring-offset-2 dark:ring-offset-slate-900 ${b.id === brand.id ? 'ring-2 ring-slate-400' : ''}`} />
            ))}
          </div>
          <button onClick={() => setDark(!dark)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
            {dark ? <Sun size={18} /> : <Moon size={18} />} {dark ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </aside>

      {menuOpen && <div onClick={() => setMenuOpen(false)} className="fixed inset-0 z-20 bg-slate-900/30 lg:hidden" />}

      <main className="lg:pl-64">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-slate-50/80 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
          <div className="flex items-center gap-3">
            <button onClick={() => setMenuOpen(true)} className="lg:hidden"><Menu size={20} /></button>
            <h1 className="text-xl font-semibold tracking-tight">{tab?.label}</h1>
          </div>
          <LiveIndicator />
        </header>
        <div className="mx-auto max-w-7xl p-6">{tab?.render()}</div>
      </main>
    </div>
  )
}
