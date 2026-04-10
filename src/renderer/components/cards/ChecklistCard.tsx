import { useState, useEffect, useRef } from 'react'
import { useStore } from '../../stores/useStore'
import { Plus, Trash2 } from 'lucide-react'
import { v4 as uuid } from 'uuid'
import type { Card, ChecklistItem } from '../../types'

interface Props { card: Card }

function localDate() {
  return new Date().toISOString().slice(0, 10)
}

function logToDb(card: Card, items: ChecklistItem[], grids: any[]) {
  const api = (window as any).electronAPI
  if (!api?.db) return
  const grid = grids.find((g: any) => g.id === card.gridId)
  const done = items.filter(i => i.done).length
  api.db.logChecklist({
    date: localDate(),
    card_id: card.id,
    card_title: card.title,
    grid_id: card.gridId,
    grid_name: grid?.name ?? 'Unknown',
    total_items: items.length,
    done_items: done,
    items: items.map(i => ({ text: i.text, done: i.done, indent: i.indent ?? 0 })),
  })
}

export function ChecklistCard({ card }: Props) {
  const { updateCard, grids } = useStore()
  const [newText, setNewText] = useState('')
  const items: ChecklistItem[] = card.checklistItems || []
  const logTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Debounced DB log — fire 2s after last change
  const scheduleLog = (nextItems: ChecklistItem[]) => {
    if (logTimer.current) clearTimeout(logTimer.current)
    logTimer.current = setTimeout(() => {
      logToDb(card, nextItems, grids)
    }, 2000)
  }

  // Log once on mount to capture today's baseline
  useEffect(() => {
    if (items.length > 0) {
      const t = setTimeout(() => logToDb(card, items, grids), 5000)
      return () => clearTimeout(t)
    }
  }, [])

  const setItems = (next: ChecklistItem[]) => {
    updateCard(card.id, { checklistItems: next })
    scheduleLog(next)
  }

  const toggle = (id: string) =>
    setItems(items.map(i => i.id === id ? { ...i, done: !i.done } : i))

  const addItem = () => {
    if (!newText.trim()) return
    setItems([...items, { id: uuid(), text: newText.trim(), done: false, indent: 0 }])
    setNewText('')
  }

  const deleteItem = (id: string) => setItems(items.filter(i => i.id !== id))
  const editItem = (id: string, text: string) =>
    setItems(items.map(i => i.id === id ? { ...i, text } : i))

  const done  = items.filter(i => i.done).length
  const total = items.length
  const pct   = total ? Math.round((done / total) * 100) : 0

  return (
    <div className="checklist-card" onMouseDown={e => e.stopPropagation()}>
      {total > 0 && (
        <div className="cl-progress-bar">
          <div
            className="cl-progress-fill"
            style={{
              width: `${pct}%`,
              background: pct === 100
                ? 'var(--green)'
                : pct >= 50
                ? 'var(--accent)'
                : 'var(--card-accent, var(--accent))',
            }}
          />
        </div>
      )}

      <div className="cl-items">
        {items.map(item => (
          <div
            key={item.id}
            className={`cl-item ${item.done ? 'done' : ''} indent-${Math.min(item.indent ?? 0, 2)}`}
          >
            <button className="cl-checkbox" onClick={() => toggle(item.id)}>
              {item.done ? (
                <svg width="15" height="15" viewBox="0 0 15 15">
                  <rect width="15" height="15" rx="4" fill="var(--card-accent, var(--accent))" />
                  <path d="M3.5 7.5l3 3 5-5" stroke="white" strokeWidth="1.8"
                    strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 15 15">
                  <rect width="15" height="15" rx="4" fill="none"
                    stroke="var(--border2)" strokeWidth="1.5" />
                </svg>
              )}
            </button>
            <input
              className="cl-text"
              value={item.text}
              onChange={e => editItem(item.id, e.target.value)}
              onClick={e => e.stopPropagation()}
            />
            <button className="cl-delete" onClick={() => deleteItem(item.id)}>
              <Trash2 size={10} />
            </button>
          </div>
        ))}
      </div>

      <div className="cl-add-row">
        <Plus size={13} style={{ color: 'var(--text3)', flexShrink: 0 }} />
        <input
          className="cl-add-input"
          value={newText}
          onChange={e => setNewText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addItem()}
          placeholder="Add item…"
        />
      </div>

      {total > 0 && (
        <div className="cl-footer">
          {done}/{total} · {pct}%
          {pct === 100 && <span className="cl-complete-badge">✓ Complete</span>}
        </div>
      )}

      <style>{`
        .checklist-card { display: flex; flex-direction: column; height: 100%; overflow: hidden; }
        .cl-progress-bar { height: 3px; background: var(--surface2); flex-shrink: 0; }
        .cl-progress-fill { height: 100%; transition: width 0.4s ease, background 0.4s ease; border-radius: 0 2px 2px 0; }
        .cl-items { flex: 1; overflow-y: auto; padding: 6px 10px; display: flex; flex-direction: column; gap: 1px; }
        .cl-item {
          display: flex; align-items: center; gap: 8px;
          padding: 5px 4px; border-radius: 6px; transition: background 0.1s;
        }
        .cl-item:hover { background: var(--surface); }
        .cl-item.indent-1 { padding-left: 22px; }
        .cl-item.indent-2 { padding-left: 38px; }
        .cl-checkbox { display: flex; align-items: center; flex-shrink: 0; cursor: pointer; background: none; border: none; padding: 0; }
        .cl-text {
          flex: 1; font-size: 13px; line-height: 1.45;
          color: var(--text); background: transparent;
          border: none; outline: none; user-select: text; cursor: text; min-width: 0;
          transition: color 0.2s;
        }
        .cl-item.done .cl-text { color: var(--text3); text-decoration: line-through; }
        .cl-delete {
          opacity: 0; color: var(--text3); padding: 3px; border-radius: 3px;
          cursor: pointer; background: none; border: none;
          display: flex; align-items: center; transition: opacity 0.1s; flex-shrink: 0;
        }
        .cl-item:hover .cl-delete { opacity: 1; }
        .cl-delete:hover { color: var(--danger); }
        .cl-add-row {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 10px; border-top: 1px solid var(--border); flex-shrink: 0;
        }
        .cl-add-input {
          flex: 1; font-size: 12px; color: var(--text3);
          background: transparent; border: none; outline: none; user-select: text; cursor: text;
        }
        .cl-add-input::placeholder { color: var(--text3); opacity: 0.5; }
        .cl-add-input:focus { color: var(--text); }
        .cl-footer {
          display: flex; align-items: center; justify-content: space-between;
          padding: 4px 12px; font-family: var(--font-mono); font-size: 10px;
          color: var(--text3); border-top: 1px solid var(--border); flex-shrink: 0;
        }
        .cl-complete-badge {
          font-size: 10px; color: var(--green);
          background: rgba(67,240,160,0.12); border-radius: 4px; padding: 1px 6px;
        }
      `}</style>
    </div>
  )
}
