import { useStore } from '../stores/useStore'

export function TitleBar() {
  const { settings } = useStore()
  const activeGrid = useStore(s => s.grids.find(g => g.id === s.settings.activeGridId))

  return (
    <div className="titlebar">
      <div className="titlebar-drag" />
      <div className="titlebar-center">
        <span className="titlebar-emoji">{activeGrid?.emoji}</span>
        <span className="titlebar-name">{activeGrid?.name}</span>
      </div>
      <style>{`
        .titlebar {
          height: var(--titlebar-height);
          background: color-mix(in srgb, var(--bg2) 84%, transparent);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          position: relative;
          flex-shrink: 0;
          -webkit-app-region: drag;
          z-index: 100;
        }
        .titlebar-drag {
          flex: 1;
          height: 100%;
        }
        .titlebar-center {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 8px;
          pointer-events: none;
        }
        .titlebar-emoji {
          font-size: 16px;
        }
        .titlebar-name {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 13px;
          letter-spacing: 0.02em;
          color: var(--text);
        }
      `}</style>
    </div>
  )
}
