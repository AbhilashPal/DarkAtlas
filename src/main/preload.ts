import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  anthropic: {
    chat: (p: any) => ipcRenderer.invoke('anthropic:chat', p),
  },
  openai: {
    chat: (p: any) => ipcRenderer.invoke('openai:chat', p),
  },
  store: {
    get: () => ipcRenderer.invoke('store:get'),
    set: (data: unknown) => ipcRenderer.invoke('store:set', data),
  },
  shell: {
    openExternal: (url: string) => ipcRenderer.invoke('shell:openExternal', url),
  },
  db: {
    logChecklist: (p: any)   => ipcRenderer.invoke('db:logChecklist', p),
    logStatus:    (p: any)   => ipcRenderer.invoke('db:logStatus', p),
    logGridVisit: (p: any)   => ipcRenderer.invoke('db:logGridVisit', p),
    getStats:     (days?: number) => ipcRenderer.invoke('db:getStats', { days }),
    getDailyTimeline: (days?: number) => ipcRenderer.invoke('db:getDailyTimeline', { days }),
  },
  weather: {
    getLocation:  () => ipcRenderer.invoke('weather:getLocation'),
    getForecast:  (params: { lat: number; lon: number }) => ipcRenderer.invoke('weather:getForecast', params),
    geocode:      (params: { query: string }) => ipcRenderer.invoke('weather:geocode', params),
  },
})
