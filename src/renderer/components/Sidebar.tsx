import { useState } from 'react'
import { useStore } from '../stores/useStore'
import { Plus, Settings, Trash2, BarChart2 } from 'lucide-react'
import { LogsDashboard } from './LogsDashboard'

const EMOJIS = ['🌌', '🪐', '⚡', '🧠', '🔮', '🌙', '☀️', '🌊', '🔥', '❄️', '🌿', '💡']

export function Sidebar() {
  const { grids, settings, addGrid, deleteGrid, setActiveGrid, setSettingsOpen, renameGrid } = useStore()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newName, setNewName] = useState('')
  const [logsOpen, setLogsOpen] = useState(false)

  const handleAdd = () => {
    const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)]
    addGrid('New Grid', emoji)
  }

  return (
    <aside>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="logo-icon">◈</span>
          <span className="logo-text">Spacesuit</span>
        </div>
      </div>

      <div className="sidebar-section-label">GRIDS</div>

      <div className="sidebar-grids">
        {grids.map(grid => (
          <div
            key={grid.id}
            className={`grid-item ${settings.activeGridId === grid.id ? 'active' : ''}`}
            onClick={() => setActiveGrid(grid.id)}
            onDoubleClick={() => { setEditingId(grid.id); setNewName(grid.name) }}
          >
            <span className="grid-emoji">{grid.emoji}</span>
            {editingId === grid.id ? (
              <input
                className="grid-name-input"
                value={newName}
                autoFocus
                onChange={e => setNewName(e.target.value)}
                onBlur={() => { renameGrid(grid.id, newName || grid.name); setEditingId(null) }}
                onKeyDown={e => {
                  if (e.key === 'Enter') { renameGrid(grid.id, newName || grid.name); setEditingId(null) }
                  if (e.key === 'Escape') setEditingId(null)
                }}
                onClick={e => e.stopPropagation()}
              />
            ) : (
              <span className="grid-name">{grid.name}</span>
            )}
            {grids.length > 1 && settings.activeGridId === grid.id && (
              <button
                className="grid-delete"
                onClick={e => { e.stopPropagation(); deleteGrid(grid.id) }}
                title="Delete grid"
              >
                <Trash2 size={12} />
              </button>
            )}
          </div>
        ))}
      </div>

      <button className="sidebar-add-btn" onClick={handleAdd}>
        <Plus size={14} />
        <span>New Grid</span>
      </button>

      <div className="sidebar-footer">
        <button className="sidebar-icon-btn" onClick={() => setLogsOpen(true)} title="Activity Logs">
          <BarChart2 size={16} />
          <span>Logs</span>
        </button>
        <button className="sidebar-icon-btn" onClick={() => setSettingsOpen(true)} title="Settings">
          <Settings size={16} />
          <span>Settings</span>
        </button>
      </div>

      <LogsDashboard open={logsOpen} onClose={() => setLogsOpen(false)} />

      <style>{`
        aside {
          width: 220px;
          flex-shrink: 0;
          height: 100%;
          background: var(--bg2);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .sidebar-header {
          padding: 20px 16px 12px;
          border-bottom: 1px solid var(--border);
        }
        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .logo-icon {
          font-size: 20px;
          color: var(--accent2);
          line-height: 1;
        }
        .logo-text {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 15px;
          letter-spacing: -0.01em;
          background: linear-gradient(135deg, var(--text) 0%, var(--accent2) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .sidebar-section-label {
          padding: 16px 16px 6px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--text3);
          font-family: var(--font-mono);
        }
        .sidebar-grids {
          flex: 1;
          overflow-y: auto;
          padding: 4px 8px;
        }
        .grid-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 10px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.15s ease;
          position: relative;
        }
        .grid-item:hover { background: var(--surface2); }
        .grid-item.active {
          background: var(--accent-glow);
          box-shadow: inset 0 0 0 1px rgba(124,109,240,0.3);
        }
        .grid-emoji { font-size: 15px; flex-shrink: 0; }
        .grid-name {
          font-size: 13px;
          font-weight: 500;
          color: var(--text2);
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .grid-item.active .grid-name { color: var(--text); }
        .grid-name-input {
          flex: 1;
          font-size: 13px;
          font-weight: 500;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text);
          user-select: text;
          padding: 0;
        }
        .grid-delete {
          opacity: 0;
          color: var(--text3);
          padding: 2px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          transition: opacity 0.15s;
        }
        .grid-item:hover .grid-delete { opacity: 1; }
        .grid-delete:hover { color: var(--danger); }
        .sidebar-add-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 8px;
          padding: 9px 12px;
          border-radius: 8px;
          background: var(--surface);
          border: 1px dashed var(--border2);
          color: var(--text3);
          font-size: 12px;
          font-family: var(--font-display);
          font-weight: 500;
          transition: all 0.15s ease;
          cursor: pointer;
        }
        .sidebar-add-btn:hover {
          background: var(--surface2);
          color: var(--text2);
          border-color: var(--accent);
        }
        .sidebar-footer {
          padding: 8px;
          border-top: 1px solid var(--border);
        }
        .sidebar-icon-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 9px 10px;
          border-radius: 8px;
          color: var(--text3);
          font-size: 13px;
          font-family: var(--font-display);
          font-weight: 500;
          transition: all 0.15s ease;
          cursor: pointer;
        }
        .sidebar-icon-btn:hover { background: var(--surface2); color: var(--text); }
      `}</style>
    </aside>
  )
}
