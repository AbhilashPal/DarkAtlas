import { useState, useEffect, useCallback } from 'react'
import { useStore } from '../../stores/useStore'
import { MapPin, RefreshCw, Wind, Droplets, Eye } from 'lucide-react'
import type { Card } from '../../types'

interface Props { card: Card }

interface DayForecast {
  date: string
  dayName: string   // 'Mon' … 'Sun'
  isToday: boolean
  icon: string
  condition: string
  tempMin: number
  tempMax: number
  precip: number    // mm total for the day
}

interface WeatherData {
  city: string
  lat: number
  lon: number
  current: {
    temperature: number
    feels_like: number
    wind_speed: number
    humidity?: number
    visibility?: number
    icon: string
    condition: string
  }
  weekly: DayForecast[]
  fetched: number
}

// Bright Sky API returns string icon names
const BS_ICONS: Record<string, { icon: string; label: string }> = {
  'clear-day':           { icon: '☀️', label: 'Clear' },
  'clear-night':         { icon: '🌙', label: 'Clear' },
  'partly-cloudy-day':   { icon: '⛅', label: 'Partly cloudy' },
  'partly-cloudy-night': { icon: '🌤', label: 'Partly cloudy' },
  'cloudy':              { icon: '☁️', label: 'Cloudy' },
  'fog':                 { icon: '🌫', label: 'Foggy' },
  'wind':                { icon: '💨', label: 'Windy' },
  'rain':                { icon: '🌧', label: 'Rain' },
  'sleet':               { icon: '🌨', label: 'Sleet' },
  'snow':                { icon: '❄️', label: 'Snow' },
  'hail':                { icon: '🌨', label: 'Hail' },
  'thunderstorm':        { icon: '⛈', label: 'Thunderstorm' },
}

function bsIcon(name: string | null | undefined) {
  if (!name) return { icon: '🌡', label: 'Unknown' }
  return BS_ICONS[name] ?? { icon: '🌡', label: name }
}

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

