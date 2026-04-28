import { useMemo, useState } from 'react'
import appsData from './data/apps.json'
import type { AppsData } from './types'
import { AppCard } from './components/AppCard'

export default function App() {
  const [query, setQuery] = useState('')
  const data = appsData as AppsData

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const sorted = [...data.apps].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    if (!q) return sorted
    return sorted.filter(
      (a) => a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
    )
  }, [data.apps, query])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
        <header className="mb-6">
          <h1 className="text-3xl font-bold">My Apps</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {data.apps.length} {data.apps.length === 1 ? 'app' : 'apps'} · tap to open
          </p>
        </header>

        <div className="mb-4 sticky top-2 z-10">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps…"
            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
        </div>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-500 dark:text-slate-400">
              No apps match "{query}"
            </div>
          ) : (
            filtered.map((app) => <AppCard key={app.id} app={app} />)
          )}
        </div>

        <footer className="mt-10 text-center text-xs text-slate-400 dark:text-slate-500">
          v{__APP_VERSION__} · built {__BUILD_DATE__.slice(0, 10)}
        </footer>
      </div>
    </div>
  )
}
