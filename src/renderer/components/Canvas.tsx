import { useRef, useState, useCallback, useEffect } from 'react'
import { useStore } from '../stores/useStore'
import { CardComponent } from './CardComponent'
import { Type, Bot, Globe, Link, CheckSquare, Cloud, Sparkles } from 'lucide-react'
import type { CardType } from '../types'

const ZOOM_MIN = 0.2
const ZOOM_MAX = 3
const GRID_SIZE = 30
const HOVER_RADIUS = 3
const NOTE_EMOJIS = ['◜', '◈', '✦', '⚡', '☁', '☾', '☼', '⌁', '✳', '◇', '⬡', '✎']

function positiveModulo(value: number, mod: number) {
  return ((value % mod) + mod) % mod
}

function buildHoverMesh(pointer: { x: number; y: number }, transform: { x: number; y: number; zoom: number }, viewport: { width: number; height: number }) {
  const spacing = GRID_SIZE * transform.zoom
  if (spacing <= 0) return { points: [], lines: [] }

  const offsetX = positiveModulo(transform.x, spacing)
  const offsetY = positiveModulo(transform.y, spacing)
  const centerGridX = Math.round((pointer.x - offsetX) / spacing)
  const centerGridY = Math.round((pointer.y - offsetY) / spacing)

  const points: Array<{ key: string; x: number; y: number; active: boolean; radius: number; alpha: number }> = []
  const lines: Array<{ key: string; x1: number; y1: number; x2: number; y2: number; active: boolean; alpha: number }> = []
  const cache = new Map<string, { x: number; y: number; active: boolean; radius: number; alpha: number }>()

  for (let gx = centerGridX - HOVER_RADIUS; gx <= centerGridX + HOVER_RADIUS; gx++) {
    for (let gy = centerGridY - HOVER_RADIUS; gy <= centerGridY + HOVER_RADIUS; gy++) {
      const baseX = offsetX + gx * spacing
      const baseY = offsetY + gy * spacing
      if (baseX < -spacing || baseX > viewport.width + spacing || baseY < -spacing || baseY > viewport.height + spacing) continue

      const dx = baseX - pointer.x
      const dy = baseY - pointer.y
      const dist = Math.hypot(dx, dy)
      const gaussian = Math.exp(-Math.pow(dist / (spacing * 1.95), 2))
      const eased = Math.pow(gaussian, 1.65)
      const skewX = (dx / spacing) * 1.15 * eased
      const skewY = (dy / spacing) * -0.65 * eased + Math.sin((gx - centerGridX) * 0.8) * 0.16 * eased
      const point = {
        x: baseX + skewX,
        y: baseY + skewY,
        active: eased > 0.22,
        radius: 0.72 + eased * 0.8,
        alpha: eased,
      }
      const key = `${gx}:${gy}`
      cache.set(key, point)
      points.push({ key, ...point })
    }
  }

  for (let gx = centerGridX - HOVER_RADIUS; gx <= centerGridX + HOVER_RADIUS; gx++) {
    for (let gy = centerGridY - HOVER_RADIUS; gy <= centerGridY + HOVER_RADIUS; gy++) {
      const current = cache.get(`${gx}:${gy}`)
      if (!current) continue
      const right = cache.get(`${gx + 1}:${gy}`)
      const down = cache.get(`${gx}:${gy + 1}`)
      if (right) {
        lines.push({
          key: `h:${gx}:${gy}`,
          x1: current.x,
          y1: current.y,
          x2: right.x,
          y2: right.y,
          active: current.active && right.active && Math.abs(gy - centerGridY) === 0 && Math.abs(gx - centerGridX) <= 1,
          alpha: Math.min(current.alpha, right.alpha),
        })
      }
      if (down) {
        lines.push({
          key: `v:${gx}:${gy}`,
          x1: current.x,
          y1: current.y,
          x2: down.x,
          y2: down.y,
          active: current.active && down.active && Math.abs(gx - centerGridX) === 0 && Math.abs(gy - centerGridY) <= 1,
          alpha: Math.min(current.alpha, down.alpha),
        })
      }
    }
  }

  return { points, lines }
}

