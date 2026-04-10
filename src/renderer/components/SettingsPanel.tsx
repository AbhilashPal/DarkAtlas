import { useEffect, useMemo, useState } from 'react'
import { useStore } from '../stores/useStore'
import {
  X,
  Settings,
  SlidersHorizontal,
  Eye,
  Database,
  Sparkles,
  Bot,
  Shield,
  Info,
  Power,
  Download,
  RefreshCw,
  BarChart3,
  Mail,
  RotateCcw,
  Search,
  Undo2,
  Map,
  Move,
  ExternalLink,
  Type,
  Grid3X3,
  Volume2,
  Wand2,
  Orbit,
  Key,
  Check,
  Waves,
  Monitor,
} from 'lucide-react'

type TabId =
  | 'general'
  | 'interface'
  | 'appearance'
  | 'data'
  | 'spacesuit-x'
  | 'ai'
  | 'security'
  | 'about'

type SelectOption<T extends string> = { value: T; label: string }

const THEME_CARDS = [
  { id: 'void', label: 'Spacesuit', swatches: ['#232323', '#535353', '#8d8d8d', '#b9b9b9'] },
  { id: 'dark', label: 'Afterglow', swatches: ['#1a1d27', '#313854', '#ff7c59', '#ffd15c'] },
  { id: 'light', label: 'Cryo', swatches: ['#f4f4f8', '#ffffff', '#aeb7c7', '#3e465b'] },
] as const

const NAV_ITEMS: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
  { id: 'general', label: 'General', icon: <Settings size={14} /> },
  { id: 'interface', label: 'Interface', icon: <SlidersHorizontal size={14} /> },
  { id: 'appearance', label: 'Appearance', icon: <Eye size={14} /> },
  { id: 'data', label: 'Data', icon: <Database size={14} /> },
  { id: 'spacesuit-x', label: 'Spacesuit X', icon: <Sparkles size={14} /> },
  { id: 'ai', label: 'AI', icon: <Bot size={14} /> },
  { id: 'security', label: 'Security', icon: <Shield size={14} /> },
  { id: 'about', label: 'About', icon: <Info size={14} /> },
]

