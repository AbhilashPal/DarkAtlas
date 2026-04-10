import { useStore } from '../../stores/useStore'
import type { Card } from '../../types'

interface Props { card: Card }

export function NoteCard({ card }: Props) {
  const { updateCard } = useStore()

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '10px 12px' }}>
      <textarea
        className="note-textarea"
        value={card.content}
        onChange={e => updateCard(card.id, { content: e.target.value })}
        placeholder="Start writing..."
        onClick={e => e.stopPropagation()}
      />
      <style>{`
        .note-textarea {
          flex: 1;
          width: 100%;
          height: 100%;
          resize: none;
          font-family: var(--font-display);
          font-size: calc(13px * var(--card-text-scale, 1));
          line-height: 1.6;
          color: var(--text);
          background: transparent;
          border: none;
          outline: none;
          user-select: text;
        }
        .note-textarea::placeholder { color: var(--text3); }
      `}</style>
    </div>
  )
}
