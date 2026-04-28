export interface AppEntry {
  id: string
  name: string
  description: string
  url: string
  repo?: string
  icon?: string
  color?: string
  version?: string
  addedAt: string
  updatedAt: string
}

export interface AppsData {
  apps: AppEntry[]
}