function Toggle({
  checked,
  onToggle,
  disabled = false,
}: {
  checked: boolean
  onToggle?: () => void
  disabled?: boolean
}) {
  return (
    <button
      className={`pref-toggle ${checked ? 'on' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={() => !disabled && onToggle?.()}
      disabled={disabled}
      type="button"
    >
      <span className="pref-toggle-knob" />
    </button>
  )
}

function SelectRow<T extends string>({
  icon,
  label,
  value,
  options,
  onChange,
  disabled = false,
}: {
  icon: React.ReactNode
  label: string
  value: T
  options: SelectOption<T>[]
  onChange?: (value: T) => void
  disabled?: boolean
}) {
  return (
    <div className={`pref-row ${disabled ? 'is-disabled' : ''}`}>
      <div className="pref-left">
        <span className="pref-icon">{icon}</span>
        <span className="pref-label">{label}</span>
      </div>
      <select
        className="pref-select"
        value={value}
        onChange={e => onChange?.(e.target.value as T)}
        disabled={disabled}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  )
}

function SliderRow({
  icon,
  label,
  value,
  displayValue,
  min,
  max,
  step,
  onChange,
}: {
  icon: React.ReactNode
  label: string
  value: number
  displayValue: string
  min: number
  max: number
  step: number
  onChange: (value: number) => void
}) {
  return (
    <div className="pref-row">
      <div className="pref-left">
        <span className="pref-icon">{icon}</span>
        <span className="pref-label">{label}</span>
      </div>
      <div className="pref-slider-wrap">
        <input
          className="pref-slider"
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
        />
        <span className="pref-value">{displayValue}</span>
      </div>
    </div>
  )
}

export function SettingsPanel() {
  const { settingsOpen, setSettingsOpen, settings, updateSettings, grids, cards } = useStore()
  const [activeTab, setActiveTab] = useState<TabId>('appearance')
  const [cityValue, setCityValue] = useState(settings.cityOverride || '')
  const [showAnthropicKey, setShowAnthropicKey] = useState(false)
  const [showOpenaiKey, setShowOpenaiKey] = useState(false)
  const [launchAtStartup, setLaunchAtStartup] = useState(false)
  const [showChangelog, setShowChangelog] = useState(true)
  const [sendUsageData, setSendUsageData] = useState(false)

  useEffect(() => {
    setCityValue(settings.cityOverride || '')
  }, [settings.cityOverride, settingsOpen])

  const dataStats = useMemo(() => {
    const websiteCards = cards.filter(card => card.type === 'website').length
    const aiCards = cards.filter(card => card.type === 'ai').length
    return {
      grids: grids.length,
      cards: cards.length,
      websiteCards,
      aiCards,
    }
  }, [cards, grids.length])

  if (!settingsOpen) return null

  const renderGeneral = () => (
    <>
      <div className="settings-page-header">
        <h2>General</h2>
        <p>App settings and preferences</p>
      </div>

      <div className="settings-block">
        <div className="pref-row">
          <div className="pref-left">
            <span className="pref-icon"><Power size={16} /></span>
            <span className="pref-label">Launch Spacesuit at startup</span>
          </div>
          <Toggle checked={launchAtStartup} onToggle={() => setLaunchAtStartup(v => !v)} />
        </div>

        <div className="pref-row">
          <div className="pref-left">
            <span className="pref-icon"><RefreshCw size={16} /></span>
            <span className="pref-label">Show changelog on update</span>
          </div>
          <Toggle checked={showChangelog} onToggle={() => setShowChangelog(v => !v)} />
        </div>

        <SelectRow
          icon={<Download size={16} />}
          label="Updates"
          value="auto"
          options={[
            { value: 'auto', label: 'Check automatically' },
            { value: 'manual', label: 'Manual only' },
          ]}
          disabled
        />

        <SelectRow
          icon={<SlidersHorizontal size={16} />}
          label="Update channel"
          value="stable"
          options={[
            { value: 'stable', label: 'Stable' },
            { value: 'beta', label: 'Beta' },
          ]}
          disabled
        />

        <div className="pref-row">
          <div className="pref-left">
            <span className="pref-icon"><RefreshCw size={16} /></span>
            <span className="pref-label">Status</span>
            <span className="pref-status">Up to date</span>
          </div>
          <button className="pref-button muted" disabled type="button">Check for update</button>
        </div>

        <div className="pref-row">
          <div className="pref-left">
            <span className="pref-icon"><BarChart3 size={16} /></span>
            <span className="pref-label">Send anonymous usage data</span>
          </div>
          <Toggle checked={sendUsageData} onToggle={() => setSendUsageData(v => !v)} />
        </div>
        <p className="block-note">
          Help improve Spacesuit by sending anonymous usage statistics. This never includes your grids, cards, or notes.
        </p>
      </div>

      <div className="settings-divider" />

      <div className="settings-subsection">
        <h3>Feedback</h3>
        <p>Share your thoughts, report bugs, or request features</p>
        <button className="pref-outline-button" type="button">
          <Mail size={15} />
          Send Feedback
        </button>
      </div>

      <div className="settings-divider" />

      <div className="settings-subsection">
        <h3>Tutorials</h3>
        <p>Reset in-app tutorials and tips</p>
        <button className="pref-outline-button" type="button">
          <RotateCcw size={15} />
          Reset Tutorials
        </button>
      </div>
    </>
  )

  const renderInterface = () => (
    <>
      <div className="settings-page-header">
        <h2>Interface</h2>
        <p>Configure workspace behavior and interactions</p>
      </div>

      <div className="settings-block">
        <div className="pref-row">
          <div className="pref-left">
            <span className="pref-icon"><Search size={16} /></span>
            <span className="pref-label">Spawn Powerbar</span>
          </div>
          <button className="pref-shortcut" type="button">⌘K</button>
        </div>

        <SliderRow
          icon={<Undo2 size={16} />}
          label="Undo history"
          value={20}
          displayValue="20"
          min={5}
          max={100}
          step={5}
          onChange={() => {}}
        />
      </div>

      <div className="settings-divider" />

      <div className="settings-group">
        <div className="settings-group-title">Grid</div>
        <div className="settings-block">
          <SelectRow
            icon={<Map size={16} />}
            label="Show minimap"
            value={settings.showMinimap || 'always'}
            options={[
              { value: 'always', label: 'Always' },
              { value: 'pan', label: 'When panning grid' },
              { value: 'hidden', label: 'Hidden' },
            ]}
            onChange={value => updateSettings({ showMinimap: value })}
          />

          <SelectRow
            icon={<Move size={16} />}
            label="Minimap size"
            value={settings.minimapSize || 'medium'}
            options={[
              { value: 'small', label: 'Small' },
              { value: 'medium', label: 'Medium' },
              { value: 'large', label: 'Large' },
            ]}
            onChange={value => updateSettings({ minimapSize: value })}
          />

          <div className="pref-row">
            <div className="pref-left">
              <span className="pref-icon"><Move size={16} /></span>
              <span className="pref-label">Pan grid when scrolling</span>
            </div>
            <Toggle
              checked={!!settings.panGridScrolling}
              onToggle={() => updateSettings({ panGridScrolling: !settings.panGridScrolling })}
            />
          </div>
          <p className="block-note">When active, use Shift + mouse wheel to pan grid horizontally.</p>
        </div>
      </div>

      <div className="settings-divider" />

      <div className="settings-group">
        <div className="settings-group-title">Cards</div>
        <div className="settings-block">
          <SelectRow
            icon={<ExternalLink size={16} />}
            label="Open links"
            value={settings.openLinks || 'integrated'}
            options={[
              { value: 'integrated', label: 'Integrated view' },
              { value: 'external', label: 'External browser' },
            ]}
            onChange={value => updateSettings({ openLinks: value })}
          />

          <div className="pref-row">
            <div className="pref-left">
              <span className="pref-icon"><Wand2 size={16} /></span>
              <span className="pref-label">Show card commands tooltips</span>
            </div>
            <Toggle
              checked={!!settings.showCardTooltips}
              onToggle={() => updateSettings({ showCardTooltips: !settings.showCardTooltips })}
            />
          </div>

          <div className="pref-row is-disabled">
            <div className="pref-left">
              <span className="pref-icon"><Shield size={16} /></span>
              <span className="pref-label">[Experimental] Websites ad blocker</span>
            </div>
            <Toggle checked={false} disabled />
          </div>
        </div>
      </div>
    </>
  )

  const renderAppearance = () => (
    <>
      <div className="settings-page-header">
        <h2>Appearance</h2>
        <p>Customize the look and feel of your workspace</p>
      </div>

      <div className="settings-block">
        <SelectRow
          icon={<Type size={16} />}
          label="Font"
          value={settings.interfaceFont || 'dm-sans'}
          options={[
            { value: 'dm-sans', label: 'DM Sans' },
            { value: 'syne', label: 'Syne' },
            { value: 'space-grotesk', label: 'Space Grotesk' },
          ]}
          onChange={value => updateSettings({ interfaceFont: value })}
        />

        <SliderRow
          icon={<Grid3X3 size={16} />}
          label="Grid opacity"
          value={settings.gridOpacity ?? 0.5}
          displayValue={`${Math.round((settings.gridOpacity ?? 0.5) * 100)}%`}
          min={0.1}
          max={0.9}
          step={0.05}
          onChange={value => updateSettings({ gridOpacity: value })}
        />
      </div>

      <div className="settings-divider" />

      <div className="settings-group">
        <div className="settings-group-title">Theme</div>
        <div className="theme-grid">
          {THEME_CARDS.map(theme => (
            <button
              key={theme.id}
              className={`theme-tile ${settings.theme === theme.id ? 'active' : ''}`}
              onClick={() => updateSettings({ theme: theme.id })}
              type="button"
            >
              <div className="theme-swatches">
                {theme.swatches.map((swatch, index) => (
                  <span key={index} style={{ background: swatch }} />
                ))}
              </div>
              <div className="theme-name">{theme.label}</div>
              <div className="theme-badge">Spacesuit X</div>
              {settings.theme === theme.id && (
                <span className="theme-selected"><Check size={12} /></span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="settings-divider" />

      <div className="settings-group">
        <div className="settings-group-title">Audio</div>
        <div className="settings-block">
          <SliderRow
            icon={<Volume2 size={16} />}
            label="Master volume"
            value={settings.masterVolume ?? 0.5}
            displayValue={`${Math.round((settings.masterVolume ?? 0.5) * 100)}%`}
            min={0}
            max={1}
            step={0.05}
            onChange={value => updateSettings({ masterVolume: value })}
          />
        </div>
      </div>

      <div className="settings-divider" />

      <div className="settings-group">
        <div className="settings-group-title">Visual effects</div>
        <div className="settings-block">
          <div className="pref-row">
            <div className="pref-left">
              <span className="pref-icon"><Sparkles size={16} /></span>
              <span className="pref-label">Spawn animations</span>
            </div>
            <Toggle
              checked={settings.spawnAnimations !== false}
              onToggle={() => updateSettings({ spawnAnimations: !(settings.spawnAnimations !== false) })}
            />
          </div>

          <div className="pref-row">
            <div className="pref-left">
              <span className="pref-icon"><Orbit size={16} /></span>
              <span className="pref-label">Card parallax</span>
            </div>
            <Toggle
              checked={!!settings.cardParallax}
              onToggle={() => updateSettings({ cardParallax: !settings.cardParallax })}
            />
          </div>

          <div className="pref-row">
            <div className="pref-left">
              <span className="pref-icon"><Grid3X3 size={16} /></span>
              <span className="pref-label">Grid magnetism</span>
            </div>
            <Toggle
              checked={settings.gridMagnetism !== false}
              onToggle={() => updateSettings({ gridMagnetism: !(settings.gridMagnetism !== false) })}
            />
          </div>

          <div className="pref-row">
            <div className="pref-left">
              <span className="pref-icon"><Waves size={16} /></span>
              <span className="pref-label">Grid ripple on click</span>
            </div>
            <Toggle
              checked={settings.gridRippleOnClick !== false}
              onToggle={() => updateSettings({ gridRippleOnClick: !(settings.gridRippleOnClick !== false) })}
            />
          </div>

          <div className="pref-row">
            <div className="pref-left">
              <span className="pref-icon"><Monitor size={16} /></span>
              <span className="pref-label">Hardware acceleration</span>
            </div>
            <Toggle
              checked={settings.hardwareAcceleration !== false}
              onToggle={() => updateSettings({ hardwareAcceleration: !(settings.hardwareAcceleration !== false) })}
            />
          </div>
          <p className="block-note">Hardware acceleration is saved now and can be wired to an Electron relaunch flow later.</p>
        </div>
      </div>
    </>
  )

  const renderData = () => (
    <>
      <div className="settings-page-header">
        <h2>Data</h2>
        <p>Local workspace storage and weather preferences</p>
      </div>

      <div className="settings-block">
        <div className="stat-grid">
          <div className="stat-card"><span>{dataStats.grids}</span><label>Grids</label></div>
          <div className="stat-card"><span>{dataStats.cards}</span><label>Cards</label></div>
          <div className="stat-card"><span>{dataStats.websiteCards}</span><label>Website cards</label></div>
          <div className="stat-card"><span>{dataStats.aiCards}</span><label>AI cards</label></div>
        </div>
      </div>

      <div className="settings-divider" />

      <div className="settings-block">
        <div className="field-stack">
          <label className="stack-label">Weather city override</label>
          <p className="stack-note">City is auto-detected via GPS or IP. Override it here if needed.</p>
          <div className="stack-row">
            <input
              className="pref-input"
              value={cityValue}
              onChange={e => setCityValue(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') updateSettings({ cityOverride: cityValue.trim() }) }}
              placeholder="Berlin, Tokyo, New York..."
            />
            <button className="pref-button" type="button" onClick={() => updateSettings({ cityOverride: cityValue.trim() })}>
              {cityValue.trim() ? 'Set' : 'Clear'}
            </button>
          </div>
        </div>
      </div>
    </>
  )

  const renderAI = () => (
    <>
      <div className="settings-page-header">
        <h2>AI</h2>
        <p>Provider keys are stored locally and used only for your requests</p>
      </div>

      <div className="settings-block ai-block">
        <div className="field-stack">
          <label className="stack-label">Anthropic API Key</label>
          <div className="secure-input-row">
            <input
              className="pref-input"
              type={showAnthropicKey ? 'text' : 'password'}
              value={settings.anthropicApiKey}
              onChange={e => updateSettings({ anthropicApiKey: e.target.value })}
              placeholder="sk-ant-..."
            />
            <button className="icon-button" type="button" onClick={() => setShowAnthropicKey(v => !v)}>
              <Key size={15} />
            </button>
          </div>
        </div>

        <div className="field-stack">
          <label className="stack-label">OpenAI API Key</label>
          <div className="secure-input-row">
            <input
              className="pref-input"
              type={showOpenaiKey ? 'text' : 'password'}
              value={settings.openaiApiKey}
              onChange={e => updateSettings({ openaiApiKey: e.target.value })}
              placeholder="sk-..."
            />
            <button className="icon-button" type="button" onClick={() => setShowOpenaiKey(v => !v)}>
              <Key size={15} />
            </button>
          </div>
        </div>

        <div className="ai-status-line">
          <span className={`ai-dot ${settings.anthropicApiKey ? 'on' : ''}`} />
          Anthropic {settings.anthropicApiKey ? 'connected' : 'not configured'}
          <span className={`ai-dot ${settings.openaiApiKey ? 'on' : ''}`} />
          OpenAI {settings.openaiApiKey ? 'connected' : 'not configured'}
        </div>
      </div>
    </>
  )

  const renderPlaceholder = (title: string, description: string) => (
    <>
      <div className="settings-page-header">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="placeholder-panel">
        <span>Coming soon</span>
      </div>
    </>
  )

  const renderAbout = () => (
    <>
      <div className="settings-page-header">
        <h2>About</h2>
        <p>A futuristic canvas for your personal development</p>
      </div>
      <div className="about-shell">
        <div className="about-mark">◈</div>
        <div className="about-title">SPACESUIT</div>
        <div className="about-meta-row"><span>Version</span><span>v1.0.0</span></div>
        <div className="about-meta-row"><span>Built with</span><span>Electron · React · TypeScript</span></div>
        <div className="about-meta-row"><span>Storage</span><span>Local-only workspace</span></div>
      </div>
    </>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'general': return renderGeneral()
      case 'interface': return renderInterface()
      case 'appearance': return renderAppearance()
      case 'data': return renderData()
      case 'spacesuit-x': return renderPlaceholder('Spacesuit X', 'Experimental and premium-facing features')
      case 'ai': return renderAI()
      case 'security': return renderPlaceholder('Security', 'Privacy, safety, and local protection settings')
      case 'about': return renderAbout()
      default: return null
    }
  }

  return (
    <div className="settings-overlay" onClick={() => setSettingsOpen(false)}>
      <div className="settings-shell" onClick={e => e.stopPropagation()}>
        <div className="settings-topbar">
          <div className="settings-title">Settings</div>
          <button className="settings-close" onClick={() => setSettingsOpen(false)} type="button">
            <X size={18} />
          </button>
        </div>

        <div className="settings-layout">
          <aside className="settings-sidebar">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                className={`settings-nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
                type="button"
              >
                <span className="settings-nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}

            <div className="settings-brand">
              <div className="brand-mark">◈</div>
              <div className="brand-wordmark">SPACESUIT</div>
              <div className="brand-version">v1.16.0</div>
            </div>
          </aside>

          <main className="settings-content">
            {renderContent()}
          </main>
        </div>
      </div>

      <style>{`
        .settings-overlay {
          position: fixed;
          inset: 0;
          z-index: 9998;
          background: rgba(0, 0, 0, 0.46);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }
        .settings-shell {
          width: min(980px, 100%);
          height: min(860px, calc(100vh - 48px));
          background: #262624;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          box-shadow: 0 30px 90px rgba(0,0,0,0.55);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .settings-topbar {
          height: 70px;
          padding: 0 18px 0 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.01);
          flex-shrink: 0;
        }
        .settings-title {
          font-size: 15px;
          font-weight: 700;
          color: #f4f2ed;
        }
        .settings-close {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          color: rgba(255,255,255,0.38);
          border-radius: 8px;
          transition: all 0.15s ease;
        }
        .settings-close:hover {
          background: rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.75);
        }
        .settings-layout {
          display: flex;
          min-height: 0;
          flex: 1;
        }
        .settings-sidebar {
          width: 172px;
          background: rgba(255,255,255,0.03);
          border-right: 1px solid rgba(255,255,255,0.08);
          padding: 14px 8px 14px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-height: 0;
        }
        .settings-nav-item {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          min-height: 36px;
          padding: 0 10px;
          border-radius: 8px;
          color: rgba(255,255,255,0.56);
          font-size: 12px;
          font-weight: 500;
          text-align: left;
          transition: all 0.16s ease;
          border: 1px solid transparent;
        }
        .settings-nav-item:hover {
          color: rgba(255,255,255,0.82);
          background: rgba(255,255,255,0.04);
        }
        .settings-nav-item.active {
          color: #f5f2e8;
          background: rgba(255,255,255,0.08);
          border-color: #f3af2f;
          box-shadow: inset 0 0 0 1px rgba(243,175,47,0.25);
        }
        .settings-nav-icon {
          display: flex;
          align-items: center;
          color: inherit;
        }
        .settings-brand {
          margin-top: auto;
          padding: 20px 8px 0;
          display: grid;
          grid-template-columns: auto 1fr auto;
          align-items: center;
          gap: 10px;
          color: rgba(255,255,255,0.56);
        }
        .brand-mark {
          font-size: 36px;
          color: rgba(255,255,255,0.64);
          line-height: 1;
        }
        .brand-wordmark {
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: rgba(255,255,255,0.9);
        }
        .brand-version {
          font-size: 11px;
          color: rgba(255,255,255,0.3);
        }
        .settings-content {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          padding: 18px 24px 28px;
          color: #f2efe9;
        }
        .settings-page-header {
          margin-bottom: 18px;
        }
        .settings-page-header h2 {
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .settings-page-header p {
          color: rgba(255,255,255,0.24);
          font-size: 13px;
          line-height: 1.45;
        }
        .settings-group-title {
          margin-bottom: 10px;
          font-size: 14px;
          font-weight: 600;
          color: rgba(255,255,255,0.92);
        }
        .settings-block {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .pref-row {
          min-height: 58px;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          background: rgba(255,255,255,0.02);
          padding: 0 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .pref-row.is-disabled {
          opacity: 0.5;
        }
        .pref-left {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }
        .pref-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.55);
          flex-shrink: 0;
        }
        .pref-label {
          font-size: 13px;
          color: rgba(255,255,255,0.9);
        }
        .pref-status {
          color: #3ee17a;
          font-size: 13px;
          margin-left: 8px;
        }
        .pref-select, .pref-input, .pref-button, .pref-outline-button, .pref-shortcut {
          font-family: inherit;
        }
        .pref-select {
          width: 164px;
          height: 36px;
          border-radius: 6px;
          border: 1px solid rgba(255,255,255,0.11);
          background: rgba(255,255,255,0.02);
          color: rgba(255,255,255,0.9);
          padding: 0 14px;
          outline: none;
        }
        .pref-slider-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 180px;
        }
        .pref-slider {
          width: 122px;
          accent-color: #d8d8d8;
        }
        .pref-value {
          width: 40px;
          font-size: 13px;
          color: rgba(255,255,255,0.55);
          text-align: right;
        }
        .pref-toggle {
          position: relative;
          width: 40px;
          height: 24px;
          border-radius: 999px;
          background: rgba(255,255,255,0.16);
          transition: all 0.18s ease;
        }
        .pref-toggle.on {
          background: rgba(255,255,255,0.85);
        }
        .pref-toggle.disabled {
          opacity: 0.5;
          cursor: default;
        }
        .pref-toggle-knob {
          position: absolute;
          top: 3px;
          left: 3px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #1c1c1c;
          transition: transform 0.18s ease;
        }
        .pref-toggle.on .pref-toggle-knob {
          transform: translateX(16px);
          background: #050505;
        }
        .pref-button, .pref-outline-button {
          height: 36px;
          border-radius: 6px;
          padding: 0 14px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.9);
          background: rgba(255,255,255,0.04);
        }
        .pref-button.muted {
          opacity: 0.55;
        }
        .pref-outline-button {
          width: fit-content;
        }
        .pref-shortcut {
          min-width: 48px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.13);
          color: rgba(255,255,255,0.76);
          background: rgba(255,255,255,0.04);
          font-size: 12px;
        }
        .settings-divider {
          height: 1px;
          background: rgba(255,255,255,0.08);
          margin: 22px 0;
        }
        .block-note, .settings-subsection p, .stack-note {
          color: rgba(255,255,255,0.24);
          font-size: 12px;
          line-height: 1.55;
        }
        .settings-subsection h3 {
          font-size: 14px;
          margin-bottom: 8px;
        }
        .theme-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 10px;
        }
        .theme-tile {
          position: relative;
          min-height: 112px;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.02);
          color: rgba(255,255,255,0.82);
          text-align: left;
        }
        .theme-tile.active {
          border-color: rgba(255,255,255,0.78);
          background: rgba(255,255,255,0.06);
        }
        .theme-swatches {
          display: flex;
          gap: 4px;
          margin-bottom: 14px;
        }
        .theme-swatches span {
          width: 14px;
          height: 22px;
          border-radius: 2px;
          display: block;
        }
        .theme-name {
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 8px;
        }
        .theme-badge {
          width: fit-content;
          padding: 3px 8px;
          border-radius: 6px;
          background: rgba(255,255,255,0.86);
          color: #202020;
          font-size: 10px;
          font-weight: 700;
        }
        .theme-selected {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.92);
          color: #111;
        }
        .stat-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
        }
        .stat-card {
          min-height: 86px;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          background: rgba(255,255,255,0.02);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 14px;
        }
        .stat-card span {
          font-size: 24px;
          font-weight: 700;
          color: rgba(255,255,255,0.94);
        }
        .stat-card label {
          margin-top: 6px;
          font-size: 12px;
          color: rgba(255,255,255,0.4);
        }
        .field-stack {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .stack-label {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255,255,255,0.82);
        }
        .stack-row, .secure-input-row {
          display: flex;
          gap: 10px;
          align-items: center;
        }
        .pref-input {
          flex: 1;
          height: 38px;
          border-radius: 7px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.94);
          padding: 0 12px;
          outline: none;
        }
        .icon-button {
          width: 38px;
          height: 38px;
          border-radius: 7px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.75);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .ai-block {
          gap: 16px;
        }
        .ai-status-line {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          color: rgba(255,255,255,0.48);
          font-size: 12px;
        }
        .ai-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: rgba(255,255,255,0.26);
          margin-left: 6px;
        }
        .ai-dot.on {
          background: #3ee17a;
          box-shadow: 0 0 8px rgba(62,225,122,0.65);
        }
        .placeholder-panel, .about-shell {
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          background: rgba(255,255,255,0.02);
          min-height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.42);
        }
        .about-shell {
          flex-direction: column;
          gap: 10px;
          align-items: stretch;
          padding: 22px;
          justify-content: flex-start;
        }
        .about-mark {
          font-size: 44px;
          color: rgba(255,255,255,0.86);
          line-height: 1;
        }
        .about-title {
          font-size: 20px;
          font-weight: 800;
          letter-spacing: 0.08em;
        }
        .about-meta-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-top: 1px solid rgba(255,255,255,0.08);
          color: rgba(255,255,255,0.82);
          font-size: 13px;
        }
        .about-meta-row span:first-child {
          color: rgba(255,255,255,0.36);
        }
        @media (max-width: 820px) {
          .settings-shell {
            height: calc(100vh - 24px);
          }
          .settings-layout {
            flex-direction: column;
          }
          .settings-sidebar {
            width: 100%;
            border-right: none;
            border-bottom: 1px solid rgba(255,255,255,0.08);
            overflow-x: auto;
            display: grid;
            grid-template-columns: repeat(4, minmax(140px, 1fr));
          }
          .settings-brand {
            display: none;
          }
          .stat-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </div>
  )
}
