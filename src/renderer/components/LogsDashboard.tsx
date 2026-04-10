import { useState, useEffect, useCallback } from 'react'
import { X, TrendingUp, Calendar, Flame, BarChart2, Activity, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  open: boolean
  onClose: () => void
}

interface StatsData {
  checklistRows: any[]
  statusRows: any[]
  visitRows: any[]
  streakRows: any[]
  since: string
  days: number
}

interface TimelineRow {
  date: string
  cards: string
  last_status: string | null
}

const DOT_COLORS: Record<string, string> = {
  green: '#43f0a0', yellow: '#f0c843', red: '#f04343',
}

// Group checklist rows by card title
function groupByCard(rows: any[]): Record<string, any[]> {
  const out: Record<string, any[]> = {}
  for (const r of rows) {
    if (!out[r.card_title]) out[r.card_title] = []
    out[r.card_title].push(r)
  }
  return out
}

// Get all unique dates in range
function dateRange(days: number): string[] {
  const dates: string[] = []
  for (let i = 0; i < days; i++) {
    const d = new Date(Date.now() - i * 86400000)
    dates.push(d.toISOString().slice(0, 10))
  }
  return dates.reverse()
}

function pctColor(pct: number): string {
  if (pct >= 100) return '#43f0a0'
  if (pct >= 66)  return '#7c6df0'
  if (pct >= 33)  return '#f0c843'
  return '#f04343'
}

