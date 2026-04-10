import { useState, useEffect, useRef } from 'react'
import { useStore } from '../stores/useStore'
import { Search, Plus, Settings, Grid3X3, Type, Bot, Globe, Link as LinkIcon, Trash2, Sparkles } from 'lucide-react'
import type { CardType } from '../types'

interface Command {
  id: string
  label: string
  description?: string
  icon: React.ReactNode
  action: () => void
  group: string
}

export function Powerbar() {
  const { powerbarOpen, setPowerbarOpen, cards, grids, settings, addCard, addGrid, deleteCard, setActiveGrid, setSettingsOpen, setSelectedCard } = useStore()
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const activeGrid = grids.find(g => g.id === settings.activeGridId)

  useEffect(() => {
    if (powerbarOpen) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [powerbarOpen])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPowerbarOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  if (!powerbarOpen) return null

  const gridCards = cards.filter(c => c.gridId === settings.activeGridId)

  const ADD_TYPES: { type: CardType; label: string; icon: React.ReactNode }[] = [
    { type: 'note',     label: 'Add Note',         icon: <Type     size={14} /> },
    { type: 'ai',       label: 'Add AI Processor', icon: <Bot      size={14} /> },
    { type: 'website',  label: 'Add Website',      icon: <Globe    size={14} /> },
    { type: 'link',     label: 'Add Link Card',    icon: <LinkIcon size={14} /> },
    { type: 'fragment', label: 'Add Fragment',     icon: <Sparkles size={14} /> },
  ]

  const commands: Command[] = [
    ...ADD_TYPES.map(at => ({
      id: `add-${at.type}`,
      label: at.label,
      description: `Create a new ${at.type} card on current grid`,
      icon: at.icon,
      group: 'Create',
      action: () => {
        addCard(at.type, settings.activeGridId, 120 + Math.random() * 300, 120 + Math.random() * 200)
        setPowerbarOpen(false)
      },
    })),
    {
      id: 'add-grid',
      label: 'New Grid',
      description: 'Add a new grid',
      icon: <Grid3X3 size={14} />,
      group: 'Create',
      action: () => { addGrid('New Grid'); setPowerbarOpen(false) },
    },
    {
      id: 'open-settings',
      label: 'Settings',
      description: 'API keys, themes',
      icon: <Settings size={14} />,
      group: 'App',
      action: () => { setSettingsOpen(true); setPowerbarOpen(false) },
    },
    ...grids.map(g => ({
      id: `grid-${g.id}`,
      label: `Switch to ${g.name}`,
      description: `${g.emoji} Grid`,
      icon: <span style={{ fontSize: 14 }}>{g.emoji}</span>,
      group: 'Grids',
      action: () => { setActiveGrid(g.id); setPowerbarOpen(false) },
    })),
    ...gridCards.map(c => ({
      id: `card-${c.id}`,
      label: c.title || 'Untitled',
      description: `${c.type} card`,
      icon: c.type === 'note' ? <Type size={14} /> : c.type === 'ai' ? <Bot size={14} /> : <Globe size={14} />,
      group: 'Cards',
      action: () => { setSelectedCard(c.id); setPowerbarOpen(false) },
    })),
  ]

  const filtered = query.trim()
    ? commands.filter(c =>
        c.label.toLowerCase().includes(query.toLowerCase()) ||
        (c.description || '').toLowerCase().includes(query.toLowerCase())
      )
    : commands

  const groups = Array.from(new Set(filtered.map(c => c.group)))

  return (
    <div className="powerbar-overlay" onClick={() => setPowerbarOpen(false)}>
      <div className="powerbar" onClick={e => e.stopPropagation()}>
        <div className="powerbar-input-row">
          <Search size={15} />
          <input
            ref={inputRef}
            className="powerbar-input"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search cards, grids, commands…"
          />
          <kbd>ESC</kbd>
        </div>

        <div className="powerbar-results">
          {filtered.length === 0 && (
            <div className="powerbar-empty">No results for "{query}"</div>
          )}
          {groups.map(group => (
            <div key={group} className="powerbar-group">
              <div className="powerbar-group-label">{group}</div>
              {filtered.filter(c => c.group === group).map(cmd => (
                <button key={cmd.id} className="powerbar-item" onClick={cmd.action}>
                  <span className="powerbar-item-icon">{cmd.icon}</span>
                  <div className="powerbar-item-text">
                    <span className="powerbar-item-label">{cmd.label}</span>
                    {cmd.description && <span className="powerbar-item-desc">{cmd.description}</span>}
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .powerbar-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 15vh;
        }
        .powerbar {
          width: 520px;
          max-height: 60vh;
          background: var(--bg2);
          border: 1px solid var(--border2);
          border-radius: 14px;
          box-shadow: 0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04) inset;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          animation: powerbar-in 0.15s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes powerbar-in {
          from { opacity: 0; transform: scale(0.95) translateY(-8px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .powerbar-input-row {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 16px;
          border-bottom: 1px solid var(--border);
          color: var(--text3);
          flex-shrink: 0;
        }
        .powerbar-input {
          flex: 1;
          font-family: var(--font-display);
          font-size: 15px;
          font-weight: 500;
          color: var(--text);
          background: transparent;
          border: none;
          outline: none;
          user-select: text;
        }
        .powerbar-input::placeholder { color: var(--text3); }
        .powerbar-input-row kbd {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--text3);
          background: var(--surface2);
          border: 1px solid var(--border2);
          border-radius: 4px;
          padding: 2px 6px;
        }
        .powerbar-results {
          flex: 1;
          overflow-y: auto;
          padding: 8px;
        }
        .powerbar-empty {
          padding: 24px;
          text-align: center;
          color: var(--text3);
          font-size: 13px;
        }
        .powerbar-group { margin-bottom: 8px; }
        .powerbar-group-label {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text3);
          padding: 6px 10px 4px;
        }
        .powerbar-item {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 9px 10px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.1s;
          text-align: left;
        }
        .powerbar-item:hover { background: var(--surface2); }
        .powerbar-item-icon {
          color: var(--text3);
          flex-shrink: 0;
          width: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .powerbar-item:hover .powerbar-item-icon { color: var(--accent2); }
        .powerbar-item-text { display: flex; flex-direction: column; gap: 1px; }
        .powerbar-item-label { font-size: 13px; font-weight: 500; color: var(--text); }
        .powerbar-item-desc { font-size: 11px; color: var(--text3); font-family: var(--font-mono); }
      `}</style>
    </div>
  )
}
