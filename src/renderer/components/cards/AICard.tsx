import { useState, useRef, useEffect } from 'react'
import { useStore } from '../../stores/useStore'
import { Send, Bot, Loader, ChevronDown } from 'lucide-react'
import type { Card, AIMessage } from '../../types'

interface Props { card: Card }

const MODELS = [
  // Anthropic
  { id: 'claude-opus-4-5',           label: 'Claude Opus 4',     provider: 'anthropic', badge: 'ANT' },
  { id: 'claude-sonnet-4-6',         label: 'Claude Sonnet 4.6', provider: 'anthropic', badge: 'ANT' },
  { id: 'claude-haiku-4-5-20251001', label: 'Claude Haiku 4.5',  provider: 'anthropic', badge: 'ANT' },
  // OpenAI
  { id: 'gpt-4o',                    label: 'GPT-4o',            provider: 'openai',    badge: 'OAI' },
  { id: 'gpt-4o-mini',               label: 'GPT-4o Mini',       provider: 'openai',    badge: 'OAI' },
  { id: 'o1',                        label: 'o1',                 provider: 'openai',    badge: 'OAI' },
  { id: 'o3-mini',                   label: 'o3-mini',            provider: 'openai',    badge: 'OAI' },
]

export function AICard({ card }: Props) {
  const { updateCard, addAIMessage, settings } = useStore()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [modelDropdown, setModelDropdown] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messages = card.aiMessages || []
  const activeModel = card.aiModel || 'claude-opus-4-5'
  const modelInfo = MODELS.find(m => m.id === activeModel) || MODELS[0]

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, loading])

  const getApiKey = (provider: string) => {
    if (provider === 'anthropic') return settings.anthropicApiKey
    if (provider === 'openai') return settings.openaiApiKey
    return ''
  }

  const callAPI = async (
    provider: string,
    apiKey: string,
    history: Array<{ role: string; content: string }>,
    model: string,
    system: string
  ): Promise<string> => {
    const api = (window as any).electronAPI

    if (api) {
      // Running in Electron — use secure IPC bridge (key is in main process)
      if (provider === 'anthropic') {
        const result = await api.anthropic.chat({ apiKey, messages: history, model, system })
        if (result.error) throw new Error(result.error)
        return result.content
      } else {
        const result = await api.openai.chat({ apiKey, messages: history, model, system })
        if (result.error) throw new Error(result.error)
        return result.content
      }
    } else {
      // Fallback: direct fetch (web dev / no Electron context)
      if (provider === 'anthropic') {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({ model, max_tokens: 4096, system, messages: history }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error?.message || 'Anthropic API error')
        return data.content?.[0]?.text || ''
      } else {
        const msgs = system
          ? [{ role: 'system', content: system }, ...history]
          : history
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
          },
          body: JSON.stringify({ model, messages: msgs, max_tokens: 4096 }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error?.message || 'OpenAI API error')
        return data.choices?.[0]?.message?.content || ''
      }
    }
  }

  const handleSend = async () => {
    const text = input.trim()
    if (!text || loading) return

    const apiKey = getApiKey(modelInfo.provider)
    if (!apiKey) {
      const providerName = modelInfo.provider === 'anthropic' ? 'Anthropic' : 'OpenAI'
      setError(`No ${providerName} API key set. Open Settings (gear icon) to add it.`)
      return
    }

    const userMsg: AIMessage = { role: 'user', content: text, timestamp: Date.now() }
    addAIMessage(card.id, userMsg)
    setInput('')
    setLoading(true)
    setError(null)

    try {
      const history = [...messages, userMsg].map(m => ({ role: m.role, content: m.content }))
      const system = card.aiSystemPrompt ||
        'You are a helpful AI assistant embedded in Spacesuit, a futuristic personal development canvas. Be concise and insightful.'

      const responseText = await callAPI(modelInfo.provider, apiKey, history, activeModel, system)
      const assistantMsg: AIMessage = { role: 'assistant', content: responseText, timestamp: Date.now() }
      addAIMessage(card.id, assistantMsg)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const anthropicModels = MODELS.filter(m => m.provider === 'anthropic')
  const openaiModels = MODELS.filter(m => m.provider === 'openai')

  return (
    <div className="ai-card">
      {/* Model selector */}
      <div className="ai-model-bar" data-no-drag>
        <Bot size={12} />
        <div className="ai-model-selector" onClick={() => setModelDropdown(v => !v)}>
          <span className={`model-badge badge-${modelInfo.provider}`}>{modelInfo.badge}</span>
          <span>{modelInfo.label}</span>
          <ChevronDown size={10} />
        </div>
        {modelDropdown && (
          <>
            <div className="ai-model-backdrop" onClick={() => setModelDropdown(false)} />
            <div className="ai-model-dropdown">
              <div className="dropdown-group-label">Anthropic</div>
              {anthropicModels.map(m => (
                <button
                  key={m.id}
                  className={`ai-model-opt ${m.id === activeModel ? 'active' : ''}`}
                  onClick={() => { updateCard(card.id, { aiModel: m.id }); setModelDropdown(false) }}
                >
                  <span className="model-badge badge-anthropic">{m.badge}</span>
                  {m.label}
                </button>
              ))}
              <div className="dropdown-group-label" style={{ marginTop: 6 }}>OpenAI</div>
              {openaiModels.map(m => (
                <button
                  key={m.id}
                  className={`ai-model-opt ${m.id === activeModel ? 'active' : ''}`}
                  onClick={() => { updateCard(card.id, { aiModel: m.id }); setModelDropdown(false) }}
                >
                  <span className="model-badge badge-openai">{m.badge}</span>
                  {m.label}
                </button>
              ))}
            </div>
          </>
        )}

        <button
          className="ai-clear-btn"
          onClick={() => updateCard(card.id, { aiMessages: [] })}
          title="Clear conversation"
          style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--text3)', padding: '2px 6px', borderRadius: 4, cursor: 'pointer' }}
        >
          clear
        </button>
      </div>

      {/* System prompt */}
      {messages.length === 0 && (
        <div className="ai-system-row" data-no-drag>
          <textarea
            className="ai-system-input"
            value={card.aiSystemPrompt || ''}
            onChange={e => updateCard(card.id, { aiSystemPrompt: e.target.value })}
            placeholder="System prompt (optional)…"
            rows={2}
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}

      {/* Messages */}
      <div className="ai-messages" data-no-drag>
        {messages.length === 0 && (
          <div className="ai-empty">
            <div className="ai-empty-icon">⚡</div>
            <p>Ask anything. Context injection active.</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`ai-msg ai-msg-${msg.role}`}>
            <div className="ai-msg-label">{msg.role === 'user' ? 'You' : modelInfo.label}</div>
            <div className="ai-msg-content">{msg.content}</div>
          </div>
        ))}
        {loading && (
          <div className="ai-msg ai-msg-assistant">
            <div className="ai-msg-label">{modelInfo.label}</div>
            <div className="ai-thinking">
              <span /><span /><span />
            </div>
          </div>
        )}
        {error && (
          <div className="ai-error">{error}</div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="ai-input-row" onClick={e => e.stopPropagation()} data-no-drag>
        <textarea
          className="ai-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message… (Enter to send, Shift+Enter for newline)"
          rows={1}
        />
        <button
          className={`ai-send ${input.trim() && !loading ? 'active' : ''}`}
          onClick={handleSend}
          disabled={!input.trim() || loading}
        >
          {loading ? <Loader size={13} className="spin" /> : <Send size={13} />}
        </button>
      </div>

      <style>{`
        .ai-card { display: flex; flex-direction: column; height: 100%; overflow: hidden; }

        .ai-model-bar {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-bottom: 1px solid var(--border);
          color: var(--text3);
          font-size: 11px;
          position: relative;
        }
        .ai-model-selector {
          display: flex;
          align-items: center;
          gap: 5px;
          color: var(--text2);
          cursor: pointer;
          font-family: var(--font-mono);
          font-size: 10px;
          padding: 2px 5px;
          border-radius: 4px;
          transition: background 0.1s;
        }
        .ai-model-selector:hover { background: var(--surface2); }

        .model-badge {
          font-family: var(--font-mono);
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.05em;
          padding: 1px 4px;
          border-radius: 3px;
        }
        .badge-anthropic { background: rgba(205,127,50,0.15); color: #cd7f32; }
        .badge-openai    { background: rgba(16,163,127,0.15); color: #10a37f; }

        .ai-model-backdrop { position: fixed; inset: 0; z-index: 98; }
        .ai-model-dropdown {
          position: absolute;
          top: calc(100% + 4px);
          left: 8px;
          z-index: 99;
          background: var(--bg2);
          border: 1px solid var(--border2);
          border-radius: 10px;
          padding: 6px;
          min-width: 190px;
          box-shadow: 0 12px 32px rgba(0,0,0,0.5);
        }
        .dropdown-group-label {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text3);
          padding: 4px 8px 2px;
        }
        .ai-model-opt {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          padding: 7px 8px;
          border-radius: 6px;
          font-size: 12px;
          font-family: var(--font-display);
          color: var(--text2);
          text-align: left;
          cursor: pointer;
          transition: background 0.1s;
        }
        .ai-model-opt:hover { background: var(--surface2); color: var(--text); }
        .ai-model-opt.active { color: var(--accent2); }

        .ai-system-row { padding: 8px 12px; border-bottom: 1px solid var(--border); }
        .ai-system-input {
          width: 100%;
          resize: none;
          font-size: 11px;
          font-family: var(--font-mono);
          color: var(--text3);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 6px 8px;
          outline: none;
          user-select: text;
          line-height: 1.5;
        }
        .ai-system-input::placeholder { color: var(--text3); opacity: 0.6; }

        .ai-messages {
          flex: 1;
          overflow-y: auto;
          padding: 10px 12px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .ai-empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 20px;
          text-align: center;
        }
        .ai-empty-icon { font-size: 28px; }
        .ai-empty p { font-size: 12px; color: var(--text3); }

        .ai-msg { display: flex; flex-direction: column; gap: 4px; }
        .ai-msg-label {
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text3);
        }
        .ai-msg-user .ai-msg-label { color: var(--accent2); }
        .ai-msg-content {
          font-size: 12px;
          line-height: 1.65;
          color: var(--text);
          white-space: pre-wrap;
          word-break: break-word;
        }
        .ai-msg-user .ai-msg-content {
          background: var(--surface2);
          padding: 8px 10px;
          border-radius: 8px;
        }

        .ai-thinking { display: flex; gap: 4px; align-items: center; padding: 4px 0; }
        .ai-thinking span {
          width: 5px; height: 5px;
          background: var(--accent2);
          border-radius: 50%;
          animation: blink 1.2s ease-in-out infinite;
        }
        .ai-thinking span:nth-child(2) { animation-delay: 0.2s; }
        .ai-thinking span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes blink {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50%       { opacity: 1;   transform: scale(1);   }
        }

        .ai-error {
          font-size: 11px;
          color: var(--danger);
          background: rgba(240,67,67,0.1);
          border: 1px solid rgba(240,67,67,0.2);
          border-radius: 6px;
          padding: 8px 10px;
          font-family: var(--font-mono);
        }

        .ai-input-row {
          display: flex;
          align-items: flex-end;
          gap: 8px;
          padding: 8px 12px;
          border-top: 1px solid var(--border);
        }
        .ai-input {
          flex: 1;
          resize: none;
          font-size: 12px;
          font-family: var(--font-display);
          color: var(--text);
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 7px 10px;
          outline: none;
          user-select: text;
          line-height: 1.5;
          max-height: 80px;
          overflow-y: auto;
          transition: border-color 0.15s;
        }
        .ai-input:focus { border-color: var(--accent); }
        .ai-input::placeholder { color: var(--text3); }

        .ai-send {
          width: 30px; height: 30px;
          border-radius: 8px;
          background: var(--surface2);
          color: var(--text3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.15s;
          cursor: pointer;
        }
        .ai-send.active {
          background: var(--accent);
          color: white;
          box-shadow: 0 0 14px var(--accent-glow);
        }
        .ai-send:disabled { cursor: not-allowed; }
        .spin { animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
