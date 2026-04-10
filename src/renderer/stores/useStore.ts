import { create } from 'zustand'
import { v4 as uuid } from 'uuid'
import type { AppState, Card, Grid, AppSettings, CardType, AIMessage } from '../types'
import { SEED_GRIDS, ALL_SEED_CARDS, GRID_IDS } from './seedData'

interface SpacesuitStore extends AppState {
  addGrid: (name: string, emoji?: string) => void
  deleteGrid: (id: string) => void
  setActiveGrid: (id: string) => void
  updateGridView: (id: string, x: number, y: number, zoom: number) => void
  renameGrid: (id: string, name: string) => void

  addCard: (type: CardType, gridId: string, x?: number, y?: number) => Card
  updateCard: (id: string, updates: Partial<Card>) => void
  deleteCard: (id: string) => void
  duplicateCard: (id: string) => void
  addAIMessage: (cardId: string, msg: AIMessage) => void

  updateSettings: (s: Partial<AppSettings>) => void

  loadFromDisk: () => Promise<void>
  saveToDisk: () => Promise<void>

  selectedCardId: string | null
  setSelectedCard: (id: string | null) => void
  powerbarOpen: boolean
  setPowerbarOpen: (v: boolean) => void
  settingsOpen: boolean
  setSettingsOpen: (v: boolean) => void
}

const DEFAULT_SETTINGS: AppSettings = {
  anthropicApiKey: '',
  openaiApiKey: '',
  theme: 'void',
  activeGridId: getTimeBasedGridId(),
  timeBasedGrids: true,
  cityOverride: '',
  gridOpacity: 0.5,
  interfaceFont: 'dm-sans',
  masterVolume: 0.5,
  spawnAnimations: true,
  cardParallax: false,
  gridMagnetism: true,
  gridRippleOnClick: true,
  hardwareAcceleration: true,
  showMinimap: 'always',
  minimapSize: 'medium',
  panGridScrolling: false,
  openLinks: 'integrated',
  showCardTooltips: false,
}

// Pick the right grid based on hour of day
export function getTimeBasedGridId(): string {
  const h = new Date().getHours()
  if (h >= 5  && h < 9)  return GRID_IDS.morning
  if (h >= 9  && h < 18) return GRID_IDS.base
  if (h >= 21 || h < 5)  return GRID_IDS.night
  // 18-21 = transition / evening
  return GRID_IDS.base
}

