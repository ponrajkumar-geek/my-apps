export interface ChangelogEntry {
  version: string
  date: string
  changes: { summary: string; files: string[] }[]
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '0.1.3',
    date: '2026-04-28',
    changes: [
      { summary: 'PWA polls every 60 s — updates appear on all devices without manual refresh', files: ['src/components/ui/UpdatePrompt.tsx'] },
    ],
  },
  {
    version: '0.1.2',
    date: '2026-04-28',
    changes: [
      { summary: 'Add live URLs for HomeStock and Task Manager', files: ['src/data/apps.json'] },
    ],
  },
  {
    version: '0.1.1',
    date: '2026-04-28',
    changes: [
      { summary: 'Add HomeStock to launcher', files: ['src/data/apps.json'] },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-04-28',
    changes: [
      { summary: 'Initial launch — app launcher with search and PWA install', files: ['src/App.tsx', 'src/data/apps.json'] },
    ],
  },
]