async function getLocationFromGPS(): Promise<{ lat: number; lon: number; city: string } | null> {
  return new Promise(resolve => {
    if (!navigator.geolocation) { resolve(null); return }
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const { latitude: lat, longitude: lon } = pos.coords
        try {
          const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`)
          const d = await r.json()
          const city = d.address?.city || d.address?.town || d.address?.village || d.address?.county || 'My Location'
          resolve({ lat, lon, city })
        } catch {
          resolve({ lat, lon, city: 'My Location' })
        }
      },
      () => resolve(null),
      { timeout: 5000 }
    )
  })
}

async function getLocationFromIP(): Promise<{ lat: number; lon: number; city: string } | null> {
  const api = (window as any).electronAPI
  if (api?.weather) return api.weather.getLocation()
  try {
    const r = await fetch('https://ipapi.co/json/')
    const d = await r.json()
    if (d.latitude && d.longitude) return { lat: d.latitude, lon: d.longitude, city: d.city || 'Unknown' }
  } catch {}
  return null
}

async function geocodeCity(query: string): Promise<{ lat: number; lon: number; city: string } | null> {
  const api = (window as any).electronAPI
  if (api?.weather) return api.weather.geocode({ query })
  // Browser fallback
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`
    const res = await fetch(url)
    const data = await res.json()
    if (data.results?.length > 0) {
      const r = data.results[0]
      return { lat: r.latitude, lon: r.longitude, city: r.name }
    }
  } catch {}
  return null
}

async function fetchWeather(lat: number, lon: number): Promise<{ current: WeatherData['current']; weekly: DayForecast[] }> {
  const now = new Date()
  const todayStr = now.toISOString().split('T')[0]

  let data: any
  const api = (window as any).electronAPI
  if (api?.weather) {
    data = await api.weather.getForecast({ lat, lon })
  } else {
    // Browser dev mode — fetch just this week directly
    const day = now.getDay()
    const diffToMon = day === 0 ? -6 : 1 - day
    const monday = new Date(now); monday.setDate(now.getDate() + diffToMon)
    const sunday = new Date(monday); sunday.setDate(monday.getDate() + 6)
    const url = `https://api.brightsky.dev/weather?lat=${lat}&lon=${lon}&date=${monday.toISOString().split('T')[0]}&last_date=${sunday.toISOString().split('T')[0]}`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Bright Sky error: ${res.status}`)
    data = await res.json()
  }

  const weatherArr: any[] = data.weather || []

  // Group hourly entries by date
  const byDay: Record<string, any[]> = {}
  for (const w of weatherArr) {
    const d = (w.timestamp as string).slice(0, 10)
    if (!byDay[d]) byDay[d] = []
    byDay[d].push(w)
  }

  // Current conditions from today's noon or closest hour
  const todayHours = byDay[todayStr] || weatherArr.slice(0, 24)
  const currentHour = now.getHours()
  const current = todayHours.find((w: any) => new Date(w.timestamp).getHours() === currentHour) || todayHours[0] || weatherArr[0]

  // Build weekly forecast — one entry per day
  const weekly: DayForecast[] = Object.entries(byDay).map(([date, hours]) => {
    const noonHour = hours.find((h: any) => new Date(h.timestamp).getHours() === 12) || hours[Math.floor(hours.length / 2)]
    const bs = bsIcon(noonHour?.icon)
    const temps = hours.map((h: any) => h.temperature ?? 0)
    const dayDate = new Date(date + 'T12:00:00')
    return {
      date,
      dayName: DAY_NAMES[dayDate.getDay()],
      isToday: date === todayStr,
      icon: bs.icon,
      condition: bs.label,
      tempMin: Math.round(Math.min(...temps)),
      tempMax: Math.round(Math.max(...temps)),
      precip: Math.round(hours.reduce((s: number, h: any) => s + (h.precipitation ?? 0), 0) * 10) / 10,
    }
  })

  // Sort Mon→Sun
  weekly.sort((a, b) => a.date.localeCompare(b.date))

  return {
    current: {
      temperature: Math.round(current?.temperature ?? 0),
      feels_like: Math.round(current?.dew_point ?? current?.temperature ?? 0),
      wind_speed: Math.round(current?.wind_speed ?? 0),
      humidity: current?.relative_humidity,
      visibility: current?.visibility ? Math.round(current.visibility / 1000) : undefined,
      icon: bsIcon(current?.icon).icon,
      condition: bsIcon(current?.icon).label,
    },
    weekly,
  }
}

export function WeatherCard({ card }: Props) {
  const { updateCard, settings } = useStore()
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [cityOverride, setCityOverride] = useState('')
  const [editingCity, setEditingCity] = useState(false)

  const storedLoc = (() => {
    try { return JSON.parse(card.content || '{}') } catch { return {} }
  })()

  const load = useCallback(async (forceLat?: number, forceLon?: number, forcCity?: string) => {
    setLoading(true)
    setError('')
    try {
      let lat = forceLat ?? storedLoc.lat
      let lon = forceLon ?? storedLoc.lon
      let city = forcCity ?? storedLoc.city ?? 'Loading…'

      const override = settings.cityOverride?.trim()
      if (override) {
        const result = await geocodeCity(override)
        if (!result) throw new Error(`Saved city "${override}" could not be resolved`)
        lat = result.lat
        lon = result.lon
        city = result.city
        updateCard(card.id, { content: JSON.stringify({ lat, lon, city }) })
      }

      if (!lat || !lon) {
        const gps = await getLocationFromGPS()
        if (gps) { lat = gps.lat; lon = gps.lon; city = gps.city }
        else {
          const ip = await getLocationFromIP()
          if (ip) { lat = ip.lat; lon = ip.lon; city = ip.city }
          else { lat = 51.5072; lon = -0.1275; city = 'London' }
        }
        updateCard(card.id, { content: JSON.stringify({ lat, lon, city }) })
      }

      const w = await fetchWeather(lat, lon)
      setWeather({ city, lat, lon, current: w.current, weekly: w.weekly, fetched: Date.now() })
    } catch (e: any) {
      setError(e.message || 'Failed to fetch weather')
    } finally {
      setLoading(false)
    }
  }, [card.content, card.id, settings.cityOverride, storedLoc.city, storedLoc.lat, storedLoc.lon, updateCard])

  useEffect(() => {
    if (!weather || Date.now() - (weather.fetched ?? 0) > 30 * 60 * 1000) {
      load(storedLoc.lat, storedLoc.lon, storedLoc.city)
    }
  }, [load, storedLoc.city, storedLoc.lat, storedLoc.lon, weather])

  const handleCitySearch = async () => {
    if (!cityOverride.trim()) return
    setError('')
    const result = await geocodeCity(cityOverride.trim())
    if (result) {
      updateCard(card.id, { content: JSON.stringify({ lat: result.lat, lon: result.lon, city: result.city }) })
      setCityOverride('')
      setEditingCity(false)
      load(result.lat, result.lon, result.city)
    } else {
      setError(`City "${cityOverride}" not found.`)
    }
  }

  return (
    <div className="weather-card" onMouseDown={e => e.stopPropagation()}>
      {/* Location bar */}
      <div className="weather-loc-bar">
        <MapPin size={11} style={{ color: 'var(--accent2)', flexShrink: 0 }} />
        {editingCity ? (
          <input
            className="weather-city-input"
            value={cityOverride}
            onChange={e => setCityOverride(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleCitySearch(); if (e.key === 'Escape') setEditingCity(false) }}
            placeholder="Type any city…"
            autoFocus
          />
        ) : (
          <span className="weather-city" onClick={() => setEditingCity(true)} title="Click to change city">
            {weather?.city || storedLoc.city || 'Set city…'}
          </span>
        )}
        <button
          className="weather-refresh"
          onClick={() => load(storedLoc.lat, storedLoc.lon, storedLoc.city)}
          disabled={loading}
          title="Refresh"
        >
          <RefreshCw size={11} className={loading ? 'spin' : ''} />
        </button>
      </div>

      {error && <div className="weather-error">{error}</div>}

      {loading && !weather && (
        <div className="weather-loading">
          <RefreshCw size={20} className="spin" />
          <span>Fetching weather…</span>
        </div>
      )}

      {weather && (
        <>
          {/* Current conditions */}
          <div className="weather-current">
            <div className="weather-main">
              <span className="weather-icon-big">{weather.current.icon}</span>
              <div className="weather-temp-block">
                <span className="weather-temp">{weather.current.temperature}°</span>
                <span className="weather-condition">{weather.current.condition}</span>
              </div>
            </div>
            <div className="weather-meta">
              <span title="Wind"><Wind size={11} /> {weather.current.wind_speed} km/h</span>
              {weather.current.humidity != null && (
                <span title="Humidity"><Droplets size={11} /> {weather.current.humidity}%</span>
              )}
              {weather.current.visibility != null && (
                <span title="Visibility"><Eye size={11} /> {weather.current.visibility}km</span>
              )}
            </div>
          </div>

          {/* Weekly strip Mon–Sun */}
          {weather.weekly.length > 0 && (
            <div className="weather-weekly">
              {weather.weekly.map((day, i) => (
                <div key={i} className={`weather-day ${day.isToday ? 'today' : ''}`}>
                  <span className="wd-name">{day.isToday ? 'Today' : day.dayName}</span>
                  <span className="wd-icon">{day.icon}</span>
                  <span className="wd-max">{day.tempMax}°</span>
                  <span className="wd-min">{day.tempMin}°</span>
                  {day.precip > 0.3 && <span className="wd-precip">{day.precip}mm</span>}
                </div>
              ))}
            </div>
          )}

          <div className="weather-footer">
            Updated {new Date(weather.fetched).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · Bright Sky / DWD
          </div>
        </>
      )}

      <style>{`
        .weather-card { display: flex; flex-direction: column; height: 100%; overflow: hidden; }
        .weather-loc-bar {
          display: flex; align-items: center; gap: 6px;
          padding: 6px 10px; border-bottom: 1px solid var(--border);
          background: var(--surface); flex-shrink: 0;
        }
        .weather-city {
          flex: 1; font-family: var(--font-mono); font-size: 11px;
          color: var(--text2); cursor: pointer;
        }
        .weather-city:hover { color: var(--accent2); }
        .weather-city-input {
          flex: 1; font-family: var(--font-mono); font-size: 11px;
          color: var(--text); background: transparent; border: none; outline: none;
          user-select: text; cursor: text;
        }
        .weather-refresh {
          color: var(--text3); padding: 3px; border-radius: 4px;
          display: flex; align-items: center; cursor: pointer;
          transition: color 0.1s; background: none; border: none;
        }
        .weather-refresh:hover { color: var(--text); }
        .weather-refresh:disabled { opacity: 0.4; }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .weather-error {
          font-size: 11px; color: var(--danger); font-family: var(--font-mono);
          padding: 8px 12px; background: rgba(240,67,67,0.08);
          border-bottom: 1px solid rgba(240,67,67,0.15); flex-shrink: 0;
        }
        .weather-loading {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 10px;
          color: var(--text3); font-size: 12px;
        }

        .weather-current { padding: 10px 14px; flex-shrink: 0; }
        .weather-main { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
        .weather-icon-big { font-size: 36px; line-height: 1; }
        .weather-temp-block { display: flex; flex-direction: column; gap: 2px; }
        .weather-temp {
          font-family: var(--font-display); font-size: 32px; font-weight: 700;
          line-height: 1; color: var(--text);
        }
        .weather-condition { font-size: 12px; color: var(--text3); }
        .weather-meta { display: flex; gap: 14px; flex-wrap: wrap; }
        .weather-meta span {
          display: flex; align-items: center; gap: 4px;
          font-family: var(--font-mono); font-size: 10px; color: var(--text3);
        }

        /* Weekly 7-day strip */
        .weather-weekly {
          flex: 1; display: flex; align-items: stretch;
          border-top: 1px solid var(--border); overflow: hidden;
          min-height: 0;
        }
        .weather-day {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 4px;
          padding: 8px 4px;
          border-right: 1px solid var(--border);
          min-width: 0; position: relative;
          transition: background 0.1s;
        }
        .weather-day:last-child { border-right: none; }
        .weather-day.today {
          background: color-mix(in srgb, var(--accent) 10%, transparent);
        }
        .weather-day.today::after {
          content: '';
          position: absolute; bottom: 0; left: 0; right: 0;
          height: 2px; background: var(--accent);
        }
        .wd-name {
          font-family: var(--font-mono); font-size: 9px;
          color: var(--text3); text-transform: uppercase; letter-spacing: 0.05em;
        }
        .weather-day.today .wd-name { color: var(--accent2); font-weight: 600; }
        .wd-icon { font-size: 18px; line-height: 1; }
        .wd-max { font-family: var(--font-mono); font-size: 11px; color: var(--text); font-weight: 700; }
        .wd-min { font-family: var(--font-mono); font-size: 10px; color: var(--text3); }
        .wd-precip {
          font-family: var(--font-mono); font-size: 8px; color: #4fc3f7;
          background: rgba(79,195,247,0.1); border-radius: 3px; padding: 1px 3px;
        }

        .weather-footer {
          padding: 4px 12px; font-family: var(--font-mono); font-size: 9px;
          color: var(--text3); border-top: 1px solid var(--border);
          flex-shrink: 0; text-align: right;
        }
      `}</style>
    </div>
  )
}
