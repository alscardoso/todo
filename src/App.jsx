import { useState } from 'react'

const todos = [
  {
    id: 1,
    title: 'Renew passport',
    dueLabel: 'DUE IN 2 DAYS',
    dueUrgent: true,
    goals: [],
    linkedNotes: [],
    suggested: [],
  },
  {
    id: 2,
    title: ['Discuss ', { text: 'investment strategy', color: '#c97a2e' }, ' for 2026 and beyond'],
    goals: ['Financial Planning 2026'],
    linkedNotes: [
      { title: 'Investment Notes 2026', preview: 'Notes on portfolio allocation, risk tolerance, long-term strategies...' },
    ],
    suggested: [],
  },
  {
    id: 3,
    title: 'Plan learning objectives for Q1',
    goals: ['Learning & Growth 2026'],
    linkedNotes: [],
    suggested: [
      { title: 'Q1 Learning Objectives', reason: 'Possible match based on shared topic area' },
    ],
  },
  {
    id: 4,
    title: ['Ship v0 of ', { text: 'LifeOS', color: '#5a8a5a' }],
    goals: ['Personal Projects', 'Career development'],
    linkedNotes: [
      { title: 'LifeOS Architecture', preview: 'Notes on system design, feature roadmap, tech stack decisions...' },
    ],
    suggested: [],
  },
  {
    id: 5,
    title: ['Complete ', { text: 'AI Fluency', color: '#c0547a' }, ' course'],
    goals: ['Learning & Growth 2026', 'Career development'],
    linkedNotes: [
      { title: 'AI Fluency Index', preview: 'Notes on Coursera track, prompt engineering, Claude usage patterns...' },
      { title: 'Saved articles · AI tools', preview: '3 unread articles saved in Reader related to this topic', color: '#c0547a' },
    ],
    suggested: [
      { title: 'Q1 Learning Objectives', reason: 'Possible match based on shared topic area' },
    ],
  },
  {
    id: 6,
    title: "Theo's birthday gifts ideas",
    goals: [],
    linkedNotes: [],
    suggested: [],
  },
]

function renderTitle(title) {
  if (typeof title === 'string') return <span>{title}</span>
  return title.map((part, i) =>
    typeof part === 'string'
      ? <span key={i}>{part}</span>
      : <span key={i} style={{ color: part.color, fontWeight: 500 }}>{part.text}</span>
  )
}

function NoteIcon({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
      <rect x="2" y="1" width="12" height="14" rx="2" stroke={color || '#888'} strokeWidth="1.5" fill="none"/>
      <line x1="5" y1="5" x2="11" y2="5" stroke={color || '#888'} strokeWidth="1.2"/>
      <line x1="5" y1="8" x2="11" y2="8" stroke={color || '#888'} strokeWidth="1.2"/>
      <line x1="5" y1="11" x2="9" y2="11" stroke={color || '#888'} strokeWidth="1.2"/>
    </svg>
  )
}

