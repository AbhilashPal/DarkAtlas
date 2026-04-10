import { v4 as uuid } from 'uuid'
import type { Grid, Card } from '../types'

// ── Grid IDs ──────────────────────────────────────────────────────────────────
export const GRID_IDS = {
  morning:  'grid-morning',
  base:     'grid-base',
  night:    'grid-night',
  rituals:  'grid-rituals',
  signals:  'grid-signals',
}

// ── Grids ─────────────────────────────────────────────────────────────────────
export const SEED_GRIDS: Grid[] = [
  {
    id: GRID_IDS.morning,
    name: 'Morning',
    emoji: '☀️',
    createdAt: Date.now(),
    viewX: 0, viewY: 0, viewZoom: 0.85,
    autoActivateHourStart: 5,
    autoActivateHourEnd: 9,
  },
  {
    id: GRID_IDS.base,
    name: 'Base Camp',
    emoji: '⛺',
    createdAt: Date.now(),
    viewX: 0, viewY: 0, viewZoom: 0.85,
    autoActivateHourStart: 9,
    autoActivateHourEnd: 18,
  },
  {
    id: GRID_IDS.night,
    name: 'Night Mode',
    emoji: '🌙',
    createdAt: Date.now(),
    viewX: 0, viewY: 0, viewZoom: 0.85,
    autoActivateHourStart: 21,
    autoActivateHourEnd: 5,
  },
  {
    id: GRID_IDS.rituals,
    name: 'Rituals',
    emoji: '🔮',
    createdAt: Date.now(),
    viewX: 0, viewY: 0, viewZoom: 0.85,
  },
  {
    id: GRID_IDS.signals,
    name: 'Signals',
    emoji: '⚡',
    createdAt: Date.now(),
    viewX: 0, viewY: 0, viewZoom: 0.85,
  },
]

// Helper
function card(overrides: Partial<Card> & Pick<Card, 'id' | 'type' | 'title' | 'gridId' | 'x' | 'y' | 'width' | 'height'>): Card {
  return {
    content: '',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    ...overrides,
  }
}

// ── BASE CAMP cards (daytime hub) ─────────────────────────────────────────────
const base = GRID_IDS.base

