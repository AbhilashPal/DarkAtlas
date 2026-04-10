import { useState, useEffect, useRef } from 'react'
import { useStore } from '../../stores/useStore'
import type { Card, FragmentMode } from '../../types'

interface Props { card: Card }

const MODES: { id: FragmentMode; icon: string; label: string; description: string }[] = [
  { id: 'breathe', icon: '○',  label: 'Breathe', description: 'Guided breathing' },
  { id: 'nebula',  icon: '⬡',  label: 'Nebula',  description: 'Airy mesh gradient' },
  { id: 'wave',    icon: '≋',  label: 'Wave',    description: 'Sound wave' },
  { id: 'focus',   icon: '◎',  label: 'Focus',   description: 'Silent focus timer' },
  { id: 'spark',   icon: '⚡',  label: 'Spark',   description: 'Quick energy reset' },
]

// ─── Breathe fragment ────────────────────────────────────────────────────────
function BreatheFragment() {
  const CYCLE = [
    { label: 'Inhale',  duration: 4000 },
    { label: 'Hold',    duration: 4000 },
    { label: 'Exhale',  duration: 6000 },
    { label: 'Hold',    duration: 2000 },
  ]
  const [phase, setPhase] = useState(0)
  const [tick, setTick] = useState(0)
  const [running, setRunning] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    if (!running) return
    timerRef.current = setTimeout(() => {
      setPhase(p => (p + 1) % CYCLE.length)
      setTick(t => t + 1)
    }, CYCLE[phase].duration)
    return () => clearTimeout(timerRef.current)
  }, [running, phase, tick])

  const expanded = phase === 0 /* inhale */

  return (
    <div className="frag-breathe">
      <div
        className={`breathe-ring ${expanded ? 'expand' : 'contract'} ${!running ? 'paused' : ''}`}
        style={{ animationDuration: `${CYCLE[phase].duration}ms` }}
        onClick={() => setRunning(r => !r)}
      >
        <div className="breathe-inner" />
      </div>
      <div className="breathe-label">{running ? CYCLE[phase].label : 'Tap to start'}</div>
      <style>{`
        .frag-breathe {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 20px;
        }
        .breathe-ring {
          width: 100px; height: 100px; border-radius: 50%;
          background: radial-gradient(circle, rgba(124,109,240,0.4) 0%, rgba(167,139,250,0.15) 60%, transparent 100%);
          border: 1.5px solid rgba(124,109,240,0.5);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: box-shadow 0.3s;
          box-shadow: 0 0 30px rgba(124,109,240,0.2);
        }
        .breathe-ring.expand { animation: breathe-out var(--dur, 4s) ease-in-out forwards; }
        .breathe-ring.contract { animation: breathe-in var(--dur, 6s) ease-in-out forwards; }
        .breathe-ring.paused { animation: none !important; }
        .breathe-ring:hover { box-shadow: 0 0 40px rgba(124,109,240,0.35); }
        @keyframes breathe-out {
          from { transform: scale(0.85); opacity: 0.7; }
          to   { transform: scale(1.25); opacity: 1; }
        }
        @keyframes breathe-in {
          from { transform: scale(1.25); opacity: 1; }
          to   { transform: scale(0.85); opacity: 0.7; }
        }
        .breathe-inner {
          width: 40px; height: 40px; border-radius: 50%;
          background: radial-gradient(circle, rgba(167,139,250,0.6) 0%, transparent 70%);
        }
        .breathe-label {
          font-family: var(--font-display); font-size: 12px; font-weight: 500;
          color: var(--text3); letter-spacing: 0.05em;
        }
      `}</style>
    </div>
  )
}

