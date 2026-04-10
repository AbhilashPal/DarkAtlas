export type CardType = 'note' | 'ai' | 'website' | 'link' | 'checklist' | 'status' | 'weather' | 'fragment'

export type FragmentMode = 'nebula' | 'breathe' | 'wave' | 'focus' | 'spark'

export interface ChecklistItem {
  id: string
  text: string
  done: boolean
  indent?: number
}

export interface Card {
  id: string
  type: CardType
  title: string
  content: string
  x: number
  y: number
  width: number
  height: number
  accentColor?: string
  cardIcon?: string
  textScale?: number
  gridId: string
  createdAt: number
  updatedAt: number
  // AI-specific
  aiModel?: string
  aiSystemPrompt?: string
  aiMessages?: AIMessage[]
  // Website-specific
  websiteUrl?: string
  // Fragment-specific
  fragmentMode?: FragmentMode
  // Checklist-specific
  checklistItems?: ChecklistItem[]
  // Status card
  statusItems?: StatusItem[]
}

export interface StatusItem {
  label: string
  value: string       // 'green' | 'yellow' | 'red' | text
  type: 'dot' | 'text'
}

export interface AIMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

export interface Grid {
  id: string
  name: string
  emoji: string
  createdAt: number
  viewX: number
  viewY: number
  viewZoom: number
  // Time-based auto-switch window
  autoActivateHourStart?: number   // 0-23
  autoActivateHourEnd?: number     // 0-23
}

export interface AppSettings {
  anthropicApiKey: string
  openaiApiKey: string
  theme: 'dark' | 'light' | 'void'
  activeGridId: string
  timeBasedGrids: boolean          // enable/disable auto-switching
  cityOverride?: string
  gridOpacity?: number
  interfaceFont?: 'syne' | 'dm-sans' | 'space-grotesk'
  masterVolume?: number
  spawnAnimations?: boolean
  cardParallax?: boolean
  gridMagnetism?: boolean
  gridRippleOnClick?: boolean
  hardwareAcceleration?: boolean
  showMinimap?: 'always' | 'pan' | 'hidden'
  minimapSize?: 'small' | 'medium' | 'large'
  panGridScrolling?: boolean
  openLinks?: 'integrated' | 'external'
  showCardTooltips?: boolean
}

export interface AppState {
  grids: Grid[]
  cards: Card[]
  settings: AppSettings
}