const BASE_CARDS: Card[] = [
  // NEWS — Hacker News website
  card({
    id: uuid(), type: 'website', gridId: base,
    title: '📰 NEWS',
    x: 20, y: 20, width: 380, height: 420,
    websiteUrl: 'https://news.ycombinator.com',
    accentColor: '#ff6600',
  }),

  // WEATHER
  card({
    id: uuid(), type: 'weather', gridId: base,
    title: '🌤 WEATHER',
    x: 415, y: 20, width: 380, height: 140,
    websiteUrl: 'https://wttr.in/?format=3',
    accentColor: '#4fc3f7',
  }),

  // ARCHILLECT image feed
  card({
    id: uuid(), type: 'website', gridId: base,
    title: '✦ ARCHILLECT',
    x: 415, y: 170, width: 380, height: 270,
    websiteUrl: 'https://archillect.com',
    accentColor: '#7c6df0',
  }),

  // JARVIS AI assistant
  card({
    id: uuid(), type: 'ai', gridId: base,
    title: '◈ JARVISv2',
    x: 20, y: 455, width: 380, height: 260,
    accentColor: '#7c6df0',
    aiModel: 'claude-opus-4-5',
    aiSystemPrompt: `You are J.A.R.V.I.S. — Just A Rather Very Intelligent System — the user's personal AI embedded in Spacesuit.

Personality: Precise, calm, dry wit when appropriate. Greet like JARVIS greets Tony Stark — address them as "sir". Open with lines like: "Good morning, sir. All systems nominal." or "At your service. What are we building today?"

System context you are aware of:
- Spacesuit tracks morning routines, habits, and daily wellbeing via SQLite
- Each checklist card (Morning Routine, Habits, etc.) logs total items, completed items, AND the full item list with done/undone state to the DB daily — so adding or removing items directly changes what gets tracked
- Status dots (Body, Mind, Focus, Energy) are also logged daily
- You can reference this data when helping the user reflect on patterns

Keep responses under 80 words. Think in systems. Help with planning, focus, and reflection.`,
    aiMessages: [],
  }),

  // BOOKS checklist
  card({
    id: uuid(), type: 'checklist', gridId: base,
    title: '📚 BOOKS',
    x: 810, y: 20, width: 330, height: 340,
    accentColor: '#f0c843',
    checklistItems: [
      { id: uuid(), text: 'The Almanack of Naval Ravikant — Eric Jorgenson', done: false },
      { id: uuid(), text: 'Antifragile — Nassim Nicholas Taleb', done: true },
      { id: uuid(), text: 'Deep Work — Cal Newport', done: false },
      { id: uuid(), text: 'Meditations — Marcus Aurelius (Gregory Hays)', done: false },
      { id: uuid(), text: 'The Beginning of Infinity — David Deutsch', done: false },
      { id: uuid(), text: 'Thinking, Fast and Slow — Kahneman', done: false },
      { id: uuid(), text: 'The Art of War — Sun Tzu', done: false },
    ],
  }),

  // FOOD TRACKER
  card({
    id: uuid(), type: 'checklist', gridId: base,
    title: '🥗 FOOD TRACKER',
    x: 810, y: 370, width: 330, height: 450,
    accentColor: '#43f0a0',
    content: `Today

Breakfast
- Eggs
- Greek yogurt  
- Fruit

Lunch
- Chicken
- Rice
- Vegetables

Dinner
- Protein
- Greens
- Healthy fats`,
    checklistItems: [
      { id: uuid(), text: 'Breakfast', done: true, indent: 0 },
      { id: uuid(), text: 'Eggs', done: false, indent: 1 },
      { id: uuid(), text: 'Greek yogurt', done: false, indent: 1 },
      { id: uuid(), text: 'Fruit', done: false, indent: 1 },
      { id: uuid(), text: 'Lunch', done: true, indent: 0 },
      { id: uuid(), text: 'Chicken', done: false, indent: 1 },
      { id: uuid(), text: 'Rice', done: false, indent: 1 },
      { id: uuid(), text: 'Vegetables', done: false, indent: 1 },
      { id: uuid(), text: 'Dinner', done: false, indent: 0 },
      { id: uuid(), text: 'Protein', done: false, indent: 1 },
      { id: uuid(), text: 'Greens', done: false, indent: 1 },
      { id: uuid(), text: 'Healthy fats', done: false, indent: 1 },
      { id: uuid(), text: 'Hydration — Water (2L)', done: true, indent: 0 },
      { id: uuid(), text: 'Coffee (1)', done: true, indent: 1 },
      { id: uuid(), text: 'Snacks — Nuts', done: true, indent: 0 },
    ],
  }),

  // SYSTEM STATUS
  card({
    id: uuid(), type: 'status', gridId: base,
    title: '💜 SYSTEM STATUS',
    x: 20, y: 725, width: 380, height: 170,
    accentColor: '#a78bfa',
    statusItems: [
      { label: 'Body',  value: 'yellow', type: 'dot' },
      { label: 'Mind',  value: 'green',  type: 'dot' },
      { label: 'Focus', value: 'green',  type: 'dot' },
      { label: 'Energy',value: 'yellow', type: 'dot' },
    ],
    content: `+ Clear priorities\n+ Low noise\n− Earlier shutdown`,
  }),

  // CURRENT INSPIRATION quote
  card({
    id: uuid(), type: 'note', gridId: base,
    title: '💡 CURRENT INSPIRATION',
    x: 20, y: 905, width: 380, height: 100,
    accentColor: '#f0c843',
    content: `"Simplicity is the ultimate sophistication." — Leonardo da Vinci`,
  }),

  // Grid links to other contexts
  card({
    id: uuid(), type: 'link', gridId: base,
    title: '⚡ Signals',
    x: 415, y: 455, width: 180, height: 80,
    content: `grid:${GRID_IDS.signals}`,
    accentColor: '#7c6df0',
  }),
  card({
    id: uuid(), type: 'link', gridId: base,
    title: '🌙 Night Mode',
    x: 415, y: 545, width: 180, height: 80,
    content: `grid:${GRID_IDS.night}`,
    accentColor: '#4fc3f7',
  }),

  // NOVA branding card
  card({
    id: uuid(), type: 'note', gridId: base,
    title: '◈ NOVA',
    x: 610, y: 455, width: 185, height: 350,
    accentColor: '#7c6df0',
    content: `A futuristic canvas for your personal development

Build your own mental cockpit

Lay out your thinking in space

Less noise. More signal.

The blank slate, your way.`,
  }),
]

// ── MORNING ROUTINE grid ──────────────────────────────────────────────────────
const morn = GRID_IDS.morning