// ─── Nebula fragment ─────────────────────────────────────────────────────────
function NebulaFragment() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: 0.5, y: 0.5 })
  const frameRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let t = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: (e.clientX - r.left) / r.width,
        y: (e.clientY - r.top) / r.height,
      }
    }
    canvas.addEventListener('mousemove', onMove)

    const draw = () => {
      const { width: w, height: h } = canvas
      const mx = mouseRef.current.x * w
      const my = mouseRef.current.y * h
      t += 0.008

      ctx.clearRect(0, 0, w, h)

      // Draw dot grid
      ctx.fillStyle = 'rgba(255,255,255,0.06)'
      const step = 22
      for (let x = 0; x < w; x += step) {
        for (let y = 0; y < h; y += step) {
          ctx.beginPath()
          ctx.arc(x, y, 0.8, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Drifting nebula blobs
      const blobs = [
        { cx: w * (0.35 + 0.1 * Math.sin(t)),       cy: h * (0.45 + 0.08 * Math.cos(t * 0.7)),     r: Math.min(w, h) * 0.45, c1: '#7c6df0', c2: '#a78bfa' },
        { cx: w * (0.6  + 0.08 * Math.cos(t * 0.9)), cy: h * (0.5  + 0.1  * Math.sin(t * 1.1)),    r: Math.min(w, h) * 0.38, c1: '#6366f1', c2: '#818cf8' },
        { cx: mx, cy: my, r: Math.min(w, h) * 0.28, c1: '#c084fc', c2: '#a78bfa' },
      ]

      blobs.forEach(({ cx, cy, r, c1, c2 }) => {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
        g.addColorStop(0, c1 + '55')
        g.addColorStop(0.5, c2 + '22')
        g.addColorStop(1, 'transparent')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(cx, cy, r, 0, Math.PI * 2)
        ctx.fill()
      })

      frameRef.current = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(frameRef.current)
      canvas.removeEventListener('mousemove', onMove)
      ro.disconnect()
    }
  }, [])

  return (
    <div className="frag-nebula">
      <canvas ref={canvasRef} className="nebula-canvas" />
      <style>{`
        .frag-nebula { flex: 1; position: relative; min-height: 0; }
        .nebula-canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
      `}</style>
    </div>
  )
}

// ─── Wave fragment ────────────────────────────────────────────────────────────
function WaveFragment() {
  return (
    <div className="frag-wave">
      <div className="wave-bars">
        {Array.from({ length: 18 }, (_, i) => (
          <div key={i} className="wave-bar" style={{ animationDelay: `${i * 0.07}s` }} />
        ))}
      </div>
      <style>{`
        .frag-wave {
          flex: 1; display: flex; align-items: center; justify-content: center; padding: 16px;
        }
        .wave-bars { display: flex; align-items: center; gap: 3px; height: 60px; }
        .wave-bar {
          width: 4px; border-radius: 2px;
          background: linear-gradient(to top, var(--accent), var(--accent2));
          animation: wave-dance 1.2s ease-in-out infinite alternate;
          min-height: 6px;
        }
        @keyframes wave-dance {
          from { height: 8px; opacity: 0.4; }
          to   { height: 52px; opacity: 1; }
        }
      `}</style>
    </div>
  )
}

// ─── Focus fragment ───────────────────────────────────────────────────────────
function FocusFragment() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval>>()

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setSeconds(s => s + 1), 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const fmt = (s: number) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
  }

  return (
    <div className="frag-focus">
      <div className="focus-ring" onClick={() => setRunning(r => !r)}>
        <div className="focus-time">{fmt(seconds)}</div>
        <div className="focus-hint">{running ? 'tap to pause' : 'tap to start'}</div>
      </div>
      {seconds > 0 && (
        <button className="focus-reset" onClick={() => { setRunning(false); setSeconds(0) }}>reset</button>
      )}
      <style>{`
        .frag-focus {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 14px;
        }
        .focus-ring {
          width: 110px; height: 110px; border-radius: 50%;
          border: 1.5px solid var(--border2);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 4px;
          cursor: pointer; transition: border-color 0.2s, box-shadow 0.2s;
        }
        .focus-ring:hover { border-color: var(--accent); box-shadow: 0 0 20px var(--accent-glow); }
        .focus-time {
          font-family: var(--font-mono); font-size: 20px; font-weight: 400;
          color: var(--text); letter-spacing: 0.05em;
        }
        .focus-hint { font-size: 9px; color: var(--text3); font-family: var(--font-mono); }
        .focus-reset {
          font-size: 10px; color: var(--text3); font-family: var(--font-mono);
          cursor: pointer; padding: 4px 10px; border-radius: 6px;
          transition: background 0.1s; background: none; border: none;
        }
        .focus-reset:hover { background: var(--surface2); color: var(--text2); }
      `}</style>
    </div>
  )
}

