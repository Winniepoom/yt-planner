import { useState } from 'react'
import { Plus, Youtube, Lightbulb, PenLine, Video, Scissors, CalendarCheck, BarChart2 } from 'lucide-react'
import { useVideos } from './hooks/useVideos'
import VideoCard from './components/VideoCard'
import VideoModal from './components/VideoModal'

const STAGES = [
  { id: 'idea',      label: 'Idea',      icon: Lightbulb,     color: '#a78bfa' },
  { id: 'scripting', label: 'Scripting', icon: PenLine,       color: '#3b82f6' },
  { id: 'filming',   label: 'Filming',   icon: Video,         color: '#f59e0b' },
  { id: 'editing',   label: 'Editing',   icon: Scissors,      color: '#f97316' },
  { id: 'scheduled', label: 'Scheduled', icon: CalendarCheck, color: '#22c55e' },
]

export default function App() {
  const { videos, addVideo, updateVideo, deleteVideo, moveVideo } = useVideos()
  const [modal, setModal] = useState(null) // null | 'new' | video object
  const [dragId, setDragId] = useState(null)
  const [dragOver, setDragOver] = useState(null)

  const openNew = () => setModal('new')
  const openEdit = (video) => setModal(video)
  const closeModal = () => setModal(null)

  const handleSave = (form) => {
    if (modal === 'new') addVideo(form)
    else updateVideo(modal.id, form)
    closeModal()
  }

  const handleDelete = (id) => {
    deleteVideo(id)
    closeModal()
  }

  // Drag & drop
  const onDragStart = (e, id) => { setDragId(id); e.dataTransfer.effectAllowed = 'move' }
  const onDragOver  = (e, stage) => { e.preventDefault(); setDragOver(stage) }
  const onDrop      = (e, stage) => { e.preventDefault(); if (dragId) moveVideo(dragId, stage); setDragId(null); setDragOver(null) }
  const onDragEnd   = () => { setDragId(null); setDragOver(null) }

  const stats = {
    total: videos.length,
    inProgress: videos.filter(v => ['scripting','filming','editing'].includes(v.stage)).length,
    scheduled: videos.filter(v => v.stage === 'scheduled').length,
    ideas: videos.filter(v => v.stage === 'idea').length,
  }

  const upcoming = videos
    .filter(v => v.date)
    .sort((a,b) => a.date.localeCompare(b.date))
    .slice(0, 5)

  return (
    <div style={styles.app}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <Youtube size={20} color="var(--accent)" />
          <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em' }}>YT Planner</span>
        </div>

        <button style={styles.newBtn} onClick={openNew}>
          <Plus size={15} /> New video
        </button>

        <div style={styles.statsGrid}>
          <StatPill label="Ideas" value={stats.ideas} color="var(--purple)" />
          <StatPill label="In progress" value={stats.inProgress} color="var(--amber)" />
          <StatPill label="Scheduled" value={stats.scheduled} color="var(--green)" />
          <StatPill label="Total" value={stats.total} color="var(--text-2)" />
        </div>

        {upcoming.length > 0 && (
          <div style={{ marginTop: 'auto' }}>
            <div style={styles.sectionLabel}><CalendarCheck size={12} /> Upcoming</div>
            {upcoming.map(v => (
              <div key={v.id} style={styles.upcomingItem} onClick={() => openEdit(v)}>
                <span style={styles.upcomingDate}>{fmtDate(v.date)}</span>
                <span style={styles.upcomingTitle}>{v.title}</span>
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* Main */}
      <main style={styles.main}>
        <div style={styles.topbar}>
          <div>
            <h1 style={styles.pageTitle}>Content pipeline</h1>
            <p style={styles.pageSubtitle}>{videos.length} videos tracked · Drag cards to update stage</p>
          </div>
          <button style={styles.addBtn} onClick={openNew}>
            <Plus size={15} /> Add video
          </button>
        </div>

        <div style={styles.board}>
          {STAGES.map(stage => {
            const Icon = stage.icon
            const cols = videos.filter(v => v.stage === stage.id)
            const isOver = dragOver === stage.id
            return (
              <div
                key={stage.id}
                style={{ ...styles.col, ...(isOver ? styles.colOver : {}) }}
                onDragOver={e => onDragOver(e, stage.id)}
                onDrop={e => onDrop(e, stage.id)}
              >
                <div style={styles.colHeader}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Icon size={13} color={stage.color} />
                    <span style={{ fontWeight: 600, fontSize: 12, color: stage.color }}>{stage.label.toUpperCase()}</span>
                  </div>
                  <span style={styles.colCount}>{cols.length}</span>
                </div>

                <div style={styles.colBody}>
                  {cols.length === 0 && (
                    <div style={styles.emptyCol}>Drop here</div>
                  )}
                  {cols.map(v => (
                    <div
                      key={v.id}
                      draggable
                      onDragStart={e => onDragStart(e, v.id)}
                      onDragEnd={onDragEnd}
                      style={{ opacity: dragId === v.id ? 0.4 : 1, transition: 'opacity .15s' }}
                    >
                      <VideoCard video={v} onClick={openEdit} />
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </main>

      {modal && (
        <VideoModal
          video={modal === 'new' ? null : modal}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={closeModal}
        />
      )}
    </div>
  )
}

function StatPill({ label, value, color }) {
  return (
    <div style={styles.statPill}>
      <span style={{ fontSize: 20, fontWeight: 700, color }}>{value}</span>
      <span style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 1 }}>{label}</span>
    </div>
  )
}

function fmtDate(d) {
  if (!d) return ''
  const [y, m, day] = d.split('-')
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return `${months[parseInt(m)-1]} ${parseInt(day)}`
}

const styles = {
  app: {
    display: 'grid', gridTemplateColumns: '220px 1fr',
    height: '100vh', overflow: 'hidden',
  },
  sidebar: {
    background: 'var(--bg-2)', borderRight: '1px solid var(--border)',
    padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 16,
    overflow: 'auto',
  },
  logo: {
    display: 'flex', alignItems: 'center', gap: 8,
    paddingBottom: 4,
  },
  newBtn: {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
    background: 'var(--accent)', color: '#fff', border: 'none',
    borderRadius: 8, padding: '9px 0', fontWeight: 600, fontSize: 13,
    width: '100%', transition: 'opacity .15s',
  },
  statsGrid: {
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8,
  },
  statPill: {
    background: 'var(--bg-3)', borderRadius: 8, padding: '10px 12px',
    display: 'flex', flexDirection: 'column',
  },
  sectionLabel: {
    display: 'flex', alignItems: 'center', gap: 5,
    fontSize: 11, color: 'var(--text-3)', fontWeight: 600,
    textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 8,
  },
  upcomingItem: {
    display: 'flex', gap: 8, alignItems: 'baseline',
    padding: '5px 0', cursor: 'pointer', borderBottom: '1px solid var(--border)',
  },
  upcomingDate: { fontSize: 10, color: 'var(--accent)', fontFamily: 'var(--mono)', flexShrink: 0 },
  upcomingTitle: { fontSize: 12, color: 'var(--text-2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  main: {
    display: 'flex', flexDirection: 'column', overflow: 'hidden',
    background: 'var(--bg)',
  },
  topbar: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '20px 24px 16px', borderBottom: '1px solid var(--border)', flexShrink: 0,
  },
  pageTitle: { fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em' },
  pageSubtitle: { fontSize: 12, color: 'var(--text-3)', marginTop: 3 },
  addBtn: {
    display: 'flex', alignItems: 'center', gap: 6,
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    color: 'var(--text)', borderRadius: 8, padding: '8px 14px',
    fontWeight: 500, fontSize: 13, transition: 'border-color .15s',
  },
  board: {
    display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
    gap: 0, flex: 1, overflow: 'hidden',
  },
  col: {
    display: 'flex', flexDirection: 'column',
    borderRight: '1px solid var(--border)',
    transition: 'background .15s',
  },
  colOver: { background: 'rgba(255,68,68,0.04)' },
  colHeader: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '12px 14px', borderBottom: '1px solid var(--border)', flexShrink: 0,
  },
  colCount: {
    background: 'var(--bg-4)', color: 'var(--text-3)',
    fontSize: 11, fontWeight: 600, borderRadius: 4,
    padding: '1px 7px', fontFamily: 'var(--mono)',
  },
  colBody: {
    flex: 1, overflow: 'auto', padding: '12px 10px',
  },
  emptyCol: {
    border: '1px dashed var(--border)', borderRadius: 8,
    padding: '20px 10px', textAlign: 'center',
    fontSize: 11, color: 'var(--text-3)',
  },
}
