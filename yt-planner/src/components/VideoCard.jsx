import { Calendar, Tag } from 'lucide-react'

const CATEGORY_COLORS = {
  Tutorial: { bg: 'var(--blue-soft)', color: 'var(--blue)' },
  Vlog: { bg: 'var(--purple-soft)', color: 'var(--purple)' },
  'Q&A': { bg: 'var(--green-soft)', color: 'var(--green)' },
  'Behind the scenes': { bg: 'var(--amber-soft)', color: 'var(--amber)' },
  Review: { bg: 'var(--accent-soft)', color: 'var(--accent)' },
  Short: { bg: 'rgba(255,255,255,0.06)', color: 'var(--text-2)' },
  Other: { bg: 'rgba(255,255,255,0.06)', color: 'var(--text-2)' },
}

export default function VideoCard({ video, onClick }) {
  const catColor = CATEGORY_COLORS[video.category] || CATEGORY_COLORS.Other

  return (
    <div style={styles.card} onClick={() => onClick(video)}>
      <div style={styles.title}>{video.title}</div>

      <div style={styles.meta}>
        {video.date && (
          <span style={styles.metaItem}>
            <Calendar size={10} style={{ flexShrink: 0 }} />
            {formatDate(video.date)}
          </span>
        )}
        {video.category && (
          <span style={{ ...styles.tag, background: catColor.bg, color: catColor.color }}>
            {video.category}
          </span>
        )}
      </div>

      {video.notes && (
        <div style={styles.notes}>{video.notes.slice(0, 72)}{video.notes.length > 72 ? '…' : ''}</div>
      )}
    </div>
  )
}

function formatDate(d) {
  if (!d) return ''
  const [y, m, day] = d.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${months[parseInt(m)-1]} ${parseInt(day)}`
}

const styles = {
  card: {
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    borderRadius: 10, padding: '12px 14px', cursor: 'pointer',
    transition: 'border-color .15s, background .15s',
    marginBottom: 8,
  },
  title: { fontSize: 13, fontWeight: 500, lineHeight: 1.45, marginBottom: 8, color: 'var(--text)' },
  meta: { display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  metaItem: {
    display: 'flex', alignItems: 'center', gap: 4,
    fontSize: 11, color: 'var(--text-3)',
  },
  tag: {
    fontSize: 10, fontWeight: 600, borderRadius: 4,
    padding: '2px 6px', letterSpacing: '.02em',
  },
  notes: {
    marginTop: 8, fontSize: 11, color: 'var(--text-3)',
    lineHeight: 1.5, fontFamily: 'var(--mono)',
  },
}
