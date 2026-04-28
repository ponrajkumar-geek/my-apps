import type { AppEntry } from '../types'

interface Props {
  app: AppEntry
}

export function AppCard({ app }: Props) {
  const hasUrl = app.url && app.url.length > 0
  const bgColor = app.color || '#2563eb'

  const content = (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-shadow border border-slate-200 dark:border-slate-700 active:scale-[0.98] transition-transform">
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
        style={{ backgroundColor: `${bgColor}20`, color: bgColor }}
      >
        {app.icon || '📱'}
      </div>
      <div className="flex-1 min-w-0 text-left">
        <h3 className="font-semibold text-slate-900 dark:text-slate-100 truncate">{app.name}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{app.description}</p>
        <div className="flex items-center gap-2 mt-1 text-xs text-slate-400 dark:text-slate-500">
          {app.version && <span>v{app.version}</span>}
          {app.version && hasUrl && <span>·</span>}
          {!hasUrl && <span className="text-amber-600 dark:text-amber-400">Not deployed yet</span>}
        </div>
      </div>
      {hasUrl && (
        <svg className="w-5 h-5 text-slate-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      )}
    </div>
  )

  if (!hasUrl) {
    return <div className="opacity-60 cursor-not-allowed">{content}</div>
  }

  return (
    <a href={app.url} target="_blank" rel="noopener noreferrer" className="block">
      {content}
    </a>
  )
}