export function Canvas() {
  const { grids, settings, cards, addCard, updateCard, updateGridView, setSelectedCard, setPowerbarOpen } = useStore()
  const activeGrid = grids.find(g => g.id === settings.activeGridId)

  const [transform, setTransform] = useState({
    x: activeGrid?.viewX ?? 0,
    y: activeGrid?.viewY ?? 0,
    zoom: activeGrid?.viewZoom ?? 1,
  })
  const [isPanning, setIsPanning] = useState(false)
  const [addMenuPos, setAddMenuPos] = useState<{ x: number; y: number } | null>(null)
  const addMenuCanvasRef = useRef<{ x: number; y: number } | null>(null)
  const panStart = useRef<{ mx: number; my: number; tx: number; ty: number } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (activeGrid) {
      setTransform({ x: activeGrid.viewX, y: activeGrid.viewY, zoom: activeGrid.viewZoom })
    }
  }, [settings.activeGridId])

  const screenToCanvas = useCallback((sx: number, sy: number) => ({
    x: (sx - transform.x) / transform.zoom,
    y: (sy - transform.y) / transform.zoom,
  }), [transform])

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    if (e.ctrlKey || e.metaKey) {
      const rect = containerRef.current!.getBoundingClientRect()
      const ox = e.clientX - rect.left
      const oy = e.clientY - rect.top
      const delta = -e.deltaY * 0.005
      setTransform(t => {
        const newZoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, t.zoom * (1 + delta)))
        const scale = newZoom / t.zoom
        return { zoom: newZoom, x: ox - (ox - t.x) * scale, y: oy - (oy - t.y) * scale }
      })
    } else {
      setTransform(t => ({ ...t, x: t.x - e.deltaX, y: t.y - e.deltaY }))
    }
  }, [])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      setIsPanning(true)
      panStart.current = { mx: e.clientX, my: e.clientY, tx: transform.x, ty: transform.y }
      e.preventDefault()
      return
    }
    if (e.button === 0) {
      setSelectedCard(null)
      setAddMenuPos(null)
      addMenuCanvasRef.current = null
    }
  }, [transform, setSelectedCard])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (rect) {
      setPointer({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    }
    if (isPanning && panStart.current) {
      const dx = e.clientX - panStart.current.mx
      const dy = e.clientY - panStart.current.my
      setTransform(t => ({ ...t, x: panStart.current!.tx + dx, y: panStart.current!.ty + dy }))
    }
  }, [isPanning])

  const handleMouseUp = useCallback(() => {
    if (isPanning) {
      setIsPanning(false)
      panStart.current = null
      if (activeGrid) {
        updateGridView(activeGrid.id, transform.x, transform.y, transform.zoom)
      }
    }
  }, [isPanning, transform, activeGrid])

  const handleDoubleClick = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('[data-card]')) return
    if ((e.target as HTMLElement).closest('.add-menu')) return
    const rect = containerRef.current!.getBoundingClientRect()
    const canvasPos = screenToCanvas(e.clientX - rect.left, e.clientY - rect.top)
    if (!activeGrid) return
    const emoji = NOTE_EMOJIS[Math.floor(Math.random() * NOTE_EMOJIS.length)]
    const newCard = addCard('note', activeGrid.id, canvasPos.x - 160, canvasPos.y - 60)
    updateCard(newCard.id, {
      title: `${emoji} Untitled`,
      cardIcon: emoji,
      accentColor: '#06b6d4',
    })
  }, [activeGrid, addCard, screenToCanvas, updateCard])

  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('[data-card]')) return
    e.preventDefault()
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    addMenuCanvasRef.current = screenToCanvas(e.clientX - rect.left, e.clientY - rect.top)
    setAddMenuPos({ x: e.clientX, y: e.clientY })
  }, [screenToCanvas])

  const handleAddCard = useCallback((type: CardType) => {
    const canvasPos = addMenuCanvasRef.current
    if (!canvasPos || !activeGrid) return

    const nextCard = addCard(type, activeGrid.id, canvasPos.x - 160, canvasPos.y - 60)
    if (type === 'note') {
      const emoji = NOTE_EMOJIS[Math.floor(Math.random() * NOTE_EMOJIS.length)]
      updateCard(nextCard.id, {
        title: `${emoji} Untitled`,
        cardIcon: emoji,
        accentColor: '#06b6d4',
      })
    }

    setAddMenuPos(null)
    addMenuCanvasRef.current = null
  }, [activeGrid, addCard, updateCard])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setPowerbarOpen(true)
      }
      if (e.key === 'Escape') {
        setAddMenuPos(null)
        addMenuCanvasRef.current = null
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const gridCards = cards.filter(c => c.gridId === settings.activeGridId)
  const viewport = containerRef.current
    ? { width: containerRef.current.clientWidth, height: containerRef.current.clientHeight }
    : null
  const mesh = pointer && viewport ? buildHoverMesh(pointer, transform, viewport) : null
  const ADD_ITEMS: { type: CardType; icon: React.ReactNode; label: string; shortcut: string }[] = [
    { type: 'note', icon: <Type size={14} />, label: 'Note', shortcut: 'N' },
    { type: 'ai', icon: <Bot size={14} />, label: 'AI Processor', shortcut: 'A' },
    { type: 'checklist', icon: <CheckSquare size={14} />, label: 'Checklist', shortcut: 'C' },
    { type: 'weather', icon: <Cloud size={14} />, label: 'Weather', shortcut: 'W' },
    { type: 'website', icon: <Globe size={14} />, label: 'Website', shortcut: 'S' },
    { type: 'link', icon: <Link size={14} />, label: 'Link', shortcut: 'L' },
    { type: 'fragment', icon: <Sparkles size={14} />, label: 'Fragment', shortcut: 'F' },
  ]

  return (
    <div
      ref={containerRef}
      className="canvas-root"
      onContextMenu={handleContextMenu}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onDoubleClick={handleDoubleClick}
      onMouseLeave={() => setPointer(null)}
      style={{ cursor: isPanning ? 'grabbing' : 'default' }}
    >
      {/* Dot grid background */}
      <div className="canvas-grid" style={{
        backgroundPosition: `${transform.x % (GRID_SIZE * transform.zoom)}px ${transform.y % (GRID_SIZE * transform.zoom)}px`,
        backgroundSize: `${GRID_SIZE * transform.zoom}px ${GRID_SIZE * transform.zoom}px`,
      }} />
      {mesh && (
        <svg
          className="canvas-mesh"
          viewBox={`0 0 ${viewport!.width} ${viewport!.height}`}
          preserveAspectRatio="none"
        >
          {mesh.lines.map(line => (
            <line
              key={line.key}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              className={line.active ? 'mesh-line active' : 'mesh-line'}
              style={{ opacity: line.active ? 0.05 + line.alpha * 0.12 : 0.004 + line.alpha * 0.012 }}
            />
          ))}
          {mesh.points.map(point => (
            <circle
              key={point.key}
              cx={point.x}
              cy={point.y}
              r={point.radius}
              className={point.active ? 'mesh-dot active' : 'mesh-dot'}
              style={{ opacity: point.active ? 0.06 + point.alpha * 0.38 : 0.01 + point.alpha * 0.045 }}
            />
          ))}
        </svg>
      )}

      {/* Transform layer */}
      <div
        className="canvas-transform"
        style={{ transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.zoom})` }}
      >
        {gridCards.map(card => (
          <CardComponent
            key={card.id}
            card={card}
            transform={transform}
            viewport={viewport}
            pointer={pointer}
          />
        ))}
      </div>

      {/* Zoom % badge */}
      <div className="zoom-indicator">{Math.round(transform.zoom * 100)}%</div>

      {/* Empty state hint */}
      {gridCards.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">◈</div>
          <p>Double-click anywhere to drop a note</p>
          <p className="empty-hint">Right-click to add other cards</p>
          <p className="empty-hint">or press <kbd>⌘K</kbd> / <kbd>Ctrl+K</kbd> to search</p>
        </div>
      )}

      {addMenuPos && (
        <>
          <div
            className="add-menu-backdrop"
            onMouseDown={e => {
              e.stopPropagation()
              setAddMenuPos(null)
              addMenuCanvasRef.current = null
            }}
          />
          <div
            className="add-menu"
            style={{ left: addMenuPos.x, top: addMenuPos.y }}
            onMouseDown={e => e.stopPropagation()}
          >
            <div className="add-menu-label">Add to grid</div>
            {ADD_ITEMS.map(item => (
              <button
                key={item.type}
                className="add-menu-item"
                onMouseDown={e => {
                  e.stopPropagation()
                  handleAddCard(item.type)
                }}
                type="button"
              >
                <span className="add-menu-icon">{item.icon}</span>
                <span className="add-menu-text">{item.label}</span>
                <span className="add-menu-shortcut">{item.shortcut}</span>
              </button>
            ))}
          </div>
        </>
      )}

      <style>{`
        .canvas-root {
          flex: 1; height: 100%;
          position: relative; overflow: hidden;
          background: var(--bg);
        }
        .canvas-grid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, var(--border) 1px, transparent 1px);
          pointer-events: none; opacity: var(--grid-opacity);
        }
        .canvas-mesh {
          position: absolute; inset: 0;
          pointer-events: none;
          filter: drop-shadow(0 0 8px rgba(255,255,255,0.04));
        }
        .mesh-line {
          stroke: rgba(255,255,255,0.7);
          stroke-width: 0.9;
        }
        .mesh-line.active {
          stroke: rgba(255,255,255,0.92);
        }
        .mesh-dot {
          fill: rgba(255,255,255,0.75);
        }
        .mesh-dot.active {
          fill: rgba(255,255,255,0.96);
        }
        .canvas-transform {
          position: absolute; top: 0; left: 0;
          transform-origin: 0 0; will-change: transform;
        }
        .zoom-indicator {
          position: absolute; bottom: 16px; right: 16px;
          font-family: var(--font-mono); font-size: 11px;
          color: var(--text3); background: var(--surface);
          border: 1px solid var(--border); border-radius: 6px;
          padding: 4px 8px; pointer-events: none;
        }
        .empty-state {
          position: absolute; inset: 0;
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 8px; pointer-events: none;
        }
        .empty-icon { font-size: 48px; color: var(--border2); margin-bottom: 8px; }
        .empty-state p { color: var(--text3); font-size: 14px; }
        .empty-hint { font-size: 12px !important; }
        .empty-hint kbd {
          background: var(--surface2); border: 1px solid var(--border2);
          border-radius: 4px; padding: 1px 5px;
          font-family: var(--font-mono); font-size: 11px;
        }
        .add-menu-backdrop { position: fixed; inset: 0; z-index: 999; }
        .add-menu {
          position: fixed;
          z-index: 1000;
          background: color-mix(in srgb, var(--bg2) 94%, transparent);
          border: 1px solid var(--border2);
          border-radius: 12px;
          padding: 6px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.55);
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 196px;
          transform: translate(-12px, -12px);
          animation: menuPop 0.12s cubic-bezier(0.16,1,0.3,1);
        }
        @keyframes menuPop {
          from { opacity: 0; transform: translate(-12px, -6px) scale(0.97); }
          to { opacity: 1; transform: translate(-12px, -12px) scale(1); }
        }
        .add-menu-label {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--text3);
          padding: 4px 10px 6px;
        }
        .add-menu-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 10px;
          border-radius: 8px;
          font-size: 13px;
          font-family: var(--font-display);
          font-weight: 500;
          color: var(--text2);
          cursor: pointer;
          width: 100%;
          text-align: left;
          transition: all 0.08s;
        }
        .add-menu-item:hover {
          background: var(--accent-glow);
          color: var(--text);
        }
        .add-menu-icon {
          color: var(--accent2);
          display: flex;
          align-items: center;
        }
        .add-menu-text { flex: 1; }
        .add-menu-shortcut {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--text3);
          background: var(--surface2);
          border: 1px solid var(--border);
          border-radius: 3px;
          padding: 1px 5px;
        }
      `}</style>
    </div>
  )
}