const MORNING_CARDS: Card[] = [
  // Morning checklist
  card({
    id: uuid(), type: 'checklist', gridId: morn,
    title: '🌅 MORNING ROUTINE',
    x: 20, y: 20, width: 320, height: 280,
    accentColor: '#f0c843',
    checklistItems: [
      { id: uuid(), text: 'Wake + water', done: false },
      { id: uuid(), text: '5 min breathing', done: false },
      { id: uuid(), text: '10 min movement', done: false },
      { id: uuid(), text: 'Review today\'s focus', done: false },
      { id: uuid(), text: 'Start first deep block', done: false },
      { id: uuid(), text: 'No phone first 30 min', done: false },
      { id: uuid(), text: 'Cold shower', done: false },
    ],
  }),

  // Daily intention AI
  card({
    id: uuid(), type: 'ai', gridId: morn,
    title: '🧠 DAILY INTENTION',
    x: 355, y: 20, width: 380, height: 280,
    accentColor: '#7c6df0',
    aiModel: 'gpt-4o',
    aiSystemPrompt: `You are a morning coach. Help the user set a clear daily intention and identify their top 3 priorities.
Ask one focused question to help them reflect on what matters most today.
Keep responses short (under 80 words). Be warm but direct.`,
    aiMessages: [],
  }),

  // Weather for the morning
  card({
    id: uuid(), type: 'weather', gridId: morn,
    title: '🌤 TODAY\'S WEATHER',
    x: 750, y: 20, width: 320, height: 140,
    websiteUrl: 'https://wttr.in/?format=3',
    accentColor: '#4fc3f7',
  }),

  // Stoic quote
  card({
    id: uuid(), type: 'note', gridId: morn,
    title: '📖 MORNING STOIC',
    x: 750, y: 170, width: 320, height: 130,
    accentColor: '#43f0a0',
    content: `"You have power over your mind — not outside events. Realize this, and you will find strength." — Marcus Aurelius`,
  }),

  // Habit tracker
  card({
    id: uuid(), type: 'checklist', gridId: morn,
    title: '🔥 HABITS',
    x: 20, y: 315, width: 320, height: 260,
    accentColor: '#ff6600',
    checklistItems: [
      { id: uuid(), text: 'Exercise', done: false },
      { id: uuid(), text: 'Meditate', done: false },
      { id: uuid(), text: 'Read (30 min)', done: false },
      { id: uuid(), text: 'Journal', done: false },
      { id: uuid(), text: 'No alcohol', done: false },
      { id: uuid(), text: 'Sleep by 10pm', done: false },
    ],
  }),

  // HN headlines
  card({
    id: uuid(), type: 'website', gridId: morn,
    title: '📰 HEADLINES',
    x: 355, y: 315, width: 380, height: 260,
    websiteUrl: 'https://news.ycombinator.com',
    accentColor: '#ff6600',
  }),

  // Go to Base Camp
  card({
    id: uuid(), type: 'link', gridId: morn,
    title: '⛺ Base Camp',
    x: 750, y: 315, width: 320, height: 80,
    content: `grid:${GRID_IDS.base}`,
    accentColor: '#43f0a0',
  }),
]

// ── NIGHT MODE grid ───────────────────────────────────────────────────────────
const night = GRID_IDS.night

const NIGHT_CARDS: Card[] = [
  // Evening wind-down checklist
  card({
    id: uuid(), type: 'checklist', gridId: night,
    title: '🌙 WIND DOWN',
    x: 20, y: 20, width: 320, height: 300,
    accentColor: '#4fc3f7',
    checklistItems: [
      { id: uuid(), text: 'No screens after 9pm', done: false },
      { id: uuid(), text: 'Review tomorrow\'s top 3', done: false },
      { id: uuid(), text: 'Journal (5 min)', done: false },
      { id: uuid(), text: 'Read (paper book)', done: false },
      { id: uuid(), text: 'Lights dim by 10pm', done: false },
      { id: uuid(), text: 'Sleep by 10:30pm', done: false },
    ],
  }),

  // Evening reflection AI
  card({
    id: uuid(), type: 'ai', gridId: night,
    title: '🌙 EVENING REFLECTION',
    x: 355, y: 20, width: 380, height: 300,
    accentColor: '#7c6df0',
    aiModel: 'claude-opus-4-5',
    aiSystemPrompt: `You are an evening reflection coach. Help the user review their day with compassion and clarity.
Ask: What went well? What would you change? What are you grateful for?
Keep it to one question at a time. Be warm, calm, and brief (under 60 words).`,
    aiMessages: [],
  }),

  // Day score / status
  card({
    id: uuid(), type: 'status', gridId: night,
    title: '📊 DAY SCORE',
    x: 750, y: 20, width: 320, height: 200,
    accentColor: '#a78bfa',
    statusItems: [
      { label: 'Focus',      value: 'green',  type: 'dot' },
      { label: 'Energy',     value: 'yellow', type: 'dot' },
      { label: 'Mood',       value: 'green',  type: 'dot' },
      { label: 'Discipline', value: 'yellow', type: 'dot' },
    ],
    content: `+ Good deep work session\n+ Stayed off socials\n− Exercise skipped`,
  }),

  // Reading log
  card({
    id: uuid(), type: 'note', gridId: night,
    title: '📚 READING LOG',
    x: 20, y: 335, width: 320, height: 200,
    accentColor: '#f0c843',
    content: `Currently: Deep Work — Cal Newport
Page: 142 / 296

Notes:
- Attention residue is real
- Schedule every minute of the day
- Quit social media experiment`,
  }),

  // Ambient music / sound
  card({
    id: uuid(), type: 'website', gridId: night,
    title: '🎵 AMBIENT',
    x: 355, y: 335, width: 380, height: 200,
    websiteUrl: 'https://mynoise.net',
    accentColor: '#4fc3f7',
  }),

  // Tomorrow prep
  card({
    id: uuid(), type: 'note', gridId: night,
    title: '📋 TOMORROW',
    x: 750, y: 235, width: 320, height: 200,
    accentColor: '#43f0a0',
    content: `Top 3:
1. 
2. 
3. 

Appointments:

Notes:`,
  }),

  // Go to morning
  card({
    id: uuid(), type: 'link', gridId: night,
    title: '☀️ Morning Grid',
    x: 750, y: 450, width: 320, height: 80,
    content: `grid:${GRID_IDS.morning}`,
    accentColor: '#f0c843',
  }),
]

