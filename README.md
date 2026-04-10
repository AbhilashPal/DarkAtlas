# ◈ Spacesuit

> A futuristic canvas for your personal development

A local-first, infinite-grid personal workspace with AI (Claude/OpenAI) integration, built with Electron + React + TypeScript + pnpm.

---

## Features

- **Infinite grid canvas** — pan (Alt+drag or middle-click), zoom (Ctrl+scroll), multiple named grids
- **Note cards** — freeform text anywhere on the canvas
- **AI Processor cards** — live Claude / GPT-4o chat with custom system prompts, model switching
- **Website cards** — embed any website inline (iFrame)
- **Link / Grid-link cards** — link to external URLs or jump between grids
- **⌘K Powerbar** — search cards, switch grids, create anything
- **Local persistence** — all data stored in `~/Library/Application Support/spacesuit/spacesuit-data.json`
- **Void / Dark / Light themes**
- **macOS native** — vibrancy, traffic lights, hidden inset title bar

---

## Prerequisites

- **Node.js** 20+ 
- **pnpm** (`npm i -g pnpm`)

---

## Quick Start

```bash
cd spacesuit
pnpm install
pnpm dev
```

The app opens in dev mode with hot-reload.

---

## Build for macOS

```bash
pnpm dist:mac
```

Outputs a `.dmg` (Apple Silicon + Intel) to `./release/`.

---

## Project Structure

```
spacesuit/
├── src/
│   ├── main/
│   │   ├── index.ts         # Electron main process
│   │   └── preload.ts       # Context bridge (IPC)
│   ├── renderer/
│   │   ├── main.tsx         # React entry
│   │   ├── App.tsx          # Root component
│   │   ├── stores/
│   │   │   └── useStore.ts  # Zustand global store
│   │   ├── components/
│   │   │   ├── TitleBar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Canvas.tsx
│   │   │   ├── CardComponent.tsx
│   │   │   ├── Powerbar.tsx
│   │   │   ├── SettingsPanel.tsx
│   │   │   └── cards/
│   │   │       ├── NoteCard.tsx
│   │   │       ├── AICard.tsx
│   │   │       ├── WebsiteCard.tsx
│   │   │       └── LinkCard.tsx
│   │   └── styles/
│   │       └── global.css
│   └── shared/
│       └── types.ts         # Shared TypeScript types
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.main.json
└── package.json
```

---

## AI Setup

1. Open the app → press **⌘K** → **Settings** (or click ⚙ in the sidebar)
2. Paste your **Anthropic API key** (`sk-ant-…`) from [console.anthropic.com](https://console.anthropic.com)
3. Optionally paste your **OpenAI key** for GPT-4o access
4. Double-click the canvas → **AI Processor** to add an AI card
5. Select a model, optionally set a system prompt, and start chatting

Keys are stored **locally only** in the Electron userData directory — never sent anywhere except the chosen AI provider.

---

## Canvas Controls

| Action | Shortcut |
|---|---|
| Pan | Alt + drag · Middle-click drag |
| Zoom | Ctrl + scroll |
| Add card | Double-click empty space |
| Command bar | ⌘K |
| Delete card | Hover card → 🗑 button |
| Rename grid | Double-click grid name in sidebar |

---

## Android

The Android version uses the same architecture but as a React Native app. See the `android/` directory (coming next).