function DetailView({ todo, onBack }) {
  const [dismissed, setDismissed] = useState([])
  const activeSuggested = todo.suggested.filter(s => !dismissed.includes(s.title))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowY: 'auto' }}>
      <div style={{ padding: '20px 24px 0' }}>
        <button
          onClick={onBack}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: '#666', fontSize: 14, display: 'flex', alignItems: 'center', gap: 4,
            padding: 0, fontFamily: 'inherit',
          }}
        >
          <span style={{ fontSize: 18, lineHeight: 1 }}>‹</span> Inbox
        </button>
      </div>

      <div style={{ padding: '20px 24px 24px', borderBottom: '1px solid #e0dbd0' }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, lineHeight: 1.3, color: '#1a1a1a', letterSpacing: '-0.3px' }}>
          {renderTitle(todo.title)}
        </h1>
        {todo.dueLabel && (
          <div style={{ marginTop: 8, fontSize: 12, fontWeight: 700, color: '#c0541a', letterSpacing: '0.06em' }}>
            {todo.dueLabel}
          </div>
        )}
      </div>

      <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {todo.goals.length > 0 && (
          <section>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: '#999', marginBottom: 10, textTransform: 'uppercase' }}>
              Goal
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {todo.goals.map(goal => (
                <div key={goal} style={{
                  background: '#e8f0e8', borderRadius: 10, padding: '10px 16px',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <span style={{ color: '#4a7a4a', fontSize: 18, lineHeight: 1 }}>•</span>
                  <span style={{ color: '#3a6a3a', fontSize: 15, fontWeight: 500 }}>{goal}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {todo.linkedNotes.length > 0 && (
          <section>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: '#999', marginBottom: 10, textTransform: 'uppercase' }}>
              Linked Notes
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {todo.linkedNotes.map(note => (
                <div key={note.title} style={{
                  background: '#fff', borderRadius: 12, padding: '14px 16px',
                  border: '1px solid #e8e4dd', cursor: 'pointer',
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <NoteIcon color={note.color || '#888'} />
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: note.color || '#444', marginBottom: 4 }}>
                        {note.title}
                      </div>
                      <div style={{ fontSize: 13, color: '#777', lineHeight: 1.5 }}>
                        {note.preview}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeSuggested.length > 0 && (
          <section>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: '#999', marginBottom: 10, textTransform: 'uppercase' }}>
              Suggested
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {activeSuggested.map(s => (
                <div key={s.title} style={{
                  background: '#fff', borderRadius: 12, padding: '14px 16px',
                  border: '1px solid #e8e4dd',
                }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#1a1a1a', marginBottom: 2 }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: '#999', marginBottom: 14 }}>{s.reason}</div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button
                      onClick={() => setDismissed(d => [...d, s.title])}
                      style={{
                        flex: 1, padding: '9px 0', borderRadius: 8, border: '1px solid #ddd',
                        background: '#fff', color: '#555', fontSize: 13, fontWeight: 500,
                        cursor: 'pointer', fontFamily: 'inherit',
                      }}
                    >
                      Dismiss
                    </button>
                    <button style={{
                      flex: 1, padding: '9px 0', borderRadius: 8, border: '1px solid #c0547a',
                      background: '#fff', color: '#c0547a', fontSize: 13, fontWeight: 500,
                      cursor: 'pointer', fontFamily: 'inherit',
                    }}>
                      Add link
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const [selected, setSelected] = useState(todos[4])
  const [showDetail, setShowDetail] = useState(false)

  return (
    <div style={{
      minHeight: '100svh',
      background: '#f0ece3',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 16px',
    }}>
      <div style={{
        display: 'flex',
        width: '100%',
        maxWidth: 820,
        minHeight: 620,
        borderRadius: 20,
        overflow: 'hidden',
        boxShadow: '0 8px 40px rgba(0,0,0,0.12)',
      }}>
        {/* Left: Inbox */}
        <div style={{
          width: 320,
          minWidth: 320,
          borderRight: '1px solid #e0dbd0',
          background: '#fafaf5',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{ padding: '28px 24px 16px', borderBottom: '1px solid #e0dbd0' }}>
            <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#1a1a1a' }}>Inbox</h2>
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {todos.map(todo => (
              <div
                key={todo.id}
                onClick={() => { setSelected(todo); setShowDetail(true) }}
                style={{
                  padding: '16px 24px',
                  borderBottom: '1px solid #e8e4db',
                  cursor: 'pointer',
                  background: selected?.id === todo.id ? '#ece8de' : 'transparent',
                  transition: 'background 0.12s',
                }}
                onMouseEnter={e => { if (selected?.id !== todo.id) e.currentTarget.style.background = '#f3efe6' }}
                onMouseLeave={e => { if (selected?.id !== todo.id) e.currentTarget.style.background = 'transparent' }}
              >
                <div style={{ fontSize: 16, color: '#1a1a1a', lineHeight: 1.4 }}>
                  {renderTitle(todo.title)}
                </div>
                {todo.dueLabel && (
                  <div style={{
                    marginTop: 4, fontSize: 11, fontWeight: 700,
                    color: todo.dueUrgent ? '#c0541a' : '#888',
                    letterSpacing: '0.06em',
                  }}>
                    {todo.dueLabel}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ padding: '12px 24px', borderTop: '1px solid #e0dbd0' }}>
            <span style={{ fontSize: 13, color: '#bbb' }}>list view</span>
          </div>
        </div>

        {/* Right: Detail */}
        <div style={{ flex: 1, background: '#fafaf5', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {selected ? (
            <DetailView todo={selected} onBack={() => setShowDetail(false)} />
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bbb', fontSize: 15 }}>
              Select a task to view details
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
