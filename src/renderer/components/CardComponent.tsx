import { useMemo, useRef, useState, useCallback } from 'react'
import { useStore } from '../stores/useStore'
import { NoteCard } from './cards/NoteCard'
import { AICard } from './cards/AICard'
import { WebsiteCard } from './cards/WebsiteCard'
import { LinkCard } from './cards/LinkCard'
import { ChecklistCard } from './cards/ChecklistCard'
import { StatusCard } from './cards/StatusCard'
import { WeatherCard } from './cards/WeatherCard'
import { FragmentCard } from './cards/FragmentCard'
import { Trash2, GripHorizontal, Move, Droplets, Copy, Type, PanelTopClose, X } from 'lucide-react'
import type { Card } from '../types'

interface Props {
  card: Card
  transform?: { x: number; y: number; zoom: number }
  viewport?: { width: number; height: number } | null
  pointer?: { x: number; y: number } | null
}

const GRID_SIZE = 30
const SNAP_THRESHOLD = 8
const CARD_ICONS = ['◜', '◈', '✦', '⚡', '✳', '☼', '☾', '⌘', '◇', '⬡', '✺', '✳', '∞', '✎', '☯', '⚓', '⌁', '☁']
const ACCENT_SWATCHES = ['#06b6d4', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#6366f1', '#a855f7', '#ec4899', '#a8a29e', '#d4d4d8']
const TEXT_SCALES = [0.9, 1, 1.12]

function snapToGrid(value: number) {
  return Math.round(value / GRID_SIZE) * GRID_SIZE
}

function softlySnapToGrid(value: number) {
  const snapped = snapToGrid(value)
  return Math.abs(snapped - value) <= SNAP_THRESHOLD ? snapped : value
}

export function CardComponent({ card, transform, viewport, pointer }: Props) {
  const { updateCard, deleteCard, duplicateCard, selectedCardId, setSelectedCard, settings } = useStore()
  const isSelected = selectedCardId === card.id
  const dragRef = useRef<{ startX: number; startY: number; cx: number; cy: number } | null>(null)
  const resizeRef = useRef<{ startX: number; startY: number; w: number; h: number } | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [showStylePanel, setShowStylePanel] = useState(false)
  const [iconQuery, setIconQuery] = useState('')

  // Read zoom from the canvas transform element
  function getZoom() {
    const el = document.querySelector('.canvas-transform') as HTMLElement
    if (!el) return 1
    const match = el.style.transform.match(/scale\(([^)]+)\)/)
    return match ? parseFloat(match[1]) : 1
  }

  // Drag starts only from the drag-handle strip at the top
  const handleDragStart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    setSelectedCard(card.id)
    setIsDragging(true)
    dragRef.current = { startX: e.clientX, startY: e.clientY, cx: card.x, cy: card.y }

    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current) return
      const zoom = getZoom()
      const dx = (ev.clientX - dragRef.current.startX) / zoom
      const dy = (ev.clientY - dragRef.current.startY) / zoom
      const nextX = dragRef.current.cx + dx
      const nextY = dragRef.current.cy + dy
      updateCard(card.id, {
        x: settings.gridMagnetism !== false ? softlySnapToGrid(nextX) : nextX,
        y: settings.gridMagnetism !== false ? softlySnapToGrid(nextY) : nextY,
      })
    }
    const onUp = () => {
      dragRef.current = null
      setIsDragging(false)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [card.id, card.x, card.y, setSelectedCard, settings.gridMagnetism, updateCard])

  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    resizeRef.current = { startX: e.clientX, startY: e.clientY, w: card.width, h: card.height }

    const onMove = (ev: MouseEvent) => {
      if (!resizeRef.current) return
      const zoom = getZoom()
      const dw = (ev.clientX - resizeRef.current.startX) / zoom
      const dh = (ev.clientY - resizeRef.current.startY) / zoom
      const nextW = Math.max(240, resizeRef.current.w + dw)
      const nextH = Math.max(140, resizeRef.current.h + dh)
      updateCard(card.id, {
        width: settings.gridMagnetism !== false ? softlySnapToGrid(nextW) : nextW,
        height: settings.gridMagnetism !== false ? softlySnapToGrid(nextH) : nextH,
      })
    }
    const onUp = () => {
      resizeRef.current = null
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [card.height, card.id, card.width, settings.gridMagnetism, updateCard])

  const cardCenterX = transform ? transform.x + (card.x + card.width / 2) * transform.zoom : 0
  const cardCenterY = transform ? transform.y + (card.y + card.height / 2) * transform.zoom : 0
  const parallaxX = settings.cardParallax && pointer && viewport
    ? ((pointer.x - cardCenterX) / viewport.width) * -10
    : 0
  const parallaxY = settings.cardParallax && pointer && viewport
    ? ((pointer.y - cardCenterY) / viewport.height) * -10
    : 0

  const filteredIcons = useMemo(
    () => CARD_ICONS.filter(icon => icon.toLowerCase().includes(iconQuery.toLowerCase())),
    [iconQuery]
  )

  const cardStyle: React.CSSProperties = {
    position: 'absolute',
    left: card.x,
    top: card.y,
    width: card.width,
    height: card.height,
    transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0)`,
    '--card-text-scale': card.textScale ?? 1,
    ...(card.accentColor ? { '--card-accent': card.accentColor } as any : {}),
  }

  return (
    <div
      data-card
      className={`card ${isSelected ? 'selected' : ''} card-type-${card.type} ${settings.spawnAnimations !== false ? 'spawn-animated' : ''}`}
      style={cardStyle}
      onMouseDown={e => { e.stopPropagation(); setSelectedCard(card.id) }}
    >
      {isSelected && (
        <div className="card-stylebar" onMouseDown={e => e.stopPropagation()}>
          <button className="style-btn active" type="button" title="Move">
            <Move size={14} />
          </button>
          <button className="style-btn" type="button" title="Style" onClick={() => setShowStylePanel(v => !v)}>
            <Droplets size={14} />
          </button>
          {TEXT_SCALES.map(scale => (
            <button
              key={scale}
              className={`style-btn ${Math.abs((card.textScale ?? 1) - scale) < 0.01 ? 'active' : ''}`}
              type="button"
              title={`Text scale ${scale}`}
              onClick={() => updateCard(card.id, { textScale: scale })}
            >
              <Type size={12 + Math.round(scale * 2)} />
            </button>
          ))}
          <button className="style-btn" type="button" title="Duplicate" onClick={() => duplicateCard(card.id)}>
            <Copy size={14} />
          </button>
          <button className="style-btn" type="button" title="Delete" onClick={() => deleteCard(card.id)}>
            <Trash2 size={14} />
          </button>

          {showStylePanel && (
            <div className="card-stylepanel">
              <div className="stylepanel-header">
                <span>{card.title || 'Card'}</span>
                <button className="stylepanel-close" type="button" onClick={() => setShowStylePanel(false)}>
                  <X size={12} />
                </button>
              </div>
              <input
                className="stylepanel-search"
                value={iconQuery}
                onChange={e => setIconQuery(e.target.value)}
                placeholder="Search icons..."
              />
              <div className="stylepanel-label">Icons</div>
              <div className="stylepanel-icons">
                <button
                  className={`icon-chip ${!card.cardIcon ? 'active' : ''}`}
                  type="button"
                  onClick={() => updateCard(card.id, { cardIcon: undefined })}
                >
                  <PanelTopClose size={12} />
                </button>
                {filteredIcons.map(icon => (
                  <button
                    key={icon}
                    className={`icon-chip ${card.cardIcon === icon ? 'active' : ''}`}
                    type="button"
                    onClick={() => updateCard(card.id, { cardIcon: icon })}
                  >
                    {icon}
                  </button>
                ))}
              </div>
              <div className="stylepanel-swatches">
                {ACCENT_SWATCHES.map(color => (
                  <button
                    key={color}
                    className={`swatch ${card.accentColor === color ? 'active' : ''}`}
                    type="button"
                    style={{ background: color }}
                    onClick={() => updateCard(card.id, { accentColor: color })}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {(isDragging || isSelected) && settings.gridMagnetism !== false && (
        <div className="card-grid-guide" aria-hidden="true" />
      )}

      {/* ── Drag handle ── grabbing this moves the card */}
      <div
        className="card-drag-handle"
        onMouseDown={handleDragStart}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        title="Drag to move"
      >
        <div className="card-drag-left">
          <GripHorizontal size={12} className="card-grip-icon" />
          {card.cardIcon && <span className="card-custom-icon">{card.cardIcon}</span>}
          <span className="card-type-badge">{card.type}</span>
          <input
            className="card-title-input"
            value={card.title}
            onChange={e => updateCard(card.id, { title: e.target.value })}
            onMouseDown={e => e.stopPropagation()} // stop drag when editing title
            onClick={e => e.stopPropagation()}
          />
        </div>
        <button
          className="card-delete"
          onMouseDown={e => e.stopPropagation()}
          onClick={e => { e.stopPropagation(); deleteCard(card.id) }}
          title="Delete"
        >
          <Trash2 size={12} />
        </button>
      </div>

      {/* ── Card body — all interaction lives here, mouse events don't propagate to canvas ── */}
      <div
        className="card-body"
        onMouseDown={e => e.stopPropagation()}
      >
        {card.type === 'note'      && <NoteCard     card={card} />}
        {card.type === 'ai'        && <AICard        card={card} />}
        {card.type === 'website'   && <WebsiteCard   card={card} />}
        {card.type === 'link'      && <LinkCard      card={card} />}
        {card.type === 'checklist' && <ChecklistCard card={card} />}
        {card.type === 'status'    && <StatusCard    card={card} />}
        {card.type === 'weather'   && <WeatherCard   card={card} />}
        {card.type === 'fragment'  && <FragmentCard  card={card} />}
      </div>

      {/* ── Resize handle ── */}
      <div
        className="card-resize"
        onMouseDown={handleResizeStart}
        title="Drag to resize"
      />

      <style>{`
        .card {
          background: var(--bg2);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          box-shadow: var(--card-shadow);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          transition: border-color 0.15s, box-shadow 0.15s, transform 0.18s ease-out;
          user-select: none;
        }
        .card-grid-guide {
          position: absolute;
          left: -76px;
          top: -76px;
          width: calc(100% + 152px);
          height: calc(100% + 152px);
          border-radius: 26px;
          background-image:
            linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px);
          background-size: 30px 30px;
          opacity: 0.18;
          mask-image: radial-gradient(circle at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 74%);
          pointer-events: none;
        }
        .card-stylebar {
          position: absolute;
          left: 12px;
          top: -56px;
          display: flex;
          align-items: center;
          gap: 2px;
          padding: 8px;
          border-radius: 12px;
          background: color-mix(in srgb, var(--bg2) 92%, transparent);
          border: 1px solid var(--border2);
          box-shadow: 0 16px 40px rgba(0,0,0,0.42);
          z-index: 25;
        }
        .style-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--text3);
          transition: all 0.14s ease;
        }
        .style-btn:hover,
        .style-btn.active {
          background: var(--surface2);
          color: var(--text);
        }
        .card-stylepanel {
          position: absolute;
          left: 0;
          top: 52px;
          width: 320px;
          padding: 14px;
          border-radius: 16px;
          background: color-mix(in srgb, var(--bg2) 94%, transparent);
          border: 1px solid var(--border2);
          box-shadow: 0 24px 52px rgba(0,0,0,0.5);
        }
        .stylepanel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          font-size: 12px;
          font-weight: 600;
          color: var(--text2);
        }
        .stylepanel-close {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--text3);
        }
        .stylepanel-search {
          width: 100%;
          height: 38px;
          border-radius: 10px;
          border: 1px solid var(--border2);
          background: rgba(255,255,255,0.02);
          padding: 0 12px;
          font-size: 12px;
          margin-bottom: 12px;
        }
        .stylepanel-label {
          margin-bottom: 8px;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text3);
        }
        .stylepanel-icons {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 8px;
          margin-bottom: 14px;
          max-height: 180px;
          overflow-y: auto;
        }
        .icon-chip {
          height: 36px;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--accent2);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
        }
        .icon-chip.active {
          border-color: var(--accent);
          background: var(--accent-glow);
          color: var(--text);
        }
        .stylepanel-swatches {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }
        .swatch {
          width: 18px;
          height: 18px;
          border-radius: 999px;
          border: 2px solid transparent;
          box-shadow: 0 0 0 1px rgba(255,255,255,0.12);
        }
        .swatch.active {
          border-color: white;
        }
        .card.spawn-animated {
          animation: cardSpawnIn 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes cardSpawnIn {
          from {
            opacity: 0;
            transform: translate3d(${parallaxX}px, ${parallaxY + 12}px, 0) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translate3d(${parallaxX}px, ${parallaxY}px, 0) scale(1);
          }
        }
        .card:hover { border-color: var(--card-accent, var(--border2)); }
        .card.selected {
          border-color: var(--card-accent, var(--accent));
          box-shadow: var(--card-shadow), 0 0 0 2px color-mix(in srgb, var(--card-accent, var(--accent)) 30%, transparent);
        }
        .card-type-ai {
          background: linear-gradient(160deg, var(--bg2) 0%, rgba(124,109,240,0.06) 100%);
        }
        .card-type-badge {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--card-accent, var(--accent2));
          background: color-mix(in srgb, var(--card-accent, var(--accent)) 20%, transparent);
          border-radius: 4px;
          padding: 2px 6px;
          flex-shrink: 0;
        }
        .card-drag-handle {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 10px 8px 8px;
          border-bottom: 1px solid var(--border);
          flex-shrink: 0;
          background: var(--surface);
          transition: background 0.1s;
        }
        .card-drag-handle:hover { background: var(--surface2); }

        .card-drag-left {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 7px;
          min-width: 0;
        }
        .card-custom-icon {
          font-size: 14px;
          color: var(--card-accent, var(--accent2));
          line-height: 1;
          flex-shrink: 0;
        }
        .card-grip-icon {
          color: var(--text3);
          flex-shrink: 0;
          opacity: 0;
          transition: opacity 0.15s;
        }
        .card:hover .card-grip-icon { opacity: 1; }

        .card-title-input {
          font-family: var(--font-display);
          font-size: calc(12px * var(--card-text-scale, 1));
          font-weight: 600;
          color: var(--text);
          background: transparent;
          border: none;
          outline: none;
          flex: 1;
          min-width: 0;
          user-select: text;
          cursor: text;
        }
        .card-delete {
          opacity: 0;
          color: var(--text3);
          padding: 4px;
          border-radius: 5px;
          display: flex;
          align-items: center;
          transition: opacity 0.15s;
          flex-shrink: 0;
          cursor: pointer;
        }
        .card:hover .card-delete { opacity: 1; }
        .card-delete:hover { color: var(--danger); background: rgba(240,67,67,0.1); }

        .card-body {
          flex: 1;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }

        /* Resize grip — bottom-right corner */
        .card-resize {
          position: absolute;
          bottom: 0; right: 0;
          width: 18px; height: 18px;
          cursor: nwse-resize;
          z-index: 10;
        }
        .card-resize::after {
          content: '';
          position: absolute;
          bottom: 4px; right: 4px;
          width: 8px; height: 8px;
          border-right: 2px solid var(--border2);
          border-bottom: 2px solid var(--border2);
          border-radius: 1px;
          opacity: 0;
          transition: opacity 0.15s;
        }
        .card:hover .card-resize::after { opacity: 1; }
      `}</style>
    </div>
  )
}