export const useStore = create<SpacesuitStore>((set, get) => ({
  grids: SEED_GRIDS,
  cards: ALL_SEED_CARDS,
  settings: DEFAULT_SETTINGS,
  selectedCardId: null,
  powerbarOpen: false,
  settingsOpen: false,

  addGrid: (name, emoji = '🪐') => {
    const grid: Grid = {
      id: uuid(), name, emoji, createdAt: Date.now(),
      viewX: 0, viewY: 0, viewZoom: 1,
    }
    set(s => ({ grids: [...s.grids, grid], settings: { ...s.settings, activeGridId: grid.id } }))
    get().saveToDisk()
  },

  deleteGrid: (id) => {
    const { grids, settings } = get()
    if (grids.length <= 1) return
    const remaining = grids.filter(g => g.id !== id)
    set(s => ({
      grids: remaining,
      cards: s.cards.filter(c => c.gridId !== id),
      settings: { ...s.settings, activeGridId: id === settings.activeGridId ? remaining[0].id : settings.activeGridId },
    }))
    get().saveToDisk()
  },

  setActiveGrid: (id) => {
    set(s => ({ settings: { ...s.settings, activeGridId: id } }))
    get().saveToDisk()
  },

  updateGridView: (id, x, y, zoom) => {
    set(s => ({ grids: s.grids.map(g => g.id === id ? { ...g, viewX: x, viewY: y, viewZoom: zoom } : g) }))
  },

  renameGrid: (id, name) => {
    set(s => ({ grids: s.grids.map(g => g.id === id ? { ...g, name } : g) }))
    get().saveToDisk()
  },

  addCard: (type, gridId, x = 100, y = 100) => {
    const SIZES: Record<string, [number, number]> = {
      ai: [400, 500], website: [380, 420], checklist: [320, 280], status: [320, 180], fragment: [300, 300],
    }
    const [w, h] = SIZES[type] || [320, 220]
    const newCard: Card = {
      id: uuid(), type,
      title: ({ note: 'Untitled', ai: 'AI Processor', website: 'Website', link: 'Link', checklist: 'Checklist', status: 'Status', weather: 'Weather', fragment: 'Fragment' } as any)[type] || 'Card',
      content: '',
      x, y, width: w, height: h,
      gridId, createdAt: Date.now(), updatedAt: Date.now(),
      aiMessages: type === 'ai' ? [] : undefined,
      checklistItems: type === 'checklist' ? [] : undefined,
    }
    set(s => ({ cards: [...s.cards, newCard] }))
    get().saveToDisk()
    return newCard
  },

  updateCard: (id, updates) => {
    set(s => ({
      cards: s.cards.map(c => c.id === id ? { ...c, ...updates, updatedAt: Date.now() } : c),
    }))
    get().saveToDisk()
  },

  deleteCard: (id) => {
    set(s => ({
      cards: s.cards.filter(c => c.id !== id),
      selectedCardId: s.selectedCardId === id ? null : s.selectedCardId,
    }))
    get().saveToDisk()
  },

  duplicateCard: (id) => {
    const source = get().cards.find(c => c.id === id)
    if (!source) return
    const copy: Card = structuredClone(source)
    copy.id = uuid()
    copy.x = source.x + 24
    copy.y = source.y + 24
    copy.createdAt = Date.now()
    copy.updatedAt = Date.now()
    set(s => ({
      cards: [...s.cards, copy],
      selectedCardId: copy.id,
    }))
    get().saveToDisk()
  },

  addAIMessage: (cardId, msg) => {
    set(s => ({
      cards: s.cards.map(c =>
        c.id === cardId ? { ...c, aiMessages: [...(c.aiMessages || []), msg], updatedAt: Date.now() } : c
      ),
    }))
    get().saveToDisk()
  },

  updateSettings: (updates) => {
    set(s => ({ settings: { ...s.settings, ...updates } }))
    get().saveToDisk()
  },

  setSelectedCard: (id) => set({ selectedCardId: id }),
  setPowerbarOpen: (v) => set({ powerbarOpen: v }),
  setSettingsOpen: (v) => set({ settingsOpen: v }),

  loadFromDisk: async () => {
    try {
      const api = (window as any).electronAPI
      if (!api) return
      const data = await api.store.get()
      if (data && data.grids?.length) {
        // Merge saved data — keep seed grids that don't exist in saved
        const savedGridIds = new Set(data.grids.map((g: Grid) => g.id))
        const missingSeedGrids = SEED_GRIDS.filter(g => !savedGridIds.has(g.id))

        // Determine active grid from time if timeBasedGrids enabled
        const savedSettings = { ...DEFAULT_SETTINGS, ...(data.settings || {}) }
        let activeGridId = savedSettings.activeGridId
        if (savedSettings.timeBasedGrids !== false) {
          activeGridId = getTimeBasedGridId()
        }

        set({
          grids: [...data.grids, ...missingSeedGrids],
          cards: data.cards?.length ? data.cards : ALL_SEED_CARDS,
          settings: { ...savedSettings, activeGridId },
        })
      } else {
        // First launch — use seed data, pick grid by time
        set(s => ({
          ...s,
          settings: { ...s.settings, activeGridId: getTimeBasedGridId() },
        }))
      }
    } catch (e) {
      console.error('Failed to load from disk', e)
    }
  },

  saveToDisk: async () => {
    try {
      const api = (window as any).electronAPI
      if (!api) return
      const { grids, cards, settings } = get()
      await api.store.set({ grids, cards, settings })
    } catch (e) {
      console.error('Failed to save', e)
    }
  },
}))