function fmtDate(d: string): string {
  const date = new Date(d + 'T12:00:00')
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function calcStreak(rows: any[], dates: string[]): number {
  if (!rows.length) return 0
  const byDate = new Set(rows.filter(r => r.completed).map(r => r.date))
  let streak = 0
  for (let i = dates.length - 1; i >= 0; i--) {
    if (byDate.has(dates[i])) streak++
    else if (dates[i] <= new Date().toISOString().slice(0, 10)) break
  }
  return streak
}

export function LogsDashboard({ open, onClose }: Props) {
  const [stats, setStats] = useState<StatsData | null>(null)
  const [timeline, setTimeline] = useState<TimelineRow[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [days, setDays] = useState(30)
  const [activeTab, setActiveTab] = useState<'overview' | 'heatmap' | 'timeline'>('overview')

  const load = useCallback(async () => {
    const api = (window as any).electronAPI
    if (!api?.db) {
      setError('Database not available (run inside Electron)')
      return
    }
    setLoading(true)
    setError('')
    try {
      const [s, t] = await Promise.all([
        api.db.getStats(days),
        api.db.getDailyTimeline(days),
      ])
      if (s.error) throw new Error(s.error)
      setStats(s.data)
      setTimeline(t.data || [])
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [days])

  useEffect(() => { if (open) load() }, [open, load])

  if (!open) return null

  const allDates = dateRange(days)

  // Per-card stats grouped
  const byCard = stats ? groupByCard(stats.checklistRows) : {}
  const cardNames = Object.keys(byCard)

  // Streak for all cards
  const streakByCard: Record<string, number> = {}
  for (const name of cardNames) {
    streakByCard[name] = calcStreak(byCard[name], allDates)
  }

  // Overall completion rate
  const totalSnaps = stats?.checklistRows.length ?? 0
  const completedSnaps = stats?.checklistRows.filter((r: any) => r.completed).length ?? 0
  const overallRate = totalSnaps ? Math.round((completedSnaps / totalSnaps) * 100) : 0

  // Grid visits
  const visitsByGrid: Record<string, number> = {}
  for (const v of stats?.visitRows ?? []) {
    visitsByGrid[v.grid_name] = (visitsByGrid[v.grid_name] || 0) + v.visits
  }

  // Heatmap: date → avg pct across all checklists
  const heatmap: Record<string, number> = {}
  for (const r of stats?.checklistRows ?? []) {
    if (!heatmap[r.date]) heatmap[r.date] = 0
    heatmap[r.date] = Math.max(heatmap[r.date], r.pct)
  }

  // Status trend — find System Status card rows
  const statusTrend = stats?.statusRows ?? []

  return (
    <>
      <div className="logs-backdrop" onClick={onClose} />
      <div className="logs-panel">
        {/* Header */}
        <div className="logs-header">
          <div className="logs-header-left">
            <Activity size={16} style={{ color: 'var(--accent2)' }} />
            <span className="logs-title">Activity Logs</span>
            <span className="logs-subtitle">Last {days} days · SQLite</span>
          </div>
          <div className="logs-header-right">
            {/* Day range picker */}
            <div className="day-picker">
              {[7, 14, 30, 60, 90].map(d => (
                <button
                  key={d}
                  className={`day-opt ${days === d ? 'active' : ''}`}
                  onClick={() => setDays(d)}
                >
                  {d}d
                </button>
              ))}
            </div>
            <button className="logs-refresh" onClick={load} disabled={loading} title="Refresh">
              <RefreshCw size={14} className={loading ? 'spin' : ''} />
            </button>
            <button className="logs-close" onClick={onClose}><X size={16} /></button>
          </div>
        </div>

        {/* Tabs */}
        <div className="logs-tabs">
          {[
            { id: 'overview', label: 'Overview', icon: <BarChart2 size={13} /> },
            { id: 'heatmap',  label: 'Heatmap',  icon: <Calendar size={13} /> },
            { id: 'timeline', label: 'Timeline',  icon: <TrendingUp size={13} /> },
          ].map(tab => (
            <button
              key={tab.id}
              className={`logs-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id as any)}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="logs-body">
          {error && <div className="logs-error">{error}</div>}
          {loading && <div className="logs-loading"><RefreshCw size={20} className="spin" /> Loading…</div>}

          {!loading && stats && (

            <>
              {/* ── OVERVIEW ── */}
              {activeTab === 'overview' && (
                <div className="overview-grid">
                  {/* Big stat cards */}
                  <div className="stat-cards-row">
                    <div className="stat-card">
                      <div className="stat-value" style={{ color: pctColor(overallRate) }}>
                        {overallRate}%
                      </div>
                      <div className="stat-label">Overall completion</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-value" style={{ color: 'var(--accent2)' }}>
                        {completedSnaps}
                        <span className="stat-denom">/{totalSnaps}</span>
                      </div>
                      <div className="stat-label">Routines completed</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-value" style={{ color: '#f0c843' }}>
                        {Math.max(...Object.values(streakByCard), 0)}
                      </div>
                      <div className="stat-label">Best current streak</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-value" style={{ color: '#43f0a0' }}>
                        {Object.keys(visitsByGrid).length}
                      </div>
                      <div className="stat-label">Grids used</div>
                    </div>
                  </div>

                  {/* Per-checklist breakdown */}
                  <div className="section-title">
                    <Flame size={13} /> Checklists
                  </div>
                  {cardNames.length === 0 && (
                    <div className="empty-notice">No checklist data yet. Complete some items to start tracking.</div>
                  )}
                  <div className="checklist-breakdown">
                    {cardNames.map(name => {
                      const rows = byCard[name]
                      const streak = streakByCard[name]
                      const avgPct = rows.reduce((a, r) => a + r.pct, 0) / rows.length
                      const completions = rows.filter(r => r.completed).length
                      const lastRow = rows[0]
                      return (
                        <div key={name} className="cl-breakdown-card">
                          <div className="clb-header">
                            <span className="clb-name">{name}</span>
                            <span className="clb-grid">{lastRow?.grid_name}</span>
                          </div>
                          <div className="clb-bar-track">
                            <div
                              className="clb-bar-fill"
                              style={{ width: `${avgPct}%`, background: pctColor(avgPct) }}
                            />
                          </div>
                          <div className="clb-stats">
                            <span>{Math.round(avgPct)}% avg</span>
                            <span>{completions}/{rows.length} complete</span>
                            <span style={{ color: streak > 0 ? '#f0c843' : 'var(--text3)' }}>
                              {streak > 0 ? `🔥 ${streak}d streak` : 'No streak'}
                            </span>
                          </div>

                          {/* Mini daily bar chart */}
                          <div className="clb-mini-chart">
                            {allDates.slice(-21).map(date => {
                              const row = rows.find(r => r.date === date)
                              const p = row?.pct ?? -1
                              return (
                                <div
                                  key={date}
                                  className="mini-bar"
                                  title={`${fmtDate(date)}: ${p >= 0 ? Math.round(p) + '%' : 'no data'}`}
                                  style={{
                                    background: p < 0
                                      ? 'var(--surface2)'
                                      : pctColor(p),
                                    opacity: p < 0 ? 0.3 : 0.85,
                                    height: p < 0 ? '4px' : `${Math.max(4, (p / 100) * 32)}px`,
                                  }}
                                />
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Grid visits */}
                  {Object.keys(visitsByGrid).length > 0 && (
                    <>
                      <div className="section-title" style={{ marginTop: 16 }}>
                        <BarChart2 size={13} /> Grid Usage
                      </div>
                      <div className="grid-visits">
                        {Object.entries(visitsByGrid)
                          .sort((a, b) => b[1] - a[1])
                          .map(([name, visits]) => (
                            <div key={name} className="gv-row">
                              <span className="gv-name">{name}</span>
                              <div className="gv-bar-track">
                                <div
                                  className="gv-bar-fill"
                                  style={{
                                    width: `${(visits / Math.max(...Object.values(visitsByGrid))) * 100}%`,
                                    background: 'var(--accent)',
                                  }}
                                />
                              </div>
                              <span className="gv-count">{visits}x</span>
                            </div>
                          ))}
                      </div>
                    </>
                  )}

                  {/* Status trend */}
                  {statusTrend.length > 0 && (
                    <>
                      <div className="section-title" style={{ marginTop: 16 }}>
                        <Activity size={13} /> Status History
                      </div>
                      <div className="status-history">
                        {statusTrend.slice(0, 14).map((row: any, i: number) => {
                          const items = JSON.parse(row.items_json || '[]')
                          return (
                            <div key={i} className="status-hist-row">
                              <span className="status-hist-date">{fmtDate(row.date)}</span>
                              <span className="status-hist-card">{row.card_title}</span>
                              <div className="status-hist-dots">
                                {items.map((item: any, j: number) => (
                                  <div key={j} className="status-hist-dot-wrap" title={`${item.label}: ${item.value}`}>
                                    <div
                                      className="status-hist-dot"
                                      style={{ background: DOT_COLORS[item.value] ?? 'var(--text3)' }}
                                    />
                                    <span className="status-hist-label">{item.label}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* ── HEATMAP ── */}
              {activeTab === 'heatmap' && (
                <div className="heatmap-section">
                  <div className="section-title">Completion heatmap · past {days} days</div>
                  <div className="heatmap-hint">Each cell = one day. Colour = highest completion % that day across all checklists.</div>
                  <div className="heatmap-grid">
                    {allDates.map(date => {
                      const pct = heatmap[date] ?? -1
                      return (
                        <div
                          key={date}
                          className="heatmap-cell"
                          title={`${fmtDate(date)}: ${pct >= 0 ? Math.round(pct) + '%' : 'no data'}`}
                          style={{
                            background: pct < 0
                              ? 'var(--surface)'
                              : pct === 0
                              ? 'rgba(240,67,67,0.2)'
                              : pct < 50
                              ? 'rgba(240,200,67,0.35)'
                              : pct < 100
                              ? 'rgba(124,109,240,0.5)'
                              : '#43f0a0',
                            border: pct >= 100
                              ? '1px solid #43f0a0'
                              : '1px solid var(--border)',
                          }}
                        >
                          {pct >= 100 && <span className="heatmap-check">✓</span>}
                        </div>
                      )
                    })}
                  </div>
                  <div className="heatmap-legend">
                    <span>No data</span>
                    <div className="legend-dot" style={{ background: 'rgba(240,67,67,0.2)' }} /> <span>0%</span>
                    <div className="legend-dot" style={{ background: 'rgba(240,200,67,0.35)' }} /> <span>&lt;50%</span>
                    <div className="legend-dot" style={{ background: 'rgba(124,109,240,0.5)' }} /> <span>&lt;100%</span>
                    <div className="legend-dot" style={{ background: '#43f0a0' }} /> <span>100% ✓</span>
                  </div>
                </div>
              )}

              {/* ── TIMELINE ── */}
              {activeTab === 'timeline' && (
                <div className="timeline-section">
                  <div className="section-title">Daily log · most recent first</div>
                  {timeline.length === 0 && (
                    <div className="empty-notice">No timeline data yet. Data accumulates as you use the app.</div>
                  )}
                  {[...timeline].reverse().map((row, i) => {
                    const cardEntries = (row.cards || '').split('|').filter(Boolean).map(e => {
                      const [title, pct] = e.split(':')
                      return { title: title?.trim(), pct: parseFloat(pct) }
                    })
                    const statusItems = row.last_status ? JSON.parse(row.last_status) : []
                    return (
                      <div key={i} className="timeline-row">
                        <div className="tl-date">{fmtDate(row.date)}</div>
                        <div className="tl-body">
                          <div className="tl-cards">
                            {cardEntries.map((e, j) => (
                              <div key={j} className="tl-card-entry">
                                <div
                                  className="tl-pct-dot"
                                  style={{ background: pctColor(e.pct) }}
                                  title={`${Math.round(e.pct)}%`}
                                />
                                <span className="tl-card-name">{e.title}</span>
                                <span className="tl-card-pct">{Math.round(e.pct)}%</span>
                              </div>
                            ))}
                          </div>
                          {statusItems.length > 0 && (
                            <div className="tl-status">
                              {statusItems.map((it: any, j: number) => (
                                <div key={j} className="tl-status-dot-wrap" title={`${it.label}: ${it.value}`}>
                                  <div className="tl-status-dot" style={{ background: DOT_COLORS[it.value] ?? '#888' }} />
                                  <span>{it.label}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          )}

          {!loading && !stats && !error && (
            <div className="empty-notice" style={{ marginTop: 40, textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>◈</div>
              <p>No log data yet.</p>
              <p style={{ marginTop: 6 }}>Check off items in checklist cards and your progress will appear here.</p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .logs-backdrop {
          position: fixed; inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(6px);
          z-index: 9000;
          animation: fadeIn 0.12s ease;
        }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }

        .logs-panel {
          position: fixed;
          top: 48px; left: 220px; right: 0; bottom: 0;
          background: var(--bg);
          z-index: 9001;
          display: flex;
          flex-direction: column;
          animation: slideUp 0.18s cubic-bezier(0.16,1,0.3,1);
          border-top: 1px solid var(--border);
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .logs-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 24px; border-bottom: 1px solid var(--border);
          background: var(--bg2); flex-shrink: 0;
        }
        .logs-header-left {
          display: flex; align-items: center; gap: 10px;
        }
        .logs-title {
          font-family: var(--font-display); font-size: 15px; font-weight: 700;
          letter-spacing: -0.01em;
        }
        .logs-subtitle {
          font-family: var(--font-mono); font-size: 10px; color: var(--text3);
          background: var(--surface2); padding: 2px 7px; border-radius: 4px;
        }
        .logs-header-right { display: flex; align-items: center; gap: 8px; }
        .day-picker { display: flex; gap: 3px; }
        .day-opt {
          font-family: var(--font-mono); font-size: 11px;
          padding: 4px 8px; border-radius: 5px;
          color: var(--text3); background: var(--surface);
          border: 1px solid var(--border); cursor: pointer;
          transition: all 0.1s;
        }
        .day-opt:hover { color: var(--text); }
        .day-opt.active { background: var(--accent-glow); color: var(--accent2); border-color: var(--accent); }
        .logs-refresh {
          color: var(--text3); padding: 6px; border-radius: 7px;
          background: var(--surface); border: 1px solid var(--border);
          display: flex; align-items: center; cursor: pointer;
          transition: color 0.1s;
        }
        .logs-refresh:hover { color: var(--text); }
        .logs-close {
          color: var(--text3); padding: 6px; border-radius: 7px;
          background: var(--surface); border: 1px solid var(--border);
          display: flex; align-items: center; cursor: pointer;
          transition: all 0.1s;
        }
        .logs-close:hover { color: var(--text); background: var(--surface2); }

        .logs-tabs {
          display: flex; gap: 2px; padding: 8px 16px;
          border-bottom: 1px solid var(--border);
          background: var(--bg2); flex-shrink: 0;
        }
        .logs-tab {
          display: flex; align-items: center; gap: 6px;
          padding: 7px 14px; border-radius: 8px;
          font-size: 13px; font-family: var(--font-display); font-weight: 500;
          color: var(--text3); cursor: pointer;
          transition: all 0.1s; border: none; background: none;
        }
        .logs-tab:hover { color: var(--text); background: var(--surface); }
        .logs-tab.active {
          color: var(--accent2); background: var(--accent-glow);
        }

        .logs-body {
          flex: 1; overflow-y: auto; padding: 20px 24px;
        }
        .logs-error {
          background: rgba(240,67,67,0.1); border: 1px solid rgba(240,67,67,0.2);
          border-radius: 8px; padding: 12px 16px; color: var(--danger);
          font-family: var(--font-mono); font-size: 12px; margin-bottom: 16px;
        }
        .logs-loading {
          display: flex; align-items: center; gap: 12px;
          color: var(--text3); font-size: 13px; padding: 40px;
          justify-content: center;
        }
        .spin { animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* Overview */
        .overview-grid { display: flex; flex-direction: column; gap: 12px; }
        .stat-cards-row {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;
        }
        .stat-card {
          background: var(--bg2); border: 1px solid var(--border);
          border-radius: 12px; padding: 16px 18px;
        }
        .stat-value {
          font-family: var(--font-display); font-size: 32px; font-weight: 800;
          line-height: 1; margin-bottom: 6px;
        }
        .stat-denom { font-size: 16px; color: var(--text3); font-weight: 400; }
        .stat-label { font-size: 12px; color: var(--text3); }

        .section-title {
          display: flex; align-items: center; gap: 7px;
          font-family: var(--font-mono); font-size: 10px; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.1em; color: var(--text3);
          margin-bottom: 8px; margin-top: 4px;
        }

        .checklist-breakdown { display: flex; flex-direction: column; gap: 8px; }
        .cl-breakdown-card {
          background: var(--bg2); border: 1px solid var(--border);
          border-radius: 10px; padding: 12px 14px;
        }
        .clb-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 8px;
        }
        .clb-name { font-size: 13px; font-weight: 600; color: var(--text); }
        .clb-grid {
          font-family: var(--font-mono); font-size: 10px; color: var(--text3);
          background: var(--surface2); padding: 2px 6px; border-radius: 4px;
        }
        .clb-bar-track {
          height: 4px; background: var(--surface2); border-radius: 4px; margin-bottom: 8px;
        }
        .clb-bar-fill { height: 100%; border-radius: 4px; transition: width 0.5s ease; }
        .clb-stats {
          display: flex; gap: 16px;
          font-family: var(--font-mono); font-size: 11px; color: var(--text3);
          margin-bottom: 8px;
        }
        .clb-mini-chart {
          display: flex; align-items: flex-end; gap: 2px; height: 36px;
        }
        .mini-bar {
          flex: 1; border-radius: 2px 2px 0 0;
          min-width: 4px; max-width: 16px;
          transition: height 0.3s ease;
          cursor: default;
        }

        .grid-visits { display: flex; flex-direction: column; gap: 6px; }
        .gv-row { display: flex; align-items: center; gap: 10px; }
        .gv-name { font-size: 12px; color: var(--text2); width: 110px; flex-shrink: 0; }
        .gv-bar-track {
          flex: 1; height: 6px; background: var(--surface2); border-radius: 3px; overflow: hidden;
        }
        .gv-bar-fill { height: 100%; border-radius: 3px; transition: width 0.5s ease; }
        .gv-count { font-family: var(--font-mono); font-size: 11px; color: var(--text3); width: 30px; text-align: right; }

        .status-history { display: flex; flex-direction: column; gap: 6px; }
        .status-hist-row {
          display: flex; align-items: center; gap: 12px;
          padding: 8px 12px; background: var(--bg2);
          border: 1px solid var(--border); border-radius: 8px;
        }
        .status-hist-date { font-family: var(--font-mono); font-size: 10px; color: var(--text3); width: 60px; flex-shrink: 0; }
        .status-hist-card { font-size: 12px; color: var(--text2); flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .status-hist-dots { display: flex; gap: 8px; }
        .status-hist-dot-wrap { display: flex; align-items: center; gap: 5px; }
        .status-hist-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .status-hist-label { font-family: var(--font-mono); font-size: 10px; color: var(--text3); }

        /* Heatmap */
        .heatmap-section { display: flex; flex-direction: column; gap: 12px; }
        .heatmap-hint { font-size: 12px; color: var(--text3); margin-top: -4px; }
        .heatmap-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(28px, 1fr));
          gap: 4px;
        }
        .heatmap-cell {
          aspect-ratio: 1; border-radius: 5px;
          display: flex; align-items: center; justify-content: center;
          cursor: default; transition: transform 0.1s;
          font-size: 9px;
        }
        .heatmap-cell:hover { transform: scale(1.15); z-index: 1; }
        .heatmap-check { color: #000; font-weight: 700; }
        .heatmap-legend {
          display: flex; align-items: center; gap: 8px;
          font-family: var(--font-mono); font-size: 10px; color: var(--text3);
        }
        .legend-dot { width: 12px; height: 12px; border-radius: 3px; }

        /* Timeline */
        .timeline-section { display: flex; flex-direction: column; gap: 10px; }
        .timeline-row {
          display: flex; gap: 16px;
          padding: 12px 14px; background: var(--bg2);
          border: 1px solid var(--border); border-radius: 10px;
        }
        .tl-date {
          font-family: var(--font-mono); font-size: 11px; color: var(--text3);
          width: 70px; flex-shrink: 0; padding-top: 2px;
        }
        .tl-body { flex: 1; display: flex; flex-direction: column; gap: 8px; }
        .tl-cards { display: flex; flex-direction: column; gap: 4px; }
        .tl-card-entry { display: flex; align-items: center; gap: 8px; }
        .tl-pct-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .tl-card-name { font-size: 12px; color: var(--text2); flex: 1; }
        .tl-card-pct { font-family: var(--font-mono); font-size: 11px; color: var(--text3); }
        .tl-status { display: flex; gap: 12px; flex-wrap: wrap; }
        .tl-status-dot-wrap { display: flex; align-items: center; gap: 5px; font-size: 11px; color: var(--text3); }
        .tl-status-dot { width: 7px; height: 7px; border-radius: 50%; }

        .empty-notice {
          color: var(--text3); font-size: 13px; line-height: 1.6;
          padding: 20px; background: var(--bg2);
          border: 1px dashed var(--border2); border-radius: 10px;
        }
      `}</style>
    </>
  )
}