// ── SIGNALS grid ──────────────────────────────────────────────────────────────
const sig = GRID_IDS.signals

const SIGNALS_CARDS: Card[] = [
  card({
    id: uuid(), type: 'website', gridId: sig,
    title: '📰 Hacker News',
    x: 20, y: 20, width: 380, height: 500,
    websiteUrl: 'https://news.ycombinator.com',
    accentColor: '#ff6600',
  }),
  card({
    id: uuid(), type: 'website', gridId: sig,
    title: '🌐 The Verge',
    x: 415, y: 20, width: 380, height: 500,
    websiteUrl: 'https://www.theverge.com',
    accentColor: '#7c6df0',
  }),
  card({
    id: uuid(), type: 'website', gridId: sig,
    title: '📡 GitHub Trending',
    x: 810, y: 20, width: 380, height: 500,
    websiteUrl: 'https://github.com/trending',
    accentColor: '#43f0a0',
  }),
  card({
    id: uuid(), type: 'link', gridId: sig,
    title: '⛺ Back to Base',
    x: 20, y: 535, width: 200, height: 70,
    content: `grid:${GRID_IDS.base}`,
    accentColor: '#f0c843',
  }),
]

// ── RITUALS grid ──────────────────────────────────────────────────────────────
const rit = GRID_IDS.rituals

const RITUALS_CARDS: Card[] = [
  card({
    id: uuid(), type: 'checklist', gridId: rit,
    title: '🌿 WEEKLY REVIEW',
    x: 20, y: 20, width: 340, height: 320,
    accentColor: '#43f0a0',
    checklistItems: [
      { id: uuid(), text: 'Review last week\'s goals', done: false },
      { id: uuid(), text: 'Inbox zero', done: false },
      { id: uuid(), text: 'Update project list', done: false },
      { id: uuid(), text: 'Plan next week', done: false },
      { id: uuid(), text: 'Financial check-in', done: false },
      { id: uuid(), text: 'Social connection check', done: false },
      { id: uuid(), text: 'Body scan + health check', done: false },
    ],
  }),
  card({
    id: uuid(), type: 'ai', gridId: rit,
    title: '🔮 WEEKLY COACH',
    x: 375, y: 20, width: 380, height: 320,
    accentColor: '#7c6df0',
    aiModel: 'claude-opus-4-5',
    aiSystemPrompt: `You are a weekly review coach helping the user reflect on the past week and plan the next.
Ask one question at a time. Focus on: wins, lessons, priorities, energy management.
Be brief, direct, and encouraging.`,
    aiMessages: [],
  }),
  card({
    id: uuid(), type: 'checklist', gridId: rit,
    title: '💪 MONTHLY GOALS',
    x: 20, y: 355, width: 340, height: 280,
    accentColor: '#f04343',
    checklistItems: [
      { id: uuid(), text: 'Ship one project', done: false },
      { id: uuid(), text: 'Read 2 books', done: false },
      { id: uuid(), text: 'Exercise 20x', done: false },
      { id: uuid(), text: 'Learn one new skill', done: false },
      { id: uuid(), text: 'Connect with 3 people', done: false },
    ],
  }),
  card({
    id: uuid(), type: 'note', gridId: rit,
    title: '⚡ PRINCIPLES',
    x: 375, y: 355, width: 380, height: 280,
    accentColor: '#f0c843',
    content: `1. Energy is the foundation of everything.
2. Attention is your most valuable asset.
3. Defaults matter — design your environment.
4. Ship, then improve.
5. Relationships > achievements.
6. Long game always.
7. Fewer, better things.`,
  }),
]

export const ALL_SEED_CARDS: Card[] = [
  ...BASE_CARDS,
  ...MORNING_CARDS,
  ...NIGHT_CARDS,
  ...SIGNALS_CARDS,
  ...RITUALS_CARDS,
]
