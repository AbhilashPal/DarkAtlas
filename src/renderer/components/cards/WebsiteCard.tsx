import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useStore } from '../../stores/useStore'
import { Globe, RefreshCw, ExternalLink, ArrowLeft, ArrowRight } from 'lucide-react'
import type { Card } from '../../types'

interface Props { card: Card }

type Bounds = { left: number; top: number; width: number; height: number }

export function WebsiteCard({ card }: Props) {
  const { updateCard } = useStore()
  const [urlInput, setUrlInput] = useState(card.websiteUrl || '')
  const contentRef = useRef<HTMLDivElement | null>(null)
  const webviewRef = useRef<any>(null)
  const pageReadyRef = useRef(false)
  const [bounds, setBounds] = useState<Bounds | null>(null)
  const [canGoBack, setCanGoBack] = useState(false)
  const [canGoFwd, setCanGoFwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [pageReady, setPageReady] = useState(false)

  const committed = card.websiteUrl
  const isElectron = typeof (window as any).electronAPI !== 'undefined'

  const normalizeUrl = (raw: string) => {
    const s = raw.trim()
    if (!s) return ''
    if (s.startsWith('http://') || s.startsWith('https://')) return s
    return `https://${s}`
  }

  const handleCommit = () => {
    const url = normalizeUrl(urlInput)
    if (!url) return
    setUrlInput(url)
    setLoadError('')
    updateCard(card.id, { websiteUrl: url })
  }

  const openExternal = () => {
    const url = committed || urlInput
    const api = (window as any).electronAPI
    if (api) api.shell.openExternal(normalizeUrl(url))
    else window.open(normalizeUrl(url), '_blank')
  }

  useEffect(() => {
    pageReadyRef.current = pageReady
  }, [pageReady])

  useEffect(() => {
    if (!isElectron || !committed || !contentRef.current) {
      setBounds(null)
      return
    }

    let frame = 0
    const syncBounds = () => {
      const el = contentRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      setBounds((prev) => {
        const next = {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        }
        if (
          prev &&
          Math.abs(prev.left - next.left) < 0.5 &&
          Math.abs(prev.top - next.top) < 0.5 &&
          Math.abs(prev.width - next.width) < 0.5 &&
          Math.abs(prev.height - next.height) < 0.5
        ) {
          return prev
        }
        return next
      })
      frame = window.requestAnimationFrame(syncBounds)
    }

    frame = window.requestAnimationFrame(syncBounds)
    return () => {
      window.cancelAnimationFrame(frame)
      setBounds(null)
    }
  }, [card.id, committed, isElectron])

  useEffect(() => {
    if (!isElectron || !committed || !bounds) return

    setLoading(true)
    setPageReady(false)
    pageReadyRef.current = false
    setLoadError('')

    let wv: any = null
    let onStart: (() => void) | null = null
    let onDomReady: (() => void) | null = null
    let onStop: (() => void) | null = null
    let onNavigate: (() => void) | null = null
    let onFail: ((e: any) => void) | null = null

    const attachId = window.requestAnimationFrame(() => {
      wv = webviewRef.current
      if (!wv) return

      const syncNavState = () => {
        setLoading(false)
        try { setCanGoBack(wv.canGoBack?.() ?? false) } catch {}
        try { setCanGoFwd(wv.canGoForward?.() ?? false) } catch {}
        try {
          const url = wv.getURL?.()
          if (url) setUrlInput(url)
        } catch {}
      }

      onStart = () => {
        setLoading(true)
        setPageReady(false)
        pageReadyRef.current = false
        setLoadError('')
      }

      onDomReady = () => {
        setPageReady(true)
        pageReadyRef.current = true
        try { wv.setVisualZoomLevelLimits?.(1, 1) } catch {}
        try { wv.setZoomFactor?.(1) } catch {}
      }

      onStop = () => syncNavState()
      onNavigate = () => syncNavState()
      onFail = (e: any) => {
        if (e.errorCode === -3) return
        setLoading(false)
        setPageReady(false)
        pageReadyRef.current = false
        setLoadError(`Failed to load (${e.errorDescription ?? e.errorCode})`)
      }

      wv.addEventListener('did-start-loading', onStart)
      wv.addEventListener('dom-ready', onDomReady)
      wv.addEventListener('did-stop-loading', onStop)
      wv.addEventListener('did-navigate', onNavigate)
      wv.addEventListener('did-navigate-in-page', onNavigate)
      wv.addEventListener('did-fail-load', onFail)
    })

    const loadGuard = window.setTimeout(() => {
      if (!pageReadyRef.current) {
        setLoading(false)
        setLoadError('This page did not render cleanly in-app. Try Open in browser.')
      }
    }, 12000)

    return () => {
      window.cancelAnimationFrame(attachId)
      window.clearTimeout(loadGuard)
      if (!wv) return
      if (onStart) wv.removeEventListener('did-start-loading', onStart)
      if (onDomReady) wv.removeEventListener('dom-ready', onDomReady)
      if (onStop) wv.removeEventListener('did-stop-loading', onStop)
      if (onNavigate) {
        wv.removeEventListener('did-navigate', onNavigate)
        wv.removeEventListener('did-navigate-in-page', onNavigate)
      }
      if (onFail) wv.removeEventListener('did-fail-load', onFail)
    }
  }, [bounds, committed, isElectron])

  const hostname = (() => {
    try { return new URL(committed || '').hostname } catch { return committed || '' }
  })()

  const portalWebview = isElectron && committed && bounds && createPortal(
    <div
      className="website-portal-shell"
      style={{
        left: bounds.left,
        top: bounds.top,
        width: bounds.width,
        height: bounds.height,
      }}
    >
      {React.createElement('webview', {
        ref: webviewRef,
        src: committed,
        className: 'website-webview',
        allowpopups: 'true',
        webpreferences: 'contextIsolation=yes,nodeIntegration=no',
        useragent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      })}
      {!pageReady && !loadError && (
        <div className="website-loading-state">
          <RefreshCw size={18} className="spin" />
          <span>Rendering page…</span>
        </div>
      )}
    </div>,
    document.body
  )

  return (
    <div className="website-card">
      <div className="website-bar" onMouseDown={e => e.stopPropagation()}>
        {committed && isElectron && (
          <>
            <button className="wsite-btn" disabled={!canGoBack} onClick={() => webviewRef.current?.goBack?.()} title="Back">
              <ArrowLeft size={11} />
            </button>
            <button className="wsite-btn" disabled={!canGoFwd} onClick={() => webviewRef.current?.goForward?.()} title="Forward">
              <ArrowRight size={11} />
            </button>
          </>
        )}
        <Globe size={11} className={`wsite-globe ${loading ? 'spinning' : ''}`} />
        <input
          className="website-url-input"
          value={urlInput}
          onChange={e => setUrlInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleCommit()}
          onBlur={handleCommit}
          placeholder="https://google.com"
          spellCheck={false}
        />
        {committed && (
          <>
            {isElectron && (
              <button className="wsite-btn" onClick={() => webviewRef.current?.reload?.()} title="Reload">
                <RefreshCw size={11} />
              </button>
            )}
            <button className="wsite-btn" onClick={openExternal} title="Open in browser">
              <ExternalLink size={11} />
            </button>
          </>
        )}
      </div>

      {loadError && (
        <div className="wsite-error" onMouseDown={e => e.stopPropagation()}>
          <span>{loadError}</span>
          <button className="wsite-btn" onClick={openExternal}>
            Open in browser <ExternalLink size={10} />
          </button>
        </div>
      )}

      {committed ? (
        isElectron ? (
          <div ref={contentRef} className="website-webview-anchor" onMouseDown={e => e.stopPropagation()}>
            {!pageReady && !loadError && (
              <div className="website-anchor-placeholder">
                <RefreshCw size={18} className="spin" />
                <span>Preparing browser…</span>
              </div>
            )}
          </div>
        ) : (
          <div className="website-preview" onMouseDown={e => e.stopPropagation()}>
            <div className="wpreview-favicon-row">
              <img
                className="wpreview-favicon"
                src={`https://www.google.com/s2/favicons?domain=${hostname}&sz=32`}
                onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                alt=""
              />
              <span className="wpreview-hostname">{hostname}</span>
            </div>
            <div className="wpreview-url">{committed}</div>
            <button className="wpreview-open" onClick={openExternal}>
              <ExternalLink size={13} />
              Open in browser
            </button>
            <p className="wpreview-hint">Live embedding requires the desktop app.</p>
          </div>
        )
      ) : (
        <div className="website-empty" onMouseDown={e => e.stopPropagation()}>
          <Globe size={28} style={{ color: 'var(--border2)' }} />
          <p>Enter a URL and press Enter</p>
          <div className="website-suggestions">
            {['https://google.com', 'https://github.com', 'https://news.ycombinator.com'].map((url) => (
              <button
                key={url}
                className="website-suggestion"
                onClick={() => {
                  setUrlInput(url)
                  updateCard(card.id, { websiteUrl: url })
                }}
              >
                {url.replace('https://', '')}
              </button>
            ))}
          </div>
        </div>
      )}

      {portalWebview}

      <style>{`
        .website-card { display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden; }
        .wsite-error {
          display: flex; align-items: center; justify-content: space-between; gap: 8px;
          padding: 6px 10px; font-family: var(--font-mono); font-size: 10px;
          color: var(--danger); background: rgba(240,67,67,0.08);
          border-bottom: 1px solid rgba(240,67,67,0.15); flex-shrink: 0;
        }
        .wsite-error button { display: flex; align-items: center; gap: 4px; white-space: nowrap; }
        .website-bar {
          display: flex; align-items: center; gap: 4px;
          padding: 5px 8px; border-bottom: 1px solid var(--border);
          background: var(--surface); flex-shrink: 0;
        }
        .wsite-globe { color: var(--text3); flex-shrink: 0; transition: color 0.2s; }
        .wsite-globe.spinning { color: var(--accent2); animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .website-url-input {
          flex: 1; font-family: var(--font-mono); font-size: 11px;
          color: var(--text2); background: transparent; border: none; outline: none;
          user-select: text; cursor: text; min-width: 0;
        }
        .website-url-input::placeholder { color: var(--text3); }
        .wsite-btn {
          color: var(--text3); padding: 4px; border-radius: 4px;
          display: flex; align-items: center; cursor: pointer;
          transition: color 0.1s, background 0.1s; flex-shrink: 0;
          background: none; border: none;
        }
        .wsite-btn:hover:not(:disabled) { color: var(--text); background: var(--surface2); }
        .wsite-btn:disabled { opacity: 0.3; cursor: default; }
        .website-webview-anchor {
          position: relative;
          flex: 1;
          min-height: 0;
          background: #ffffff;
        }
        .website-anchor-placeholder {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: var(--text2);
          font-size: 12px;
          background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01));
        }
        .website-portal-shell {
          position: fixed;
          overflow: hidden;
          border-radius: 0 0 calc(var(--radius) - 1px) calc(var(--radius) - 1px);
          background: #ffffff;
          z-index: 30;
        }
        .website-webview {
          width: 100%;
          height: 100%;
          border: none;
          background: #ffffff;
          display: block;
        }
        .website-loading-state {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-size: 12px;
          color: #2a2a34;
          background: rgba(255,255,255,0.72);
          backdrop-filter: blur(2px);
          pointer-events: none;
        }
        .website-preview {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 12px; padding: 24px 20px; text-align: center;
        }
        .wpreview-favicon-row { display: flex; align-items: center; gap: 8px; }
        .wpreview-favicon { width: 20px; height: 20px; border-radius: 4px; }
        .wpreview-hostname {
          font-family: var(--font-display); font-size: 14px;
          font-weight: 600; color: var(--text);
        }
        .wpreview-url {
          font-family: var(--font-mono); font-size: 10px; color: var(--text3);
          word-break: break-all; max-width: 100%;
        }
        .wpreview-open {
          display: flex; align-items: center; gap: 7px;
          padding: 9px 16px; border-radius: 8px;
          background: var(--accent-glow);
          border: 1px solid rgba(124,109,240,0.3);
          color: var(--accent2); font-size: 12px; font-weight: 600;
          font-family: var(--font-display); cursor: pointer;
          transition: all 0.15s;
        }
        .wpreview-open:hover { background: rgba(124,109,240,0.2); }
        .wpreview-hint {
          font-size: 10px; color: var(--text3); font-family: var(--font-mono);
          line-height: 1.5;
        }
        .website-empty {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 12px; padding: 20px; user-select: none;
        }
        .website-empty p { font-size: 12px; color: var(--text3); }
        .website-suggestions {
          display: flex; flex-direction: column; gap: 4px;
          width: 100%; max-width: 220px;
        }
        .website-suggestion {
          font-family: var(--font-mono); font-size: 11px; color: var(--text3);
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 6px; padding: 6px 10px; cursor: pointer;
          text-align: left; transition: all 0.1s;
        }
        .website-suggestion:hover {
          color: var(--accent2); border-color: var(--accent);
          background: var(--accent-glow);
        }
      `}</style>
    </div>
  )
}
