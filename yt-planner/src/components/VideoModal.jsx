import { useState, useEffect } from 'react'
import { X, Trash2 } from 'lucide-react'

const STAGES = [
  { value: 'idea', label: '💡 Idea' },
  { value: 'scripting', label: '✍️ Scripting' },
  { value: 'filming', label: '🎬 Filming' },
  { value: 'editing', label: '✂️ Editing' },
  { value: 'scheduled', label: '✅ Scheduled' },
]

const CATEGORIES = ['Tutorial', 'Vlog', 'Q&A', 'Behind the scenes', 'Review', 'Short', 'Other']

const BLANK = { title: '', stage: 'idea', date: '', notes: '', category: 'Tutorial' }

export default function VideoModal({ video, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(BLANK)

  useEffect(() => {
    setForm(video ? { ...video } : BLANK)
  }, [video])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const isEdit = !!video

  return (
    <div style={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <span style={styles.headerTitle}>{isEdit ? 'Edit video' : 'New video'}</span>
          <button style={styles.iconBtn} onClick={onClose}><X size={16} /></button>
        </div>

        <div style={styles.body}>
          <Field label="Title">
            <input
              style={styles.input}
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="e.g. How I edit my videos in 1 hour"
              autoFocus
            />
          </Field>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Stage">
              <select style={styles.input} value={form.stage} onChange={e => set('stage', e.target.value)}>
                {STAGES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </Field>
            <Field label="Category">
              <select style={styles.input} value={form.category} onChange={e => set('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Publish date">
            <input style={styles.input} type="date" value={form.date} onChange={e => set('date', e.target.value)} />
          </Field>

          <Field label="Notes">
            <textarea
              style={{ ...styles.input, minHeight: 80, resize: 'vertical' }}
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              placeholder="Hook idea, thumbnail concept, keywords..."
            />
          </Field>
        </div>

        <div style={styles.footer}>
          {isEdit && (
            <button style={styles.deleteBtn} onClick={() => { onDelete(video.id); onClose() }}>
              <Trash2 size={14} /> Delete
            </button>
          )}
          <div style={{ display: 'flex', gap: 8, marginLeft: 'auto' }}>
            <button style={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button
              style={styles.saveBtn}
              onClick={() => { if (form.title.trim()) { onSave(form); onClose() } }}
            >
              {isEdit ? 'Save changes' : 'Add video'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={{ fontSize: 12, color: 'var(--text-2)', fontWeight: 500 }}>{label}</label>
      {children}
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100,
    backdropFilter: 'blur(4px)',
  },
  modal: {
    background: 'var(--bg-2)', border: '1px solid var(--border)',
    borderRadius: 14, width: 420, maxWidth: '95vw', overflow: 'hidden',
  },
  header: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '16px 20px', borderBottom: '1px solid var(--border)',
  },
  headerTitle: { fontWeight: 600, fontSize: 15 },
  body: { padding: 20, display: 'flex', flexDirection: 'column', gap: 14 },
  footer: {
    display: 'flex', alignItems: 'center', padding: '14px 20px',
    borderTop: '1px solid var(--border)', gap: 8,
  },
  input: {
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: 8, padding: '8px 12px', color: 'var(--text)',
    width: '100%', outline: 'none', transition: 'border-color .15s',
  },
  iconBtn: {
    background: 'none', border: 'none', color: 'var(--text-2)',
    padding: 4, borderRadius: 6, display: 'flex', alignItems: 'center',
    transition: 'color .15s',
  },
  cancelBtn: {
    background: 'none', border: '1px solid var(--border)', color: 'var(--text-2)',
    borderRadius: 8, padding: '8px 14px', fontWeight: 500,
    transition: 'border-color .15s',
  },
  saveBtn: {
    background: 'var(--accent)', border: 'none', color: '#fff',
    borderRadius: 8, padding: '8px 16px', fontWeight: 600,
    transition: 'opacity .15s',
  },
  deleteBtn: {
    background: 'none', border: '1px solid rgba(255,68,68,0.3)', color: 'var(--accent)',
    borderRadius: 8, padding: '8px 12px', fontWeight: 500,
    display: 'flex', alignItems: 'center', gap: 5, fontSize: 13,
  },
}
