import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { PlatformConfig } from '../../types'
import { defaultPlatformConfig } from '../../data/mock'

interface PlatformContextType {
  config: PlatformConfig
  updateConfig: <K extends keyof PlatformConfig>(section: K, value: PlatformConfig[K]) => void
  saveConfig: () => void
  resetConfig: () => void
  isDirty: boolean
  isSaving: boolean
}

const PlatformContext = createContext<PlatformContextType | null>(null)

const STORAGE_KEY = 'kealearning_platform_config'

function loadConfig(): PlatformConfig {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return { ...defaultPlatformConfig, ...JSON.parse(stored) }
  } catch { /* ignore */ }
  return defaultPlatformConfig
}

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<PlatformConfig>(loadConfig)
  const [isDirty, setIsDirty] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const updateConfig = useCallback(<K extends keyof PlatformConfig>(
    section: K,
    value: PlatformConfig[K],
  ) => {
    setConfig(prev => ({ ...prev, [section]: value }))
    setIsDirty(true)
  }, [])

  const saveConfig = useCallback(async () => {
    setIsSaving(true)
    await new Promise(r => setTimeout(r, 700))
    const updated = { ...config, updatedAt: new Date().toISOString() }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    setConfig(updated)
    setIsDirty(false)
    setIsSaving(false)
  }, [config])

  const resetConfig = useCallback(() => {
    setConfig(defaultPlatformConfig)
    localStorage.removeItem(STORAGE_KEY)
    setIsDirty(false)
  }, [])

  return (
    <PlatformContext.Provider value={{ config, updateConfig, saveConfig, resetConfig, isDirty, isSaving }}>
      {children}
    </PlatformContext.Provider>
  )
}

export const usePlatform = () => {
  const ctx = useContext(PlatformContext)
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider')
  return ctx
}
