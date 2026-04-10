import { useState } from 'react'
import { useStore } from '../../stores/useStore'
import type { Card, StatusItem } from '../../types'

interface Props { card: Card }

const DOT_CYCLE: Array<StatusItem['value']> = ['green', 'yellow', 'red']
const DOT_COLORS: Record<string, string> = {
  green:  '#43f0a0',
  yellow: '#f0c843',
  red:    '#f04343',
}

function logStatusToDb(card: Card, items: StatusItem[], grids: any[]) {
  const api = (window as any).electronAPI
  if (!api?.db) return
  const grid = grids.find((g: any) => g.id === card.gridId)
  api.db.logStatus({
    date: new Date().toISOString().slice(0, 10),
    card_id: card.id,
    card_title: card.title,
    grid_id: card.gridId,
    grid_name: grid?.name ?? 'Unknown',
    items: items.filter(i => i.type === 'dot').map(i => ({ label: i.label, value: i.value })),
  })
}

export function StatusCard({ card }: Props) {
  const { updateCard, grids } = useStore()
  const items: StatusItem[] = card.statusItems || []

  const cycleDot = (idx: number) => {
    const next = [...items]
    const cur  = next[idx].value
    const curI = DOT_CYCLE.indexOf(cur as any)
    next[idx] = { ...next[idx], value: DOT_CYCLE[(curI + 1) % DOT_CYCLE.length] }
    updateCard(card.id, { statusItems: next })
    setTimeout(() => logStatusToDb(card, next, grids), 500)
  }

  return (
    <div className="status-card" onMouseDown={e => e.stopPropagation()}>
      {/* Status dots row */}
      <div className="st-dots-row">
        {items.filter(i => i.type === 'dot').map((item, idx) => (
          <div
            key={idx}
            className="st-dot-item"
            onClick={() => cycleDot(idx)}
            title={`${item.label}: ${item.value} — click to cycle`}
          >
            <div
              className="st-dot"
              style={{ background: DOT_COLORS[item.value] ?? 'var(--text3)' }}
            />
            <span className="st-dot-label">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Notes content */}
      {card.content && (
        <div className="st-notes">
          <textarea
            className="st-notes-input"
            value={card.content}
            onChange={e => updateCard(card.id, { content: e.target.value })}
            onClick={e => e.stopPropagation()}
            placeholder="Notes…"
          />
        </div>
      )}

      {!card.content && (
        <div className="st-notes">
          <textarea
            className="st-notes-input"
            value={''}
            onChange={e => updateCard(card.id, { content: e.target.value })}
            onClick={e => e.stopPropagation()}
            placeholder="Add notes here…"
          />
        </div>
      )}

      <style>{`
        .status-card { display: flex; flex-direction: column; height: 100%; overflow: hidden; }

        .st-dots-row {
          display: flex; gap: 6px; flex-wrap: wrap;
          padding: 10px 12px; flex-shrink: 0;
          border-bottom: 1px solid var(--border);
        }
        .st-dot-item {
          display: flex; align-items: center; gap: 6px;
          padding: 4px 10px; border-radius: 20px;
          background: var(--surface); border: 1px solid var(--border);
          cursor: pointer; transition: all 0.12s;
          user-select: none;
        }
        .st-dot-item:hover { background: var(--surface2); }
        .st-dot {
          width: 9px; height: 9px; border-radius: 50%;
          flex-shrink: 0;
          box-shadow: 0 0 6px currentColor;
          transition: background 0.2s;
        }
        .st-dot-label {
          font-family: var(--font-display); font-size: 12px; font-weight: 600;
          color: var(--text2);
        }

        .st-notes {
          flex: 1; display: flex; overflow: hidden;
        }
        .st-notes-input {
          flex: 1; resize: none; width: 100%;
          font-family: var(--font-mono); font-size: 12px;
          line-height: 1.7; color: var(--text2);
          background: transparent; border: none; outline: none;
          padding: 10px 12px; user-select: text;
        }
        .st-notes-input::placeholder { color: var(--text3); opacity: 0.5; }
      `}</style>
    </div>
  )
}
