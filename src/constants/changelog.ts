export interface ChangelogEntry {
  version: string
  date: string
  changes: { summary: string; files: string[] }[]
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '0.1.0',
    date: '2026-04-28',
    changes: [
      { summary: 'Initial launch — app launcher with search and PWA install', files: ['src/App.tsx', 'src/data/apps.json'] },
    ],
  },
]
