import { useState } from 'react'
import { useStore } from '../../stores/useStore'
import { ExternalLink, ArrowRight, ChevronDown } from 'lucide-react'
import type { Card } from '../../types'

interface Props { card: Card }

export function LinkCard({ card }: Props) {
  const { updateCard, grids, setActiveGrid } = useStore()
  const [tab, setTab] = useState<'grid' | 'url'>(
    card.content.startsWith('grid:') ? 'grid' : card.content ? 'url' : 'grid'
  )
  const [gridDropdown, setGridDropdown] = useState(false)

  const isGridLink = card.content.startsWith('grid:')
  const targetGridId = isGridLink ? card.content.replace('grid:', '') : null
  const targetGrid = grids.find(g => g.id === targetGridId)

  const openExternal = () => {
    const api = (window as any).electronAPI
    if (api && card.content) api.shell.openExternal(card.content)
    else if (card.content) window.open(card.content, '_blank')
  }

  const selectGrid = (id: string) => {
    updateCard(card.id, { content: 'grid:' + id })
    setGridDropdown(false)
  }

  return (
    <div className="link-card" onClick={e => e.stopPropagation()}>
      {/* Tab switcher */}
      <div className="link-tabs">
        <button
          className={`link-tab ${tab === 'grid' ? 'active' : ''}`}
          onClick={() => { setTab('grid'); if (!isGridLink) updateCard(card.id, { content: '' }) }}
        >
          Grid link
        </button>
        <button
          className={`link-tab ${tab === 'url' ? 'active' : ''}`}
          onClick={() => { setTab('url'); if (isGridLink) updateCard(card.id, { content: '' }) }}
        >
          URL
        </button>
      </div>

      {tab === 'grid' ? (
        <div className="link-grid-tab">
          {/* Grid picker */}
          <div className="link-grid-picker-wrap">
            <button
              className="link-grid-picker"
              onClick={() => setGridDropdown(v => !v)}
            >
              {targetGrid ? (
                <>
                  <span className="lg-emoji">{targetGrid.emoji}</span>
                  <span className="lg-name">{targetGrid.name}</span>
                </>
              ) : (
                <span className="lg-placeholder">Select a grid…</span>
              )}
              <ChevronDown size={12} style={{ marginLeft: 'auto', color: 'var(--text3)' }} />
            </button>

            {gridDropdown && (
              <>
                <div className="link-grid-backdrop" onClick={() => setGridDropdown(false)} />
                <div className="link-grid-dropdown">
                  {grids.map(g => (
                    <button
                      key={g.id}
                      className={`lgd-item ${g.id === targetGridId ? 'active' : ''}`}
                      onClick={() => selectGrid(g.id)}
                    >
                      <span>{g.emoji}</span>
                      <span>{g.name}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {targetGrid && (
            <button className="link-action-btn grid-link" onClick={() => setActiveGrid(targetGrid.id)}>
              <span>{targetGrid.emoji}</span>
              <span>Jump to {targetGrid.name}</span>
              <ArrowRight size={13} />
            </button>
          )}
        </div>
      ) : (
        <div className="link-url-tab">
          <textarea
            className="link-url-input"
            value={isGridLink ? '' : card.content}
            onChange={e => updateCard(card.id, { content: e.target.value })}
            placeholder="https://…"
          />
          {card.content && !isGridLink && (
            <button className="link-action-btn external-link" onClick={openExternal}>
              <ExternalLink size={13} />
              <span>Open Link</span>
            </button>
          )}
        </div>
      )}

      <style>{`
        .link-card {
          flex: 1; display: flex; flex-direction: column; gap: 0; overflow: hidden;
        }

        /* Tabs */
        .link-tabs {
          display: flex; border-bottom: 1px solid var(--border); flex-shrink: 0;
        }
        .link-tab {
          flex: 1; padding: 8px 12px; font-size: 11px; font-family: var(--font-mono);
          color: var(--text3); cursor: pointer; background: none; border: none;
          border-bottom: 2px solid transparent; transition: all 0.15s;
          margin-bottom: -1px;
        }
        .link-tab:hover { color: var(--text2); }
        .link-tab.active { color: var(--accent2); border-bottom-color: var(--accent); }

        /* Grid tab */
        .link-grid-tab {
          flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 12px;
        }
        .link-grid-picker-wrap { position: relative; }
        .link-grid-picker {
          width: 100%; display: flex; align-items: center; gap: 8px;
          padding: 9px 12px; border-radius: 8px; cursor: pointer;
          background: var(--surface); border: 1px solid var(--border);
          font-family: var(--font-display); font-size: 13px; font-weight: 500;
          color: var(--text); transition: border-color 0.15s;
        }
        .link-grid-picker:hover { border-color: var(--border2); }
        .lg-emoji { font-size: 15px; }
        .lg-name { color: var(--text); }
        .lg-placeholder { color: var(--text3); font-size: 12px; }

        .link-grid-backdrop { position: fixed; inset: 0; z-index: 99; }
        .link-grid-dropdown {
          position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 100;
          background: var(--bg2); border: 1px solid var(--border2);
          border-radius: 10px; padding: 5px; box-shadow: 0 12px 32px rgba(0,0,0,0.5);
        }
        .lgd-item {
          width: 100%; display: flex; align-items: center; gap: 8px;
          padding: 8px 10px; border-radius: 7px; font-size: 13px;
          font-family: var(--font-display); font-weight: 500;
          color: var(--text2); cursor: pointer; background: none; border: none;
          text-align: left; transition: background 0.1s;
        }
        .lgd-item:hover { background: var(--surface2); color: var(--text); }
        .lgd-item.active { color: var(--accent2); }

        /* URL tab */
        .link-url-tab {
          flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 12px;
        }
        .link-url-input {
          flex: 1; resize: none; font-family: var(--font-mono); font-size: 11px;
          color: var(--text2); background: var(--surface); border: 1px solid var(--border);
          border-radius: 7px; padding: 8px 10px; outline: none; user-select: text;
          line-height: 1.5; min-height: 60px;
        }
        .link-url-input::placeholder { color: var(--text3); }

        /* Action buttons */
        .link-action-btn {
          display: flex; align-items: center; gap: 8px; padding: 9px 12px;
          border-radius: 8px; font-size: 12px; font-family: var(--font-display);
          font-weight: 600; cursor: pointer; transition: all 0.15s;
          border: 1px solid transparent;
        }
        .link-action-btn span:first-child { font-size: 14px; }
        .link-action-btn span:nth-child(2) { flex: 1; }
        .grid-link {
          background: var(--accent-glow); color: var(--accent2);
          border-color: rgba(124,109,240,0.2);
        }
        .grid-link:hover { background: rgba(124,109,240,0.2); }
        .external-link {
          background: var(--surface2); color: var(--text2); border-color: var(--border);
        }
        .external-link:hover { background: var(--surface3); color: var(--text); }
      `}</style>
    </div>
  )
}
