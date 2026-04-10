import { useEffect, useRef } from 'react'
import { useStore } from './stores/useStore'
import { getTimeBasedGridId } from './stores/useStore'
import { Sidebar } from './components/Sidebar'
import { Canvas } from './components/Canvas'
import { Powerbar } from './components/Powerbar'
import { SettingsPanel } from './components/SettingsPanel'
import { TitleBar } from './components/TitleBar'

export default function App() {
  const { loadFromDisk, settings, setActiveGrid } = useStore()
  const lastGridRef = useRef<string>('')

  useEffect(() => {
    loadFromDisk()
  }, [])

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme)
  }, [settings.theme])

  useEffect(() => {
    const opacity = typeof settings.gridOpacity === 'number' ? settings.gridOpacity : 0.5
    document.documentElement.style.setProperty('--grid-opacity', `${opacity}`)
  }, [settings.gridOpacity])

  useEffect(() => {
    const fontMap: Record<string, string> = {
      syne: "'Syne', sans-serif",
      'dm-sans': "'DM Sans', sans-serif",
      'space-grotesk': "'Space Grotesk', sans-serif",
    }
    document.documentElement.style.setProperty(
      '--font-display',
      fontMap[settings.interfaceFont || 'dm-sans'] || "'DM Sans', sans-serif"
    )
  }, [settings.interfaceFont])

  // Auto-switch grid by time of day (check every 60s)
  useEffect(() => {
    if (!settings.timeBasedGrids) return

    const check = () => {
      const id = getTimeBasedGridId()
      if (id !== lastGridRef.current) {
        lastGridRef.current = id
        setActiveGrid(id)
      }
    }

    check()
    const interval = setInterval(check, 60_000)
    return () => clearInterval(interval)
  }, [settings.timeBasedGrids])

  // Log grid visits to SQLite
  useEffect(() => {
    const grid = useStore.getState().grids.find(g => g.id === settings.activeGridId)
    if (!grid) return
    const api = (window as any).electronAPI
    if (api?.db) {
      api.db.logGridVisit({ grid_id: grid.id, grid_name: grid.name })
    }
  }, [settings.activeGridId])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <TitleBar />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />
        <Canvas />
      </div>
      <Powerbar />
      <SettingsPanel />
    </div>
  )
}