// ─── Spark fragment ───────────────────────────────────────────────────────────
function SparkFragment() {
  const [burst, setBurst] = useState(false)

  const trigger = () => {
    setBurst(true)
    setTimeout(() => setBurst(false), 600)
  }

  return (
    <div className="frag-spark" onClick={trigger}>
      <div className={`spark-orb ${burst ? 'burst' : ''}`}>
        <span>⚡</span>
      </div>
      <div className="spark-label">tap to reset</div>
      <style>{`
        .frag-spark {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 16px; cursor: pointer;
        }
        .spark-orb {
          width: 90px; height: 90px; border-radius: 50%;
          background: radial-gradient(circle, rgba(240,200,67,0.2) 0%, transparent 70%);
          border: 1.5px solid rgba(240,200,67,0.3);
          display: flex; align-items: center; justify-content: center;
          font-size: 32px; transition: all 0.2s;
          box-shadow: 0 0 20px rgba(240,200,67,0.1);
        }
        .spark-orb.burst {
          animation: spark-burst 0.5s cubic-bezier(0.36,0.07,0.19,0.97);
        }
        @keyframes spark-burst {
          0%   { transform: scale(1); box-shadow: 0 0 20px rgba(240,200,67,0.1); }
          30%  { transform: scale(1.4); box-shadow: 0 0 60px rgba(240,200,67,0.6); }
          60%  { transform: scale(0.95); }
          100% { transform: scale(1); box-shadow: 0 0 20px rgba(240,200,67,0.1); }
        }
        .frag-spark:hover .spark-orb { box-shadow: 0 0 30px rgba(240,200,67,0.25); }
        .spark-label { font-size: 10px; color: var(--text3); font-family: var(--font-mono); }
      `}</style>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export function FragmentCard({ card }: Props) {
  const { updateCard } = useStore()
  const mode: FragmentMode = card.fragmentMode || 'nebula'

  return (
    <div className="fragment-card">
      {/* Mode picker */}
      <div className="frag-mode-bar" onMouseDown={e => e.stopPropagation()}>
        {MODES.map(m => (
          <button
            key={m.id}
            className={`frag-mode-btn ${mode === m.id ? 'active' : ''}`}
            onClick={() => updateCard(card.id, { fragmentMode: m.id })}
            title={m.label + ' — ' + m.description}
          >
            {m.icon}
          </button>
        ))}
      </div>

      {/* Active fragment */}
      <div className="frag-body" onMouseDown={e => e.stopPropagation()}>
        {mode === 'breathe' && <BreatheFragment />}
        {mode === 'nebula'  && <NebulaFragment  />}
        {mode === 'wave'    && <WaveFragment    />}
        {mode === 'focus'   && <FocusFragment   />}
        {mode === 'spark'   && <SparkFragment   />}
      </div>

      <style>{`
        .fragment-card { display: flex; flex-direction: column; flex: 1; min-height: 0; overflow: hidden; }
        .frag-mode-bar {
          display: flex; align-items: center; justify-content: center; gap: 6px;
          padding: 8px 10px; border-bottom: 1px solid var(--border); flex-shrink: 0;
        }
        .frag-mode-btn {
          width: 32px; height: 32px; border-radius: 8px;
          font-size: 14px; color: var(--text3);
          border: 1px solid transparent; cursor: pointer;
          transition: all 0.15s; background: none;
          display: flex; align-items: center; justify-content: center;
        }
        .frag-mode-btn:hover { background: var(--surface2); color: var(--text2); }
        .frag-mode-btn.active {
          background: var(--accent-glow);
          border-color: rgba(124,109,240,0.35);
          color: var(--accent2);
        }
        .frag-body { flex: 1; display: flex; flex-direction: column; min-height: 0; }
      `}</style>
    </div>
  )
}
